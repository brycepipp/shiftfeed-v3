/* ShiftFeed 3.1 — Professional Hospitality Operations Seed Data (Zero Emoji Clutter) */
(function () {
  function isoHoursAgo(h) { return new Date(Date.now() - h * 3600 * 1000).toISOString(); }
  function isoOffset(daysAgo, hour, minute) {
    var d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(hour, minute || 0, 0, 0); return d.toISOString();
  }
  function dateOnlyOffset(daysFromNow) {
    var d = new Date(); d.setDate(d.getDate() + daysFromNow);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  var securitySnapSvg =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' +
        '<rect width="640" height="360" fill="#0F172A"/>' +
        '<rect x="0" y="210" width="640" height="150" fill="#1E293B"/>' +
        '<line x1="0" y1="210" x2="640" y2="210" stroke="#475569" stroke-width="2"/>' +
        '<line x1="140" y1="210" x2="40" y2="360" stroke="#EAB308" stroke-width="5" stroke-dasharray="18 10"/>' +
        '<line x1="360" y1="210" x2="360" y2="360" stroke="#EAB308" stroke-width="5"/>' +
        '<line x1="530" y1="210" x2="610" y2="360" stroke="#EAB308" stroke-width="5"/>' +
        '<rect x="85" y="185" width="190" height="72" rx="14" fill="#94A3B8"/>' +
        '<rect x="115" y="155" width="120" height="38" rx="10" fill="#CBD5E1"/>' +
        '<circle cx="132" cy="260" r="20" fill="#020617"/><circle cx="234" cy="260" r="20" fill="#020617"/>' +
        '<rect x="385" y="180" width="175" height="78" rx="10" fill="#475569"/>' +
        '<rect x="400" y="148" width="98" height="38" rx="8" fill="#64748B"/>' +
        '<circle cx="424" cy="260" r="20" fill="#020617"/><circle cx="525" cy="260" r="20" fill="#020617"/>' +
        '<circle cx="315" cy="222" r="24" fill="none" stroke="#EF4444" stroke-width="4" stroke-dasharray="7 5"/>' +
        '<rect x="18" y="18" width="320" height="34" rx="5" fill="#001F47" fill-opacity="0.9"/>' +
        '<text x="30" y="40" fill="#F8FAFC" font-family="monospace" font-size="13" font-weight="bold">CAM-04 SOUTH LOT  |  PLATE 7K-XM412</text>' +
        '<rect x="490" y="18" width="132" height="34" rx="5" fill="#B91C1C"/>' +
        '<text x="506" y="40" fill="#FFFFFF" font-family="monospace" font-size="12.5" font-weight="bold">DEMO SNAPSHOT</text>' +
        '<text x="20" y="340" fill="#CBD5E1" font-family="sans-serif" font-size="12.5">Sample attachment — click outside to close zoom</text>' +
      '</svg>'
    );

  window.ShiftFeedData = {
    properties: [
      {
        id: 'prop_bw', name: 'Best Western', short: 'BW', subtitle: 'Main Flagship • 68 Rooms', color: '#1D4ED8',
        contacts: [
          { id: 'ct_1', label: 'Non-Emergency Police', role: 'Dispatch', phone: '(208) 555-0140' },
          { id: 'ct_2', label: 'Valley HVAC & Plumbing', role: '24/7 Maintenance Vendor', phone: '(208) 555-0182' },
          { id: 'ct_3', label: 'Northstar Locksmith', role: 'Key & Door Service', phone: '(208) 555-0166' },
          { id: 'ct_4', label: 'cousin (Admin)', role: 'On-Call Admin', phone: '(208) 555-0191' },
          { id: 'ct_5', label: 'Tanna (Owner)', role: 'Ownership', phone: '(208) 555-0100' }
        ]
      },
      {
        id: 'prop_helgeson', name: 'The Helgeson', short: 'TH', subtitle: 'Historic Boutique • 34 Rooms', color: '#6D28D9',
        contacts: [
          { id: 'ct_6', label: 'Non-Emergency Police', role: 'Dispatch', phone: '(208) 555-0140' },
          { id: 'ct_7', label: 'Valley Heating (Boiler)', role: 'Priority Vendor', phone: '(208) 555-0182' },
          { id: 'ct_8', label: 'cousin (Admin)', role: 'On-Call Admin', phone: '(208) 555-0191' },
          { id: 'ct_9', label: 'Tanna (Owner)', role: 'Ownership', phone: '(208) 555-0100' }
        ]
      },
      {
        id: 'prop_kamiah', name: 'Kamiah Hotel', short: 'KH', subtitle: 'Kamiah, ID • 28 Rooms', color: '#047857',
        contacts: [
          { id: 'ct_10', label: 'Kamiah City Dispatch', role: 'Non-Emergency', phone: '(208) 555-0124' },
          { id: 'ct_11', label: 'Clearwater Plumbing', role: 'Maintenance Vendor', phone: '(208) 555-0177' },
          { id: 'ct_12', label: 'cousin (Admin)', role: 'On-Call Admin', phone: '(208) 555-0191' },
          { id: 'ct_13', label: 'Tanna (Owner)', role: 'Ownership', phone: '(208) 555-0100' }
        ]
      }
    ],

    users: [
      { id: 'u_tanna', name: 'Tanna', role: 'Owner', isOwner: true, isAdmin: true, pin: '0000', avatar: 'T', color: '#002D62', propertyId: 'all' },
      { id: 'u_cousin', name: 'cousin', role: 'Admin', isOwner: false, isAdmin: true, pin: '1234', avatar: 'C', color: '#1D4ED8', propertyId: 'all' },
      { id: 'u_sarah', name: 'Sarah M.', role: 'Front Desk (Day)', isOwner: false, isAdmin: false, pin: '1111', avatar: 'SM', color: '#2563EB', propertyId: 'prop_bw' },
      { id: 'u_marcus', name: 'Marcus T.', role: 'Front Desk (Evening)', isOwner: false, isAdmin: false, pin: '2222', avatar: 'MT', color: '#B45309', propertyId: 'prop_bw' },
      { id: 'u_elena', name: 'Elena R.', role: 'Night Audit', isOwner: false, isAdmin: false, pin: '3333', avatar: 'ER', color: '#4338CA', propertyId: 'prop_bw' },
      { id: 'u_rosa', name: 'Rosa G.', role: 'Housekeeping Lead', isOwner: false, isAdmin: false, pin: '6666', avatar: 'RG', color: '#0F766E', propertyId: 'prop_bw' },
      { id: 'u_maria', name: 'Maria L.', role: 'Housekeeping', isOwner: false, isAdmin: false, pin: '7777', avatar: 'ML', color: '#0D9488', propertyId: 'prop_bw' },
      { id: 'u_diane', name: 'Diane K.', role: 'Front Desk', isOwner: false, isAdmin: false, pin: '4444', avatar: 'DK', color: '#6D28D9', propertyId: 'prop_helgeson' },
      { id: 'u_carla', name: 'Carla M.', role: 'Housekeeping', isOwner: false, isAdmin: false, pin: '9999', avatar: 'CM', color: '#7C3AED', propertyId: 'prop_helgeson' },
      { id: 'u_trevor', name: 'Trevor B.', role: 'Front Desk', isOwner: false, isAdmin: false, pin: '5555', avatar: 'TB', color: '#047857', propertyId: 'prop_kamiah' },
      { id: 'u_hannah', name: 'Hannah P.', role: 'Housekeeping', isOwner: false, isAdmin: false, pin: '8888', avatar: 'HP', color: '#059669', propertyId: 'prop_kamiah' }
    ],

    severities: {
      critical:  { key: 'critical',  label: 'Critical',        short: 'Critical',        rank: 4 },
      per_tanna: { key: 'per_tanna', label: 'Owner Directive', short: 'Owner Directive', rank: 3 },
      followup:  { key: 'followup',  label: 'Follow-Up',       short: 'Follow-Up',       rank: 2 },
      fyi:       { key: 'fyi',       label: 'FYI',             short: 'FYI',             rank: 1 }
    },

    statuses: {
      open:        { key: 'open',        label: 'Open' },
      in_progress: { key: 'in_progress', label: 'In Progress' },
      resolved:    { key: 'resolved',    label: 'Resolved' }
    },

    categories: [
      'Security / Police', 'Guest Issue', 'Maintenance', 'Billing / Folio',
      'VIP / Special Request', 'Lost & Found', 'Housekeeping', 'Shift Handoff', 'Team Recognition'
    ],

    reactions: [
      { key: 'ack', label: 'Acknowledged' },
      { key: 'review', label: 'Reviewing' },
      { key: 'done', label: 'Completed' },
      { key: 'escalate', label: 'Escalated' }
    ],

    suggestedTags: ['parking-lot', 'police-report', 'maintenance', 'ooo-room', 'vip', 'owner-directive', 'late-checkout', 'lost-and-found', 'billing'],

    templates: [
      { id: 'blank', label: 'Blank Note', category: 'Shift Handoff', severity: 'fyi', title: '', body: '' },
      { id: 'directive', label: 'Owner Directive', category: 'Shift Handoff', severity: 'per_tanna', title: 'Per Tanna: ', body: 'Instruction: \nApplies to: \nEffective until: \nQuestions: Contact Tanna or Admin.' },
      { id: 'security', label: 'Security / Police', category: 'Security / Police', severity: 'critical', title: 'Security Incident — ', body: 'Parties involved: \nSummary: \nVehicle make/model/color: \nLicense plate: \nCamera & timestamp: \nOfficer / Case #: \nGuest notified: ' },
      { id: 'maintenance', label: 'Maintenance', category: 'Maintenance', severity: 'followup', title: 'Maintenance Issue — ', body: 'Room / Area: \nIssue: \nGuest relocated?: \nTemporary action: \nVendor notified: ' },
      { id: 'guest', label: 'Guest Issue', category: 'Guest Issue', severity: 'followup', title: 'Guest Issue — ', body: 'Guest & Room #: \nConcern: \nResolution / Comp: \nNext shift follow-up: ' },
      { id: 'lostfound', label: 'Lost & Found', category: 'Lost & Found', severity: 'fyi', title: 'Lost & Found — ', body: 'Item: \nFound location / staff: \nStored in: \nPossible guest / room: ' }
    ],

    /* Manager Panel — Staff Accountability & Coaching Log */
    coachingLevels: {
      note:     { key: 'note',     label: 'Reminder' },
      missed:   { key: 'missed',   label: 'Missed Catch-Up' },
      repeated: { key: 'repeated', label: 'Repeated Issue' }
    },
    coachingStatuses: {
      active:     { key: 'active',     label: 'Active' },
      monitoring: { key: 'monitoring', label: 'Monitoring' },
      resolved:   { key: 'resolved',   label: 'Resolved' }
    },
    coachingTemplates: [
      { id: 'ctpl_missed', label: 'Missed Shift Catch-Up', level: 'missed', defaultTitle: 'Did not review required shift catch-up notes', defaultBody: 'Shift worked: \nNotes missed: \nOperational impact: \nFollow-up discussion date: ' },
      { id: 'ctpl_handoff', label: 'Incomplete Handoff', level: 'note', defaultTitle: 'Incomplete incident or guest handoff note', defaultBody: 'Event on shift: \nMissing details: \nExpectation going forward: ' },
      { id: 'ctpl_repeat', label: 'Repeated Oversight', level: 'repeated', defaultTitle: 'Repeated shift handoff oversight', defaultBody: 'Previous reminder date: \nCurrent issue: \nAction plan / 1-on-1 meeting: ' }
    ],
    coachingLogs: [
      {
        id: 'cg_1', targetUserId: 'u_marcus', propertyId: 'prop_bw',
        title: 'Missed Room 214 OOO notice prior to evening guest call',
        body: 'The Room 214 AC maintenance entry was posted prior to clock-in. Reviewed expectation to open all Catch-Up entries at shift start before selling inventory.',
        level: 'missed', status: 'monitoring', authorId: 'u_tanna', createdAt: isoHoursAgo(5),
        comments: [{ id: 'cc_1', authorId: 'u_tanna', createdAt: isoHoursAgo(3), text: 'Admin to walk evening shift through The Book binder view tomorrow.' }]
      },
      {
        id: 'cg_2', targetUserId: 'u_elena', propertyId: 'prop_bw',
        title: 'Pending review on South Lot hit-and-run report',
        body: 'Critical security entry remains unread for Night Audit. Flagged for follow-up at next shift start.',
        level: 'note', status: 'active', authorId: 'u_tanna', createdAt: isoHoursAgo(8),
        comments: []
      }
    ],

    /* Housekeeping Rooms & Bilingual Labels */
    housekeepingStatuses: {
      clean:       { key: 'clean',       label: 'Clean' },
      dirty:       { key: 'dirty',       label: 'Dirty' },
      in_progress: { key: 'in_progress', label: 'Cleaning' },
      inspecting:  { key: 'inspecting',  label: 'Inspecting' },
      dnd:         { key: 'dnd',         label: 'Do Not Disturb' },
      ooo:         { key: 'ooo',         label: 'Out of Order' }
    },
    hkI18n: {
      en: {
        clean: 'Clean', dirty: 'Dirty', in_progress: 'Cleaning', inspecting: 'Inspecting', dnd: 'DND', ooo: 'Out of Order',
        startClean: 'Start Cleaning', sendInspect: 'Send to Inspect', markClean: 'Mark Clean', markDirty: 'Mark Dirty',
        dndBtn: 'DND', rushBadge: 'Rush / Early Arrival', flagRush: 'Flag Rush', clearRush: 'Clear Rush',
        lostFound: 'Lost & Found', maint: 'Maintenance', edit: 'Edit',
        myRooms: 'My Rooms', allRooms: 'All Rooms', allFloors: 'All Floors',
        supplies: 'Restock / Supplies', printSheet: 'Print Sheet', newDay: 'Start New Day',
        boardTitle: 'Live Room Status Board',
        boardSub: 'One-tap status updates, dynamic per-hotel staff assignments, printable cart sheets, and direct Maintenance & Lost & Found links.'
      },
      es: {
        clean: 'Limpia', dirty: 'Sucia', in_progress: 'Limpiando', inspecting: 'Inspección', dnd: 'No Molestar', ooo: 'Fuera de Servicio',
        startClean: 'Empezar', sendInspect: 'A Inspección', markClean: 'Marcar Limpia', markDirty: 'Marcar Sucia',
        dndBtn: 'No Molestar', rushBadge: 'Urgente / Llegada', flagRush: 'Urgente', clearRush: 'Quitar Urgente',
        lostFound: 'Objetos Perdidos', maint: 'Mantenimiento', edit: 'Editar',
        myRooms: 'Mis Cuartos', allRooms: 'Todos los Cuartos', allFloors: 'Todos los Pisos',
        supplies: 'Suministros', printSheet: 'Imprimir Hoja', newDay: 'Nuevo Día',
        boardTitle: 'Tablero de Limpieza en Vivo',
        boardSub: 'Actualizaciones en un toque, asignación por hotel, hoja imprimible y reportes directos de mantenimiento y objetos perdidos.'
      }
    },
    supplyItems: ['Bath Towels', 'Hand Towels / Washcloths', 'Bed Sheets & Pillowcases', 'Soap / Shampoo Amenities', 'Toilet Paper & Tissues', 'Coffee / Cups / Napkins', 'Trash Bags & Cleaning Spray'],
    rooms: [
      { id: 'rm_bw_101', propertyId: 'prop_bw', number: '101', type: 'Double Queen', status: 'clean', stayType: 'Vacant', assignee: 'Rosa G.', rush: false, note: 'Inspected and ready for check-in.' },
      { id: 'rm_bw_102', propertyId: 'prop_bw', number: '102', type: 'King Suite', status: 'dirty', stayType: 'Checkout', assignee: 'Maria L.', rush: true, note: 'Early arrival requested for 1:30 PM.' },
      { id: 'rm_bw_103', propertyId: 'prop_bw', number: '103', type: 'Double Queen', status: 'in_progress', stayType: 'Checkout', assignee: 'Rosa G.', rush: false, note: 'Linens stripped, bathroom underway.' },
      { id: 'rm_bw_104', propertyId: 'prop_bw', number: '104', type: 'King ADA', status: 'inspecting', stayType: 'Checkout', assignee: 'Rosa G.', rush: true, note: 'Awaiting final supervisor check.' },
      { id: 'rm_bw_204', propertyId: 'prop_bw', number: '204', type: 'King Standard', status: 'dnd', stayType: 'Stayover', assignee: 'Maria L.', rush: false, note: 'DND sign posted at 10:15 AM — extra towels requested.' },
      { id: 'rm_bw_214', propertyId: 'prop_bw', number: '214', type: 'King Standard', status: 'ooo', stayType: 'OOO', assignee: 'Unassigned', rush: false, note: 'Held for PTAC blower fan noise — WO #201.' },
      { id: 'rm_bw_218', propertyId: 'prop_bw', number: '218', type: 'King Standard', status: 'clean', stayType: 'Stayover', assignee: 'Maria L.', rush: false, note: 'Relocated guest from Room 214.' },
      { id: 'rm_bw_301', propertyId: 'prop_bw', number: '301', type: 'Bridal King', status: 'dirty', stayType: 'Early Arrival', assignee: 'Rosa G.', rush: true, note: 'Johnson wedding block — welcome bag after clean.' },
      { id: 'rm_bw_302', propertyId: 'prop_bw', number: '302', type: 'Double Queen', status: 'clean', stayType: 'Vacant', assignee: 'Maria L.', rush: false, note: 'Johnson wedding block.' },
      { id: 'rm_bw_305', propertyId: 'prop_bw', number: '305', type: 'Double Queen', status: 'dirty', stayType: 'Checkout', assignee: 'Unassigned', rush: false, note: 'Slow drain reported — see maintenance.' },
      { id: 'rm_th_101', propertyId: 'prop_helgeson', number: '101', type: 'Historic Queen', status: 'clean', stayType: 'Vacant', assignee: 'Carla M.', rush: false, note: '' },
      { id: 'rm_th_204', propertyId: 'prop_helgeson', number: '204', type: 'Boutique King', status: 'dirty', stayType: 'Checkout', assignee: 'Carla M.', rush: false, note: '' },
      { id: 'rm_th_302', propertyId: 'prop_helgeson', number: '302', type: 'Corner Suite', status: 'inspecting', stayType: 'Early Arrival', assignee: 'Carla M.', rush: true, note: 'VIP anniversary basket approved.' },
      { id: 'rm_kh_105', propertyId: 'prop_kamiah', number: '105', type: 'River Queen', status: 'clean', stayType: 'Stayover', assignee: 'Hannah P.', rush: false, note: 'Fishing guide group.' },
      { id: 'rm_kh_108', propertyId: 'prop_kamiah', number: '108', type: 'King Standard', status: 'dirty', stayType: 'Checkout', assignee: 'Unassigned', rush: false, note: 'Verify extension billing before turning.' },
      { id: 'rm_kh_110', propertyId: 'prop_kamiah', number: '110', type: 'Double Queen', status: 'clean', stayType: 'Vacant', assignee: 'Hannah P.', rush: false, note: '' }
    ],

    /* Shift Scheduling (7-day roster × 4 shifts including Housekeeping) */
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    shiftSlots: [
      { key: 'morning',      label: 'Morning',      hours: '7:00 AM – 3:00 PM', len: 8 },
      { key: 'evening',      label: 'Evening',      hours: '3:00 PM – 11:00 PM', len: 8 },
      { key: 'night',        label: 'Night Audit',  hours: '11:00 PM – 7:00 AM', len: 8 },
      { key: 'housekeeping', label: 'Housekeeping', hours: '8:30 AM – 4:30 PM', len: 8 }
    ],
    schedules: {
      prop_bw: {
        morning:      ['u_sarah', 'u_sarah', 'u_sarah', 'u_sarah', 'u_sarah', 'u_cousin', ''],
        evening:      ['u_marcus', 'u_marcus', 'u_marcus', 'u_marcus', '', 'u_marcus', 'u_sarah'],
        night:        ['u_elena', 'u_elena', 'u_elena', 'u_elena', 'u_elena', 'u_elena', 'u_elena'],
        housekeeping: ['u_rosa', 'u_rosa', 'u_maria', 'u_rosa', 'u_maria', 'u_rosa', '']
      },
      prop_helgeson: {
        morning:      ['u_diane', 'u_diane', 'u_diane', 'u_diane', 'u_diane', 'u_cousin', 'u_diane'],
        evening:      ['u_cousin', 'u_diane', 'u_cousin', 'u_diane', 'u_diane', '', 'u_cousin'],
        night:        ['u_elena', 'u_elena', 'u_elena', 'u_elena', 'u_elena', 'u_elena', 'u_elena'],
        housekeeping: ['u_carla', 'u_carla', 'u_carla', 'u_carla', 'u_carla', 'u_carla', '']
      },
      prop_kamiah: {
        morning:      ['u_trevor', 'u_trevor', 'u_trevor', 'u_trevor', 'u_trevor', 'u_trevor', ''],
        evening:      ['u_trevor', 'u_cousin', 'u_trevor', 'u_cousin', 'u_trevor', 'u_cousin', 'u_trevor'],
        night:        ['u_cousin', 'u_trevor', 'u_cousin', 'u_trevor', 'u_cousin', 'u_trevor', 'u_cousin'],
        housekeeping: ['u_hannah', 'u_hannah', 'u_hannah', 'u_hannah', 'u_hannah', 'u_hannah', '']
      }
    },

    /* Maintenance Work Orders (with Cost, Photos, and Update Log) */
    workOrders: [
      { id: 'wo_201', propertyId: 'prop_bw', room: '214', title: 'PTAC blower fan rattling loudly', priority: 'High', status: 'open', vendor: 'Valley HVAC', cost: '$185.00 est.', reportedBy: 'Marcus T.', createdAt: isoHoursAgo(2), notes: 'Room held OOO in PMS. Guest moved to Room 218. Inspect fan bearing tomorrow morning.', attachments: [], updates: [{ id: 'wou_1', author: 'cousin', at: isoHoursAgo(1.5), text: 'Called Valley HVAC — technician confirmed arrival 9:00 AM.' }] },
      { id: 'wo_202', propertyId: 'prop_bw', room: 'Lobby', title: 'South entrance sliding door sensor intermittent', priority: 'High', status: 'in_progress', vendor: 'Northstar Door Co.', cost: '$320.00 est.', reportedBy: 'cousin', createdAt: isoOffset(3, 16, 15), notes: 'Part on order. Reset wall switch if door sticks half-open.', attachments: [], updates: [] },
      { id: 'wo_203', propertyId: 'prop_bw', room: '305', title: 'Slow bathroom sink drain', priority: 'Normal', status: 'open', vendor: 'In-House', cost: '', reportedBy: 'Rosa G.', createdAt: isoHoursAgo(9), notes: 'Reported during morning checkout strip.', attachments: [], updates: [] },
      { id: 'wo_204', propertyId: 'prop_helgeson', room: 'Mechanical', title: 'Boiler pressure gauge oscillating 14–19 PSI', priority: 'High', status: 'in_progress', vendor: 'Valley Heating', cost: '$240.00 est.', reportedBy: 'cousin', createdAt: isoHoursAgo(6), notes: 'Technician scheduled tomorrow 9–11 AM. Log reading once per shift.', attachments: [], updates: [] },
      { id: 'wo_205', propertyId: 'prop_kamiah', room: 'Hallway', title: 'Ice machine water filter due for replacement', priority: 'Low', status: 'completed', vendor: 'Clearwater Plumbing', cost: '$65.00', reportedBy: 'Trevor B.', createdAt: isoOffset(2, 11, 0), notes: 'Filter swapped and flushed. Normal production restored.', attachments: [], updates: [] }
    ],

    /* Shared Do Not Rent (DNR) Registry — Visible Across ALL 3 Properties */
    dnrList: [
      { id: 'dnr_1', guestName: 'Kyle Henderson', propertyId: 'prop_bw', dateAdded: dateOnlyOffset(-18), addedBy: 'Tanna', reason: 'Extensive bathroom tile damage and refusal to vacate after noise warnings. Police escorted off property.', active: true },
      { id: 'dnr_2', guestName: 'Brenda Vance', propertyId: 'prop_helgeson', dateAdded: dateOnlyOffset(-42), addedBy: 'cousin', reason: 'Unresolved chargeback dispute totaling $412 across two weekend stays. Do not extend credit or cash rentals.', active: true },
      { id: 'dnr_3', guestName: 'Derek Shaw', propertyId: 'prop_kamiah', dateAdded: dateOnlyOffset(-7), addedBy: 'Trevor B.', reason: 'Repeated smoking inside non-smoking Room 108 and hostile behavior toward front desk staff.', active: true }
    ],

    /* Quick 4-Item Shift-Close Checklist (Inside The Book) */
    shiftChecklistItems: [
      'Reviewed Catch-Up notes & Owner Directives',
      'Cash drawer & terminal batch balanced',
      'Master keys, radio & lobby doors checked',
      'Urgent housekeeping / maintenance handed off'
    ],

    /* Shift Communication Logs (Clean Professional Copy — Zero Emojis) */
    logs: [
      {
        id: 'log_1001', propertyId: 'prop_bw',
        title: 'Parking Lot Hit & Run — South Entrance (Plate 7K-XM412)',
        body: 'At approximately 1:42 PM, a silver mid-size SUV clipped the rear driver-side bumper of a parked dark blue Ford F-150 near the south entrance.\n\n• License Plate: 7K-XM412 (Idaho)\n• Guest: David Miller, Room 204\n• Camera Reference: CAM-04, timestamp 13:40–13:46\n• Direction of Travel: Left onto Main Street northbound\n\nClip saved to front-desk USB drive labeled "CAM04 Hit & Run". Keep pinned until police finalize the report. @cousin @Tanna',
        severity: 'critical', status: 'in_progress', category: 'Security / Police', tags: ['hit-and-run', 'parking-lot', 'police-report'],
        room: '204', shift: 'Morning (7–3)', authorId: 'u_sarah', createdAt: isoHoursAgo(5), pinned: true, archived: false, reminderDate: '',
        attachments: [{ name: 'CAM-04_SouthLot_1342.svg', dataUrl: securitySnapSvg }],
        reactions: { ack: ['u_cousin', 'u_tanna'], review: ['u_tanna'] },
        readBy: ['u_sarah', 'u_marcus', 'u_cousin'],
        comments: [
          { id: 'c_1001_1', authorId: 'u_marcus', createdAt: isoHoursAgo(3), shift: 'Evening (3–11)', text: 'Officer Jenkins stopped by during the evening shift. Provided plate 7K-XM412, witness summary, and camera timestamp. Police Case #26-4419.' },
          { id: 'c_1001_2', authorId: 'u_cousin', createdAt: isoHoursAgo(2), shift: 'Evening (3–11)', text: 'Well documented. Guest in Room 204 confirmed satisfaction with response time.' }
        ],
        editHistory: [{ editedAt: isoHoursAgo(4.5), editedBy: 'Sarah M.', note: 'Updated details (added USB clip label and room #204)', beforeTitle: 'Parking Lot Hit & Run — South Entrance', beforeBody: 'Silver SUV clipped parked blue F-150 near south entrance. Plate 7K-XM412.' }]
      },
      {
        id: 'log_1002', propertyId: 'prop_bw',
        title: 'Room 214 AC Unit Rattling — Guest Moved to 218',
        body: 'Guest reported a loud metallic rattle when the PTAC fan cycles on. Relocated guest to Room 218 (same King layout) and waived parking for tonight.\n\nRoom 214 is held Out of Order until Valley HVAC inspects the blower fan. Do not sell tonight.',
        severity: 'followup', status: 'open', category: 'Maintenance', tags: ['ooo-room', 'maintenance'],
        room: '214', shift: 'Evening (3–11)', authorId: 'u_marcus', createdAt: isoHoursAgo(2), pinned: false, archived: false, reminderDate: '',
        attachments: [], reactions: { review: ['u_cousin'] }, readBy: ['u_marcus', 'u_sarah'], comments: [], editHistory: []
      },
      {
        id: 'log_1004', propertyId: 'prop_bw',
        title: 'Lost & Found: Blue iPad Recovered in Breakfast Area',
        body: 'Housekeeping located a locked blue iPad in a clear case on the corner booth after breakfast service. Tagged L&F #148 and placed in the front-desk safe. Verify lock-screen image or serial digits before releasing.',
        severity: 'fyi', status: 'open', category: 'Lost & Found', tags: ['lost-and-found'],
        room: 'Lobby', shift: 'Morning (7–3)', authorId: 'u_sarah', createdAt: isoHoursAgo(11), pinned: false, archived: false, reminderDate: '',
        attachments: [], reactions: { ack: ['u_cousin'] }, readBy: ['u_sarah', 'u_cousin', 'u_tanna'], comments: [], editHistory: []
      },
      {
        id: 'log_1006', propertyId: 'prop_bw',
        title: 'South Entrance Automatic Door Sensor Intermittent',
        body: 'Sliding door stalls partially open during high wind gusts. Reset via interior wall toggle switch if encountered. Vendor service scheduled.',
        severity: 'critical', status: 'open', category: 'Maintenance', tags: ['maintenance'],
        room: 'Lobby', shift: 'Evening (3–11)', authorId: 'u_cousin', createdAt: isoOffset(3, 16, 15), pinned: false, archived: false, reminderDate: '',
        attachments: [], reactions: {}, readBy: ['u_cousin', 'u_sarah', 'u_tanna'], comments: [], editHistory: []
      },
      {
        id: 'log_1003', propertyId: 'prop_bw',
        title: 'Johnson Wedding Block (12 Rooms) — Welcome Bags Staged',
        body: 'Twelve rooms arriving under the Johnson-Reed wedding block. Welcome bags labeled "J/R" are staged in the back office. Confirm 2:00 PM shuttle departure at check-in.',
        severity: 'followup', status: 'open', category: 'VIP / Special Request', tags: ['vip'],
        room: '301-312', shift: 'Morning (7–3)', authorId: 'u_cousin', createdAt: isoOffset(2, 10, 20), pinned: false, archived: false, reminderDate: dateOnlyOffset(2),
        attachments: [], reactions: { ack: ['u_sarah', 'u_marcus'] }, readBy: ['u_cousin', 'u_sarah', 'u_tanna'], comments: [], editHistory: []
      },
      {
        id: 'log_1007', propertyId: 'prop_bw',
        title: 'Per Tanna: Verify Photo ID on All Cash & Debit Extensions',
        body: 'Standing policy: Whenever a guest extends a stay using cash or a debit card, re-verify government photo ID and capture a fresh incidental authorization before re-keying the room.',
        severity: 'per_tanna', status: 'open', category: 'Billing / Folio', tags: ['owner-directive', 'billing'],
        room: 'Front Desk', shift: 'Morning (7–3)', authorId: 'u_tanna', createdAt: isoOffset(9, 10, 0), pinned: true, archived: false, reminderDate: '',
        attachments: [], reactions: { ack: ['u_tanna', 'u_cousin'] }, readBy: ['u_tanna', 'u_cousin', 'u_sarah'], comments: [], editHistory: []
      },
      {
        id: 'log_1008', propertyId: 'prop_bw',
        title: 'Fire Panel False Alarm — Cleared by Technician (10 Days Ago)',
        body: 'Zone 2 smoke sensor triggered by hallway drywall dust. Fire department inspected and cleared the property. Older than 7 days, so automatically excluded from Catch-Up while retained in records.',
        severity: 'critical', status: 'resolved', category: 'Security / Police', tags: ['maintenance'],
        room: '2nd Floor', shift: 'Evening (3–11)', authorId: 'u_sarah', createdAt: isoOffset(10, 19, 30), pinned: false, archived: false, reminderDate: '',
        attachments: [], reactions: { done: ['u_cousin', 'u_tanna'] }, readBy: ['u_sarah', 'u_cousin'], comments: [], editHistory: []
      },
      {
        id: 'log_2001', propertyId: 'prop_helgeson',
        title: 'Boiler Room Pressure Gauge Fluctuating (14–19 PSI)',
        body: 'Main hot water boiler gauge bounced between 14 and 19 PSI during morning rounds (normal operating point is 15). Valley Heating scheduled 9–11 AM tomorrow. Record reading once per shift.',
        severity: 'critical', status: 'in_progress', category: 'Maintenance', tags: ['maintenance'],
        room: 'Mechanical', shift: 'Morning (7–3)', authorId: 'u_cousin', createdAt: isoHoursAgo(6), pinned: true, archived: false, reminderDate: '',
        attachments: [], reactions: { review: ['u_tanna'] }, readBy: ['u_cousin', 'u_tanna'],
        comments: [{ id: 'c_2001_1', authorId: 'u_tanna', createdAt: isoHoursAgo(4), shift: 'Morning (7–3)', text: 'Please route the Valley Heating invoice directly to ownership email upon completion.' }],
        editHistory: []
      },
      {
        id: 'log_2003', propertyId: 'prop_helgeson',
        title: 'Per Tanna: Historic Lobby Fireplace Shutdown Protocol',
        body: 'Standing policy: Keep glass fireplace screen latched during operation and shut down gas valve at 9:30 PM nightly prior to Night Audit transition.',
        severity: 'per_tanna', status: 'open', category: 'Shift Handoff', tags: ['owner-directive'],
        room: 'Lobby', shift: 'Morning (7–3)', authorId: 'u_tanna', createdAt: isoOffset(6, 11, 0), pinned: true, archived: false, reminderDate: '',
        attachments: [], reactions: { ack: ['u_tanna'] }, readBy: ['u_tanna', 'u_cousin'], comments: [], editHistory: []
      },
      {
        id: 'log_2002', propertyId: 'prop_helgeson',
        title: 'VIP Guest Anniversary Setup — Room 302',
        body: 'Returning 20th-anniversary guests arriving Friday. Place complimentary sparkling cider and welcome card in Room 302 prior to 3:00 PM check-in.',
        severity: 'followup', status: 'open', category: 'VIP / Special Request', tags: ['vip'],
        room: '302', shift: 'Evening (3–11)', authorId: 'u_tanna', createdAt: isoOffset(2, 15, 0), pinned: false, archived: false, reminderDate: dateOnlyOffset(3),
        attachments: [], reactions: {}, readBy: ['u_tanna', 'u_cousin', 'u_diane'], comments: [], editHistory: []
      },
      {
        id: 'log_3001', propertyId: 'prop_kamiah',
        title: 'Fishing Guide Group — Early 5:30 AM Coffee & Grab-n-Go',
        body: 'Four occupied rooms requested hot coffee and grab-and-go breakfast bags staged by 5:30 AM before river launch.',
        severity: 'fyi', status: 'open', category: 'VIP / Special Request', tags: ['vip'],
        room: '105', shift: 'Evening (3–11)', authorId: 'u_cousin', createdAt: isoHoursAgo(4), pinned: false, archived: false, reminderDate: dateOnlyOffset(1),
        attachments: [], reactions: { ack: ['u_tanna'] }, readBy: ['u_cousin', 'u_trevor'], comments: [], editHistory: []
      },
      {
        id: 'log_3002', propertyId: 'prop_kamiah',
        title: 'Declined Card on Extended Stay — Room 108',
        body: 'Two-night extension declined on card on file. Voicemail left and courtesy notice delivered requesting desk visit before noon.',
        severity: 'followup', status: 'open', category: 'Billing / Folio', tags: ['billing'],
        room: '108', shift: 'Night Audit (11–7)', authorId: 'u_trevor', createdAt: isoHoursAgo(10), pinned: false, archived: false, reminderDate: '',
        attachments: [], reactions: { review: ['u_cousin', 'u_tanna'] }, readBy: ['u_trevor'], comments: [], editHistory: []
      },
      {
        id: 'log_3003', propertyId: 'prop_kamiah',
        title: 'Per Tanna: Lock Boat Trailer Side Gate at 10:00 PM',
        body: 'Standing policy: Verify padlock on boat trailer lot gate nightly at 10:00 PM. Guests departing before dawn may check out the gate key at the front desk.',
        severity: 'per_tanna', status: 'open', category: 'Security / Police', tags: ['owner-directive', 'parking-lot'],
        room: 'Parking Lot', shift: 'Evening (3–11)', authorId: 'u_tanna', createdAt: isoOffset(4, 15, 0), pinned: true, archived: false, reminderDate: '',
        attachments: [], reactions: { ack: ['u_tanna'] }, readBy: ['u_tanna', 'u_cousin'], comments: [], editHistory: []
      }
    ],

    /* ===== Access & Feeds Customization Definitions (Manager Panel) ===== */
    moduleDefs: [
      { key: 'book',         label: 'The Book',           desc: 'Date-tab binder view for daily shift logs' },
      { key: 'feed',         label: 'Shift Feed',         desc: 'Searchable stream, KPI cards & filters' },
      { key: 'upcoming',     label: 'Reminders',          desc: 'Scheduled follow-ups & VIP arrivals' },
      { key: 'rooms',        label: 'Room History',       desc: 'Chronological notes grouped by room #' },
      { key: 'dnr',          label: 'DNR List',           desc: 'Shared Do Not Rent registry across all 3 hotels' },
      { key: 'housekeeping', label: 'Housekeeping Board', desc: 'Live room status board & 1-tap cleaning flow' },
      { key: 'scheduling',   label: 'Shift Scheduling',   desc: 'Weekly front-desk, audit & HK roster' },
      { key: 'maintenance',  label: 'Maintenance Queue',  desc: 'Work orders, supply requests & repair photos' },
      { key: 'manager',      label: 'Manager Panel',      desc: 'Compliance audit, coaching log & access controls' }
    ],
    capDefs: [
      { key: 'allProperties',    label: 'All-Property Access',       desc: 'Switch freely between all managed hotels' },
      { key: 'viewReadReceipts', label: 'View Read Receipts',        desc: 'See who has and has not read shift entries' },
      { key: 'editSchedule',     label: 'Edit Weekly Schedule',      desc: 'Assign or swap staff shifts on the roster' },
      { key: 'manageRooms',      label: 'Manage Housekeeping Board', desc: 'Assign cleaners, delete rooms & start new day' }
    ],
    feedDefs: [
      { key: 'frontDeskNotes',     label: 'Front Desk Notes (Last 24h)',     desc: 'Routine FYI & Follow-Up handoff entries' },
      { key: 'maintenanceTickets', label: 'Maintenance & Supply Tickets',    desc: 'Push open work orders & restock requests to Catch-Up' },
      { key: 'rushRooms',          label: 'Rush / Early-Arrival Rooms Ready', desc: 'Show live alert & banner when a Rush room turns Clean' },
      { key: 'hkDirectives',       label: 'Housekeeping Directives & Notes', desc: 'Housekeeping-category log notes in Catch-Up' },
      { key: 'cleanRooms',         label: 'Routine Clean Room Updates',      desc: 'Every standard room flip to Clean (off by default)' }
    ],

    /* ===== Patch Notes & Version History (v1.0 -> v3.1) ===== */
    patchNotes: [
      {
        version: '3.1',
        badge: 'Latest',
        title: 'Housekeeping Overhaul, Ops Sync & Custom Access',
        summary: 'Major housekeeping upgrade, automatic cross-module syncing between rooms and maintenance, shared DNR registry, full per-employee access and Catch-Up feed customization, and this version history menu.',
        changes: [
          'Housekeeping 1-tap workflow: Start Cleaning -> Send to Inspect -> Mark Clean, plus Do Not Disturb (DND) status and fixed In Progress KPI filtering.',
          'Real per-hotel cleaner accounts (Maria L. 7777, Hannah P. 8888, Carla M. 9999) that auto-land on My Rooms; Lead account Rosa G. (6666).',
          'Added EN / ES language toggle, Floor/Staff/Search filters, Edit Room modal, Restock / Supplies request modal, 1-click Lost & Found pre-fill, printable attendant cart sheet, and Start New Day reset.',
          'Cross-module sync: marking a room Out of Order prompts a Maintenance Work Order; completing an OOO ticket prompts flipping the room back to Dirty; marking a Rush room Clean posts a live Rush Room Ready banner.',
          'Added shared 3-hotel DNR List tab, inline Book search, collapsible 4-item Shift-Close Checklist, clickable Maintenance Work Order drawer (cost, photos, updates), locked Scheduling (View Only + 4th Housekeeping row + inline hotel picker), Author/Admin edit guard on notes, Compliance role filter, and hotel selector inside Contacts.',
          'Manager Panel -> Access & Feeds: Owner and Admin can toggle every employee\'s visible tabs/modules, special permissions, and Catch-Up notification feeds (route maintenance/supply tickets straight to cousin, control Rush/Clean room alerts, apply 1-click role presets, and preview as any user).',
          'Top-left menu icon now opens this full Patch Notes & Version History dialog.'
        ]
      },
      {
        version: '3.0',
        badge: 'Suite Release',
        title: 'ShiftFeed Hospitality Operations Suite',
        summary: 'Redesigned ShiftFeed into a clean, corporate hospitality suite connecting communications, housekeeping, scheduling, maintenance, and management inside one cohesive shell.',
        changes: [
          'New Royal Navy and Royal Blue professional layout with inline SVG icons and zero emoji clutter.',
          'Adopted Concept 1 interlocking "S" ShiftFeed logo with the Workspace Module Switcher dropdown directly underneath.',
          'Added Housekeeping Board, Weekly Shift Scheduling (auto hours + open-shift alerts), and Maintenance Work Order queue.',
          'Added right-side Live Operations Rail showing Room Readiness %, active tickets, shift gaps, priority alerts, and key contacts.',
          'Renamed Tanna\'s Grudge Book to the executive Manager Panel (Owner & Admin restricted) with portfolio overview, compliance, coaching log, and team administration.'
        ]
      },
      {
        version: '2.1',
        badge: 'Rebrand',
        title: 'The Book, Smart Catch-Up & ShiftFeed Rebrand',
        summary: 'Rebranded DeskBook to ShiftFeed, introduced the binder-style Book view for non-technical staff, and locked down multi-hotel privacy and catch-up rules.',
        changes: [
          'Added The Book as the default landing tab with left-side date tabs modeled after the physical front-desk binder.',
          'Strict hotel isolation: front-desk staff only see their assigned hotel; only Owner and Admin see all properties.',
          'Read receipts restricted strictly to Owner and Admin; removed Mark All Seen and manual Mark as Read buttons so opening an entry marks it read automatically.',
          'Streamlined to exactly 4 severities with Smart Catch-Up rules: Follow-Up & FYI (24h), Critical (7d), and Owner Directives (auto-pinned until Admin removes, stays in Catch-Up until opened). Removed vacation mode.'
        ]
      },
      {
        version: '2.0',
        badge: 'Major Update',
        title: 'Multi-Property Ops, PIN Login & Owner Dashboard',
        summary: 'Expanded the prototype to manage multiple hotels simultaneously with individual staff PIN logins, compliance tracking, and richer incident documentation.',
        changes: [
          'Added multi-property support for Best Western, The Helgeson, and Kamiah Hotel, plus ability to add custom properties.',
          'Added 4-digit PIN account switching with Owner, Admin, and Front Desk roles (preserving literal username "cousin").',
          'Added Owner read-receipt compliance audit, private staff accountability log with reusable templates, and Google Sheets CSV export.',
          'Added photo attachments with zoom lightbox, browser voice dictation, printable PDF incident reports, scheduled Reminders, Room History, and Key Contacts.'
        ]
      },
      {
        version: '1.0',
        badge: 'Foundation',
        title: 'Original DeskBook Logbook Prototype',
        summary: 'The first digital replacement for the physical front-desk book, built around fast logging and shift-to-shift readability.',
        changes: [
          'Created the core digital shift logbook so incoming staff can read past incidents (such as license plates and police reports) without flipping through paper pages.',
          'Added severity levels, categories, custom personal tags, and status tracking (Open, In Progress, Resolved).',
          'Added follow-up comment threads under each entry, quick status acknowledgements, and date/keyword sorting and filtering.'
        ]
      }
    ]
  };
})();
