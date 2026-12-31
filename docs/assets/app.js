
/* ===== 01-utils.js ===== */
/* SAVELY 2 — socle : constantes, icônes, formats, utilitaires */
(function (S) {
  'use strict';

  S.APP_VERSION = '2.0.0';
  S.STORAGE_KEY = 'savely:v2';
  S.OLD_SUBS_KEY = 'savely_subs_v1';
  S.OLD_PURCHASES_KEY = 'savely_purchases_v1';
  S.DB_NAME = 'savely-media';
  S.DB_STORE = 'blobs';

  S.NAV = [
    { id: 'dashboard', label: 'Tableau de bord', short: 'Accueil', href: 'index.html', icon: 'home' },
    { id: 'subscriptions', label: 'Abonnements', short: 'Abos', href: 'abonnements.html', icon: 'repeat' },
    { id: 'purchases', label: 'Achats', short: 'Achats', href: 'achats.html', icon: 'shopping-bag' },
    { id: 'documents', label: 'Documents', short: 'Docs', href: 'documents.html', icon: 'file-text' },
    { id: 'warranties', label: 'Garanties & retours', short: 'Garanties', href: 'garanties.html', icon: 'shield' },
    { id: 'promotions', label: 'Promotions & économies', short: 'Promos', href: 'promotions.html', icon: 'tag' },
    { id: 'notifications', label: 'Notifications', short: 'Alertes', href: 'notifications.html', icon: 'bell' },
    { id: 'settings', label: 'Paramètres', short: 'Réglages', href: 'parametres.html', icon: 'settings' }
  ];

  S.PAGE_META = {
    dashboard: { title: 'Tableau de bord', heading: 'Tableau de bord', sub: 'Tes abonnements, achats et échéances en un coup d’œil.', eyebrow: 'Vue d’ensemble' },
    subscriptions: { title: 'Abonnements', heading: 'Abonnements', sub: 'Suis chaque prélèvement, son coût réel et sa prochaine échéance.', eyebrow: 'Chaque mois' },
    purchases: { title: 'Achats', heading: 'Achats', sub: 'Garde une trace claire de ce que tu as acheté, où et pour combien.', eyebrow: 'Mes dépenses' },
    documents: { title: 'Documents', heading: 'Tickets & factures', sub: 'Importe, range et retrouve tes justificatifs, même hors ligne.', eyebrow: 'Mes preuves' },
    warranties: { title: 'Garanties & retours', heading: 'Garanties & retours', sub: 'N’oublie plus une date limite de garantie ou de retour.', eyebrow: 'Sous surveillance' },
    promotions: { title: 'Promotions & économies', heading: 'Promotions & économies', sub: 'Repère les économies réelles et garde tes bons plans à portée.', eyebrow: 'Moins dépenser' },
    notifications: { title: 'Notifications', heading: 'Notifications', sub: 'Tous tes rappels utiles, réunis au même endroit.', eyebrow: 'Rappels' },
    settings: { title: 'Paramètres', heading: 'Paramètres', sub: 'Ton profil, tes rappels et tes données.', eyebrow: 'Mon application' }
  };

  S.SUB_CATEGORIES = ['Streaming', 'Musique', 'Sport', 'Jeux vidéo', 'Logiciels', 'Cloud', 'Télécom', 'Presse', 'Bien-être', 'Assurance', 'Alimentation', 'Autre'];
  S.PUR_CATEGORIES = ['Maison', 'Électronique', 'Vêtements', 'Santé', 'Loisirs', 'Alimentation', 'Transport', 'Beauté', 'Autre'];
  S.FREQUENCIES = {
    weekly: { label: 'Chaque semaine', unit: 'semaine', perMonth: 52 / 12, perYear: 52 },
    monthly: { label: 'Chaque mois', unit: 'mois', perMonth: 1, perYear: 12 },
    quarterly: { label: 'Chaque trimestre', unit: 'trimestre', perMonth: 4 / 12, perYear: 4 },
    semiannual: { label: 'Tous les 6 mois', unit: 'semestre', perMonth: 2 / 12, perYear: 2 },
    yearly: { label: 'Chaque année', unit: 'an', perMonth: 1 / 12, perYear: 1 }
  };
  S.SUB_STATUS = {
    active: { label: 'Actif', badge: 'badge-green' },
    paused: { label: 'En pause', badge: 'badge-amber' },
    cancelled: { label: 'Résilié', badge: 'badge-gray' }
  };

  S.CURRENCIES = [
    { code: 'EUR', symbol: '€', label: 'Euro (€)' },
    { code: 'USD', symbol: '$', label: 'Dollar américain ($)' },
    { code: 'GBP', symbol: '£', label: 'Livre sterling (£)' },
    { code: 'CHF', symbol: 'CHF', label: 'Franc suisse (CHF)' },
    { code: 'CAD', symbol: '$', label: 'Dollar canadien ($ CA)' },
    { code: 'XOF', symbol: 'FCFA', label: 'Franc CFA (FCFA)' }
  ];

  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-7h5v7"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'hard-drive': '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    'piggy-bank': '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>',
    'badge-percent': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
    gamepad: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    square: '<rect width="18" height="18" x="3" y="3" rx="2"/>',
    'circle-dot': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>'
  };

  S.icon = function (name, size, stroke) {
    var body = ICONS[name] || ICONS.circle || '<circle cx="12" cy="12" r="10"/>';
    size = size || 20;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (stroke || 1.9) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  };

  S.esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  S.norm = function (value) {
    return String(value == null ? '' : value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  };

  S.uid = function (prefix) {
    var rnd;
    try { rnd = crypto.randomUUID(); } catch (e) { rnd = Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
    return (prefix || 'id') + '_' + String(rnd).replace(/-/g, '').slice(0, 16);
  };

  var pad = function (n) { return String(n).padStart(2, '0'); };
  S.pad = pad;

  S.todayISO = function () {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };

  S.toISO = function (d) {
    if (!(d instanceof Date) || isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };

  S.parseISO = function (iso) {
    if (typeof iso !== 'string') return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0, 0);
    if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
    return d;
  };

  S.addDaysISO = function (iso, days) {
    var d = S.parseISO(iso);
    if (!d) return '';
    d.setDate(d.getDate() + Number(days || 0));
    return S.toISO(d);
  };

  S.addMonthsISO = function (iso, months) {
    var d = S.parseISO(iso);
    if (!d) return '';
    var day = d.getDate();
    var target = new Date(d.getFullYear(), d.getMonth() + Number(months || 0), 1, 12, 0, 0, 0);
    var lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0, 12, 0, 0, 0).getDate();
    target.setDate(Math.min(day, lastDay));
    return S.toISO(target);
  };

  S.diffDays = function (fromISO, toISO) {
    var a = S.parseISO(fromISO);
    var b = S.parseISO(toISO);
    if (!a || !b) return null;
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  };

  S.fmtDate = function (iso, style) {
    var d = S.parseISO(iso);
    if (!d) return '—';
    try {
      if (style === 'long') return new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
      if (style === 'short') return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(d).replace('.', '');
      if (style === 'month') return new Intl.DateTimeFormat('fr-FR', { month: 'short', year: '2-digit' }).format(d).replace('.', '');
      return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(d).replace('.', '');
    } catch (e) { return iso; }
  };

  S.fmtDateParts = function (iso) {
    var d = S.parseISO(iso);
    if (!d) return { day: '—', month: '' };
    var months = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
    return { day: String(d.getDate()), month: months[d.getMonth()] };
  };

  S.money = function (n) {
    var currency = (S.state && S.state.profile && S.state.profile.currency) || 'EUR';
    var value = Number(n) || 0;
    try {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
    } catch (e) {
      return value.toFixed(2) + ' ' + currency;
    }
  };

  S.moneyPer = function (amount, frequency) {
    var f = S.FREQUENCIES[frequency] || S.FREQUENCIES.monthly;
    var base = S.money(amount || 0);
    if (frequency === 'weekly') return base + ' / sem.';
    if (frequency === 'yearly') return base + ' / an';
    if (frequency === 'quarterly') return base + ' / trim.';
    if (frequency === 'semiannual') return base + ' / semestre';
    return base + ' / mois';
  };

  S.fmtBytes = function (bytes) {
    var b = Number(bytes) || 0;
    if (b < 1024) return b + ' o';
    if (b < 1048576) return (b / 1024).toFixed(b < 10240 ? 1 : 0).replace('.', ',') + ' Ko';
    return (b / 1048576).toFixed(1).replace('.', ',') + ' Mo';
  };

  S.plural = function (n, singular, plural) {
    return Number(n) > 1 ? plural : singular;
  };

  S.relativeDay = function (iso) {
    var n = S.diffDays(S.todayISO(), iso);
    if (n === null) return '—';
    if (n === 0) return 'aujourd’hui';
    if (n === 1) return 'demain';
    if (n === 2) return 'après-demain';
    if (n > 1) return 'dans ' + n + ' jours';
    if (n === -1) return 'hier';
    return 'il y a ' + Math.abs(n) + ' jours';
  };

  S.initials = function (name) {
    var clean = String(name || '').trim();
    if (!clean) return '?';
    var parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  };

  S.hash = function (str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  };

  var SUB_META = {
    'Streaming': { icon: 'play', color: '#F9A8D4', bg: 'rgba(244,114,182,.18)' },
    'Musique': { icon: 'music', color: '#C4B5FD', bg: 'rgba(167,139,250,.18)' },
    'Sport': { icon: 'dumbbell', color: '#6EE7B7', bg: 'rgba(16,185,129,.18)' },
    'Jeux vidéo': { icon: 'gamepad', color: '#93C5FD', bg: 'rgba(96,165,250,.18)' },
    'Logiciels': { icon: 'monitor', color: '#67E8F9', bg: 'rgba(34,211,238,.16)' },
    'Cloud': { icon: 'cloud', color: '#A5B4FC', bg: 'rgba(129,140,248,.18)' },
    'Télécom': { icon: 'smartphone', color: '#FCD34D', bg: 'rgba(251,191,36,.16)' },
    'Presse': { icon: 'newspaper', color: '#D1D5DB', bg: 'rgba(209,213,219,.14)' },
    'Bien-être': { icon: 'heart', color: '#FDA4AF', bg: 'rgba(251,113,133,.18)' },
    'Assurance': { icon: 'shield', color: '#86EFAC', bg: 'rgba(74,222,128,.16)' },
    'Alimentation': { icon: 'shopping-bag', color: '#FDBA74', bg: 'rgba(251,146,60,.18)' },
    'Autre': { icon: 'repeat', color: '#A7F3D0', bg: 'rgba(52,211,153,.15)' }
  };

  var PUR_META = {
    'Maison': { icon: 'home', color: '#FDBA74', bg: 'rgba(251,146,60,.18)' },
    'Électronique': { icon: 'smartphone', color: '#93C5FD', bg: 'rgba(96,165,250,.18)' },
    'Vêtements': { icon: 'tag', color: '#F9A8D4', bg: 'rgba(244,114,182,.18)' },
    'Santé': { icon: 'heart', color: '#86EFAC', bg: 'rgba(74,222,128,.18)' },
    'Loisirs': { icon: 'gamepad', color: '#C4B5FD', bg: 'rgba(167,139,250,.18)' },
    'Alimentation': { icon: 'shopping-bag', color: '#FDE68A', bg: 'rgba(250,204,21,.16)' },
    'Transport': { icon: 'trend', color: '#67E8F9', bg: 'rgba(34,211,238,.16)' },
    'Beauté': { icon: 'heart', color: '#F0ABFC', bg: 'rgba(232,121,249,.16)' },
    'Autre': { icon: 'shopping-bag', color: '#A7F3D0', bg: 'rgba(52,211,153,.15)' }
  };

  S.subMeta = function (category) { return SUB_META[category] || SUB_META['Autre']; };
  S.purMeta = function (category) { return PUR_META[category] || PUR_META['Autre']; };

  S.avatar = function (name, meta, extraClass) {
    var m = meta || { color: '#A7F3D0', bg: 'rgba(52,211,153,.15)' };
    return '<div class="avatar ' + (extraClass || '') + '" aria-hidden="true" style="background:' + m.bg + ';color:' + m.color + '">' + S.esc(S.initials(name)) + '</div>';
  };

  S.iconBadge = function (name, colorClass, size) {
    var px = size || 18;
    return '<div class="stat-ico ' + colorClass + '">' + S.icon(name, px) + '</div>';
  };

  S.qs = function (sel, root) { return (root || document).querySelector(sel); };
  S.qsa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  S.debounce = function (fn, wait) {
    var t;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait || 180);
    };
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 02-state.js ===== */
/* SAVELY 2 — état local, migration des anciennes données et calculs métier */
(function (S) {
  'use strict';

  S.defaultState = function () {
    return {
      version: 2,
      onboarded: false,
      profile: { name: '', currency: 'EUR' },
      settings: { reminderDays: 7, warrantyDays: 30, returnDays: 7, browserNotifs: false, installDismissed: false },
      subscriptions: [],
      purchases: [],
      documents: [],
      warranties: [],
      returns: [],
      promos: [],
      notifications: [],
      notificationKeys: [],
      createdAt: Date.now()
    };
  };

  S.normalizeState = function (raw) {
    var base = S.defaultState();
    if (!raw || typeof raw !== 'object') return base;
    var out = Object.assign(base, raw);
    out.version = 2;
    out.profile = Object.assign(base.profile, raw.profile || {});
    out.settings = Object.assign(base.settings, raw.settings || {});
    ['subscriptions', 'purchases', 'documents', 'warranties', 'returns', 'promos', 'notifications', 'notificationKeys'].forEach(function (k) {
      if (!Array.isArray(out[k])) out[k] = [];
    });
    out.subscriptions.forEach(function (s) {
      if (!Array.isArray(s.payments)) s.payments = [];
      if (!S.FREQUENCIES[s.frequency]) s.frequency = 'monthly';
      if (!S.SUB_STATUS[s.status]) s.status = 'active';
      if (!s.category) s.category = 'Autre';
    });
    out.settings.reminderDays = Number.isFinite(Number(out.settings.reminderDays)) ? Number(out.settings.reminderDays) : 7;
    out.settings.warrantyDays = Number.isFinite(Number(out.settings.warrantyDays)) ? Number(out.settings.warrantyDays) : 30;
    out.settings.returnDays = Number.isFinite(Number(out.settings.returnDays)) ? Number(out.settings.returnDays) : 7;
    return out;
  };

  S.migrateLegacy = function () {
    var oldSubs = [], oldPurchases = [];
    try { oldSubs = JSON.parse(localStorage.getItem(S.OLD_SUBS_KEY) || '[]'); } catch (e) {}
    try { oldPurchases = JSON.parse(localStorage.getItem(S.OLD_PURCHASES_KEY) || '[]'); } catch (e) {}
    if (!Array.isArray(oldSubs)) oldSubs = [];
    if (!Array.isArray(oldPurchases)) oldPurchases = [];
    if (!oldSubs.length && !oldPurchases.length) return null;
    var st = S.defaultState();
    st.onboarded = true;
    oldSubs.forEach(function (s) {
      if (!s || !s.name) return;
      st.subscriptions.push({
        id: S.uid('sub'),
        name: String(s.name).slice(0, 80),
        amount: Math.max(0, Number(s.amount) || 0),
        frequency: s.freq === 'yearly' || s.frequency === 'yearly' ? 'yearly' : 'monthly',
        category: s.category || 'Autre',
        nextDate: S.parseISO(s.next || s.nextDate) ? (s.next || s.nextDate) : '',
        status: 'active',
        lastUsed: '',
        note: 'Repris de l’ancienne version de SAVELY',
        payments: [],
        createdAt: Number(s.createdAt) || Date.now(),
        updatedAt: Date.now()
      });
    });
    oldPurchases.forEach(function (p) {
      if (!p || !p.name) return;
      var date = S.parseISO(p.date) ? p.date : S.todayISO();
      st.purchases.push({
        id: S.uid('pur'),
        name: String(p.name).slice(0, 100),
        store: String(p.store || '').slice(0, 80),
        amount: Math.max(0, Number(p.amount) || 0),
        date: date,
        category: S.PUR_CATEGORIES.indexOf(p.category) >= 0 ? p.category : 'Autre',
        note: 'Repris de l’ancienne version de SAVELY',
        createdAt: Number(p.createdAt) || Date.now(),
        updatedAt: Date.now()
      });
      if (S.parseISO(p.returnDate)) {
        st.returns.push({
          id: S.uid('ret'),
          product: String(p.name).slice(0, 100),
          purchaseDate: date,
          deadline: p.returnDate,
          days: null,
          policy: 'inconnue',
          source: '',
          note: 'Date reprise de l’ancienne version de SAVELY',
          createdAt: Date.now()
        });
      }
    });
    return st;
  };

  S.loadState = function () {
    var loaded = null;
    try {
      var raw = localStorage.getItem(S.STORAGE_KEY);
      if (raw) loaded = S.normalizeState(JSON.parse(raw));
    } catch (e) { loaded = null; }
    if (!loaded) {
      var migrated = S.migrateLegacy();
      loaded = migrated || S.defaultState();
      if (migrated) {
        try {
          localStorage.setItem(S.STORAGE_KEY, JSON.stringify(loaded));
          localStorage.removeItem(S.OLD_SUBS_KEY);
          localStorage.removeItem(S.OLD_PURCHASES_KEY);
        } catch (e) {}
      }
    }
    S.state = loaded;
    return loaded;
  };

  S.save = function () {
    try {
      localStorage.setItem(S.STORAGE_KEY, JSON.stringify(S.state));
      return true;
    } catch (e) {
      if (S.toast) S.toast('Stockage plein ou indisponible : impossible d’enregistrer.', 'error');
      return false;
    }
  };

  /* ---------- Abonnements ---------- */
  S.activeSubs = function () {
    return S.state.subscriptions.filter(function (s) { return s.status === 'active'; });
  };
  S.subMonthly = function (s) {
    var f = S.FREQUENCIES[s.frequency] || S.FREQUENCIES.monthly;
    return (Number(s.amount) || 0) * f.perMonth;
  };
  S.subYearly = function (s) {
    var f = S.FREQUENCIES[s.frequency] || S.FREQUENCIES.monthly;
    return (Number(s.amount) || 0) * f.perYear;
  };
  S.totalMonthly = function () {
    return S.activeSubs().reduce(function (a, s) { return a + S.subMonthly(s); }, 0);
  };
  S.totalYearly = function () {
    return S.activeSubs().reduce(function (a, s) { return a + S.subYearly(s); }, 0);
  };
  S.nextPayments = function (limit) {
    var today = S.todayISO();
    var list = S.activeSubs().filter(function (s) { return S.parseISO(s.nextDate); }).sort(function (a, b) {
      return a.nextDate.localeCompare(b.nextDate);
    });
    return typeof limit === 'number' ? list.slice(0, limit) : list;
  };
  S.overdueSubs = function () {
    var today = S.todayISO();
    return S.activeSubs().filter(function (s) { return S.parseISO(s.nextDate) && s.nextDate < today; });
  };
  S.markSubPaid = function (sub, dateISO, amount) {
    var payDate = S.parseISO(dateISO) ? dateISO : S.todayISO();
    var amt = Number.isFinite(Number(amount)) && Number(amount) > 0 ? Number(amount) : Number(sub.amount) || 0;
    sub.payments = Array.isArray(sub.payments) ? sub.payments : [];
    sub.payments.push({ id: S.uid('pay'), date: payDate, amount: Math.round(amt * 100) / 100 });
    var base = S.parseISO(sub.nextDate) ? sub.nextDate : S.todayISO();
    var freq = sub.frequency;
    var next;
    if (freq === 'weekly') next = S.addDaysISO(base, 7);
    else if (freq === 'monthly') next = S.addMonthsISO(base, 1);
    else if (freq === 'quarterly') next = S.addMonthsISO(base, 3);
    else if (freq === 'semiannual') next = S.addMonthsISO(base, 6);
    else next = S.addMonthsISO(base, 12);
    /* si l'échéance était très ancienne, on repart d'aujourd'hui pour la suivante */
    if (next < payDate) {
      if (freq === 'weekly') next = S.addDaysISO(payDate, 7);
      else if (freq === 'monthly') next = S.addMonthsISO(payDate, 1);
      else if (freq === 'quarterly') next = S.addMonthsISO(payDate, 3);
      else if (freq === 'semiannual') next = S.addMonthsISO(payDate, 6);
      else next = S.addMonthsISO(payDate, 12);
    }
    sub.nextDate = next;
    sub.updatedAt = Date.now();
    return sub;
  };

  /* ---------- Achats ---------- */
  S.totalPurchases = function () {
    return S.state.purchases.reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
  };
  S.purchaseDoc = function (purchaseId) {
    return S.state.documents.find(function (d) { return d.purchaseId === purchaseId; }) || null;
  };

  /* ---------- Garanties ---------- */
  S.warrantyEnd = function (w) {
    if (S.parseISO(w.endDate)) return w.endDate;
    if (S.parseISO(w.purchaseDate) && Number(w.durationMonths) > 0) {
      return S.addMonthsISO(w.purchaseDate, Number(w.durationMonths));
    }
    return '';
  };
  S.warrantyStatus = function (w) {
    var end = S.warrantyEnd(w);
    if (!end) return { key: 'incomplete', label: 'À compléter', badge: 'badge-gray', days: null, end: '' };
    var d = S.diffDays(S.todayISO(), end);
    if (d < 0) return { key: 'expired', label: 'Expirée', badge: 'badge-red', days: d, end: end };
    if (d <= Number(S.state.settings.warrantyDays || 30)) return { key: 'soon', label: 'Expire bientôt', badge: 'badge-amber', days: d, end: end };
    return { key: 'active', label: 'Active', badge: 'badge-green', days: d, end: end };
  };
  S.WARRANTY_TYPES = { legale: 'Garantie légale', commerciale: 'Garantie commerciale', etendue: 'Garantie étendue', inconnue: 'Non précisée' };

  /* ---------- Retours ---------- */
  S.returnDeadline = function (r) {
    if (S.parseISO(r.deadline)) return r.deadline;
    if (S.parseISO(r.purchaseDate) && Number(r.days) > 0) return S.addDaysISO(r.purchaseDate, Number(r.days));
    return '';
  };
  S.returnStatus = function (r) {
    var end = S.returnDeadline(r);
    if (!end) return { key: 'incomplete', label: 'À compléter', badge: 'badge-gray', days: null, end: '' };
    var d = S.diffDays(S.todayISO(), end);
    if (d < 0) return { key: 'expired', label: 'Délai dépassé', badge: 'badge-red', days: d, end: end };
    if (d <= Number(S.state.settings.returnDays || 7)) return { key: 'soon', label: 'Retour proche', badge: 'badge-amber', days: d, end: end };
    return { key: 'active', label: 'Ouvert', badge: 'badge-green', days: d, end: end };
  };
  S.RETURN_POLICIES = { magasin: 'Politique du magasin', legal: 'Droit de rétractation légal', inconnue: 'Non précisée' };

  /* ---------- Promotions ---------- */
  S.promoStatus = function (p) {
    if (p.usedAt) return { key: 'used', label: 'Utilisée', badge: 'badge-blue', days: null };
    if (S.parseISO(p.expires)) {
      var d = S.diffDays(S.todayISO(), p.expires);
      if (d < 0) return { key: 'expired', label: 'Expirée', badge: 'badge-gray', days: d };
      if (d <= 3) return { key: 'soon', label: 'Expire bientôt', badge: 'badge-amber', days: d };
    }
    return { key: 'active', label: 'En cours', badge: 'badge-green', days: S.parseISO(p.expires) ? S.diffDays(S.todayISO(), p.expires) : null };
  };
  S.realizedSavings = function () {
    return S.state.promos.filter(function (p) { return p.usedAt; }).reduce(function (a, p) { return a + (Number(p.gain) || 0); }, 0);
  };

  /* ---------- Suggestions calculées sur les vraies données ---------- */
  S.computeSuggestions = function () {
    var out = [];
    var today = S.todayISO();
    var active = S.activeSubs();

    active.forEach(function (s) {
      if (S.parseISO(s.lastUsed)) {
        var d = S.diffDays(s.lastUsed, today);
        if (d !== null && d >= 45) {
          out.push({ icon: 'clock', cls: 'ico-amber', title: 'Penses-tu encore à ' + s.name + ' ?', text: 'Dernière utilisation il y a ' + d + ' jours. Coût : ' + S.money(S.subYearly(s)) + ' par an.', href: 'abonnements.html?q=' + encodeURIComponent(s.name) });
        }
      }
      if (Array.isArray(s.payments) && s.payments.length >= 2) {
        var sorted = s.payments.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
        var prev = sorted[sorted.length - 2], last = sorted[sorted.length - 1];
        if (prev && last && Number(last.amount) > Number(prev.amount) + 0.005) {
          var diff = Number(last.amount) - Number(prev.amount);
          out.push({ icon: 'trend', cls: 'ico-red', title: s.name + ' a augmenté', text: 'Le paiement est passé de ' + S.money(prev.amount) + ' à ' + S.money(last.amount) + ' (+' + S.money(diff) + ').', href: 'abonnements.html?q=' + encodeURIComponent(s.name) });
        }
      }
    });

    var byCat = {};
    active.forEach(function (s) {
      var cat = s.category || 'Autre';
      byCat[cat] = byCat[cat] || { count: 0, monthly: 0 };
      byCat[cat].count += 1;
      byCat[cat].monthly += S.subMonthly(s);
    });
    Object.keys(byCat).forEach(function (cat) {
      if (byCat[cat].count >= 2 && cat !== 'Autre') {
        out.push({ icon: 'repeat', cls: 'ico-violet', title: byCat[cat].count + ' abonnements en ' + cat, text: 'Total : ' + S.money(byCat[cat].monthly) + ' par mois. Vérifie s’ils sont tous utiles ou s’il y a un doublon.', href: 'abonnements.html?q=' + encodeURIComponent('') + '&cat=' + encodeURIComponent(cat) });
      }
    });

    S.nextPayments().forEach(function (s) {
      var d = S.diffDays(today, s.nextDate);
      if (d !== null && d >= 0 && d <= 30 && (s.frequency === 'yearly' || s.frequency === 'semiannual')) {
        out.push({ icon: 'calendar', cls: 'ico-blue', title: s.name + ' se renouvelle bientôt', text: S.money(s.amount) + ' prévu ' + S.relativeDay(s.nextDate) + ' (' + S.fmtDate(s.nextDate) + '). Tu peux encore décider.', href: 'abonnements.html?q=' + encodeURIComponent(s.name) });
      }
    });

    S.state.warranties.forEach(function (w) {
      var st = S.warrantyStatus(w);
      if (st.key === 'soon') out.push({ icon: 'shield', cls: 'ico-amber', title: 'Garantie : ' + w.product, text: 'Se termine ' + S.relativeDay(st.end) + '. Sort le ticket et vérifie si un défaut est à signaler.', href: 'garanties.html?tab=warranties&q=' + encodeURIComponent(w.product) });
    });
    S.state.returns.forEach(function (r) {
      var st = S.returnStatus(r);
      if (st.key === 'soon') out.push({ icon: 'rotate-ccw', cls: 'ico-emerald', title: 'Retour possible : ' + r.product, text: 'Date limite ' + S.relativeDay(st.end) + '. Prépare l’article et le justificatif.', href: 'garanties.html?tab=returns&q=' + encodeURIComponent(r.product) });
    });
    S.state.promos.forEach(function (p) {
      var st = S.promoStatus(p);
      if (st.key === 'soon') out.push({ icon: 'badge-percent', cls: 'ico-emerald', title: 'Offre : ' + p.title, text: 'Expire ' + S.relativeDay(p.expires) + (p.gain ? ' — gain possible ' + S.money(p.gain) + '.' : ''), href: 'promotions.html?q=' + encodeURIComponent(p.title) });
    });

    var seen = {};
    return out.filter(function (it) {
      if (seen[it.title]) return false;
      seen[it.title] = true;
      return true;
    });
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 03-ui.js ===== */
/* SAVELY 2 — composants d'interface : feuilles modales, toasts, confirmation, installation */
(function (S) {
  'use strict';

  var openSheets = [];
  var deferredPrompt = null;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    if (S.toast) S.toast('SAVELY est installée sur cet appareil.');
  });

  S.isStandalone = function () {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  };
  S.isIOS = function () {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  };

  S.toast = function (message, type) {
    var root = document.getElementById('toasts');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = S.icon(type === 'error' ? 'alert-circle' : 'check-circle', 17) + '<span>' + S.esc(message) + '</span>';
    root.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, 2600);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2900);
  };

  S.openSheet = function (opts) {
    opts = opts || {};
    var root = document.getElementById('overlay-root');
    if (!root) return null;
    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    var title = opts.title || '';
    var body = opts.body || '';
    wrap.innerHTML =
      '<div class="overlay-backdrop" data-sheet-close></div>' +
      '<section class="sheet ' + (opts.size || '') + '" role="dialog" aria-modal="true" aria-label="' + S.esc(String(title).replace(/<[^>]+>/g, ' ')) + '">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-head"><div><div class="sheet-title">' + title + '</div>' + (opts.subtitle ? '<div class="sheet-sub">' + opts.subtitle + '</div>' : '') + '</div>' +
        '<button type="button" class="sheet-close" data-sheet-close aria-label="Fermer">' + S.icon('x', 18) + '</button></div>' +
        '<div class="sheet-body">' + body + '</div>' +
        (opts.footer ? '<div class="sheet-foot">' + opts.footer + '</div>' : '') +
      '</section>';
    root.appendChild(wrap);
    openSheets.push(wrap);
    document.body.classList.add('no-scroll');
    S.qsa('[data-sheet-close]', wrap).forEach(function (b) {
      b.addEventListener('click', function (ev) { ev.preventDefault(); S.closeSheet(wrap); });
    });
    if (typeof opts.onMount === 'function') {
      try { opts.onMount(wrap); } catch (e) { console.error(e); }
    }
    setTimeout(function () {
      var first = wrap.querySelector('input:not([type="file"]):not([type="hidden"]), select, textarea');
      if (first && !('ontouchstart' in window)) { try { first.focus({ preventScroll: true }); } catch (e) {} }
    }, 180);
    return wrap;
  };

  S.closeSheet = function (el) {
    var target = el || openSheets[openSheets.length - 1];
    if (!target) return;
    target.remove();
    openSheets = openSheets.filter(function (x) { return x !== target; });
    if (!openSheets.length) document.body.classList.remove('no-scroll');
  };

  S.closeAllSheets = function () {
    openSheets.forEach(function (x) { x.remove(); });
    openSheets = [];
    document.body.classList.remove('no-scroll');
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openSheets.length) S.closeSheet();
  });

  S.confirm = function (opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var wrap = S.openSheet({
        title: opts.title || 'Confirmer',
        body: '<p style="font-size:13px;color:var(--muted);line-height:1.6">' + (opts.text || '') + '</p>' +
          (opts.requireText ? '<div class="field" style="margin-top:14px"><label for="confirmText">Tape <strong>' + S.esc(opts.requireText) + '</strong> pour confirmer</label><input class="input" id="confirmText" autocomplete="off" placeholder="' + S.esc(opts.requireText) + '"><span class="field-error" id="confirmErr">Le texte ne correspond pas.</span></div>' : ''),
        footer: '<button type="button" class="btn btn-ghost" data-cancel>Annuler</button><button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-ok>' + S.esc(opts.confirmLabel || 'Confirmer') + '</button>',
        onMount: function (el) {
          var ok = el.querySelector('[data-ok]');
          var cancel = el.querySelector('[data-cancel]');
          cancel.addEventListener('click', function () { S.closeSheet(el); resolve(false); });
          ok.addEventListener('click', function () {
            if (opts.requireText) {
              var val = (el.querySelector('#confirmText').value || '').trim();
              if (val !== opts.requireText) {
                el.querySelector('#confirmText').classList.add('invalid');
                el.querySelector('#confirmErr').classList.add('show');
                return;
              }
            }
            S.closeSheet(el);
            resolve(true);
          });
        }
      });
      if (!wrap) resolve(false);
    });
  };

  S.showInstallHelp = function () {
    if (S.isStandalone()) {
      S.toast('SAVELY est déjà installée sur cet appareil.');
      return;
    }
    var ios = S.isIOS();
    var html = '';
    if (ios) {
      html =
        '<div class="empty" style="padding:24px 16px;margin-bottom:14px"><div class="empty-ico">' + S.icon('smartphone', 26) + '</div><h3>Sur iPhone ou iPad</h3><p>Dans Safari, touche le bouton <strong>Partager</strong> (le carré avec une flèche), puis <strong>« Sur l’écran d’accueil »</strong> et <strong>« Ajouter »</strong>. SAVELY s’ouvrira comme une vraie application, en plein écran.</p></div>' +
        '<div class="form-note">' + S.icon('info', 16) + '<span>Sur iPhone, l’installation se fait depuis Safari. Si tu es dans un autre navigateur, ouvre d’abord cette adresse dans Safari.</span></div>';
    } else {
      html =
        '<div class="empty" style="padding:24px 16px;margin-bottom:14px"><div class="empty-ico">' + S.icon('download', 26) + '</div><h3>Installer SAVELY</h3><p>Sur Android (Chrome) : menu <strong>⋮</strong> puis <strong>« Installer l’application »</strong> ou <strong>« Ajouter à l’écran d’accueil »</strong>.<br>Sur ordinateur (Chrome, Edge) : icône d’installation dans la barre d’adresse, ou menu puis <strong>« Installer SAVELY »</strong>.</p></div>' +
        '<div class="form-note">' + S.icon('info', 16) + '<span>Sans installation, tu peux utiliser SAVELY normalement dans ton navigateur. Tes données restent sur cet appareil.</span></div>';
    }
    S.openSheet({
      title: 'Installer SAVELY',
      subtitle: 'Comme une application, sans passer par un store.',
      body: html,
      footer: '<button type="button" class="btn btn-primary btn-block" data-sheet-close>J’ai compris</button>'
    });
  };

  S.installApp = async function () {
    if (S.isStandalone()) { S.toast('SAVELY est déjà installée.'); return; }
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        var choice = await deferredPrompt.userChoice;
        deferredPrompt = null;
        if (choice && choice.outcome === 'accepted') S.toast('Installation lancée.');
        else S.showInstallHelp();
      } catch (e) { S.showInstallHelp(); }
    } else {
      S.showInstallHelp();
    }
  };

  /* Le sélecteur de fichiers ouvre le picker au clic sur n'importe quel libellé .file-drop */
  S.bindFileDrop = function (root) {
    S.qsa('.file-drop', root).forEach(function (drop) {
      var input = drop.querySelector('input[type="file"]');
      if (!input) return;
      var label = drop.querySelector('[data-file-label]');
      input.addEventListener('change', function () {
        var files = Array.prototype.slice.call(input.files || []);
        if (!files.length) { drop.classList.remove('hasfile'); if (label) label.textContent = 'Choisir un fichier'; return; }
        drop.classList.add('hasfile');
        if (label) label.textContent = files.length === 1 ? files[0].name : files.length + ' fichiers sélectionnés';
      });
    });
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 04-media.js ===== */
/* SAVELY 2 — stockage des fichiers dans l'appareil (IndexedDB) et sauvegardes */
(function (S) {
  'use strict';

  var dbPromise = null;
  S._docUrls = {};

  S.idbOpen = function () {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error('IndexedDB indisponible')); return; }
      var req = indexedDB.open(S.DB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(S.DB_STORE)) db.createObjectStore(S.DB_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error('Ouverture du stockage impossible')); };
      req.onblocked = function () { reject(new Error('Stockage bloqué par un autre onglet')); };
    });
    return dbPromise;
  };

  function tx(mode, fn) {
    return S.idbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(S.DB_STORE, mode);
        var store = t.objectStore(S.DB_STORE);
        var result;
        try { result = fn(store); } catch (e) { reject(e); return; }
        t.oncomplete = function () { resolve(result && result.result !== undefined ? result.result : result); };
        t.onerror = function () { reject(t.error || new Error('Erreur de stockage')); };
        t.onabort = function () { reject(t.error || new Error('Stockage interrompu')); };
      });
    });
  }

  S.putBlob = function (id, blob) { return tx('readwrite', function (store) { return store.put(blob, id); }); };
  S.getBlob = function (id) { return tx('readonly', function (store) { return store.get(id); }); };
  S.deleteBlob = function (id) { return tx('readwrite', function (store) { return store.delete(id); }); };
  S.clearBlobs = function () { return tx('readwrite', function (store) { return store.clear(); }); };

  S.ALLOWED_MIMES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif', 'application/pdf'];
  S.MAX_FILE_BYTES = 20 * 1024 * 1024;

  S.checkFile = function (file) {
    if (!file) return 'Aucun fichier sélectionné.';
    var type = (file.type || '').toLowerCase();
    var name = (file.name || '').toLowerCase();
    var isImage = type.indexOf('image/') === 0 || /\.(jpg|jpeg|png|webp|gif|heic|heif)$/.test(name);
    var isPdf = type === 'application/pdf' || /\.pdf$/.test(name);
    if (!isImage && !isPdf) return 'Format non pris en charge : utilise une image (JPG, PNG, WEBP) ou un PDF.';
    if (file.size > S.MAX_FILE_BYTES) return 'Fichier trop volumineux : 20 Mo maximum par document.';
    if (file.size === 0) return 'Ce fichier est vide.';
    return '';
  };

  S.guessMime = function (file) {
    var type = (file.type || '').toLowerCase();
    if (type) return type;
    var name = (file.name || '').toLowerCase();
    if (/\.pdf$/.test(name)) return 'application/pdf';
    if (/\.png$/.test(name)) return 'image/png';
    if (/\.webp$/.test(name)) return 'image/webp';
    if (/\.gif$/.test(name)) return 'image/gif';
    return 'image/jpeg';
  };

  S.saveDocumentFile = async function (file, meta) {
    meta = meta || {};
    var error = S.checkFile(file);
    if (error) throw new Error(error);
    var id = S.uid('doc');
    var mime = S.guessMime(file);
    var doc = {
      id: id,
      name: meta.name || file.name || ('Document ' + S.fmtDate(S.todayISO())),
      mime: mime,
      size: file.size,
      category: meta.category || 'autre',
      date: S.parseISO(meta.date) ? meta.date : S.todayISO(),
      note: meta.note || '',
      purchaseId: meta.purchaseId || null,
      createdAt: Date.now()
    };
    await S.putBlob(id, file);
    S.state.documents.unshift(doc);
    S.save();
    return doc;
  };

  S.docURL = async function (id) {
    if (S._docUrls[id]) return S._docUrls[id];
    var blob = await S.getBlob(id);
    if (!blob) return null;
    var url = URL.createObjectURL(blob);
    S._docUrls[id] = url;
    return url;
  };

  S.revokeDocURL = function (id) {
    if (!id || !S._docUrls[id]) return;
    try { URL.revokeObjectURL(S._docUrls[id]); } catch (e) {}
    delete S._docUrls[id];
  };

  S.revokeAllDocURLs = function () {
    Object.keys(S._docUrls).forEach(function (id) { S.revokeDocURL(id); });
  };

  S.deleteDocument = async function (id) {
    try { await S.deleteBlob(id); } catch (e) {}
    S.revokeDocURL(id);
    S.state.documents = S.state.documents.filter(function (d) { return d.id !== id; });
    S.save();
  };

  S.DOC_CATEGORIES = { ticket: 'Ticket de caisse', facture: 'Facture', autre: 'Autre document' };

  S.readFileAsDataURL = function (blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(reader.error || new Error('Lecture impossible')); };
      reader.readAsDataURL(blob);
    });
  };

  S.dataURLToBlob = function (dataUrl) {
    var parts = String(dataUrl).split(',');
    var mimeMatch = /data:([^;]+);/.exec(parts[0]);
    var mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    var binary = atob(parts[1] || '');
    var len = binary.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  };

  S.triggerDownload = function (blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  };

  S.exportBackup = async function () {
    var omitted = 0;
    var docs = [];
    for (var i = 0; i < S.state.documents.length; i++) {
      var meta = S.state.documents[i];
      var entry = Object.assign({}, meta);
      try {
        var blob = await S.getBlob(meta.id);
        if (blob && blob.size <= 8 * 1024 * 1024) entry.data = await S.readFileAsDataURL(blob);
        else { entry.omitted = true; omitted += 1; }
      } catch (e) { entry.omitted = true; omitted += 1; }
      docs.push(entry);
    }
    var payload = {
      app: 'SAVELY',
      format: 2,
      version: S.APP_VERSION,
      exportedAt: new Date().toISOString(),
      state: S.state,
      documents: docs
    };
    var blobOut = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    S.triggerDownload(blobOut, 'savely-sauvegarde-' + S.todayISO() + '.json');
    return { count: docs.length, omitted: omitted };
  };

  S.importBackup = async function (file) {
    if (!file) throw new Error('Aucun fichier sélectionné.');
    var text;
    try { text = await file.text(); } catch (e) { throw new Error('Impossible de lire ce fichier.'); }
    var payload;
    try { payload = JSON.parse(text); } catch (e) { throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.'); }
    if (!payload || payload.app !== 'SAVELY' || !payload.state) throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.');
    var incoming = S.normalizeState(payload.state);
    var docsPayload = Array.isArray(payload.documents) ? payload.documents : [];
    await S.clearBlobs();
    S.revokeAllDocURLs();
    var restoredDocs = [];
    for (var i = 0; i < docsPayload.length; i++) {
      var d = docsPayload[i];
      if (!d || !d.id) continue;
      var meta = Object.assign({}, d);
      delete meta.data; delete meta.omitted;
      restoredDocs.push(meta);
      if (d.data) {
        try { await S.putBlob(d.id, S.dataURLToBlob(d.data)); } catch (e) {}
      }
    }
    incoming.documents = restoredDocs;
    S.state = incoming;
    S.save();
    return { subs: incoming.subscriptions.length, purchases: incoming.purchases.length, documents: restoredDocs.length };
  };

  S.storageBytes = function () {
    var bytes = 0;
    try {
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf('savely') === 0) bytes += (localStorage.getItem(k) || '').length * 2;
      });
    } catch (e) {}
    return bytes;
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 05-shell.js ===== */
/* SAVELY 2 — coquille de l'application, navigation, recherche globale, actions */
(function (S) {
  'use strict';

  S.PAGES = S.PAGES || {};
  S.actions = S.actions || {};

  S.unreadCount = function () {
    return S.state.notifications.filter(function (n) { return !n.read; }).length;
  };

  function brandHTML(sub) {
    return '<a class="brand" href="index.html" aria-label="SAVELY — accueil"><img src="./icons/icon-192.png" alt="" width="38" height="38"><div><div class="brand-name">SAVELY</div>' + (sub ? '<div class="brand-sub">' + sub + '</div>' : '') + '</div></a>';
  }

  function countBadge(value, type, alert) {
    return '<span class="' + (type === 'side' ? 'count' : 'tab-badge') + (alert ? ' alert' : '') + '" data-badge="' + type + ':' + arguments[3] + '"' + (value ? '' : ' hidden') + '>' + (value || '') + '</span>';
  }

  S.renderShell = function () {
    var page = document.body.dataset.page || 'dashboard';
    var st = S.state;
    var unread = S.unreadCount();
    var activeSubs = st.subscriptions.filter(function (s) { return s.status === 'active'; }).length;

    var sideLinks = S.NAV.map(function (item) {
      var count = '';
      if (item.id === 'subscriptions' && activeSubs) count = '<span class="count" data-badge="subs">' + activeSubs + '</span>';
      if (item.id === 'notifications' && unread) count = '<span class="count alert" data-badge="unread">' + unread + '</span>';
      if (item.id === 'documents' && st.documents.length) count = '<span class="count" data-badge="docs">' + st.documents.length + '</span>';
      return '<a class="side-link' + (item.id === page ? ' active' : '') + '" href="' + item.href + '">' + S.icon(item.icon, 19) + '<span>' + item.label + '</span>' + count + '</a>';
    }).join('');

    var mobileTabs = ['dashboard', 'subscriptions', 'purchases', 'documents'].map(function (id) {
      var item = S.NAV.filter(function (n) { return n.id === id; })[0];
      var badge = '';
      if (id === 'subscriptions' && activeSubs) badge = '<span class="tab-badge" data-badge="subs">' + activeSubs + '</span>';
      if (id === 'documents' && st.documents.length) badge = '<span class="tab-badge" data-badge="docs">' + st.documents.length + '</span>';
      return '<a class="tab' + (page === id ? ' active' : '') + '" href="' + item.href + '">' + S.icon(item.icon, 22) + '<span>' + item.short + '</span>' + badge + '</a>';
    }).join('');
    var secondary = ['warranties', 'promotions', 'notifications', 'settings'].indexOf(page) >= 0;
    var plusBadge = unread ? '<span class="tab-badge" data-badge="unread">' + unread + '</span>' : '';
    mobileTabs += '<button type="button" class="tab' + (secondary ? ' active' : '') + '" data-action="quick-add" aria-label="Plus d’options">' + S.icon('grid', 22) + '<span>Plus</span>' + plusBadge + '</button>';

    var installed = S.isStandalone();
    var sideCard = installed
      ? '<div class="side-card"><strong>Application installée</strong><p>SAVELY s’ouvre en plein écran et fonctionne même sans réseau.</p></div>'
      : '<div class="side-card"><strong>Installer SAVELY</strong><p>Ajoute l’application à ton écran d’accueil et retrouve-la en un geste.</p><button type="button" class="btn btn-soft btn-sm" data-action="install-app">' + S.icon('download', 15) + ' Installer l’application</button></div>';

    var initial = S.esc(S.initials(st.profile.name || 'Moi'));

    document.getElementById('app').innerHTML =
      '<aside class="sidebar">' +
        brandHTML('Ton argent, sous contrôle') +
        '<nav class="side-nav" aria-label="Navigation principale">' + sideLinks + '</nav>' +
        '<div class="side-foot">' + sideCard +
          '<div class="side-note">' + S.icon('lock', 13) + ' Données stockées sur cet appareil</div>' +
        '</div>' +
      '</aside>' +
      '<div class="main">' +
        '<header class="topbar">' +
          brandHTML('') +
          '<div class="topbar-actions">' +
            '<button type="button" class="icon-btn" data-action="open-search" aria-label="Rechercher">' + S.icon('search', 19) + '</button>' +
            '<a class="icon-btn" href="notifications.html" aria-label="Notifications">' + S.icon('bell', 19) + (unread ? '<span class="dot" data-badge="unread">' + unread + '</span>' : '') + '</a>' +
            '<a class="avatar top-avatar" href="parametres.html" aria-label="Paramètres" style="background:rgba(16,185,129,.16);color:#6EE7B7">' + initial + '</a>' +
          '</div>' +
        '</header>' +
        '<main class="view" id="view" tabindex="-1"></main>' +
      '</div>' +
      '<nav class="tabbar" aria-label="Navigation">' + mobileTabs + '</nav>' +
      '<button type="button" class="fab" data-action="quick-add" aria-label="Ajouter">' + S.icon('plus', 25) + '</button>' +
      '<div id="overlay-root"></div><div class="toasts" id="toasts" aria-live="polite"></div>';
  };

  S.updateBadges = function () {
    var unread = S.unreadCount();
    var subs = S.state.subscriptions.filter(function (s) { return s.status === 'active'; }).length;
    var docs = S.state.documents.length;
    S.qsa('[data-badge]').forEach(function (el) {
      var key = el.getAttribute('data-badge');
      var val = 0;
      if (key === 'unread') val = unread;
      if (key === 'subs') val = subs;
      if (key === 'docs') val = docs;
      if (el.classList.contains('dot')) {
        if (val) { el.textContent = val > 9 ? '9+' : String(val); el.hidden = false; } else { el.hidden = true; }
      } else {
        if (val) { el.textContent = val; el.hidden = false; } else { el.textContent = ''; el.hidden = true; }
      }
    });
  };

  S.renderCurrent = function () {
    var page = document.body.dataset.page || 'dashboard';
    var renderer = S.PAGES[page] || S.PAGES.dashboard;
    var view = document.getElementById('view');
    if (!view || !renderer) return;
    view.innerHTML = renderer.html();
    if (typeof renderer.mount === 'function') {
      try { renderer.mount(view); } catch (e) { console.error('SAVELY mount error', e); }
    }
    S.updateBadges();
  };

  S.refresh = function (toTop) {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (typeof S.generateNotifications === 'function') { try { S.generateNotifications(); } catch (e) {} }
    S.renderCurrent();
    if (toTop) window.scrollTo({ top: 0, behavior: 'smooth' });
    else window.scrollTo(0, y);
  };

  /* Délégation des clics pour les actions */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var fn = S.actions[el.getAttribute('data-action')];
    if (typeof fn === 'function') {
      e.preventDefault();
      fn(el, e);
    }
  });

  /* ---------- Recherche globale ---------- */
  S.searchAll = function (query) {
    var q = S.norm(query);
    if (!q) return [];
    var out = [];
    function match() { return Array.prototype.slice.call(arguments).some(function (v) { return S.norm(v).indexOf(q) >= 0; }); }
    S.state.subscriptions.forEach(function (s) {
      if (match(s.name, s.category, s.note)) out.push({ type: 'Abonnement', title: s.name, sub: (s.category || 'Autre') + ' · ' + S.moneyPer(s.amount, s.frequency), icon: 'repeat', cls: 'ico-emerald', href: 'abonnements.html?q=' + encodeURIComponent(s.name) });
    });
    S.state.purchases.forEach(function (p) {
      if (match(p.name, p.store, p.category, p.note)) out.push({ type: 'Achat', title: p.name, sub: [p.store, S.fmtDate(p.date)].filter(Boolean).join(' · '), icon: 'shopping-bag', cls: 'ico-blue', href: 'achats.html?q=' + encodeURIComponent(p.name), right: S.money(p.amount) });
    });
    S.state.documents.forEach(function (d) {
      if (match(d.name, S.DOC_CATEGORIES[d.category], d.note)) out.push({ type: 'Document', title: d.name, sub: (S.DOC_CATEGORIES[d.category] || 'Document') + ' · ' + S.fmtBytes(d.size), icon: d.mime === 'application/pdf' ? 'file-text' : 'image', cls: 'ico-violet', href: 'documents.html?open=' + encodeURIComponent(d.id) });
    });
    S.state.warranties.forEach(function (w) {
      if (match(w.product, w.source, w.note)) out.push({ type: 'Garantie', title: w.product, sub: S.WARRANTY_TYPES[w.type] + ' · fin ' + S.fmtDate(S.warrantyEnd(w)), icon: 'shield', cls: 'ico-amber', href: 'garanties.html?tab=warranties&q=' + encodeURIComponent(w.product) });
    });
    S.state.returns.forEach(function (r) {
      if (match(r.product, r.source, r.note)) out.push({ type: 'Retour', title: r.product, sub: 'Date limite ' + S.fmtDate(S.returnDeadline(r)), icon: 'rotate-ccw', cls: 'ico-pink', href: 'garanties.html?tab=returns&q=' + encodeURIComponent(r.product) });
    });
    S.state.promos.forEach(function (p) {
      if (match(p.title, p.merchant, p.code, p.note)) out.push({ type: 'Offre', title: p.title, sub: [p.merchant, p.code ? 'Code ' + p.code : ''].filter(Boolean).join(' · '), icon: 'tag', cls: 'ico-emerald', href: 'promotions.html?q=' + encodeURIComponent(p.title), right: p.gain ? S.money(p.gain) : '' });
    });
    return out;
  };

  S.openSearch = function () {
    S.openSheet({
      title: 'Rechercher',
      subtitle: 'Abonnements, achats, documents, garanties et offres',
      size: 'wide',
      body: '<div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="globalSearchInput" type="search" placeholder="Ex. Netflix, casque, facture, garantie…" autocomplete="off" enterkeyhint="search" aria-label="Rechercher dans SAVELY"><button type="button" class="search-clear" id="globalSearchClear" aria-label="Effacer" hidden>' + S.icon('x', 16) + '</button></div><div id="globalSearchResults" style="margin-top:14px"></div>',
      onMount: function (wrap) {
        var input = wrap.querySelector('#globalSearchInput');
        var clear = wrap.querySelector('#globalSearchClear');
        var results = wrap.querySelector('#globalSearchResults');
        function render() {
          var q = input.value.trim();
          clear.hidden = !q;
          if (!q) {
            results.innerHTML = '<div class="small muted" style="margin:4px 2px 10px">Accès rapide</div>' +
              '<div class="list">' + S.NAV.map(function (n) {
                return '<a class="row-card" href="' + n.href + '"><span class="stat-ico ico-emerald">' + S.icon(n.icon, 18) + '</span><div class="row-main"><div class="row-title">' + n.label + '</div></div><span class="row-chev">' + S.icon('chevron-right', 18) + '</span></a>';
              }).join('') + '</div>';
            return;
          }
          var items = S.searchAll(q);
          if (!items.length) {
            results.innerHTML = '<div class="empty" style="padding:28px 16px"><div class="empty-ico">' + S.icon('search', 24) + '</div><h3>Aucun résultat</h3><p>Aucun élément ne correspond à « ' + S.esc(q) + ' ». Essaie un autre mot ou consulte une rubrique ci-dessous.</p></div>';
            return;
          }
          results.innerHTML = '<div class="small muted" style="margin:2px 2px 10px">' + items.length + ' ' + S.plural(items.length, 'résultat', 'résultats') + '</div><div class="list">' + items.slice(0, 40).map(function (it) {
            return '<a class="row-card" href="' + it.href + '"><span class="stat-ico ' + it.cls + '">' + S.icon(it.icon, 18) + '</span><div class="row-main"><div class="row-title">' + S.esc(it.title) + '</div><div class="row-sub">' + S.esc(it.type) + ' <span class="sep"></span> ' + S.esc(it.sub) + '</div></div>' + (it.right ? '<div class="row-right"><span class="row-amount">' + S.esc(it.right) + '</span></div>' : '') + '<span class="row-chev">' + S.icon('chevron-right', 16) + '</span></a>';
          }).join('') + '</div>';
        }
        input.addEventListener('input', render);
        clear.addEventListener('click', function () { input.value = ''; render(); input.focus(); });
        render();
      }
    });
  };
  S.actions['open-search'] = S.openSearch;

  /* ---------- Ajout rapide ---------- */
  S.openQuickAdd = function () {
    var items = [
      { href: 'abonnements.html?new=1', icon: 'repeat', cls: 'ico-emerald', title: 'Un abonnement', sub: 'Suivre un prélèvement et son coût' },
      { href: 'achats.html?new=1', icon: 'shopping-bag', cls: 'ico-blue', title: 'Un achat', sub: 'Garder le prix, le magasin et la date' },
      { href: 'documents.html?new=1', icon: 'file-text', cls: 'ico-violet', title: 'Un document', sub: 'Ticket, facture ou photo' },
      { href: 'garanties.html?new=warranty', icon: 'shield', cls: 'ico-amber', title: 'Une garantie', sub: 'Suivre la fin de la garantie' },
      { href: 'garanties.html?new=return', icon: 'rotate-ccw', cls: 'ico-pink', title: 'Un retour', sub: 'Ne pas rater la date limite' },
      { href: 'promotions.html?new=1', icon: 'tag', cls: 'ico-emerald', title: 'Une offre', sub: 'Garder un code promo ou une remise' }
    ];
    S.openSheet({
      title: 'Ajouter',
      subtitle: 'Que veux-tu enregistrer ?',
      body: '<div class="list">' + items.map(function (it) {
        return '<a class="row-card" href="' + it.href + '"><span class="stat-ico ' + it.cls + '">' + S.icon(it.icon, 19) + '</span><div class="row-main"><div class="row-title">' + it.title + '</div><div class="row-sub">' + it.sub + '</div></div><span class="row-chev">' + S.icon('chevron-right', 18) + '</span></a>';
      }).join('') + '</div>'
    });
  };
  S.actions['quick-add'] = S.openQuickAdd;
  S.actions['install-app'] = function () { S.installApp(); };
})(window.SAVELY = window.SAVELY || {});


