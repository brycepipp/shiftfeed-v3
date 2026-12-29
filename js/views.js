/* ShiftFeed 3.1 — Sharp Executive Views (SVG Icons, Zero Emoji Clutter, Full Ops Suite) */
(function () {
  var S = function () { return window.ShiftFeedState; };
  var D = function () { return window.ShiftFeedData; };

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function hkT(key) {
    var lang = S().get().hkLang === 'es' ? 'es' : 'en';
    var dict = D().hkI18n[lang] || D().hkI18n.en;
    return dict[key] || D().hkI18n.en[key] || key;
  }

  function icon(name, size) {
    size = size || 16;
    var p = {
      logo: '<path d="M43 19H28a8 8 0 0 0 0 16h8a8 8 0 0 1 0 16H21" stroke="#FFF" stroke-width="5.5" stroke-linecap="round"/><path d="M38 12l8 7-8 7M26 44l-8 7 8 7" stroke="#FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
      feed: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      door: '<path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><circle cx="15" cy="12" r="1"/>',
      hk: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
      clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
      wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      ban: '<circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>',
      phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L9.09 10.91a16 16 0 0 0 4 4l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
      search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
      plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
      moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
      menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
      eye: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/>',
      alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      pin: '<path d="M12 17v5"/><path d="M5 17h14l-1.5-5V5h1V3h-13v2h1v7L5 17z"/>',
      x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>',
      print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
      lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
      sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
      history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/><polyline points="12 7 12 12 15 15"/>'
    };
    if (name === 'logo') return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" fill="none">' + p.logo + '</svg>';
    return '<span class="svg-ic" aria-hidden="true"><svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (p[name] || '') + '</svg></span>';
  }

  function fmtTime(iso) { return iso ? new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : ''; }
  function fmtDT(iso) {
    if (!iso) return '';
    var d = new Date(iso), now = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
    if (d.toDateString() === now.toDateString()) return 'Today, ' + fmtTime(iso);
    if (d.toDateString() === y.toDateString()) return 'Yesterday, ' + fmtTime(iso);
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + fmtTime(iso);
  }
  function fmtGroup(l) {
    var d = new Date(l.createdAt), now = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
    var day = d.toDateString() === now.toDateString() ? 'Today' : (d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }));
    return day + (l.shift ? ' — ' + l.shift : '');
  }
  function fmtReminder(ymd) {
    if (!ymd) return '';
    var pts = ymd.split('-'), target = new Date(Number(pts[0]), Number(pts[1]) - 1, Number(pts[2])), today = new Date(); today.setHours(0, 0, 0, 0);
    var diff = Math.round((target - today) / 86400000), lbl = target.toLocaleDateString([], { month: 'short', day: 'numeric' });
    return diff === 0 ? 'Due Today' : (diff === 1 ? 'Due Tomorrow' : (diff > 1 ? 'Due ' + lbl : 'Overdue ' + lbl));
  }
  function sevBadge(sevKey) {
    var s = D().severities[sevKey] || D().severities.fyi;
    return '<span class="badge badge-sev-' + esc(sevKey) + '"><span class="sev-dot"></span>' + esc(s.label) + '</span>';
  }
  function hasAnyFilter(f) {
    return (f.search && f.search.trim()) || f.severity !== 'all' || f.status !== 'all' || f.category !== 'all' || f.datePreset !== 'all' || !!f.tag || !!f.roomKey || f.unreadOnly || f.pinnedOnly;
  }

  /* ===== Left Sidebar (Logo + Royal Blue Suite Module Switcher) ===== */
  function renderSidebar(sidebarOpen) {
    var st = S().get(), me = S().getActiveUser();
    var unread = S().getUnreadCount(), openWo = S().getOpenWorkOrderCount(), openShifts = S().getOpenShiftCount();
    var hkDirty = S().getHousekeepingStats().dirty;
    var activeCoaching = st.coachingLogs.filter(function (c) { return c.status !== 'resolved'; }).length;
    var activeDnr = (st.dnrList || []).filter(function (x) { return x.active; }).length;
    var homeLabel = me.propertyId === 'all' ? 'All Properties' : ((S().getPropertyById(me.propertyId) || {}).name || '');

    var suiteModule = st.activeModule === 'manager' ? S().getFirstAllowedModule(me) : st.activeModule;
    var suiteItems = [
      { key: 'communications', label: 'DeskFeed Communications' },
      { key: 'housekeeping',   label: 'Housekeeping' },
      { key: 'scheduling',     label: 'Shift Scheduling' },
      { key: 'maintenance',    label: 'Maintenance' }
    ].filter(function (it) { return S().userHasModule(it.key, me); });
    var suiteOptions = suiteItems.map(function (it) {
      return '<option value="' + it.key + '"' + (suiteModule === it.key ? ' selected' : '') + '>' + it.label + '</option>';
    }).join('');

    function navBtn(mod, label, ic, badgeHtml, extraCls) {
      if (!S().userHasModule(mod, me)) return '';
      return '<button type="button" class="nav-item' + (st.activeModule === mod ? ' active' : '') + (extraCls || '') + '" data-action="switch-module" data-module="' + mod + '">' + icon(ic, 16) + '<span>' + label + '</span>' + (badgeHtml || '') + '</button>';
    }

    var commSub = '';
    if (st.activeModule === 'communications' && S().userHasModule('communications', me)) {
      commSub =
        '<div><div class="nav-group-label">Communications</div><div class="nav-list">' +
          (S().userHasCommTab('book', me) ? '<button type="button" class="nav-item' + (st.commTab === 'book' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="book">' + icon('book', 16) + '<span>The Book</span>' + (unread > 0 ? '<span class="nav-badge">' + unread + '</span>' : '') + '</button>' : '') +
          (S().userHasCommTab('feed', me) ? '<button type="button" class="nav-item' + (st.commTab === 'feed' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="feed">' + icon('feed', 16) + '<span>Shift Feed</span></button>' : '') +
          (S().userHasCommTab('upcoming', me) ? '<button type="button" class="nav-item' + (st.commTab === 'upcoming' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="upcoming">' + icon('calendar', 16) + '<span>Reminders</span></button>' : '') +
          (S().userHasCommTab('rooms', me) ? '<button type="button" class="nav-item' + (st.commTab === 'rooms' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="rooms">' + icon('door', 16) + '<span>Room History</span></button>' : '') +
          (S().userHasCommTab('dnr', me) ? '<button type="button" class="nav-item' + (st.commTab === 'dnr' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="dnr">' + icon('ban', 16) + '<span>DNR List</span>' + (activeDnr ? '<span class="nav-badge warn">' + activeDnr + '</span>' : '') + '</button>' : '') +
        '</div></div>';
    }

    var opsButtons = [
      navBtn('communications', 'Communications', 'book', (st.activeModule !== 'communications' && unread > 0) ? '<span class="nav-badge">' + unread + '</span>' : ''),
      navBtn('housekeeping', 'Housekeeping', 'hk', hkDirty > 0 ? '<span class="nav-badge subtle">' + hkDirty + ' dirty</span>' : ''),
      navBtn('scheduling', 'Shift Scheduling', 'clock', openShifts > 0 ? '<span class="nav-badge warn">' + openShifts + ' open</span>' : ''),
      navBtn('maintenance', 'Maintenance', 'wrench', openWo > 0 ? '<span class="nav-badge subtle">' + openWo + '</span>' : '')
    ].join('');

    return (
      '<div class="sidebar-scrim' + (sidebarOpen ? ' open' : '') + '" data-action="close-sidebar"></div>' +
      '<aside class="sidebar' + (sidebarOpen ? ' open' : '') + '" aria-label="Primary navigation">' +
        '<div class="sidebar-brand-block">' +
          '<div class="brand-row">' +
            '<button type="button" class="brand-lockup" data-action="go-home">' +
              '<span class="brand-icon">' + icon('logo', 24) + '</span>' +
              '<span class="brand-wordmark">Shift<span>Feed</span></span>' +
            '</button>' +
            '<button type="button" class="brand-ver" data-action="open-patch-notes" title="Patch Notes &amp; Version History">3.1</button>' +
          '</div>' +
          '<div class="suite-switcher">' +
            '<label class="suite-label" for="suite-module-select">Workspace Module</label>' +
            '<select id="suite-module-select" class="suite-select" aria-label="Switch workspace module">' + suiteOptions + '</select>' +
          '</div>' +
        '</div>' +
        '<nav class="sidebar-nav">' +
          commSub +
          (opsButtons ? '<div><div class="nav-group-label">Operations Suite</div><div class="nav-list">' + opsButtons + '</div></div>' : '') +
          (S().canAccessManager()
            ? '<div><div class="nav-group-label">Administration</div><div class="nav-list">' +
                navBtn('manager', 'Manager Panel', 'shield', activeCoaching > 0 ? '<span class="nav-badge">' + activeCoaching + '</span>' : '', ' nav-manager') +
              '</div></div>'
            : '') +
        '</nav>' +
        '<div class="sidebar-footer">' +
          '<button type="button" class="sidebar-user-btn" data-action="open-switch-user">' +
            '<span class="user-avatar" style="background:' + esc(me.color) + '">' + esc(me.avatar) + '</span>' +
            '<span style="min-width:0;flex:1;">' +
              '<span class="sidebar-user-name">' + esc(me.name) + '</span>' +
              '<span class="sidebar-user-role">' + esc(me.role) + ' • ' + esc(homeLabel) + '</span>' +
            '</span>' +
          '</button>' +
        '</div>' +
      '</aside>'
    );
  }

  /* ===== Top Utility Header ===== */
  function renderTopbar() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    var activeProp = effPid === 'all' ? null : S().getPropertyById(effPid);
    var commTitles = { book: 'The Book', feed: 'Shift Feed', upcoming: 'Reminders', rooms: 'Room History', dnr: 'Do Not Rent List' };
    var modMeta = {
      communications: { kicker: 'DeskFeed Communications', title: commTitles[st.commTab] || 'The Book', cta: st.commTab === 'dnr' ? 'Add DNR Guest' : 'New Note', ctaAction: st.commTab === 'dnr' ? 'open-add-dnr' : 'open-new-log' },
      housekeeping:   { kicker: 'Operations Suite', title: 'Housekeeping Board', cta: 'Add Room', ctaAction: 'open-add-room' },
      scheduling:     { kicker: 'Operations Suite', title: 'Shift Scheduling', cta: 'Print Schedule', ctaAction: 'print-schedule' },
      maintenance:    { kicker: 'Operations Suite', title: 'Maintenance Work Orders', cta: 'New Work Order', ctaAction: 'open-new-wo' },
      manager:        { kicker: 'Administration', title: 'Manager Panel', cta: 'Export CSV', ctaAction: 'export-csv' }
    }[st.activeModule] || { kicker: 'ShiftFeed', title: 'Overview', cta: 'New Note', ctaAction: 'open-new-log' };

    var propCtl = S().canSeeAllProperties()
      ? '<div class="property-select-wrap"><span class="property-dot" style="background:' + esc(activeProp ? activeProp.color : '#1D4ED8') + '"></span><select id="property-switcher" class="property-select" aria-label="Property"><option value="all"' + (st.activePropertyId === 'all' ? ' selected' : '') + '>All Properties</option>' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (st.activePropertyId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '<option value="__add__">+ Add Property…</option></select></div>'
      : '<div class="property-locked-pill"><span class="property-dot" style="background:' + esc(activeProp ? activeProp.color : '#1D4ED8') + '"></span><span>' + esc(activeProp ? activeProp.name : 'Hotel') + '</span></div>';

    return (
      '<header class="topbar">' +
        '<div class="topbar-left">' +
          '<button type="button" class="btn btn-icon mobile-menu-btn" data-action="toggle-sidebar" aria-label="Open menu">' + icon('menu', 18) + '</button>' +
          '<button type="button" class="btn btn-icon patch-menu-btn" data-action="open-patch-notes" title="Patch Notes &amp; Version History" aria-label="Patch Notes &amp; Version History">' + icon('menu', 18) + '</button>' +
          '<div class="topbar-title-wrap"><span class="topbar-kicker">' + esc(modMeta.kicker) + '</span><span class="topbar-title">' + esc(modMeta.title) + '</span></div>' +
        '</div>' +
        '<div class="topbar-right">' +
          propCtl +
          '<button type="button" class="btn btn-sm patch-mobile-btn" data-action="open-patch-notes" title="Patch Notes">' + icon('history', 14) + '<span>v3.1</span></button>' +
          '<button type="button" class="btn btn-sm" data-action="open-contacts">' + icon('phone', 14) + '<span>Contacts</span></button>' +
          '<button type="button" class="btn btn-icon" data-action="toggle-theme" aria-label="Toggle dark mode">' + icon(st.theme === 'dark' ? 'sun' : 'moon', 16) + '</button>' +
          '<button type="button" class="btn btn-primary" data-action="' + modMeta.ctaAction + '">' + (modMeta.ctaAction === 'print-schedule' ? icon('print', 14) : icon('plus', 14)) + '<span>' + esc(modMeta.cta) + '</span></button>' +
        '</div>' +
      '</header>'
    );
  }

  /* ===== Right-Side Live Operations Rail ===== */
  function renderOpsRail() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    var hk = S().getHousekeepingStats(), openWo = S().getOpenWorkOrderCount(), openShifts = S().getOpenShiftCount();
    var rushAlerts = S().getUserConfig(S().getActiveUser()).feedPrefs.rushRooms ? S().getScopedRushAlerts() : [];
    var prop = effPid === 'all' ? st.properties[0] : (S().getPropertyById(effPid) || st.properties[0]);
    var contacts = (prop.contacts || []).slice(0, 3);
    var highNotes = S().getScopedLogs(false).filter(function (l) { return (l.severity === 'critical' || l.severity === 'per_tanna') && l.status !== 'resolved'; }).slice(0, 3);

    var rushCard = rushAlerts.length
      ? '<div class="rail-card rail-card-success"><div class="rail-head"><span class="rail-title" style="color:var(--success);">' + icon('check', 13) + ' Rush Rooms Ready</span></div>' +
          rushAlerts.map(function (a) {
            return '<div class="rail-list-item"><span><strong>Room ' + esc(a.room) + '</strong> clean</span><button type="button" class="rail-link" data-action="dismiss-rush-alert" data-id="' + esc(a.id) + '">Dismiss</button></div>';
          }).join('') +
        '</div>'
      : '';

    return (
      '<aside class="ops-rail" aria-label="Live operations summary">' +
        rushCard +
        '<div class="rail-card">' +
          '<div class="rail-head"><span class="rail-title">' + icon('hk', 13) + ' Room Readiness</span><button type="button" class="rail-link" data-action="switch-module" data-module="housekeeping">Open Board</button></div>' +
          '<div class="rail-metric-row">' +
            '<div class="rail-mini-stat"><div class="rail-mini-val tabular">' + hk.clean + '/' + hk.total + '</div><div class="rail-mini-lbl">Clean Rooms</div></div>' +
            '<div class="rail-mini-stat"><div class="rail-mini-val tabular" style="color:var(--critical);">' + hk.dirty + '</div><div class="rail-mini-lbl">Dirty / Turn</div></div>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill green" style="width:' + hk.pctClean + '%"></div></div>' +
          '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;" class="tabular">' + hk.pctClean + '% ready • ' + hk.dnd + ' DND • ' + hk.ooo + ' OOO • ' + hk.rush + ' rush</div>' +
        '</div>' +
        '<div class="rail-card">' +
          '<div class="rail-head"><span class="rail-title">' + icon('wrench', 13) + ' Operations Pulse</span></div>' +
          '<div class="rail-list-item"><span>Open Maintenance Tickets</span><button type="button" class="rail-link tabular" data-action="switch-module" data-module="maintenance">' + openWo + ' Active</button></div>' +
          '<div class="rail-list-item"><span>Open Shifts This Week</span><button type="button" class="rail-link tabular" style="color:' + (openShifts > 0 ? 'var(--followup)' : 'var(--success)') + '" data-action="switch-module" data-module="scheduling">' + openShifts + (openShifts === 1 ? ' Gap' : ' Gaps') + '</button></div>' +
          '<div class="rail-list-item"><span>Current Shift</span><strong style="font-size:12px;">' + esc(S().getCurrentShift()) + '</strong></div>' +
        '</div>' +
        '<div class="rail-card">' +
          '<div class="rail-head"><span class="rail-title">' + icon('alert', 13) + ' Priority Items</span></div>' +
          (highNotes.length
            ? highNotes.map(function (l) { return '<div class="rail-list-item" style="cursor:pointer;" data-action="open-log" data-id="' + esc(l.id) + '"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(l.title) + '</span></div>'; }).join('')
            : '<div style="font-size:12.5px;color:var(--muted);">No active critical alerts.</div>') +
        '</div>' +
        '<div class="rail-card">' +
          '<div class="rail-head"><span class="rail-title">' + icon('phone', 13) + ' Key Contacts</span><button type="button" class="rail-link" data-action="open-contacts">All</button></div>' +
          contacts.map(function (c) { return '<div class="rail-list-item"><span style="font-weight:600;">' + esc(c.label) + '</span><a class="rail-contact-phone" href="tel:' + esc(c.phone.replace(/[^0-9+]/g, '')) + '">' + esc(c.phone) + '</a></div>'; }).join('') +
        '</div>' +
      '</aside>'
    );
  }

  /* ===== Communications Module ===== */
  function renderRushReadyBanners() {
    if (!S().getUserConfig(S().getActiveUser()).feedPrefs.rushRooms) return '';
    var alerts = S().getScopedRushAlerts();
    if (!alerts.length) return '';
    return alerts.map(function (a) {
      var p = S().getPropertyById(a.propertyId);
      return '<div class="rush-ready-banner"><div><strong>Rush Room Ready: Room ' + esc(a.room) + (p ? ' (' + esc(p.name) + ')' : '') + '</strong><span>Marked Clean by ' + esc(a.markedBy) + ' at ' + esc(fmtTime(a.createdAt)) + ' — clear for early check-in.</span></div><button type="button" class="btn btn-sm" data-action="dismiss-rush-alert" data-id="' + esc(a.id) + '">Dismiss</button></div>';
    }).join('');
  }
  function renderCatchUpBanner() {
    var unread = S().getUnreadCount(); if (!unread) return '';
    return '<div class="catchup-banner"><div><h3>' + unread + ' ' + (unread === 1 ? 'item' : 'items') + ' in your Catch-Up</h3><p>Includes your active Catch-Up feeds (notes, maintenance tickets, or room alerts) plus Critical (7 days) and all Owner Directives.</p></div><button type="button" class="btn btn-primary" data-action="open-briefing">Start Catch-Up (' + unread + ')</button></div>';
  }
  function renderMentionBanner() {
    var m = S().getMentions(); if (!m.length) return '';
    return '<div class="mention-banner"><span>You were mentioned in ' + m.length + ' unread ' + (m.length === 1 ? 'note' : 'notes') + ': "' + esc(m[0].title) + '"</span><button type="button" class="btn btn-sm" data-action="open-log" data-id="' + esc(m[0].id) + '">Open Note</button></div>';
  }

  function renderShiftChecklistBar() {
    var st = S().get(), items = D().shiftChecklistItems || [], map = S().getShiftChecklist();
    var doneCnt = items.filter(function (_, i) { return map[i] && map[i].done; }).length;
    var rows = st.checklistOpen
      ? '<div class="checklist-grid">' + items.map(function (label, idx) {
          var rec = map[idx], checked = !!(rec && rec.done);
          return '<button type="button" class="checklist-item' + (checked ? ' done' : '') + '" data-action="toggle-checklist-item" data-idx="' + idx + '"><span class="check-box">' + (checked ? icon('check', 12) : '') + '</span><span><span class="check-lbl">' + esc(label) + '</span>' + (checked ? '<span class="check-meta">' + esc(rec.by) + ' • ' + esc(rec.at) + '</span>' : '') + '</span></button>';
        }).join('') + '</div>'
      : '';
    return '<div class="checklist-bar"><button type="button" class="checklist-head" data-action="toggle-checklist-panel"><span><strong>Shift-Close Checklist</strong> <span class="tabular checklist-count">' + doneCnt + '/' + items.length + ' done</span></span><span class="action-link">' + (st.checklistOpen ? 'Hide' : 'Open') + '</span></button>' + rows + '</div>';
  }

  function renderBookEntriesHtml(pageLogs, effPid, showFullDT) {
    var st = S().get();
    if (!pageLogs.length) return '<div style="padding:48px 20px;text-align:center;color:var(--muted);">No matching entries found.</div>';
    return pageLogs.map(function (l) {
      var a = S().getUserById(l.authorId), p = S().getPropertyById(l.propertyId);
      var isUnread = S().isUnreadForCatchUp(l, st.activeUserId);
      var replies = (l.comments || []).filter(function (c) { return !c.system; }).length;
      return '<button type="button" class="book-entry sev-' + esc(l.severity) + (isUnread ? ' is-unread' : '') + '" data-action="open-log" data-id="' + esc(l.id) + '">' +
        '<div class="book-entry-top"><div class="badge-row">' + (effPid === 'all' && p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + (l.pinned ? '<span class="badge badge-pin">Pinned</span>' : '') + (isUnread ? '<span class="badge badge-unread">Unread</span>' : '') + sevBadge(l.severity) + (l.room ? '<span class="badge badge-room">Room ' + esc(l.room) + '</span>' : '') + (l.status === 'resolved' ? '<span class="badge badge-status-resolved">Resolved</span>' : '') + '</div><span class="log-card-time tabular">' + esc(showFullDT ? fmtDT(l.createdAt) : fmtTime(l.createdAt)) + '</span></div>' +
        '<div class="book-entry-title">' + esc(l.title) + '</div><div class="book-entry-body">' + esc(l.body) + '</div>' +
        '<div class="book-entry-foot"><span>' + esc(a ? a.name : 'Staff') + ' • ' + esc(l.shift) + (l.attachments && l.attachments.length ? ' • Attachment' : '') + (replies ? ' • ' + replies + (replies === 1 ? ' update' : ' updates') : '') + '</span><span class="action-link">Read entry</span></div>' +
      '</button>';
    }).join('');
  }

  function renderBookView() {
    var st = S().get(), book = S().getBookData(), effPid = S().getEffectivePropertyId();
    var prop = effPid === 'all' ? null : S().getPropertyById(effPid);
    var hotelTitle = prop ? prop.name : 'All Properties';
    var selKey = st.selectedBookKey;
    var dayKeys = book.days.map(function (d) { return d.key; });
    if (selKey !== 'important' && dayKeys.indexOf(selKey) === -1) selKey = book.days.length ? book.days[0].key : 'important';

    var impBtn = '<button type="button" class="book-tab tab-important' + (selKey === 'important' && !st.bookSearch ? ' active' : '') + '" data-action="select-book-day" data-key="important"><span>Critical &amp; Owner Directives</span><span class="book-tab-meta">' + (book.importantUnread > 0 ? '<span class="unread-dot"></span>' : '') + '<span class="book-tab-count tabular">' + book.importantLogs.length + '</span></span></button>';
    var dayBtns = book.days.map(function (d) {
      return '<button type="button" class="book-tab' + (selKey === d.key && !st.bookSearch ? ' active' : '') + '" data-action="select-book-day" data-key="' + esc(d.key) + '"><span>' + esc(d.shortLabel) + '</span><span class="book-tab-meta">' + (d.unreadCount > 0 ? '<span class="unread-dot"></span>' : '') + '<span class="book-tab-count tabular">' + d.logs.length + '</span></span></button>';
    }).join('');

    var q = String(st.bookSearch || '').trim();
    var pageKicker, pageTitle, pageSub, pageLogs, prevKey = null, nextKey = null, showFullDT = false;
    if (q) {
      pageLogs = S().searchBookLogs(q);
      pageKicker = hotelTitle + ' • Search Results';
      pageTitle = 'Matching "' + q + '"';
      pageSub = pageLogs.length + (pageLogs.length === 1 ? ' entry found across all dates.' : ' entries found across all dates.');
      showFullDT = true;
    } else if (selKey === 'important') {
      pageKicker = hotelTitle + ' • Standing Index'; pageTitle = 'Critical & Owner Directives';
      pageSub = 'High-priority incidents and standing instructions. Select an entry to review.';
      pageLogs = book.importantLogs; showFullDT = true;
      if (book.days.length) nextKey = book.days[0].key;
    } else {
      var idx = dayKeys.indexOf(selKey), dayObj = book.days[idx];
      pageKicker = hotelTitle + ' • Daily Log Page'; pageTitle = dayObj ? dayObj.fullLabel : 'Daily Log';
      pageSub = dayObj ? (dayObj.logs.length + (dayObj.logs.length === 1 ? ' entry recorded' : ' entries recorded')) : '';
      pageLogs = dayObj ? dayObj.logs : [];
      prevKey = idx > 0 ? book.days[idx - 1].key : 'important';
      if (idx >= 0 && idx < book.days.length - 1) nextKey = book.days[idx + 1].key;
    }

    var searchRow = '<div class="book-search-bar"><div class="search-wrap" style="flex:1;"><span class="search-icon">' + icon('search', 14) + '</span><input id="book-search" type="search" class="input search-input" placeholder="Search The Book: license plate, room #, guest, staff..." value="' + esc(q) + '"/></div>' + (q ? '<button type="button" class="btn btn-sm" data-action="clear-book-search">Clear</button>' : '') + '</div>';

    return renderRushReadyBanners() + renderCatchUpBanner() + renderMentionBanner() +
      '<div class="book-layout"><aside class="book-tabs-col">' + impBtn + '<div class="book-tab-heading">Daily Pages</div>' + dayBtns + '</aside>' +
      '<section class="book-page"><div class="book-page-header"><div><div class="book-page-kicker">' + esc(pageKicker) + '</div><h2 class="book-page-title">' + esc(pageTitle) + '</h2><p class="book-page-sub">' + esc(pageSub) + '</p></div><button type="button" class="btn btn-primary btn-sm" data-action="open-new-log">' + icon('plus', 13) + ' Add Entry</button></div>' + searchRow + '<div id="book-entries-slot">' + renderBookEntriesHtml(pageLogs, effPid, showFullDT) + '</div>' +
      (!q ? '<div class="book-page-nav">' + (nextKey ? '<button type="button" class="btn btn-sm" data-action="select-book-day" data-key="' + esc(nextKey) + '">Older Page</button>' : '<span></span>') + '<span style="font-size:11.5px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Binder View</span>' + (prevKey ? '<button type="button" class="btn btn-sm" data-action="select-book-day" data-key="' + esc(prevKey) + '">Newer Page</button>' : '<span></span>') + '</div>' : '') + '</section></div>' +
      renderShiftChecklistBar();
  }

  function renderLogCard(l) {
    var st = S().get(), a = S().getUserById(l.authorId), p = S().getPropertyById(l.propertyId), effPid = S().getEffectivePropertyId();
    var isUnread = S().isUnreadForCatchUp(l, st.activeUserId);
    var status = D().statuses[l.status] || D().statuses.open;
    var replies = (l.comments || []).filter(function (c) { return !c.system; }).length;
    var readHtml = '';
    if (S().canSeeReadReceipts()) {
      var elig = S().getUsersForProperty(l.propertyId);
      var rc = elig.filter(function (u) { return l.readBy && l.readBy.indexOf(u.id) !== -1; }).length;
      readHtml = '<span class="meta-stat tabular">' + icon('eye', 13) + ' ' + rc + '/' + elig.length + '</span>';
    }
    var rxHtml = Object.keys(l.reactions || {}).map(function (k) {
      var list = l.reactions[k]; if (!list || !list.length) return '';
      var meta = D().reactions.filter(function (r) { return r.key === k; })[0];
      return '<button type="button" class="reaction-pill' + (list.indexOf(st.activeUserId) !== -1 ? ' active' : '') + '" data-action="toggle-reaction" data-id="' + esc(l.id) + '" data-key="' + esc(k) + '">' + esc(meta ? meta.label : k) + ' ' + list.length + '</button>';
    }).join('');
    var thumbs = (l.attachments && l.attachments.length) ? '<div class="thumb-strip">' + l.attachments.slice(0, 2).map(function (att) { return '<span class="thumb-item"><img class="thumb-img" src="' + esc(att.dataUrl) + '" alt="' + esc(att.name) + '"/>' + esc(att.name) + '</span>'; }).join('') + '</div>' : '';

    return '<article class="log-card sev-' + esc(l.severity) + (isUnread ? ' is-unread' : '') + (l.status === 'resolved' ? ' is-resolved' : '') + '" data-action="open-log" data-id="' + esc(l.id) + '">' +
      '<div class="log-card-top"><div class="badge-row">' + (effPid === 'all' && p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + (l.pinned ? '<span class="badge badge-pin">Pinned</span>' : '') + (isUnread ? '<span class="badge badge-unread">Unread</span>' : '') + sevBadge(l.severity) + '<span class="badge badge-status-' + esc(l.status) + '">' + esc(status.label) + '</span>' + (l.room ? '<button type="button" class="badge badge-room" data-action="filter-room" data-room-key="' + esc(S().getRoomKeyForLog(l)) + '">Room ' + esc(l.room) + '</button>' : '') + (l.reminderDate ? '<span class="badge badge-cat">' + esc(fmtReminder(l.reminderDate)) + '</span>' : '') + '</div><span class="log-card-time tabular">' + esc(fmtDT(l.createdAt)) + '</span></div>' +
      '<h3 class="log-title">' + esc(l.title) + '</h3><p class="log-body">' + esc(l.body) + '</p>' + thumbs +
      '<div class="log-card-footer"><div class="footer-left"><span class="author-pill"><span class="tiny-avatar" style="background:' + esc(a ? a.color : '#1D4ED8') + '">' + esc(a ? a.avatar : '?') + '</span><strong>' + esc(a ? a.name : 'Staff') + '</strong></span>' + rxHtml + '</div><div class="footer-right"><span class="meta-stat tabular">' + icon('msg', 13) + ' ' + replies + '</span>' + readHtml + '<span class="action-link">Open</span></div></div>' +
    '</article>';
  }

  function renderFeedSummary(logs) {
    var f = S().get().filters, chips = [];
    if (f.unreadOnly) chips.push('<button type="button" class="filter-chip" data-action="clear-filter" data-key="unreadOnly">Catch-Up only x</button>');
    if (f.status === 'active') chips.push('<button type="button" class="filter-chip" data-action="clear-filter" data-key="status">Open & Active x</button>');
    if (f.severity === 'high') chips.push('<button type="button" class="filter-chip" data-action="clear-filter" data-key="severity">Critical & Directives x</button>');
    if (f.pinnedOnly) chips.push('<button type="button" class="filter-chip" data-action="clear-filter" data-key="pinnedOnly">Pinned only x</button>');
    if (f.roomKey) chips.push('<button type="button" class="filter-chip" data-action="clear-filter" data-key="roomKey">Room filter x</button>');
    if (f.search) chips.push('<button type="button" class="filter-chip" data-action="clear-filter" data-key="search">"' + esc(f.search) + '" x</button>');
    return '<div class="active-filters"><span class="filter-summary tabular">Showing ' + logs.length + (logs.length === 1 ? ' entry' : ' entries') + '</span>' + chips.join('') + (hasAnyFilter(f) ? '<button type="button" class="btn btn-sm btn-ghost" data-action="reset-filters">Reset</button>' : '') + '</div>';
  }

  function renderFeedInner(logs) {
    if (!logs.length) return '<div class="empty-state"><div class="empty-title">No matching entries</div><div class="empty-sub">Adjust filters or add a new shift note.</div><button type="button" class="btn btn-sm" data-action="reset-filters">Clear Filters</button></div>';
    var sort = S().get().filters.sortBy;
    if (sort === 'newest' || sort === 'oldest') {
      var out = '', last = '';
      logs.forEach(function (l) {
        var g = fmtGroup(l); if (g !== last) { out += '<div class="shift-divider">' + esc(g) + '</div>'; last = g; }
        out += renderLogCard(l);
      });
      return '<div class="feed-list">' + out + '</div>';
    }
    return '<div class="feed-list">' + logs.map(renderLogCard).join('') + '</div>';
  }

  function renderFeedView() {
    var st = S().get(), f = st.filters, k = S().getKPIs(), logs = S().getFilteredLogs();
    var pinned = S().getScopedLogs(false).filter(function (l) { return l.pinned; });
    var catOpts = '<option value="all">All Categories</option>' + D().categories.map(function (c) { return '<option value="' + esc(c) + '"' + (f.category === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');
    var moreHtml = st.moreFiltersOpen
      ? '<div class="more-filters-panel">' +
          '<select id="filter-severity" class="select"><option value="all">All Severities</option><option value="high"' + (f.severity === 'high' ? ' selected' : '') + '>Critical & Directives</option><option value="critical"' + (f.severity === 'critical' ? ' selected' : '') + '>Critical</option><option value="per_tanna"' + (f.severity === 'per_tanna' ? ' selected' : '') + '>Owner Directive</option><option value="followup"' + (f.severity === 'followup' ? ' selected' : '') + '>Follow-Up</option><option value="fyi"' + (f.severity === 'fyi' ? ' selected' : '') + '>FYI</option></select>' +
          '<select id="filter-status" class="select"><option value="all">All Statuses</option><option value="active"' + (f.status === 'active' ? ' selected' : '') + '>Open & In Progress</option><option value="open"' + (f.status === 'open' ? ' selected' : '') + '>Open</option><option value="in_progress"' + (f.status === 'in_progress' ? ' selected' : '') + '>In Progress</option><option value="resolved"' + (f.status === 'resolved' ? ' selected' : '') + '>Resolved</option>' + (S().isAdminOrOwner() ? '<option value="archived"' + (f.status === 'archived' ? ' selected' : '') + '>Archived</option>' : '') + '</select>' +
          '<select id="filter-category" class="select">' + catOpts + '</select>' +
          '<select id="filter-date" class="select"><option value="all">All Dates</option><option value="today"' + (f.datePreset === 'today' ? ' selected' : '') + '>Today</option><option value="yesterday"' + (f.datePreset === 'yesterday' ? ' selected' : '') + '>Yesterday</option><option value="7d"' + (f.datePreset === '7d' ? ' selected' : '') + '>Last 7 Days</option><option value="custom"' + (f.datePreset === 'custom' ? ' selected' : '') + '>Pick Date</option></select>' +
          '<select id="filter-sort" class="select"><option value="newest">Sort: Newest</option><option value="oldest"' + (f.sortBy === 'oldest' ? ' selected' : '') + '>Sort: Oldest</option><option value="severity"' + (f.sortBy === 'severity' ? ' selected' : '') + '>Sort: Priority</option></select>' +
        '</div>' + (f.datePreset === 'custom' ? '<div style="margin-top:8px;max-width:200px;"><input type="date" id="filter-custom-date" class="input" value="' + esc(f.customDate) + '"/></div>' : '')
      : '';
    return renderRushReadyBanners() + (!hasAnyFilter(f) ? renderCatchUpBanner() + renderMentionBanner() : '') +
      '<div class="kpi-grid">' +
        '<button type="button" class="kpi-card' + (f.unreadOnly ? ' active' : '') + '" data-action="kpi-filter" data-kpi="unread"><div><div class="kpi-label">To Catch Up</div><div class="kpi-value tabular">' + k.unread + '</div><div class="kpi-sub">24h • Crit 7d • Dir</div></div><span class="kpi-icon-box blue">' + icon('eye', 16) + '</span></button>' +
        '<button type="button" class="kpi-card' + (f.status === 'active' && f.severity === 'all' ? ' active' : '') + '" data-action="kpi-filter" data-kpi="active"><div><div class="kpi-label">Open / Active</div><div class="kpi-value tabular">' + k.active + '</div><div class="kpi-sub">Not resolved</div></div><span class="kpi-icon-box amber">' + icon('feed', 16) + '</span></button>' +
        '<button type="button" class="kpi-card' + (f.severity === 'high' ? ' active' : '') + '" data-action="kpi-filter" data-kpi="high"><div><div class="kpi-label">Critical & Dir</div><div class="kpi-value tabular">' + k.highActive + '</div><div class="kpi-sub">High priority</div></div><span class="kpi-icon-box red">' + icon('alert', 16) + '</span></button>' +
        '<button type="button" class="kpi-card' + (f.pinnedOnly ? ' active' : '') + '" data-action="kpi-filter" data-kpi="pinned"><div><div class="kpi-label">Pinned</div><div class="kpi-value tabular">' + k.pinned + '</div><div class="kpi-sub">Standing items</div></div><span class="kpi-icon-box green">' + icon('pin', 16) + '</span></button>' +
      '</div>' +
      ((pinned.length && !hasAnyFilter(f)) ? '<section class="pinned-section"><div class="pinned-header">' + icon('pin', 12) + ' Pinned Standing Alerts (' + pinned.length + ')</div>' + pinned.map(function (pl) { return '<div class="pinned-row" data-action="open-log" data-id="' + esc(pl.id) + '"><div><div class="pinned-row-title">' + esc(pl.title) + '</div><div class="pinned-row-meta">' + (pl.room ? 'Room ' + esc(pl.room) + ' • ' : '') + esc(fmtDT(pl.createdAt)) + '</div></div><span class="btn btn-sm">Open</span></div>'; }).join('') + '</section>' : '') +
      '<section class="toolbar"><div class="toolbar-simple"><div class="search-wrap"><span class="search-icon">' + icon('search', 15) + '</span><input id="filter-search" type="search" class="input search-input" placeholder="Search logs, rooms, plates, staff..." value="' + esc(f.search) + '"/></div><div class="quick-pills"><button type="button" class="quick-pill' + (!hasAnyFilter(f) ? ' active' : '') + '" data-action="quick-filter" data-qf="all">All</button><button type="button" class="quick-pill' + (f.unreadOnly ? ' active' : '') + '" data-action="quick-filter" data-qf="unread">Catch Up</button><button type="button" class="quick-pill' + (f.status === 'active' ? ' active' : '') + '" data-action="quick-filter" data-qf="active">Active</button></div><button type="button" class="btn btn-sm" data-action="toggle-more-filters">Filters' + (st.moreFiltersOpen ? ' -' : ' +') + '</button></div>' + moreHtml + '<div id="feed-summary-slot">' + renderFeedSummary(logs) + '</div></section>' +
      '<div id="feed-list-slot">' + renderFeedInner(logs) + '</div>';
  }

  function renderDnrView() {
    var st = S().get(), list = S().getFilteredDnr();
    var activeCount = (st.dnrList || []).filter(function (x) { return x.active; }).length;
    var cards = list.map(function (item) {
      var p = S().getPropertyById(item.propertyId);
      return '<article class="dnr-card' + (item.active ? '' : ' is-lifted') + '">' +
        '<div class="log-card-top"><div class="badge-row"><span class="badge ' + (item.active ? 'badge-sev-critical' : 'badge-status-resolved') + '">' + (item.active ? 'DO NOT RENT' : 'Lifted') + '</span>' + (p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">Origin: ' + esc(p.name) + '</span>' : '') + '</div><span class="log-card-time tabular">Added ' + esc(item.dateAdded) + '</span></div>' +
        '<h3 class="log-title" style="font-size:16.5px;">' + esc(item.guestName) + '</h3>' +
        '<p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:10px;">' + esc(item.reason || 'No details recorded.') + '</p>' +
        '<div class="log-card-footer"><span style="font-size:12px;color:var(--muted);">Added by <strong>' + esc(item.addedBy) + '</strong></span>' +
          (S().isAdminOrOwner()
            ? '<div style="display:flex;gap:6px;"><button type="button" class="btn btn-sm" data-action="toggle-dnr-active" data-id="' + esc(item.id) + '">' + (item.active ? 'Lift Restriction' : 'Reactivate') + '</button><button type="button" class="btn btn-sm btn-danger" data-action="delete-dnr" data-id="' + esc(item.id) + '">Remove</button></div>'
            : '<span style="font-size:11.5px;color:var(--muted);">Admin only to lift</span>') +
        '</div></article>';
    }).join('');
    return '<div class="section-card"><div class="section-head"><div><h2>Shared Do Not Rent (DNR) Registry</h2><p class="section-sub">Shared across <strong>all 3 hotels</strong> so banned guests cannot check into a sister property. ' + activeCount + ' active restriction(s).</p></div><button type="button" class="btn btn-primary btn-sm" data-action="open-add-dnr">' + icon('plus', 13) + ' Add DNR Guest</button></div>' +
      '<div class="toolbar-simple" style="margin-bottom:14px;"><div class="search-wrap"><span class="search-icon">' + icon('search', 15) + '</span><input id="dnr-search" type="search" class="input search-input" placeholder="Search banned guest name, hotel, or reason..." value="' + esc(st.dnrSearch) + '"/></div><button type="button" class="btn btn-sm' + (st.dnrShowLifted ? ' btn-primary' : '') + '" data-action="toggle-dnr-lifted">' + (st.dnrShowLifted ? 'Showing Lifted' : 'Show Lifted') + '</button></div>' +
      '<div class="feed-list">' + (cards || '<div class="empty-state"><div class="empty-title">No matching DNR records</div></div>') + '</div></div>';
  }

  function renderCommunicationsModule() {
    var st = S().get(), me = S().getActiveUser(), unread = S().getUnreadCount(), activeDnr = (st.dnrList || []).filter(function (x) { return x.active; }).length;
    var tabs = '<div class="subtab-bar">' +
      (S().userHasCommTab('book', me) ? '<button type="button" class="subtab-btn' + (st.commTab === 'book' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="book">' + icon('book', 14) + ' The Book' + (unread ? '<span class="subtab-count">' + unread + '</span>' : '') + '</button>' : '') +
      (S().userHasCommTab('feed', me) ? '<button type="button" class="subtab-btn' + (st.commTab === 'feed' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="feed">' + icon('feed', 14) + ' Shift Feed</button>' : '') +
      (S().userHasCommTab('upcoming', me) ? '<button type="button" class="subtab-btn' + (st.commTab === 'upcoming' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="upcoming">' + icon('calendar', 14) + ' Reminders</button>' : '') +
      (S().userHasCommTab('rooms', me) ? '<button type="button" class="subtab-btn' + (st.commTab === 'rooms' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="rooms">' + icon('door', 14) + ' Room History</button>' : '') +
      (S().userHasCommTab('dnr', me) ? '<button type="button" class="subtab-btn' + (st.commTab === 'dnr' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="dnr">' + icon('ban', 14) + ' DNR List' + (activeDnr ? '<span class="subtab-count warn">' + activeDnr + '</span>' : '') + '</button>' : '') +
    '</div>';
    var main = st.commTab === 'feed' ? renderFeedView()
      : (st.commTab === 'dnr' ? renderDnrView()
      : (st.commTab === 'upcoming' ? '<div class="section-card"><div class="section-head"><div><h2>Scheduled Reminders</h2><p class="section-sub">Upcoming arrivals, VIP setups, and vendor appointments.</p></div><button type="button" class="btn btn-sm btn-primary" data-action="open-new-reminder">Schedule Reminder</button></div>' + (S().getUpcomingReminders().length ? '<div class="feed-list">' + S().getUpcomingReminders().map(renderLogCard).join('') + '</div>' : '<div class="empty-state"><div class="empty-title">No upcoming reminders</div></div>') + '</div>'
      : (st.commTab === 'rooms' ? renderRoomHistoryView() : renderBookView())));
    return tabs + '<div class="comm-grid"><div style="min-width:0;">' + main + '</div>' + renderOpsRail() + '</div>';
  }

  function renderRoomHistoryView() {
    var st = S().get(), sum = S().getRoomSummary(), effPid = S().getEffectivePropertyId();
    if (!sum.length) return '<div class="empty-state"><div class="empty-title">No room-tagged entries yet</div></div>';
    var sel = sum.filter(function (g) { return g.roomKey === st.selectedRoomKey; })[0] || sum[0];
    return '<div class="section-card"><div class="section-head"><div><h2>Room & Area History</h2><p class="section-sub">Rooms remain isolated per hotel.</p></div></div><div class="card-grid-3">' +
      sum.map(function (g) { return '<button type="button" class="room-hist-card' + (g.roomKey === sel.roomKey ? ' selected' : '') + '" data-action="select-room" data-room-key="' + esc(g.roomKey) + '"><div style="display:flex;justify-content:space-between;gap:6px;align-items:center;"><strong style="font-size:15px;color:var(--navy);">Room ' + esc(g.room) + '</strong>' + (effPid === 'all' ? '<span class="badge badge-prop" style="background:' + esc(g.propertyColor) + '">' + esc(g.propertyName) + '</span>' : '') + '</div><div style="font-size:12px;color:var(--muted);margin-top:4px;" class="tabular">' + g.count + ' notes • ' + g.openCount + ' open</div></button>'; }).join('') +
    '</div></div><div class="section-card"><div class="section-head"><div><h2>Room ' + esc(sel.room) + ' — ' + esc(sel.propertyName) + '</h2></div><button type="button" class="btn btn-sm btn-primary" data-action="open-new-log-room" data-room="' + esc(sel.room) + '" data-prop="' + esc(sel.propertyId) + '">Add Entry</button></div><div class="feed-list">' + sel.logs.map(renderLogCard).join('') + '</div></div>';
  }

  /* ===== MODULE 2: Housekeeping 3.1 Overhaul ===== */
  function renderHousekeepingModule() {
    var st = S().get(), me = S().getActiveUser(), stats = S().getHousekeepingStats(), rooms = S().getScopedRooms();
    var effPid = S().getEffectivePropertyId();
    var floors = S().getFloorsForProperty();
    var staffList = S().getHousekeepersForProperty(effPid);
    var canLead = S().isHousekeepingLeadOrAdmin();

    var filtered = rooms.filter(function (r) {
      if (st.hkView === 'mine' && r.assignee !== me.name) return false;
      if (st.hkFilter === 'active_cleaning') { if (r.status !== 'in_progress' && r.status !== 'inspecting') return false; }
      else if (st.hkFilter !== 'all' && r.status !== st.hkFilter) return false;
      if (st.hkFloor !== 'all' && String(r.number || '').charAt(0) !== st.hkFloor) return false;
      if (st.hkAssignee !== 'all' && r.assignee !== st.hkAssignee) return false;
      if (st.hkSearch) {
        var q = st.hkSearch.toLowerCase();
        if ([r.number, r.type, r.stayType, r.assignee, r.note].join(' ').toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    });

    var cards = filtered.map(function (r) {
      var p = S().getPropertyById(r.propertyId);
      var statusLabel = hkT(r.status);
      var roomStaff = S().getHousekeepersForProperty(r.propertyId);
      if (r.assignee && roomStaff.indexOf(r.assignee) === -1) roomStaff.push(r.assignee);
      var statusOpts = Object.keys(D().housekeepingStatuses).map(function (k) { return '<option value="' + k + '"' + (r.status === k ? ' selected' : '') + '>' + esc(hkT(k)) + '</option>'; }).join('');
      var hkControl = canLead
        ? '<select class="select hk-assign-sel" data-id="' + esc(r.id) + '" aria-label="Assign housekeeper">' + roomStaff.map(function (h) { return '<option value="' + esc(h) + '"' + (r.assignee === h ? ' selected' : '') + '>' + esc(h) + '</option>'; }).join('') + '</select>'
        : '<div class="hk-assign-pill">' + esc(r.assignee || 'Unassigned') + '</div>';

      // Big 1-tap progression button for easy mobile/tablet tapping
      var primaryBtn = '';
      if (r.status === 'dirty' || r.status === 'dnd') {
        primaryBtn = '<button type="button" class="hk-tap-btn tap-start" data-action="hk-quick-status" data-id="' + esc(r.id) + '" data-status="in_progress">' + esc(hkT('startClean')) + '</button>';
      } else if (r.status === 'in_progress') {
        primaryBtn = '<button type="button" class="hk-tap-btn tap-inspect" data-action="hk-quick-status" data-id="' + esc(r.id) + '" data-status="inspecting">' + esc(hkT('sendInspect')) + '</button>';
      } else if (r.status === 'inspecting') {
        primaryBtn = '<button type="button" class="hk-tap-btn tap-clean" data-action="hk-quick-status" data-id="' + esc(r.id) + '" data-status="clean">' + icon('check', 14) + ' ' + esc(hkT('markClean')) + '</button>';
      } else if (r.status === 'clean') {
        primaryBtn = '<button type="button" class="hk-tap-btn tap-done" data-action="hk-quick-status" data-id="' + esc(r.id) + '" data-status="dirty">' + icon('check', 14) + ' ' + esc(hkT('clean')) + ' • ' + esc(hkT('markDirty')) + '</button>';
      }

      var dndBtn = r.status !== 'ooo'
        ? '<button type="button" class="btn btn-sm' + (r.status === 'dnd' ? ' btn-dnd-active' : '') + '" data-action="hk-quick-status" data-id="' + esc(r.id) + '" data-status="' + (r.status === 'dnd' ? 'dirty' : 'dnd') + '">' + esc(hkT('dndBtn')) + '</button>'
        : '';

      return '<div class="hk-room-card st-' + esc(r.status) + '">' +
        '<div class="hk-room-top"><div><div class="hk-room-num">' + esc(r.number) + (effPid === 'all' && p ? ' <span class="badge badge-prop" style="background:' + esc(p.color) + ';vertical-align:middle;">' + esc(p.short) + '</span>' : '') + '</div><div class="hk-room-type">' + esc(r.type) + ' • ' + esc(r.stayType) + '</div></div><span class="hk-status-pill ' + esc(r.status) + '">' + esc(statusLabel) + '</span></div>' +
        (r.rush ? '<div><span class="badge badge-rush">' + esc(hkT('rushBadge')) + '</span></div>' : '') +
        (r.note ? '<div class="hk-note">' + esc(r.note) + '</div>' : '') +
        (primaryBtn ? '<div class="hk-tap-row">' + primaryBtn + dndBtn + '</div>' : '') +
        '<div class="hk-controls"><select class="select hk-status-sel" data-id="' + esc(r.id) + '" aria-label="Room status">' + statusOpts + '</select>' + hkControl + '</div>' +
        '<div class="hk-card-foot">' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="open-edit-room" data-id="' + esc(r.id) + '">' + esc(hkT('edit')) + '</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="toggle-rush" data-id="' + esc(r.id) + '">' + esc(r.rush ? hkT('clearRush') : hkT('flagRush')) + '</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="room-to-lf" data-room="' + esc(r.number) + '" data-prop="' + esc(r.propertyId) + '">' + esc(hkT('lostFound')) + '</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-action="room-to-wo" data-room="' + esc(r.number) + '" data-prop="' + esc(r.propertyId) + '">' + esc(hkT('maint')) + '</button>' +
        '</div>' +
      '</div>';
    }).join('');

    var isHkUser = S().isHousekeepingUser(me);
    var floorPills = '<button type="button" class="quick-pill' + (st.hkFloor === 'all' ? ' active' : '') + '" data-action="hk-floor" data-val="all">' + esc(hkT('allFloors')) + '</button>' +
      floors.map(function (fl) { return '<button type="button" class="quick-pill' + (st.hkFloor === fl ? ' active' : '') + '" data-action="hk-floor" data-val="' + esc(fl) + '">Floor ' + esc(fl) + '</button>'; }).join('');

    var myRoomsCount = rooms.filter(function (r) { return r.assignee === me.name; }).length;

    return '<div class="kpi-grid">' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'clean' ? ' active' : '') + '" data-action="hk-filter" data-val="clean"><div><div class="kpi-label">' + esc(hkT('clean')) + '</div><div class="kpi-value tabular">' + stats.clean + '</div><div class="kpi-sub">' + stats.pctClean + '% of board</div></div><span class="kpi-icon-box green">' + icon('check', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'dirty' ? ' active' : '') + '" data-action="hk-filter" data-val="dirty"><div><div class="kpi-label">' + esc(hkT('dirty')) + '</div><div class="kpi-value tabular">' + stats.dirty + '</div><div class="kpi-sub">Needs cleaning</div></div><span class="kpi-icon-box red">' + icon('hk', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'active_cleaning' ? ' active' : '') + '" data-action="hk-filter" data-val="active_cleaning"><div><div class="kpi-label">In Progress</div><div class="kpi-value tabular">' + (stats.in_progress + stats.inspecting) + '</div><div class="kpi-sub">' + stats.in_progress + ' clean • ' + stats.inspecting + ' inspect</div></div><span class="kpi-icon-box blue">' + icon('clock', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'ooo' ? ' active' : '') + '" data-action="hk-filter" data-val="ooo"><div><div class="kpi-label">' + esc(hkT('ooo')) + '</div><div class="kpi-value tabular">' + stats.ooo + '</div><div class="kpi-sub">' + stats.dnd + ' DND</div></div><span class="kpi-icon-box amber">' + icon('wrench', 16) + '</span></button>' +
    '</div>' +
    '<div class="section-card">' +
      '<div class="section-head"><div><h2>' + esc(hkT('boardTitle')) + '</h2><p class="section-sub">' + esc(hkT('boardSub')) + '</p></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<div class="lang-toggle"><button type="button" class="lang-btn' + (st.hkLang === 'en' ? ' active' : '') + '" data-action="set-hk-lang" data-lang="en">EN</button><button type="button" class="lang-btn' + (st.hkLang === 'es' ? ' active' : '') + '" data-action="set-hk-lang" data-lang="es">ES</button></div>' +
          '<button type="button" class="btn btn-sm" data-action="open-supply-modal">' + icon('box', 14) + ' ' + esc(hkT('supplies')) + '</button>' +
          '<button type="button" class="btn btn-sm" data-action="print-hk-sheet">' + icon('print', 14) + ' ' + esc(hkT('printSheet')) + '</button>' +
          (canLead ? '<button type="button" class="btn btn-sm btn-navy" data-action="hk-new-day">' + esc(hkT('newDay')) + '</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="hk-toolbar">' +
        (isHkUser || myRoomsCount > 0 ? '<div class="quick-pills"><button type="button" class="quick-pill' + (st.hkView === 'mine' ? ' active' : '') + '" data-action="hk-view" data-val="mine">' + esc(hkT('myRooms')) + ' (' + myRoomsCount + ')</button><button type="button" class="quick-pill' + (st.hkView === 'all' ? ' active' : '') + '" data-action="hk-view" data-val="all">' + esc(hkT('allRooms')) + ' (' + stats.total + ')</button></div>' : '') +
        '<div class="search-wrap" style="min-width:170px;max-width:240px;"><span class="search-icon">' + icon('search', 14) + '</span><input id="hk-search" type="search" class="input search-input" placeholder="Room # or note..." value="' + esc(st.hkSearch) + '"/></div>' +
        '<select id="hk-assign-filter" class="select" style="width:auto;min-width:145px;"><option value="all">All Staff</option>' + staffList.map(function (h) { return '<option value="' + esc(h) + '"' + (st.hkAssignee === h ? ' selected' : '') + '>' + esc(h) + '</option>'; }).join('') + '</select>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px;">' +
        '<div class="quick-pills">' + ['all', 'dirty', 'in_progress', 'inspecting', 'dnd', 'clean', 'ooo'].map(function (k) { return '<button type="button" class="quick-pill' + (st.hkFilter === k ? ' active' : '') + '" data-action="hk-filter" data-val="' + k + '">' + esc(k === 'all' ? 'All (' + stats.total + ')' : hkT(k)) + '</button>'; }).join('') + '</div>' +
        '<div class="quick-pills">' + floorPills + '</div>' +
      '</div>' +
      '<div class="card-grid-4">' + (cards || '<div class="empty-state" style="grid-column:1/-1;"><div class="empty-title">No rooms match this filter</div></div>') + '</div>' +
    '</div>';
  }

  /* ===== MODULE 3: Shift Scheduling (Permission-Locked + Inline Hotel Switcher + Housekeeping Row) ===== */
  function renderSchedulingModule() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    var targetPid = effPid === 'all' ? (st.schedPropertyId || st.properties[0].id) : effPid;
    var prop = S().getPropertyById(targetPid) || st.properties[0];
    targetPid = prop.id;
    var grid = S().getScheduleForProperty(targetPid).grid;
    var hours = S().getStaffHoursSummary(targetPid);
    var openCnt = S().getOpenShiftCount(targetPid);
    var canEdit = S().canEditSchedule();

    var propSelect = (S().canSeeAllProperties() && effPid === 'all')
      ? '<select id="sched-prop-select" class="select" style="width:auto;min-width:170px;">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === targetPid ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select>'
      : '';

    var headCells = '<th>Shift</th>' + D().days.map(function (d) { return '<th>' + esc(d) + '</th>'; }).join('');
    var bodyRows = D().shiftSlots.map(function (slot) {
      var cells = D().days.map(function (d, dayIdx) {
        var uid = (grid[slot.key] || [])[dayIdx] || '';
        var u = uid ? S().getUserById(uid) : null;
        if (!u) {
          return canEdit
            ? '<td><button type="button" class="sched-cell-btn is-open" data-action="open-shift-modal" data-prop="' + esc(targetPid) + '" data-shift="' + esc(slot.key) + '" data-day="' + dayIdx + '">Open Shift</button></td>'
            : '<td><div class="sched-cell-btn is-open is-locked">Open Shift</div></td>';
        }
        var inner = '<span class="tiny-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><span><span class="sched-name">' + esc(u.name) + '</span><span class="sched-role">' + (slot.len || 8) + 'h</span></span>';
        return canEdit
          ? '<td><button type="button" class="sched-cell-btn" data-action="open-shift-modal" data-prop="' + esc(targetPid) + '" data-shift="' + esc(slot.key) + '" data-day="' + dayIdx + '">' + inner + '</button></td>'
          : '<td><div class="sched-cell-btn is-locked">' + inner + '</div></td>';
      }).join('');
      return '<tr><td class="sched-shift-label">' + esc(slot.label) + '<span class="sched-shift-sub">' + esc(slot.hours) + '</span></td>' + cells + '</tr>';
    }).join('');

    return '<div class="section-card"><div class="section-head"><div><h2>Weekly Schedule — ' + esc(prop.name) + '</h2><p class="section-sub">' + (openCnt > 0 ? openCnt + ' open shift(s) need coverage this week. ' : 'Full coverage assigned. ') + (canEdit ? 'Click any slot to assign or swap staff.' : 'View-only — contact Admin or Owner to request a swap.') + '</p></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' + (!canEdit ? '<span class="badge badge-cat">' + icon('lock', 11) + ' View Only</span>' : '') + propSelect + '<button type="button" class="btn btn-sm" data-action="print-schedule">' + icon('print', 14) + ' Print Roster</button></div></div><div class="sched-table-wrap"><table class="sched-table"><thead><tr>' + headCells + '</tr></thead><tbody>' + bodyRows + '</tbody></table></div></div>' +
      '<div class="section-card"><div class="section-head"><div><h2>Scheduled Hours Summary</h2><p class="section-sub">Calculated automatically across front desk, night audit, and housekeeping shifts.</p></div></div><div class="card-grid-4">' +
      hours.map(function (h) { return '<div class="rail-mini-stat" style="display:flex;align-items:center;gap:10px;"><span class="user-avatar" style="background:' + esc(h.user.color) + '">' + esc(h.user.avatar) + '</span><div><div style="font-weight:700;font-size:13px;color:var(--navy);">' + esc(h.user.name) + '</div><div class="tabular" style="font-size:12px;color:var(--muted);">' + h.hours + ' hrs / week</div></div></div>'; }).join('') + '</div></div>';
  }

  /* ===== MODULE 4: Maintenance Work Orders (Clickable Detail Drawer + Cost + Photo) ===== */
  function renderMaintenanceModule() {
    var st = S().get(), list = S().getScopedWorkOrders(), effPid = S().getEffectivePropertyId();
    var filtered = st.woFilter === 'all' ? list : list.filter(function (w) { return w.status === st.woFilter; });
    var openC = list.filter(function (w) { return w.status === 'open'; }).length;
    var progC = list.filter(function (w) { return w.status === 'in_progress'; }).length;
    var doneC = list.filter(function (w) { return w.status === 'completed'; }).length;

    var rows = filtered.map(function (w) {
      var p = S().getPropertyById(w.propertyId);
      var prioCls = w.priority === 'High' ? 'badge-sev-critical' : (w.priority === 'Normal' ? 'badge-sev-followup' : 'badge-sev-fyi');
      var extras = [];
      if (w.cost) extras.push(w.cost);
      if (w.attachments && w.attachments.length) extras.push(w.attachments.length + ' photo');
      if (w.updates && w.updates.length) extras.push(w.updates.length + ' update');
      return '<tr class="wo-row-click" data-action="open-wo" data-id="' + esc(w.id) + '"><td class="tabular" style="font-weight:700;color:var(--navy);">' + esc(w.id.toUpperCase()) + '</td>' +
        (effPid === 'all' ? '<td><span class="badge badge-prop" style="background:' + esc(p ? p.color : '#1D4ED8') + '">' + esc(p ? p.name : '') + '</span></td>' : '') +
        '<td><strong>' + esc(w.room) + '</strong></td>' +
        '<td><div style="font-weight:700;color:var(--navy);">' + esc(w.title) + '</div><div style="font-size:12px;color:var(--muted);">' + esc(w.notes) + (extras.length ? ' • <strong>' + esc(extras.join(' • ')) + '</strong>' : '') + '</div></td>' +
        '<td><span class="badge ' + prioCls + '">' + esc(w.priority) + '</span></td>' +
        '<td>' + esc(w.vendor) + '</td>' +
        '<td onclick="event.stopPropagation();"><select class="select wo-status-sel" data-id="' + esc(w.id) + '" style="padding:5px 8px;font-size:12px;min-width:120px;"><option value="open"' + (w.status === 'open' ? ' selected' : '') + '>Open</option><option value="in_progress"' + (w.status === 'in_progress' ? ' selected' : '') + '>In Progress</option><option value="completed"' + (w.status === 'completed' ? ' selected' : '') + '>Completed</option></select></td></tr>';
    }).join('');

    return '<div class="kpi-grid">' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'all' ? ' active' : '') + '" data-action="wo-filter" data-val="all"><div><div class="kpi-label">Total Orders</div><div class="kpi-value tabular">' + list.length + '</div></div><span class="kpi-icon-box blue">' + icon('wrench', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'open' ? ' active' : '') + '" data-action="wo-filter" data-val="open"><div><div class="kpi-label">Open</div><div class="kpi-value tabular">' + openC + '</div></div><span class="kpi-icon-box red">' + icon('alert', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'in_progress' ? ' active' : '') + '" data-action="wo-filter" data-val="in_progress"><div><div class="kpi-label">In Progress</div><div class="kpi-value tabular">' + progC + '</div></div><span class="kpi-icon-box amber">' + icon('clock', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'completed' ? ' active' : '') + '" data-action="wo-filter" data-val="completed"><div><div class="kpi-label">Completed</div><div class="kpi-value tabular">' + doneC + '</div></div><span class="kpi-icon-box green">' + icon('check', 16) + '</span></button>' +
    '</div>' +
    '<div class="section-card"><div class="section-head"><div><h2>Maintenance &amp; Engineering Queue</h2><p class="section-sub">Click any ticket to view/add repair photos, vendor costs, and updates. Completing an OOO ticket prompts to flip the room back to Dirty.</p></div><button type="button" class="btn btn-primary btn-sm" data-action="open-new-wo">' + icon('plus', 13) + ' New Work Order</button></div><div class="wo-table-wrap"><table class="data-table"><thead><tr><th>Ticket</th>' + (effPid === 'all' ? '<th>Property</th>' : '') + '<th>Room</th><th>Issue</th><th>Priority</th><th>Vendor</th><th>Status</th></tr></thead><tbody>' + (rows || '<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:28px;">No work orders match this filter.</td></tr>') + '</tbody></table></div></div>';
  }

  /* ===== MODULE 5: Executive Manager Panel ===== */
  function renderManagerModule() {
    if (!S().canAccessManager()) return '<div class="empty-state"><div class="empty-title">Restricted to Owner &amp; Admin</div></div>';
    var st = S().get(), tab = st.managerTab || 'overview';
    var activeCg = st.coachingLogs.filter(function (c) { return c.status !== 'resolved'; }).length;

    return '<div class="mgr-hero"><div><h2>Manager Panel</h2><p>Portfolio oversight, read-receipt compliance, staff accountability coaching records, custom access &amp; Catch-Up feeds, and team administration.</p></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.16);border-color:rgba(255,255,255,0.34);color:#FFF;" data-action="switch-mgr-tab" data-tab="access">' + icon('sliders', 14) + ' Customize Access &amp; Feeds</button><span class="mgr-pill">Owner &amp; Admin Access</span></div></div>' +
      '<div class="subtab-bar">' +
        '<button type="button" class="subtab-btn' + (tab === 'overview' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="overview">Overview &amp; Compliance</button>' +
        '<button type="button" class="subtab-btn' + (tab === 'coaching' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="coaching">Accountability Log' + (activeCg ? '<span class="subtab-count">' + activeCg + '</span>' : '') + '</button>' +
        '<button type="button" class="subtab-btn' + (tab === 'access' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="access">' + icon('sliders', 14) + ' Access &amp; Feeds</button>' +
        '<button type="button" class="subtab-btn' + (tab === 'team' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="team">Properties &amp; Staff</button>' +
      '</div>' +
      (tab === 'coaching' ? renderManagerCoaching() : (tab === 'access' ? renderManagerAccess() : (tab === 'team' ? renderManagerTeam() : renderManagerOverview())));
  }

  function renderManagerAccess() {
    var st = S().get();
    var selUser = S().getUserById(st.selectedAccessUserId) || S().getUserById('u_cousin') || st.users[0];
    if (!selUser) return '';
    var selCfg = S().getUserConfig(selUser);
    var selHome = selUser.propertyId === 'all' ? 'All Properties' : ((S().getPropertyById(selUser.propertyId) || {}).name || '');

    var userCards = st.users.map(function (u) {
      var cfg = S().getUserConfig(u);
      var mCount = D().moduleDefs.filter(function (m) { return !!cfg.modules[m.key]; }).length;
      var fCount = D().feedDefs.filter(function (f) { return !!cfg.feedPrefs[f.key]; }).length;
      var home = u.propertyId === 'all' ? 'All Hotels' : ((S().getPropertyById(u.propertyId) || {}).name || '');
      return '<button type="button" class="access-user-card' + (u.id === selUser.id ? ' active' : '') + '" data-action="select-access-user" data-id="' + esc(u.id) + '">' +
        '<span class="user-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span>' +
        '<span style="min-width:0;flex:1;text-align:left;">' +
          '<strong style="display:block;color:var(--navy);font-size:13.5px;">' + esc(u.name) + '</strong>' +
          '<span style="display:block;font-size:11.5px;color:var(--muted);">' + esc(u.role) + ' • ' + esc(home) + '</span>' +
          '<span class="tabular" style="display:block;font-size:11px;font-weight:700;color:var(--primary);margin-top:2px;">' + mCount + ' tabs/modules • ' + fCount + ' feeds</span>' +
        '</span>' +
      '</button>';
    }).join('');

    function toggleCard(group, def, isOn, locked, lockNote) {
      return '<button type="button" class="toggle-row' + (isOn ? ' is-on' : '') + (locked ? ' is-locked' : '') + '" data-action="toggle-user-access" data-user-id="' + esc(selUser.id) + '" data-group="' + esc(group) + '" data-key="' + esc(def.key) + '"' + (locked ? ' aria-disabled="true"' : '') + ' role="switch" aria-checked="' + (isOn ? 'true' : 'false') + '">' +
        '<span style="min-width:0;flex:1;text-align:left;">' +
          '<span class="toggle-title">' + esc(def.label) + (locked ? ' <span class="badge badge-cat" style="font-size:9.5px;padding:1px 5px;vertical-align:middle;">Locked</span>' : '') + '</span>' +
          '<span class="toggle-desc">' + esc(lockNote || def.desc) + '</span>' +
        '</span>' +
        '<span class="toggle-switch' + (isOn ? ' is-on' : '') + '" aria-hidden="true"><span class="toggle-knob"></span></span>' +
      '</button>';
    }

    var presets = [
      { key: 'front_desk', label: 'Front Desk' },
      { key: 'housekeeping', label: 'Housekeeping' },
      { key: 'housekeeping_lead', label: 'HK Lead' },
      { key: 'maintenance', label: 'Maintenance' },
      { key: 'admin', label: 'Admin / Full' }
    ];

    return '<div class="section-card">' +
      '<div class="section-head"><div><h2>Access &amp; Catch-Up Feed Customization</h2><p class="section-sub">Control exactly which tabs, modules, permissions, and Catch-Up notifications each employee receives. Changes apply immediately.</p></div></div>' +
      '<div class="access-layout">' +
        '<div class="access-user-list">' + userCards + '</div>' +
        '<div class="access-editor">' +
          '<div class="access-editor-head">' +
            '<div class="user-row-info"><span class="user-avatar" style="background:' + esc(selUser.color) + ';width:40px;height:40px;font-size:13px;">' + esc(selUser.avatar) + '</span><div><h3 style="font-size:17px;">' + esc(selUser.name) + '</h3><div style="font-size:12.5px;color:var(--muted);">' + esc(selUser.role) + ' • ' + esc(selHome) + ' • PIN ' + esc(selUser.pin) + '</div></div></div>' +
            (selUser.id !== st.activeUserId ? '<button type="button" class="btn btn-sm btn-primary" data-action="switch-user-direct" data-id="' + esc(selUser.id) + '">Preview as ' + esc(selUser.name) + '</button>' : '<span class="badge badge-status-resolved">Active Account</span>') +
          '</div>' +
          '<div class="access-presets"><span class="helper-chip-label">1-Click Presets:</span>' +
            presets.map(function (pr) {
              return '<button type="button" class="template-btn" data-action="apply-access-preset" data-user-id="' + esc(selUser.id) + '" data-preset="' + pr.key + '">' + esc(pr.label) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="access-group">' +
            '<div class="access-group-title">Catch-Up Notification Feeds</div>' +
            '<div class="toggle-row is-on is-locked access-mandatory-row">' +
              '<span style="min-width:0;flex:1;text-align:left;"><span class="toggle-title">Owner Directives (Per Tanna) &amp; Critical (7 Days) <span class="badge badge-sev-per_tanna" style="font-size:9.5px;padding:1px 6px;vertical-align:middle;">Always On</span></span><span class="toggle-desc">Safety &amp; owner directives are always delivered to assigned hotel staff and cannot be muted.</span></span>' +
              '<span class="toggle-switch is-on" aria-hidden="true"><span class="toggle-knob"></span></span>' +
            '</div>' +
            '<div class="access-grid-2" style="margin-top:8px;">' +
              D().feedDefs.map(function (def) { return toggleCard('feedPrefs', def, !!selCfg.feedPrefs[def.key], false); }).join('') +
            '</div>' +
          '</div>' +
          '<div class="access-group">' +
            '<div class="access-group-title">Visible Modules &amp; Tabs</div>' +
            '<div class="access-grid-2">' +
              D().moduleDefs.map(function (def) {
                var lock = selUser.isOwner && def.key === 'manager';
                return toggleCard('modules', def, !!selCfg.modules[def.key], lock, lock ? 'Owner accounts always retain Manager Panel access.' : def.desc);
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="access-group">' +
            '<div class="access-group-title">Special Permissions</div>' +
            '<div class="access-grid-2">' +
              D().capDefs.map(function (def) {
                var lock = selUser.isOwner && (def.key === 'allProperties' || def.key === 'viewReadReceipts');
                return toggleCard('caps', def, !!selCfg.caps[def.key], lock, lock ? 'Locked ON for Owner accounts.' : def.desc);
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderManagerOverview() {
    var st = S().get();
    var pCards = st.properties.map(function (p) {
      var k = S().getKPIs(p.id), hk = S().getHousekeepingStats(p.id), wo = S().getOpenWorkOrderCount(p.id);
      return '<div class="prop-card"><div class="prop-head"><span class="prop-swatch" style="background:' + esc(p.color) + '">' + esc(p.short) + '</span><div><div style="font-weight:800;color:var(--navy);">' + esc(p.name) + '</div><div style="font-size:12px;color:var(--muted);">' + esc(p.subtitle) + '</div></div></div><div class="prop-stats tabular"><span>' + k.active + ' open logs</span><span>•</span><span>' + hk.clean + '/' + hk.total + ' clean</span><span>•</span><span>' + wo + ' work orders</span></div><button type="button" class="btn btn-sm" data-action="jump-property" data-id="' + esc(p.id) + '">Open Property</button></div>';
    }).join('');
    var auditOpts = '<option value="all">All Properties</option>' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (st.auditPropertyId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('');
    var rows = S().getComplianceAudit(st.auditPropertyId, st.auditRoleFilter).map(function (r) {
      var u = r.user, home = u.propertyId === 'all' ? 'All Properties' : ((S().getPropertyById(u.propertyId) || {}).name || '');
      return '<div class="read-audit-row ' + (r.missedCount > 0 ? 'has-missed' : 'all-good') + '"><div class="read-audit-top"><div class="user-row-info"><span class="user-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><div><div style="font-weight:700;color:var(--navy);">' + esc(u.name) + ' <span style="font-weight:500;font-size:12px;color:var(--muted);">• ' + esc(u.role) + ' (' + esc(home) + ')</span></div><div class="tabular" style="font-size:12px;font-weight:600;color:' + (r.missedCount > 0 ? 'var(--critical)' : 'var(--success)') + ';">' + (r.missedCount > 0 ? (r.missedCount + ' of ' + r.totalCount + ' Catch-Up notes unread (' + r.pct + '%)') : ('Fully caught up (' + r.totalCount + '/' + r.totalCount + ')')) + '</div></div></div>' + (r.missedCount > 0 ? '<button type="button" class="btn btn-sm btn-primary" data-action="send-to-coaching" data-user-id="' + esc(u.id) + '">Log Coaching Note</button>' : '<span class="badge badge-status-resolved">Compliant</span>') + '</div><div class="progress-track"><div class="progress-fill ' + (r.missedCount > 0 ? 'warn' : 'green') + '" style="width:' + r.pct + '%"></div></div>' + (r.missedCount > 0 ? '<div class="missed-chips">' + r.missedLogs.map(function (ml) { return '<button type="button" class="missed-chip" data-action="open-log" data-id="' + esc(ml.id) + '">' + esc(ml.title) + '</button>'; }).join('') + '</div>' : '') + '</div>';
    }).join('');
    return '<div class="section-card"><div class="section-head"><div><h2>Portfolio Status</h2><p class="section-sub">Real-time snapshot across all managed properties.</p></div></div><div class="card-grid-3">' + pCards + '</div></div>' +
      '<div class="section-card"><div class="section-head"><div><h2>Read-Receipt Compliance</h2><p class="section-sub">Filter by hotel or role so housekeeping staff aren\'t mixed with front-desk notes.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><select id="audit-role-filter" class="select" style="width:auto;min-width:165px;"><option value="all"' + (st.auditRoleFilter === 'all' ? ' selected' : '') + '>All Roles</option><option value="front_desk"' + (st.auditRoleFilter === 'front_desk' ? ' selected' : '') + '>Front Desk / Admin</option><option value="housekeeping"' + (st.auditRoleFilter === 'housekeeping' ? ' selected' : '') + '>Housekeeping Only</option></select><select id="audit-property-filter" class="select" style="width:auto;min-width:165px;">' + auditOpts + '</select></div></div>' + (rows || '<div class="empty-state"><div class="empty-title">No staff match this filter</div></div>') + '</div>';
  }

  function renderManagerCoaching() {
    var st = S().get(), cf = st.coachingFilters, list = S().getFilteredCoaching();
    var userOpts = '<option value="all">All Staff</option>' + st.users.map(function (u) { return '<option value="' + esc(u.id) + '"' + (cf.targetUserId === u.id ? ' selected' : '') + '>' + esc(u.name) + '</option>'; }).join('');
    var cards = list.map(function (c) {
      var tu = S().getUserById(c.targetUserId), p = S().getPropertyById(c.propertyId);
      var lv = (D().coachingLevels[c.level] || D().coachingLevels.note).label;
      var stLbl = (D().coachingStatuses[c.status] || D().coachingStatuses.active).label;
      var lvCls = c.level === 'repeated' ? 'badge-sev-critical' : (c.level === 'missed' ? 'badge-sev-followup' : 'badge-sev-per_tanna');
      return '<article class="log-card sev-' + (c.level === 'repeated' ? 'critical' : (c.level === 'missed' ? 'followup' : 'per_tanna')) + '" data-action="open-coaching" data-id="' + esc(c.id) + '"><div class="log-card-top"><div class="badge-row"><span class="badge ' + lvCls + '">' + esc(lv) + '</span><span class="badge badge-status-' + (c.status === 'resolved' ? 'resolved' : 'open') + '">' + esc(stLbl) + '</span>' + (p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + '</div><span class="log-card-time">' + esc(fmtDT(c.createdAt)) + '</span></div><h3 class="log-title">' + esc(c.title) + '</h3><p class="log-body">' + esc(c.body) + '</p><div class="log-card-footer"><span class="author-pill">Staff: <strong>' + esc(tu ? tu.name : 'Staff') + '</strong></span><span class="action-link">' + (c.comments ? c.comments.length : 0) + ' notes • Open</span></div></article>';
    }).join('');
    return '<div class="section-card"><div class="section-head"><div><h2>Staff Accountability &amp; Coaching Log</h2><p class="section-sub">Private management record with reusable note templates and follow-up tracking.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="btn btn-sm" data-action="open-coaching-templates">Templates (' + st.coachingTemplates.length + ')</button><button type="button" class="btn btn-primary btn-sm" data-action="open-new-coaching">New Coaching Note</button></div></div><div class="toolbar-simple" style="margin-bottom:14px;"><div class="search-wrap"><span class="search-icon">' + icon('search', 15) + '</span><input id="coaching-search" type="search" class="input search-input" placeholder="Search coaching records..." value="' + esc(cf.search) + '"/></div><select id="coaching-user-filter" class="select" style="width:auto;min-width:140px;">' + userOpts + '</select><select id="coaching-status-filter" class="select" style="width:auto;min-width:140px;"><option value="all">All Statuses</option><option value="active"' + (cf.status === 'active' ? ' selected' : '') + '>Active</option><option value="monitoring"' + (cf.status === 'monitoring' ? ' selected' : '') + '>Monitoring</option><option value="resolved"' + (cf.status === 'resolved' ? ' selected' : '') + '>Resolved</option></select></div><div class="feed-list">' + (cards || '<div class="empty-state"><div class="empty-title">No coaching records found</div></div>') + '</div></div>';
  }

  function renderManagerTeam() {
    var st = S().get();
    var pCards = st.properties.map(function (p) {
      return '<div class="prop-card"><div class="prop-head"><span class="prop-swatch" style="background:' + esc(p.color) + '">' + esc(p.short) + '</span><div><strong style="color:var(--navy);">' + esc(p.name) + '</strong><div style="font-size:12px;color:var(--muted);">' + esc(p.subtitle) + '</div></div></div><div style="display:flex;gap:6px;"><button type="button" class="btn btn-sm" data-action="open-edit-property" data-id="' + esc(p.id) + '">Edit</button><button type="button" class="btn btn-sm btn-danger" data-action="delete-property" data-id="' + esc(p.id) + '">Remove</button></div></div>';
    }).join('');
    var uRows = st.users.map(function (u) {
      var home = u.propertyId === 'all' ? 'All Properties' : ((S().getPropertyById(u.propertyId) || {}).name || '');
      return '<div class="user-row"><div class="user-row-info"><span class="user-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><div><strong style="color:var(--navy);">' + esc(u.name) + '</strong><div style="font-size:12px;color:var(--muted);">' + esc(u.role) + ' • ' + esc(home) + '</div></div></div><div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;"><span class="pin-tag">PIN: ' + esc(u.pin) + '</span><button type="button" class="btn btn-sm" data-action="open-user-access" data-id="' + esc(u.id) + '">' + icon('sliders', 12) + ' Customize</button>' + (u.id !== st.activeUserId ? '<button type="button" class="btn btn-sm btn-primary" data-action="switch-user-direct" data-id="' + esc(u.id) + '">Switch</button>' : '') + '<button type="button" class="btn btn-sm" data-action="open-edit-user" data-id="' + esc(u.id) + '">Edit</button>' + (u.id !== st.activeUserId ? '<button type="button" class="btn btn-sm btn-danger" data-action="delete-user" data-id="' + esc(u.id) + '">Remove</button>' : '') + '</div></div>';
    }).join('');
    return '<div class="section-card"><div class="section-head"><div><h2>Managed Properties</h2></div><div style="display:flex;gap:8px;"><button type="button" class="btn btn-sm" data-action="export-csv">Export Google Sheets (.csv)</button><button type="button" class="btn btn-primary btn-sm" data-action="open-add-property">Add Property</button></div></div><div class="card-grid-3">' + pCards + '</div></div>' +
      '<div class="section-card"><div class="section-head"><div><h2>Staff Accounts &amp; Assigned Hotels</h2><p class="section-sub">Any user with a Housekeeping role automatically appears on their hotel\'s Housekeeping Board.</p></div><button type="button" class="btn btn-primary btn-sm" data-action="open-add-user">Add Staff Member</button></div>' + uRows + '</div>' +
      '<div class="section-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h3 style="font-size:14.5px;">Demo Storage</h3><p style="font-size:12.5px;color:var(--muted);">ShiftFeed 3.1 saves locally under <code>shiftfeed_v3_1</code>. Versions 1, 2.0, 2.1, and 3.0 remain untouched.</p></div><button type="button" class="btn btn-danger btn-sm" data-action="reset-demo">Reset 3.1 Demo</button></div>';
  }

  function renderApp(sidebarOpen) {
    var m = S().get().activeModule;
    var body = m === 'housekeeping' ? renderHousekeepingModule()
      : (m === 'scheduling' ? renderSchedulingModule()
        : (m === 'maintenance' ? renderMaintenanceModule()
          : (m === 'manager' ? renderManagerModule() : renderCommunicationsModule())));
    return '<div class="shell">' + renderSidebar(sidebarOpen) + '<div class="workspace-col">' + renderTopbar() + '<main class="content-wrap">' + body + '</main></div></div>';
  }

  /* ===== Drawers ===== */
  function renderLogDrawer(logId) {
    var l = S().getLogById(logId); if (!l) return '';
    var st = S().get(), prop = S().getPropertyById(l.propertyId), a = S().getUserById(l.authorId);
    var statusOpts = Object.keys(D().statuses).map(function (k) { return '<option value="' + k + '"' + (l.status === k ? ' selected' : '') + '>' + esc(D().statuses[k].label) + '</option>'; }).join('');
    var photos = (l.attachments && l.attachments.length) ? '<div class="detail-block"><div class="detail-block-title">Attachments</div><div class="photo-grid">' + l.attachments.map(function (att) { return '<button type="button" class="photo-card" data-action="open-lightbox" data-src="' + esc(att.dataUrl) + '" data-cap="' + esc(att.name) + '"><img src="' + esc(att.dataUrl) + '" alt="' + esc(att.name) + '"/><div class="photo-card-cap">' + esc(att.name) + '</div></button>'; }).join('') + '</div></div>' : '';
    var rx = D().reactions.map(function (r) { var list = (l.reactions && l.reactions[r.key]) || []; return '<button type="button" class="reaction-pill' + (list.indexOf(st.activeUserId) !== -1 ? ' active' : '') + '" data-action="toggle-reaction" data-id="' + esc(l.id) + '" data-key="' + esc(r.key) + '">' + esc(r.label) + (list.length ? ' (' + list.length + ')' : '') + '</button>'; }).join('');
    var thread = (l.comments || []).map(function (c) { if (c.system) return '<div class="thread-item is-system">' + esc(c.text) + ' • ' + esc(fmtDT(c.createdAt)) + '</div>'; var cu = S().getUserById(c.authorId); return '<div class="thread-item"><div class="thread-item-head"><strong>' + esc(cu ? cu.name : 'Staff') + '</strong><span style="color:var(--muted);">' + esc(fmtDT(c.createdAt)) + '</span></div><div class="thread-item-text">' + esc(c.text) + '</div></div>'; }).join('') || '<p style="font-size:13px;color:var(--muted);margin-bottom:10px;">No follow-up notes yet.</p>';
    var receipts = '';
    if (S().canSeeReadReceipts()) {
      var elig = S().getUsersForProperty(l.propertyId);
      receipts = '<div class="detail-block"><div class="detail-block-title">Read Receipts — Owner & Admin Only</div><div class="seen-grid">' + elig.map(function (u) { var seen = l.readBy && l.readBy.indexOf(u.id) !== -1; return '<span class="seen-pill' + (seen ? ' read' : '') + '">' + (seen ? 'Read: ' : 'Pending: ') + esc(u.name) + '</span>'; }).join('') + '</div></div>';
    }
    var hist = (l.editHistory && l.editHistory.length) ? '<details class="audit-details"><summary>Revision History (' + l.editHistory.length + ')</summary>' + l.editHistory.map(function (h) { return '<div class="audit-item"><strong>' + esc(h.editedBy) + '</strong> • ' + esc(fmtDT(h.editedAt)) + '<div class="audit-snapshot">' + esc(h.beforeTitle || '') + '\n' + esc(h.beforeBody || '') + '</div></div>'; }).join('') + '</details>' : '';
    var mentions = S().getUsersForProperty(l.propertyId).map(function (u) { return '<button type="button" class="suggest-chip" data-action="insert-mention" data-target="comment-text" data-name="' + esc(u.name) + '">@' + esc(u.name) + '</button>'; }).join('');

    return '<div class="overlay" data-action="close-overlay"><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-header"><div><div class="badge-row" style="margin-bottom:7px;">' + (prop ? '<span class="badge badge-prop" style="background:' + esc(prop.color) + '">' + esc(prop.name) + '</span>' : '') + sevBadge(l.severity) + (l.room ? '<span class="badge badge-room">Room ' + esc(l.room) + '</span>' : '') + '<span class="auto-read-note">Marked Read</span></div><h2 style="font-size:19px;">' + esc(l.title) + '</h2><div style="font-size:12px;color:var(--muted);margin-top:4px;">' + esc(a ? a.name : 'Staff') + ' • ' + esc(fmtDT(l.createdAt)) + ' • ' + esc(l.shift) + '</div></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-drawer">' + icon('x', 18) + '</button></div><div class="drawer-body"><div class="drawer-actions-bar"><select id="drawer-status-select" class="select" style="width:auto;font-weight:700;" data-id="' + esc(l.id) + '">' + statusOpts + '</select>' + ((l.severity === 'per_tanna' && l.pinned && !S().isAdminOrOwner()) ? '<span class="badge badge-pin">Pinned (Admin Only)</span>' : '<button type="button" class="btn btn-sm" data-action="toggle-pin" data-id="' + esc(l.id) + '">' + (l.pinned ? 'Unpin' : 'Pin') + '</button>') + (S().canEditLog(l) ? '<button type="button" class="btn btn-sm" data-action="open-edit-log" data-id="' + esc(l.id) + '">Edit</button>' : '') + '<button type="button" class="btn btn-sm" data-action="log-to-wo" data-id="' + esc(l.id) + '">Create Ticket</button><button type="button" class="btn btn-sm" data-action="copy-sms" data-id="' + esc(l.id) + '">Copy Summary</button><button type="button" class="btn btn-sm btn-navy" data-action="export-report" data-id="' + esc(l.id) + '">Print PDF</button>' + (S().isAdminOrOwner() ? '<button type="button" class="btn btn-sm" data-action="toggle-archive" data-id="' + esc(l.id) + '">' + (l.archived ? 'Restore' : 'Archive') + '</button>' : '') + '</div><div class="detail-body-text">' + esc(l.body) + '</div>' + photos + '<div class="detail-block"><div class="detail-block-title">Status Acknowledgements</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' + rx + '</div></div><div class="detail-block"><div class="detail-block-title">Follow-Up Thread</div><div class="thread-list">' + thread + '</div><form id="comment-form" data-id="' + esc(l.id) + '" class="reply-box"><div class="form-label-row" style="margin-bottom:5px;"><span class="form-label">Add Update</span><button type="button" class="mic-btn" data-action="voice-dictate" data-target="comment-text">' + icon('mic', 13) + ' Dictate</button></div><textarea id="comment-text" class="textarea" style="min-height:76px;" placeholder="Enter follow-up details..." required></textarea><div class="helper-chip-row"><span class="helper-chip-label">Mention:</span>' + mentions + '</div><div class="reply-actions"><span style="font-size:11.5px;color:var(--muted);">Posting as ' + esc(S().getActiveUser().name) + '</span><div style="display:flex;gap:6px;">' + (l.status !== 'resolved' ? '<button type="submit" class="btn btn-sm" data-resolve="true">Post &amp; Resolve</button>' : '') + '<button type="submit" class="btn btn-sm btn-primary">Post Update</button></div></div></form></div>' + receipts + hist + '</div></aside></div>';
  }

  function renderWorkOrderDrawer(woId) {
    var w = S().getWorkOrderById(woId); if (!w) return '';
    var p = S().getPropertyById(w.propertyId);
    var prioCls = w.priority === 'High' ? 'badge-sev-critical' : (w.priority === 'Normal' ? 'badge-sev-followup' : 'badge-sev-fyi');
    var photos = (w.attachments && w.attachments.length)
      ? '<div class="photo-grid" style="margin-bottom:10px;">' + w.attachments.map(function (att) { return '<button type="button" class="photo-card" data-action="open-lightbox" data-src="' + esc(att.dataUrl) + '" data-cap="' + esc(att.name) + '"><img src="' + esc(att.dataUrl) + '" alt="' + esc(att.name) + '"/><div class="photo-card-cap">' + esc(att.name) + '</div></button>'; }).join('') + '</div>'
      : '<p style="font-size:12.5px;color:var(--muted);margin-bottom:8px;">No repair photos uploaded yet.</p>';
    var updates = (w.updates || []).map(function (u) {
      return '<div class="thread-item"><div class="thread-item-head"><strong>' + esc(u.author) + '</strong><span style="color:var(--muted);">' + esc(fmtDT(u.at)) + '</span></div><div class="thread-item-text">' + esc(u.text) + '</div></div>';
    }).join('') || '<p style="font-size:13px;color:var(--muted);margin-bottom:10px;">No technician updates yet.</p>';

    return '<div class="overlay" data-action="close-overlay"><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-header"><div><div class="badge-row" style="margin-bottom:6px;"><span class="badge badge-room">' + esc(w.id.toUpperCase()) + '</span>' + (p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + '<span class="badge ' + prioCls + '">' + esc(w.priority) + '</span></div><h2 style="font-size:19px;">' + esc(w.title) + '</h2><div style="font-size:12px;color:var(--muted);margin-top:4px;">Room/Area: <strong>' + esc(w.room) + '</strong> • Vendor: <strong>' + esc(w.vendor) + '</strong>' + (w.cost ? ' • Cost: <strong>' + esc(w.cost) + '</strong>' : '') + '</div></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-drawer">' + icon('x', 18) + '</button></div><div class="drawer-body"><div class="drawer-actions-bar"><select id="wo-drawer-status" class="select" style="width:auto;font-weight:700;" data-id="' + esc(w.id) + '"><option value="open"' + (w.status === 'open' ? ' selected' : '') + '>Open</option><option value="in_progress"' + (w.status === 'in_progress' ? ' selected' : '') + '>In Progress</option><option value="completed"' + (w.status === 'completed' ? ' selected' : '') + '>Completed</option></select><button type="button" class="btn btn-sm" data-action="open-edit-wo" data-id="' + esc(w.id) + '">Edit Ticket</button>' + (S().isAdminOrOwner() ? '<button type="button" class="btn btn-sm btn-danger" data-action="delete-wo" data-id="' + esc(w.id) + '">Delete</button>' : '') + '</div><div class="detail-body-text">' + esc(w.notes || 'No notes provided.') + '</div><div class="detail-block"><div class="detail-block-title">Photos</div>' + photos + '<label class="btn btn-sm" style="cursor:pointer;">Upload Photo<input id="wo-photo" data-id="' + esc(w.id) + '" type="file" accept="image/*" style="display:none;"/></label></div><div class="detail-block"><div class="detail-block-title">Repair &amp; Vendor Updates</div><div class="thread-list">' + updates + '</div><form id="wo-update-form" data-id="' + esc(w.id) + '" class="reply-box"><textarea id="wo-update-text" class="textarea" style="min-height:74px;" placeholder="Add vendor arrival, part ordered, or repair note..." required></textarea><div class="reply-actions"><span style="font-size:11.5px;color:var(--muted);">Reported by ' + esc(w.reportedBy) + '</span><button type="submit" class="btn btn-sm btn-primary">Add Update</button></div></form></div></div></aside></div>';
  }

  function renderCoachingDrawer(id) {
    var c = S().getCoachingById(id); if (!c) return '';
    var tu = S().getUserById(c.targetUserId), p = S().getPropertyById(c.propertyId);
    var opts = Object.keys(D().coachingStatuses).map(function (k) { return '<option value="' + k + '"' + (c.status === k ? ' selected' : '') + '>' + esc(D().coachingStatuses[k].label) + '</option>'; }).join('');
    var thread = (c.comments || []).map(function (cm) { var cu = S().getUserById(cm.authorId); return '<div class="thread-item"><div class="thread-item-head"><strong>' + esc(cu ? cu.name : 'Manager') + '</strong><span style="color:var(--muted);">' + esc(fmtDT(cm.createdAt)) + '</span></div><div class="thread-item-text">' + esc(cm.text) + '</div></div>'; }).join('') || '<p style="font-size:13px;color:var(--muted);margin-bottom:10px;">No follow-up notes yet.</p>';
    return '<div class="overlay" data-action="close-overlay"><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-header"><div><div class="badge-row" style="margin-bottom:6px;"><span class="badge badge-sev-per_tanna">Coaching Record</span>' + (p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + '</div><h2 style="font-size:19px;">' + esc(c.title) + '</h2><div style="font-size:12px;color:var(--muted);margin-top:4px;">Staff: <strong>' + esc(tu ? tu.name : 'Staff') + '</strong> • ' + esc(fmtDT(c.createdAt)) + '</div></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-drawer">' + icon('x', 18) + '</button></div><div class="drawer-body"><div class="drawer-actions-bar"><select id="coaching-drawer-status" class="select" style="width:auto;font-weight:700;" data-id="' + esc(c.id) + '">' + opts + '</select><button type="button" class="btn btn-sm" data-action="open-edit-coaching" data-id="' + esc(c.id) + '">Edit</button><button type="button" class="btn btn-sm btn-danger" data-action="delete-coaching" data-id="' + esc(c.id) + '">Delete</button></div><div class="detail-body-text">' + esc(c.body) + '</div><div class="detail-block"><div class="detail-block-title">Follow-Up Notes</div><div class="thread-list">' + thread + '</div><form id="coaching-comment-form" data-id="' + esc(c.id) + '" class="reply-box"><textarea id="coaching-comment-text" class="textarea" style="min-height:76px;" placeholder="Add management follow-up note..." required></textarea><div class="reply-actions"><span></span><button type="submit" class="btn btn-sm btn-primary">Add Note</button></div></form></div></div></aside></div>';
  }

  function renderContactsDrawer() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    var targetPid = S().canSeeAllProperties() ? (st.contactsPropertyId || (effPid === 'all' ? st.properties[0].id : effPid)) : effPid;
    var prop = S().getPropertyById(targetPid) || st.properties[0];
    var propPick = S().canSeeAllProperties()
      ? '<div style="margin-bottom:12px;"><select id="contacts-prop-select" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === prop.id ? ' selected' : '') + '>' + esc(p.name) + ' Contacts</option>'; }).join('') + '</select></div>'
      : '';
    var rows = (prop.contacts || []).map(function (c) { return '<div class="contact-row"><div><strong style="color:var(--navy);">' + esc(c.label) + '</strong><div style="font-size:12px;color:var(--muted);">' + esc(c.role) + '</div></div><div style="display:flex;align-items:center;gap:8px;"><a class="contact-phone" href="tel:' + esc(c.phone.replace(/[^0-9+]/g, '')) + '">' + esc(c.phone) + '</a>' + (S().isAdminOrOwner() ? '<button type="button" class="btn btn-sm btn-ghost" data-action="delete-contact" data-prop-id="' + esc(prop.id) + '" data-id="' + esc(c.id) + '">' + icon('x', 13) + '</button>' : '') + '</div></div>'; }).join('') || '<p style="font-size:13px;color:var(--muted);">No contacts added yet.</p>';
    return '<div class="overlay" data-action="close-overlay"><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-header"><div><h2>Key Contacts — ' + esc(prop.name) + '</h2></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-drawer">' + icon('x', 18) + '</button></div><div class="drawer-body">' + propPick + rows + (S().isAdminOrOwner() ? '<form id="add-contact-form" data-prop-id="' + esc(prop.id) + '" class="reply-box" style="margin-top:14px;"><div class="form-grid"><input id="ct-label" class="input" required placeholder="Contact name"/><input id="ct-phone" class="input" required placeholder="(208) 555-0199"/></div><input id="ct-role" class="input" placeholder="Role / Department" style="margin-bottom:9px;"/><button type="submit" class="btn btn-sm btn-primary">Add Contact</button></form>' : '') + '</div></aside></div>';
  }

  /* ===== Modals ===== */
  function renderLogFormModal(opts) {
    var st = S().get(), isEdit = !!(opts && opts.editLog);
    var draft = (!isEdit && opts && opts.initialData) ? opts.initialData : (isEdit ? opts.editLog : (st.draft || {}));
    var atts = (opts && opts.attachments) || [];
    var effPid = S().getEffectivePropertyId(), propId = draft.propertyId || (effPid === 'all' ? st.properties[0].id : effPid);
    var propField = S().canSeeAllProperties()
      ? '<div class="form-field"><label class="form-label" for="lf-property">Property</label><select id="lf-property" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (propId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>'
      : '<div class="form-field"><label class="form-label">Property</label><input type="hidden" id="lf-property" value="' + esc(effPid) + '"/><div class="property-locked-pill">' + esc((S().getPropertyById(effPid) || {}).name || '') + '</div></div>';
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal"><div class="modal-header"><h3>' + (isEdit ? 'Edit Entry' : 'New Shift Note') + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="log-form" data-edit-id="' + esc(isEdit ? opts.editLog.id : '') + '" style="display:flex;flex-direction:column;min-height:0;flex:1;"><div class="modal-body">' +
      (!isEdit ? '<div class="form-field"><span class="form-label">Templates</span><div class="template-row">' + D().templates.map(function (t) { return '<button type="button" class="template-btn" data-action="apply-template" data-template="' + esc(t.id) + '">' + esc(t.label) + '</button>'; }).join('') + '</div></div>' : '') +
      '<div class="form-grid">' + propField + '<div class="form-field"><label class="form-label" for="lf-severity">Severity</label><select id="lf-severity" class="select"><option value="fyi"' + ((draft.severity || 'fyi') === 'fyi' ? ' selected' : '') + '>FYI</option><option value="followup"' + (draft.severity === 'followup' ? ' selected' : '') + '>Follow-Up</option><option value="per_tanna"' + (draft.severity === 'per_tanna' ? ' selected' : '') + '>Owner Directive (Permanent Catch-Up)</option><option value="critical"' + (draft.severity === 'critical' ? ' selected' : '') + '>Critical (7-Day Catch-Up)</option></select></div></div>' +
      '<div class="form-field"><label class="form-label" for="lf-title">Headline *</label><input id="lf-title" class="input" required value="' + esc(draft.title || '') + '" placeholder="Brief summary..."/></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="lf-category">Category</label><select id="lf-category" class="select">' + D().categories.map(function (c) { return '<option value="' + esc(c) + '"' + ((draft.category || 'Shift Handoff') === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div><div class="form-field"><label class="form-label" for="lf-room">Room / Area</label><input id="lf-room" class="input" value="' + esc(draft.room || '') + '" placeholder="e.g., 214, Lobby"/></div></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="lf-status">Status</label><select id="lf-status" class="select"><option value="open">Open</option><option value="in_progress"' + (draft.status === 'in_progress' ? ' selected' : '') + '>In Progress</option><option value="resolved"' + (draft.status === 'resolved' ? ' selected' : '') + '>Resolved</option></select></div><div class="form-field"><label class="form-label" for="lf-reminder">Reminder Date</label><input id="lf-reminder" type="date" class="input" value="' + esc(draft.reminderDate || '') + '"/></div></div>' +
      '<div class="form-field"><label class="form-label" for="lf-tags">Tags</label><input id="lf-tags" class="input" value="' + esc(Array.isArray(draft.tags) ? draft.tags.join(', ') : (draft.tags || '')) + '" placeholder="parking-lot, maintenance"/><div class="helper-chip-row">' + D().suggestedTags.map(function (t) { return '<button type="button" class="suggest-chip" data-action="add-suggested-tag" data-tag="' + esc(t) + '">#' + esc(t) + '</button>'; }).join('') + '</div></div>' +
      '<div class="form-field"><div class="form-label-row"><label class="form-label" for="lf-body">Details *</label><button type="button" class="mic-btn" data-action="voice-dictate" data-target="lf-body">' + icon('mic', 13) + ' Dictate</button></div><textarea id="lf-body" class="textarea" required>' + esc(draft.body || '') + '</textarea></div>' +
      '<div class="form-field"><label class="form-label" for="lf-photo">Attachment (Photo)</label><input id="lf-photo" type="file" accept="image/*" class="input"/><div id="lf-upload-previews" class="upload-preview-list">' + atts.map(function (a, i) { return '<div class="upload-chip"><img src="' + esc(a.dataUrl) + '" alt=""/><button type="button" class="upload-remove" data-action="remove-attachment" data-idx="' + i + '">x</button></div>'; }).join('') + '</div></div>' +
      '<label class="checkbox-row"><input id="lf-pinned" type="checkbox"' + ((draft.pinned || draft.severity === 'per_tanna') ? ' checked' : '') + '/><span>Pin entry (auto-pinned for Owner Directives)</span></label>' +
    '</div><div class="modal-footer"><span id="draft-status" style="font-size:12px;color:var(--primary);font-weight:600;"></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">' + (isEdit ? 'Save Changes' : 'Post Entry') + '</button></div></div></form></div></div>';
  }

  function renderShiftAssignModal(propId, shiftKey, dayIdx) {
    var slot = D().shiftSlots.filter(function (s) { return s.key === shiftKey; })[0];
    var grid = S().getScheduleForProperty(propId).grid;
    var cur = grid[shiftKey][dayIdx] || '';
    var users = S().getUsersForProperty(propId);
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>Assign Shift — ' + esc(D().days[dayIdx]) + ' ' + esc(slot.label) + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="shift-assign-form" data-prop="' + esc(propId) + '" data-shift="' + esc(shiftKey) + '" data-day="' + dayIdx + '"><div class="modal-body"><div class="form-field"><label class="form-label" for="sa-user">Assigned Staff Member (' + esc(slot.hours) + ')</label><select id="sa-user" class="select"><option value="">-- Leave Open Shift --</option>' + users.map(function (u) { return '<option value="' + esc(u.id) + '"' + (cur === u.id ? ' selected' : '') + '>' + esc(u.name) + ' (' + esc(u.role) + ')</option>'; }).join('') + '</select></div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save Shift</button></div></div></form></div></div>';
  }

  function renderWorkOrderModal(init) {
    init = init || {};
    var isEdit = !!init.editId;
    var st = S().get(), effPid = S().getEffectivePropertyId(), propId = init.propertyId || (effPid === 'all' ? st.properties[0].id : effPid);
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>' + (isEdit ? 'Edit Work Order' : 'New Maintenance Work Order') + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="wo-form" data-edit-id="' + esc(init.editId || '') + '"><div class="modal-body"><div class="form-grid">' +
      ((!isEdit && S().canSeeAllProperties()) ? '<div class="form-field"><label class="form-label" for="wo-prop">Property</label><select id="wo-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (propId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="wo-prop" value="' + esc(propId) + '"/>') +
      '<div class="form-field"><label class="form-label" for="wo-room">Room / Area *</label><input id="wo-room" class="input" required value="' + esc(init.room || '') + '" placeholder="e.g., 214"/></div></div>' +
      '<div class="form-field"><label class="form-label" for="wo-title">Issue Summary *</label><input id="wo-title" class="input" required value="' + esc(init.title || '') + '" placeholder="e.g., Leaky faucet"/></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="wo-prio">Priority</label><select id="wo-prio" class="select"><option value="High"' + (init.priority === 'High' ? ' selected' : '') + '>High</option><option value="Normal"' + ((!init.priority || init.priority === 'Normal') ? ' selected' : '') + '>Normal</option><option value="Low"' + (init.priority === 'Low' ? ' selected' : '') + '>Low</option></select></div><div class="form-field"><label class="form-label" for="wo-vendor">Vendor / Assignee</label><input id="wo-vendor" class="input" value="' + esc(init.vendor || 'In-House') + '"/></div></div>' +
      '<div class="form-field"><label class="form-label" for="wo-cost">Est. / Actual Cost</label><input id="wo-cost" class="input" value="' + esc(init.cost || '') + '" placeholder="e.g., $185.00"/></div>' +
      '<div class="form-field"><label class="form-label" for="wo-notes">Notes</label><textarea id="wo-notes" class="textarea" style="min-height:80px;">' + esc(init.notes || '') + '</textarea></div>' +
      (!isEdit ? '<label class="checkbox-row"><input id="wo-mark-ooo" type="checkbox"' + (init.markRoomOoo ? ' checked' : '') + '/><span>Also mark matching Room Out of Order (OOO)</span></label>' : '') +
      '</div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">' + (isEdit ? 'Save Ticket' : 'Create Ticket') + '</button></div></div></form></div></div>';
  }

  function renderAddRoomModal() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    var targetPid = effPid === 'all' ? st.properties[0].id : effPid;
    var staff = S().getHousekeepersForProperty(targetPid);
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>Add Room to Housekeeping Board</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="room-form"><div class="modal-body">' +
      (S().canSeeAllProperties() ? '<div class="form-field"><label class="form-label" for="rm-prop">Property</label><select id="rm-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (targetPid === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="rm-prop" value="' + esc(targetPid) + '"/>') +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="rm-num">Room Number *</label><input id="rm-num" class="input" required placeholder="e.g., 212"/></div><div class="form-field"><label class="form-label" for="rm-type">Room Type</label><input id="rm-type" class="input" value="Double Queen"/></div></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="rm-status">Status</label><select id="rm-status" class="select">' + Object.keys(D().housekeepingStatuses).map(function (k) { return '<option value="' + k + '">' + esc(D().housekeepingStatuses[k].label) + '</option>'; }).join('') + '</select></div><div class="form-field"><label class="form-label" for="rm-stay">Stay Type</label><select id="rm-stay" class="select"><option value="Vacant">Vacant</option><option value="Checkout">Checkout</option><option value="Stayover">Stayover</option><option value="Early Arrival">Early Arrival</option></select></div></div>' +
      '<div class="form-field"><label class="form-label" for="rm-assign">Assignee</label><select id="rm-assign" class="select">' + staff.map(function (h) { return '<option value="' + esc(h) + '">' + esc(h) + '</option>'; }).join('') + '</select></div>' +
      '<div class="form-field"><label class="form-label" for="rm-note">Note</label><input id="rm-note" class="input" placeholder="Optional note"/></div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Add Room</button></div></div></form></div></div>';
  }

  function renderEditRoomModal(r) {
    if (!r) return '';
    var staff = S().getHousekeepersForProperty(r.propertyId);
    if (r.assignee && staff.indexOf(r.assignee) === -1) staff.push(r.assignee);
    var canLead = S().isHousekeepingLeadOrAdmin();
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>Edit Room ' + esc(r.number) + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="edit-room-form" data-id="' + esc(r.id) + '"><div class="modal-body">' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="erm-num">Room # *</label><input id="erm-num" class="input" required value="' + esc(r.number) + '"/></div><div class="form-field"><label class="form-label" for="erm-type">Room Type</label><input id="erm-type" class="input" value="' + esc(r.type) + '"/></div></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="erm-stay">Stay Type</label><select id="erm-stay" class="select">' + ['Vacant', 'Checkout', 'Stayover', 'Early Arrival', 'OOO'].map(function (st) { return '<option value="' + st + '"' + (r.stayType === st ? ' selected' : '') + '>' + st + '</option>'; }).join('') + '</select></div><div class="form-field"><label class="form-label" for="erm-assign">Housekeeper</label>' + (canLead ? '<select id="erm-assign" class="select">' + staff.map(function (h) { return '<option value="' + esc(h) + '"' + (r.assignee === h ? ' selected' : '') + '>' + esc(h) + '</option>'; }).join('') + '</select>' : '<input type="hidden" id="erm-assign" value="' + esc(r.assignee) + '"/><div class="property-locked-pill">' + esc(r.assignee) + '</div>') + '</div></div>' +
      '<div class="form-field"><label class="form-label" for="erm-note">Housekeeping Note</label><textarea id="erm-note" class="textarea" style="min-height:80px;" placeholder="e.g., Extra crib, pet hair deep clean...">' + esc(r.note || '') + '</textarea></div>' +
      '<label class="checkbox-row"><input id="erm-rush" type="checkbox"' + (r.rush ? ' checked' : '') + '/><span>Flag as Rush / Early Arrival</span></label>' +
      '</div><div class="modal-footer">' + (canLead ? '<button type="button" class="btn btn-danger btn-sm" data-action="delete-room" data-id="' + esc(r.id) + '">Delete Room</button>' : '<span></span>') + '<div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save Room</button></div></div></form></div></div>';
  }

  function renderSupplyRequestModal() {
    var st = S().get(), effPid = S().getEffectivePropertyId(), targetPid = effPid === 'all' ? st.properties[0].id : effPid;
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>' + esc(hkT('supplies')) + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="supply-form"><div class="modal-body">' +
      (S().canSeeAllProperties() ? '<div class="form-field"><label class="form-label" for="sup-prop">Property</label><select id="sup-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === targetPid ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="sup-prop" value="' + esc(targetPid) + '"/>') +
      '<div class="form-field"><label class="form-label" for="sup-area">Cart / Floor / Closet</label><input id="sup-area" class="input" value="Housekeeping Closet" placeholder="e.g., 2nd Floor Closet"/></div>' +
      '<div class="form-field"><span class="form-label">Select Needed Items</span><div class="supply-grid">' + D().supplyItems.map(function (it, i) { return '<label class="checkbox-row supply-chip"><input type="checkbox" name="sup-item" value="' + esc(it) + '"/><span>' + esc(it) + '</span></label>'; }).join('') + '</div></div>' +
      '<div class="form-field"><label class="form-label" for="sup-note">Extra Details / Quantities</label><input id="sup-note" class="input" placeholder="e.g., Running low on king fitted sheets"/></div>' +
      '<label class="checkbox-row"><input id="sup-urgent" type="checkbox"/><span>Mark Urgent (High Priority)</span></label>' +
      '</div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Send Request</button></div></div></form></div></div>';
  }

  function renderDnrModal() {
    var st = S().get(), effPid = S().getEffectivePropertyId(), targetPid = effPid === 'all' ? st.properties[0].id : effPid;
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>Add Guest to Shared DNR List</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="dnr-form"><div class="modal-body">' +
      '<div class="form-field"><label class="form-label" for="dnr-name">Guest Full Name *</label><input id="dnr-name" class="input" required placeholder="e.g., John Doe"/></div>' +
      (S().canSeeAllProperties() ? '<div class="form-field"><label class="form-label" for="dnr-prop">Origin Property</label><select id="dnr-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === targetPid ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="dnr-prop" value="' + esc(targetPid) + '"/>') +
      '<div class="form-field"><label class="form-label" for="dnr-reason">Reason *</label><textarea id="dnr-reason" class="textarea" required style="min-height:90px;" placeholder="Incident summary, dates, damage, police case #..."></textarea></div>' +
      '<p style="font-size:12px;color:var(--muted);">This entry will be visible to front desk teams at <strong>all 3 hotels</strong>.</p>' +
      '</div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-danger">Add to DNR</button></div></div></form></div></div>';
  }

  function renderCoachingFormModal(opts) {
    var st = S().get(), isEdit = !!(opts && opts.editItem), d = isEdit ? opts.editItem : ((opts && opts.initialData) || {});
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal"><div class="modal-header"><h3>' + (isEdit ? 'Edit Coaching Record' : 'New Staff Coaching Note') + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="coaching-form" data-edit-id="' + esc(isEdit ? d.id : '') + '"><div class="modal-body">' +
      (!isEdit ? '<div class="form-field"><span class="form-label">Templates</span><div class="template-row">' + st.coachingTemplates.map(function (t) { return '<button type="button" class="template-btn" data-action="apply-coaching-tpl" data-id="' + esc(t.id) + '">' + esc(t.label) + '</button>'; }).join('') + '</div></div>' : '') +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="cf-target">Staff Member</label><select id="cf-target" class="select">' + st.users.map(function (u) { return '<option value="' + esc(u.id) + '"' + (d.targetUserId === u.id ? ' selected' : '') + '>' + esc(u.name) + ' (' + esc(u.role) + ')</option>'; }).join('') + '</select></div><div class="form-field"><label class="form-label" for="cf-prop">Property</label><select id="cf-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (d.propertyId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="cf-level">Type</label><select id="cf-level" class="select"><option value="note"' + ((d.level || 'note') === 'note' ? ' selected' : '') + '>Reminder</option><option value="missed"' + (d.level === 'missed' ? ' selected' : '') + '>Missed Catch-Up</option><option value="repeated"' + (d.level === 'repeated' ? ' selected' : '') + '>Repeated Issue</option></select></div><div class="form-field"><label class="form-label" for="cf-status">Status</label><select id="cf-status" class="select"><option value="active"' + ((d.status || 'active') === 'active' ? ' selected' : '') + '>Active</option><option value="monitoring"' + (d.status === 'monitoring' ? ' selected' : '') + '>Monitoring</option><option value="resolved"' + (d.status === 'resolved' ? ' selected' : '') + '>Resolved</option></select></div></div>' +
      '<div class="form-field"><label class="form-label" for="cf-title">Headline *</label><input id="cf-title" class="input" required value="' + esc(d.title || '') + '"/></div>' +
      '<div class="form-field"><label class="form-label" for="cf-body">Details *</label><textarea id="cf-body" class="textarea" required>' + esc(d.body || '') + '</textarea></div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save Record</button></div></div></form></div></div>';
  }

  function renderCoachingTemplatesModal() {
    var rows = S().get().coachingTemplates.map(function (t) { return '<div class="user-row"><div><strong>' + esc(t.label) + '</strong><div style="font-size:12px;color:var(--muted);">' + esc(t.defaultTitle) + '</div></div><button type="button" class="btn btn-sm btn-danger" data-action="delete-coaching-tpl" data-id="' + esc(t.id) + '">Delete</button></div>'; }).join('');
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal"><div class="modal-header"><h3>Coaching Templates</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body">' + rows + '<form id="coaching-tpl-form" class="reply-box" style="margin-top:12px;"><div class="form-grid"><input id="ctpl-label" class="input" required placeholder="Template name"/><select id="ctpl-level" class="select"><option value="note">Reminder</option><option value="missed">Missed Catch-Up</option><option value="repeated">Repeated Issue</option></select></div><input id="ctpl-title" class="input" placeholder="Default headline" style="margin-bottom:8px;"/><textarea id="ctpl-body" class="textarea" style="min-height:80px;margin-bottom:8px;" placeholder="Template body..."></textarea><button type="submit" class="btn btn-sm btn-primary">Add Template</button></form></div></div></div>';
  }

  function renderBriefingModal(items, idx) {
    items = items || [];
    var it = items[idx];
    if (!it) return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-body" style="text-align:center;padding:34px 20px;"><h3>All Caught Up</h3><p style="color:var(--muted);margin:8px 0 18px;">Every item in your personalized Catch-Up feed has been reviewed.</p><button type="button" class="btn btn-primary" data-action="close-modal">Return to Workspace</button></div></div></div>';
    var counter = 'Catch-Up Review • ' + (idx + 1) + ' of ' + items.length;
    var nextLbl = (idx + 1 < items.length ? 'Next' : 'Finish');

    if (it.type === 'wo') {
      var w = S().getWorkOrderById(it.id);
      if (!w) return renderBriefingModal(items, idx + 1);
      var wp = S().getPropertyById(w.propertyId);
      var prioCls = w.priority === 'High' ? 'badge-sev-critical' : (w.priority === 'Normal' ? 'badge-sev-followup' : 'badge-sev-fyi');
      return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal"><div class="modal-header"><div><span class="topbar-kicker">' + counter + ' • Maintenance Ticket</span><h3>' + esc(w.title) + '</h3></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body"><div class="badge-row" style="margin-bottom:12px;"><span class="badge badge-room">' + esc(w.id.toUpperCase()) + '</span>' + (wp ? '<span class="badge badge-prop" style="background:' + esc(wp.color) + '">' + esc(wp.name) + '</span>' : '') + '<span class="badge ' + prioCls + '">' + esc(w.priority) + '</span><span class="badge badge-cat">Room/Area: ' + esc(w.room) + '</span></div><div class="detail-body-text">' + esc(w.notes || 'No extra notes provided.') + '\n\nVendor / Assignee: ' + esc(w.vendor) + '\nReported by: ' + esc(w.reportedBy) + '</div></div><div class="modal-footer"><button type="button" class="btn btn-sm" data-action="briefing-open-wo" data-id="' + esc(w.id) + '">Open Ticket</button><button type="button" class="btn btn-primary" data-action="briefing-next" data-type="wo" data-id="' + esc(w.id) + '">Mark Seen &amp; ' + nextLbl + '</button></div></div></div>';
    }
    if (it.type === 'rush' || it.type === 'clean_room') {
      var list = it.type === 'rush' ? S().getScopedRushAlerts() : S().getScopedCleanRoomAlerts();
      var al = list.filter(function (x) { return x.id === it.id; })[0];
      if (!al) return renderBriefingModal(items, idx + 1);
      var ap = S().getPropertyById(al.propertyId);
      var isRush = it.type === 'rush';
      return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><div><span class="topbar-kicker">' + counter + ' • Housekeeping</span><h3>' + (isRush ? 'Rush Room Ready: ' : 'Room Clean: ') + 'Room ' + esc(al.room) + '</h3></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body"><div class="badge-row" style="margin-bottom:12px;">' + (ap ? '<span class="badge badge-prop" style="background:' + esc(ap.color) + '">' + esc(ap.name) + '</span>' : '') + '<span class="badge badge-status-resolved">' + (isRush ? 'Rush Ready' : 'Clean') + '</span></div><div class="detail-body-text">Room <strong>' + esc(al.room) + '</strong> was marked Clean by ' + esc(al.markedBy) + ' at ' + esc(fmtTime(al.createdAt)) + '.</div></div><div class="modal-footer"><span></span><button type="button" class="btn btn-primary" data-action="briefing-next" data-type="' + esc(it.type) + '" data-id="' + esc(al.id) + '">Acknowledge &amp; ' + nextLbl + '</button></div></div></div>';
    }
    var l = S().getLogById(it.id);
    if (!l) return renderBriefingModal(items, idx + 1);
    var p = S().getPropertyById(l.propertyId);
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal"><div class="modal-header"><div><span class="topbar-kicker">' + counter + ' • Shift Note</span><h3>' + esc(l.title) + '</h3></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body"><div class="badge-row" style="margin-bottom:12px;">' + (p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + sevBadge(l.severity) + (l.room ? '<span class="badge badge-room">Room ' + esc(l.room) + '</span>' : '') + '</div><div class="detail-body-text">' + esc(l.body) + '</div></div><div class="modal-footer"><button type="button" class="btn btn-sm" data-action="briefing-open-full" data-id="' + esc(l.id) + '">Open Full Thread</button><button type="button" class="btn btn-primary" data-action="briefing-next" data-type="log" data-id="' + esc(l.id) + '">Acknowledge &amp; ' + nextLbl + '</button></div></div></div>';
  }

  function renderPatchNotesModal(selectedVer) {
    var notes = D().patchNotes || [];
    var sel = notes.filter(function (n) { return n.version === selectedVer; })[0] || notes[0];
    if (!sel) return '';
    var listHtml = notes.map(function (n) {
      return '<button type="button" class="patch-item' + (n.version === sel.version ? ' active' : '') + '" data-action="select-patch" data-ver="' + esc(n.version) + '">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px;"><strong class="patch-ver">v' + esc(n.version) + '</strong><span class="badge ' + (n.badge === 'Latest' ? 'badge-unread' : 'badge-cat') + '" style="font-size:9.5px;padding:1px 6px;">' + esc(n.badge) + '</span></div>' +
        '<span class="patch-item-title">' + esc(n.title) + '</span>' +
      '</button>';
    }).join('');
    var bullets = (sel.changes || []).map(function (ch) { return '<li>' + esc(ch) + '</li>'; }).join('');
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-lg" role="dialog" aria-modal="true"><div class="modal-header"><div><span class="topbar-kicker">ShiftFeed Changelog</span><h3>Patch Notes &amp; Version History</h3></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body"><div class="patch-layout"><div class="patch-list">' + listHtml + '</div><div class="patch-detail"><div class="badge-row" style="margin-bottom:8px;"><span class="badge badge-prop" style="background:#002D62;">Version ' + esc(sel.version) + '</span><span class="badge ' + (sel.badge === 'Latest' ? 'badge-status-resolved' : 'badge-cat') + '">' + esc(sel.badge) + '</span></div><h3 style="font-size:19px;margin-bottom:6px;">' + esc(sel.title) + '</h3><p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px;line-height:1.55;">' + esc(sel.summary) + '</p><div class="detail-block-title">What Changed</div><ul class="patch-bullets">' + bullets + '</ul></div></div></div><div class="modal-footer"><span style="font-size:12px;color:var(--muted);">Full history from original v1.0 through v3.1</span><button type="button" class="btn btn-primary btn-sm" data-action="close-modal">Close</button></div></div></div>';
  }

  function renderSwitchUserModal(err) {
    var st = S().get();
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>Switch Account / PIN</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body"><div class="pin-box"><div style="font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;">Enter 4-Digit PIN</div><form id="pin-form"><input id="pin-input" class="pin-input" type="password" inputmode="numeric" maxlength="4" placeholder="••••" autocomplete="off"/><div class="pin-error">' + esc(err || '') + '</div><div class="pin-keypad">' + ['1','2','3','4','5','6','7','8','9','C','0','OK'].map(function (k) { return '<button type="button" class="pin-key" data-action="' + (k === 'OK' ? 'pin-submit' : (k === 'C' ? 'pin-clear' : 'pin-digit')) + '" data-digit="' + k + '">' + k + '</button>'; }).join('') + '</div></form></div><div class="user-pick-list">' + st.users.map(function (u) { var h = u.propertyId === 'all' ? 'All Hotels' : ((S().getPropertyById(u.propertyId) || {}).name || ''); return '<button type="button" class="user-pick-card' + (u.id === st.activeUserId ? ' current' : '') + '" data-action="switch-user-direct" data-id="' + esc(u.id) + '"><span class="user-row-info"><span class="user-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><span><strong style="display:block;color:var(--navy);font-size:13px;">' + esc(u.name) + '</strong><span style="font-size:11.5px;color:var(--muted);">' + esc(u.role) + ' • ' + esc(h) + '</span></span></span><span class="pin-tag">' + esc(u.pin) + '</span></button>'; }).join('') + '</div></div></div></div>';
  }

  function renderPropertyFormModal(p) {
    var cols = ['#1D4ED8', '#002D62', '#6D28D9', '#047857', '#B45309', '#B91C1C'];
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>' + (p ? 'Edit Property' : 'Add Property') + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="property-form" data-edit-id="' + esc(p ? p.id : '') + '"><div class="modal-body"><div class="form-field"><label class="form-label">Name *</label><input id="ap-name" class="input" required value="' + esc(p ? p.name : '') + '"/></div><div class="form-field"><label class="form-label">Subtitle</label><input id="ap-sub" class="input" value="' + esc(p ? p.subtitle : '') + '"/></div><div class="form-field"><label class="form-label">Color</label><select id="ap-color" class="select">' + cols.map(function (c) { return '<option value="' + c + '"' + ((p && p.color === c) ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div></div></form></div></div>';
  }

  function renderUserFormModal(u, err) {
    var st = S().get(), roles = ['Front Desk (Day)', 'Front Desk (Evening)', 'Night Audit', 'Housekeeping', 'Housekeeping Lead', 'Maintenance', 'Admin', 'Owner'];
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>' + (u ? 'Edit Staff Account' : 'Add Staff Account') + '</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="user-form" data-edit-id="' + esc(u ? u.id : '') + '"><div class="modal-body"><div class="form-field"><label class="form-label">Name *</label><input id="au-name" class="input" required value="' + esc(u ? u.name : '') + '"/></div><div class="form-grid"><div class="form-field"><label class="form-label">Role</label><select id="au-role" class="select">' + roles.map(function (r) { return '<option value="' + esc(r) + '"' + ((u && u.role === r) ? ' selected' : '') + '>' + esc(r) + '</option>'; }).join('') + '</select></div><div class="form-field"><label class="form-label">Unique 4-Digit PIN *</label><input id="au-pin" class="input" maxlength="4" required value="' + esc(u ? u.pin : '') + '"/></div></div><div class="form-field"><label class="form-label">Assigned Hotel</label><select id="au-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + ((u && u.propertyId === p.id) ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div><div class="pin-error" id="user-form-error">' + esc(err || '') + '</div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div></div></form></div></div>';
  }

  function renderLightbox(src, cap) {
    return '<div class="lightbox-overlay" data-action="close-lightbox"><img class="lightbox-img" src="' + esc(src) + '" alt="' + esc(cap) + '"/><div class="lightbox-cap">' + esc(cap) + '</div><button type="button" class="btn btn-sm" data-action="close-lightbox">Close</button></div>';
  }

  function renderPrintReport(logId) {
    var l = S().getLogById(logId); if (!l) return '';
    var p = S().getPropertyById(l.propertyId), a = S().getUserById(l.authorId);
    var sev = (D().severities[l.severity] || D().severities.fyi).label;
    var cmts = (l.comments || []).map(function (c) { var cu = S().getUserById(c.authorId); return '<div style="border-left:3px solid #94A3B8;padding:6px 12px;margin-bottom:8px;"><strong>' + esc(cu ? cu.name : 'Staff') + '</strong> • ' + esc(new Date(c.createdAt).toLocaleString()) + '<div style="white-space:pre-line;margin-top:3px;">' + esc(c.text) + '</div></div>'; }).join('');
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + esc(l.title) + '</title><style>body{font-family:Inter,sans-serif;color:#0F172A;max-width:780px;margin:28px auto;padding:0 24px;line-height:1.5;}h1{font-size:21px;margin:0 0 6px;}h2{font-size:12px;text-transform:uppercase;color:#475569;margin:20px 0 8px;border-bottom:1px solid #CBD5E1;padding-bottom:4px;}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#F4F6FA;padding:12px;border-radius:6px;font-size:12.5px;}.box{border:1px solid #CBD5E1;border-radius:6px;padding:14px;white-space:pre-line;}@media print{.no-print{display:none;}}</style></head><body><div style="display:flex;justify-content:space-between;border-bottom:2px solid #002D62;padding-bottom:12px;margin-bottom:16px;"><div><div style="font-size:11px;font-weight:700;color:#1D4ED8;letter-spacing:.08em;text-transform:uppercase;">ShiftFeed Incident Report</div><h1>' + esc(l.title) + '</h1><div>' + esc(p ? p.name : '') + ' • ' + esc(l.id) + '</div></div><button class="no-print" onclick="window.print()">Print / PDF</button></div><div class="grid"><div><strong>Severity:</strong><br>' + esc(sev) + '</div><div><strong>Room:</strong><br>' + esc(l.room || 'N/A') + '</div><div><strong>Author:</strong><br>' + esc(a ? a.name : 'Staff') + '</div></div><h2>Notes</h2><div class="box">' + esc(l.body) + '</div><h2>Follow-Up Timeline</h2>' + (cmts || '<p>None</p>') + '</body></html>';
  }

  function renderPrintSchedule(propId) {
    var p = S().getPropertyById(propId) || S().get().properties[0], grid = S().getScheduleForProperty(p.id).grid;
    var rows = D().shiftSlots.map(function (s) { return '<tr><td><strong>' + esc(s.label) + '</strong><br><span style="font-size:11px;color:#64748B;">' + esc(s.hours) + '</span></td>' + D().days.map(function (d, i) { var uid = grid[s.key][i]; var u = uid ? S().getUserById(uid) : null; return '<td>' + (u ? esc(u.name) : '<em>Open</em>') + '</td>'; }).join('') + '</tr>'; }).join('');
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Schedule — ' + esc(p.name) + '</title><style>body{font-family:Inter,sans-serif;margin:28px;color:#0F172A;}table{width:100%;border-collapse:collapse;margin-top:16px;}th,td{border:1px solid #CBD5E1;padding:10px;text-align:left;font-size:13px;}th{background:#002D62;color:#FFF;}@media print{.no-print{display:none;}}</style></head><body><div style="display:flex;justify-content:space-between;"><h1>ShiftFeed Weekly Roster — ' + esc(p.name) + '</h1><button class="no-print" onclick="window.print()">Print</button></div><table><thead><tr><th>Shift</th>' + D().days.map(function (d) { return '<th>' + d + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></body></html>';
  }

  function renderPrintHousekeeping(overridePid) {
    var effPid = S().getEffectivePropertyId(overridePid);
    var prop = effPid === 'all' ? null : S().getPropertyById(effPid);
    var title = prop ? prop.name : 'All Properties';
    var rooms = S().getScopedRooms(overridePid);
    var byPerson = {};
    rooms.forEach(function (r) {
      var who = r.assignee || 'Unassigned';
      if (!byPerson[who]) byPerson[who] = [];
      byPerson[who].push(r);
    });
    var sections = Object.keys(byPerson).sort().map(function (who) {
      var rows = byPerson[who].map(function (r) {
        return '<tr><td><strong>' + esc(r.number) + '</strong>' + (r.rush ? ' <span style="color:#B91C1C;font-weight:700;">[RUSH]</span>' : '') + '</td><td>' + esc(r.type) + '</td><td>' + esc(r.stayType) + '</td><td>' + esc((D().housekeepingStatuses[r.status] || {}).label || r.status) + '</td><td>' + esc(r.note || '') + '</td><td style="white-space:nowrap;">&#9744; Linens &nbsp; &#9744; Bath &nbsp; &#9744; Trash &nbsp; &#9744; Done</td></tr>';
      }).join('');
      return '<h2 style="margin:22px 0 6px;font-size:15px;color:#002D62;border-bottom:2px solid #002D62;padding-bottom:4px;">' + esc(who) + ' (' + byPerson[who].length + ' rooms)</h2><table><thead><tr><th>Room</th><th>Type</th><th>Stay</th><th>Status</th><th>Notes</th><th>Checklist</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }).join('');
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Housekeeping Sheet — ' + esc(title) + '</title><style>body{font-family:Inter,sans-serif;margin:24px;color:#0F172A;}table{width:100%;border-collapse:collapse;font-size:12px;}th,td{border:1px solid #CBD5E1;padding:7px 8px;text-align:left;}th{background:#F1F5F9;color:#002D62;}@media print{.no-print{display:none;}h2{page-break-after:avoid;}}</style></head><body><div style="display:flex;justify-content:space-between;align-items:center;"><div><h1 style="margin:0;font-size:20px;">Daily Housekeeping Sheet — ' + esc(title) + '</h1><div style="font-size:12px;color:#64748B;">Printed ' + esc(new Date().toLocaleString()) + '</div></div><button class="no-print" onclick="window.print()">Print Sheet</button></div>' + sections + '</body></html>';
  }

  window.ShiftFeedViews = {
    esc: esc, renderApp: renderApp, renderFeedInner: renderFeedInner, renderFeedSummary: renderFeedSummary,
    renderBookEntriesHtml: renderBookEntriesHtml,
    renderLogDrawer: renderLogDrawer, renderWorkOrderDrawer: renderWorkOrderDrawer, renderCoachingDrawer: renderCoachingDrawer, renderContactsDrawer: renderContactsDrawer,
    renderLogFormModal: renderLogFormModal, renderShiftAssignModal: renderShiftAssignModal, renderWorkOrderModal: renderWorkOrderModal,
    renderAddRoomModal: renderAddRoomModal, renderEditRoomModal: renderEditRoomModal, renderSupplyRequestModal: renderSupplyRequestModal, renderDnrModal: renderDnrModal,
    renderCoachingFormModal: renderCoachingFormModal, renderCoachingTemplatesModal: renderCoachingTemplatesModal,
    renderBriefingModal: renderBriefingModal, renderPatchNotesModal: renderPatchNotesModal, renderSwitchUserModal: renderSwitchUserModal, renderPropertyFormModal: renderPropertyFormModal,
    renderUserFormModal: renderUserFormModal, renderLightbox: renderLightbox,
    renderPrintReport: renderPrintReport, renderPrintSchedule: renderPrintSchedule, renderPrintHousekeeping: renderPrintHousekeeping
  };
})();
