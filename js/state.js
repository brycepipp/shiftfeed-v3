/* ShiftFeed 3.1 — State Manager (localStorage: shiftfeed_v3_1 — v1, v2.0, v2.1, v3.0 untouched) */
(function () {
  var STORAGE_KEY = 'shiftfeed_v3_1';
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
      commTab: 'book',                // book | feed | upcoming | rooms | dnr
      managerTab: 'overview',         // overview | coaching | team
      hkFilter: 'all',                // all | dirty | in_progress | inspecting | active_cleaning | dnd | clean | ooo
      hkView: 'all',                  // all | mine
      hkFloor: 'all',                 // all | 1 | 2 | 3 ...
      hkAssignee: 'all',
      hkSearch: '',
      hkLang: 'en',                   // en | es
      bookSearch: '',
      woFilter: 'all',
      auditPropertyId: 'all',
      auditRoleFilter: 'all',         // all | front_desk | housekeeping
      schedPropertyId: 'prop_bw',
      contactsPropertyId: '',
      dnrSearch: '',
      dnrShowLifted: false,
      checklistOpen: false,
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
      dnrList: clone(d.dnrList),
      shiftChecklists: {},
      rushAlerts: [],
      cleanRoomAlerts: [],
      seenFeedItems: {},
      selectedAccessUserId: 'u_cousin',
      coachingLogs: clone(d.coachingLogs),
      coachingTemplates: clone(d.coachingTemplates),
      draft: null
    };
  }

  function isHousekeepingUser(u) {
    return !!(u && String(u.role || '').toLowerCase().indexOf('housekeeping') !== -1);
  }
  function isMaintenanceUser(u) {
    return !!(u && String(u.role || '').toLowerCase().indexOf('maintenance') !== -1);
  }
  function buildPresetAccess(presetKey) {
    if (presetKey === 'admin' || presetKey === 'owner') {
      return {
        modules: { book: true, feed: true, upcoming: true, rooms: true, dnr: true, housekeeping: true, scheduling: true, maintenance: true, manager: true },
        caps: { allProperties: true, viewReadReceipts: true, editSchedule: true, manageRooms: true },
        feedPrefs: { frontDeskNotes: true, maintenanceTickets: true, rushRooms: true, hkDirectives: true, cleanRooms: false }
      };
    }
    if (presetKey === 'housekeeping_lead') {
      return {
        modules: { book: true, feed: false, upcoming: false, rooms: false, dnr: false, housekeeping: true, scheduling: true, maintenance: true, manager: false },
        caps: { allProperties: false, viewReadReceipts: false, editSchedule: false, manageRooms: true },
        feedPrefs: { frontDeskNotes: false, maintenanceTickets: false, rushRooms: false, hkDirectives: true, cleanRooms: false }
      };
    }
    if (presetKey === 'housekeeping') {
      return {
        modules: { book: true, feed: false, upcoming: false, rooms: false, dnr: false, housekeeping: true, scheduling: true, maintenance: true, manager: false },
        caps: { allProperties: false, viewReadReceipts: false, editSchedule: false, manageRooms: false },
        feedPrefs: { frontDeskNotes: false, maintenanceTickets: false, rushRooms: false, hkDirectives: true, cleanRooms: false }
      };
    }
    if (presetKey === 'maintenance') {
      return {
        modules: { book: true, feed: true, upcoming: true, rooms: true, dnr: false, housekeeping: true, scheduling: true, maintenance: true, manager: false },
        caps: { allProperties: false, viewReadReceipts: false, editSchedule: false, manageRooms: false },
        feedPrefs: { frontDeskNotes: true, maintenanceTickets: true, rushRooms: false, hkDirectives: true, cleanRooms: false }
      };
    }
    return {
      modules: { book: true, feed: true, upcoming: true, rooms: true, dnr: true, housekeeping: true, scheduling: true, maintenance: true, manager: false },
      caps: { allProperties: false, viewReadReceipts: false, editSchedule: false, manageRooms: false },
      feedPrefs: { frontDeskNotes: true, maintenanceTickets: false, rushRooms: true, hkDirectives: false, cleanRooms: false }
    };
  }
  function buildDefaultAccessForUser(u) {
    if (!u) return buildPresetAccess('front_desk');
    if (u.isOwner || u.isAdmin) return buildPresetAccess('admin');
    var role = String(u.role || '').toLowerCase();
    if (role.indexOf('housekeeping') !== -1) {
      return buildPresetAccess(role.indexOf('lead') !== -1 ? 'housekeeping_lead' : 'housekeeping');
    }
    if (role.indexOf('maintenance') !== -1) return buildPresetAccess('maintenance');
    return buildPresetAccess('front_desk');
  }
  function getUserConfig(u) {
    u = u || getActiveUser();
    var defs = buildDefaultAccessForUser(u);
    var ua = (u && u.access) || {};
    var uf = (u && u.feedPrefs) || {};
    var cfg = {
      modules: Object.assign({}, defs.modules, ua.modules || {}),
      caps: Object.assign({}, defs.caps, ua.caps || {}),
      feedPrefs: Object.assign({}, defs.feedPrefs, uf)
    };
    if (u && u.isOwner) {
      cfg.modules.manager = true;
      cfg.caps.allProperties = true;
      cfg.caps.viewReadReceipts = true;
    }
    return cfg;
  }
  function userHasCommTab(tab, u) {
    var cfg = getUserConfig(u || getActiveUser());
    return !!cfg.modules[tab];
  }
  function userHasModule(mod, u) {
    var cfg = getUserConfig(u || getActiveUser());
    if (mod === 'communications') {
      return ['book', 'feed', 'upcoming', 'rooms', 'dnr'].some(function (t) { return !!cfg.modules[t]; });
    }
    if (mod === 'manager') {
      return !!(u ? (u.isOwner || u.isAdmin || cfg.modules.manager) : (isAdminOrOwner() || cfg.modules.manager));
    }
    return !!cfg.modules[mod];
  }
  function getFirstAllowedCommTab(u) {
    var tabs = ['book', 'feed', 'upcoming', 'rooms', 'dnr'];
    for (var i = 0; i < tabs.length; i++) if (userHasCommTab(tabs[i], u)) return tabs[i];
    return 'book';
  }
  function getFirstAllowedModule(u) {
    var mods = ['communications', 'housekeeping', 'maintenance', 'scheduling', 'manager'];
    for (var i = 0; i < mods.length; i++) if (userHasModule(mods[i], u)) return mods[i];
    return 'communications';
  }

  function enforceUserScope(st) {
    var au = st.users.filter(function (u) { return u.id === st.activeUserId; })[0] || st.users[0];
    if (!au) return;
    st.activeUserId = au.id;
    var cfg = getUserConfig(au);
    var priv = !!(au.isOwner || au.isAdmin);
    if (!priv && !cfg.caps.allProperties) {
      st.activePropertyId = (au.propertyId && au.propertyId !== 'all') ? au.propertyId : st.properties[0].id;
      st.schedPropertyId = st.activePropertyId;
      if (st.filters && st.filters.status === 'archived') st.filters.status = 'all';
    }
    if (!userHasModule(st.activeModule, au)) {
      st.activeModule = getFirstAllowedModule(au);
    }
    if (st.activeModule === 'communications' && !userHasCommTab(st.commTab, au)) {
      st.commTab = getFirstAllowedCommTab(au);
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
      merged.seenFeedItems = merged.seenFeedItems || {};
      merged.cleanRoomAlerts = Array.isArray(merged.cleanRoomAlerts) ? merged.cleanRoomAlerts : [];
      merged.selectedAccessUserId = merged.selectedAccessUserId || 'u_cousin';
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
  function canAccessManager() { return isAdminOrOwner() || !!getUserConfig(getActiveUser()).modules.manager; }
  function isHousekeepingLeadOrAdmin() {
    var u = getActiveUser();
    return isAdminOrOwner() || !!getUserConfig(u).caps.manageRooms || !!(u && String(u.role || '').toLowerCase().indexOf('lead') !== -1);
  }
  function canSeeAllProperties() { return isAdminOrOwner() || !!getUserConfig(getActiveUser()).caps.allProperties; }
  function canSeeReadReceipts() { return isAdminOrOwner() || !!getUserConfig(getActiveUser()).caps.viewReadReceipts; }
  function canEditSchedule() { return isAdminOrOwner() || !!getUserConfig(getActiveUser()).caps.editSchedule; }
  function canEditLog(log) { return isAdminOrOwner() || !!(log && log.authorId === state.activeUserId); }
  function getEffectivePropertyId(overrideId) {
    var me = getActiveUser();
    if (!canSeeAllProperties()) return (me && me.propertyId && me.propertyId !== 'all') ? me.propertyId : state.properties[0].id;
    return overrideId !== undefined ? overrideId : state.activePropertyId;
  }
  function getLogById(id) { return state.logs.filter(function (l) { return l.id === id; })[0] || null; }
  function getCoachingById(id) { return state.coachingLogs.filter(function (c) { return c.id === id; })[0] || null; }
  function getWorkOrderById(id) { return state.workOrders.filter(function (w) { return w.id === id; })[0] || null; }
  function getRoomById(id) { return state.rooms.filter(function (r) { return r.id === id; })[0] || null; }
  function getDnrById(id) { return state.dnrList.filter(function (x) { return x.id === id; })[0] || null; }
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
  function isFeedItemSeen(itemId, uid) {
    uid = uid || state.activeUserId;
    var bucket = state.seenFeedItems && state.seenFeedItems[uid];
    return !!(bucket && bucket.indexOf(itemId) !== -1);
  }
  function markFeedItemSeen(itemId, uid) {
    uid = uid || state.activeUserId;
    if (!state.seenFeedItems) state.seenFeedItems = {};
    if (!state.seenFeedItems[uid]) state.seenFeedItems[uid] = [];
    if (state.seenFeedItems[uid].indexOf(itemId) === -1) {
      state.seenFeedItems[uid].push(itemId);
      save();
    }
  }
  function isLogInUserFeed(log, u) {
    if (!log) return false;
    u = u || getActiveUser();
    if (log.severity === 'per_tanna' || log.severity === 'critical') return true;
    var cfg = getUserConfig(u);
    if (log.category === 'Housekeeping') return !!(cfg.feedPrefs.hkDirectives || (u && (u.isOwner || u.isAdmin) && cfg.feedPrefs.frontDeskNotes));
    if (log.category === 'Maintenance') return !!(cfg.feedPrefs.maintenanceTickets || cfg.feedPrefs.frontDeskNotes);
    return !!cfg.feedPrefs.frontDeskNotes;
  }
  function getScopedLogs(includeArchived, overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return state.logs.filter(function (l) {
      if (!includeArchived && l.archived) return false;
      return pid === 'all' || l.propertyId === pid;
    });
  }
  function searchBookLogs(query) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    return getScopedLogs(false).filter(function (l) {
      var a = getUserById(l.authorId), p = getPropertyById(l.propertyId);
      var hay = [l.title, l.body, l.category, l.room, (l.tags || []).join(' '), a ? a.name : '', p ? p.name : ''].concat((l.comments || []).map(function (c) { return c.text; })).join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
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
    var me = getActiveUser(), uid = me ? me.id : state.activeUserId, sevMeta = window.ShiftFeedData.severities;
    return getScopedLogs(true, overridePid)
      .filter(function (l) { return isUnreadForCatchUp(l, uid) && isLogInUserFeed(l, me); })
      .sort(function (a, b) {
        var d = (sevMeta[b.severity] ? sevMeta[b.severity].rank : 0) - (sevMeta[a.severity] ? sevMeta[a.severity].rank : 0);
        return d || (new Date(b.createdAt) - new Date(a.createdAt));
      });
  }
  function getScopedCleanRoomAlerts(overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return (state.cleanRoomAlerts || []).filter(function (a) { return pid === 'all' || a.propertyId === pid; });
  }
  function getCatchUpItems(overridePid) {
    var me = getActiveUser(), uid = me ? me.id : state.activeUserId, cfg = getUserConfig(me);
    var items = [];
    getCatchUpLogs(overridePid).forEach(function (l) {
      items.push({ type: 'log', id: l.id, log: l, createdAt: l.createdAt });
    });
    if (cfg.feedPrefs.maintenanceTickets) {
      getScopedWorkOrders(overridePid).forEach(function (w) {
        if (w.status !== 'completed' && !isFeedItemSeen(w.id, uid)) {
          items.push({ type: 'wo', id: w.id, wo: w, createdAt: w.createdAt });
        }
      });
    }
    if (cfg.feedPrefs.rushRooms) {
      getScopedRushAlerts(overridePid).forEach(function (a) {
        if (!isFeedItemSeen(a.id, uid)) items.push({ type: 'rush', id: a.id, alert: a, createdAt: a.createdAt });
      });
    }
    if (cfg.feedPrefs.cleanRooms) {
      getScopedCleanRoomAlerts(overridePid).forEach(function (c) {
        if (!isFeedItemSeen(c.id, uid)) items.push({ type: 'clean_room', id: c.id, alert: c, createdAt: c.createdAt });
      });
    }
    return items;
  }
  function getUnreadCount() { return getCatchUpItems().length; }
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

  function getComplianceAudit(propFilter, roleFilter) {
    roleFilter = roleFilter || state.auditRoleFilter || 'all';
    var rows = [];
    state.users.forEach(function (u) {
      if (propFilter !== 'all' && !(u.isOwner || u.isAdmin || u.propertyId === propFilter)) return;
      var isHk = isHousekeepingUser(u);
      if (roleFilter === 'front_desk' && isHk) return;
      if (roleFilter === 'housekeeping' && !isHk) return;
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

  /* ===== Log CRUD (with Author/Admin Edit Guard) ===== */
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
    var l = getLogById(id); if (!l) return { entry: null, saved: false, error: 'Entry not found.' };
    if (!canEditLog(l)) return { entry: null, saved: false, error: 'Only the author, Owner, or Admin can edit this entry.' };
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

  /* ===== Quick 4-Item Shift-Close Checklist ===== */
  function getChecklistKey(overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    if (pid === 'all') pid = state.properties[0].id;
    return pid + '::' + todayYmd() + '::' + getCurrentShift();
  }
  function getShiftChecklist(overridePid) {
    var key = getChecklistKey(overridePid);
    return state.shiftChecklists[key] || {};
  }
  function toggleChecklistItem(idx, overridePid) {
    var key = getChecklistKey(overridePid);
    if (!state.shiftChecklists[key]) state.shiftChecklists[key] = {};
    var cur = state.shiftChecklists[key][idx];
    if (cur && cur.done) delete state.shiftChecklists[key][idx];
    else state.shiftChecklists[key][idx] = { done: true, by: getActiveUser().name, at: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) };
    save();
  }

  /* ===== Rush Room Ready Alerts ===== */
  function getScopedRushAlerts(overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return (state.rushAlerts || []).filter(function (a) { return pid === 'all' || a.propertyId === pid; });
  }
  function dismissRushAlert(id) {
    state.rushAlerts = (state.rushAlerts || []).filter(function (a) { return a.id !== id; });
    save();
  }

  /* ===== Housekeeping Module (Dynamic Per-Hotel Staff) ===== */
  function getScopedRooms(overridePid) {
    var pid = getEffectivePropertyId(overridePid);
    return state.rooms.filter(function (r) { return pid === 'all' || r.propertyId === pid; })
      .sort(function (a, b) { return a.number.localeCompare(b.number, undefined, { numeric: true }); });
  }
  function getHousekeepersForProperty(propId) {
    var names = ['Unassigned'];
    state.users.forEach(function (u) {
      if (!isHousekeepingUser(u)) return;
      if (propId === 'all' || u.propertyId === 'all' || u.propertyId === propId) {
        if (names.indexOf(u.name) === -1) names.push(u.name);
      }
    });
    return names;
  }
  function getFloorsForProperty(overridePid) {
    var seen = {}, floors = [];
    getScopedRooms(overridePid).forEach(function (r) {
      var m = String(r.number || '').match(/^(\d)/);
      if (m && !seen[m[1]]) { seen[m[1]] = true; floors.push(m[1]); }
    });
    return floors.sort(function (a, b) { return Number(a) - Number(b); });
  }
  function getHousekeepingStats(overridePid) {
    var list = getScopedRooms(overridePid);
    var stats = { total: list.length, clean: 0, dirty: 0, in_progress: 0, inspecting: 0, dnd: 0, ooo: 0, rush: 0 };
    list.forEach(function (r) {
      if (stats[r.status] !== undefined) stats[r.status]++;
      if (r.rush && r.status !== 'clean') stats.rush++;
    });
    stats.pctClean = stats.total ? Math.round((stats.clean / stats.total) * 100) : 0;
    return stats;
  }
  function setRoomStatus(roomId, status) {
    var r = getRoomById(roomId); if (!r) return null;
    var prevStatus = r.status;
    var wasRushReady = false;
    r.status = status;
    if (status === 'clean' && r.rush) {
      r.rush = false;
      wasRushReady = true;
      if (!state.rushAlerts) state.rushAlerts = [];
      state.rushAlerts.unshift({ id: 'ra_' + Date.now(), propertyId: r.propertyId, room: r.number, markedBy: getActiveUser().name, createdAt: new Date().toISOString() });
      if (state.rushAlerts.length > 10) state.rushAlerts.length = 10;
    } else if (status === 'clean' && prevStatus !== 'clean') {
      if (!state.cleanRoomAlerts) state.cleanRoomAlerts = [];
      state.cleanRoomAlerts.unshift({ id: 'cr_' + Date.now() + '_' + Math.floor(Math.random() * 100), propertyId: r.propertyId, room: r.number, markedBy: getActiveUser().name, createdAt: new Date().toISOString() });
      if (state.cleanRoomAlerts.length > 15) state.cleanRoomAlerts.length = 15;
    }
    save();
    return { room: r, wasRushReady: wasRushReady, becameOoo: status === 'ooo' && prevStatus !== 'ooo' };
  }
  function assignRoomHousekeeper(roomId, name) {
    if (!isHousekeepingLeadOrAdmin()) return null;
    var r = getRoomById(roomId); if (!r) return null;
    r.assignee = name; save(); return r;
  }
  function toggleRoomRush(roomId) { var r = getRoomById(roomId); if (!r) return null; r.rush = !r.rush; save(); return r; }
  function addRoom(data) {
    var pid = canSeeAllProperties() ? data.propertyId : getEffectivePropertyId();
    if (!pid || pid === 'all') pid = state.properties[0].id;
    var room = { id: 'rm_' + Date.now(), propertyId: pid, number: String(data.number || '').trim(), type: String(data.type || 'Standard').trim(), status: data.status || 'dirty', stayType: data.stayType || 'Vacant', assignee: data.assignee || 'Unassigned', rush: !!data.rush, note: String(data.note || '').trim() };
    if (!room.number) return null;
    state.rooms.push(room); save(); return room;
  }
  function updateRoom(id, data) {
    var r = getRoomById(id); if (!r) return null;
    if (data.number !== undefined && String(data.number).trim()) r.number = String(data.number).trim();
    if (data.type !== undefined) r.type = String(data.type).trim();
    if (data.stayType !== undefined) r.stayType = data.stayType;
    if (data.status !== undefined) r.status = data.status;
    if (data.assignee !== undefined && isHousekeepingLeadOrAdmin()) r.assignee = data.assignee;
    if (data.note !== undefined) r.note = String(data.note).trim();
    if (data.rush !== undefined) r.rush = !!data.rush;
    save(); return r;
  }
  function deleteRoom(id) {
    if (!isHousekeepingLeadOrAdmin()) return false;
    state.rooms = state.rooms.filter(function (r) { return r.id !== id; });
    save(); return true;
  }
  function startNewHousekeepingDay(overridePid) {
    if (!isHousekeepingLeadOrAdmin()) return { ok: false, error: 'Only Housekeeping Lead, Admin, or Owner can reset the board.' };
    var count = 0;
    getScopedRooms(overridePid).forEach(function (r) {
      if (r.status === 'ooo') return;
      if (r.stayType !== 'Vacant') {
        r.status = 'dirty';
        count++;
      }
      r.rush = false;
    });
    save();
    return { ok: true, resetCount: count };
  }
  function createSupplyRequest(data) {
    var items = (data.items || []).filter(Boolean);
    var extra = String(data.note || '').trim();
    var summary = items.join(', ') + (extra ? (items.length ? ' — ' + extra : extra) : '');
    if (!summary) return null;
    return createWorkOrder({
      propertyId: data.propertyId,
      room: data.area || 'Housekeeping Closet',
      title: 'Supply Restock: ' + summary,
      priority: data.urgent ? 'High' : 'Normal',
      vendor: 'Housekeeping Supply',
      notes: 'Requested by ' + getActiveUser().name + (extra ? '\nNotes: ' + extra : '')
    });
  }

  /* ===== Shift Scheduling Module (Owner/Admin Locked + Housekeeping Row) ===== */
  function getScheduleForProperty(propId) {
    var pid = (!propId || propId === 'all') ? state.properties[0].id : propId;
    if (!state.schedules[pid]) {
      state.schedules[pid] = {
        morning: ['', '', '', '', '', '', ''],
        evening: ['', '', '', '', '', '', ''],
        night: ['', '', '', '', '', '', ''],
        housekeeping: ['', '', '', '', '', '', '']
      };
    }
    if (!state.schedules[pid].housekeeping) state.schedules[pid].housekeeping = ['', '', '', '', '', '', ''];
    return { propId: pid, grid: state.schedules[pid] };
  }
  function assignShiftSlot(propId, shiftKey, dayIdx, userId) {
    if (!canEditSchedule()) return { ok: false, error: 'Only Owner or Admin can edit the schedule.' };
    var sc = getScheduleForProperty(propId);
    sc.grid[shiftKey][dayIdx] = userId || '';
    save();
    return { ok: true };
  }
  function getOpenShiftCount(propId) {
    var pid = getEffectivePropertyId(propId);
    var pids = pid === 'all' ? state.properties.map(function (p) { return p.id; }) : [pid];
    var open = 0;
    pids.forEach(function (id) {
      var grid = getScheduleForProperty(id).grid;
      window.ShiftFeedData.shiftSlots.forEach(function (s) {
        (grid[s.key] || []).forEach(function (uid) { if (!uid) open++; });
      });
    });
    return open;
  }
  function getStaffHoursSummary(propId) {
    var grid = getScheduleForProperty(propId).grid;
    var map = {};
    window.ShiftFeedData.shiftSlots.forEach(function (s) {
      (grid[s.key] || []).forEach(function (uid) {
        if (!uid) return;
        map[uid] = (map[uid] || 0) + (s.len || 8);
      });
    });
    return Object.keys(map).map(function (uid) { return { user: getUserById(uid), hours: map[uid] }; })
      .filter(function (x) { return !!x.user; })
      .sort(function (a, b) { return b.hours - a.hours; });
  }

  /* ===== Maintenance Work Orders Module (Full Drawer + OOO Auto-Sync) ===== */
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
      cost: String(data.cost || '').trim(),
      reportedBy: getActiveUser().name, createdAt: new Date().toISOString(), notes: String(data.notes || '').trim(),
      attachments: [], updates: []
    };
    if (!wo.title) return null;
    state.workOrders.unshift(wo);
    if (data.markRoomOoo && wo.room) {
      var rm = state.rooms.filter(function (r) { return r.propertyId === pid && r.number.toLowerCase() === wo.room.toLowerCase(); })[0];
      if (rm) rm.status = 'ooo';
    }
    save(); return wo;
  }
  function updateWorkOrder(id, data) {
    var w = getWorkOrderById(id); if (!w) return null;
    if (data.title !== undefined && String(data.title).trim()) w.title = String(data.title).trim();
    if (data.room !== undefined) w.room = String(data.room).trim();
    if (data.priority !== undefined) w.priority = data.priority;
    if (data.vendor !== undefined) w.vendor = String(data.vendor).trim();
    if (data.cost !== undefined) w.cost = String(data.cost).trim();
    if (data.notes !== undefined) w.notes = String(data.notes).trim();
    save(); return w;
  }
  function addWorkOrderUpdate(id, text) {
    var w = getWorkOrderById(id), clean = String(text || '').trim(); if (!w || !clean) return null;
    if (!w.updates) w.updates = [];
    w.updates.push({ id: 'wou_' + Date.now(), author: getActiveUser().name, at: new Date().toISOString(), text: clean });
    save(); return w;
  }
  function addWorkOrderAttachment(id, att) {
    var w = getWorkOrderById(id); if (!w || !att) return null;
    if (!w.attachments) w.attachments = [];
    w.attachments.push(att);
    save(); return w;
  }
  function deleteWorkOrder(id) {
    if (!isAdminOrOwner()) return false;
    state.workOrders = state.workOrders.filter(function (w) { return w.id !== id; });
    save(); return true;
  }
  function setWorkOrderStatus(id, status) {
    var w = getWorkOrderById(id); if (!w) return null;
    w.status = status;
    var matchingOooRoom = null;
    if (status === 'completed' && w.room) {
      matchingOooRoom = state.rooms.filter(function (r) {
        return r.propertyId === w.propertyId && r.number.toLowerCase() === String(w.room).toLowerCase() && r.status === 'ooo';
      })[0] || null;
    }
    save();
    return { wo: w, matchingOooRoom: matchingOooRoom };
  }

  /* ===== Shared Do Not Rent (DNR) List Across ALL Hotels ===== */
  function getFilteredDnr() {
    var q = String(state.dnrSearch || '').trim().toLowerCase();
    return (state.dnrList || []).filter(function (item) {
      if (!state.dnrShowLifted && !item.active) return false;
      if (q) {
        var p = getPropertyById(item.propertyId);
        var hay = [item.guestName, item.reason, item.addedBy, p ? p.name : ''].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) { return (b.dateAdded || '').localeCompare(a.dateAdded || ''); });
  }
  function addDnrEntry(data) {
    var name = String(data.guestName || '').trim(); if (!name) return null;
    var pid = canSeeAllProperties() ? data.propertyId : getEffectivePropertyId();
    if (!pid || pid === 'all') pid = state.properties[0].id;
    var entry = { id: 'dnr_' + Date.now(), guestName: name, propertyId: pid, dateAdded: todayYmd(), addedBy: getActiveUser().name, reason: String(data.reason || '').trim(), active: true };
    if (!state.dnrList) state.dnrList = [];
    state.dnrList.unshift(entry); save(); return entry;
  }
  function toggleDnrActive(id) {
    if (!isAdminOrOwner()) return null;
    var item = getDnrById(id); if (!item) return null;
    item.active = !item.active; save(); return item;
  }
  function deleteDnrEntry(id) {
    if (!isAdminOrOwner()) return false;
    state.dnrList = (state.dnrList || []).filter(function (x) { return x.id !== id; });
    save(); return true;
  }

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
  function toggleUserAccess(userId, group, key) {
    if (!canAccessManager()) return { ok: false, error: 'Only Owner or Admin can modify access.' };
    var u = getUserById(userId); if (!u) return { ok: false, error: 'User not found.' };
    if (group === 'modules' && u.isOwner && key === 'manager') {
      return { ok: false, error: 'Manager Panel cannot be removed from an Owner account.' };
    }
    var cfg = getUserConfig(u);
    if (!u.access) u.access = { modules: clone(cfg.modules), caps: clone(cfg.caps) };
    else { u.access.modules = Object.assign({}, cfg.modules, u.access.modules); u.access.caps = Object.assign({}, cfg.caps, u.access.caps); }
    if (!u.feedPrefs) u.feedPrefs = clone(cfg.feedPrefs);
    else u.feedPrefs = Object.assign({}, cfg.feedPrefs, u.feedPrefs);

    if (group === 'modules') {
      var nextVal = !u.access.modules[key];
      if (!nextVal) {
        var modKeys = Object.keys(u.access.modules);
        var enabledCount = modKeys.filter(function (k) { return k !== key && u.access.modules[k]; }).length;
        if (enabledCount < 1) return { ok: false, error: 'At least one module or tab must stay enabled.' };
      }
      u.access.modules[key] = nextVal;
    } else if (group === 'caps') {
      if (u.isOwner && (key === 'allProperties' || key === 'viewReadReceipts')) {
        return { ok: false, error: 'This permission is locked ON for Owner accounts.' };
      }
      u.access.caps[key] = !u.access.caps[key];
    } else if (group === 'feedPrefs') {
      u.feedPrefs[key] = !u.feedPrefs[key];
    }
    enforceUserScope(state);
    save();
    return { ok: true, user: u };
  }
  function applyUserAccessPreset(userId, presetKey) {
    if (!canAccessManager()) return { ok: false, error: 'Only Owner or Admin can modify access.' };
    var u = getUserById(userId); if (!u) return { ok: false, error: 'User not found.' };
    var preset = buildPresetAccess(presetKey);
    u.access = { modules: clone(preset.modules), caps: clone(preset.caps) };
    u.feedPrefs = clone(preset.feedPrefs);
    if (u.isOwner) {
      u.access.modules.manager = true;
      u.access.caps.allProperties = true;
      u.access.caps.viewReadReceipts = true;
    }
    enforceUserScope(state);
    save();
    return { ok: true, user: u };
  }
  function addUser(d) {
    var name = String(d.name || '').trim(); if (!name) return { ok: false, error: 'Name required.' };
    var pin = String(d.pin || '').replace(/\D/g, '').slice(0, 4); if (pin.length < 4) return { ok: false, error: '4-digit PIN required.' };
    var conf = findPinOwner(pin, null); if (conf) return { ok: false, error: 'PIN already used by ' + conf.name + '.' };
    var role = d.role || 'Front Desk', isOw = role === 'Owner', isAd = isOw || role === 'Admin';
    var u = { id: 'u_' + Date.now(), name: name, role: role, isOwner: isOw, isAdmin: isAd, pin: pin, avatar: makeShort(name), color: isHousekeepingUser({ role: role }) ? '#0F766E' : '#1D4ED8', propertyId: isAd ? 'all' : (d.propertyId || state.properties[0].id) };
    var def = buildDefaultAccessForUser(u);
    u.access = { modules: def.modules, caps: def.caps };
    u.feedPrefs = def.feedPrefs;
    state.users.push(u); save(); return { ok: true, user: u };
  }
  function updateUser(id, d) {
    var u = getUserById(id); if (!u) return { ok: false, error: 'Not found.' };
    var pin = String(d.pin || '').replace(/\D/g, '').slice(0, 4); if (pin.length < 4) return { ok: false, error: '4-digit PIN required.' };
    var conf = findPinOwner(pin, id); if (conf) return { ok: false, error: 'PIN already used by ' + conf.name + '.' };
    var prevRole = u.role;
    var role = d.role || u.role, isOw = role === 'Owner', isAd = isOw || role === 'Admin';
    if (u.isOwner && !isOw && state.users.filter(function (x) { return x.isOwner; }).length <= 1) return { ok: false, error: 'At least one Owner required.' };
    u.name = d.name.trim(); u.avatar = makeShort(u.name); u.role = role; u.isOwner = isOw; u.isAdmin = isAd; u.pin = pin; u.propertyId = isAd ? 'all' : (d.propertyId || state.properties[0].id);
    if (prevRole !== role || !u.access || !u.feedPrefs) {
      var def = buildDefaultAccessForUser(u);
      if (prevRole !== role) {
        u.access = { modules: def.modules, caps: def.caps };
        u.feedPrefs = def.feedPrefs;
      } else {
        u.access = u.access || { modules: def.modules, caps: def.caps };
        u.feedPrefs = u.feedPrefs || def.feedPrefs;
      }
    }
    enforceUserScope(state); save(); return { ok: true, user: u };
  }
  function deleteUser(id) {
    if (id === state.activeUserId) return { ok: false, error: 'Switch accounts before removing this user.' };
    state.users = state.users.filter(function (u) { return u.id !== id; }); save(); return { ok: true };
  }
  function setUser(id) {
    var u = getUserById(id); if (!u) return false;
    state.activeUserId = id; state.filters = defaultFilters(); state.selectedRoomKey = '';
    state.hkFilter = 'all'; state.hkFloor = 'all'; state.hkAssignee = 'all'; state.hkSearch = '';
    if (isHousekeepingUser(u) && userHasModule('housekeeping', u)) {
      state.activeModule = 'housekeeping';
      state.hkView = 'mine';
    } else {
      state.activeModule = userHasModule('communications', u) ? 'communications' : getFirstAllowedModule(u);
      state.commTab = getFirstAllowedCommTab(u);
      state.hkView = 'all';
    }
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
    setModule: function (m) { if (!userHasModule(m, getActiveUser())) return; state.activeModule = m; if (m === 'communications' && !userHasCommTab(state.commTab, getActiveUser())) state.commTab = getFirstAllowedCommTab(getActiveUser()); save(); },
    setCommTab: function (t) { if (!userHasCommTab(t, getActiveUser())) return; state.commTab = t; save(); },
    setManagerTab: function (t) { state.managerTab = t; save(); },
    setProperty: function (id) { if (!canSeeAllProperties()) return; state.activePropertyId = id; if (id !== 'all') state.schedPropertyId = id; state.selectedRoomKey = ''; state.hkAssignee = 'all'; state.hkFloor = 'all'; var b = getBookData(); state.selectedBookKey = b.days.length ? b.days[0].key : 'important'; save(); },
    setBookKey: function (k) { state.selectedBookKey = k; save(); },
    saveDraft: function (o) { state.draft = o; return save(); }, clearDraft: function () { state.draft = null; save(); },
    getCurrentShift: getCurrentShift, getPropertyById: getPropertyById, getUserById: getUserById, getActiveUser: getActiveUser,
    isHousekeepingUser: isHousekeepingUser, isMaintenanceUser: isMaintenanceUser, isHousekeepingLeadOrAdmin: isHousekeepingLeadOrAdmin,
    isAdminOrOwner: isAdminOrOwner, canAccessManager: canAccessManager, canSeeAllProperties: canSeeAllProperties, canSeeReadReceipts: canSeeReadReceipts,
    canEditSchedule: canEditSchedule, canEditLog: canEditLog,
    getUserConfig: getUserConfig, userHasModule: userHasModule, userHasCommTab: userHasCommTab,
    getFirstAllowedModule: getFirstAllowedModule, getFirstAllowedCommTab: getFirstAllowedCommTab,
    toggleUserAccess: toggleUserAccess, applyUserAccessPreset: applyUserAccessPreset,
    getEffectivePropertyId: getEffectivePropertyId, getUsersForProperty: getUsersForProperty,
    getLogById: getLogById, getCoachingById: getCoachingById, getWorkOrderById: getWorkOrderById, getRoomById: getRoomById, getDnrById: getDnrById, getCoachingTemplateById: getCoachingTemplateById,
    getRoomKeyForLog: getRoomKeyForLog, isEligibleForCatchUp: isEligibleForCatchUp, isUnreadForCatchUp: isUnreadForCatchUp,
    isFeedItemSeen: isFeedItemSeen, markFeedItemSeen: markFeedItemSeen, isLogInUserFeed: isLogInUserFeed,
    getScopedLogs: getScopedLogs, searchBookLogs: searchBookLogs, getFilteredLogs: getFilteredLogs,
    getCatchUpLogs: getCatchUpLogs, getCatchUpItems: getCatchUpItems, getUnreadCount: getUnreadCount, getMentions: getMentions,
    getKPIs: getKPIs, getBookData: getBookData, getUpcomingReminders: getUpcomingReminders, getRoomSummary: getRoomSummary, getComplianceAudit: getComplianceAudit,
    createLog: createLog, updateLog: updateLog, togglePin: togglePin, archiveLog: archiveLog, setLogStatus: setLogStatus, addComment: addComment, toggleReaction: toggleReaction, markAsRead: markAsRead,
    getShiftChecklist: getShiftChecklist, toggleChecklistItem: toggleChecklistItem,
    getScopedRushAlerts: getScopedRushAlerts, getScopedCleanRoomAlerts: getScopedCleanRoomAlerts, dismissRushAlert: dismissRushAlert,
    getScopedRooms: getScopedRooms, getHousekeepersForProperty: getHousekeepersForProperty, getFloorsForProperty: getFloorsForProperty, getHousekeepingStats: getHousekeepingStats,
    setRoomStatus: setRoomStatus, assignRoomHousekeeper: assignRoomHousekeeper, toggleRoomRush: toggleRoomRush, addRoom: addRoom, updateRoom: updateRoom, deleteRoom: deleteRoom, startNewHousekeepingDay: startNewHousekeepingDay, createSupplyRequest: createSupplyRequest,
    getScheduleForProperty: getScheduleForProperty, assignShiftSlot: assignShiftSlot, getOpenShiftCount: getOpenShiftCount, getStaffHoursSummary: getStaffHoursSummary,
    getScopedWorkOrders: getScopedWorkOrders, getOpenWorkOrderCount: getOpenWorkOrderCount, createWorkOrder: createWorkOrder, updateWorkOrder: updateWorkOrder, addWorkOrderUpdate: addWorkOrderUpdate, addWorkOrderAttachment: addWorkOrderAttachment, deleteWorkOrder: deleteWorkOrder, setWorkOrderStatus: setWorkOrderStatus,
    getFilteredDnr: getFilteredDnr, addDnrEntry: addDnrEntry, toggleDnrActive: toggleDnrActive, deleteDnrEntry: deleteDnrEntry,
    getFilteredCoaching: getFilteredCoaching, createCoachingLog: createCoachingLog, updateCoachingLog: updateCoachingLog, setCoachingStatus: setCoachingStatus, deleteCoachingLog: deleteCoachingLog, addCoachingComment: addCoachingComment, createCoachingTemplate: createCoachingTemplate, deleteCoachingTemplate: deleteCoachingTemplate,
    addProperty: addProperty, updateProperty: updateProperty, deleteProperty: deleteProperty, addContact: addContact, deleteContact: deleteContact,
    addUser: addUser, updateUser: updateUser, deleteUser: deleteUser, setUser: setUser, findUserByPin: function (p) { return findPinOwner(p, null); },
    buildLogsCsv: buildLogsCsv
  };
})();