/* ===== 10-dashboard.js ===== */
/* SAVELY 2 — tableau de bord */
(function (S) {
  'use strict';

  function greeting() {
    var name = (S.state.profile.name || '').trim();
    return name ? 'Bonjour, ' + S.esc(name) : 'Bonjour';
  }

  function upcomingItem(s) {
    var parts = S.fmtDateParts(s.nextDate);
    var d = S.diffDays(S.todayISO(), s.nextDate);
    var cls = d < 0 ? ' late' : (d <= Number(S.state.settings.reminderDays || 7) ? ' soon' : '');
    var meta = d < 0 ? 'en retard' : S.relativeDay(s.nextDate);
    return '<a class="upcoming-item" href="abonnements.html?open=' + encodeURIComponent(s.id) + '">' +
      '<div class="upcoming-date' + cls + '"><strong>' + parts.day + '</strong><span>' + S.esc(parts.month) + '</span></div>' +
      '<div class="row-main"><div class="row-title">' + S.esc(s.name) + '</div><div class="row-sub">' + S.esc(S.FREQUENCIES[s.frequency].label) + ' <span class="sep"></span> ' + S.esc(s.category) + '</div></div>' +
      '<div class="row-right"><span class="row-amount">' + S.money(s.amount) + '</span><span class="row-meta"' + (d < 0 ? ' style="color:#FCA5A5"' : '') + '>' + meta + '</span></div>' +
    '</a>';
  }

  function buildAlerts() {
    var today = S.todayISO();
    var alerts = [];
    S.overdueSubs().forEach(function (s) {
      var late = Math.abs(S.diffDays(today, s.nextDate) || 0);
      alerts.push({ href: 'abonnements.html?open=' + encodeURIComponent(s.id), icon: 'alert-triangle', cls: 'ico-red', title: s.name + ' : paiement en retard', text: 'Échéance prévue le ' + S.fmtDate(s.nextDate) + ' (il y a ' + late + ' ' + S.plural(late, 'jour', 'jours') + '). Mets à jour l’abonnement s’il a déjà été prélevé.' });
    });
    S.state.warranties.forEach(function (w) {
      var st = S.warrantyStatus(w);
      if (st.key === 'soon') alerts.push({ href: 'garanties.html?tab=warranties&open=' + encodeURIComponent(w.id), icon: 'shield', cls: 'ico-amber', title: 'Garantie bientôt expirée : ' + w.product, text: 'Fin estimée ' + S.relativeDay(st.end) + ', le ' + S.fmtDate(st.end) + '.' });
    });
    S.state.returns.forEach(function (r) {
      var st = S.returnStatus(r);
      if (st.key === 'soon') alerts.push({ href: 'garanties.html?tab=returns&open=' + encodeURIComponent(r.id), icon: 'rotate-ccw', cls: 'ico-pink', title: 'Retour à faire : ' + r.product, text: 'Date limite ' + S.relativeDay(st.end) + ', le ' + S.fmtDate(st.end) + '.' });
    });
    S.state.promos.forEach(function (p) {
      var st = S.promoStatus(p);
      if (st.key === 'soon') alerts.push({ href: 'promotions.html?open=' + encodeURIComponent(p.id), icon: 'badge-percent', cls: 'ico-emerald', title: 'Offre qui expire : ' + p.title, text: 'Se termine ' + S.relativeDay(p.expires) + ', le ' + S.fmtDate(p.expires) + '.' });
    });
    S.state.notifications.filter(function (n) { return !n.read && n.type === 'document'; }).slice(0, 2).forEach(function (n) {
      alerts.push({ href: 'notifications.html', icon: 'receipt', cls: 'ico-blue', title: n.title, text: n.body });
    });
    return alerts;
  }

  function barsHTML() {
    var map = {};
    S.activeSubs().forEach(function (s) {
      var cat = s.category || 'Autre';
      map[cat] = (map[cat] || 0) + S.subMonthly(s);
    });
    var rows = Object.keys(map).map(function (k) { return { label: k, value: map[k] }; }).sort(function (a, b) { return b.value - a.value; });
    if (!rows.length) return '';
    var max = rows[0].value || 1;
    return '<div class="bars">' + rows.slice(0, 6).map(function (r, i) {
      return '<div class="bar-row"><div class="bar-top"><span>' + S.esc(r.label) + '</span><span>' + S.money(r.value) + ' / mois</span></div><div class="bar-track"><div class="bar-fill c' + ((i % 5) + 1) + '" style="width:' + Math.max(4, Math.round((r.value / max) * 100)) + '%"></div></div></div>';
    }).join('') + '</div>';
  }

  S.PAGES.dashboard = {
    html: function () {
      var st = S.state;
      var monthly = S.totalMonthly();
      var yearly = S.totalYearly();
      var active = S.activeSubs();
      var upcoming = S.nextPayments(4);
      var overdue = S.overdueSubs();
      var next = upcoming.length ? upcoming[0] : null;
      var alerts = buildAlerts();
      var suggestions = S.computeSuggestions().slice(0, 4);
      var soonWarranties = st.warranties.filter(function (w) { return S.warrantyStatus(w).key === 'soon'; }).length;
      var soonReturns = st.returns.filter(function (r) { return S.returnStatus(r).key === 'soon'; }).length;
      var docsBytes = st.documents.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      var dateLong = S.fmtDate(S.todayISO(), 'long');
      dateLong = dateLong.charAt(0).toUpperCase() + dateLong.slice(1);
      var recentPurchases = st.purchases.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 3);
      var bars = barsHTML();

      var html = '<div class="page-head"><div><div class="eyebrow">Vue d’ensemble</div><h1 class="page-title">' + greeting() + '</h1><p class="page-sub">' + S.esc(dateLong) + ' · voici où en sont tes abonnements, achats et échéances.</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="quick-add">' + S.icon('plus', 17) + ' Ajouter</button></div></div>';

      html += '<section class="hero" aria-label="Résumé des abonnements">' +
        '<div class="hero-top"><div><div class="hero-label">' + S.icon('credit-card', 15) + ' Coût mensuel de tes abonnements actifs</div>' +
        '<div class="hero-amount" data-countup="' + monthly + '" aria-label="' + S.esc(S.money(monthly)) + '">' + S.money(monthly) + '</div>' +
        '<div class="hero-sub">' + (active.length ? S.plural(active.length, '1 abonnement actif', active.length + ' abonnements actifs') + ' · soit ' + S.money(yearly) + ' sur un an' : 'Aucun abonnement actif pour l’instant') + '</div></div>' +
        '<div class="hero-orb" aria-hidden="true">' + S.icon('piggy-bank', 24) + '</div></div>' +
        '<div class="hero-grid">' +
          '<div class="hero-mini"><span>' + S.icon('calendar', 13) + (next ? 'Prochain prélèvement · ' + S.esc(next.name) : 'Prochain prélèvement') + '</span><strong>' + (next ? S.money(next.amount) + ' · ' + S.fmtDate(next.nextDate, 'short') : '—') + '</strong></div>' +
          '<div class="hero-mini"><span>' + S.icon('repeat', 13) + ' Abonnements actifs</span><strong>' + active.length + '</strong></div>' +
        '</div>' +
      '</section>';

      html += '<div class="stat-grid">' +
        '<a class="stat" href="purchases.html"><div class="stat-ico ico-blue">' + S.icon('shopping-bag', 18) + '</div><div><strong>' + st.purchases.length + '</strong><span> ' + S.plural(st.purchases.length, 'achat enregistré', 'achats enregistrés') + '</span><small>' + S.money(S.totalPurchases()) + ' au total</small></div></a>' +
        '<a class="stat" href="documents.html"><div class="stat-ico ico-violet">' + S.icon('file-text', 18) + '</div><div><strong>' + st.documents.length + '</strong><span> ' + S.plural(st.documents.length, 'document', 'documents') + '</span><small>' + (st.documents.length ? S.fmtBytes(docsBytes) + ' stockés' : 'Tickets et factures') + '</small></div></a>' +
        '<a class="stat" href="garanties.html?tab=warranties"><div class="stat-ico ico-amber">' + S.icon('shield', 18) + '</div><div><strong>' + soonWarranties + '</strong><span> ' + S.plural(soonWarranties, 'garantie à surveiller', 'garanties à surveiller') + '</span><small>' + (soonWarranties ? 'Expire sous ' + S.state.settings.warrantyDays + ' jours' : 'Aucune alerte') + '</small></div></a>' +
        '<a class="stat" href="garanties.html?tab=returns"><div class="stat-ico ico-pink">' + S.icon('rotate-ccw', 18) + '</div><div><strong>' + soonReturns + '</strong><span> ' + S.plural(soonReturns, 'retour proche', 'retours proches') + '</span><small>' + (soonReturns ? 'Date limite proche' : 'Aucune urgence') + '</small></div></a>' +
      '</div>';

      html += '<div class="section-head"><div class="section-title">' + S.icon('plus', 17) + ' Ajouter quelque chose</div></div>' +
        '<div class="quick-grid">' +
          '<a class="quick" href="abonnements.html?new=1"><span class="stat-ico ico-emerald">' + S.icon('repeat', 19) + '</span><span>Un abonnement</span></a>' +
          '<a class="quick" href="achats.html?new=1"><span class="stat-ico ico-blue">' + S.icon('shopping-bag', 19) + '</span><span>Un achat</span></a>' +
          '<a class="quick" href="documents.html?new=1"><span class="stat-ico ico-violet">' + S.icon('file-text', 19) + '</span><span>Un document</span></a>' +
        '</div>';

      if (!S.isStandalone() && !st.settings.installDismissed) {
        html += '<div class="install-banner" style="margin-top:12px"><span class="stat-ico ico-emerald">' + S.icon('smartphone', 20) + '</span><div class="row-main"><strong>SAVELY sur ton écran d’accueil</strong><p>Installe l’application pour qu’elle s’ouvre en plein écran comme une app.</p></div><button type="button" class="btn btn-soft btn-sm" data-action="install-app">Installer</button><button type="button" class="icon-btn" data-action="dismiss-install" aria-label="Masquer">' + S.icon('x', 16) + '</button></div>';
      }

      html += '<div class="dash-grid">' +
        '<section class="panel"><div class="panel-head"><div class="panel-title">' + S.icon('calendar', 18) + ' Prochaines échéances</div>' + (upcoming.length ? '<a class="section-link" href="abonnements.html">Tout voir ' + S.icon('chevron-right', 14) + '</a>' : '') + '</div>' +
        (upcoming.length || overdue.length ? (overdue.length && !upcoming.some(function (s) { return s.id === overdue[0].id; }) ? overdue.slice(0, 1).map(upcomingItem).join('') : '') + upcoming.map(upcomingItem).join('') : '<div class="empty" style="padding:26px 16px;border-style:solid"><div class="empty-ico">' + S.icon('calendar', 24) + '</div><h3>Aucune échéance planifiée</h3><p>Ajoute ton premier abonnement avec sa date de prochain prélèvement : SAVELY calculera le coût réel et te préviendra avant.</p><a class="btn btn-primary btn-sm" href="abonnements.html?new=1">' + S.icon('plus', 15) + ' Ajouter un abonnement</a></div>') +
        '</section>' +
        '<section class="panel"><div class="panel-head"><div class="panel-title">' + S.icon('bell', 18) + ' À ne pas manquer</div>' + (alerts.length ? '<a class="section-link" href="notifications.html">Alertes ' + S.icon('chevron-right', 14) + '</a>' : '') + '</div>' +
        (alerts.length ? alerts.slice(0, 4).map(function (a) {
          return '<a class="alert-item" href="' + a.href + '"><span class="alert-ico ' + a.cls + '">' + S.icon(a.icon, 17) + '</span><div class="row-main"><strong>' + S.esc(a.title) + '</strong><p>' + S.esc(a.text) + '</p></div></a>';
        }).join('') : '<div class="empty" style="padding:26px 16px;border-style:solid"><div class="empty-ico" style="background:var(--emerald-soft)">' + S.icon('check-circle', 26) + '</div><h3>Rien d’urgent aujourd’hui</h3><p>Les garanties, retours et offres qui approchent de leur date limite apparaîtront ici automatiquement.</p></div>') +
        '</section>' +
      '</div>';

      html += '<div class="dash-grid">' +
        '<section class="panel"><div class="panel-head"><div class="panel-title">' + S.icon('piggy-bank', 18) + ' Suggestions d’économies</div></div>' +
        (suggestions.length ? suggestions.map(function (s) {
          return '<a class="suggestion" href="' + s.href + '"><span class="stat-ico ' + s.cls + '">' + S.icon(s.icon, 17) + '</span><div class="row-main"><strong>' + S.esc(s.title) + '</strong><p>' + S.esc(s.text) + '</p></div><span class="row-chev">' + S.icon('chevron-right', 16) + '</span></a>';
        }).join('') : '<div class="empty" style="padding:26px 16px;border-style:solid"><div class="empty-ico">' + S.icon('badge-percent', 24) + '</div><h3>Pas encore de piste évidente</h3><p>Ajoute des paiements ou une date de dernière utilisation : SAVELY calculera ici les abonnements coûteux, les hausses de prix et les échéances à revoir.</p></div>') +
        '</section>' +
        '<section class="panel"><div class="panel-head"><div class="panel-title">' + S.icon('trend', 18) + ' Abonnements par catégorie</div></div>' +
        (bars || '<div class="empty" style="padding:26px 16px;border-style:solid"><div class="empty-ico">' + S.icon('trend', 24) + '</div><h3>Aucune dépense à répartir</h3><p>Dès que tu ajoutes un abonnement actif, tu verras combien chaque catégorie te coûte par mois.</p></div>') +
        '</section>' +
      '</div>';

      if (recentPurchases.length) {
        html += '<div class="section-head"><div class="section-title">' + S.icon('shopping-bag', 17) + ' Derniers achats</div><a class="section-link" href="achats.html">Tout voir ' + S.icon('chevron-right', 14) + '</a></div><div class="list">' + recentPurchases.map(function (p) {
          return '<a class="row-card" href="achats.html?open=' + encodeURIComponent(p.id) + '">' + S.avatar(p.name, S.purMeta(p.category)) + '<div class="row-main"><div class="row-title">' + S.esc(p.name) + '</div><div class="row-sub">' + S.esc(p.category || 'Autre') + (p.store ? ' <span class="sep"></span> ' + S.esc(p.store) : '') + ' <span class="sep"></span> ' + S.fmtDate(p.date) + '</div></div><div class="row-right"><span class="row-amount">' + S.money(p.amount) + '</span></div></a>';
        }).join('') + '</div>';
      }

      html += '<p class="footer-note">SAVELY enregistre Tes données uniquement sur cet appareil. Rien n’est envoyé à un serveur.</p>';
      return html;
    },
    mount: function (view) {
      var el = view.querySelector('[data-countup]');
      if (!el) return;
      var target = Number(el.getAttribute('data-countup')) || 0;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || target <= 0) return;
      var start = null, dur = 700;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = S.money(target * eased);
        if (p < 1) requestAnimationFrame(step); else el.textContent = S.money(target);
      }
      requestAnimationFrame(step);
    }
  };

  S.actions['dismiss-install'] = function () {
    S.state.settings.installDismissed = true;
    S.save();
    S.refresh();
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 11-subscriptions.js ===== */
/* SAVELY 2 — abonnements : liste, ajout, édition, fiche, paiements */
(function (S) {
  'use strict';

  var initialized = false, query = '', statusFilter = 'all', categoryFilter = 'all', pendingOpen = null, pendingNew = false;

  function ensureInit() {
    if (initialized) return;
    initialized = true;
    try {
      var p = new URLSearchParams(location.search);
      query = p.get('q') || '';
      categoryFilter = p.get('cat') || 'all';
      pendingNew = p.get('new') === '1';
      pendingOpen = p.get('open');
    } catch (e) {}
  }

  function clearUrlParams() {
    try {
      if (location.search) history.replaceState(null, '', location.pathname);
    } catch (e) {}
  }

  function currencySymbol() {
    var code = (S.state.profile && S.state.profile.currency) || 'EUR';
    var found = S.CURRENCIES.filter(function (c) { return c.code === code; })[0];
    return found ? found.symbol : '€';
  }

  function filtered() {
    var q = S.norm(query);
    return S.state.subscriptions.filter(function (s) {
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && s.category !== categoryFilter) return false;
      if (!q) return true;
      return S.norm([s.name, s.category, s.note, S.FREQUENCIES[s.frequency].label].join(' ')).indexOf(q) >= 0;
    }).sort(function (a, b) {
      var order = { active: 0, paused: 1, cancelled: 2 };
      if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
      if (a.nextDate && b.nextDate) return a.nextDate.localeCompare(b.nextDate);
      if (a.nextDate) return -1;
      if (b.nextDate) return 1;
      return String(a.name).localeCompare(String(b.name), 'fr');
    });
  }

  function rowHTML(s) {
    var meta = S.subMeta(s.category);
    var st = S.SUB_STATUS[s.status];
    var overdue = s.status === 'active' && S.parseISO(s.nextDate) && s.nextDate < S.todayISO();
    var soon = s.status === 'active' && S.parseISO(s.nextDate) && !overdue && S.diffDays(S.todayISO(), s.nextDate) <= Number(S.state.settings.reminderDays || 7);
    var per = S.FREQUENCIES[s.frequency];
    var extra = '';
    if (overdue) extra = '<span class="badge badge-red">En retard</span>';
    else if (s.status !== 'active') extra = '<span class="badge ' + st.badge + '">' + st.label + '</span>';
    else if (soon) extra = '<span class="badge badge-amber">Bientôt prélevé</span>';
    var subline = S.esc(s.category || 'Autre') + ' <span class="sep"></span> ' + S.esc(per.label);
    if (s.status === 'active' && s.frequency !== 'monthly') subline += ' <span class="sep"></span> ' + S.money(S.subMonthly(s)) + ' / mois';
    if (s.nextDate) subline += ' <span class="sep"></span> ' + S.esc(S.fmtDate(s.nextDate));
    return '<button type="button" class="row-card" data-action="open-sub" data-id="' + S.esc(s.id) + '">' +
      S.avatar(s.name, meta) +
      '<div class="row-main"><div class="row-title">' + S.esc(s.name) + '</div><div class="row-sub">' + subline + (extra ? ' ' + extra : '') + '</div></div>' +
      '<div class="row-right"><span class="row-amount">' + S.money(s.amount) + '</span><span class="row-meta">' + (s.frequency === 'weekly' ? 'par semaine' : s.frequency === 'yearly' ? 'par an' : s.frequency === 'quarterly' ? 'par trimestre' : s.frequency === 'semiannual' ? 'par semestre' : 'par mois') + '</span></div>' +
    '</button>';
  }

  S.PAGES.subscriptions = {
    html: function () {
      ensureInit();
      var st = S.state;
      var active = S.activeSubs();
      var list = filtered();
      var statuses = [
        { key: 'all', label: 'Tous', count: st.subscriptions.length },
        { key: 'active', label: 'Actifs', count: st.subscriptions.filter(function (s) { return s.status === 'active'; }).length },
        { key: 'paused', label: 'En pause', count: st.subscriptions.filter(function (s) { return s.status === 'paused'; }).length },
        { key: 'cancelled', label: 'Résiliés', count: st.subscriptions.filter(function (s) { return s.status === 'cancelled'; }).length }
      ];
      var cats = S.SUB_CATEGORIES.filter(function (c) { return st.subscriptions.some(function (s) { return s.category === c; }); });

      var html = '<div class="page-head"><div><div class="eyebrow">Chaque mois</div><h1 class="page-title">Abonnements</h1><p class="page-sub">' + (active.length ? S.plural(active.length, '1 abonnement actif', active.length + ' abonnements actifs') + ' · ' + S.money(S.totalMonthly()) + ' par mois, ' + S.money(S.totalYearly()) + ' par an.' : 'Ajoute tes abonnements pour voir leur coût réel et ne plus rater un prélèvement.') + '</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="new-sub">' + S.icon('plus', 17) + ' Nouvel abonnement</button></div></div>';

      if (st.subscriptions.length) {
        html += '<div class="pill-row"><div class="sum-pill"><span>Par mois</span><strong>' + S.money(S.totalMonthly()) + '</strong></div><div class="sum-pill"><span>Par an</span><strong>' + S.money(S.totalYearly()) + '</strong></div><div class="sum-pill"><span>Actifs</span><strong>' + active.length + '</strong></div>' + (S.overdueSubs().length ? '<div class="sum-pill" style="border-color:rgba(248,113,113,.25)"><span style="color:#FCA5A5">En retard</span><strong style="color:#FCA5A5">' + S.overdueSubs().length + '</strong></div>' : '') + '</div>';

        html += '<div class="toolbar"><div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="subSearch" type="search" placeholder="Rechercher un abonnement, une catégorie…" value="' + S.esc(query) + '" autocomplete="off"><button type="button" class="search-clear" id="subSearchClear"' + (query ? '' : ' hidden') + ' aria-label="Effacer">' + S.icon('x', 16) + '</button></div>' +
          '<div class="chips">' + statuses.map(function (x) { return '<button type="button" class="chip' + (statusFilter === x.key ? ' active' : '') + '" data-action="sub-status" data-status="' + x.key + '">' + x.label + ' · ' + x.count + '</button>'; }).join('') + '</div>';
        if (cats.length > 1 || categoryFilter !== 'all') {
          html += '<div class="chips"><button type="button" class="chip' + (categoryFilter === 'all' ? ' active' : '') + '" data-action="sub-category" data-category="all">Toutes catégories</button>' + cats.map(function (c) { return '<button type="button" class="chip' + (categoryFilter === c ? ' active' : '') + '" data-action="sub-category" data-category="' + S.esc(c) + '">' + S.esc(c) + '</button>'; }).join('') + '</div>';
        }
        html += '</div>';
      }

      if (!st.subscriptions.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('repeat', 27) + '</div><h3>Ton premier abonnement t’attend</h3><p>Streaming, musique, salle de sport, cloud… Ajoute le nom, le prix et la fréquence : SAVELY calcule le coût réel par mois et par an.</p><button type="button" class="btn btn-primary" data-action="new-sub">' + S.icon('plus', 16) + ' Ajouter un abonnement</button></div>';
      } else if (!list.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('search', 25) + '</div><h3>Aucun résultat</h3><p>Aucun abonnement ne correspond à ces filtres.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-sub-filters">Réinitialiser les filtres</button></div>';
      } else {
        html += '<div class="list">' + list.map(rowHTML).join('') + '</div>';
      }
      html += '<p class="footer-note">Les totaux ne comptent que les abonnements au statut « Actif ». Les montants sont affichés dans ta devise, sans conversion automatique.</p>';
      return html;
    },
    mount: function (view) {
      ensureInit();
      var search = view.querySelector('#subSearch');
      var clear = view.querySelector('#subSearchClear');
      if (search) {
        search.addEventListener('input', S.debounce(function () { query = search.value; var pos = search.selectionStart; S.refresh(); var next = document.getElementById('subSearch'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } }, 220));
      }
      if (clear) clear.addEventListener('click', function () { query = ''; S.refresh(); });
      if (pendingOpen) {
        var id = pendingOpen; pendingOpen = null; clearUrlParams();
        setTimeout(function () { openSubDetail(id); }, 60);
      } else if (pendingNew) {
        pendingNew = false; clearUrlParams();
        setTimeout(function () { openSubForm(); }, 60);
      }
    }
  };

  /* ---------- Formulaire ---------- */
  function openSubForm(id) {
    var editing = id ? S.state.subscriptions.filter(function (s) { return s.id === id; })[0] : null;
    var s = editing || { name: '', amount: '', frequency: 'monthly', category: 'Streaming', nextDate: '', status: 'active', lastUsed: '', note: '' };
    var sym = currencySymbol();
    var body =
      '<form id="subForm" novalidate autocomplete="off"><div class="form-grid two">' +
        '<div class="field span-2"><label for="sfName">Nom du service</label><input class="input" id="sfName" type="text" maxlength="80" placeholder="Ex. Netflix, Spotify, salle de sport…" value="' + S.esc(s.name) + '" required><span class="field-error" data-err="name">Indique le nom du service.</span></div>' +
        '<div class="field"><label for="sfAmount">Montant</label><div class="input-wrap"><span class="prefix">' + S.esc(sym) + '</span><input class="input" id="sfAmount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="9,99" value="' + S.esc(s.amount === 0 ? '' : s.amount) + '" required></div><span class="field-error" data-err="amount">Indique un montant valide.</span></div>' +
        '<div class="field"><label for="sfFreq">Fréquence</label><select class="select" id="sfFreq">' + Object.keys(S.FREQUENCIES).map(function (k) { return '<option value="' + k + '"' + (s.frequency === k ? ' selected' : '') + '>' + S.FREQUENCIES[k].label + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="sfCategory">Catégorie</label><select class="select" id="sfCategory">' + S.SUB_CATEGORIES.map(function (c) { return '<option' + (s.category === c ? ' selected' : '') + '>' + S.esc(c) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="sfStatus">Statut</label><select class="select" id="sfStatus">' + Object.keys(S.SUB_STATUS).map(function (k) { return '<option value="' + k + '"' + (s.status === k ? ' selected' : '') + '>' + S.SUB_STATUS[k].label + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="sfNext">Prochain paiement <span class="opt">facultatif</span></label><input class="input" id="sfNext" type="date" value="' + S.esc(s.nextDate || '') + '"></div>' +
        '<div class="field"><label for="sfLast">Dernière utilisation <span class="opt">facultatif</span></label><input class="input" id="sfLast" type="date" max="' + S.todayISO() + '" value="' + S.esc(s.lastUsed || '') + '"><span class="field-error" data-err="last">La date ne peut pas être dans le futur.</span></div>' +
        '<div class="field span-2"><label for="sfNote">Note <span class="opt">facultatif</span></label><textarea class="textarea" id="sfNote" maxlength="300" placeholder="Ex. compte familial, offre étudiante, à résilier avant…">' + S.esc(s.note || '') + '</textarea></div>' +
      '</div></form>';
    var footer = '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="subForm" class="btn btn-primary">' + S.icon('check', 16) + (editing ? ' Enregistrer' : ' Ajouter l’abonnement') + '</button>';

    S.openSheet({
      title: editing ? 'Modifier l’abonnement' : 'Nouvel abonnement',
      subtitle: editing ? S.esc(editing.name) : 'Quelques informations suffisent pour tout calculer.',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        var form = wrap.querySelector('#subForm');
        var nameEl = wrap.querySelector('#sfName');
        var amountEl = wrap.querySelector('#sfAmount');
        var lastEl = wrap.querySelector('#sfLast');
        function showErr(key, show) {
          var el = wrap.querySelector('[data-err="' + key + '"]');
          if (el) el.classList.toggle('show', !!show);
        }
        nameEl.addEventListener('input', function () { nameEl.classList.remove('invalid'); showErr('name', false); });
        amountEl.addEventListener('input', function () { amountEl.classList.remove('invalid'); showErr('amount', false); });
        lastEl.addEventListener('change', function () { lastEl.classList.remove('invalid'); showErr('last', false); });
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var name = nameEl.value.trim();
          var amount = Number(String(amountEl.value).replace(',', '.'));
          var valid = true;
          if (!name) { valid = false; nameEl.classList.add('invalid'); showErr('name', true); }
          if (!String(amountEl.value).trim() || isNaN(amount) || amount < 0 || amount > 1000000) { valid = false; amountEl.classList.add('invalid'); showErr('amount', true); }
          if (lastEl.value && lastEl.value > S.todayISO()) { valid = false; lastEl.classList.add('invalid'); showErr('last', true); }
          if (!valid) return;
          var data = {
            name: name.slice(0, 80),
            amount: Math.round(amount * 100) / 100,
            frequency: wrap.querySelector('#sfFreq').value,
            category: wrap.querySelector('#sfCategory').value,
            status: wrap.querySelector('#sfStatus').value,
            nextDate: wrap.querySelector('#sfNext').value || '',
            lastUsed: lastEl.value || '',
            note: wrap.querySelector('#sfNote').value.trim().slice(0, 300),
            updatedAt: Date.now()
          };
          if (editing) {
            Object.assign(editing, data);
            S.save();
            S.closeSheet(wrap);
            S.refresh();
            S.toast('Abonnement mis à jour.');
          } else {
            var sub = Object.assign({ id: S.uid('sub'), payments: [], createdAt: Date.now() }, data);
            S.state.subscriptions.push(sub);
            S.save();
            S.closeSheet(wrap);
            S.refresh(true);
            S.toast('Abonnement ajouté.');
          }
        });
      }
    });
  }
  S.actions['new-sub'] = function () { openSubForm(); };

  /* ---------- Fiche d'un abonnement ---------- */
  function openSubDetail(id) {
    var s = S.state.subscriptions.filter(function (x) { return x.id === id; })[0];
    if (!s) { S.toast('Abonnement introuvable.', 'error'); return; }
    var meta = S.subMeta(s.category);
    var st = S.SUB_STATUS[s.status];
    var overdue = s.status === 'active' && S.parseISO(s.nextDate) && s.nextDate < S.todayISO();
    var payments = (s.payments || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    var paidTotal = payments.reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
    var sym = currencySymbol();

    var history = payments.length
      ? '<div>' + payments.map(function (p) {
          return '<div class="hist-item"><div><strong>' + S.money(p.amount) + '</strong><div class="tiny muted">' + S.fmtDate(p.date, 'long') + '</div></div><button type="button" class="del" data-action="del-sub-pay" data-id="' + S.esc(s.id) + '" data-pay="' + S.esc(p.id) + '" aria-label="Supprimer ce paiement">' + S.icon('trash', 15) + '</button></div>';
        }).join('') + '</div>'
      : '<div class="note-box">Aucun paiement enregistré pour le moment. Utilise le bouton ci-dessous quand un prélèvement passe, ou ajoute un paiement passé.</div>';

    var body =
      '<div class="detail-hero">' + S.avatar(s.name, meta) + '<div class="row-main"><h3>' + S.esc(s.name) + '</h3><p>' + S.esc(s.category || 'Autre') + ' · <span class="badge ' + st.badge + '">' + st.label + '</span>' + (overdue ? ' <span class="badge badge-red">En retard</span>' : '') + '</p></div></div>' +
      '<div class="detail-amount">' + S.money(s.amount) + ' <span style="font-size:13px;font-weight:600;color:var(--muted);letter-spacing:0">' + S.esc(S.FREQUENCIES[s.frequency].label.toLowerCase()) + '</span></div>' +
      '<p class="small muted">Soit ' + S.money(S.subMonthly(s)) + ' par mois · ' + S.money(S.subYearly(s)) + ' par an</p>' +
      '<div class="divider"></div>' +
      '<div class="meta-grid">' +
        '<div class="meta-box"><span>Prochain paiement</span><strong>' + (S.parseISO(s.nextDate) ? S.fmtDate(s.nextDate) : 'Non renseigné') + '</strong>' + (S.parseISO(s.nextDate) ? '<span class="tiny muted">' + S.relativeDay(s.nextDate) + '</span>' : '') + '</div>' +
        '<div class="meta-box"><span>Dernière utilisation</span><strong>' + (S.parseISO(s.lastUsed) ? S.fmtDate(s.lastUsed) : 'Non renseignée') + '</strong>' + (S.parseISO(s.lastUsed) ? '<span class="tiny muted">' + S.relativeDay(s.lastUsed) + '</span>' : '') + '</div>' +
        '<div class="meta-box"><span>Paiements enregistrés</span><strong>' + payments.length + '</strong><span class="tiny muted">' + S.money(paidTotal) + ' cumulés</span></div>' +
        '<div class="meta-box"><span>Créé le</span><strong>' + S.fmtDate(S.toISO(new Date(s.createdAt || Date.now()))) + '</strong></div>' +
      '</div>' +
      (s.note ? '<div class="note-box" style="margin-top:10px">' + S.esc(s.note) + '</div>' : '') +
      '<div class="divider"></div>' +
      '<div class="panel-head" style="margin-bottom:8px"><div class="panel-title">' + S.icon('clock', 17) + ' Historique des paiements</div></div>' + history +
      '<form id="payForm" class="card-flat" style="margin-top:12px" novalidate autocomplete="off"><div class="small" style="font-weight:650;margin-bottom:9px">Ajouter un paiement à l’historique</div><div class="form-grid two"><div class="field"><label for="payDate">Date</label><input class="input" id="payDate" type="date" value="' + S.todayISO() + '"></div><div class="field"><label for="payAmount">Montant</label><div class="input-wrap"><span class="prefix">' + S.esc(sym) + '</span><input class="input" id="payAmount" type="number" inputmode="decimal" step="0.01" min="0" value="' + S.esc(s.amount) + '"></div></div></div><button type="submit" class="btn btn-soft btn-sm" style="margin-top:10px">' + S.icon('plus', 15) + ' Ajouter à l’historique</button></form>' +
      '<div class="action-row"><button type="button" class="btn btn-ghost" data-action="edit-sub" data-id="' + S.esc(s.id) + '">' + S.icon('pencil', 15) + ' Modifier</button><button type="button" class="btn btn-danger" data-action="delete-sub" data-id="' + S.esc(s.id) + '">' + S.icon('trash', 15) + ' Supprimer</button></div>';

    var footer = s.status === 'active'
      ? '<button type="button" class="btn btn-primary" data-action="mark-sub-paid" data-id="' + S.esc(s.id) + '">' + S.icon('check', 17) + ' Payer aujourd’hui et avancer l’échéance</button>'
      : '<button type="button" class="btn btn-ghost btn-block" data-action="edit-sub" data-id="' + S.esc(s.id) + '">' + S.icon('pencil', 15) + ' Modifier l’abonnement</button>';

    S.openSheet({
      title: 'Détail de l’abonnement',
      subtitle: '',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        S.bindFileDrop(wrap);
        var form = wrap.querySelector('#payForm');
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var date = wrap.querySelector('#payDate').value;
          var amt = Number(String(wrap.querySelector('#payAmount').value).replace(',', '.'));
          if (!S.parseISO(date)) { S.toast('Choisis une date valide.', 'error'); return; }
          if (isNaN(amt) || amt < 0) { S.toast('Montant invalide.', 'error'); return; }
          s.payments = s.payments || [];
          s.payments.push({ id: S.uid('pay'), date: date, amount: Math.round(amt * 100) / 100 });
          s.updatedAt = Date.now();
          S.save();
          S.closeSheet(wrap);
          S.refresh();
          openSubDetail(s.id);
          S.toast('Paiement ajouté à l’historique.');
        });
      }
    });
  }

  S.actions['open-sub'] = function (el) { openSubDetail(el.getAttribute('data-id')); };
  S.actions['edit-sub'] = function (el) {
    var id = el.getAttribute('data-id');
    S.closeAllSheets();
    openSubForm(id);
  };
  S.actions['mark-sub-paid'] = function (el) {
    var id = el.getAttribute('data-id');
    var s = S.state.subscriptions.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    S.markSubPaid(s, S.todayISO(), s.amount);
    S.save();
    S.closeAllSheets();
    S.refresh();
    S.toast('Paiement enregistré. Prochaine échéance : ' + S.fmtDate(s.nextDate) + '.');
    openSubDetail(s.id);
  };
  S.actions['del-sub-pay'] = async function (el) {
    var id = el.getAttribute('data-id'), payId = el.getAttribute('data-pay');
    var s = S.state.subscriptions.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    var ok = await S.confirm({ title: 'Supprimer ce paiement ?', text: 'Il sera retiré de l’historique de ' + S.esc(s.name) + '.', confirmLabel: 'Supprimer', danger: true });
    if (!ok) return;
    s.payments = (s.payments || []).filter(function (p) { return p.id !== payId; });
    s.updatedAt = Date.now();
    S.save();
    S.closeAllSheets();
    S.refresh();
    openSubDetail(s.id);
    S.toast('Paiement supprimé.');
  };
  S.actions['delete-sub'] = async function (el) {
    var id = el.getAttribute('data-id');
    var s = S.state.subscriptions.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    var ok = await S.confirm({ title: 'Supprimer ' + S.esc(s.name) + ' ?', text: 'L’abonnement et son historique de paiements seront effacés de cet appareil. Les achats et documents liés ne sont pas touchés.', confirmLabel: 'Supprimer définitivement', danger: true });
    if (!ok) return;
    S.state.subscriptions = S.state.subscriptions.filter(function (x) { return x.id !== id; });
    S.save();
    S.closeAllSheets();
    S.refresh(true);
    S.toast('Abonnement supprimé.');
  };
  S.actions['sub-status'] = function (el) { statusFilter = el.getAttribute('data-status'); S.refresh(); };
  S.actions['sub-category'] = function (el) { categoryFilter = el.getAttribute('data-category'); S.refresh(); };
  S.actions['reset-sub-filters'] = function () { query = ''; statusFilter = 'all'; categoryFilter = 'all'; S.refresh(); };
})(window.SAVELY = window.SAVELY || {});


