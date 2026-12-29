/* ShiftFeed 3.0 — State Manager (localStorage: shiftfeed_v3 — v1, v2.0, v2.1 untouched) */
(function () {
  var STORAGE_KEY = 'shiftfeed_v3';
  var DAY_MS = 86400000;
  var HOUR_MS = 3600000;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function toYmd(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function todayYmd() { return toYmd(new Date()); }

  function defaultFilters() {
    return { search: '', severity: 'all', status: 'all', category: 'all', datePreset: 'all', customDate: '', tag: '', roomKey: '', sortBy: 'newest', unreadOnly: false, pinnedOnly: false };
  }

  function buildDefaults() {
    var d = window.ShiftFeedData;
    return {
      theme: 'light',
      activePropertyId: 'prop_bw',
      activeUserId: 'u_tanna',
      activeModule: 'communications', // communications | housekeeping | scheduling | maintenance | manager
      commTab: 'book',                // book | feed | upcoming | rooms
      managerTab: 'overview',         // overview | coaching | team
      hkFilter: 'all',
      woFilter: 'all',
      auditPropertyId: 'all',
      selectedBookKey: todayYmd(),
      selectedRoomKey: '',
      moreFiltersOpen: false,
      filters: defaultFilters(),
      coachingFilters: { search: '', status: 'all', targetUserId: 'all' },
      properties: clone(d.properties),
      users: clone(d.users),
      logs: clone(d.logs),
      rooms: clone(d.rooms),
      schedules: clone(d.schedules),
      workOrders: clone(d.workOrders),
      coachingLogs: clone(d.coachingLogs),
      coachingTemplates: clone(d.coachingTemplates),
      draft: null
    };
  }

  function enforceUserScope(st) {
    var au = st.users.filter(function (u) { return u.id === st.activeUserId; })[0] || st.users[0];
    if (!au) return;
    st.activeUserId = au.id;
    var priv = !!(au.isOwner || au.isAdmin);
    if (!priv) {
      st.activePropertyId = (au.propertyId && au.propertyId !== 'all') ? au.propertyId : st.properties[0].id;
      if (st.activeModule === 'manager') st.activeModule = 'communications';
      if (st.filters && st.filters.status === 'archived') st.filters.status = 'all';
    }
  }

  function load() {
    var defs = buildDefaults();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defs;
      var parsed = JSON.parse(raw);
      var merged = Object.assign(defs, parsed, {
        filters: Object.assign(defaultFilters(), parsed.filters || {}),
        coachingFilters: Object.assign(defs.coachingFilters, parsed.coachingFilters || {})
      });
      enforceUserScope(merged);
      return merged;
    } catch (e) { return defs; }
  }

  var state = load();
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; } catch (e) { return false; } }

  function getCurrentShift(d) {
    var h = (d || new Date()).getHours();
    if (h >= 7 && h < 15) return 'Morning (7–3)';
    if (h >= 15 && h < 23) return 'Evening (3–11)';
    return 'Night Audit (11–7)';
  }
  function getPropertyById(id) { return state.properties.filter(function (p) { return p.id === id; })[0] || null; }
  function getUserById(id) { return state.users.filter(function (u) { return u.id === id; })[0] || null; }
  function getActiveUser() { return getUserById(state.activeUserId) || state.users[0]; }
  function isAdminOrOwner() { var u = getActiveUser(); return !!(u && (u.isOwner || u.isAdmin)); }
  function canSeeAllProperties() { return isAdminOrOwner(); }
  function canSeeReadReceipts() { return isAdminOrOwner(); }
  function getEffectivePropertyId(overrideId) {
    var me = getActiveUser();
    if (!canSeeAllProperties()) return (me && me.propertyId && me.propertyId !== 'all') ? me.propertyId : state.properties[0].id;
    return overrideId !== undefined ? overrideId : state.activePropertyId;
  }
  function getLogById(id) { return state.logs.filter(function (l) { return l.id === id; })[0] || null; }
  function getCoachingById(id) { return state.coachingLogs.filter(function (c) { return c.id === id; })[0] || null; }
  function getWorkOrderById(id) { return state.workOrders.filter(function (w) { return w.id === id; })[0] || null; }
  function getRoomById(id) { return state.rooms.filter(function (r) { return r.id === id; })[0] || null; }
  function getCoachingTemplateById(id) { return state.coachingTemplates.filter(function (t) { return t.id === id; })[0] || null; }

  function normalizeTags(raw) {
    var arr = Array.isArray(raw) ? raw : String(raw || '').split(',');
    var seen = {}, out = [];
    arr.forEach(function (v) {
      var t = String(v).trim().replace(/^#+/, '').toLowerCase().replace(/\s+/g, '-');
      if (t && !seen[t]) { seen[t] = true; out.push(t); }
    });
    return out;
  }
  function makeShort(name) {
    var parts = String(name || 'B').trim().split(/\s+/);
    return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : String(name || 'B').slice(0, 2).toUpperCase();
  }
  function isSameLocalDay(iso, td) {
    var d = new Date(iso);
    return d.getFullYear() === td.getFullYear() && d.getMonth() === td.getMonth() && d.getDate() === td.getDate();
  }

  /* ===== Smart Catch-Up Rule =====
     - Owner Directive (per_tanna): ALWAYS in Catch-Up even if unpinned/archived, until opened
     - Critical: 7 days
     - Follow-Up & FYI: 24 hours */
  function isEligibleForCatchUp(log) {
    if (!log) return false;
    if (log.severity === 'per_tanna') return true;
    if (log.archived) return false;
    var age = Date.now() - new Date(log.createdAt).getTime();
    return log.severity === 'critical' ? age <= 7 * DAY_MS : age <= 24 * HOUR_MS;
  }
  function isUnreadForCatchUp(log, uid) {
    uid = uid || state.activeUserId;
    return isEligibleForCatchUp(log) && (!log.readBy || log.readBy.indexOf(uid) === -1);
  }
  function getScopedLogs(includeArchived, overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return state.logs.filter(function (l) {
      if (!includeArchived && l.archived) return false;
      return pid === 'all' || l.propertyId === pid;
    });
  }
  function getRoomKeyForLog(log) { return log.propertyId + '::' + String(log.room || '').trim().toLowerCase(); }
  function getUsersForProperty(propId) {
    return state.users.filter(function (u) { return u.isOwner || u.isAdmin || u.propertyId === 'all' || u.propertyId === propId; });
  }

  function getFilteredLogs() {
    var f = state.filters, q = String(f.search || '').trim().toLowerCase();
    var sevMeta = window.ShiftFeedData.severities;
    var now = new Date(), yest = new Date(); yest.setDate(yest.getDate() - 1);
    var seven = new Date(); seven.setDate(seven.getDate() - 7); seven.setHours(0, 0, 0, 0);
    var showArchived = f.status === 'archived' && isAdminOrOwner();
    var pid = getEffectivePropertyId();

    return state.logs.filter(function (l) {
      if (pid !== 'all' && l.propertyId !== pid) return false;
      if (showArchived) return !!l.archived;
      if (f.unreadOnly) return isUnreadForCatchUp(l, state.activeUserId);
      return !l.archived;
    }).filter(function (log) {
      if (f.severity === 'high' && log.severity !== 'critical' && log.severity !== 'per_tanna') return false;
      if (f.severity !== 'all' && f.severity !== 'high' && log.severity !== f.severity) return false;
      if (f.status === 'active' && log.status === 'resolved') return false;
      if (f.status !== 'all' && f.status !== 'active' && f.status !== 'archived' && log.status !== f.status) return false;
      if (f.category !== 'all' && log.category !== f.category) return false;
      if (f.tag && (!log.tags || log.tags.indexOf(f.tag) === -1)) return false;
      if (f.roomKey && getRoomKeyForLog(log) !== f.roomKey) return false;
      if (f.pinnedOnly && !log.pinned) return false;
      if (f.datePreset === 'today' && !isSameLocalDay(log.createdAt, now)) return false;
      if (f.datePreset === 'yesterday' && !isSameLocalDay(log.createdAt, yest)) return false;
      if (f.datePreset === '7d' && new Date(log.createdAt) < seven) return false;
      if (f.datePreset === 'custom' && f.customDate) {
        var pts = f.customDate.split('-');
        if (pts.length === 3 && !isSameLocalDay(log.createdAt, new Date(Number(pts[0]), Number(pts[1]) - 1, Number(pts[2])))) return false;
      }
      if (q) {
        var a = getUserById(log.authorId), p = getPropertyById(log.propertyId);
        var hay = [log.title, log.body, log.category, log.room, (log.tags || []).join(' '), a ? a.name : '', p ? p.name : ''].concat((log.comments || []).map(function (c) { return c.text; })).join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      if (f.sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (f.sortBy === 'severity') {
        var diff = (sevMeta[b.severity] ? sevMeta[b.severity].rank : 0) - (sevMeta[a.severity] ? sevMeta[a.severity].rank : 0);
        return diff || (new Date(b.createdAt) - new Date(a.createdAt));
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }

  function getCatchUpLogs(overridePid) {
    var uid = state.activeUserId, sevMeta = window.ShiftFeedData.severities;
    return getScopedLogs(true, overridePid)
      .filter(function (l) { return isUnreadForCatchUp(l, uid); })
      .sort(function (a, b) {
        var d = (sevMeta[b.severity] ? sevMeta[b.severity].rank : 0) - (sevMeta[a.severity] ? sevMeta[a.severity].rank : 0);
        return d || (new Date(b.createdAt) - new Date(a.createdAt));
      });
  }
  function getUnreadCount() { return getCatchUpLogs().length; }
  function getMentions() {
    var me = getActiveUser(); if (!me) return [];
    var n1 = '@' + me.name.toLowerCase(), n2 = '@' + me.name.toLowerCase().split(/\s+/)[0];
    return getScopedLogs(false).filter(function (l) {
      if (l.readBy && l.readBy.indexOf(me.id) !== -1) return false;
      var txt = (l.title + ' ' + l.body + ' ' + (l.comments || []).map(function (c) { return c.text; }).join(' ')).toLowerCase();
      return txt.indexOf(n1) !== -1 || (n2.length > 3 && txt.indexOf(n2) !== -1);
    });
  }
  function getKPIs(overridePid) {
    var all = getScopedLogs(true, overridePid), uid = state.activeUserId, now = new Date();
    var unread = 0, active = 0, highActive = 0, pinned = 0, resolvedToday = 0;
    all.forEach(function (l) {
      if (isUnreadForCatchUp(l, uid)) unread++;
      if (l.archived) return;
      if (l.status !== 'resolved') active++;
      if ((l.severity === 'critical' || l.severity === 'per_tanna') && l.status !== 'resolved') highActive++;
      if (l.pinned) pinned++;
      if (l.status === 'resolved' && isSameLocalDay(l.createdAt, now)) resolvedToday++;
    });
    return { unread: unread, active: active, highActive: highActive, pinned: pinned, resolvedToday: resolvedToday };
  }

  function getBookData() {
    var scoped = getScopedLogs(false), uid = state.activeUserId;
    var important = scoped.filter(function (l) { return l.severity === 'critical' || l.severity === 'per_tanna'; }).sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
    var importantUnread = important.filter(function (l) { return isUnreadForCatchUp(l, uid); }).length;
    var byDate = {};
    scoped.forEach(function (l) {
      var k = toYmd(new Date(l.createdAt));
      if (!byDate[k]) byDate[k] = [];
      byDate[k].push(l);
    });
    var today = todayYmd(), y = new Date(); y.setDate(y.getDate() - 1); var yest = toYmd(y);
    var days = Object.keys(byDate).sort(function (a, b) { return b.localeCompare(a); }).map(function (k) {
      var pts = k.split('-'), d = new Date(Number(pts[0]), Number(pts[1]) - 1, Number(pts[2]));
      var sl = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
      var fl = d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
      var logs = byDate[k].sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
      return {
        key: k,
        shortLabel: k === today ? 'Today, ' + sl : (k === yest ? 'Yesterday, ' + sl : sl),
        fullLabel: k === today ? 'Today — ' + fl : (k === yest ? 'Yesterday — ' + fl : fl),
        logs: logs,
        unreadCount: logs.filter(function (l) { return isUnreadForCatchUp(l, uid); }).length
      };
    });
    return { importantLogs: important, importantUnread: importantUnread, days: days };
  }

  function getUpcomingReminders() {
    return getScopedLogs(false).filter(function (l) { return !!l.reminderDate; }).sort(function (a, b) { return a.reminderDate.localeCompare(b.reminderDate); });
  }

  function getRoomSummary() {
    var map = {};
    getScopedLogs(false).forEach(function (l) {
      var r = String(l.room || '').trim(); if (!r) return;
      var k = getRoomKeyForLog(l), p = getPropertyById(l.propertyId);
      if (!map[k]) map[k] = { roomKey: k, room: r, propertyId: l.propertyId, propertyName: p ? p.name : 'Hotel', propertyColor: p ? p.color : '#1D4ED8', count: 0, openCount: 0, logs: [] };
      map[k].count++; if (l.status !== 'resolved') map[k].openCount++; map[k].logs.push(l);
    });
    return Object.keys(map).map(function (k) {
      map[k].logs.sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
      return map[k];
    }).sort(function (a, b) { return (b.openCount - a.openCount) || a.room.localeCompare(b.room, undefined, { numeric: true }); });
  }

  function getComplianceAudit(propFilter) {
    var rows = [];
    state.users.forEach(function (u) {
      if (propFilter !== 'all' && !(u.isOwner || u.isAdmin || u.propertyId === propFilter)) return;
      var userLogs = state.logs.filter(function (l) {
        if (!isEligibleForCatchUp(l)) return false;
        if (u.isOwner || u.isAdmin || u.propertyId === 'all') return propFilter === 'all' || l.propertyId === propFilter;
        return l.propertyId === u.propertyId;
      });
      var missed = [], read = 0;
      userLogs.forEach(function (l) { if (l.readBy && l.readBy.indexOf(u.id) !== -1) read++; else missed.push(l); });
      rows.push({ user: u, totalCount: userLogs.length, readCount: read, missedCount: missed.length, missedLogs: missed, pct: userLogs.length ? Math.round((read / userLogs.length) * 100) : 100 });
    });
    return rows.sort(function (a, b) { return (b.missedCount - a.missedCount) || a.user.name.localeCompare(b.user.name); });
  }

  /* ===== Log CRUD ===== */
  function createLog(data) {
    var now = new Date(), pid = canSeeAllProperties() ? data.propertyId : getEffectivePropertyId();
    if (!pid || pid === 'all') pid = state.properties[0].id;
    var entry = {
      id: 'log_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      propertyId: pid, title: String(data.title || '').trim(), body: String(data.body || '').trim(),
      severity: data.severity || 'fyi', status: data.status || 'open', category: data.category || 'Shift Handoff',
      tags: normalizeTags(data.tags), room: String(data.room || '').trim(), shift: getCurrentShift(now),
      authorId: state.activeUserId, createdAt: now.toISOString(),
      pinned: data.severity === 'per_tanna' ? true : !!data.pinned,
      archived: false, reminderDate: String(data.reminderDate || '').trim(),
      attachments: Array.isArray(data.attachments) ? data.attachments : [],
      reactions: {}, readBy: [state.activeUserId], comments: [], editHistory: []
    };
    state.logs.unshift(entry); state.draft = null; state.selectedBookKey = toYmd(now);
    return { entry: entry, saved: save() };
  }
  function updateLog(id, up) {
    var l = getLogById(id); if (!l) return { entry: null, saved: false };
    var ed = getActiveUser();
    if (!l.editHistory) l.editHistory = [];
    l.editHistory.unshift({ editedAt: new Date().toISOString(), editedBy: ed ? ed.name : 'Staff', note: 'Updated entry details', beforeTitle: l.title, beforeBody: l.body });
    if (canSeeAllProperties() && up.propertyId && up.propertyId !== 'all') l.propertyId = up.propertyId;
    if (up.title !== undefined) l.title = String(up.title).trim();
    if (up.body !== undefined) l.body = String(up.body).trim();
    if (up.severity !== undefined) l.severity = up.severity;
    if (up.status !== undefined) l.status = up.status;
    if (up.category !== undefined) l.category = up.category;
    if (up.tags !== undefined) l.tags = normalizeTags(up.tags);
    if (up.room !== undefined) l.room = String(up.room).trim();
    if (up.reminderDate !== undefined) l.reminderDate = String(up.reminderDate || '').trim();
    if (up.attachments !== undefined) l.attachments = up.attachments;
    if (up.pinned !== undefined) l.pinned = (l.severity === 'per_tanna' && !isAdminOrOwner()) ? true : !!up.pinned;
    if (up.severity === 'per_tanna' && up.pinned === undefined) l.pinned = true;
    return { entry: l, saved: save() };
  }
  function togglePin(id) {
    var l = getLogById(id); if (!l) return { ok: false, error: 'Note not found.' };
    if (l.severity === 'per_tanna' && l.pinned && !isAdminOrOwner()) return { ok: false, error: 'Only Owner or Admin can unpin an Owner Directive.' };
    l.pinned = !l.pinned;
    save(); return { ok: true, log: l };
  }
  function archiveLog(id, arch) {
    if (!isAdminOrOwner()) return null;
    var l = getLogById(id); if (!l) return null;
    l.archived = !!arch; if (arch) l.pinned = false;
    save(); return l;
  }
  function setLogStatus(id, s) {
    var l = getLogById(id); if (!l || l.status === s) return l;
    l.status = s;
    if (!l.comments) l.comments = [];
    l.comments.push({ id: 'c_sys_' + Date.now(), authorId: state.activeUserId, createdAt: new Date().toISOString(), shift: getCurrentShift(), system: true, text: getActiveUser().name + ' changed status to ' + (window.ShiftFeedData.statuses[s] || {}).label + '.' });
    save(); return l;
  }
  function addComment(id, text, optStatus) {
    var l = getLogById(id), clean = String(text || '').trim(); if (!l || !clean) return null;
    if (!l.comments) l.comments = [];
    l.comments.push({ id: 'c_' + Date.now(), authorId: state.activeUserId, createdAt: new Date().toISOString(), shift: getCurrentShift(), text: clean });
    if (!l.readBy) l.readBy = [];
    if (l.readBy.indexOf(state.activeUserId) === -1) l.readBy.push(state.activeUserId);
    if (optStatus && optStatus !== l.status) { l.status = optStatus; }
    save(); return l;
  }
  function toggleReaction(id, key) {
    var l = getLogById(id); if (!l) return null;
    if (!l.reactions) l.reactions = {};
    if (!l.reactions[key]) l.reactions[key] = [];
    var i = l.reactions[key].indexOf(state.activeUserId);
    if (i === -1) l.reactions[key].push(state.activeUserId);
    else { l.reactions[key].splice(i, 1); if (!l.reactions[key].length) delete l.reactions[key]; }
    save(); return l;
  }
  function markAsRead(id) {
    var l = getLogById(id); if (!l) return null;
    if (!l.readBy) l.readBy = [];
    if (l.readBy.indexOf(state.activeUserId) === -1) { l.readBy.push(state.activeUserId); save(); }
    return l;
  }

  /* ===== Housekeeping Module ===== */
  function getScopedRooms(overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return state.rooms.filter(function (r) { return pid === 'all' || r.propertyId === pid; })
      .sort(function (a, b) { return a.number.localeCompare(b.number, undefined, { numeric: true }); });
  }
  function getHousekeepingStats(overridePid) {
    var list = getScopedRooms(overridePid);
    var stats = { total: list.length, clean: 0, dirty: 0, in_progress: 0, inspecting: 0, ooo: 0, rush: 0 };
    list.forEach(function (r) {
      if (stats[r.status] !== undefined) stats[r.status]++;
      if (r.rush && r.status !== 'clean') stats.rush++;
    });
    stats.pctClean = stats.total ? Math.round((stats.clean / stats.total) * 100) : 0;
    return stats;
  }
  function setRoomStatus(roomId, status) { var r = getRoomById(roomId); if (!r) return null; r.status = status; save(); return r; }
  function assignRoomHousekeeper(roomId, name) { var r = getRoomById(roomId); if (!r) return null; r.assignee = name; save(); return r; }
  function toggleRoomRush(roomId) { var r = getRoomById(roomId); if (!r) return null; r.rush = !r.rush; save(); return r; }
  function addRoom(data) {
    var pid = canSeeAllProperties() ? data.propertyId : getEffectivePropertyId();
    if (!pid || pid === 'all') pid = state.properties[0].id;
    var room = { id: 'rm_' + Date.now(), propertyId: pid, number: String(data.number || '').trim(), type: String(data.type || 'Standard').trim(), status: data.status || 'dirty', stayType: data.stayType || 'Vacant', assignee: data.assignee || 'Unassigned', rush: !!data.rush, note: String(data.note || '').trim() };
    if (!room.number) return null;
    state.rooms.push(room); save(); return room;
  }

  /* ===== Shift Scheduling Module ===== */
  function getScheduleForProperty(propId) {
    var pid = (!propId || propId === 'all') ? state.properties[0].id : propId;
    if (!state.schedules[pid]) {
      state.schedules[pid] = { morning: ['', '', '', '', '', '', ''], evening: ['', '', '', '', '', '', ''], night: ['', '', '', '', '', '', ''] };
    }
    return { propId: pid, grid: state.schedules[pid] };
  }
  function assignShiftSlot(propId, shiftKey, dayIdx, userId) {
    var sc = getScheduleForProperty(propId);
    sc.grid[shiftKey][dayIdx] = userId || '';
    save();
  }
  function getOpenShiftCount(propId) {
    var pid = getEffectivePropertyId(propId);
    var pids = pid === 'all' ? state.properties.map(function (p) { return p.id; }) : [pid];
    var open = 0;
    pids.forEach(function (id) {
      var grid = getScheduleForProperty(id).grid;
      ['morning', 'evening', 'night'].forEach(function (sk) {
        (grid[sk] || []).forEach(function (uid) { if (!uid) open++; });
      });
    });
    return open;
  }
  function getStaffHoursSummary(propId) {
    var grid = getScheduleForProperty(propId).grid;
    var map = {};
    ['morning', 'evening', 'night'].forEach(function (sk) {
      (grid[sk] || []).forEach(function (uid) {
        if (!uid) return;
        map[uid] = (map[uid] || 0) + 8;
      });
    });
    return Object.keys(map).map(function (uid) { return { user: getUserById(uid), hours: map[uid] }; })
      .filter(function (x) { return !!x.user; })
      .sort(function (a, b) { return b.hours - a.hours; });
  }

  /* ===== Maintenance Work Orders Module ===== */
  function getScopedWorkOrders(overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return state.workOrders.filter(function (w) { return pid === 'all' || w.propertyId === pid; })
      .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
  }
  function getOpenWorkOrderCount(overridePid) {
    return getScopedWorkOrders(overridePid).filter(function (w) { return w.status !== 'completed'; }).length;
  }
  function createWorkOrder(data) {
    var pid = canSeeAllProperties() ? data.propertyId : getEffectivePropertyId();
    if (!pid || pid === 'all') pid = state.properties[0].id;
    var wo = {
      id: 'wo_' + (200 + state.workOrders.length + 1),
      propertyId: pid, room: String(data.room || 'General').trim(), title: String(data.title || '').trim(),
      priority: data.priority || 'Normal', status: 'open', vendor: String(data.vendor || 'In-House').trim(),
      reportedBy: getActiveUser().name, createdAt: new Date().toISOString(), notes: String(data.notes || '').trim()
    };
    if (!wo.title) return null;
    state.workOrders.unshift(wo); save(); return wo;
  }
  function setWorkOrderStatus(id, status) { var w = getWorkOrderById(id); if (!w) return null; w.status = status; save(); return w; }

  /* ===== Manager Panel — Coaching Log CRUD ===== */
  function getFilteredCoaching() {
    var cf = state.coachingFilters, q = String(cf.search || '').trim().toLowerCase();
    return state.coachingLogs.filter(function (c) {
      if (cf.status !== 'all' && c.status !== cf.status) return false;
      if (cf.targetUserId !== 'all' && c.targetUserId !== cf.targetUserId) return false;
      if (q) {
        var u = getUserById(c.targetUserId);
        if ([c.title, c.body, u ? u.name : ''].join(' ').toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
  }
  function createCoachingLog(data) {
    var c = { id: 'cg_' + Date.now(), targetUserId: data.targetUserId, propertyId: data.propertyId || state.properties[0].id, title: String(data.title || '').trim(), body: String(data.body || '').trim(), level: data.level || 'note', status: data.status || 'active', authorId: state.activeUserId, createdAt: new Date().toISOString(), comments: [] };
    state.coachingLogs.unshift(c); save(); return c;
  }
  function updateCoachingLog(id, data) {
    var c = getCoachingById(id); if (!c) return null;
    if (data.title !== undefined) c.title = String(data.title).trim();
    if (data.body !== undefined) c.body = String(data.body).trim();
    if (data.level !== undefined) c.level = data.level;
    if (data.status !== undefined) c.status = data.status;
    if (data.targetUserId !== undefined) c.targetUserId = data.targetUserId;
    if (data.propertyId !== undefined) c.propertyId = data.propertyId;
    save(); return c;
  }
  function setCoachingStatus(id, s) { var c = getCoachingById(id); if (!c) return null; c.status = s; save(); return c; }
  function deleteCoachingLog(id) { state.coachingLogs = state.coachingLogs.filter(function (c) { return c.id !== id; }); save(); }
  function addCoachingComment(id, text) {
    var c = getCoachingById(id), clean = String(text || '').trim(); if (!c || !clean) return null;
    if (!c.comments) c.comments = [];
    c.comments.push({ id: 'cc_' + Date.now(), authorId: state.activeUserId, createdAt: new Date().toISOString(), text: clean });
    save(); return c;
  }
  function createCoachingTemplate(data) {
    var t = { id: 'ctpl_' + Date.now(), label: String(data.label || '').trim(), level: data.level || 'note', defaultTitle: String(data.defaultTitle || '').trim(), defaultBody: String(data.defaultBody || '').trim() };
    if (!t.label) return null;
    state.coachingTemplates.push(t); save(); return t;
  }
  function deleteCoachingTemplate(id) { state.coachingTemplates = state.coachingTemplates.filter(function (t) { return t.id !== id; }); save(); }

  /* ===== Properties, Contacts & Users CRUD ===== */
  function findPinOwner(pin, excludeId) {
    var clean = String(pin || '').trim();
    return state.users.filter(function (u) { return u.id !== excludeId && u.pin === clean; })[0] || null;
  }
  function addProperty(d) {
    var name = String(d.name || '').trim(); if (!name) return null;
    var p = { id: 'prop_' + Date.now(), name: name, short: makeShort(name), subtitle: String(d.subtitle || 'Hotel Property').trim(), color: d.color || '#1D4ED8', contacts: [] };
    state.properties.push(p); state.activePropertyId = p.id; save(); return p;
  }
  function updateProperty(id, d) {
    var p = getPropertyById(id); if (!p) return null;
    if (d.name && d.name.trim()) { p.name = d.name.trim(); p.short = makeShort(p.name); }
    if (d.subtitle !== undefined) p.subtitle = d.subtitle.trim();
    if (d.color) p.color = d.color;
    save(); return p;
  }
  function deleteProperty(id) {
    if (state.properties.length <= 1) return { ok: false, error: 'At least one property is required.' };
    state.properties = state.properties.filter(function (p) { return p.id !== id; });
    if (state.activePropertyId === id) state.activePropertyId = state.properties[0].id;
    save(); return { ok: true };
  }
  function addContact(pid, d) {
    var p = getPropertyById(pid); if (!p) return null;
    if (!p.contacts) p.contacts = [];
    var ct = { id: 'ct_' + Date.now(), label: d.label.trim(), role: (d.role || '').trim(), phone: d.phone.trim() };
    p.contacts.push(ct); save(); return ct;
  }
  function deleteContact(pid, cid) {
    var p = getPropertyById(pid); if (!p || !p.contacts) return;
    p.contacts = p.contacts.filter(function (c) { return c.id !== cid; }); save();
  }
  function addUser(d) {
    var name = String(d.name || '').trim(); if (!name) return { ok: false, error: 'Name required.' };
    var pin = String(d.pin || '').replace(/\D/g, '').slice(0, 4); if (pin.length < 4) return { ok: false, error: '4-digit PIN required.' };
    var conf = findPinOwner(pin, null); if (conf) return { ok: false, error: 'PIN already used by ' + conf.name + '.' };
    var role = d.role || 'Front Desk', isOw = role === 'Owner', isAd = isOw || role === 'Admin';
    var u = { id: 'u_' + Date.now(), name: name, role: role, isOwner: isOw, isAdmin: isAd, pin: pin, avatar: makeShort(name), color: '#1D4ED8', propertyId: isAd ? 'all' : (d.propertyId || state.properties[0].id) };
    state.users.push(u); save(); return { ok: true, user: u };
  }
  function updateUser(id, d) {
    var u = getUserById(id); if (!u) return { ok: false, error: 'Not found.' };
    var pin = String(d.pin || '').replace(/\D/g, '').slice(0, 4); if (pin.length < 4) return { ok: false, error: '4-digit PIN required.' };
    var conf = findPinOwner(pin, id); if (conf) return { ok: false, error: 'PIN already used by ' + conf.name + '.' };
    var role = d.role || u.role, isOw = role === 'Owner', isAd = isOw || role === 'Admin';
    if (u.isOwner && !isOw && state.users.filter(function (x) { return x.isOwner; }).length <= 1) return { ok: false, error: 'At least one Owner required.' };
    u.name = d.name.trim(); u.avatar = makeShort(u.name); u.role = role; u.isOwner = isOw; u.isAdmin = isAd; u.pin = pin; u.propertyId = isAd ? 'all' : (d.propertyId || state.properties[0].id);
    enforceUserScope(state); save(); return { ok: true, user: u };
  }
  function deleteUser(id) {
    if (id === state.activeUserId) return { ok: false, error: 'Switch accounts before removing this user.' };
    state.users = state.users.filter(function (u) { return u.id !== id; }); save(); return { ok: true };
  }
  function setUser(id) {
    if (!getUserById(id)) return false;
    state.activeUserId = id; state.filters = defaultFilters(); state.selectedRoomKey = '';
    enforceUserScope(state);
    var b = getBookData(); state.selectedBookKey = b.days.length ? b.days[0].key : 'important';
    save(); return true;
  }

  function buildLogsCsv() {
    function c(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }
    var rows = [['Log ID', 'Property', 'Date/Time', 'Shift', 'Author', 'Severity', 'Status', 'Category', 'Room', 'Title', 'Details', 'Read By'].map(c).join(',')];
    state.logs.forEach(function (l) {
      var p = getPropertyById(l.propertyId), a = getUserById(l.authorId);
      var rn = (l.readBy || []).map(function (uid) { var u = getUserById(uid); return u ? u.name : uid; }).join('; ');
      rows.push([l.id, p ? p.name : l.propertyId, new Date(l.createdAt).toLocaleString(), l.shift, a ? a.name : l.authorId, l.severity, l.status, l.category, l.room || '', l.title, l.body, rn].map(c).join(','));
    });
    return rows.join('\r\n');
  }

  window.ShiftFeedState = {
    get: function () { return state; }, save: save, todayYmd: todayYmd,
    reset: function () { try { localStorage.removeItem(STORAGE_KEY); } catch (e) {} state = buildDefaults(); save(); return state; },
    defaultFilters: defaultFilters, resetFilters: function () { state.filters = defaultFilters(); save(); },
    setTheme: function (t) { state.theme = t === 'dark' ? 'dark' : 'light'; save(); },
    setModule: function (m) { if (m === 'manager' && !isAdminOrOwner()) return; state.activeModule = m; save(); },
    setCommTab: function (t) { state.commTab = t; save(); },
    setManagerTab: function (t) { state.managerTab = t; save(); },
    setProperty: function (id) { if (!canSeeAllProperties()) return; state.activePropertyId = id; state.selectedRoomKey = ''; var b = getBookData(); state.selectedBookKey = b.days.length ? b.days[0].key : 'important'; save(); },
    setBookKey: function (k) { state.selectedBookKey = k; save(); },
    saveDraft: function (o) { state.draft = o; return save(); }, clearDraft: function () { state.draft = null; save(); },
    getCurrentShift: getCurrentShift, getPropertyById: getPropertyById, getUserById: getUserById, getActiveUser: getActiveUser,
    isAdminOrOwner: isAdminOrOwner, canSeeAllProperties: canSeeAllProperties, canSeeReadReceipts: canSeeReadReceipts,
    getEffectivePropertyId: getEffectivePropertyId, getUsersForProperty: getUsersForProperty,
    getLogById: getLogById, getCoachingById: getCoachingById, getWorkOrderById: getWorkOrderById, getRoomById: getRoomById, getCoachingTemplateById: getCoachingTemplateById,
    getRoomKeyForLog: getRoomKeyForLog, isEligibleForCatchUp: isEligibleForCatchUp, isUnreadForCatchUp: isUnreadForCatchUp,
    getScopedLogs: getScopedLogs, getFilteredLogs: getFilteredLogs, getCatchUpLogs: getCatchUpLogs, getUnreadCount: getUnreadCount, getMentions: getMentions,
    getKPIs: getKPIs, getBookData: getBookData, getUpcomingReminders: getUpcomingReminders, getRoomSummary: getRoomSummary, getComplianceAudit: getComplianceAudit,
    createLog: createLog, updateLog: updateLog, togglePin: togglePin, archiveLog: archiveLog, setLogStatus: setLogStatus, addComment: addComment, toggleReaction: toggleReaction, markAsRead: markAsRead,
    getScopedRooms: getScopedRooms, getHousekeepingStats: getHousekeepingStats, setRoomStatus: setRoomStatus, assignRoomHousekeeper: assignRoomHousekeeper, toggleRoomRush: toggleRoomRush, addRoom: addRoom,
    getScheduleForProperty: getScheduleForProperty, assignShiftSlot: assignShiftSlot, getOpenShiftCount: getOpenShiftCount, getStaffHoursSummary: getStaffHoursSummary,
    getScopedWorkOrders: getScopedWorkOrders, getOpenWorkOrderCount: getOpenWorkOrderCount, createWorkOrder: createWorkOrder, setWorkOrderStatus: setWorkOrderStatus,
    getFilteredCoaching: getFilteredCoaching, createCoachingLog: createCoachingLog, updateCoachingLog: updateCoachingLog, setCoachingStatus: setCoachingStatus, deleteCoachingLog: deleteCoachingLog, addCoachingComment: addCoachingComment, createCoachingTemplate: createCoachingTemplate, deleteCoachingTemplate: deleteCoachingTemplate,
    addProperty: addProperty, updateProperty: updateProperty, deleteProperty: deleteProperty, addContact: addContact, deleteContact: deleteContact,
    addUser: addUser, updateUser: updateUser, deleteUser: deleteUser, setUser: setUser, findUserByPin: function (p) { return findPinOwner(p, null); },
    buildLogsCsv: buildLogsCsv
  };
})();
