/* ShiftFeed 3.1 — Application Controller */
(function () {
  var S = window.ShiftFeedState;
  var D = window.ShiftFeedData;
  var V = window.ShiftFeedViews;

  var appEl = document.getElementById('app');
  var drawerRoot = document.getElementById('drawer-root');
  var modalRoot = document.getElementById('modal-root');
  var lightboxRoot = document.getElementById('lightbox-root');
  var toastRoot = document.getElementById('toast-root');

  var sidebarOpen = false;
  var activeDrawer = null;
  var activeModal = null;
  var lightboxState = null;
  var lastCommentResolve = false;
  var speechRec = null;
  var activeMicBtn = null;

  function showToast(msg, variant) {
    var el = document.createElement('div');
    el.className = 'toast' + (variant ? ' toast-' + variant : '');
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0'; el.style.transition = 'opacity 0.2s ease';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, 3000);
  }

  function renderAll() {
    document.documentElement.setAttribute('data-theme', S.get().theme || 'light');
    appEl.innerHTML = V.renderApp(sidebarOpen);
    renderOverlays();
  }

  function renderOverlays() {
    if (!activeDrawer) drawerRoot.innerHTML = '';
    else if (activeDrawer.type === 'log') drawerRoot.innerHTML = V.renderLogDrawer(activeDrawer.id);
    else if (activeDrawer.type === 'wo') drawerRoot.innerHTML = V.renderWorkOrderDrawer(activeDrawer.id);
    else if (activeDrawer.type === 'coaching') drawerRoot.innerHTML = V.renderCoachingDrawer(activeDrawer.id);
    else if (activeDrawer.type === 'contacts') drawerRoot.innerHTML = V.renderContactsDrawer();

    if (!activeModal) modalRoot.innerHTML = '';
    else if (activeModal.type === 'log-form') modalRoot.innerHTML = V.renderLogFormModal({ editLog: activeModal.editId ? S.getLogById(activeModal.editId) : null, initialData: activeModal.initialData || null, attachments: activeModal.attachments || [] });
    else if (activeModal.type === 'shift-assign') modalRoot.innerHTML = V.renderShiftAssignModal(activeModal.propId, activeModal.shiftKey, activeModal.dayIdx);
    else if (activeModal.type === 'wo-form') modalRoot.innerHTML = V.renderWorkOrderModal(activeModal.init || {});
    else if (activeModal.type === 'room-form') modalRoot.innerHTML = V.renderAddRoomModal();
    else if (activeModal.type === 'edit-room') modalRoot.innerHTML = V.renderEditRoomModal(S.getRoomById(activeModal.id));
    else if (activeModal.type === 'supply-form') modalRoot.innerHTML = V.renderSupplyRequestModal();
    else if (activeModal.type === 'dnr-form') modalRoot.innerHTML = V.renderDnrModal();
    else if (activeModal.type === 'coaching-form') modalRoot.innerHTML = V.renderCoachingFormModal({ editItem: activeModal.editId ? S.getCoachingById(activeModal.editId) : null, initialData: activeModal.initialData || null });
    else if (activeModal.type === 'coaching-templates') modalRoot.innerHTML = V.renderCoachingTemplatesModal();
    else if (activeModal.type === 'briefing') modalRoot.innerHTML = V.renderBriefingModal(activeModal.items, activeModal.index);
    else if (activeModal.type === 'patch-notes') modalRoot.innerHTML = V.renderPatchNotesModal(activeModal.selectedVer || '3.1');
    else if (activeModal.type === 'switch-user') modalRoot.innerHTML = V.renderSwitchUserModal(activeModal.pinError || '');
    else if (activeModal.type === 'property-form') modalRoot.innerHTML = V.renderPropertyFormModal(activeModal.editId ? S.getPropertyById(activeModal.editId) : null);
    else if (activeModal.type === 'user-form') modalRoot.innerHTML = V.renderUserFormModal(activeModal.editId ? S.getUserById(activeModal.editId) : null, activeModal.errMsg || '');

    lightboxRoot.innerHTML = lightboxState ? V.renderLightbox(lightboxState.src, lightboxState.cap) : '';
  }

  function updateFeedOnly() {
    var slot = document.getElementById('feed-list-slot'), sum = document.getElementById('feed-summary-slot');
    if (!slot) { renderAll(); return; }
    var logs = S.getFilteredLogs();
    slot.innerHTML = V.renderFeedInner(logs);
    if (sum) sum.innerHTML = V.renderFeedSummary(logs);
  }

  function handleRoomStatusResult(res) {
    if (!res || !res.room) return;
    if (res.wasRushReady) {
      showToast('Room ' + res.room.number + ' is CLEAN — Rush alert sent to Front Desk!', 'success');
    } else if (res.becameOoo) {
      if (window.confirm('Room ' + res.room.number + ' marked Out of Order. Open a Maintenance Work Order for it now?')) {
        activeModal = { type: 'wo-form', init: { propertyId: res.room.propertyId, room: res.room.number, priority: 'High', title: '' } };
      } else {
        showToast('Room ' + res.room.number + ' marked Out of Order.');
      }
    } else {
      showToast('Room ' + res.room.number + ' updated to ' + (D.housekeepingStatuses[res.room.status] || {}).label + '.', 'success');
    }
    renderAll();
  }

  function handleWorkOrderStatusResult(res) {
    if (!res || !res.wo) return;
    if (res.matchingOooRoom) {
      if (window.confirm('Work order completed! Flip Room ' + res.matchingOooRoom.number + ' from Out of Order back to Dirty for Housekeeping?')) {
        S.setRoomStatus(res.matchingOooRoom.id, 'dirty');
        showToast('Ticket completed & Room ' + res.matchingOooRoom.number + ' flipped to Dirty.', 'success');
      } else {
        showToast('Work order marked completed.', 'success');
      }
    } else {
      showToast('Work order status updated.', 'success');
    }
    renderAll();
  }

  function stopVoice() {
    if (speechRec) { try { speechRec.stop(); } catch (e) {} speechRec = null; }
    if (activeMicBtn) { activeMicBtn.classList.remove('listening'); activeMicBtn.textContent = 'Dictate'; activeMicBtn = null; }
  }

  function startVoice(btn, targetId) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast('Voice dictation requires Chrome, Edge, or Safari.'); return; }
    if (speechRec) { stopVoice(); return; }
    var field = document.getElementById(targetId); if (!field) return;
    btn.classList.add('listening'); btn.textContent = 'Listening...'; activeMicBtn = btn;
    speechRec = new SR(); speechRec.continuous = true; speechRec.interimResults = false; speechRec.lang = 'en-US';
    speechRec.onresult = function (ev) {
      var t = ''; for (var i = ev.resultIndex; i < ev.results.length; i++) t += ev.results[i][0].transcript + ' ';
      field.value = (field.value ? field.value.trim() + ' ' : '') + t.trim();
      field.dispatchEvent(new Event('input', { bubbles: true }));
    };
    speechRec.onerror = function () { stopVoice(); };
    speechRec.onend = function () { stopVoice(); };
    try { speechRec.start(); } catch (e) { stopVoice(); }
  }

  function openNewLog(init) {
    var st = S.get();
    var atts = (init && init.attachments) ? init.attachments.slice() : ((st.draft && st.draft.attachments) ? st.draft.attachments.slice() : []);
    activeModal = { type: 'log-form', editId: null, initialData: init || null, attachments: atts };
    renderOverlays();
  }

  function openLogAutoRead(id) {
    S.markAsRead(id);
    activeDrawer = { type: 'log', id: id };
    renderAll();
  }

  function collectDraft() {
    var f = document.getElementById('log-form'); if (!f || f.getAttribute('data-edit-id')) return;
    var ok = S.saveDraft({
      propertyId: document.getElementById('lf-property').value, severity: document.getElementById('lf-severity').value,
      title: document.getElementById('lf-title').value, category: document.getElementById('lf-category').value,
      room: document.getElementById('lf-room').value, status: document.getElementById('lf-status').value,
      reminderDate: document.getElementById('lf-reminder').value, tags: document.getElementById('lf-tags').value,
      body: document.getElementById('lf-body').value, pinned: document.getElementById('lf-pinned').checked,
      attachments: (activeModal && activeModal.attachments) ? activeModal.attachments.slice() : []
    });
    var ind = document.getElementById('draft-status');
    if (ind) ind.textContent = ok ? 'Draft saved' : 'Storage nearly full';
  }

  function compressImage(file, cb) {
    var r = new FileReader();
    r.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var maxW = 860, w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        var c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = function () { cb(ev.target.result); };
      img.src = ev.target.result;
    };
    r.readAsDataURL(file);
  }

  function downloadCsv() {
    var blob = new Blob([S.buildLogsCsv()], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'ShiftFeed_Logs_' + S.todayYmd() + '.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast('Exported Google Sheets CSV.', 'success');
  }

  function openPrint(html) {
    var win = window.open('', '_blank', 'width=940,height=740');
    if (!win) { showToast('Allow pop-ups to print.'); return; }
    win.document.open(); win.document.write(html); win.document.close();
  }

  function handlePin(pin) {
    var u = S.findUserByPin(pin);
    if (!u) { activeModal = { type: 'switch-user', pinError: 'PIN not found. Try 0000, 1234, 1111, 6666, 7777, 8888, or 9999.' }; renderOverlays(); return; }
    S.setUser(u.id); activeDrawer = null; activeModal = null; sidebarOpen = false; renderAll();
    showToast('Signed in as ' + u.name + ' (' + u.role + ')');
  }

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-action]'); if (!target) return;
    var action = target.getAttribute('data-action');
    if (action === 'close-overlay') { if (e.target !== target) return; stopVoice(); if (activeModal) activeModal = null; else if (activeDrawer) activeDrawer = null; renderOverlays(); return; }
    if (action === 'close-lightbox') { lightboxState = null; renderOverlays(); return; }
    if (action === 'toggle-reaction' || action === 'filter-room') e.stopPropagation();

    switch (action) {
      case 'go-home': S.setModule('communications'); S.setCommTab('book'); sidebarOpen = false; renderAll(); break;
      case 'toggle-sidebar': sidebarOpen = !sidebarOpen; renderAll(); break;
      case 'close-sidebar': sidebarOpen = false; renderAll(); break;
      case 'switch-module': S.setModule(target.getAttribute('data-module')); sidebarOpen = false; renderAll(); break;
      case 'switch-comm-tab': S.setModule('communications'); S.setCommTab(target.getAttribute('data-tab')); sidebarOpen = false; renderAll(); break;
      case 'switch-mgr-tab': S.setManagerTab(target.getAttribute('data-tab')); renderAll(); break;
      case 'select-book-day': S.get().bookSearch = ''; S.setBookKey(target.getAttribute('data-key')); renderAll(); break;
      case 'clear-book-search': S.get().bookSearch = ''; S.save(); renderAll(); break;
      case 'toggle-checklist-panel': S.get().checklistOpen = !S.get().checklistOpen; S.save(); renderAll(); break;
      case 'toggle-checklist-item': S.toggleChecklistItem(Number(target.getAttribute('data-idx'))); renderAll(); break;
      case 'dismiss-rush-alert': S.dismissRushAlert(target.getAttribute('data-id')); renderAll(); break;
      case 'toggle-theme': S.setTheme(S.get().theme === 'dark' ? 'light' : 'dark'); renderAll(); break;
      case 'toggle-more-filters': S.get().moreFiltersOpen = !S.get().moreFiltersOpen; S.save(); renderAll(); break;
      case 'open-contacts': activeDrawer = { type: 'contacts' }; renderOverlays(); break;
      case 'open-new-log': openNewLog(null); break;
      case 'open-new-reminder': { var t = new Date(); t.setDate(t.getDate() + 1); openNewLog({ severity: 'followup', reminderDate: t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'), category: 'VIP / Special Request' }); break; }
      case 'open-new-log-room': openNewLog({ room: target.getAttribute('data-room'), propertyId: target.getAttribute('data-prop'), severity: 'followup', category: 'Maintenance' }); break;
      case 'open-edit-log': { var el = S.getLogById(target.getAttribute('data-id')); if (el && S.canEditLog(el)) { activeModal = { type: 'log-form', editId: el.id, attachments: (el.attachments || []).slice() }; renderOverlays(); } else showToast('Only the author, Owner, or Admin can edit.'); break; }
      case 'open-log': openLogAutoRead(target.getAttribute('data-id')); break;
      case 'log-to-wo': { var lg = S.getLogById(target.getAttribute('data-id')); if (lg) { activeModal = { type: 'wo-form', init: { propertyId: lg.propertyId, room: lg.room, title: lg.title, notes: lg.body } }; renderOverlays(); } break; }
      case 'room-to-wo': activeModal = { type: 'wo-form', init: { propertyId: target.getAttribute('data-prop'), room: target.getAttribute('data-room'), title: '' } }; renderOverlays(); break;
      case 'room-to-lf': { var rmNo = target.getAttribute('data-room'), rmProp = target.getAttribute('data-prop'); openNewLog({ propertyId: rmProp, room: rmNo, category: 'Lost & Found', severity: 'fyi', title: 'Lost & Found — Room ' + rmNo, body: 'Item found: \nLocation inside room: \nStored in: Front-desk safe\nFound by: ' + S.getActiveUser().name }); break; }
      case 'open-new-wo': activeModal = { type: 'wo-form', init: {} }; renderOverlays(); break;
      case 'open-wo': { var woid = target.getAttribute('data-id'); S.markFeedItemSeen(woid); activeDrawer = { type: 'wo', id: woid }; renderAll(); break; }
      case 'open-edit-wo': { var ew = S.getWorkOrderById(target.getAttribute('data-id')); if (ew) { activeModal = { type: 'wo-form', init: { editId: ew.id, propertyId: ew.propertyId, room: ew.room, title: ew.title, priority: ew.priority, vendor: ew.vendor, cost: ew.cost, notes: ew.notes } }; renderOverlays(); } break; }
      case 'delete-wo': if (window.confirm('Delete this work order?')) { S.deleteWorkOrder(target.getAttribute('data-id')); activeDrawer = null; renderAll(); showToast('Work order deleted.'); } break;
      case 'open-add-room': activeModal = { type: 'room-form' }; renderOverlays(); break;
      case 'open-edit-room': activeModal = { type: 'edit-room', id: target.getAttribute('data-id') }; renderOverlays(); break;
      case 'delete-room': if (window.confirm('Remove this room from the Housekeeping Board?')) { S.deleteRoom(target.getAttribute('data-id')); activeModal = null; renderAll(); showToast('Room removed.'); } break;
      case 'open-supply-modal': activeModal = { type: 'supply-form' }; renderOverlays(); break;
      case 'print-hk-sheet': openPrint(V.renderPrintHousekeeping()); break;
      case 'hk-new-day': { if (window.confirm('Start a new housekeeping day? Occupied/checkout rooms flip to Dirty (Out of Order rooms stay locked).')) { var nr = S.startNewHousekeepingDay(); if (nr.ok) { renderAll(); showToast('Reset ' + nr.resetCount + ' room(s) to Dirty for the new day.', 'success'); } else showToast(nr.error); } break; }
      case 'set-hk-lang': S.get().hkLang = target.getAttribute('data-lang'); S.save(); renderAll(); break;
      case 'hk-view': S.get().hkView = target.getAttribute('data-val'); S.save(); renderAll(); break;
      case 'hk-floor': S.get().hkFloor = target.getAttribute('data-val'); S.save(); renderAll(); break;
      case 'hk-filter': S.get().hkFilter = target.getAttribute('data-val'); S.save(); renderAll(); break;
      case 'hk-quick-status': handleRoomStatusResult(S.setRoomStatus(target.getAttribute('data-id'), target.getAttribute('data-status'))); break;
      case 'wo-filter': S.get().woFilter = target.getAttribute('data-val'); S.save(); renderAll(); break;
      case 'toggle-rush': S.toggleRoomRush(target.getAttribute('data-id')); renderAll(); break;
      case 'open-shift-modal': if (!S.canEditSchedule()) { showToast('View-only — contact Owner or Admin.'); break; } activeModal = { type: 'shift-assign', propId: target.getAttribute('data-prop'), shiftKey: target.getAttribute('data-shift'), dayIdx: Number(target.getAttribute('data-day')) }; renderOverlays(); break;
      case 'print-schedule': { var eff = S.getEffectivePropertyId(); openPrint(V.renderPrintSchedule(eff === 'all' ? (S.get().schedPropertyId || S.get().properties[0].id) : eff)); break; }
      case 'open-add-dnr': activeModal = { type: 'dnr-form' }; renderOverlays(); break;
      case 'toggle-dnr-lifted': S.get().dnrShowLifted = !S.get().dnrShowLifted; S.save(); renderAll(); break;
      case 'toggle-dnr-active': S.toggleDnrActive(target.getAttribute('data-id')); renderAll(); showToast('DNR status updated.'); break;
      case 'delete-dnr': if (window.confirm('Permanently remove this guest from the DNR list?')) { S.deleteDnrEntry(target.getAttribute('data-id')); renderAll(); showToast('DNR entry removed.'); } break;
      case 'open-briefing': { var items = S.getCatchUpItems().map(function (it) { return { type: it.type, id: it.id }; }); if (!items.length) { showToast('Already caught up.'); break; } activeModal = { type: 'briefing', items: items, index: 0 }; renderOverlays(); break; }
      case 'briefing-next': {
        var btype = target.getAttribute('data-type') || 'log', bnid = target.getAttribute('data-id');
        if (btype === 'log') S.markAsRead(bnid); else S.markFeedItemSeen(bnid);
        activeModal.index++; renderAll(); break;
      }
      case 'briefing-open-full': { var bid = target.getAttribute('data-id'); activeModal = null; openLogAutoRead(bid); break; }
      case 'briefing-open-wo': {
        var bwid = target.getAttribute('data-id');
        S.markFeedItemSeen(bwid);
        activeModal = null;
        if (S.userHasModule('maintenance', S.getActiveUser())) S.setModule('maintenance');
        activeDrawer = { type: 'wo', id: bwid };
        renderAll(); break;
      }
      case 'open-patch-notes': e.stopPropagation(); activeModal = { type: 'patch-notes', selectedVer: '3.1' }; renderOverlays(); break;
      case 'select-patch': if (activeModal && activeModal.type === 'patch-notes') { activeModal.selectedVer = target.getAttribute('data-ver'); renderOverlays(); } break;
      case 'open-user-access': S.get().selectedAccessUserId = target.getAttribute('data-id'); S.setModule('manager'); S.setManagerTab('access'); S.save(); renderAll(); break;
      case 'select-access-user': S.get().selectedAccessUserId = target.getAttribute('data-id'); S.save(); renderAll(); break;
      case 'toggle-user-access': {
        var tau = target.getAttribute('data-user-id'), tag = target.getAttribute('data-group'), tak = target.getAttribute('data-key');
        var tr = S.toggleUserAccess(tau, tag, tak);
        if (!tr.ok) showToast(tr.error);
        else { renderAll(); showToast('Permissions updated.', 'success'); }
        break;
      }
      case 'apply-access-preset': {
        var prRes = S.applyUserAccessPreset(target.getAttribute('data-user-id'), target.getAttribute('data-preset'));
        if (!prRes.ok) showToast(prRes.error);
        else { renderAll(); showToast('Preset applied.', 'success'); }
        break;
      }
      case 'open-switch-user': activeModal = { type: 'switch-user', pinError: '' }; renderOverlays(); break;
      case 'open-coaching': activeDrawer = { type: 'coaching', id: target.getAttribute('data-id') }; renderOverlays(); break;
      case 'open-new-coaching': activeModal = { type: 'coaching-form', editId: null, initialData: { propertyId: S.get().properties[0].id } }; renderOverlays(); break;
      case 'open-edit-coaching': activeModal = { type: 'coaching-form', editId: target.getAttribute('data-id') }; renderOverlays(); break;
      case 'open-coaching-templates': activeModal = { type: 'coaching-templates' }; renderOverlays(); break;
      case 'send-to-coaching': {
        var uid = target.getAttribute('data-user-id');
        var row = S.getComplianceAudit(S.get().auditPropertyId, S.get().auditRoleFilter).filter(function (r) { return r.user.id === uid; })[0];
        var missed = row ? row.missedLogs.map(function (m) { return '- ' + m.title; }).join('\n') : '';
        activeModal = { type: 'coaching-form', editId: null, initialData: { targetUserId: uid, propertyId: (row && row.user.propertyId !== 'all') ? row.user.propertyId : S.get().properties[0].id, level: 'missed', status: 'active', title: 'Missed ' + (row ? row.missedCount : 'required') + ' Catch-Up shift notes', body: 'Unread notes:\n' + missed } };
        renderOverlays(); break;
      }
      case 'apply-coaching-tpl': { var ct = S.getCoachingTemplateById(target.getAttribute('data-id')); if (ct) { document.getElementById('cf-level').value = ct.level; document.getElementById('cf-title').value = ct.defaultTitle; document.getElementById('cf-body').value = ct.defaultBody; } break; }
      case 'delete-coaching': if (window.confirm('Delete coaching record?')) { S.deleteCoachingLog(target.getAttribute('data-id')); activeDrawer = null; renderAll(); showToast('Record deleted.'); } break;
      case 'delete-coaching-tpl': S.deleteCoachingTemplate(target.getAttribute('data-id')); renderOverlays(); break;
      case 'open-add-property': activeModal = { type: 'property-form', editId: null }; renderOverlays(); break;
      case 'open-edit-property': activeModal = { type: 'property-form', editId: target.getAttribute('data-id') }; renderOverlays(); break;
      case 'delete-property': { var dp = S.getPropertyById(target.getAttribute('data-id')); if (dp && window.confirm('Remove ' + dp.name + '?')) { var dr = S.deleteProperty(dp.id); if (!dr.ok) showToast(dr.error); else renderAll(); } break; }
      case 'open-add-user': activeModal = { type: 'user-form', editId: null, errMsg: '' }; renderOverlays(); break;
      case 'open-edit-user': activeModal = { type: 'user-form', editId: target.getAttribute('data-id'), errMsg: '' }; renderOverlays(); break;
      case 'delete-user': { var du = S.getUserById(target.getAttribute('data-id')); if (du && window.confirm('Remove ' + du.name + '?')) { var ur = S.deleteUser(du.id); if (!ur.ok) showToast(ur.error); else renderAll(); } break; }
      case 'delete-contact': S.deleteContact(target.getAttribute('data-prop-id'), target.getAttribute('data-id')); renderOverlays(); break;
      case 'close-modal': stopVoice(); activeModal = null; renderOverlays(); break;
      case 'close-drawer': stopVoice(); activeDrawer = null; renderOverlays(); break;
      case 'open-lightbox': lightboxState = { src: target.getAttribute('data-src'), cap: target.getAttribute('data-cap') }; renderOverlays(); break;
      case 'toggle-reaction': S.toggleReaction(target.getAttribute('data-id'), target.getAttribute('data-key')); renderAll(); break;
      case 'toggle-pin': { var pr = S.togglePin(target.getAttribute('data-id')); if (!pr.ok) showToast(pr.error); else { renderAll(); showToast(pr.log.pinned ? 'Entry pinned.' : 'Entry unpinned.'); } break; }
      case 'toggle-archive': { var al = S.getLogById(target.getAttribute('data-id')); if (al) { S.archiveLog(al.id, !al.archived); renderAll(); showToast(al.archived ? 'Archived.' : 'Restored.'); } break; }
      case 'copy-sms': { var cl = S.getLogById(target.getAttribute('data-id')); if (cl) { var p = S.getPropertyById(cl.propertyId); var txt = '[' + (p ? p.name : 'Hotel') + ' | ' + cl.severity.toUpperCase() + ']\n' + cl.title + (cl.room ? '\nRoom: ' + cl.room : '') + '\n\n' + cl.body; if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { showToast('Summary copied.', 'success'); }); } break; }
      case 'export-report': openPrint(V.renderPrintReport(target.getAttribute('data-id'))); break;
      case 'export-csv': downloadCsv(); break;
      case 'voice-dictate': startVoice(target, target.getAttribute('data-target')); break;
      case 'add-suggested-tag': { var ti = document.getElementById('lf-tags'), tg = target.getAttribute('data-tag'); if (ti) { var ex = ti.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean); if (ex.indexOf(tg) === -1) ex.push(tg); ti.value = ex.join(', '); collectDraft(); } break; }
      case 'insert-mention': { var mf = document.getElementById(target.getAttribute('data-target')); if (mf) { mf.value = (mf.value ? mf.value + ' ' : '') + '@' + target.getAttribute('data-name') + ' '; mf.focus(); } break; }
      case 'quick-filter': { var qf = target.getAttribute('data-qf'); S.resetFilters(); if (qf === 'unread') S.get().filters.unreadOnly = true; if (qf === 'active') S.get().filters.status = 'active'; S.save(); renderAll(); break; }
      case 'kpi-filter': { var kp = target.getAttribute('data-kpi'), kf = S.get().filters; S.resetFilters(); if (kp === 'unread' && !kf.unreadOnly) S.get().filters.unreadOnly = true; else if (kp === 'active' && kf.status !== 'active') S.get().filters.status = 'active'; else if (kp === 'high' && kf.severity !== 'high') { S.get().filters.severity = 'high'; S.get().filters.status = 'active'; } else if (kp === 'pinned' && !kf.pinnedOnly) S.get().filters.pinnedOnly = true; S.save(); renderAll(); break; }
      case 'filter-room': S.get().filters.roomKey = target.getAttribute('data-room-key'); S.setModule('communications'); S.setCommTab('feed'); renderAll(); break;
      case 'clear-filter': { var k = target.getAttribute('data-key'), cf = S.get().filters; if (k === 'unreadOnly' || k === 'pinnedOnly') cf[k] = false; else if (k === 'status' || k === 'severity') cf[k] = 'all'; else cf[k] = ''; S.save(); renderAll(); break; }
      case 'reset-filters': S.resetFilters(); renderAll(); break;
      case 'select-room': S.get().selectedRoomKey = target.getAttribute('data-room-key'); S.save(); renderAll(); break;
      case 'jump-property': S.setProperty(target.getAttribute('data-id')); S.setModule('communications'); S.setCommTab('book'); renderAll(); break;
      case 'switch-user-direct': { var tid = target.getAttribute('data-id'); if (S.setUser(tid)) { activeDrawer = null; activeModal = null; renderAll(); showToast('Signed in as ' + S.getActiveUser().name); } break; }
      case 'pin-digit': { var pi = document.getElementById('pin-input'); if (pi && pi.value.length < 4) { pi.value += target.getAttribute('data-digit'); if (pi.value.length === 4) handlePin(pi.value); } break; }
      case 'pin-clear': { var pc = document.getElementById('pin-input'); if (pc) pc.value = ''; break; }
      case 'pin-submit': { var ps = document.getElementById('pin-input'); if (ps) handlePin(ps.value); break; }
      case 'apply-template': { var tpl = D.templates.filter(function (x) { return x.id === target.getAttribute('data-template'); })[0]; if (tpl) { document.getElementById('lf-category').value = tpl.category; document.getElementById('lf-severity').value = tpl.severity; document.getElementById('lf-title').value = tpl.title; document.getElementById('lf-body').value = tpl.body; if (tpl.severity === 'per_tanna') document.getElementById('lf-pinned').checked = true; collectDraft(); } break; }
      case 'remove-attachment': activeModal.attachments.splice(Number(target.getAttribute('data-idx')), 1); renderOverlays(); break;
      case 'reset-demo': if (window.confirm('Reset ShiftFeed 3.1 demo data?')) { S.reset(); activeDrawer = null; activeModal = null; renderAll(); showToast('ShiftFeed 3.1 reset.'); } break;
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-resolve') === 'true') lastCommentResolve = true;
    else if (e.target && e.target.type === 'submit' && e.target.closest('#comment-form')) lastCommentResolve = false;
  }, true);

  document.addEventListener('input', function (e) {
    var id = e.target.id;
    if (id === 'filter-search') { S.get().filters.search = e.target.value; S.save(); updateFeedOnly(); return; }
    if (id === 'book-search') {
      S.get().bookSearch = e.target.value; S.save();
      var slot = document.getElementById('book-entries-slot');
      if (slot && e.target.value.trim()) {
        slot.innerHTML = V.renderBookEntriesHtml(S.searchBookLogs(e.target.value), S.getEffectivePropertyId(), true);
      } else {
        renderAll();
        var bs = document.getElementById('book-search');
        if (bs) { bs.focus(); bs.setSelectionRange(bs.value.length, bs.value.length); }
      }
      return;
    }
    if (id === 'hk-search') {
      S.get().hkSearch = e.target.value; S.save(); renderAll();
      var hs = document.getElementById('hk-search'); if (hs) { hs.focus(); hs.setSelectionRange(hs.value.length, hs.value.length); }
      return;
    }
    if (id === 'dnr-search') {
      S.get().dnrSearch = e.target.value; S.save(); renderAll();
      var ds = document.getElementById('dnr-search'); if (ds) { ds.focus(); ds.setSelectionRange(ds.value.length, ds.value.length); }
      return;
    }
    if (id === 'coaching-search') { S.get().coachingFilters.search = e.target.value; S.save(); renderAll(); var cs = document.getElementById('coaching-search'); if (cs) { cs.focus(); cs.setSelectionRange(cs.value.length, cs.value.length); } return; }
    if (e.target.closest('#log-form') && id !== 'lf-photo') collectDraft();
  });

  document.addEventListener('change', function (e) {
    var id = e.target.id;
    if (id === 'suite-module-select') { S.setModule(e.target.value); sidebarOpen = false; renderAll(); return; }
    if (id === 'property-switcher') { if (e.target.value === '__add__') { activeModal = { type: 'property-form', editId: null }; renderAll(); return; } S.setProperty(e.target.value); renderAll(); return; }
    if (id === 'sched-prop-select') { S.get().schedPropertyId = e.target.value; S.save(); renderAll(); return; }
    if (id === 'contacts-prop-select') { S.get().contactsPropertyId = e.target.value; S.save(); renderOverlays(); return; }
    if (id === 'hk-assign-filter') { S.get().hkAssignee = e.target.value; S.save(); renderAll(); return; }
    if (e.target.classList.contains('hk-status-sel')) { handleRoomStatusResult(S.setRoomStatus(e.target.getAttribute('data-id'), e.target.value)); return; }
    if (e.target.classList.contains('hk-assign-sel')) { var ar = S.assignRoomHousekeeper(e.target.getAttribute('data-id'), e.target.value); if (!ar) showToast('Only Housekeeping Lead, Admin, or Owner can assign rooms.'); renderAll(); return; }
    if (e.target.classList.contains('wo-status-sel')) { handleWorkOrderStatusResult(S.setWorkOrderStatus(e.target.getAttribute('data-id'), e.target.value)); return; }
    if (id === 'wo-drawer-status') { handleWorkOrderStatusResult(S.setWorkOrderStatus(e.target.getAttribute('data-id'), e.target.value)); return; }
    if (id === 'wo-photo' && e.target.files && e.target.files[0]) {
      var wfile = e.target.files[0], wid = e.target.getAttribute('data-id');
      compressImage(wfile, function (url) { S.addWorkOrderAttachment(wid, { name: wfile.name, dataUrl: url }); renderOverlays(); showToast('Photo added to ticket.', 'success'); });
      e.target.value = ''; return;
    }
    if (id === 'filter-severity') { S.get().filters.severity = e.target.value; S.save(); renderAll(); return; }
    if (id === 'filter-status') { S.get().filters.status = e.target.value; S.save(); renderAll(); return; }
    if (id === 'filter-category') { S.get().filters.category = e.target.value; S.save(); renderAll(); return; }
    if (id === 'filter-date') { S.get().filters.datePreset = e.target.value; if (e.target.value === 'custom' && !S.get().filters.customDate) S.get().filters.customDate = S.todayYmd(); S.save(); renderAll(); return; }
    if (id === 'filter-custom-date') { S.get().filters.customDate = e.target.value; S.save(); renderAll(); return; }
    if (id === 'filter-sort') { S.get().filters.sortBy = e.target.value; S.save(); renderAll(); return; }
    if (id === 'audit-property-filter') { S.get().auditPropertyId = e.target.value; S.save(); renderAll(); return; }
    if (id === 'audit-role-filter') { S.get().auditRoleFilter = e.target.value; S.save(); renderAll(); return; }
    if (id === 'coaching-user-filter') { S.get().coachingFilters.targetUserId = e.target.value; S.save(); renderAll(); return; }
    if (id === 'coaching-status-filter') { S.get().coachingFilters.status = e.target.value; S.save(); renderAll(); return; }
    if (id === 'drawer-status-select') { S.setLogStatus(e.target.getAttribute('data-id'), e.target.value); renderAll(); showToast('Status updated.'); return; }
    if (id === 'coaching-drawer-status') { S.setCoachingStatus(e.target.getAttribute('data-id'), e.target.value); renderAll(); return; }
    if (id === 'lf-severity' && e.target.value === 'per_tanna') { var pb = document.getElementById('lf-pinned'); if (pb) pb.checked = true; }
    if (id === 'lf-photo' && e.target.files && e.target.files[0]) {
      var file = e.target.files[0];
      compressImage(file, function (url) { if (activeModal && activeModal.type === 'log-form') { activeModal.attachments.push({ name: file.name, dataUrl: url }); renderOverlays(); collectDraft(); } });
      e.target.value = ''; return;
    }
    if (e.target.closest('#log-form') && id !== 'lf-photo') collectDraft();
  });

  document.addEventListener('submit', function (e) {
    var f = e.target; e.preventDefault();
    if (f.id === 'log-form') {
      var eid = f.getAttribute('data-edit-id');
      var payload = { propertyId: document.getElementById('lf-property').value, severity: document.getElementById('lf-severity').value, title: document.getElementById('lf-title').value, category: document.getElementById('lf-category').value, room: document.getElementById('lf-room').value, status: document.getElementById('lf-status').value, reminderDate: document.getElementById('lf-reminder').value, tags: document.getElementById('lf-tags').value, body: document.getElementById('lf-body').value, pinned: document.getElementById('lf-pinned').checked, attachments: (activeModal.attachments || []).slice() };
      stopVoice();
      if (eid) { var lr = S.updateLog(eid, payload); if (lr.error) { showToast(lr.error); return; } }
      else S.createLog(payload);
      activeModal = null; renderAll(); showToast(eid ? 'Entry updated.' : 'Entry posted to The Book and Shift Feed.', 'success'); return;
    }
    if (f.id === 'comment-form') { stopVoice(); S.addComment(f.getAttribute('data-id'), document.getElementById('comment-text').value, lastCommentResolve ? 'resolved' : null); lastCommentResolve = false; renderAll(); showToast('Update posted.'); return; }
    if (f.id === 'shift-assign-form') { var sr = S.assignShiftSlot(f.getAttribute('data-prop'), f.getAttribute('data-shift'), Number(f.getAttribute('data-day')), document.getElementById('sa-user').value); activeModal = null; renderAll(); showToast(sr.ok ? 'Schedule updated.' : sr.error, sr.ok ? 'success' : ''); return; }
    if (f.id === 'wo-form') {
      var we = f.getAttribute('data-edit-id');
      var wData = { propertyId: document.getElementById('wo-prop').value, room: document.getElementById('wo-room').value, title: document.getElementById('wo-title').value, priority: document.getElementById('wo-prio').value, vendor: document.getElementById('wo-vendor').value, cost: document.getElementById('wo-cost').value, notes: document.getElementById('wo-notes').value };
      var markOooEl = document.getElementById('wo-mark-ooo');
      if (we) { S.updateWorkOrder(we, wData); }
      else { wData.markRoomOoo = !!(markOooEl && markOooEl.checked); S.createWorkOrder(wData); S.setModule('maintenance'); }
      activeModal = null; renderAll(); showToast(we ? 'Work order updated.' : 'Work order created.', 'success'); return;
    }
    if (f.id === 'wo-update-form') { S.addWorkOrderUpdate(f.getAttribute('data-id'), document.getElementById('wo-update-text').value); renderAll(); showToast('Update added.', 'success'); return; }
    if (f.id === 'room-form') { S.addRoom({ propertyId: document.getElementById('rm-prop').value, number: document.getElementById('rm-num').value, type: document.getElementById('rm-type').value, status: document.getElementById('rm-status').value, stayType: document.getElementById('rm-stay').value, assignee: document.getElementById('rm-assign').value, note: document.getElementById('rm-note').value }); activeModal = null; renderAll(); showToast('Room added.', 'success'); return; }
    if (f.id === 'edit-room-form') { S.updateRoom(f.getAttribute('data-id'), { number: document.getElementById('erm-num').value, type: document.getElementById('erm-type').value, stayType: document.getElementById('erm-stay').value, assignee: document.getElementById('erm-assign').value, note: document.getElementById('erm-note').value, rush: document.getElementById('erm-rush').checked }); activeModal = null; renderAll(); showToast('Room saved.', 'success'); return; }
    if (f.id === 'supply-form') {
      var checked = Array.prototype.slice.call(f.querySelectorAll('input[name="sup-item"]:checked')).map(function (c) { return c.value; });
      var supWo = S.createSupplyRequest({ propertyId: document.getElementById('sup-prop').value, area: document.getElementById('sup-area').value, items: checked, note: document.getElementById('sup-note').value, urgent: document.getElementById('sup-urgent').checked });
      if (!supWo) { showToast('Pick at least one item or enter a note.'); return; }
      activeModal = null; renderAll(); showToast('Supply request sent to Maintenance & Admin!', 'success'); return;
    }
    if (f.id === 'dnr-form') { S.addDnrEntry({ guestName: document.getElementById('dnr-name').value, propertyId: document.getElementById('dnr-prop').value, reason: document.getElementById('dnr-reason').value }); activeModal = null; S.setModule('communications'); S.setCommTab('dnr'); renderAll(); showToast('Guest added to shared DNR list.', 'success'); return; }
    if (f.id === 'coaching-form') { var ce = f.getAttribute('data-edit-id'); var cp = { targetUserId: document.getElementById('cf-target').value, propertyId: document.getElementById('cf-prop').value, level: document.getElementById('cf-level').value, status: document.getElementById('cf-status').value, title: document.getElementById('cf-title').value, body: document.getElementById('cf-body').value }; if (ce) S.updateCoachingLog(ce, cp); else { S.createCoachingLog(cp); S.setModule('manager'); S.setManagerTab('coaching'); } activeModal = null; renderAll(); showToast('Coaching record saved.'); return; }
    if (f.id === 'coaching-comment-form') { S.addCoachingComment(f.getAttribute('data-id'), document.getElementById('coaching-comment-text').value); renderAll(); return; }
    if (f.id === 'coaching-tpl-form') { S.createCoachingTemplate({ label: document.getElementById('ctpl-label').value, level: document.getElementById('ctpl-level').value, defaultTitle: document.getElementById('ctpl-title').value, defaultBody: document.getElementById('ctpl-body').value }); renderOverlays(); return; }
    if (f.id === 'add-contact-form') { S.addContact(f.getAttribute('data-prop-id'), { label: document.getElementById('ct-label').value, phone: document.getElementById('ct-phone').value, role: document.getElementById('ct-role').value }); renderOverlays(); return; }
    if (f.id === 'pin-form') { handlePin(document.getElementById('pin-input').value); return; }
    if (f.id === 'property-form') { var pe = f.getAttribute('data-edit-id'), pp = { name: document.getElementById('ap-name').value, subtitle: document.getElementById('ap-sub').value, color: document.getElementById('ap-color').value }; if (pe) S.updateProperty(pe, pp); else S.addProperty(pp); activeModal = null; renderAll(); return; }
    if (f.id === 'user-form') { var ue = f.getAttribute('data-edit-id'), up = { name: document.getElementById('au-name').value, role: document.getElementById('au-role').value, pin: document.getElementById('au-pin').value, propertyId: document.getElementById('au-prop').value }; var ur = ue ? S.updateUser(ue, up) : S.addUser(up); if (!ur.ok) { document.getElementById('user-form-error').textContent = ur.error; return; } activeModal = null; renderAll(); showToast('Staff account saved.'); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { stopVoice(); if (lightboxState) lightboxState = null; else if (activeModal) activeModal = null; else if (activeDrawer) activeDrawer = null; renderOverlays(); }
  });

  renderAll();
})();