/* ===== 12-purchases.js ===== */
/* SAVELY 2 — achats : liste, ajout, édition, fiche, justificatif lié */
(function (S) {
  'use strict';

  var initialized = false, query = '', categoryFilter = 'all', pendingOpen = null, pendingNew = false;

  function ensureInit() {
    if (initialized) return;
    initialized = true;
    try {
      var p = new URLSearchParams(location.search);
      query = p.get('q') || '';
      pendingNew = p.get('new') === '1';
      pendingOpen = p.get('open');
    } catch (e) {}
  }
  function clearUrlParams() {
    try { if (location.search) history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  function currencySymbol() {
    var code = (S.state.profile && S.state.profile.currency) || 'EUR';
    var found = S.CURRENCIES.filter(function (c) { return c.code === code; })[0];
    return found ? found.symbol : '€';
  }

  function filtered() {
    var q = S.norm(query);
    return S.state.purchases.filter(function (p) {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return S.norm([p.name, p.store, p.category, p.note].join(' ')).indexOf(q) >= 0;
    }).sort(function (a, b) {
      var d = String(b.date).localeCompare(String(a.date));
      return d !== 0 ? d : (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  function rowHTML(p) {
    var doc = S.purchaseDoc(p.id);
    return '<button type="button" class="row-card" data-action="open-purchase" data-id="' + S.esc(p.id) + '">' +
      S.avatar(p.name, S.purMeta(p.category)) +
      '<div class="row-main"><div class="row-title">' + S.esc(p.name) + '</div><div class="row-sub">' + S.esc(p.category || 'Autre') + (p.store ? ' <span class="sep"></span> ' + S.esc(p.store) : '') + ' <span class="sep"></span> ' + S.fmtDate(p.date) + (doc ? ' <span class="sep"></span> ' + S.icon('receipt', 12, 2) + ' justificatif' : '') + '</div></div>' +
      '<div class="row-right"><span class="row-amount">' + S.money(p.amount) + '</span></div></button>';
  }

  S.PAGES.purchases = {
    html: function () {
      ensureInit();
      var st = S.state;
      var list = filtered();
      var total = S.totalPurchases();
      var avg = st.purchases.length ? total / st.purchases.length : 0;
      var withDoc = st.purchases.filter(function (p) { return !!S.purchaseDoc(p.id); }).length;
      var cats = S.PUR_CATEGORIES.filter(function (c) { return st.purchases.some(function (p) { return p.category === c; }); });

      var html = '<div class="page-head"><div><div class="eyebrow">Mes dépenses</div><h1 class="page-title">Achats</h1><p class="page-sub">' + (st.purchases.length ? st.purchases.length + ' ' + S.plural(st.purchases.length, 'achat enregistré', 'achats enregistrés') + ' · ' + S.money(total) + ' au total.' : 'Enregistre chaque achat important : prix, magasin, date et justificatif.') + '</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="new-purchase">' + S.icon('plus', 17) + ' Nouvel achat</button></div></div>';

      if (st.purchases.length) {
        html += '<div class="pill-row"><div class="sum-pill"><span>Total dépensé</span><strong>' + S.money(total) + '</strong></div><div class="sum-pill"><span>Panier moyen</span><strong>' + S.money(avg) + '</strong></div><div class="sum-pill"><span>Avec justificatif</span><strong>' + withDoc + ' / ' + st.purchases.length + '</strong></div></div>';
        html += '<div class="toolbar"><div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="purSearch" type="search" placeholder="Rechercher un achat, un magasin…" value="' + S.esc(query) + '" autocomplete="off"><button type="button" class="search-clear" id="purSearchClear"' + (query ? '' : ' hidden') + ' aria-label="Effacer">' + S.icon('x', 16) + '</button></div>';
        if (cats.length > 1 || categoryFilter !== 'all') {
          html += '<div class="chips"><button type="button" class="chip' + (categoryFilter === 'all' ? ' active' : '') + '" data-action="pur-category" data-category="all">Toutes</button>' + cats.map(function (c) { return '<button type="button" class="chip' + (categoryFilter === c ? ' active' : '') + '" data-action="pur-category" data-category="' + S.esc(c) + '">' + S.esc(c) + '</button>'; }).join('') + '</div>';
        }
        html += '</div>';
      }

      if (!st.purchases.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('shopping-bag', 27) + '</div><h3>Aucun achat enregistré</h3><p>Ajoute un achat avec son prix et sa date. Tu peux y joindre un ticket ou une facture, puis suivre la garantie ou le délai de retour en un clic.</p><button type="button" class="btn btn-primary" data-action="new-purchase">' + S.icon('plus', 16) + ' Enregistrer un achat</button></div>';
      } else if (!list.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('search', 25) + '</div><h3>Aucun résultat</h3><p>Aucun achat ne correspond à ces filtres.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-pur-filters">Réinitialiser les filtres</button></div>';
      } else {
        html += '<div class="list">' + list.map(rowHTML).join('') + '</div>';
      }
      html += '<p class="footer-note">Les justificatifs liés restent stockés dans Documents, sur cet appareil.</p>';
      return html;
    },
    mount: function (view) {
      ensureInit();
      var search = view.querySelector('#purSearch');
      var clear = view.querySelector('#purSearchClear');
      if (search) search.addEventListener('input', S.debounce(function () { query = search.value; var pos = search.selectionStart; S.refresh(); var next = document.getElementById('purSearch'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } }, 220));
      if (clear) clear.addEventListener('click', function () { query = ''; S.refresh(); });
      if (pendingOpen) { var id = pendingOpen; pendingOpen = null; clearUrlParams(); setTimeout(function () { openPurchaseDetail(id); }, 60); }
      else if (pendingNew) { pendingNew = false; clearUrlParams(); setTimeout(function () { openPurchaseForm(); }, 60); }
    }
  };

  function openPurchaseForm(id) {
    var editing = id ? S.state.purchases.filter(function (p) { return p.id === id; })[0] : null;
    var p = editing || { name: '', store: '', amount: '', date: S.todayISO(), category: 'Maison', note: '' };
    var sym = currencySymbol();
    var linked = editing ? S.purchaseDoc(editing.id) : null;
    var body =
      '<form id="purForm" novalidate autocomplete="off"><div class="form-grid two">' +
        '<div class="field span-2"><label for="pfName">Nom du produit</label><input class="input" id="pfName" type="text" maxlength="100" placeholder="Ex. Casque audio, aspirateur…" value="' + S.esc(p.name) + '" required><span class="field-error" data-err="name">Indique le nom du produit.</span></div>' +
        '<div class="field"><label for="pfAmount">Prix payé</label><div class="input-wrap"><span class="prefix">' + S.esc(sym) + '</span><input class="input" id="pfAmount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="49,90" value="' + S.esc(p.amount === 0 ? '' : p.amount) + '" required></div><span class="field-error" data-err="amount">Indique un prix valide.</span></div>' +
        '<div class="field"><label for="pfDate">Date d’achat</label><input class="input" id="pfDate" type="date" max="' + S.todayISO() + '" value="' + S.esc(p.date) + '" required><span class="field-error" data-err="date">Choisis une date valide, pas dans le futur.</span></div>' +
        '<div class="field"><label for="pfStore">Magasin <span class="opt">facultatif</span></label><input class="input" id="pfStore" type="text" maxlength="80" placeholder="Ex. Fnac, IKEA, boutique en ligne…" value="' + S.esc(p.store || '') + '"></div>' +
        '<div class="field"><label for="pfCategory">Catégorie</label><select class="select" id="pfCategory">' + S.PUR_CATEGORIES.map(function (c) { return '<option' + (p.category === c ? ' selected' : '') + '>' + S.esc(c) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field span-2"><label for="pfNote">Note <span class="opt">facultatif</span></label><textarea class="textarea" id="pfNote" maxlength="300" placeholder="Ex. numéro de commande, taille, couleur…">' + S.esc(p.note || '') + '</textarea></div>';
    if (!editing) {
      body += '<div class="field span-2"><label>Ticket ou facture <span class="opt">facultatif</span></label><label class="file-drop"><input id="pfReceipt" type="file" accept="image/*,application/pdf"><span>' + S.icon('upload', 22) + '</span><strong data-file-label>Ajouter un ticket, une facture ou une photo</strong><span>JPG, PNG, WEBP ou PDF · 20 Mo max</span></label><span class="field-error" data-err="file"></span></div>';
    } else if (linked) {
      body += '<div class="field span-2"><label>Justificatif lié</label><div class="form-note">' + S.icon('receipt', 16) + '<span>' + S.esc(linked.name) + ' — ' + S.fmtBytes(linked.size) + '</span></div></div>';
    }
    body += '</div></form>';
    var footer = '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="purForm" class="btn btn-primary">' + S.icon('check', 16) + (editing ? ' Enregistrer' : ' Ajouter l’achat') + '</button>';

    S.openSheet({
      title: editing ? 'Modifier l’achat' : 'Nouvel achat',
      subtitle: editing ? S.esc(editing.name) : 'Garde une trace simple et complète de ton achat.',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        S.bindFileDrop(wrap);
        var form = wrap.querySelector('#purForm');
        var nameEl = wrap.querySelector('#pfName'), amountEl = wrap.querySelector('#pfAmount'), dateEl = wrap.querySelector('#pfDate');
        function showErr(key, show) { var el = wrap.querySelector('[data-err="' + key + '"]'); if (el) el.classList.toggle('show', !!show); }
        nameEl.addEventListener('input', function () { nameEl.classList.remove('invalid'); showErr('name', false); });
        amountEl.addEventListener('input', function () { amountEl.classList.remove('invalid'); showErr('amount', false); });
        dateEl.addEventListener('change', function () { dateEl.classList.remove('invalid'); showErr('date', false); });
        var fileEl = wrap.querySelector('#pfReceipt');
        if (fileEl) fileEl.addEventListener('change', function () { showErr('file', false); if (fileEl.files[0]) { var err = S.checkFile(fileEl.files[0]); if (err) { S.toast(err, 'error'); fileEl.value = ''; var label = wrap.querySelector('[data-file-label]'); if (label) label.textContent = 'Ajouter un ticket, une facture ou une photo'; var drop = wrap.querySelector('.file-drop'); if (drop) drop.classList.remove('hasfile'); } } });
        form.addEventListener('submit', async function (e) {
          e.preventDefault();
          var name = nameEl.value.trim();
          var amount = Number(String(amountEl.value).replace(',', '.'));
          var date = dateEl.value;
          var valid = true;
          if (!name) { valid = false; nameEl.classList.add('invalid'); showErr('name', true); }
          if (!String(amountEl.value).trim() || isNaN(amount) || amount < 0 || amount > 10000000) { valid = false; amountEl.classList.add('invalid'); showErr('amount', true); }
          if (!S.parseISO(date) || date > S.todayISO()) { valid = false; dateEl.classList.add('invalid'); showErr('date', true); }
          var file = fileEl && fileEl.files && fileEl.files[0] ? fileEl.files[0] : null;
          if (file) { var ferr = S.checkFile(file); if (ferr) { valid = false; showErr('file', true); var fe = wrap.querySelector('[data-err="file"]'); fe.textContent = ferr; fe.classList.add('show'); } }
          if (!valid) return;
          var data = {
            name: name.slice(0, 100),
            store: wrap.querySelector('#pfStore').value.trim().slice(0, 80),
            amount: Math.round(amount * 100) / 100,
            date: date,
            category: wrap.querySelector('#pfCategory').value,
            note: wrap.querySelector('#pfNote').value.trim().slice(0, 300),
            updatedAt: Date.now()
          };
          var purchase;
          if (editing) {
            Object.assign(editing, data);
            purchase = editing;
            S.save();
          } else {
            purchase = Object.assign({ id: S.uid('pur'), createdAt: Date.now() }, data);
            S.state.purchases.push(purchase);
            S.save();
          }
          var docWarning = '';
          if (file && !editing) {
            try {
              await S.saveDocumentFile(file, { category: 'ticket', date: date, note: 'Ticket lié à ' + purchase.name, purchaseId: purchase.id });
            } catch (err) { docWarning = err && err.message ? err.message : 'Le justificatif n’a pas pu être enregistré.'; }
          }
          S.closeSheet(wrap);
          S.refresh(!editing);
          if (docWarning) S.toast('Achat enregistré, mais le justificatif a échoué : ' + docWarning, 'error');
          else S.toast(editing ? 'Achat mis à jour.' : 'Achat enregistré' + (file ? ' avec son justificatif.' : '.'));
        });
      }
    });
  }
  S.actions['new-purchase'] = function () { openPurchaseForm(); };

  function openPurchaseDetail(id) {
    var p = S.state.purchases.filter(function (x) { return x.id === id; })[0];
    if (!p) { S.toast('Achat introuvable.', 'error'); return; }
    var doc = S.purchaseDoc(p.id);
    var body =
      '<div class="detail-hero">' + S.avatar(p.name, S.purMeta(p.category)) + '<div class="row-main"><h3>' + S.esc(p.name) + '</h3><p>' + S.esc(p.category || 'Autre') + (p.store ? ' · ' + S.esc(p.store) : '') + '</p></div></div>' +
      '<div class="detail-amount">' + S.money(p.amount) + '</div>' +
      '<p class="small muted">Acheté le ' + S.fmtDate(p.date, 'long') + '</p>' +
      '<div class="divider"></div>' +
      '<div class="meta-grid">' +
        '<div class="meta-box"><span>Magasin</span><strong>' + (p.store ? S.esc(p.store) : 'Non renseigné') + '</strong></div>' +
        '<div class="meta-box"><span>Catégorie</span><strong>' + S.esc(p.category || 'Autre') + '</strong></div>' +
        '<div class="meta-box"><span>Date d’achat</span><strong>' + S.fmtDate(p.date) + '</strong></div>' +
        '<div class="meta-box"><span>Justificatif</span><strong>' + (doc ? 'Lié' : 'Aucun') + '</strong></div>' +
      '</div>' +
      (p.note ? '<div class="note-box" style="margin-top:10px">' + S.esc(p.note) + '</div>' : '') +
      '<div class="divider"></div>' +
      '<div class="panel-head" style="margin-bottom:8px"><div class="panel-title">' + S.icon('receipt', 17) + ' Ticket ou facture</div></div>' +
      (doc
        ? '<a class="row-card" href="documents.html?open=' + encodeURIComponent(doc.id) + '"><span class="stat-ico ico-violet">' + S.icon(doc.mime === 'application/pdf' ? 'file-text' : 'image', 18) + '</span><div class="row-main"><div class="row-title">' + S.esc(doc.name) + '</div><div class="row-sub">' + S.esc(S.DOC_CATEGORIES[doc.category] || 'Document') + ' <span class="sep"></span> ' + S.fmtBytes(doc.size) + '</div></div><span class="row-chev">' + S.icon('chevron-right', 18) + '</span></a>'
        : '<label class="file-drop"><input id="purDocInput" type="file" accept="image/*,application/pdf"><span>' + S.icon('camera', 23) + '</span><strong>Joindre un ticket ou une facture</strong><span>Photo ou PDF · 20 Mo max</span></label>') +
      '<div class="divider"></div>' +
      '<div class="small muted" style="margin-bottom:8px">Suite pratique</div>' +
      '<div class="action-row" style="margin-top:0"><a class="btn btn-soft btn-sm" href="garanties.html?new=warranty&product=' + encodeURIComponent(p.name) + '&purchaseDate=' + encodeURIComponent(p.date) + '">' + S.icon('shield', 15) + ' Suivre la garantie</a><a class="btn btn-soft btn-sm" href="garanties.html?new=return&product=' + encodeURIComponent(p.name) + '&purchaseDate=' + encodeURIComponent(p.date) + '">' + S.icon('rotate-ccw', 15) + ' Suivre le retour</a></div>' +
      '<div class="action-row"><button type="button" class="btn btn-ghost" data-action="edit-purchase" data-id="' + S.esc(p.id) + '">' + S.icon('pencil', 15) + ' Modifier</button><button type="button" class="btn btn-danger" data-action="delete-purchase" data-id="' + S.esc(p.id) + '">' + S.icon('trash', 15) + ' Supprimer</button></div>';

    S.openSheet({
      title: 'Détail de l’achat',
      body: body,
      onMount: function (wrap) {
        var input = wrap.querySelector('#purDocInput');
        if (input) input.addEventListener('change', async function () {
          var file = input.files && input.files[0];
          if (!file) return;
          var err = S.checkFile(file);
          if (err) { S.toast(err, 'error'); input.value = ''; return; }
          try {
            await S.saveDocumentFile(file, { category: 'ticket', date: p.date, note: 'Ticket lié à ' + p.name, purchaseId: p.id });
            S.closeSheet(wrap);
            S.refresh();
            openPurchaseDetail(p.id);
            S.toast('Justificatif joint à l’achat.');
          } catch (e2) { S.toast(e2 && e2.message ? e2.message : 'Enregistrement impossible.', 'error'); }
        });
      }
    });
  }

  S.actions['open-purchase'] = function (el) { openPurchaseDetail(el.getAttribute('data-id')); };
  S.actions['edit-purchase'] = function (el) { var id = el.getAttribute('data-id'); S.closeAllSheets(); openPurchaseForm(id); };
  S.actions['delete-purchase'] = async function (el) {
    var id = el.getAttribute('data-id');
    var p = S.state.purchases.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var ok = await S.confirm({ title: 'Supprimer cet achat ?', text: '« ' + S.esc(p.name) + ' » sera retiré de tes achats. Son éventuel justificatif restera dans Documents.', confirmLabel: 'Supprimer', danger: true });
    if (!ok) return;
    S.state.documents.forEach(function (d) { if (d.purchaseId === id) d.purchaseId = null; });
    S.state.purchases = S.state.purchases.filter(function (x) { return x.id !== id; });
    S.save();
    S.closeAllSheets();
    S.refresh(true);
    S.toast('Achat supprimé.');
  };
  S.actions['pur-category'] = function (el) { categoryFilter = el.getAttribute('data-category'); S.refresh(); };
  S.actions['reset-pur-filters'] = function () { query = ''; categoryFilter = 'all'; S.refresh(); };
})(window.SAVELY = window.SAVELY || {});


/* ===== 13-documents.js ===== */
/* SAVELY 2 — documents : import, aperçu, classement, suppression */
(function (S) {
  'use strict';

  var initialized = false, query = '', categoryFilter = 'all', pendingOpen = null, pendingNew = false, hydrationToken = 0;

  function ensureInit() {
    if (initialized) return;
    initialized = true;
    try {
      var p = new URLSearchParams(location.search);
      query = p.get('q') || '';
      pendingNew = p.get('new') === '1';
      pendingOpen = p.get('open');
    } catch (e) {}
  }
  function clearUrlParams() {
    try { if (location.search) history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  function filtered() {
    var q = S.norm(query);
    return S.state.documents.filter(function (d) {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      if (!q) return true;
      return S.norm([d.name, d.note, S.DOC_CATEGORIES[d.category]].join(' ')).indexOf(q) >= 0;
    }).sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  }
  function isPdf(d) { return d.mime === 'application/pdf' || /\.pdf$/i.test(d.name || ''); }

  function docCard(d) {
    var label = d.category === 'ticket' ? 'Ticket' : d.category === 'facture' ? 'Facture' : 'Autre';
    var cls = d.category === 'ticket' ? 'badge-green' : d.category === 'facture' ? 'badge-blue' : 'badge-gray';
    var thumb;
    if (isPdf(d)) {
      thumb = '<span class="doc-type">' + label + '</span><div class="pdf-ico">' + S.icon('file-text', 34) + '<span>PDF</span></div>';
    } else {
      thumb = '<span class="doc-type">' + label + '</span><span data-thumb-placeholder style="color:var(--muted-2)">' + S.icon('image', 30) + '</span>';
    }
    return '<button type="button" class="doc-card" data-action="open-doc" data-id="' + S.esc(d.id) + '">' +
      '<div class="doc-thumb" data-doc-thumb="' + S.esc(d.id) + '" data-pdf="' + (isPdf(d) ? '1' : '0') + '">' + thumb + '</div>' +
      '<div class="doc-info"><div class="doc-name">' + S.esc(d.name) + '</div><div class="doc-meta"><span>' + S.fmtDate(d.date, 'short') + '</span><span>·</span><span>' + S.fmtBytes(d.size) + '</span></div></div>' +
    '</button>';
  }

  S.PAGES.documents = {
    html: function () {
      ensureInit();
      var st = S.state;
      var docs = st.documents;
      var list = filtered();
      var bytes = docs.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      var count = function (c) { return docs.filter(function (d) { return d.category === c; }).length; };

      var html = '<div class="page-head"><div><div class="eyebrow">Mes preuves</div><h1 class="page-title">Tickets & factures</h1><p class="page-sub">' + (docs.length ? docs.length + ' ' + S.plural(docs.length, 'document', 'documents') + ' · ' + S.fmtBytes(bytes) + ' stockés sur cet appareil.' : 'Importe tes tickets, factures et PDF. Tout reste sur ton appareil, disponible même hors ligne.') + '</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="new-doc">' + S.icon('plus', 17) + ' Ajouter un document</button></div></div>';

      if (docs.length) {
        html += '<div class="pill-row"><div class="sum-pill"><span>Documents</span><strong>' + docs.length + '</strong></div><div class="sum-pill"><span>Tickets</span><strong>' + count('ticket') + '</strong></div><div class="sum-pill"><span>Factures</span><strong>' + count('facture') + '</strong></div><div class="sum-pill"><span>Stockage</span><strong>' + S.fmtBytes(bytes) + '</strong></div></div>';
        html += '<div class="toolbar"><div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="docSearch" type="search" placeholder="Rechercher un document, une note…" value="' + S.esc(query) + '" autocomplete="off"><button type="button" class="search-clear" id="docSearchClear"' + (query ? '' : ' hidden') + ' aria-label="Effacer">' + S.icon('x', 16) + '</button></div>' +
          '<div class="chips">' + [['all', 'Tous', docs.length], ['ticket', 'Tickets', count('ticket')], ['facture', 'Factures', count('facture')], ['autre', 'Autres', count('autre')]].map(function (x) {
            return '<button type="button" class="chip' + (categoryFilter === x[0] ? ' active' : '') + '" data-action="doc-category" data-category="' + x[0] + '">' + x[1] + ' · ' + x[2] + '</button>';
          }).join('') + '</div></div>';
      }

      if (!docs.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('file-text', 27) + '</div><h3>Ton premier justificatif</h3><p>Prends en photo un ticket ou importe une facture PDF. SAVELY le range, l’affiche hors ligne et te permet de le retrouver en un mot.</p><button type="button" class="btn btn-primary" data-action="new-doc">' + S.icon('upload', 16) + ' Importer un document</button></div>';
      } else if (!list.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('search', 25) + '</div><h3>Aucun résultat</h3><p>Aucun document ne correspond à ces filtres.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-doc-filters">Réinitialiser les filtres</button></div>';
      } else {
        html += '<div class="doc-grid">' + list.map(docCard).join('') + '</div>';
      }
      html += '<p class="footer-note">Tes fichiers sont enregistrés dans le stockage privé de ce navigateur. Ils ne sont jamais envoyés sur Internet.</p>';
      return html;
    },
    mount: function (view) {
      ensureInit();
      var search = view.querySelector('#docSearch');
      var clear = view.querySelector('#docSearchClear');
      if (search) search.addEventListener('input', S.debounce(function () { query = search.value; var pos = search.selectionStart; S.refresh(); var next = document.getElementById('docSearch'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } }, 220));
      if (clear) clear.addEventListener('click', function () { query = ''; S.refresh(); });

      var token = ++hydrationToken;
      S.qsa('[data-doc-thumb]', view).forEach(function (slot) {
        if (slot.getAttribute('data-pdf') === '1') return;
        var id = slot.getAttribute('data-doc-thumb');
        S.docURL(id).then(function (url) {
          if (token !== hydrationToken) return;
          if (!url) {
            var ph = slot.querySelector('[data-thumb-placeholder]');
            if (ph) { ph.textContent = 'Fichier introuvable'; ph.style.fontSize = '10px'; ph.style.padding = '8px'; }
            return;
          }
          var img = document.createElement('img');
          img.alt = '';
          img.loading = 'lazy';
          img.src = url;
          var ph2 = slot.querySelector('[data-thumb-placeholder]');
          if (ph2) ph2.remove();
          slot.appendChild(img);
          img.addEventListener('error', function () { img.remove(); var s = document.createElement('span'); s.className = 'tiny muted'; s.style.padding = '8px'; s.textContent = 'Aperçu indisponible'; slot.appendChild(s); });
        }).catch(function () {});
      });

      if (pendingOpen) { var id = pendingOpen; pendingOpen = null; clearUrlParams(); setTimeout(function () { openDocDetail(id); }, 60); }
      else if (pendingNew) { pendingNew = false; clearUrlParams(); setTimeout(function () { openUploadSheet(); }, 60); }
    }
  };

  /* ---------- Import ---------- */
  function openUploadSheet() {
    var body =
      '<form id="uploadForm" novalidate autocomplete="off"><div class="form-grid">' +
        '<div class="field"><label>Fichiers</label><label class="file-drop"><input id="dfFiles" type="file" accept="image/*,application/pdf" multiple><span>' + S.icon('upload', 24) + '</span><strong data-file-label>Choisir des images ou des PDF</strong><span>Tu peux sélectionner plusieurs fichiers ou prendre une photo · 20 Mo max par fichier</span></label><span class="field-error" data-err="files">Choisis au moins un fichier.</span></div>' +
        '<div class="form-grid two">' +
          '<div class="field"><label for="dfCategory">Type de document</label><select class="select" id="dfCategory"><option value="ticket">Ticket de caisse</option><option value="facture">Facture</option><option value="autre">Autre document</option></select></div>' +
          '<div class="field"><label for="dfDate">Date du document</label><input class="input" id="dfDate" type="date" max="' + S.todayISO() + '" value="' + S.todayISO() + '"></div>' +
        '</div>' +
        '<div class="field"><label for="dfNote">Note commune <span class="opt">facultatif</span></label><input class="input" id="dfNote" type="text" maxlength="200" placeholder="Ex. cours de yoga, garantie TV…"></div>' +
        '<div class="form-note">' + S.icon('lock', 16) + '<span>Les fichiers restent sur cet appareil. Tu pourras renommer et modifier les informations de chaque document après l’import.</span></div>' +
      '</div></form>';
    var footer = '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="uploadForm" id="uploadSubmit" class="btn btn-primary">' + S.icon('upload', 16) + ' Enregistrer</button>';
    S.openSheet({
      title: 'Ajouter un document',
      subtitle: 'Tickets, factures, PDF ou photos utiles.',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        S.bindFileDrop(wrap);
        var form = wrap.querySelector('#uploadForm');
        var input = wrap.querySelector('#dfFiles');
        var btn = wrap.querySelector('#uploadSubmit');
        var errEl = wrap.querySelector('[data-err="files"]');
        input.addEventListener('change', function () { errEl.classList.remove('show'); });
        form.addEventListener('submit', async function (e) {
          e.preventDefault();
          var files = Array.prototype.slice.call(input.files || []);
          if (!files.length) { errEl.textContent = 'Choisis au moins un fichier.'; errEl.classList.add('show'); return; }
          var category = wrap.querySelector('#dfCategory').value;
          var date = wrap.querySelector('#dfDate').value || S.todayISO();
          var note = wrap.querySelector('#dfNote').value.trim().slice(0, 200);
          btn.disabled = true;
          var original = btn.innerHTML;
          var added = 0, errors = [];
          for (var i = 0; i < files.length; i++) {
            var f = files[i];
            try {
              await S.saveDocumentFile(f, { category: category, date: date, note: note });
              added += 1;
            } catch (err) { errors.push((f.name || 'Fichier') + ' : ' + (err && err.message ? err.message : 'erreur')); }
          }
          btn.disabled = false;
          btn.innerHTML = original;
          if (!added) { errEl.textContent = errors[0] || 'Aucun fichier n’a pu être enregistré.'; errEl.classList.add('show'); return; }
          S.closeSheet(wrap);
          S.refresh(true);
          if (errors.length) S.toast(added + ' ajouté' + (added > 1 ? 's' : '') + ', ' + errors.length + ' ignoré' + (errors.length > 1 ? 's' : '') + '.', 'error');
          else S.toast(added + ' ' + S.plural(added, 'document ajouté', 'documents ajoutés') + '.');
        });
      }
    });
  }
  S.actions['new-doc'] = function () { openUploadSheet(); };

  /* ---------- Aperçu ---------- */
  function openDocDetail(id) {
    var d = S.state.documents.filter(function (x) { return x.id === id; })[0];
    if (!d) { S.toast('Document introuvable.', 'error'); return; }
    var linked = d.purchaseId ? S.state.purchases.filter(function (p) { return p.id === d.purchaseId; })[0] : null;
    var body =
      '<div id="docPreviewBox" class="preview-wrap"><div class="small muted">Chargement de l’aperçu…</div></div>' +
      '<div class="action-row" style="margin-top:12px"><a class="btn btn-soft btn-sm" id="docOpenLink" target="_blank" rel="noopener" href="#">' + S.icon('eye', 15) + ' Ouvrir en grand</a><a class="btn btn-ghost btn-sm" id="docDownloadLink" href="#" download="' + S.esc(d.name) + '">' + S.icon('download', 15) + ' Télécharger</a></div>' +
      '<div class="divider"></div>' +
      '<div class="meta-grid">' +
        '<div class="meta-box"><span>Type</span><strong>' + S.esc(S.DOC_CATEGORIES[d.category] || 'Document') + '</strong></div>' +
        '<div class="meta-box"><span>Date du document</span><strong>' + S.fmtDate(d.date) + '</strong></div>' +
        '<div class="meta-box"><span>Format</span><strong>' + (isPdf(d) ? 'PDF' : 'Image') + ' · ' + S.fmtBytes(d.size) + '</strong></div>' +
        '<div class="meta-box"><span>Ajouté le</span><strong>' + S.fmtDate(S.toISO(d.createdAt ? new Date(d.createdAt) : new Date())) + '</strong></div>' +
      '</div>' +
      (linked ? '<div class="card-flat" style="margin-top:10px;display:flex;align-items:center;gap:10px"><span class="stat-ico ico-blue">' + S.icon('shopping-bag', 17) + '</span><div class="row-main"><div class="tiny muted">Lié à l’achat</div><div class="row-title">' + S.esc(linked.name) + ' · ' + S.money(linked.amount) + '</div></div></div>' : '') +
      (d.note ? '<div class="note-box" style="margin-top:10px">' + S.esc(d.note) + '</div>' : '') +
      '<div class="action-row"><button type="button" class="btn btn-ghost" data-action="edit-doc" data-id="' + S.esc(d.id) + '">' + S.icon('pencil', 15) + ' Renommer / classer</button><button type="button" class="btn btn-danger" data-action="delete-doc" data-id="' + S.esc(d.id) + '">' + S.icon('trash', 15) + ' Supprimer</button></div>';

    S.openSheet({
      title: S.esc(d.name),
      subtitle: 'Aperçu du document',
      size: 'full',
      body: body,
      onMount: function (wrap) {
        var box = wrap.querySelector('#docPreviewBox');
        var openLink = wrap.querySelector('#docOpenLink');
        var dlLink = wrap.querySelector('#docDownloadLink');
        S.docURL(d.id).then(function (url) {
          if (!url) {
            box.innerHTML = '<div class="empty" style="border:0;padding:30px 16px"><div class="empty-ico">' + S.icon('alert-triangle', 24) + '</div><h3>Fichier introuvable</h3><p>Le fichier n’est plus dans le stockage de cet appareil.</p></div>';
            openLink.classList.add('disabled'); openLink.removeAttribute('href'); dlLink.removeAttribute('href');
            return;
          }
          openLink.href = url;
          dlLink.href = url;
          if (isPdf(d)) {
            box.innerHTML = '<iframe id="docFrame" src="' + url + '" title="' + S.esc(d.name) + '"></iframe>';
          } else {
            box.innerHTML = '';
            var img = document.createElement('img');
            img.src = url;
            img.alt = d.name;
            box.appendChild(img);
            img.addEventListener('error', function () { box.innerHTML = '<div class="empty" style="border:0;padding:30px 16px"><div class="empty-ico">' + S.icon('image', 24) + '</div><h3>Aperçu impossible</h3><p>Ce format d’image n’est pas affichable dans ce navigateur. Tu peux quand même essayer de l’ouvrir en grand.</p></div>'; });
          }
        }).catch(function () {
          box.innerHTML = '<div class="empty" style="border:0;padding:30px 16px"><div class="empty-ico">' + S.icon('alert-triangle', 24) + '</div><h3>Stockage indisponible</h3><p>Impossible de relire ce document pour le moment.</p></div>';
        });
      }
    });
  }
  S.actions['open-doc'] = function (el) { openDocDetail(el.getAttribute('data-id')); };

  /* ---------- Métadonnées ---------- */
  function openDocMetaForm(id) {
    var d = S.state.documents.filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    var purchases = S.state.purchases.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    var body =
      '<form id="docMetaForm" novalidate autocomplete="off"><div class="form-grid">' +
        '<div class="field"><label for="dmName">Nom du document</label><input class="input" id="dmName" type="text" maxlength="120" value="' + S.esc(d.name) + '" required><span class="field-error" data-err="name">Indique un nom pour ce document.</span></div>' +
        '<div class="form-grid two">' +
          '<div class="field"><label for="dmCategory">Type</label><select class="select" id="dmCategory">' + Object.keys(S.DOC_CATEGORIES).map(function (k) { return '<option value="' + k + '"' + (d.category === k ? ' selected' : '') + '>' + S.esc(S.DOC_CATEGORIES[k]) + '</option>'; }).join('') + '</select></div>' +
          '<div class="field"><label for="dmDate">Date du document</label><input class="input" id="dmDate" type="date" max="' + S.todayISO() + '" value="' + S.esc(d.date) + '"></div>' +
        '</div>' +
        '<div class="field"><label for="dmPurchase">Achat lié <span class="opt">facultatif</span></label><select class="select" id="dmPurchase"><option value="">Aucun achat lié</option>' + purchases.map(function (p) { return '<option value="' + S.esc(p.id) + '"' + (d.purchaseId === p.id ? ' selected' : '') + '>' + S.esc(p.name) + ' · ' + S.fmtDate(p.date) + ' · ' + S.money(p.amount) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="dmNote">Note <span class="opt">facultatif</span></label><textarea class="textarea" id="dmNote" maxlength="300">' + S.esc(d.note || '') + '</textarea></div>' +
      '</div></form>';
    S.openSheet({
      title: 'Renommer / classer',
      subtitle: 'Ces informations servent à retrouver le document plus vite.',
      body: body,
      footer: '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="docMetaForm" class="btn btn-primary">' + S.icon('check', 16) + ' Enregistrer</button>',
      onMount: function (wrap) {
        var form = wrap.querySelector('#docMetaForm'), nameEl = wrap.querySelector('#dmName'), dateEl = wrap.querySelector('#dmDate'), errEl = wrap.querySelector('[data-err="name"]');
        nameEl.addEventListener('input', function () { nameEl.classList.remove('invalid'); errEl.classList.remove('show'); });
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var name = nameEl.value.trim();
          if (!name) { nameEl.classList.add('invalid'); errEl.classList.add('show'); return; }
          d.name = name.slice(0, 120);
          d.category = wrap.querySelector('#dmCategory').value;
          d.date = S.parseISO(dateEl.value) && dateEl.value <= S.todayISO() ? dateEl.value : d.date;
          d.purchaseId = wrap.querySelector('#dmPurchase').value || null;
          d.note = wrap.querySelector('#dmNote').value.trim().slice(0, 300);
          S.save();
          S.closeAllSheets();
          S.refresh();
          S.toast('Document mis à jour.');
          openDocDetail(d.id);
        });
      }
    });
  }
  S.actions['edit-doc'] = function (el) { openDocMetaForm(el.getAttribute('data-id')); };
  S.actions['delete-doc'] = async function (el) {
    var id = el.getAttribute('data-id');
    var d = S.state.documents.filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    var ok = await S.confirm({ title: 'Supprimer ce document ?', text: '« ' + S.esc(d.name) + ' » et son fichier seront définitivement supprimés de cet appareil.', confirmLabel: 'Supprimer', danger: true });
    if (!ok) return;
    await S.deleteDocument(id);
    S.closeAllSheets();
    S.refresh(true);
    S.toast('Document supprimé.');
  };
  S.actions['doc-category'] = function (el) { categoryFilter = el.getAttribute('data-category'); S.refresh(); };
  S.actions['reset-doc-filters'] = function () { query = ''; categoryFilter = 'all'; S.refresh(); };
})(window.SAVELY = window.SAVELY || {});


/* ===== 14-warranties.js ===== */
/* SAVELY 2 — garanties et retours : suivi des dates limites */
(function (S) {
  'use strict';

  var initialized = false, query = '', tab = 'warranties', pendingOpen = null, pendingNew = null, prefill = {};

  function ensureInit() {
    if (initialized) return;
    initialized = true;
    try {
      var p = new URLSearchParams(location.search);
      tab = p.get('tab') === 'returns' ? 'returns' : 'warranties';
      query = p.get('q') || '';
      pendingOpen = p.get('open');
      var nw = p.get('new');
      if (nw === 'warranty' || nw === 'return') {
        pendingNew = nw;
        prefill = { product: p.get('product') || '', purchaseDate: p.get('purchaseDate') || '' };
      }
    } catch (e) {}
  }
  function clearUrlParams() { try { if (location.search) history.replaceState(null, '', location.pathname); } catch (e) {} }
  function statusRank(key) { return { soon: 0, active: 1, incomplete: 2, expired: 3 }[key] || 4; }

  function warrantyRow(w) {
    var st = S.warrantyStatus(w);
    var meta = st.key === 'expired' ? { color: '#FCA5A5', bg: 'rgba(248,113,113,.16)' } : st.key === 'soon' ? { color: '#FCD34D', bg: 'rgba(251,191,36,.16)' } : { color: '#86EFAC', bg: 'rgba(74,222,128,.15)' };
    return '<button type="button" class="row-card" data-action="open-warranty" data-id="' + S.esc(w.id) + '">' + S.avatar(w.product, meta) +
      '<div class="row-main"><div class="row-title">' + S.esc(w.product) + '</div><div class="row-sub">' + S.esc(S.WARRANTY_TYPES[w.type] || 'Garantie') + (w.durationMonths ? ' <span class="sep"></span> ' + S.esc(w.durationMonths) + ' mois' : '') + (w.purchaseDate ? ' <span class="sep"></span> acheté le ' + S.fmtDate(w.purchaseDate, 'short') : '') + ' <span class="badge ' + st.badge + '">' + st.label + '</span></div></div>' +
      '<div class="row-right"><span class="row-amount" style="font-size:12.5px">' + S.fmtDate(st.end, 'short') + '</span><span class="row-meta">' + (st.key === 'expired' ? 'fin de garantie' : st.key === 'soon' ? 'dans ' + st.days + ' j' : st.days !== null ? 'dans ' + st.days + ' j' : 'à compléter') + '</span></div></button>';
  }
  function returnRow(r) {
    var st = S.returnStatus(r);
    var meta = st.key === 'expired' ? { color: '#FCA5A5', bg: 'rgba(248,113,113,.16)' } : st.key === 'soon' ? { color: '#FCD34D', bg: 'rgba(251,191,36,.16)' } : { color: '#F9A8D4', bg: 'rgba(244,114,182,.16)' };
    return '<button type="button" class="row-card" data-action="open-return" data-id="' + S.esc(r.id) + '">' + S.avatar(r.product, meta) +
      '<div class="row-main"><div class="row-title">' + S.esc(r.product) + '</div><div class="row-sub">' + S.esc(S.RETURN_POLICIES[r.policy] || 'Politique non précisée') + (r.purchaseDate ? ' <span class="sep"></span> acheté le ' + S.fmtDate(r.purchaseDate, 'short') : '') + ' <span class="badge ' + st.badge + '">' + st.label + '</span></div></div>' +
      '<div class="row-right"><span class="row-amount" style="font-size:12.5px">' + S.fmtDate(st.end, 'short') + '</span><span class="row-meta">' + (st.key === 'expired' ? 'délai dépassé' : st.key === 'soon' ? 'dans ' + st.days + ' j' : st.days !== null ? 'dans ' + st.days + ' j' : 'à compléter') + '</span></div></button>';
  }

  S.PAGES.warranties = {
    html: function () {
      ensureInit();
      var st = S.state;
      var q = S.norm(query);
      var allW = st.warranties, allR = st.returns;
      var isW = tab === 'warranties';
      var items = isW ? allW.filter(function (w) { return !q || S.norm([w.product, w.source, w.note, S.WARRANTY_TYPES[w.type]].join(' ')).indexOf(q) >= 0; }) : allR.filter(function (r) { return !q || S.norm([r.product, r.source, r.note, S.RETURN_POLICIES[r.policy]].join(' ')).indexOf(q) >= 0; });
      items = items.slice().sort(function (a, b) {
        var sa = isW ? S.warrantyStatus(a) : S.returnStatus(a), sb = isW ? S.warrantyStatus(b) : S.returnStatus(b);
        if (statusRank(sa.key) !== statusRank(sb.key)) return statusRank(sa.key) - statusRank(sb.key);
        return String(sa.end || '9999').localeCompare(String(sb.end || '9999'));
      });
      var wSoon = allW.filter(function (w) { return S.warrantyStatus(w).key === 'soon'; }).length;
      var wActive = allW.filter(function (w) { return S.warrantyStatus(w).key === 'active'; }).length;
      var wExpired = allW.filter(function (w) { return S.warrantyStatus(w).key === 'expired'; }).length;
      var rSoon = allR.filter(function (r) { return S.returnStatus(r).key === 'soon'; }).length;
      var rActive = allR.filter(function (r) { return S.returnStatus(r).key === 'active'; }).length;
      var rExpired = allR.filter(function (r) { return S.returnStatus(r).key === 'expired'; }).length;

      var html = '<div class="page-head"><div><div class="eyebrow">Sous surveillance</div><h1 class="page-title">Garanties & retours</h1><p class="page-sub">Déclare les durées et les dates que tu connais : SAVELY te prévient avant qu’il ne soit trop tard.</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="new-' + (isW ? 'warranty' : 'return') + '">' + S.icon('plus', 17) + (isW ? ' Nouvelle garantie' : ' Nouveau retour') + '</button></div></div>';

      html += '<div class="seg" role="tablist" style="margin-bottom:14px"><button type="button" role="tab" aria-selected="' + isW + '" class="' + (isW ? 'active' : '') + '" data-action="warranty-tab" data-tab="warranties">' + S.icon('shield', 15) + ' Garanties · ' + allW.length + '</button><button type="button" role="tab" aria-selected="' + !isW + '" class="' + (!isW ? 'active' : '') + '" data-action="warranty-tab" data-tab="returns">' + S.icon('rotate-ccw', 15) + ' Retours · ' + allR.length + '</button></div>';

      html += '<div class="pill-row">' + (isW
        ? '<div class="sum-pill"><span>Actives</span><strong>' + wActive + '</strong></div><div class="sum-pill" style="border-color:rgba(251,191,36,.2)"><span style="color:#FCD34D">Expirent bientôt</span><strong style="color:#FCD34D">' + wSoon + '</strong></div><div class="sum-pill"><span>Expirées</span><strong>' + wExpired + '</strong></div>'
        : '<div class="sum-pill"><span>Ouverts</span><strong>' + rActive + '</strong></div><div class="sum-pill" style="border-color:rgba(251,191,36,.2)"><span style="color:#FCD34D">Retours proches</span><strong style="color:#FCD34D">' + rSoon + '</strong></div><div class="sum-pill"><span>Dépassés</span><strong>' + rExpired + '</strong></div>') + '</div>';

      if (allW.length || allR.length) {
        html += '<div class="toolbar"><div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="warSearch" type="search" placeholder="' + (isW ? 'Rechercher un produit, une durée, une source…' : 'Rechercher un produit, une politique…') + '" value="' + S.esc(query) + '" autocomplete="off"><button type="button" class="search-clear" id="warSearchClear"' + (query ? '' : ' hidden') + ' aria-label="Effacer">' + S.icon('x', 16) + '</button></div></div>';
      }

      var totalInTab = isW ? allW.length : allR.length;
      if (!totalInTab) {
        if (isW) html += '<div class="empty"><div class="empty-ico">' + S.icon('shield', 27) + '</div><h3>Aucune garantie suivie</h3><p>Note le produit, la date d’achat et la durée que tu connais. La date de fin est calculée automatiquement et t’est rappelée avant expiration.</p><button type="button" class="btn btn-primary" data-action="new-warranty">' + S.icon('plus', 16) + ' Ajouter une garantie</button></div>';
        else html += '<div class="empty"><div class="empty-ico">' + S.icon('rotate-ccw', 27) + '</div><h3>Aucun retour à suivre</h3><p>Ajoute un produit acheté récemment et sa date limite de retour, ou le délai en jours accordé par le magasin. Tu seras prévenu avant la fin.</p><button type="button" class="btn btn-primary" data-action="new-return">' + S.icon('plus', 16) + ' Ajouter un retour</button></div>';
      } else if (!items.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('search', 25) + '</div><h3>Aucun résultat</h3><p>Aucun élément ne correspond à « ' + S.esc(query) + ' » dans cet onglet.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-war-filters">Effacer la recherche</button></div>';
      } else {
        html += '<div class="list">' + items.map(isW ? warrantyRow : returnRow).join('') + '</div>';
      }
      html += '<p class="footer-note">SAVELY n’invente aucune durée légale ou commerciale : les dates affichées viennent uniquement de ce que tu déclares.</p>';
      return html;
    },
    mount: function (view) {
      ensureInit();
      var search = view.querySelector('#warSearch');
      var clear = view.querySelector('#warSearchClear');
      if (search) search.addEventListener('input', S.debounce(function () { query = search.value; var pos = search.selectionStart; S.refresh(); var next = document.getElementById('warSearch'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } }, 220));
      if (clear) clear.addEventListener('click', function () { query = ''; S.refresh(); });
      if (pendingOpen) {
        var id = pendingOpen; pendingOpen = null; clearUrlParams();
        setTimeout(function () { if (tab === 'returns') openReturnDetail(id); else openWarrantyDetail(id); }, 60);
      } else if (pendingNew) {
        var type = pendingNew; pendingNew = null; clearUrlParams();
        setTimeout(function () { if (type === 'return') openReturnForm(null, prefill); else openWarrantyForm(null, prefill); }, 60);
      }
    }
  };

  /* ---------- Formulaire garantie ---------- */
  function openWarrantyForm(id, defaults) {
    var editing = id ? S.state.warranties.filter(function (w) { return w.id === id; })[0] : null;
    var w = editing || Object.assign({ product: '', purchaseDate: S.todayISO(), durationMonths: '', type: 'inconnue', source: '', note: '' }, defaults || {});
    if (!S.parseISO(w.purchaseDate)) w.purchaseDate = S.todayISO();
    var body =
      '<form id="warrantyForm" novalidate autocomplete="off"><div class="form-grid two">' +
        '<div class="field span-2"><label for="wfProduct">Produit</label><input class="input" id="wfProduct" type="text" maxlength="100" placeholder="Ex. Téléviseur, smartphone, lave-linge…" value="' + S.esc(w.product) + '" required><span class="field-error" data-err="product">Indique le nom du produit.</span></div>' +
        '<div class="field"><label for="wfPurchase">Date d’achat</label><input class="input" id="wfPurchase" type="date" max="' + S.todayISO() + '" value="' + S.esc(w.purchaseDate) + '" required><span class="field-error" data-err="purchase">Choisis une date valide, pas dans le futur.</span></div>' +
        '<div class="field"><label for="wfMonths">Durée de garantie (mois)</label><input class="input" id="wfMonths" type="number" inputmode="numeric" min="1" max="1200" step="1" placeholder="Ex. 24" value="' + S.esc(w.durationMonths === 0 ? '' : w.durationMonths) + '" required><span class="field-error" data-err="months">Indique une durée en mois (1 à 1200).</span></div>' +
        '<div class="field span-2"><label for="wfType">Type de garantie</label><select class="select" id="wfType">' + Object.keys(S.WARRANTY_TYPES).map(function (k) { return '<option value="' + k + '"' + (w.type === k ? ' selected' : '') + '>' + S.WARRANTY_TYPES[k] + '</option>'; }).join('') + '</select></div>' +
        '<div class="field span-2"><label for="wfSource">Source <span class="opt">facultatif</span></label><input class="input" id="wfSource" type="text" maxlength="160" placeholder="Ex. ticket de caisse, facture, notice, site du vendeur…" value="' + S.esc(w.source || '') + '"></div>' +
        '<div class="field span-2"><label for="wfNote">Note <span class="opt">facultatif</span></label><textarea class="textarea" id="wfNote" maxlength="300" placeholder="Ex. numéro de série, conditions particulières…">' + S.esc(w.note || '') + '</textarea></div>' +
        '<div class="span-2 form-note" id="wfPreview">' + S.icon('calendar', 16) + '<span>Renseigne la date d’achat et la durée pour voir la date de fin estimée.</span></div>' +
      '</div></form>';
    var footer = '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="warrantyForm" class="btn btn-primary">' + S.icon('check', 16) + (editing ? ' Enregistrer' : ' Ajouter la garantie') + '</button>';
    S.openSheet({
      title: editing ? 'Modifier la garantie' : 'Nouvelle garantie',
      subtitle: 'La date de fin est calculée à partir de ce que tu déclares.',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        var form = wrap.querySelector('#warrantyForm');
        var productEl = wrap.querySelector('#wfProduct'), purchaseEl = wrap.querySelector('#wfPurchase'), monthsEl = wrap.querySelector('#wfMonths');
        var preview = wrap.querySelector('#wfPreview');
        function showErr(key, show) { var el = wrap.querySelector('[data-err="' + key + '"]'); if (el) el.classList.toggle('show', !!show); }
        function updatePreview() {
          var d = purchaseEl.value, m = parseInt(monthsEl.value, 10);
          if (S.parseISO(d) && m > 0) {
            var end = S.addMonthsISO(d, m);
            var days = S.diffDays(S.todayISO(), end);
            preview.innerHTML = S.icon('calendar', 16) + '<span>Fin de garantie calculée : <strong>' + S.fmtDate(end, 'long') + '</strong> (' + (days < 0 ? 'déjà expirée' : S.relativeDay(end)) + ').</span>';
          } else preview.innerHTML = S.icon('calendar', 16) + '<span>Renseigne la date d’achat et la durée pour voir la date de fin estimée.</span>';
        }
        productEl.addEventListener('input', function () { productEl.classList.remove('invalid'); showErr('product', false); });
        purchaseEl.addEventListener('change', function () { purchaseEl.classList.remove('invalid'); showErr('purchase', false); updatePreview(); });
        monthsEl.addEventListener('input', function () { monthsEl.classList.remove('invalid'); showErr('months', false); updatePreview(); });
        updatePreview();
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var product = productEl.value.trim(), purchase = purchaseEl.value, months = parseInt(monthsEl.value, 10), valid = true;
          if (!product) { valid = false; productEl.classList.add('invalid'); showErr('product', true); }
          if (!S.parseISO(purchase) || purchase > S.todayISO()) { valid = false; purchaseEl.classList.add('invalid'); showErr('purchase', true); }
          if (!isFinite(months) || months < 1 || months > 1200) { valid = false; monthsEl.classList.add('invalid'); showErr('months', true); }
          if (!valid) return;
          var data = { product: product.slice(0, 100), purchaseDate: purchase, durationMonths: months, type: wrap.querySelector('#wfType').value, source: wrap.querySelector('#wfSource').value.trim().slice(0, 160), note: wrap.querySelector('#wfNote').value.trim().slice(0, 300), updatedAt: Date.now() };
          if (editing) { Object.assign(editing, data); S.save(); S.closeSheet(wrap); S.refresh(); S.toast('Garantie mise à jour.'); }
          else { S.state.warranties.push(Object.assign({ id: S.uid('war'), createdAt: Date.now() }, data)); S.save(); S.closeSheet(wrap); S.refresh(true); S.toast('Garantie ajoutée.'); }
        });
      }
    });
  }
  S.actions['new-warranty'] = function () { openWarrantyForm(null); };

  /* ---------- Formulaire retour ---------- */
  function openReturnForm(id, defaults) {
    var editing = id ? S.state.returns.filter(function (r) { return r.id === id; })[0] : null;
    var r = editing || Object.assign({ product: '', purchaseDate: S.todayISO(), days: '', deadline: '', policy: 'inconnue', source: '', note: '' }, defaults || {});
    if (!S.parseISO(r.purchaseDate)) r.purchaseDate = S.todayISO();
    var mode = r.deadline ? 'date' : 'days';
    var body =
      '<form id="returnForm" novalidate autocomplete="off"><div class="form-grid two">' +
        '<div class="field span-2"><label for="rfProduct">Produit</label><input class="input" id="rfProduct" type="text" maxlength="100" placeholder="Ex. Casque, veste, matelas…" value="' + S.esc(r.product) + '" required><span class="field-error" data-err="product">Indique le nom du produit.</span></div>' +
        '<div class="field"><label for="rfPurchase">Date d’achat</label><input class="input" id="rfPurchase" type="date" max="' + S.todayISO() + '" value="' + S.esc(r.purchaseDate) + '" required><span class="field-error" data-err="purchase">Choisis une date valide, pas dans le futur.</span></div>' +
        '<div class="field"><label for="rfPolicy">Politique de retour</label><select class="select" id="rfPolicy">' + Object.keys(S.RETURN_POLICIES).map(function (k) { return '<option value="' + k + '"' + (r.policy === k ? ' selected' : '') + '>' + S.RETURN_POLICIES[k] + '</option>'; }).join('') + '</select></div>' +
        '<div class="field span-2"><label for="rfMode">Comment connaître la date limite ?</label><select class="select" id="rfMode"><option value="days"' + (mode === 'days' ? ' selected' : '') + '>Délai en jours après l’achat</option><option value="date"' + (mode === 'date' ? ' selected' : '') + '>Date limite connue</option></select></div>' +
        '<div class="field" id="rfDaysField"><label for="rfDays">Délai (jours)</label><input class="input" id="rfDays" type="number" inputmode="numeric" min="1" max="730" step="1" placeholder="Ex. 14" value="' + S.esc(r.days || '') + '"><span class="field-error" data-err="days">Indique un délai entre 1 et 730 jours.</span></div>' +
        '<div class="field" id="rfDateField"><label for="rfDeadline">Date limite de retour</label><input class="input" id="rfDeadline" type="date" value="' + S.esc(r.deadline || '') + '"><span class="field-error" data-err="deadline">Choisis une date valide, après l’achat.</span></div>' +
        '<div class="field span-2"><label for="rfSource">Source <span class="opt">facultatif</span></label><input class="input" id="rfSource" type="text" maxlength="160" placeholder="Ex. conditions du magasin, confirmation de commande…" value="' + S.esc(r.source || '') + '"></div>' +
        '<div class="field span-2"><label for="rfNote">Note <span class="opt">facultatif</span></label><textarea class="textarea" id="rfNote" maxlength="300" placeholder="Ex. emballage à garder, numéro de commande…">' + S.esc(r.note || '') + '</textarea></div>' +
        '<div class="span-2 form-note" id="rfPreview">' + S.icon('rotate-ccw', 16) + '<span>Renseigne le délai ou la date limite pour voir le résultat.</span></div>' +
      '</div></form>';
    var footer = '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="returnForm" class="btn btn-primary">' + S.icon('check', 16) + (editing ? ' Enregistrer' : ' Ajouter le retour') + '</button>';
    S.openSheet({
      title: editing ? 'Modifier le retour' : 'Nouveau retour',
      subtitle: 'Un délai de retour ou une date limite, sans oublier la source.',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        var form = wrap.querySelector('#returnForm');
        var productEl = wrap.querySelector('#rfProduct'), purchaseEl = wrap.querySelector('#rfPurchase'), modeEl = wrap.querySelector('#rfMode'), daysEl = wrap.querySelector('#rfDays'), deadlineEl = wrap.querySelector('#rfDeadline');
        var daysField = wrap.querySelector('#rfDaysField'), dateField = wrap.querySelector('#rfDateField'), preview = wrap.querySelector('#rfPreview');
        function showErr(key, show) { var el = wrap.querySelector('[data-err="' + key + '"]'); if (el) el.classList.toggle('show', !!show); }
        function syncMode() { var isDays = modeEl.value === 'days'; daysField.style.display = isDays ? '' : 'none'; dateField.style.display = isDays ? 'none' : ''; updatePreview(); }
        function updatePreview() {
          var d = purchaseEl.value, days = parseInt(daysEl.value, 10), deadline = deadlineEl.value;
          var end = '';
          if (modeEl.value === 'days' && S.parseISO(d) && days > 0) end = S.addDaysISO(d, days);
          if (modeEl.value === 'date' && S.parseISO(deadline)) end = deadline;
          if (end) { var n = S.diffDays(S.todayISO(), end); preview.innerHTML = S.icon('rotate-ccw', 16) + '<span>Date limite : <strong>' + S.fmtDate(end, 'long') + '</strong> (' + (n < 0 ? 'déjà dépassée' : S.relativeDay(end)) + ').</span>'; }
          else preview.innerHTML = S.icon('rotate-ccw', 16) + '<span>Renseigne le délai ou la date limite pour voir le résultat.</span>';
        }
        productEl.addEventListener('input', function () { productEl.classList.remove('invalid'); showErr('product', false); });
        purchaseEl.addEventListener('change', function () { purchaseEl.classList.remove('invalid'); showErr('purchase', false); updatePreview(); });
        daysEl.addEventListener('input', function () { daysEl.classList.remove('invalid'); showErr('days', false); updatePreview(); });
        deadlineEl.addEventListener('change', function () { deadlineEl.classList.remove('invalid'); showErr('deadline', false); updatePreview(); });
        modeEl.addEventListener('change', syncMode);
        syncMode();
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var product = productEl.value.trim(), purchase = purchaseEl.value, modeVal = modeEl.value, valid = true;
          if (!product) { valid = false; productEl.classList.add('invalid'); showErr('product', true); }
          if (!S.parseISO(purchase) || purchase > S.todayISO()) { valid = false; purchaseEl.classList.add('invalid'); showErr('purchase', true); }
          var daysVal = null, deadlineVal = '';
          if (modeVal === 'days') {
            daysVal = parseInt(daysEl.value, 10);
            if (!isFinite(daysVal) || daysVal < 1 || daysVal > 730) { valid = false; daysEl.classList.add('invalid'); showErr('days', true); }
          } else {
            deadlineVal = deadlineEl.value;
            if (!S.parseISO(deadlineVal) || deadlineVal < purchase) { valid = false; deadlineEl.classList.add('invalid'); showErr('deadline', true); }
          }
          if (!valid) return;
          var data = { product: product.slice(0, 100), purchaseDate: purchase, days: modeVal === 'days' ? daysVal : null, deadline: modeVal === 'date' ? deadlineVal : '', policy: wrap.querySelector('#rfPolicy').value, source: wrap.querySelector('#rfSource').value.trim().slice(0, 160), note: wrap.querySelector('#rfNote').value.trim().slice(0, 300), updatedAt: Date.now() };
          if (editing) { Object.assign(editing, data); S.save(); S.closeSheet(wrap); S.refresh(); S.toast('Retour mis à jour.'); }
          else { S.state.returns.push(Object.assign({ id: S.uid('ret'), createdAt: Date.now() }, data)); S.save(); S.closeSheet(wrap); S.refresh(true); S.toast('Retour ajouté.'); }
        });
      }
    });
  }
  S.actions['new-return'] = function () { openReturnForm(null); };

  /* ---------- Fiches ---------- */
  function openWarrantyDetail(id) {
    var w = S.state.warranties.filter(function (x) { return x.id === id; })[0];
    if (!w) { S.toast('Garantie introuvable.', 'error'); return; }
    var st = S.warrantyStatus(w);
    var body =
      '<div class="detail-hero">' + S.avatar(w.product, { color: '#86EFAC', bg: 'rgba(74,222,128,.15)' }) + '<div class="row-main"><h3>' + S.esc(w.product) + '</h3><p>' + S.esc(S.WARRANTY_TYPES[w.type] || 'Garantie') + ' · <span class="badge ' + st.badge + '">' + st.label + '</span></p></div></div>' +
      '<div class="detail-amount" style="font-size:24px">' + (st.end ? S.fmtDate(st.end, 'long') : 'Date inconnue') + '</div>' +
      '<p class="small muted">' + (st.end ? (st.days < 0 ? 'Garantie expirée depuis ' + Math.abs(st.days) + ' ' + S.plural(Math.abs(st.days), 'jour', 'jours') + '.' : 'Fin de garantie dans ' + st.days + ' ' + S.plural(st.days, 'jour', 'jours') + '.') : 'Complète la durée pour calculer la date de fin.') + '</p>' +
      '<div class="divider"></div>' +
      '<div class="meta-grid">' +
        '<div class="meta-box"><span>Date d’achat</span><strong>' + (S.parseISO(w.purchaseDate) ? S.fmtDate(w.purchaseDate) : 'Non renseignée') + '</strong></div>' +
        '<div class="meta-box"><span>Durée déclarée</span><strong>' + (w.durationMonths ? w.durationMonths + ' mois' : 'Non renseignée') + '</strong></div>' +
        '<div class="meta-box"><span>Type</span><strong>' + S.esc(S.WARRANTY_TYPES[w.type] || 'Non précisé') + '</strong></div>' +
        '<div class="meta-box"><span>Source</span><strong>' + (w.source ? S.esc(w.source) : 'Non renseignée') + '</strong></div>' +
      '</div>' +
      (w.note ? '<div class="note-box" style="margin-top:10px">' + S.esc(w.note) + '</div>' : '') +
      '<div class="action-row"><button type="button" class="btn btn-ghost" data-action="edit-warranty" data-id="' + S.esc(w.id) + '">' + S.icon('pencil', 15) + ' Modifier</button><button type="button" class="btn btn-danger" data-action="delete-warranty" data-id="' + S.esc(w.id) + '">' + S.icon('trash', 15) + ' Supprimer</button></div>';
    S.openSheet({ title: 'Détail de la garantie', body: body, footer: '<button type="button" class="btn btn-primary" data-action="edit-warranty" data-id="' + S.esc(w.id) + '">' + S.icon('pencil', 16) + ' Modifier la garantie</button>' });
  }
  function openReturnDetail(id) {
    var r = S.state.returns.filter(function (x) { return x.id === id; })[0];
    if (!r) { S.toast('Retour introuvable.', 'error'); return; }
    var st = S.returnStatus(r);
    var body =
      '<div class="detail-hero">' + S.avatar(r.product, { color: '#F9A8D4', bg: 'rgba(244,114,182,.16)' }) + '<div class="row-main"><h3>' + S.esc(r.product) + '</h3><p>' + S.esc(S.RETURN_POLICIES[r.policy] || 'Politique non précisée') + ' · <span class="badge ' + st.badge + '">' + st.label + '</span></p></div></div>' +
      '<div class="detail-amount" style="font-size:24px">' + (st.end ? S.fmtDate(st.end, 'long') : 'Date inconnue') + '</div>' +
      '<p class="small muted">' + (st.end ? (st.days < 0 ? 'Délai de retour dépassé depuis ' + Math.abs(st.days) + ' ' + S.plural(Math.abs(st.days), 'jour', 'jours') + '.' : 'Il te reste ' + st.days + ' ' + S.plural(st.days, 'jour', 'jours') + ' pour retourner ce produit.') : 'Complète le délai ou la date limite.') + '</p>' +
      '<div class="divider"></div>' +
      '<div class="meta-grid">' +
        '<div class="meta-box"><span>Date d’achat</span><strong>' + (S.parseISO(r.purchaseDate) ? S.fmtDate(r.purchaseDate) : 'Non renseignée') + '</strong></div>' +
        '<div class="meta-box"><span>Délai déclaré</span><strong>' + (r.days ? r.days + ' jours' : (r.deadline ? 'Date directe' : 'Non renseigné')) + '</strong></div>' +
        '<div class="meta-box"><span>Politique</span><strong>' + S.esc(S.RETURN_POLICIES[r.policy] || 'Non précisée') + '</strong></div>' +
        '<div class="meta-box"><span>Source</span><strong>' + (r.source ? S.esc(r.source) : 'Non renseignée') + '</strong></div>' +
      '</div>' +
      (r.note ? '<div class="note-box" style="margin-top:10px">' + S.esc(r.note) + '</div>' : '') +
      '<div class="action-row"><button type="button" class="btn btn-ghost" data-action="edit-return" data-id="' + S.esc(r.id) + '">' + S.icon('pencil', 15) + ' Modifier</button><button type="button" class="btn btn-danger" data-action="delete-return" data-id="' + S.esc(r.id) + '">' + S.icon('trash', 15) + ' Supprimer</button></div>';
    S.openSheet({ title: 'Détail du retour', body: body, footer: '<button type="button" class="btn btn-primary" data-action="edit-return" data-id="' + S.esc(r.id) + '">' + S.icon('pencil', 16) + ' Modifier le retour</button>' });
  }

  S.actions['warranty-tab'] = function (el) { tab = el.getAttribute('data-tab') === 'returns' ? 'returns' : 'warranties'; S.refresh(true); };
  S.actions['open-warranty'] = function (el) { openWarrantyDetail(el.getAttribute('data-id')); };
  S.actions['open-return'] = function (el) { openReturnDetail(el.getAttribute('data-id')); };
  S.actions['edit-warranty'] = function (el) { var id = el.getAttribute('data-id'); S.closeAllSheets(); openWarrantyForm(id); };
  S.actions['edit-return'] = function (el) { var id = el.getAttribute('data-id'); S.closeAllSheets(); openReturnForm(id); };
  S.actions['delete-warranty'] = async function (el) {
    var id = el.getAttribute('data-id');
    var w = S.state.warranties.filter(function (x) { return x.id === id; })[0];
    if (!w) return;
    var ok = await S.confirm({ title: 'Supprimer cette garantie ?', text: 'Le suivi de garantie pour « ' + S.esc(w.product) + ' » sera supprimé.', confirmLabel: 'Supprimer', danger: true });
    if (!ok) return;
    S.state.warranties = S.state.warranties.filter(function (x) { return x.id !== id; });
    S.save(); S.closeAllSheets(); S.refresh(true); S.toast('Garantie supprimée.');
  };
  S.actions['delete-return'] = async function (el) {
    var id = el.getAttribute('data-id');
    var r = S.state.returns.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    var ok = await S.confirm({ title: 'Supprimer ce retour ?', text: 'Le suivi de retour pour « ' + S.esc(r.product) + ' » sera supprimé.', confirmLabel: 'Supprimer', danger: true });
    if (!ok) return;
    S.state.returns = S.state.returns.filter(function (x) { return x.id !== id; });
    S.save(); S.closeAllSheets(); S.refresh(true); S.toast('Retour supprimé.');
  };
  S.actions['reset-war-filters'] = function () { query = ''; S.refresh(); };
})(window.SAVELY = window.SAVELY || {});


/* ===== 15-promotions.js ===== */
/* SAVELY 2 — promotions, bons plans et suggestions d'économies */
(function (S) {
  'use strict';

  var initialized = false, query = '', promoFilter = 'all', pendingOpen = null, pendingNew = false;

  function ensureInit() {
    if (initialized) return;
    initialized = true;
    try {
      var p = new URLSearchParams(location.search);
      query = p.get('q') || '';
      pendingNew = p.get('new') === '1';
      pendingOpen = p.get('open');
    } catch (e) {}
  }
  function clearUrlParams() { try { if (location.search) history.replaceState(null, '', location.pathname); } catch (e) {} }
  function currencySymbol() { var code = (S.state.profile && S.state.profile.currency) || 'EUR'; var f = S.CURRENCIES.filter(function (c) { return c.code === code; })[0]; return f ? f.symbol : '€'; }

  function filtered() {
    var q = S.norm(query);
    return S.state.promos.filter(function (p) {
      var st = S.promoStatus(p);
      if (promoFilter === 'active' && st.key !== 'active' && st.key !== 'soon') return false;
      if (promoFilter === 'soon' && st.key !== 'soon') return false;
      if (promoFilter === 'used' && st.key !== 'used') return false;
      if (promoFilter === 'expired' && st.key !== 'expired') return false;
      if (!q) return true;
      return S.norm([p.title, p.merchant, p.code, p.note].join(' ')).indexOf(q) >= 0;
    }).sort(function (a, b) {
      var order = { soon: 0, active: 1, used: 2, expired: 3 };
      var sa = S.promoStatus(a), sb = S.promoStatus(b);
      if (order[sa.key] !== order[sb.key]) return order[sa.key] - order[sb.key];
      if (a.expires && b.expires) return a.expires.localeCompare(b.expires);
      if (a.expires) return -1;
      if (b.expires) return 1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  function promoRow(p) {
    var st = S.promoStatus(p);
    var sub = (p.merchant ? S.esc(p.merchant) : 'Offre') + (p.code ? ' <span class="sep"></span> Code ' + S.esc(p.code) : '') + (p.expires ? ' <span class="sep"></span> ' + (st.key === 'used' ? 'utilisée' : 'expire ' + S.fmtDate(p.expires, 'short')) : '') + ' <span class="badge ' + st.badge + '">' + st.label + '</span>';
    return '<button type="button" class="row-card" data-action="open-promo" data-id="' + S.esc(p.id) + '">' +
      '<span class="stat-ico ico-emerald" style="width:44px;height:44px;border-radius:14px">' + S.icon('tag', 20) + '</span>' +
      '<div class="row-main"><div class="row-title">' + S.esc(p.title) + '</div><div class="row-sub">' + sub + '</div></div>' +
      '<div class="row-right">' + (p.gain ? '<span class="row-amount" style="color:' + (st.key === 'used' ? 'var(--emerald-bright)' : 'var(--text)') + '">' + (st.key === 'used' ? '+' : '') + S.money(p.gain) + '</span><span class="row-meta">' + (st.key === 'used' ? 'économie' : 'gain possible') + '</span>' : '') + '</div></button>';
  }

  S.PAGES.promotions = {
    html: function () {
      ensureInit();
      var st = S.state;
      var list = filtered();
      var realized = S.realizedSavings();
      var usedCount = st.promos.filter(function (p) { return p.usedAt; }).length;
      var potential = st.promos.filter(function (p) { var k = S.promoStatus(p).key; return k === 'active' || k === 'soon'; }).reduce(function (a, p) { return a + (Number(p.gain) || 0); }, 0);
      var activeCount = st.promos.filter(function (p) { var k = S.promoStatus(p).key; return k === 'active' || k === 'soon'; }).length;
      var suggestions = S.computeSuggestions();
      var counts = {
        all: st.promos.length,
        active: st.promos.filter(function (p) { var k = S.promoStatus(p).key; return k === 'active' || k === 'soon'; }).length,
        soon: st.promos.filter(function (p) { return S.promoStatus(p).key === 'soon'; }).length,
        used: usedCount,
        expired: st.promos.filter(function (p) { return S.promoStatus(p).key === 'expired'; }).length
      };

      var html = '<div class="page-head"><div><div class="eyebrow">Moins dépenser</div><h1 class="page-title">Promotions & économies</h1><p class="page-sub">SAVELY repère des pistes dans tes vraies dépenses et garde tes bons plans, codes promo et remises au même endroit.</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="new-promo">' + S.icon('plus', 17) + ' Ajouter une offre</button></div></div>';

      html += '<section class="hero" aria-label="Économies réalisées">' +
        '<div class="hero-top"><div><div class="hero-label">' + S.icon('piggy-bank', 15) + ' Économies déjà réalisées grâce à tes offres</div>' +
        '<div class="hero-amount" data-countup="' + realized + '" aria-label="' + S.esc(S.money(realized)) + '">' + S.money(realized) + '</div>' +
        '<div class="hero-sub">' + (usedCount ? usedCount + ' ' + S.plural(usedCount, 'offre utilisée', 'offres utilisées') + ' · ' + S.money(potential) + ' de gain encore possible' : 'Marque une offre comme utilisée pour comptabiliser son gain réel.') + '</div></div>' +
        '<div class="hero-orb" aria-hidden="true">' + S.icon('badge-percent', 24) + '</div></div>' +
        '<div class="hero-grid"><div class="hero-mini"><span>' + S.icon('tag', 13) + ' Offres en cours</span><strong>' + activeCount + '</strong></div><div class="hero-mini"><span>' + S.icon('trend', 13) + ' Gain possible</span><strong>' + S.money(potential) + '</strong></div></div>' +
      '</section>';

      html += '<div class="section-head"><div class="section-title">' + S.icon('piggy-bank', 17) + ' Suggestions calculées pour toi</div></div>';
      if (suggestions.length) {
        html += '<div class="panel" style="padding:14px">' + suggestions.map(function (s) {
          return '<a class="suggestion" href="' + s.href + '"><span class="stat-ico ' + s.cls + '">' + S.icon(s.icon, 17) + '</span><div class="row-main"><strong>' + S.esc(s.title) + '</strong><p>' + S.esc(s.text) + '</p></div><span class="row-chev">' + S.icon('chevron-right', 16) + '</span></a>';
        }).join('') + '</div>';
      } else {
        html += '<div class="empty" style="padding:28px 18px"><div class="empty-ico">' + S.icon('badge-percent', 24) + '</div><h3>Pas encore de piste chiffrée</h3><p>Ajoute un abonnement avec sa date de dernière utilisation, enregistre ses paiements ou note une garantie qui expire : les économies possibles apparaîtront ici, calculées sur tes montants réels.</p></div>';
      }

      html += '<div class="section-head"><div class="section-title">' + S.icon('tag', 17) + ' Mes offres suivies</div>' + (st.promos.length ? '<span class="small muted">' + st.promos.length + ' au total</span>' : '') + '</div>';
      if (st.promos.length) {
        html += '<div class="toolbar"><div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="promoSearch" type="search" placeholder="Rechercher une offre, un magasin, un code…" value="' + S.esc(query) + '" autocomplete="off"><button type="button" class="search-clear" id="promoSearchClear"' + (query ? '' : ' hidden') + ' aria-label="Effacer">' + S.icon('x', 16) + '</button></div>' +
          '<div class="chips">' + [['all', 'Toutes'], ['active', 'En cours'], ['soon', 'Expirent bientôt'], ['used', 'Utilisées'], ['expired', 'Expirées']].map(function (x) {
            return '<button type="button" class="chip' + (promoFilter === x[0] ? ' active' : '') + '" data-action="promo-filter" data-filter="' + x[0] + '">' + x[1] + ' · ' + counts[x[0]] + '</button>';
          }).join('') + '</div></div>';
      }
      if (!st.promos.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('tag', 27) + '</div><h3>Garde tes bons plans ici</h3><p>Code promo, offre de remboursement, remise fidélité : ajoute le montant, la date d’expiration et le code. SAVELY te rappelle quand une offre approche de la fin.</p><button type="button" class="btn btn-primary" data-action="new-promo">' + S.icon('plus', 16) + ' Ajouter une offre</button></div>';
      } else if (!list.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('search', 25) + '</div><h3>Aucune offre ici</h3><p>Aucune offre ne correspond à ce filtre ou à cette recherche.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-promo-filters">Réinitialiser</button></div>';
      } else {
        html += '<div class="list">' + list.map(promoRow).join('') + '</div>';
      }
      html += '<p class="footer-note">Les suggestions sont calculées localement à partir de tes données. Aucune offre n’est inventée ni achetée : seules les offres que tu enregistres figurent ici.</p>';
      return html;
    },
    mount: function (view) {
      ensureInit();
      var search = view.querySelector('#promoSearch');
      var clear = view.querySelector('#promoSearchClear');
      if (search) search.addEventListener('input', S.debounce(function () { query = search.value; var pos = search.selectionStart; S.refresh(); var next = document.getElementById('promoSearch'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } }, 220));
      if (clear) clear.addEventListener('click', function () { query = ''; S.refresh(); });

      var el = view.querySelector('[data-countup]');
      if (el) {
        var target = Number(el.getAttribute('data-countup')) || 0;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduce && target > 0) {
          var start = null, dur = 700;
          var step = function (ts) {
            if (start === null) start = ts;
            var p = Math.min(1, (ts - start) / dur), eased = 1 - Math.pow(1 - p, 3);
            el.textContent = S.money(target * eased);
            if (p < 1) requestAnimationFrame(step); else el.textContent = S.money(target);
          };
          requestAnimationFrame(step);
        }
      }
      if (pendingOpen) { var id = pendingOpen; pendingOpen = null; clearUrlParams(); setTimeout(function () { openPromoDetail(id); }, 60); }
      else if (pendingNew) { pendingNew = false; clearUrlParams(); setTimeout(function () { openPromoForm(); }, 60); }
    }
  };

  function normalizeUrl(value) {
    var v = String(value || '').trim();
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    try { var u = new URL(v); if (u.protocol !== 'http:' && u.protocol !== 'https:') return null; return u.href; } catch (e) { return null; }
  }

  function openPromoForm(id) {
    var editing = id ? S.state.promos.filter(function (p) { return p.id === id; })[0] : null;
    var p = editing || { title: '', merchant: '', gain: '', code: '', expires: '', url: '', note: '' };
    var sym = currencySymbol();
    var body =
      '<form id="promoForm" novalidate autocomplete="off"><div class="form-grid two">' +
        '<div class="field span-2"><label for="prTitle">Intitulé de l’offre</label><input class="input" id="prTitle" type="text" maxlength="100" placeholder="Ex. 10 € offerts dès 50 € d’achat" value="' + S.esc(p.title) + '" required><span class="field-error" data-err="title">Indique un nom pour cette offre.</span></div>' +
        '<div class="field"><label for="prMerchant">Marchand <span class="opt">facultatif</span></label><input class="input" id="prMerchant" type="text" maxlength="80" placeholder="Ex. Fnac, boutique, opérateur…" value="' + S.esc(p.merchant || '') + '"></div>' +
        '<div class="field"><label for="prGain">Gain estimé</label><div class="input-wrap"><span class="prefix">' + S.esc(sym) + '</span><input class="input" id="prGain" type="number" inputmode="decimal" min="0" step="0.01" placeholder="10,00" value="' + S.esc(p.gain || '') + '"></div><span class="field-error" data-err="gain">Indique un montant valide.</span></div>' +
        '<div class="field"><label for="prCode">Code promo <span class="opt">facultatif</span></label><input class="input" id="prCode" type="text" maxlength="60" placeholder="Ex. BONUS10" value="' + S.esc(p.code || '') + '" autocapitalize="characters" spellcheck="false"></div>' +
        '<div class="field"><label for="prExpires">Date d’expiration <span class="opt">facultatif</span></label><input class="input" id="prExpires" type="date" value="' + S.esc(p.expires || '') + '"></div>' +
        '<div class="field span-2"><label for="prUrl">Lien de l’offre <span class="opt">facultatif</span></label><input class="input" id="prUrl" type="url" inputmode="url" maxlength="500" placeholder="https://…" value="' + S.esc(p.url || '') + '"><span class="field-error" data-err="url">Ce lien n’est pas valide. Utilise une adresse https://…</span></div>' +
        '<div class="field span-2"><label for="prNote">Note <span class="opt">facultatif</span></label><textarea class="textarea" id="prNote" maxlength="300" placeholder="Ex. valable une fois, conditions, code parrainage…">' + S.esc(p.note || '') + '</textarea></div>' +
        '<div class="span-2 form-note">' + S.icon('info', 16) + '<span>N’enregistre que des offres que tu as réellement repérées. Le gain est une estimation : SAVELY ne garantit pas son obtention.</span></div>' +
      '</div></form>';
    var footer = '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="promoForm" class="btn btn-primary">' + S.icon('check', 16) + (editing ? ' Enregistrer' : ' Ajouter l’offre') + '</button>';
    S.openSheet({
      title: editing ? 'Modifier l’offre' : 'Nouvelle offre',
      subtitle: 'Code promo, remise fidélité, offre de remboursement…',
      body: body,
      footer: footer,
      onMount: function (wrap) {
        var form = wrap.querySelector('#promoForm');
        var titleEl = wrap.querySelector('#prTitle'), gainEl = wrap.querySelector('#prGain'), urlEl = wrap.querySelector('#prUrl'), codeEl = wrap.querySelector('#prCode');
        function showErr(key, show) { var el = wrap.querySelector('[data-err="' + key + '"]'); if (el) el.classList.toggle('show', !!show); }
        titleEl.addEventListener('input', function () { titleEl.classList.remove('invalid'); showErr('title', false); });
        gainEl.addEventListener('input', function () { gainEl.classList.remove('invalid'); showErr('gain', false); });
        urlEl.addEventListener('input', function () { urlEl.classList.remove('invalid'); showErr('url', false); });
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var title = titleEl.value.trim(), valid = true;
          if (!title) { valid = false; titleEl.classList.add('invalid'); showErr('title', true); }
          var gainRaw = String(gainEl.value || '').trim();
          var gain = 0;
          if (gainRaw) { gain = Number(gainRaw.replace(',', '.')); if (isNaN(gain) || gain < 0 || gain > 10000000) { valid = false; gainEl.classList.add('invalid'); showErr('gain', true); } }
          var url = normalizeUrl(urlEl.value);
          if (url === null) { valid = false; urlEl.classList.add('invalid'); showErr('url', true); }
          var expires = wrap.querySelector('#prExpires').value;
          if (expires && !S.parseISO(expires)) expires = '';
          if (!valid) return;
          var code = codeEl.value.trim().toUpperCase().slice(0, 60);
          var data = { title: title.slice(0, 100), merchant: wrap.querySelector('#prMerchant').value.trim().slice(0, 80), gain: Math.round(gain * 100) / 100, code: code, expires: expires, url: url || '', note: wrap.querySelector('#prNote').value.trim().slice(0, 300), updatedAt: Date.now() };
          if (editing) { Object.assign(editing, data); S.save(); S.closeSheet(wrap); S.refresh(); S.toast('Offre mise à jour.'); }
          else { S.state.promos.push(Object.assign({ id: S.uid('pro'), usedAt: null, createdAt: Date.now() }, data)); S.save(); S.closeSheet(wrap); S.refresh(true); S.toast('Offre ajoutée.'); }
        });
      }
    });
  }
  S.actions['new-promo'] = function () { openPromoForm(); };

  function openPromoDetail(id) {
    var p = S.state.promos.filter(function (x) { return x.id === id; })[0];
    if (!p) { S.toast('Offre introuvable.', 'error'); return; }
    var st = S.promoStatus(p);
    var body =
      '<div class="detail-hero"><span class="stat-ico ico-emerald" style="width:54px;height:54px;border-radius:17px">' + S.icon('tag', 24) + '</span><div class="row-main"><h3>' + S.esc(p.title) + '</h3><p>' + (p.merchant ? S.esc(p.merchant) + ' · ' : '') + '<span class="badge ' + st.badge + '">' + st.label + '</span></p></div></div>' +
      (p.gain ? '<div class="detail-amount">' + (st.key === 'used' ? '+' : '') + S.money(p.gain) + '</div><p class="small muted">' + (st.key === 'used' ? 'Gain enregistré dans tes économies réalisées.' : 'Gain estimé si tu profites de l’offre.') + '</p>' : '') +
      '<div class="divider"></div>' +
      '<div class="meta-grid">' +
        '<div class="meta-box"><span>Code promo</span><strong style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em">' + (p.code ? S.esc(p.code) : 'Aucun code') + '</strong>' + (p.code ? '<button type="button" class="btn btn-soft btn-sm" style="margin-top:8px" data-action="copy-promo-code" data-code="' + S.esc(p.code) + '">Copier le code</button>' : '') + '</div>' +
        '<div class="meta-box"><span>Expiration</span><strong>' + (p.expires ? S.fmtDate(p.expires) : 'Sans date') + '</strong>' + (p.expires && st.days !== null && st.key !== 'used' ? '<span class="tiny muted">' + (st.days < 0 ? 'expirée depuis ' + Math.abs(st.days) + ' j' : S.relativeDay(p.expires)) + '</span>' : '') + '</div>' +
        '<div class="meta-box"><span>Marchand</span><strong>' + (p.merchant ? S.esc(p.merchant) : 'Non renseigné') + '</strong></div>' +
        '<div class="meta-box"><span>' + (p.usedAt ? 'Utilisée le' : 'Ajoutée le') + '</span><strong>' + S.fmtDate(S.toISO(p.usedAt ? new Date(p.usedAt) : new Date(p.createdAt || Date.now()))) + '</strong></div>' +
      '</div>' +
      (p.note ? '<div class="note-box" style="margin-top:10px">' + S.esc(p.note) + '</div>' : '') +
      (p.url ? '<div style="margin-top:12px"><a class="btn btn-ghost btn-block" href="' + S.esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + S.icon('arrow-up-right', 16) + ' Ouvrir l’offre sur le site du marchand</a></div>' : '') +
      '<div class="action-row"><button type="button" class="btn btn-ghost" data-action="edit-promo" data-id="' + S.esc(p.id) + '">' + S.icon('pencil', 15) + ' Modifier</button><button type="button" class="btn btn-danger" data-action="delete-promo" data-id="' + S.esc(p.id) + '">' + S.icon('trash', 15) + ' Supprimer</button></div>';
    var footer = p.usedAt
      ? '<button type="button" class="btn btn-ghost btn-block" data-action="unuse-promo" data-id="' + S.esc(p.id) + '">' + S.icon('rotate-ccw', 16) + ' Annuler l’utilisation</button>'
      : '<button type="button" class="btn btn-primary btn-block" data-action="use-promo" data-id="' + S.esc(p.id) + '">' + S.icon('check', 17) + ' Marquer comme utilisée' + (p.gain ? ' · +' + S.money(p.gain) : '') + '</button>';
    S.openSheet({ title: 'Détail de l’offre', body: body, footer: footer });
  }
  S.actions['open-promo'] = function (el) { openPromoDetail(el.getAttribute('data-id')); };
  S.actions['edit-promo'] = function (el) { var id = el.getAttribute('data-id'); S.closeAllSheets(); openPromoForm(id); };
  S.actions['use-promo'] = function (el) {
    var id = el.getAttribute('data-id'); var p = S.state.promos.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    p.usedAt = new Date().toISOString(); p.updatedAt = Date.now(); S.save(); S.closeAllSheets(); S.refresh(); openPromoDetail(id);
    S.toast(p.gain ? 'Offre utilisée : ' + S.money(p.gain) + ' ajoutés à tes économies.' : 'Offre marquée comme utilisée.');
  };
  S.actions['unuse-promo'] = function (el) {
    var id = el.getAttribute('data-id'); var p = S.state.promos.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    p.usedAt = null; p.updatedAt = Date.now(); S.save(); S.closeAllSheets(); S.refresh(); openPromoDetail(id); S.toast('Utilisation annulée.');
  };
  S.actions['delete-promo'] = async function (el) {
    var id = el.getAttribute('data-id'); var p = S.state.promos.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var ok = await S.confirm({ title: 'Supprimer cette offre ?', text: '« ' + S.esc(p.title) + ' » sera supprimée' + (p.usedAt && p.gain ? ' et son gain de ' + S.money(p.gain) + ' ne sera plus compté dans tes économies.' : '.'), confirmLabel: 'Supprimer', danger: true });
    if (!ok) return;
    S.state.promos = S.state.promos.filter(function (x) { return x.id !== id; });
    S.save(); S.closeAllSheets(); S.refresh(true); S.toast('Offre supprimée.');
  };
  S.actions['copy-promo-code'] = async function (el) {
    var code = el.getAttribute('data-code') || '';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(code);
      else {
        var ta = document.createElement('textarea'); ta.value = code; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      S.toast('Code copié : ' + code);
    } catch (e) { S.toast('Copie impossible. Sélectionne le code manuellement.', 'error'); }
  };
  S.actions['promo-filter'] = function (el) { promoFilter = el.getAttribute('data-filter'); S.refresh(); };
  S.actions['reset-promo-filters'] = function () { query = ''; promoFilter = 'all'; S.refresh(); };
})(window.SAVELY = window.SAVELY || {});


/* ===== 16-notifications.js ===== */
/* SAVELY 2 — rappels : génération locale, centre de notifications */
(function (S) {
  'use strict';

  var filter = 'all';

  var TYPE_META = {
    payment: { icon: 'credit-card', cls: 'ico-emerald', label: 'Paiement' },
    warranty: { icon: 'shield', cls: 'ico-amber', label: 'Garantie' },
    return: { icon: 'rotate-ccw', cls: 'ico-pink', label: 'Retour' },
    promo: { icon: 'tag', cls: 'ico-violet', label: 'Offre' },
    saving: { icon: 'piggy-bank', cls: 'ico-blue', label: 'Économie' },
    document: { icon: 'receipt', cls: 'ico-blue', label: 'Document' }
  };

  S.deviceNotify = function (n) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      if (!S.state.settings.browserNotifs) return;
      var opts = { body: n.body, tag: n.key || n.id, icon: './icons/icon-192.png', badge: './icons/icon-192.png', lang: 'fr' };
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(function (reg) { try { reg.showNotification(n.title, opts); } catch (e) {} }).catch(function () {});
      } else if (window.Notification) {
        new Notification('SAVELY · ' + n.title, opts);
      }
    } catch (e) {}
  };

  S.generateNotifications = function () {
    var st = S.state;
    if (!Array.isArray(st.notificationKeys)) st.notificationKeys = [];
    var today = S.todayISO();
    var fresh = [];
    var now = Date.now();
    function add(key, type, title, body, link, entityId) {
      if (st.notificationKeys.indexOf(key) >= 0) return;
      st.notificationKeys.push(key);
      var n = { id: S.uid('ntf'), key: key, type: type, title: title, body: body, link: link || '', entityId: entityId || '', createdAt: now + fresh.length, read: false };
      st.notifications.push(n);
      fresh.push(n);
    }

    st.subscriptions.forEach(function (s) {
      if (s.status !== 'active' || !S.parseISO(s.nextDate)) return;
      var d = S.diffDays(today, s.nextDate);
      var link = 'abonnements.html?open=' + encodeURIComponent(s.id);
      if (d !== null && d < 0) {
        add('late:' + s.id + ':' + s.nextDate, 'payment', 'Paiement en retard : ' + s.name, 'L’échéance était prévue le ' + S.fmtDate(s.nextDate) + '. Si le prélèvement est passé, marque-le comme payé pour passer au suivant.', link, s.id);
      } else if (d !== null && d <= Number(st.settings.reminderDays || 7)) {
        add('pay:' + s.id + ':' + s.nextDate, 'payment', 'Paiement à venir : ' + s.name, S.money(s.amount) + ' sera prélevé ' + S.relativeDay(s.nextDate) + ' (' + S.fmtDate(s.nextDate) + '). Vérifie que tu en as encore besoin.', link, s.id);
      }
      if (S.parseISO(s.lastUsed)) {
        var usedDays = S.diffDays(s.lastUsed, today);
        if (usedDays !== null && usedDays >= 45) {
          add('unused:' + s.id + ':' + s.lastUsed, 'saving', 'Peut-être inutile : ' + s.name, 'Tu ne l’as pas utilisé depuis ' + usedDays + ' jours. Coût annuel : ' + S.money(S.subYearly(s)) + '.', link, s.id);
        }
      }
    });

    st.warranties.forEach(function (w) {
      var ws = S.warrantyStatus(w);
      if (ws.key === 'soon') add('warranty:' + w.id + ':' + ws.end, 'warranty', 'Garantie bientôt expirée : ' + w.product, 'Fin estimée le ' + S.fmtDate(ws.end) + ' (dans ' + ws.days + ' ' + S.plural(ws.days, 'jour', 'jours') + '). Prépare ta facture et vérifie l’état du produit.', 'garanties.html?tab=warranties&open=' + encodeURIComponent(w.id), w.id);
    });
    st.returns.forEach(function (r) {
      var rs = S.returnStatus(r);
      if (rs.key === 'soon') add('return:' + r.id + ':' + rs.end, 'return', 'Retour à faire : ' + r.product, 'Date limite le ' + S.fmtDate(rs.end) + ' (dans ' + rs.days + ' ' + S.plural(rs.days, 'jour', 'jours') + '). Prépare l’article, l’emballage et son justificatif.', 'garanties.html?tab=returns&open=' + encodeURIComponent(r.id), r.id);
    });
    st.promos.forEach(function (p) {
      var ps = S.promoStatus(p);
      if (ps.key === 'soon') add('promo:' + p.id + ':' + p.expires, 'promo', 'Offre qui expire bientôt : ' + p.title, 'Elle se termine ' + S.relativeDay(p.expires) + ' (' + S.fmtDate(p.expires) + ')' + (p.code ? '. Code : ' + p.code : '') + '.', 'promotions.html?open=' + encodeURIComponent(p.id), p.id);
    });

    if (fresh.length) {
      S.save();
      fresh.slice(0, 3).forEach(function (n) { S.deviceNotify(n); });
    }
    return fresh;
  };

  function timeAgo(ts) {
    var diff = Date.now() - Number(ts || 0);
    if (diff < 60000) return 'à l’instant';
    if (diff < 3600000) return 'il y a ' + Math.floor(diff / 60000) + ' min';
    if (diff < 86400000) return 'il y a ' + Math.floor(diff / 3600000) + ' h';
    if (diff < 7 * 86400000) return 'il y a ' + Math.floor(diff / 86400000) + ' ' + S.plural(Math.floor(diff / 86400000), 'jour', 'jours');
    return S.fmtDate(S.toISO(new Date(ts)), 'long');
  }

  function filtered() {
    return S.state.notifications.filter(function (n) {
      if (filter === 'all') return true;
      if (filter === 'unread') return !n.read;
      return n.type === filter;
    }).sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  }

  S.PAGES.notifications = {
    html: function () {
      var st = S.state;
      var all = st.notifications;
      var unread = S.unreadCount();
      var list = filtered();
      var count = function (t) { return all.filter(function (n) { return n.type === t; }).length; };
      var html = '<div class="page-head"><div><div class="eyebrow">Rappels</div><h1 class="page-title">Notifications</h1><p class="page-sub">' + (all.length ? (unread ? unread + ' ' + S.plural(unread, 'notification non lue', 'notifications non lues') + ' · ' + all.length + ' au total.' : 'Tout est à jour · ' + all.length + ' ' + S.plural(all.length, 'notification', 'notifications') + ' au total.') : 'Tes rappels de paiements, garanties, retours et offres apparaîtront ici.') + '</p></div>' + (unread ? '<div class="page-actions"><button type="button" class="btn btn-ghost" data-action="read-all-notifs">' + S.icon('check-circle', 16) + ' Tout marquer comme lu</button></div>' : '') + '</div>';

      if (all.length) {
        html += '<div class="chips" style="margin-bottom:15px">' + [
          ['all', 'Toutes', all.length], ['unread', 'Non lues', unread], ['payment', 'Paiements', count('payment')], ['warranty', 'Garanties', count('warranty')], ['return', 'Retours', count('return')], ['promo', 'Offres', count('promo')], ['saving', 'Économies', count('saving')]
        ].map(function (x) { return '<button type="button" class="chip' + (filter === x[0] ? ' active' : '') + '" data-action="notif-filter" data-filter="' + x[0] + '">' + x[1] + ' · ' + x[2] + '</button>'; }).join('') + '</div>';
      }

      if (!all.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('bell', 27) + '</div><h3>Aucune notification pour l’instant</h3><p>Dès qu’un paiement approche, qu’une garantie ou qu’un délai de retour arrive à échéance, SAVELY te le rappelle ici automatiquement, sans aucun envoi de données.</p><a class="btn btn-primary" href="abonnements.html?new=1">' + S.icon('plus', 16) + ' Ajouter un abonnement</a></div>';
      } else if (!list.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('check-circle', 25) + '</div><h3>Rien dans ce filtre</h3><p>Aucune notification ne correspond à cette catégorie.</p><button type="button" class="btn btn-ghost btn-sm" data-action="notif-filter" data-filter="all">Voir toutes les notifications</button></div>';
      } else {
        html += '<div class="list">' + list.map(function (n) {
          var m = TYPE_META[n.type] || { icon: 'bell', cls: 'ico-emerald' };
          return '<div class="notif-item' + (n.read ? '' : ' unread') + '">' +
            '<button type="button" class="notif-main" data-action="read-notif" data-id="' + S.esc(n.id) + '">' +
              '<span class="alert-ico ' + m.cls + '">' + S.icon(m.icon, 17) + '</span>' +
              '<span class="row-main"><strong>' + S.esc(n.title) + '</strong><p>' + S.esc(n.body) + '</p><span class="notif-time">' + S.esc(m.label) + ' · ' + S.esc(timeAgo(n.createdAt)) + (n.read ? '' : ' · non lue') + '</span></span>' +
            '</button>' +
            '<button type="button" class="notif-del" data-action="delete-notif" data-id="' + S.esc(n.id) + '" aria-label="Supprimer cette notification">' + S.icon('trash', 15) + '</button>' +
          '</div>';
        }).join('') + '</div>';
      }
      html += '<p class="footer-note">Les rappels sont créés localement à partir de tes dates. Ils s’affichent à l’ouverture de l’application ; les notifications de l’appareil sont proposées dans les paramètres si ton navigateur les accepte.</p>';
      return html;
    },
    mount: function () {}
  };

  S.actions['notif-filter'] = function (el) { filter = el.getAttribute('data-filter'); S.refresh(); };
  S.actions['read-notif'] = function (el) {
    var id = el.getAttribute('data-id');
    var n = S.state.notifications.filter(function (x) { return x.id === id; })[0];
    if (!n) return;
    if (!n.read) { n.read = true; S.save(); }
    if (n.link) { location.href = n.link; return; }
    S.refresh();
  };
  S.actions['read-all-notifs'] = function () {
    S.state.notifications.forEach(function (n) { n.read = true; });
    S.save(); S.refresh(); S.toast('Toutes les notifications sont marquées comme lues.');
  };
  S.actions['delete-notif'] = function (el) {
    var id = el.getAttribute('data-id');
    S.state.notifications = S.state.notifications.filter(function (x) { return x.id !== id; });
    S.save(); S.refresh(); S.toast('Notification supprimée.');
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 17-settings.js ===== */
/* SAVELY 2 — paramètres, rappels, notifications, installation, sauvegardes */
(function (S) {
  'use strict';

  function notifState() {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  }

  function notifStatusHTML() {
    var st = notifState();
    var on = st === 'granted' && S.state.settings.browserNotifs;
    var p;
    if (st === 'unsupported') p = S.isIOS() ? 'Sur iPhone, ajoute d’abord SAVELY à l’écran d’accueil pour pouvoir recevoir des notifications.' : 'Ce navigateur ne prend pas en charge les notifications système. Les rappels restent disponibles dans l’application.';
    else if (st === 'denied') p = 'Les notifications sont bloquées pour ce site. Tu peux les autoriser dans les réglages du navigateur, puis revenir ici.';
    else if (on) p = 'Activées sur cet appareil. Un aperçu peut être envoyé à l’ouverture de l’application.';
    else if (st === 'granted') p = 'Autorisation accordée, notifications désactivées dans SAVELY.';
    else p = 'Autorise SAVELY à afficher les rappels de ton appareil. Rien n’est envoyé à un serveur.';
    return '<div class="switch-row"><div><strong>Notifications de l’appareil</strong><p>' + S.esc(p) + '</p></div><button type="button" class="switch' + (on ? ' on' : '') + '" role="switch" aria-checked="' + (on ? 'true' : 'false') + '" aria-label="Activer ou désactiver les notifications de l’appareil" data-action="toggle-device-notifs"' + (st === 'unsupported' || st === 'denied' ? ' disabled' : '') + '></button></div>' +
      (on ? '<div style="margin-top:10px"><button type="button" class="btn btn-soft btn-sm" data-action="test-notif">' + S.icon('bell', 15) + ' Envoyer une notification de test</button></div>' : '');
  }

  S.PAGES.settings = {
    html: function () {
      var st = S.state;
      var docsBytes = st.documents.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      var installed = S.isStandalone();
      var html = '<div class="page-head"><div><div class="eyebrow">Mon application</div><h1 class="page-title">Paramètres</h1><p class="page-sub">Ton profil, tes rappels, l’installation et la gestion complète de tes données locales.</p></div></div>';

      html += '<div class="settings-grid">';

      /* Profil */
      html += '<section class="settings-card"><h3>' + S.icon('user', 18) + ' Mon profil</h3><form id="profileForm" novalidate autocomplete="on"><div class="field"><label for="setName">Prénom <span class="opt">facultatif</span></label><input class="input" id="setName" type="text" maxlength="40" placeholder="Comment veux-tu être accueilli ?" value="' + S.esc(st.profile.name || '') + '"></div><div class="field"><label for="setCurrency">Devise d’affichage</label><select class="select" id="setCurrency">' + S.CURRENCIES.map(function (c) { return '<option value="' + c.code + '"' + (st.profile.currency === c.code ? ' selected' : '') + '>' + c.label + '</option>'; }).join('') + '</select></div><div class="form-note" style="margin-bottom:12px">' + S.icon('info', 16) + '<span>Changer de devise change uniquement le symbole affiché : les montants ne sont pas convertis.</span></div><button type="submit" class="btn btn-primary btn-block">' + S.icon('check', 16) + ' Enregistrer le profil</button></form><div class="form-note" style="margin-top:12px">' + S.icon('lock', 16) + '<span>Aucun compte en ligne n’est nécessaire : ton profil reste sur cet appareil.</span></div></section>';

      /* Rappels */
      html += '<section class="settings-card"><h3>' + S.icon('bell', 18) + ' Rappels</h3><form id="remindersForm" novalidate autocomplete="off"><div class="form-grid two"><div class="field"><label for="setPayDays">Paiement : jours avant</label><input class="input" id="setPayDays" type="number" inputmode="numeric" min="0" max="60" step="1" value="' + S.esc(st.settings.reminderDays) + '"><span class="field-error" data-err="pay">Entre 0 et 60 jours.</span></div><div class="field"><label for="setWarDays">Garantie : jours avant</label><input class="input" id="setWarDays" type="number" inputmode="numeric" min="1" max="365" step="1" value="' + S.esc(st.settings.warrantyDays) + '"><span class="field-error" data-err="war">Entre 1 et 365 jours.</span></div><div class="field"><label for="setRetDays">Retour : jours avant</label><input class="input" id="setRetDays" type="number" inputmode="numeric" min="1" max="60" step="1" value="' + S.esc(st.settings.returnDays) + '"><span class="field-error" data-err="ret">Entre 1 et 60 jours.</span></div></div><div class="form-note" style="margin:12px 0">' + S.icon('clock', 16) + '<span>SAVELY compare ces délais à tes dates à chaque ouverture et crée les rappels correspondants dans l’application.</span></div><button type="submit" class="btn btn-primary btn-block">' + S.icon('check', 16) + ' Enregistrer les rappels</button></form></section>';

      /* Notifications appareil */
      html += '<section class="settings-card"><h3>' + S.icon('smartphone', 18) + ' Notifications & installation</h3>' + notifStatusHTML() +
        '<div class="divider"></div>' +
        (installed
          ? '<div class="switch-row"><div><strong>Application installée</strong><p>SAVELY s’ouvre en mode plein écran sur cet appareil.</p></div><span class="badge badge-green">' + S.icon('check', 12) + ' Installée</span></div>'
          : '<div class="switch-row"><div><strong>Installer SAVELY</strong><p>Ajoute l’application à ton écran d’accueil pour la retrouver en un geste, comme une vraie app.</p></div><button type="button" class="btn btn-soft btn-sm" data-action="install-app">' + S.icon('download', 15) + ' Installer</button></div>') +
        (S.isIOS() && !installed ? '<div class="form-note" style="margin-top:12px">' + S.icon('info', 16) + '<span>Sur iPhone : dans Safari, touche <strong>Partager</strong> puis <strong>« Sur l’écran d’accueil »</strong>. L’application s’ouvrira alors en plein écran.</span></div>' : '') +
      '</section>';

      /* Données */
      html += '<section class="settings-card"><h3>' + S.icon('database', 18) + ' Mes données</h3>' +
        '<div class="small muted" style="margin-bottom:6px">Espace utilisé sur cet appareil</div><div class="storage-bar"><i id="storageBar" style="width:1%"></i></div><div id="storageText" class="small" style="margin-bottom:12px">' + S.fmtBytes(S.storageBytes() + docsBytes) + ' · ' + S.state.documents.length + ' ' + S.plural(S.state.documents.length, 'document', 'documents') + '</div>' +
        '<div class="kv"><span>Abonnements</span><span>' + st.subscriptions.length + '</span></div><div class="kv"><span>Achats</span><span>' + st.purchases.length + '</span></div><div class="kv"><span>Documents</span><span>' + st.documents.length + ' · ' + S.fmtBytes(docsBytes) + '</span></div><div class="kv"><span>Garanties / retours</span><span>' + st.warranties.length + ' / ' + st.returns.length + '</span></div><div class="kv"><span>Offres</span><span>' + st.promos.length + '</span></div>' +
        '<div class="divider"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-ghost btn-sm" data-action="export-backup">' + S.icon('download', 15) + ' Exporter la sauvegarde</button><label class="btn btn-ghost btn-sm" style="cursor:pointer">' + S.icon('upload', 15) + ' Importer<input id="importInput" type="file" accept=".json,application/json" hidden></label></div>' +
        '<p class="tiny muted" style="margin-top:9px;line-height:1.55">La sauvegarde est un fichier JSON que tu gardes où tu veux. Les documents de plus de 8 Mo ne sont pas inclus dans le JSON.</p>' +
        '<div class="divider"></div>' +
        '<button type="button" class="btn btn-danger btn-block" data-action="reset-all">' + S.icon('trash', 16) + ' Effacer toutes mes données</button>' +
      '</section>';

      /* À propos */
      html += '<section class="settings-card"><h3>' + S.icon('info', 18) + ' À propos</h3><div class="about-line"><span>Application</span><strong>SAVELY ' + S.APP_VERSION + '</strong></div><div class="about-line"><span>Mode</span><strong>100 % local, installable, hors ligne</strong></div><div class="about-line"><span>Compte en ligne</span><strong>Aucun</strong></div><div class="about-line"><span>Données envoyées</span><strong>Aucune</strong></div><p class="small muted" style="margin-top:12px;line-height:1.6">SAVELY réunit tes abonnements, achats, tickets, factures, garanties et retours dans une application rapide et discrète. Tes informations sont enregistrées dans le stockage privé de ce navigateur : personne d’autre n’y a accès.</p></section>';

      html += '</div><p class="footer-note">SAVELY ' + S.APP_VERSION + ' · Fait pour être utilisé au quotidien, sur mobile comme sur ordinateur.</p>';
      return html;
    },
    mount: function (view) {
      /* Profil */
      var profileForm = view.querySelector('#profileForm');
      if (profileForm) profileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = view.querySelector('#setName').value.trim().slice(0, 40);
        var currency = view.querySelector('#setCurrency').value;
        if (!S.CURRENCIES.some(function (c) { return c.code === currency; })) currency = 'EUR';
        S.state.profile.name = name;
        S.state.profile.currency = currency;
        S.save();
        S.renderShell();
        S.renderCurrent();
        S.toast('Profil enregistré.');
      });

      /* Rappels */
      var remindersForm = view.querySelector('#remindersForm');
      if (remindersForm) remindersForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var payEl = view.querySelector('#setPayDays'), warEl = view.querySelector('#setWarDays'), retEl = view.querySelector('#setRetDays');
        var pay = parseInt(payEl.value, 10), war = parseInt(warEl.value, 10), ret = parseInt(retEl.value, 10), valid = true;
        function setErr(key, show) { var el = view.querySelector('[data-err="' + key + '"]'); if (el) el.classList.toggle('show', !!show); }
        if (!isFinite(pay) || pay < 0 || pay > 60) { valid = false; payEl.classList.add('invalid'); setErr('pay', true); } else { payEl.classList.remove('invalid'); setErr('pay', false); }
        if (!isFinite(war) || war < 1 || war > 365) { valid = false; warEl.classList.add('invalid'); setErr('war', true); } else { warEl.classList.remove('invalid'); setErr('war', false); }
        if (!isFinite(ret) || ret < 1 || ret > 60) { valid = false; retEl.classList.add('invalid'); setErr('ret', true); } else { retEl.classList.remove('invalid'); setErr('ret', false); }
        if (!valid) return;
        S.state.settings.reminderDays = pay;
        S.state.settings.warrantyDays = war;
        S.state.settings.returnDays = ret;
        S.save();
        S.refresh();
        S.toast('Rappels enregistrés.');
      });

      /* Espace de stockage */
      var storageText = view.querySelector('#storageText');
      var storageBar = view.querySelector('#storageBar');
      if (storageText && navigator.storage && navigator.storage.estimate) {
        navigator.storage.estimate().then(function (est) {
          if (!est || !est.quota) return;
          var pct = Math.min(100, Math.max(0.5, (est.usage / est.quota) * 100));
          if (storageBar) storageBar.style.width = pct.toFixed(1) + '%';
          storageText.textContent = S.fmtBytes(est.usage || 0) + ' utilisés · ' + (pct < 1 ? 'moins de 1 %' : Math.round(pct) + ' %') + ' de l’espace accordé par le navigateur';
        }).catch(function () {});
      }

      /* Import */
      var importInput = view.querySelector('#importInput');
      if (importInput) importInput.addEventListener('change', async function () {
        var file = importInput.files && importInput.files[0];
        if (!file) return;
        var ok = await S.confirm({ title: 'Importer cette sauvegarde ?', text: 'Toutes les données actuelles de SAVELY sur cet appareil seront remplacées par le contenu du fichier « ' + S.esc(file.name) + ' ».', confirmLabel: 'Importer et remplacer', danger: true });
        if (!ok) { importInput.value = ''; return; }
        try {
          var res = await S.importBackup(file);
          S.generateNotifications();
          S.renderShell();
          S.renderCurrent();
          S.toast('Sauvegarde importée : ' + res.subs + ' abonnements, ' + res.purchases + ' achats, ' + res.documents + ' documents.');
        } catch (e2) { S.toast(e2 && e2.message ? e2.message : 'Import impossible.', 'error'); }
        importInput.value = '';
      });
    }
  };

  S.actions['toggle-device-notifs'] = async function () {
    var st = notifState();
    if (st === 'unsupported') { S.toast('Notifications système non prises en charge sur cet appareil.', 'error'); return; }
    if (st === 'denied') { S.toast('Notifications bloquées dans les réglages du navigateur.', 'error'); return; }
    if (st === 'granted') {
      S.state.settings.browserNotifs = !S.state.settings.browserNotifs;
      S.save(); S.refresh();
      S.toast(S.state.settings.browserNotifs ? 'Notifications de l’appareil activées.' : 'Notifications de l’appareil désactivées.');
      return;
    }
    try {
      var perm = await Notification.requestPermission();
      if (perm === 'granted') {
        S.state.settings.browserNotifs = true;
        S.save(); S.refresh();
        S.toast('Notifications de l’appareil activées.');
        S.deviceNotify({ title: 'SAVELY est prête', body: 'Tu recevras ici tes rappels de paiements, garanties et retours.', key: 'welcome:' + Date.now() });
      } else { S.toast('Permission refusée : les rappels restent dans l’application.', 'error'); S.refresh(); }
    } catch (e) { S.toast('Demande de permission impossible.', 'error'); }
  };

  S.actions['test-notif'] = function () {
    S.deviceNotify({ title: 'Test SAVELY', body: 'Les notifications de cet appareil fonctionnent.', key: 'test:' + Date.now() });
    S.toast('Notification de test envoyée.');
  };

  S.actions['export-backup'] = async function () {
    try {
      var res = await S.exportBackup();
      S.toast('Sauvegarde exportée' + (res.count ? ' · ' + res.count + ' ' + S.plural(res.count, 'document', 'documents') + (res.omitted ? ', ' + res.omitted + ' trop volumineux omis' : '') : '') + '.');
    } catch (e) { S.toast('Export impossible : ' + (e && e.message ? e.message : 'erreur inconnue'), 'error'); }
  };

  S.actions['reset-all'] = async function () {
    var ok = await S.confirm({ title: 'Effacer toutes les données ?', text: 'Abonnements, achats, documents, garanties, retours, offres et notifications seront définitivement supprimés de cet appareil. Cette action est irréversible.', confirmLabel: 'Tout effacer', danger: true, requireText: 'SUPPRIMER' });
    if (!ok) return;
    try { await S.clearBlobs(); } catch (e) {}
    S.revokeAllDocURLs();
    try {
      localStorage.removeItem(S.STORAGE_KEY);
      localStorage.removeItem(S.OLD_SUBS_KEY);
      localStorage.removeItem(S.OLD_PURCHASES_KEY);
    } catch (e) {}
    S.state = S.defaultState();
    S.save();
    S.closeAllSheets();
    location.href = 'index.html';
  };
})(window.SAVELY = window.SAVELY || {});


