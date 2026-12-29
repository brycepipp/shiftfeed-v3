/* ShiftFeed 3.0 — Sharp Executive Views (SVG Icons, Zero Emoji Clutter, Full Ops Suite) */
(function () {
  var S = function () { return window.ShiftFeedState; };
  var D = function () { return window.ShiftFeedData; };

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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
      print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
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
    var st = S().get();
    var me = S().getActiveUser();
    var unread = S().getUnreadCount();
    var openWo = S().getOpenWorkOrderCount();
    var openShifts = S().getOpenShiftCount();
    var hkDirty = S().getHousekeepingStats().dirty;
    var activeCoaching = st.coachingLogs.filter(function (c) { return c.status !== 'resolved'; }).length;
    var homeLabel = me.propertyId === 'all' ? 'All Properties' : ((S().getPropertyById(me.propertyId) || {}).name || '');

    var suiteModule = st.activeModule === 'manager' ? 'communications' : st.activeModule;
    var suiteOptions =
      '<option value="communications"' + (suiteModule === 'communications' ? ' selected' : '') + '>DeskFeed Communications</option>' +
      '<option value="housekeeping"' + (suiteModule === 'housekeeping' ? ' selected' : '') + '>Housekeeping</option>' +
      '<option value="scheduling"' + (suiteModule === 'scheduling' ? ' selected' : '') + '>Shift Scheduling</option>' +
      '<option value="maintenance"' + (suiteModule === 'maintenance' ? ' selected' : '') + '>Maintenance</option>';

    function navBtn(mod, label, ic, badgeHtml, extraCls) {
      return '<button type="button" class="nav-item' + (st.activeModule === mod ? ' active' : '') + (extraCls || '') + '" data-action="switch-module" data-module="' + mod + '">' + icon(ic, 16) + '<span>' + label + '</span>' + (badgeHtml || '') + '</button>';
    }

    var commSub = '';
    if (st.activeModule === 'communications') {
      commSub =
        '<div><div class="nav-group-label">Communications</div><div class="nav-list">' +
          '<button type="button" class="nav-item' + (st.commTab === 'book' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="book">' + icon('book', 16) + '<span>The Book</span>' + (unread > 0 ? '<span class="nav-badge">' + unread + '</span>' : '') + '</button>' +
          '<button type="button" class="nav-item' + (st.commTab === 'feed' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="feed">' + icon('feed', 16) + '<span>Shift Feed</span></button>' +
          '<button type="button" class="nav-item' + (st.commTab === 'upcoming' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="upcoming">' + icon('calendar', 16) + '<span>Reminders</span></button>' +
          '<button type="button" class="nav-item' + (st.commTab === 'rooms' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="rooms">' + icon('door', 16) + '<span>Room History</span></button>' +
        '</div></div>';
    }

    return (
      '<div class="sidebar-scrim' + (sidebarOpen ? ' open' : '') + '" data-action="close-sidebar"></div>' +
      '<aside class="sidebar' + (sidebarOpen ? ' open' : '') + '" aria-label="Primary navigation">' +
        '<div class="sidebar-brand-block">' +
          '<button type="button" class="brand-lockup" data-action="go-home">' +
            '<span class="brand-icon">' + icon('logo', 24) + '</span>' +
            '<span class="brand-wordmark">Shift<span>Feed</span></span>' +
            '<span class="brand-ver">3.0</span>' +
          '</button>' +
          '<div class="suite-switcher">' +
            '<label class="suite-label" for="suite-module-select">Workspace Module</label>' +
            '<select id="suite-module-select" class="suite-select" aria-label="Switch workspace module">' + suiteOptions + '</select>' +
          '</div>' +
        '</div>' +
        '<nav class="sidebar-nav">' +
          commSub +
          '<div><div class="nav-group-label">Operations Suite</div><div class="nav-list">' +
            navBtn('communications', 'Communications', 'book', (st.activeModule !== 'communications' && unread > 0) ? '<span class="nav-badge">' + unread + '</span>' : '') +
            navBtn('housekeeping', 'Housekeeping', 'hk', hkDirty > 0 ? '<span class="nav-badge subtle">' + hkDirty + ' dirty</span>' : '') +
            navBtn('scheduling', 'Shift Scheduling', 'clock', openShifts > 0 ? '<span class="nav-badge warn">' + openShifts + ' open</span>' : '') +
            navBtn('maintenance', 'Maintenance', 'wrench', openWo > 0 ? '<span class="nav-badge subtle">' + openWo + '</span>' : '') +
          '</div></div>' +
          (S().isAdminOrOwner()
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
    var st = S().get();
    var effPid = S().getEffectivePropertyId();
    var activeProp = effPid === 'all' ? null : S().getPropertyById(effPid);
    var modMeta = {
      communications: { kicker: 'DeskFeed Communications', title: st.commTab === 'book' ? 'The Book' : (st.commTab === 'feed' ? 'Shift Feed' : (st.commTab === 'upcoming' ? 'Reminders' : 'Room History')), cta: 'New Note', ctaAction: 'open-new-log' },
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
          '<div class="topbar-title-wrap"><span class="topbar-kicker">' + esc(modMeta.kicker) + '</span><span class="topbar-title">' + esc(modMeta.title) + '</span></div>' +
        '</div>' +
        '<div class="topbar-right">' +
          propCtl +
          '<button type="button" class="btn btn-sm" data-action="open-contacts">' + icon('phone', 14) + '<span>Contacts</span></button>' +
          '<button type="button" class="btn btn-icon" data-action="toggle-theme" aria-label="Toggle dark mode">' + icon(st.theme === 'dark' ? 'sun' : 'moon', 16) + '</button>' +
          '<button type="button" class="btn btn-primary" data-action="' + modMeta.ctaAction + '">' + (modMeta.ctaAction === 'print-schedule' ? icon('print', 14) : icon('plus', 14)) + '<span>' + esc(modMeta.cta) + '</span></button>' +
        '</div>' +
      '</header>'
    );
  }

  /* ===== Right-Side Live Operations Rail (Eliminates Empty Whitespace!) ===== */
  function renderOpsRail() {
    var st = S().get();
    var effPid = S().getEffectivePropertyId();
    var hk = S().getHousekeepingStats();
    var openWo = S().getOpenWorkOrderCount();
    var openShifts = S().getOpenShiftCount();
    var prop = effPid === 'all' ? st.properties[0] : (S().getPropertyById(effPid) || st.properties[0]);
    var contacts = (prop.contacts || []).slice(0, 3);
    var highNotes = S().getScopedLogs(false).filter(function (l) { return (l.severity === 'critical' || l.severity === 'per_tanna') && l.status !== 'resolved'; }).slice(0, 3);

    return (
      '<aside class="ops-rail" aria-label="Live operations summary">' +
        '<div class="rail-card">' +
          '<div class="rail-head"><span class="rail-title">' + icon('hk', 13) + ' Room Readiness</span><button type="button" class="rail-link" data-action="switch-module" data-module="housekeeping">Open Board</button></div>' +
          '<div class="rail-metric-row">' +
            '<div class="rail-mini-stat"><div class="rail-mini-val tabular">' + hk.clean + '/' + hk.total + '</div><div class="rail-mini-lbl">Clean Rooms</div></div>' +
            '<div class="rail-mini-stat"><div class="rail-mini-val tabular" style="color:var(--critical);">' + hk.dirty + '</div><div class="rail-mini-lbl">Dirty / Turn</div></div>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill green" style="width:' + hk.pctClean + '%"></div></div>' +
          '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;" class="tabular">' + hk.pctClean + '% ready • ' + hk.ooo + ' OOO • ' + hk.rush + ' rush</div>' +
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
  function renderCatchUpBanner() {
    var unread = S().getUnreadCount(); if (!unread) return '';
    return '<div class="catchup-banner"><div><h3>' + unread + ' ' + (unread === 1 ? 'note' : 'notes') + ' pending review</h3><p>Includes last 24 hours, Critical (7 days), and all Owner Directives. Opening a note marks it read automatically.</p></div><button type="button" class="btn btn-primary" data-action="open-briefing">Start Catch-Up (' + unread + ')</button></div>';
  }
  function renderMentionBanner() {
    var m = S().getMentions(); if (!m.length) return '';
    return '<div class="mention-banner"><span>You were mentioned in ' + m.length + ' unread ' + (m.length === 1 ? 'note' : 'notes') + ': "' + esc(m[0].title) + '"</span><button type="button" class="btn btn-sm" data-action="open-log" data-id="' + esc(m[0].id) + '">Open Note</button></div>';
  }

  function renderBookView() {
    var st = S().get(), book = S().getBookData(), effPid = S().getEffectivePropertyId();
    var prop = effPid === 'all' ? null : S().getPropertyById(effPid);
    var hotelTitle = prop ? prop.name : 'All Properties';
    var selKey = st.selectedBookKey;
    var dayKeys = book.days.map(function (d) { return d.key; });
    if (selKey !== 'important' && dayKeys.indexOf(selKey) === -1) selKey = book.days.length ? book.days[0].key : 'important';

    var impBtn = '<button type="button" class="book-tab tab-important' + (selKey === 'important' ? ' active' : '') + '" data-action="select-book-day" data-key="important"><span>Critical &amp; Owner Directives</span><span class="book-tab-meta">' + (book.importantUnread > 0 ? '<span class="unread-dot"></span>' : '') + '<span class="book-tab-count tabular">' + book.importantLogs.length + '</span></span></button>';
    var dayBtns = book.days.map(function (d) {
      return '<button type="button" class="book-tab' + (selKey === d.key ? ' active' : '') + '" data-action="select-book-day" data-key="' + esc(d.key) + '"><span>' + esc(d.shortLabel) + '</span><span class="book-tab-meta">' + (d.unreadCount > 0 ? '<span class="unread-dot"></span>' : '') + '<span class="book-tab-count tabular">' + d.logs.length + '</span></span></button>';
    }).join('');

    var pageKicker, pageTitle, pageSub, pageLogs, prevKey = null, nextKey = null;
    if (selKey === 'important') {
      pageKicker = hotelTitle + ' • Standing Index'; pageTitle = 'Critical & Owner Directives';
      pageSub = 'High-priority incidents and standing instructions. Select an entry to review.';
      pageLogs = book.importantLogs; if (book.days.length) nextKey = book.days[0].key;
    } else {
      var idx = dayKeys.indexOf(selKey), dayObj = book.days[idx];
      pageKicker = hotelTitle + ' • Daily Log Page'; pageTitle = dayObj ? dayObj.fullLabel : 'Daily Log';
      pageSub = dayObj ? (dayObj.logs.length + (dayObj.logs.length === 1 ? ' entry recorded' : ' entries recorded')) : '';
      pageLogs = dayObj ? dayObj.logs : [];
      prevKey = idx > 0 ? book.days[idx - 1].key : 'important';
      if (idx >= 0 && idx < book.days.length - 1) nextKey = book.days[idx + 1].key;
    }

    var entriesHtml = pageLogs.length
      ? pageLogs.map(function (l) {
          var a = S().getUserById(l.authorId), p = S().getPropertyById(l.propertyId);
          var isUnread = S().isUnreadForCatchUp(l, st.activeUserId);
          var replies = (l.comments || []).filter(function (c) { return !c.system; }).length;
          return '<button type="button" class="book-entry sev-' + esc(l.severity) + (isUnread ? ' is-unread' : '') + '" data-action="open-log" data-id="' + esc(l.id) + '">' +
            '<div class="book-entry-top"><div class="badge-row">' + (effPid === 'all' && p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + (l.pinned ? '<span class="badge badge-pin">Pinned</span>' : '') + (isUnread ? '<span class="badge badge-unread">Unread</span>' : '') + sevBadge(l.severity) + (l.room ? '<span class="badge badge-room">Room ' + esc(l.room) + '</span>' : '') + (l.status === 'resolved' ? '<span class="badge badge-status-resolved">Resolved</span>' : '') + '</div><span class="log-card-time tabular">' + esc(selKey === 'important' ? fmtDT(l.createdAt) : fmtTime(l.createdAt)) + '</span></div>' +
            '<div class="book-entry-title">' + esc(l.title) + '</div><div class="book-entry-body">' + esc(l.body) + '</div>' +
            '<div class="book-entry-foot"><span>' + esc(a ? a.name : 'Staff') + ' • ' + esc(l.shift) + (l.attachments && l.attachments.length ? ' • Attachment' : '') + (replies ? ' • ' + replies + (replies === 1 ? ' update' : ' updates') : '') + '</span><span class="action-link">Read entry</span></div>' +
          '</button>';
        }).join('')
      : '<div style="padding:48px 20px;text-align:center;color:var(--muted);">No entries recorded on this page.</div>';

    return renderCatchUpBanner() + renderMentionBanner() +
      '<div class="book-layout"><aside class="book-tabs-col">' + impBtn + '<div class="book-tab-heading">Daily Pages</div>' + dayBtns + '</aside>' +
      '<section class="book-page"><div class="book-page-header"><div><div class="book-page-kicker">' + esc(pageKicker) + '</div><h2 class="book-page-title">' + esc(pageTitle) + '</h2><p class="book-page-sub">' + esc(pageSub) + '</p></div><button type="button" class="btn btn-primary btn-sm" data-action="open-new-log">' + icon('plus', 13) + ' Add Entry</button></div><div>' + entriesHtml + '</div>' +
      '<div class="book-page-nav">' + (nextKey ? '<button type="button" class="btn btn-sm" data-action="select-book-day" data-key="' + esc(nextKey) + '">Older Page</button>' : '<span></span>') + '<span style="font-size:11.5px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Binder View</span>' + (prevKey ? '<button type="button" class="btn btn-sm" data-action="select-book-day" data-key="' + esc(prevKey) + '">Newer Page</button>' : '<span></span>') + '</div></section></div>';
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
    return (!hasAnyFilter(f) ? renderCatchUpBanner() + renderMentionBanner() : '') +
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

  function renderCommunicationsModule() {
    var st = S().get(), unread = S().getUnreadCount();
    var tabs = '<div class="subtab-bar">' +
      '<button type="button" class="subtab-btn' + (st.commTab === 'book' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="book">' + icon('book', 14) + ' The Book' + (unread ? '<span class="subtab-count">' + unread + '</span>' : '') + '</button>' +
      '<button type="button" class="subtab-btn' + (st.commTab === 'feed' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="feed">' + icon('feed', 14) + ' Shift Feed</button>' +
      '<button type="button" class="subtab-btn' + (st.commTab === 'upcoming' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="upcoming">' + icon('calendar', 14) + ' Reminders</button>' +
      '<button type="button" class="subtab-btn' + (st.commTab === 'rooms' ? ' active' : '') + '" data-action="switch-comm-tab" data-tab="rooms">' + icon('door', 14) + ' Room History</button>' +
    '</div>';
    var main = st.commTab === 'feed' ? renderFeedView()
      : (st.commTab === 'upcoming' ? '<div class="section-card"><div class="section-head"><div><h2>Scheduled Reminders</h2><p class="section-sub">Upcoming arrivals, VIP setups, and vendor appointments.</p></div><button type="button" class="btn btn-sm btn-primary" data-action="open-new-reminder">Schedule Reminder</button></div>' + (S().getUpcomingReminders().length ? '<div class="feed-list">' + S().getUpcomingReminders().map(renderLogCard).join('') + '</div>' : '<div class="empty-state"><div class="empty-title">No upcoming reminders</div></div>') + '</div>'
      : (st.commTab === 'rooms' ? renderRoomHistoryView() : renderBookView()));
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

  /* ===== MODULE 2: Housekeeping ===== */
  function renderHousekeepingModule() {
    var st = S().get(), stats = S().getHousekeepingStats(), rooms = S().getScopedRooms();
    var filtered = st.hkFilter === 'all' ? rooms : rooms.filter(function (r) { return r.status === st.hkFilter; });
    var effPid = S().getEffectivePropertyId();

    var cards = filtered.map(function (r) {
      var p = S().getPropertyById(r.propertyId);
      var statusLabel = (D().housekeepingStatuses[r.status] || {}).label || r.status;
      var statusOpts = Object.keys(D().housekeepingStatuses).map(function (k) { return '<option value="' + k + '"' + (r.status === k ? ' selected' : '') + '>' + esc(D().housekeepingStatuses[k].label) + '</option>'; }).join('');
      var hkOpts = D().housekeepers.map(function (h) { return '<option value="' + esc(h) + '"' + (r.assignee === h ? ' selected' : '') + '>' + esc(h) + '</option>'; }).join('');
      return '<div class="hk-room-card st-' + esc(r.status) + '">' +
        '<div class="hk-room-top"><div><div class="hk-room-num">' + esc(r.number) + (effPid === 'all' && p ? ' <span class="badge badge-prop" style="background:' + esc(p.color) + ';vertical-align:middle;">' + esc(p.short) + '</span>' : '') + '</div><div class="hk-room-type">' + esc(r.type) + ' • ' + esc(r.stayType) + '</div></div><span class="hk-status-pill ' + esc(r.status) + '">' + esc(statusLabel) + '</span></div>' +
        (r.rush ? '<div><span class="badge badge-rush">Rush / Early Arrival</span></div>' : '') +
        (r.note ? '<div class="hk-note">' + esc(r.note) + '</div>' : '') +
        '<div class="hk-controls"><select class="select hk-status-sel" data-id="' + esc(r.id) + '" aria-label="Room status">' + statusOpts + '</select><select class="select hk-assign-sel" data-id="' + esc(r.id) + '" aria-label="Assign housekeeper">' + hkOpts + '</select></div>' +
        '<div style="display:flex;justify-content:space-between;gap:6px;padding-top:4px;border-top:1px solid var(--border);"><button type="button" class="btn btn-sm btn-ghost" data-action="toggle-rush" data-id="' + esc(r.id) + '">' + (r.rush ? 'Clear Rush' : 'Flag Rush') + '</button><button type="button" class="btn btn-sm btn-ghost" data-action="room-to-wo" data-room="' + esc(r.number) + '" data-prop="' + esc(r.propertyId) + '">Log Maintenance</button></div>' +
      '</div>';
    }).join('');

    return '<div class="kpi-grid">' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'clean' ? ' active' : '') + '" data-action="hk-filter" data-val="clean"><div><div class="kpi-label">Clean & Ready</div><div class="kpi-value tabular">' + stats.clean + '</div><div class="kpi-sub">' + stats.pctClean + '% of board</div></div><span class="kpi-icon-box green">' + icon('check', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'dirty' ? ' active' : '') + '" data-action="hk-filter" data-val="dirty"><div><div class="kpi-label">Dirty / Turn</div><div class="kpi-value tabular">' + stats.dirty + '</div><div class="kpi-sub">Needs cleaning</div></div><span class="kpi-icon-box red">' + icon('hk', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'in_progress' ? ' active' : '') + '" data-action="hk-filter" data-val="in_progress"><div><div class="kpi-label">In Progress</div><div class="kpi-value tabular">' + (stats.in_progress + stats.inspecting) + '</div><div class="kpi-sub">' + stats.inspecting + ' inspecting</div></div><span class="kpi-icon-box blue">' + icon('clock', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.hkFilter === 'ooo' ? ' active' : '') + '" data-action="hk-filter" data-val="ooo"><div><div class="kpi-label">Out of Order</div><div class="kpi-value tabular">' + stats.ooo + '</div><div class="kpi-sub">Held from sale</div></div><span class="kpi-icon-box amber">' + icon('wrench', 16) + '</span></button>' +
    '</div>' +
    '<div class="section-card"><div class="section-head"><div><h2>Live Room Status Board</h2><p class="section-sub">Update housekeeping progress, assign attendants, flag rush check-ins, or send rooms straight to maintenance.</p></div><div class="quick-pills">' +
      ['all', 'dirty', 'in_progress', 'inspecting', 'clean', 'ooo'].map(function (k) { return '<button type="button" class="quick-pill' + (st.hkFilter === k ? ' active' : '') + '" data-action="hk-filter" data-val="' + k + '">' + esc(k === 'all' ? 'All (' + stats.total + ')' : D().housekeepingStatuses[k].label) + '</button>'; }).join('') +
    '</div></div><div class="card-grid-4">' + (cards || '<div class="empty-state" style="grid-column:1/-1;"><div class="empty-title">No rooms in this filter</div></div>') + '</div></div>';
  }

  /* ===== MODULE 3: Shift Scheduling ===== */
  function renderSchedulingModule() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    var targetPid = effPid === 'all' ? st.properties[0].id : effPid;
    var prop = S().getPropertyById(targetPid);
    var grid = S().getScheduleForProperty(targetPid).grid;
    var hours = S().getStaffHoursSummary(targetPid);
    var openCnt = S().getOpenShiftCount(targetPid);

    var headCells = '<th>Shift</th>' + D().days.map(function (d) { return '<th>' + esc(d) + '</th>'; }).join('');
    var bodyRows = D().shiftSlots.map(function (slot) {
      var cells = D().days.map(function (d, dayIdx) {
        var uid = (grid[slot.key] || [])[dayIdx] || '';
        var u = uid ? S().getUserById(uid) : null;
        if (!u) {
          return '<td><button type="button" class="sched-cell-btn is-open" data-action="open-shift-modal" data-prop="' + esc(targetPid) + '" data-shift="' + esc(slot.key) + '" data-day="' + dayIdx + '">Open Shift</button></td>';
        }
        return '<td><button type="button" class="sched-cell-btn" data-action="open-shift-modal" data-prop="' + esc(targetPid) + '" data-shift="' + esc(slot.key) + '" data-day="' + dayIdx + '"><span class="tiny-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><span><span class="sched-name">' + esc(u.name) + '</span><span class="sched-role">8h</span></span></button></td>';
      }).join('');
      return '<tr><td class="sched-shift-label">' + esc(slot.label) + '<span class="sched-shift-sub">' + esc(slot.hours) + '</span></td>' + cells + '</tr>';
    }).join('');

    return '<div class="section-card"><div class="section-head"><div><h2>Weekly Front-Desk Schedule — ' + esc(prop.name) + '</h2><p class="section-sub">' + (openCnt > 0 ? openCnt + ' open shift(s) require coverage this week. ' : 'Full coverage assigned for this week. ') + 'Click any slot to assign or swap staff.</p></div><button type="button" class="btn btn-sm" data-action="print-schedule">' + icon('print', 14) + ' Print Roster</button></div><div class="sched-table-wrap"><table class="sched-table"><thead><tr>' + headCells + '</tr></thead><tbody>' + bodyRows + '</tbody></table></div></div>' +
      '<div class="section-card"><div class="section-head"><div><h2>Scheduled Hours Summary</h2><p class="section-sub">Calculated automatically from the active weekly roster.</p></div></div><div class="card-grid-4">' +
      hours.map(function (h) { return '<div class="rail-mini-stat" style="display:flex;align-items:center;gap:10px;"><span class="user-avatar" style="background:' + esc(h.user.color) + '">' + esc(h.user.avatar) + '</span><div><div style="font-weight:700;font-size:13px;color:var(--navy);">' + esc(h.user.name) + '</div><div class="tabular" style="font-size:12px;color:var(--muted);">' + h.hours + ' hrs / week</div></div></div>'; }).join('') + '</div></div>';
  }

  /* ===== MODULE 4: Maintenance Work Orders ===== */
  function renderMaintenanceModule() {
    var st = S().get(), list = S().getScopedWorkOrders(), effPid = S().getEffectivePropertyId();
    var filtered = st.woFilter === 'all' ? list : list.filter(function (w) { return w.status === st.woFilter; });
    var openC = list.filter(function (w) { return w.status === 'open'; }).length;
    var progC = list.filter(function (w) { return w.status === 'in_progress'; }).length;
    var doneC = list.filter(function (w) { return w.status === 'completed'; }).length;

    var rows = filtered.map(function (w) {
      var p = S().getPropertyById(w.propertyId);
      var prioCls = w.priority === 'High' ? 'badge-sev-critical' : (w.priority === 'Normal' ? 'badge-sev-followup' : 'badge-sev-fyi');
      return '<tr><td class="tabular" style="font-weight:700;color:var(--navy);">' + esc(w.id.toUpperCase()) + '</td>' +
        (effPid === 'all' ? '<td><span class="badge badge-prop" style="background:' + esc(p ? p.color : '#1D4ED8') + '">' + esc(p ? p.name : '') + '</span></td>' : '') +
        '<td><strong>' + esc(w.room) + '</strong></td>' +
        '<td><div style="font-weight:700;color:var(--navy);">' + esc(w.title) + '</div><div style="font-size:12px;color:var(--muted);">' + esc(w.notes) + '</div></td>' +
        '<td><span class="badge ' + prioCls + '">' + esc(w.priority) + '</span></td>' +
        '<td>' + esc(w.vendor) + '</td>' +
        '<td><select class="select wo-status-sel" data-id="' + esc(w.id) + '" style="padding:5px 8px;font-size:12px;min-width:120px;"><option value="open"' + (w.status === 'open' ? ' selected' : '') + '>Open</option><option value="in_progress"' + (w.status === 'in_progress' ? ' selected' : '') + '>In Progress</option><option value="completed"' + (w.status === 'completed' ? ' selected' : '') + '>Completed</option></select></td></tr>';
    }).join('');

    return '<div class="kpi-grid">' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'all' ? ' active' : '') + '" data-action="wo-filter" data-val="all"><div><div class="kpi-label">Total Orders</div><div class="kpi-value tabular">' + list.length + '</div></div><span class="kpi-icon-box blue">' + icon('wrench', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'open' ? ' active' : '') + '" data-action="wo-filter" data-val="open"><div><div class="kpi-label">Open</div><div class="kpi-value tabular">' + openC + '</div></div><span class="kpi-icon-box red">' + icon('alert', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'in_progress' ? ' active' : '') + '" data-action="wo-filter" data-val="in_progress"><div><div class="kpi-label">In Progress</div><div class="kpi-value tabular">' + progC + '</div></div><span class="kpi-icon-box amber">' + icon('clock', 16) + '</span></button>' +
      '<button type="button" class="kpi-card' + (st.woFilter === 'completed' ? ' active' : '') + '" data-action="wo-filter" data-val="completed"><div><div class="kpi-label">Completed</div><div class="kpi-value tabular">' + doneC + '</div></div><span class="kpi-icon-box green">' + icon('check', 16) + '</span></button>' +
    '</div>' +
    '<div class="section-card"><div class="section-head"><div><h2>Maintenance &amp; Engineering Queue</h2><p class="section-sub">Track room repairs, vendor visits, and preventative tickets across your properties.</p></div><button type="button" class="btn btn-primary btn-sm" data-action="open-new-wo">' + icon('plus', 13) + ' New Work Order</button></div><div class="wo-table-wrap"><table class="data-table"><thead><tr><th>Ticket</th>' + (effPid === 'all' ? '<th>Property</th>' : '') + '<th>Room</th><th>Issue</th><th>Priority</th><th>Vendor</th><th>Status</th></tr></thead><tbody>' + (rows || '<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:28px;">No work orders match this filter.</td></tr>') + '</tbody></table></div></div>';
  }

  /* ===== MODULE 5: Executive Manager Panel (Replaces Grudge Book) ===== */
  function renderManagerModule() {
    if (!S().isAdminOrOwner()) return '<div class="empty-state"><div class="empty-title">Restricted to Owner &amp; Admin</div></div>';
    var st = S().get(), tab = st.managerTab || 'overview';
    var activeCg = st.coachingLogs.filter(function (c) { return c.status !== 'resolved'; }).length;

    return '<div class="mgr-hero"><div><h2>Manager Panel</h2><p>Portfolio oversight, read-receipt compliance, staff accountability coaching records, and team administration — restricted strictly to Owner and Admin accounts.</p></div><span class="mgr-pill">Owner &amp; Admin Access</span></div>' +
      '<div class="subtab-bar">' +
        '<button type="button" class="subtab-btn' + (tab === 'overview' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="overview">Overview &amp; Compliance</button>' +
        '<button type="button" class="subtab-btn' + (tab === 'coaching' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="coaching">Accountability Log' + (activeCg ? '<span class="subtab-count">' + activeCg + '</span>' : '') + '</button>' +
        '<button type="button" class="subtab-btn' + (tab === 'team' ? ' active' : '') + '" data-action="switch-mgr-tab" data-tab="team">Properties &amp; Staff</button>' +
      '</div>' +
      (tab === 'coaching' ? renderManagerCoaching() : (tab === 'team' ? renderManagerTeam() : renderManagerOverview()));
  }

  function renderManagerOverview() {
    var st = S().get();
    var pCards = st.properties.map(function (p) {
      var k = S().getKPIs(p.id), hk = S().getHousekeepingStats(p.id), wo = S().getOpenWorkOrderCount(p.id);
      return '<div class="prop-card"><div class="prop-head"><span class="prop-swatch" style="background:' + esc(p.color) + '">' + esc(p.short) + '</span><div><div style="font-weight:800;color:var(--navy);">' + esc(p.name) + '</div><div style="font-size:12px;color:var(--muted);">' + esc(p.subtitle) + '</div></div></div><div class="prop-stats tabular"><span>' + k.active + ' open logs</span><span>•</span><span>' + hk.clean + '/' + hk.total + ' clean</span><span>•</span><span>' + wo + ' work orders</span></div><button type="button" class="btn btn-sm" data-action="jump-property" data-id="' + esc(p.id) + '">Open Property</button></div>';
    }).join('');
    var auditOpts = '<option value="all">All Properties</option>' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (st.auditPropertyId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('');
    var rows = S().getComplianceAudit(st.auditPropertyId).map(function (r) {
      var u = r.user, home = u.propertyId === 'all' ? 'All Properties' : ((S().getPropertyById(u.propertyId) || {}).name || '');
      return '<div class="read-audit-row ' + (r.missedCount > 0 ? 'has-missed' : 'all-good') + '"><div class="read-audit-top"><div class="user-row-info"><span class="user-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><div><div style="font-weight:700;color:var(--navy);">' + esc(u.name) + ' <span style="font-weight:500;font-size:12px;color:var(--muted);">• ' + esc(u.role) + ' (' + esc(home) + ')</span></div><div class="tabular" style="font-size:12px;font-weight:600;color:' + (r.missedCount > 0 ? 'var(--critical)' : 'var(--success)') + ';">' + (r.missedCount > 0 ? (r.missedCount + ' of ' + r.totalCount + ' Catch-Up notes unread (' + r.pct + '%)') : ('Fully caught up (' + r.totalCount + '/' + r.totalCount + ')')) + '</div></div></div>' + (r.missedCount > 0 ? '<button type="button" class="btn btn-sm btn-primary" data-action="send-to-coaching" data-user-id="' + esc(u.id) + '">Log Coaching Note</button>' : '<span class="badge badge-status-resolved">Compliant</span>') + '</div><div class="progress-track"><div class="progress-fill ' + (r.missedCount > 0 ? 'warn' : 'green') + '" style="width:' + r.pct + '%"></div></div>' + (r.missedCount > 0 ? '<div class="missed-chips">' + r.missedLogs.map(function (ml) { return '<button type="button" class="missed-chip" data-action="open-log" data-id="' + esc(ml.id) + '">' + esc(ml.title) + '</button>'; }).join('') + '</div>' : '') + '</div>';
    }).join('');
    return '<div class="section-card"><div class="section-head"><div><h2>Portfolio Status</h2><p class="section-sub">Real-time snapshot across all managed properties.</p></div></div><div class="card-grid-3">' + pCards + '</div></div>' +
      '<div class="section-card"><div class="section-head"><div><h2>Read-Receipt Compliance</h2><p class="section-sub">Tracks last 24h + Critical (7d) + permanent Owner Directives per employee\'s assigned hotel.</p></div><select id="audit-property-filter" class="select" style="width:auto;min-width:170px;">' + auditOpts + '</select></div>' + rows + '</div>';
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
      return '<div class="user-row"><div class="user-row-info"><span class="user-avatar" style="background:' + esc(u.color) + '">' + esc(u.avatar) + '</span><div><strong style="color:var(--navy);">' + esc(u.name) + '</strong><div style="font-size:12px;color:var(--muted);">' + esc(u.role) + ' • ' + esc(home) + '</div></div></div><div style="display:flex;align-items:center;gap:7px;"><span class="pin-tag">PIN: ' + esc(u.pin) + '</span>' + (u.id !== st.activeUserId ? '<button type="button" class="btn btn-sm btn-primary" data-action="switch-user-direct" data-id="' + esc(u.id) + '">Switch</button>' : '') + '<button type="button" class="btn btn-sm" data-action="open-edit-user" data-id="' + esc(u.id) + '">Edit</button>' + (u.id !== st.activeUserId ? '<button type="button" class="btn btn-sm btn-danger" data-action="delete-user" data-id="' + esc(u.id) + '">Remove</button>' : '') + '</div></div>';
    }).join('');
    return '<div class="section-card"><div class="section-head"><div><h2>Managed Properties</h2></div><div style="display:flex;gap:8px;"><button type="button" class="btn btn-sm" data-action="export-csv">Export Google Sheets (.csv)</button><button type="button" class="btn btn-primary btn-sm" data-action="open-add-property">Add Property</button></div></div><div class="card-grid-3">' + pCards + '</div></div>' +
      '<div class="section-card"><div class="section-head"><div><h2>Staff Accounts &amp; Assigned Hotels</h2></div><button type="button" class="btn btn-primary btn-sm" data-action="open-add-user">Add Staff Member</button></div>' + uRows + '</div>' +
      '<div class="section-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h3 style="font-size:14.5px;">Demo Storage</h3><p style="font-size:12.5px;color:var(--muted);">ShiftFeed 3.0 saves locally under <code>shiftfeed_v3</code>. Versions 1, 2.0, and 2.1 remain untouched.</p></div><button type="button" class="btn btn-danger btn-sm" data-action="reset-demo">Reset 3.0 Demo</button></div>';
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

    return '<div class="overlay" data-action="close-overlay"><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-header"><div><div class="badge-row" style="margin-bottom:7px;">' + (prop ? '<span class="badge badge-prop" style="background:' + esc(prop.color) + '">' + esc(prop.name) + '</span>' : '') + sevBadge(l.severity) + (l.room ? '<span class="badge badge-room">Room ' + esc(l.room) + '</span>' : '') + '<span class="auto-read-note">Marked Read</span></div><h2 style="font-size:19px;">' + esc(l.title) + '</h2><div style="font-size:12px;color:var(--muted);margin-top:4px;">' + esc(a ? a.name : 'Staff') + ' • ' + esc(fmtDT(l.createdAt)) + ' • ' + esc(l.shift) + '</div></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-drawer">' + icon('x', 18) + '</button></div><div class="drawer-body"><div class="drawer-actions-bar"><select id="drawer-status-select" class="select" style="width:auto;font-weight:700;" data-id="' + esc(l.id) + '">' + statusOpts + '</select>' + ((l.severity === 'per_tanna' && l.pinned && !S().isAdminOrOwner()) ? '<span class="badge badge-pin">Pinned (Admin Only)</span>' : '<button type="button" class="btn btn-sm" data-action="toggle-pin" data-id="' + esc(l.id) + '">' + (l.pinned ? 'Unpin' : 'Pin') + '</button>') + '<button type="button" class="btn btn-sm" data-action="open-edit-log" data-id="' + esc(l.id) + '">Edit</button><button type="button" class="btn btn-sm" data-action="log-to-wo" data-id="' + esc(l.id) + '">Create Ticket</button><button type="button" class="btn btn-sm" data-action="copy-sms" data-id="' + esc(l.id) + '">Copy Summary</button><button type="button" class="btn btn-sm btn-navy" data-action="export-report" data-id="' + esc(l.id) + '">Print PDF</button>' + (S().isAdminOrOwner() ? '<button type="button" class="btn btn-sm" data-action="toggle-archive" data-id="' + esc(l.id) + '">' + (l.archived ? 'Restore' : 'Archive') + '</button>' : '') + '</div><div class="detail-body-text">' + esc(l.body) + '</div>' + photos + '<div class="detail-block"><div class="detail-block-title">Status Acknowledgements</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' + rx + '</div></div><div class="detail-block"><div class="detail-block-title">Follow-Up Thread</div><div class="thread-list">' + thread + '</div><form id="comment-form" data-id="' + esc(l.id) + '" class="reply-box"><div class="form-label-row" style="margin-bottom:5px;"><span class="form-label">Add Update</span><button type="button" class="mic-btn" data-action="voice-dictate" data-target="comment-text">' + icon('mic', 13) + ' Dictate</button></div><textarea id="comment-text" class="textarea" style="min-height:76px;" placeholder="Enter follow-up details..." required></textarea><div class="helper-chip-row"><span class="helper-chip-label">Mention:</span>' + mentions + '</div><div class="reply-actions"><span style="font-size:11.5px;color:var(--muted);">Posting as ' + esc(S().getActiveUser().name) + '</span><div style="display:flex;gap:6px;">' + (l.status !== 'resolved' ? '<button type="submit" class="btn btn-sm" data-resolve="true">Post &amp; Resolve</button>' : '') + '<button type="submit" class="btn btn-sm btn-primary">Post Update</button></div></div></form></div>' + receipts + hist + '</div></aside></div>';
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
    var prop = effPid === 'all' ? st.properties[0] : (S().getPropertyById(effPid) || st.properties[0]);
    var rows = (prop.contacts || []).map(function (c) { return '<div class="contact-row"><div><strong style="color:var(--navy);">' + esc(c.label) + '</strong><div style="font-size:12px;color:var(--muted);">' + esc(c.role) + '</div></div><div style="display:flex;align-items:center;gap:8px;"><a class="contact-phone" href="tel:' + esc(c.phone.replace(/[^0-9+]/g, '')) + '">' + esc(c.phone) + '</a>' + (S().isAdminOrOwner() ? '<button type="button" class="btn btn-sm btn-ghost" data-action="delete-contact" data-prop-id="' + esc(prop.id) + '" data-id="' + esc(c.id) + '">' + icon('x', 13) + '</button>' : '') + '</div></div>'; }).join('');
    return '<div class="overlay" data-action="close-overlay"><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-header"><div><h2>Key Contacts — ' + esc(prop.name) + '</h2></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-drawer">' + icon('x', 18) + '</button></div><div class="drawer-body">' + rows + (S().isAdminOrOwner() ? '<form id="add-contact-form" data-prop-id="' + esc(prop.id) + '" class="reply-box" style="margin-top:14px;"><div class="form-grid"><input id="ct-label" class="input" required placeholder="Contact name"/><input id="ct-phone" class="input" required placeholder="(208) 555-0199"/></div><input id="ct-role" class="input" placeholder="Role / Department" style="margin-bottom:9px;"/><button type="submit" class="btn btn-sm btn-primary">Add Contact</button></form>' : '') + '</div></aside></div>';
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
    var st = S().get(), effPid = S().getEffectivePropertyId(), propId = init.propertyId || (effPid === 'all' ? st.properties[0].id : effPid);
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>New Maintenance Work Order</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="wo-form"><div class="modal-body"><div class="form-grid">' +
      (S().canSeeAllProperties() ? '<div class="form-field"><label class="form-label" for="wo-prop">Property</label><select id="wo-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (propId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="wo-prop" value="' + esc(effPid) + '"/>') +
      '<div class="form-field"><label class="form-label" for="wo-room">Room / Area *</label><input id="wo-room" class="input" required value="' + esc(init.room || '') + '" placeholder="e.g., 214"/></div></div>' +
      '<div class="form-field"><label class="form-label" for="wo-title">Issue Summary *</label><input id="wo-title" class="input" required value="' + esc(init.title || '') + '" placeholder="e.g., Leaky faucet"/></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="wo-prio">Priority</label><select id="wo-prio" class="select"><option value="High">High</option><option value="Normal" selected>Normal</option><option value="Low">Low</option></select></div><div class="form-field"><label class="form-label" for="wo-vendor">Vendor / Assignee</label><input id="wo-vendor" class="input" value="In-House"/></div></div>' +
      '<div class="form-field"><label class="form-label" for="wo-notes">Notes</label><textarea id="wo-notes" class="textarea" style="min-height:80px;">' + esc(init.notes || '') + '</textarea></div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Create Ticket</button></div></div></form></div></div>';
  }

  function renderAddRoomModal() {
    var st = S().get(), effPid = S().getEffectivePropertyId();
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-header"><h3>Add Room to Housekeeping Board</h3><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><form id="room-form"><div class="modal-body">' +
      (S().canSeeAllProperties() ? '<div class="form-field"><label class="form-label" for="rm-prop">Property</label><select id="rm-prop" class="select">' + st.properties.map(function (p) { return '<option value="' + esc(p.id) + '"' + (effPid === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '<input type="hidden" id="rm-prop" value="' + esc(effPid) + '"/>') +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="rm-num">Room Number *</label><input id="rm-num" class="input" required placeholder="e.g., 212"/></div><div class="form-field"><label class="form-label" for="rm-type">Room Type</label><input id="rm-type" class="input" value="Double Queen"/></div></div>' +
      '<div class="form-grid"><div class="form-field"><label class="form-label" for="rm-status">Status</label><select id="rm-status" class="select"><option value="dirty">Dirty</option><option value="clean">Clean</option><option value="in_progress">Cleaning</option><option value="ooo">Out of Order</option></select></div><div class="form-field"><label class="form-label" for="rm-stay">Stay Type</label><select id="rm-stay" class="select"><option value="Vacant">Vacant</option><option value="Checkout">Checkout</option><option value="Stayover">Stayover</option><option value="Early Arrival">Early Arrival</option></select></div></div>' +
      '<div class="form-field"><label class="form-label" for="rm-note">Note</label><input id="rm-note" class="input" placeholder="Optional note"/></div></div><div class="modal-footer"><span></span><div style="display:flex;gap:8px;"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">Add Room</button></div></div></form></div></div>';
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

  function renderBriefingModal(ids, idx) {
    var l = S().getLogById(ids[idx]);
    if (!l) return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal modal-sm"><div class="modal-body" style="text-align:center;padding:34px 20px;"><h3>All Caught Up</h3><p style="color:var(--muted);margin:8px 0 18px;">Every note within your Catch-Up window has been marked read.</p><button type="button" class="btn btn-primary" data-action="close-modal">Return to Workspace</button></div></div></div>';
    var p = S().getPropertyById(l.propertyId);
    return '<div class="overlay modal-overlay" data-action="close-overlay"><div class="modal"><div class="modal-header"><div><span class="topbar-kicker">Catch-Up Review • ' + (idx + 1) + ' of ' + ids.length + '</span><h3>' + esc(l.title) + '</h3></div><button type="button" class="btn btn-icon btn-ghost" data-action="close-modal">' + icon('x', 18) + '</button></div><div class="modal-body"><div class="badge-row" style="margin-bottom:12px;">' + (p ? '<span class="badge badge-prop" style="background:' + esc(p.color) + '">' + esc(p.name) + '</span>' : '') + sevBadge(l.severity) + (l.room ? '<span class="badge badge-room">Room ' + esc(l.room) + '</span>' : '') + '</div><div class="detail-body-text">' + esc(l.body) + '</div></div><div class="modal-footer"><button type="button" class="btn btn-sm" data-action="briefing-open-full" data-id="' + esc(l.id) + '">Open Full Thread</button><button type="button" class="btn btn-primary" data-action="briefing-next" data-id="' + esc(l.id) + '">Acknowledge &amp; ' + (idx + 1 < ids.length ? 'Next' : 'Finish') + '</button></div></div></div>';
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
    var st = S().get(), roles = ['Front Desk (Day)', 'Front Desk (Evening)', 'Night Audit', 'Housekeeping Lead', 'Maintenance', 'Admin', 'Owner'];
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

  window.ShiftFeedViews = {
    esc: esc, renderApp: renderApp, renderFeedInner: renderFeedInner, renderFeedSummary: renderFeedSummary,
    renderLogDrawer: renderLogDrawer, renderCoachingDrawer: renderCoachingDrawer, renderContactsDrawer: renderContactsDrawer,
    renderLogFormModal: renderLogFormModal, renderShiftAssignModal: renderShiftAssignModal, renderWorkOrderModal: renderWorkOrderModal,
    renderAddRoomModal: renderAddRoomModal, renderCoachingFormModal: renderCoachingFormModal, renderCoachingTemplatesModal: renderCoachingTemplatesModal,
    renderBriefingModal: renderBriefingModal, renderSwitchUserModal: renderSwitchUserModal, renderPropertyFormModal: renderPropertyFormModal,
    renderUserFormModal: renderUserFormModal, renderLightbox: renderLightbox, renderPrintReport: renderPrintReport, renderPrintSchedule: renderPrintSchedule
  };
})();