/* ===== 99-boot.js ===== */
/* SAVELY 2 — accueil premier lancement et démarrage */
(function (S) {
  'use strict';

  S.showWelcome = function () {
    var existing = document.getElementById('welcomeScreen');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.className = 'welcome';
    el.id = 'welcomeScreen';
    el.innerHTML =
      '<div class="welcome-inner">' +
        '<img class="welcome-logo" src="./icons/icon-192.png" alt="SAVELY" width="78" height="78">' +
        '<h1>Ton argent,<br><em>sous contrôle.</em></h1>' +
        '<p>SAVELY réunit tes abonnements, achats, tickets, garanties et retours dans une seule application. Simple, rapide, et entièrement sur ton appareil.</p>' +
        '<div class="welcome-feats">' +
          '<div class="welcome-feat"><span class="stat-ico ico-emerald">' + S.icon('repeat', 18) + '</span><div>Abonnements & paiements réels<small>Coût mensuel et annuel calculé automatiquement</small></div></div>' +
          '<div class="welcome-feat"><span class="stat-ico ico-violet">' + S.icon('file-text', 18) + '</span><div>Achats, tickets et factures<small>Documents rangés et consultables hors ligne</small></div></div>' +
          '<div class="welcome-feat"><span class="stat-ico ico-amber">' + S.icon('shield', 18) + '</span><div>Garanties, retours et rappels<small>Tu es prévenu avant chaque date limite</small></div></div>' +
        '</div>' +
        '<form id="welcomeForm" class="welcome-form" novalidate autocomplete="on">' +
          '<div class="form-grid two">' +
            '<div class="field"><label for="wName">Ton prénom <span class="opt">facultatif</span></label><input class="input" id="wName" type="text" maxlength="40" placeholder="Ex. Alex" autocomplete="given-name"></div>' +
            '<div class="field"><label for="wCurrency">Ta devise</label><select class="select" id="wCurrency">' + S.CURRENCIES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === 'EUR' ? ' selected' : '') + '>' + c.label + '</option>'; }).join('') + '</select></div>' +
          '</div>' +
          '<button type="submit" class="btn btn-primary btn-block" style="min-height:52px;border-radius:17px;font-size:15px">' + S.icon('arrow-up-right', 19) + ' Entrer dans SAVELY</button>' +
        '</form>' +
        '<div class="welcome-privacy">' + S.icon('lock', 13) + ' Pas de compte, pas de cloud : tout reste sur cet appareil.</div>' +
      '</div>';
    document.body.appendChild(el);
    document.body.classList.add('no-scroll');
    var form = el.querySelector('#welcomeForm');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = el.querySelector('#wName').value.trim().slice(0, 40);
      var currency = el.querySelector('#wCurrency').value || 'EUR';
      if (!S.CURRENCIES.some(function (c) { return c.code === currency; })) currency = 'EUR';
      S.state.profile.name = name;
      S.state.profile.currency = currency;
      S.state.onboarded = true;
      S.save();
      el.remove();
      document.body.classList.remove('no-scroll');
      S.renderShell();
      S.renderCurrent();
      if (name) S.toast('Bienvenue, ' + name + ' !');
      else S.toast('Bienvenue dans SAVELY.');
    });
  };

  S.boot = function () {
    try {
      S.loadState();
      if (S.state.onboarded) S.generateNotifications();
      S.renderShell();
      S.renderCurrent();
      if (!S.state.onboarded) S.showWelcome();
      var bootEl = document.getElementById('boot');
      if (bootEl) {
        requestAnimationFrame(function () { bootEl.classList.add('done'); });
        setTimeout(function () { if (bootEl.parentNode) bootEl.remove(); }, 600);
      }
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () {
          navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function (e) { console.warn('Service worker', e); });
        });
      }
      window.addEventListener('storage', S.debounce(function (e) {
        if (e.key === S.STORAGE_KEY) { S.loadState(); if (document.getElementById('view')) S.refresh(); }
      }, 300));
    } catch (err) {
      console.error('SAVELY boot error', err);
      var b = document.getElementById('boot');
      if (b) {
        b.classList.remove('done');
        b.innerHTML = '<img src="./icons/icon-192.png" alt="" width="64" height="64" style="border-radius:18px"><span style="letter-spacing:.02em;font-size:14px;max-width:300px;text-align:center;line-height:1.5">Impossible de démarrer SAVELY. Recharge la page ou vérifie que JavaScript est activé.</span>';
      }
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', S.boot);
  else S.boot();
})(window.SAVELY = window.SAVELY || {});

