/* SAVELY 2 — socle : constantes, icônes, formats, utilitaires */
(function (S) {
  'use strict';

  S.APP_VERSION = '4.8.7';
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
    { id: 'ai', label: 'Aide IA', short: 'IA', href: 'aide-ia.html', icon: 'info' },
    { id: 'settings', label: 'Paramètres', short: 'Réglages', href: 'parametres.html', icon: 'settings' }
  ];

  S.PAGE_META = {
    dashboard: { title: 'Tableau de bord', heading: 'Tableau de bord', sub: 'Tes abonnements, achats et échéances en un coup d’œil.', eyebrow: 'Vue d’ensemble' },
    subscriptions: { title: 'Abonnements', heading: 'Abonnements', sub: 'Suis chaque prélèvement, son coût réel et sa prochaine échéance.', eyebrow: 'Chaque mois' },
    purchases: { title: 'Achats', heading: 'Achats', sub: 'Garde une trace claire de ce que tu as acheté, où et pour combien.', eyebrow: 'Mes dépenses' },
    documents: { title: 'Documents', heading: 'Tickets & factures', sub: 'Importe, range et retrouve tes justificatifs, même hors ligne.', eyebrow: 'Mes preuves' },
    warranties: { title: 'Garanties & retours', heading: 'Garanties & retours', sub: 'N’oublie plus une date limite de garantie ou de retour.', eyebrow: 'Sous surveillance' },
    ai: { title: 'Aide IA', heading: 'Aide IA', sub: 'Un assistant pour t’aider à mieux gérer tes abonnements, achats et garanties.', eyebrow: 'Assistant SAVELY' },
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
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    'log-in': '<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    'log-out': '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    'circle-dot': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    'unlink': '<path d="m18.84 12.25 1.72-1.71a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5 5 0 0 0 7.07 7.07l1.71-1.71"/><path d="M8 2v3"/><path d="M2 8h3"/><path d="M16 19v3"/><path d="M19 16h3"/>'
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

  S.safeUrl = function (value) {
    var u = String(value == null ? '' : value).trim();
    return /^https?:\/\//i.test(u) ? u : '';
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

  S.normAmount = function (value) {
    if (value === '' || value === null || typeof value === 'undefined') return null;
    var n = Number(String(value).replace(',', '.'));
    return isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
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
      trash: [],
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
    ['subscriptions', 'purchases', 'documents', 'warranties', 'returns', 'promos', 'notifications', 'notificationKeys', 'trash'].forEach(function (k) {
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
    out.documents.forEach(function (d) {
      if (!d || typeof d !== 'object') return;
      if (d.amount === '' || d.amount === null || typeof d.amount === 'undefined') d.amount = null;
      else { var n = Number(String(d.amount).replace(',', '.')); d.amount = isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null; }
    });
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
    var storeKey = S.activeStorageKey || S.STORAGE_KEY;
    try {
      var raw = localStorage.getItem(storeKey);
      if (raw) loaded = S.normalizeState(JSON.parse(raw));
    } catch (e) { loaded = null; }
    if (!loaded) {
      var migrated = S.migrateLegacy();
      loaded = migrated || S.defaultState();
      if (migrated) {
        try {
          localStorage.setItem(storeKey, JSON.stringify(loaded));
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
      localStorage.setItem(S.activeStorageKey || S.STORAGE_KEY, JSON.stringify(S.state));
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

/* SAVELY 2.1 — comptes locaux sécurisés, session, écran d'accès et gestion du compte */
(function (S) {
  'use strict';

  S.ACCOUNTS_KEY = 'savely:accounts:v1';
  S.SESSION_KEY = 'savely:session:v1';
  S.actions = S.actions || {};
  /* Session persistante sur l’appareil : l’ouverture suivante reprend le compte sans redemander la connexion. */
  function readSession() {
    try { var raw = sessionStorage.getItem(S.SESSION_KEY) || localStorage.getItem(S.SESSION_KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function writeSession(obj) {
    var raw = JSON.stringify(obj);
    try { sessionStorage.setItem(S.SESSION_KEY, raw); } catch (e) {}
    try { localStorage.setItem(S.SESSION_KEY, raw); } catch (e2) {}
  }
  function clearSession() {
    try { sessionStorage.removeItem(S.SESSION_KEY); } catch (e) {}
    try { localStorage.removeItem(S.SESSION_KEY); } catch (e2) {}
  }
  S.readSession = readSession;
  S.writeSession = writeSession;
  S.clearSession = clearSession;
  var PBKDF2_ITERATIONS = 310000;
  /* Vérification e-mail côté serveur : Cloudflare Worker + KV + EmailJS avec clé privée. */
  S.VERIFY_ENDPOINT = 'https://savely-email-verify.mahe-savely.workers.dev';
  /* Clé publique Turnstile (widget Cloudflare) — renseignée lors de la configuration du service. */
  S.TURNSTILE_SITE_KEY = '0x4AAAAAAHMmtLkyK4wfzbr0';

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function normEmail(value) { return String(value == null ? '' : value).trim().toLowerCase(); }
  function validEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); }
  function b64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function fromB64(str) {
    var bin = atob(str), arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }
  function sameHash(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    var diff = 0;
    for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }
  function derivePassword(password, saltB64, iterations) {
    if (!(window.crypto && window.crypto.subtle && window.TextEncoder)) {
      return Promise.reject(new Error('Connexion sécurisée indisponible : ouvre SAVELY en HTTPS pour créer ou ouvrir un compte.'));
    }
    var subtle = window.crypto.subtle;
    var enc = new TextEncoder();
    return subtle.importKey('raw', enc.encode(String(password)), { name: 'PBKDF2' }, false, ['deriveBits']).then(function (key) {
      return subtle.deriveBits({ name: 'PBKDF2', salt: fromB64(saltB64), iterations: Number(iterations) || PBKDF2_ITERATIONS, hash: 'SHA-256' }, key, 256);
    }).then(function (bits) { return b64(new Uint8Array(bits)); });
  }
  function makeSalt() {
    var a = new Uint8Array(16);
    window.crypto.getRandomValues(a);
    return b64(a);
  }
  /* ---------- Vérification e-mail côté serveur (Cloudflare Worker + KV + EmailJS) ---------- */
  S.serverVerificationEnabled = function () {
    return typeof S.VERIFY_ENDPOINT === 'string' && (/^https:\/\//.test(S.VERIFY_ENDPOINT) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(S.VERIFY_ENDPOINT));
  };

  var turnstilePromise = null;
  S.loadTurnstile = function () {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (turnstilePromise) return turnstilePromise;
    if (!S.TURNSTILE_SITE_KEY) return Promise.reject(new Error('La vérification anti-robot n’est pas configurée. Réessaie plus tard.'));
    turnstilePromise = new Promise(function (resolve, reject) {
      var settled = false;
      function done() {
        if (settled) return; settled = true;
        if (window.turnstile) resolve(window.turnstile);
        else { turnstilePromise = null; reject(new Error('La vérification anti-robot n’a pas pu se charger. Vérifie ta connexion puis réessaie.')); }
      }
      function failed() {
        if (settled) return; settled = true; turnstilePromise = null;
        reject(new Error('La vérification anti-robot n’a pas pu se charger. Vérifie ta connexion puis réessaie.'));
      }
      var script = document.querySelector('script[data-savely-turnstile]');
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true; script.defer = true;
        script.setAttribute('data-savely-turnstile', '1');
        document.head.appendChild(script);
      }
      script.addEventListener('load', done, { once: true });
      script.addEventListener('error', failed, { once: true });
      setTimeout(done, 8000);
    });
    return turnstilePromise;
  };
  S.requestTurnstileToken = function (container) {
    if (!container) return Promise.reject(new Error('La vérification anti-robot est indisponible sur cet écran.'));
    if (!S.TURNSTILE_SITE_KEY) return Promise.reject(new Error('La vérification anti-robot n’est pas configurée. Réessaie plus tard.'));
    return S.loadTurnstile().then(function (ts) {
      return new Promise(function (resolve, reject) {
        var settled = false;
        function done(token) { if (settled) return; settled = true; container._tsResolve = null; container._tsReject = null; resolve(token); }
        function fail(err) { if (settled) return; settled = true; container._tsResolve = null; container._tsReject = null; reject(err || new Error('La vérification anti-robot a échoué. Réessaie.')); }
        container._tsResolve = done;
        container._tsReject = fail;
        if (container._savelyTurnstileId != null) {
          var existing = '';
          try { existing = ts.getResponse(container._savelyTurnstileId); } catch (e) {}
          if (existing) { done(existing); return; }
          try { ts.reset(container._savelyTurnstileId); } catch (e2) {}
          return;
        }
        try {
          container.innerHTML = '';
          container._savelyTurnstileId = ts.render(container, {
            sitekey: S.TURNSTILE_SITE_KEY,
            action: 'send_code',
            theme: 'dark',
            language: 'fr',
            callback: function (token) { if (container._tsResolve) container._tsResolve(token); },
            'expired-callback': function () { try { ts.reset(container._savelyTurnstileId); } catch (e) {} },
            'timeout-callback': function () { if (container._tsReject) container._tsReject(new Error('La vérification anti-robot a expiré. Réessaie.')); },
            'error-callback': function () { if (container._tsReject) container._tsReject(new Error('La vérification anti-robot a échoué. Réessaie.')); }
          });
        } catch (e3) { fail(new Error('La vérification anti-robot n’a pas pu démarrer. Réessaie.')); }
      });
    });
  };
  S.resetTurnstile = function (container) {
    if (container && container._savelyTurnstileId != null && window.turnstile) {
      try { window.turnstile.reset(container._savelyTurnstileId); } catch (e) {}
    }
  };
  S.removeTurnstile = function (container) {
    if (!container) return;
    if (container._savelyTurnstileId != null) {
      try { if (window.turnstile && window.turnstile.remove) window.turnstile.remove(container._savelyTurnstileId); } catch (e) {}
      container._savelyTurnstileId = null;
    }
    container._tsResolve = null; container._tsReject = null;
  };

  function verificationRequest(path, payload) {
    var base = String(S.VERIFY_ENDPOINT || '').replace(/\/+$/, '');
    return fetch(base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {})
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) {}
        if (!res.ok || !data.ok) {
          var err = new Error(data.message || 'Le service de vérification a refusé la demande. Réessaie dans un instant.');
          err.code = data.error || 'server_error';
          err.remaining = data.remaining;
          err.retryAfter = data.retryAfter;
          err.status = res.status;
          throw err;
        }
        return data;
      });
    }, function () {
      throw new Error('Impossible de joindre le service de vérification. Vérifie ta connexion Internet puis réessaie.');
    });
  }

  /* Demande un code : il est créé et envoyé uniquement par le Worker. */
  S.sendVerificationCode = async function (email, name, turnstileToken) {
    if (!S.serverVerificationEnabled()) throw new Error('Le service de vérification n’est pas configuré. Réessaie plus tard.');
    var data = await verificationRequest('/send-code', { email: email, name: name, turnstileToken: turnstileToken || '' });
    return { server: true, code: null, expiresIn: Number(data.expiresIn) || 600, resendIn: Number(data.resendIn) || 30 };
  };

  /* Vérifie le code auprès du Worker. */
  S.verifyEmailCode = async function (email, code) {
    if (!S.serverVerificationEnabled()) throw new Error('Le service de vérification n’est pas configuré. Réessaie plus tard.');
    var data = await verificationRequest('/verify-code', { email: email, code: code });
    return { server: true, ok: true, token: data.token || '', expiresIn: Number(data.expiresIn) || 300 };
  };


  S.accountsList = function () {
    var list = readJSON(S.ACCOUNTS_KEY, []);
    return Array.isArray(list) ? list.filter(function (a) { return a && a.id && a.email && ((a.salt && a.hash) || a.googleSub); }) : [];
  };
  S.accountsSaveList = function (list) {
    try { localStorage.setItem(S.ACCOUNTS_KEY, JSON.stringify(list)); }
    catch (e) { throw new Error('Stockage impossible : le navigateur refuse d’enregistrer le compte.'); }
  };
  S.accountsByEmail = function (email) {
    var e = normEmail(email);
    return S.accountsList().filter(function (a) { return normEmail(a.email) === e; })[0] || null;
  };
  S.accountsById = function (id) {
    return S.accountsList().filter(function (a) { return a.id === id; })[0] || null;
  };
  S.stateStorageKey = function (accountId) { return S.STORAGE_KEY + ':user:' + accountId; };
  S.accountsCurrent = function () { return S.account || null; };
  S.accountsLegacy = function () {
    try {
      var raw = localStorage.getItem(S.STORAGE_KEY);
      if (!raw) return null;
      var parsed = S.normalizeState(JSON.parse(raw));
      var has = parsed.onboarded || parsed.subscriptions.length || parsed.purchases.length || parsed.documents.length || parsed.warranties.length || parsed.returns.length || parsed.promos.length;
      return has ? parsed : null;
    } catch (e) { return null; }
  };
  S.passwordScore = function (p) {
    p = String(p || '');
    var score = 0;
    if (p.length >= 8) score++;
    if (p.length >= 12) score++;
    if (/[a-z]/.test(p) && /[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p)) score++;
    return Math.min(4, score);
  };
  S.passwordScoreLabel = function (p) {
    if (!p) return '8 caractères minimum';
    var n = S.passwordScore(p);
    return ['Trop court', 'Faible', 'Correct', 'Solide', 'Très solide'][n];
  };

  S.accountsSyncName = function (name) {
    if (!S.account) return;
    var list = S.accountsList(), acc = list.filter(function (a) { return a.id === S.account.id; })[0];
    if (!acc) return;
    acc.name = String(name || '').trim().slice(0, 40);
    acc.updatedAt = Date.now();
    S.accountsSaveList(list);
    S.account = acc;
  };

  S.accountsPrepare = async function (opts) {
    opts = opts || {};
    var name = String(opts.name || '').trim().slice(0, 40);
    var email = normEmail(opts.email);
    var pass = String(opts.password || '');
    var currency = String(opts.currency || 'EUR');
    if (name.length < 2) throw new Error('Indique ton prénom (2 caractères minimum).');
    if (!validEmail(email)) throw new Error('Saisis une adresse e-mail valide.');
    if (pass.length < 10) throw new Error('Le mot de passe doit contenir au moins 10 caractères.');
    var list = S.accountsList();
    if (list.some(function (a) { return normEmail(a.email) === email; })) throw new Error('Un compte utilise déjà cette adresse e-mail sur cet appareil.');
    if (!S.CURRENCIES.some(function (c) { return c.code === currency; })) currency = 'EUR';
    var salt = makeSalt();
    var hash = await derivePassword(pass, salt, PBKDF2_ITERATIONS);
    var now = Date.now();
    var acc = { id: S.uid('acc'), name: name, email: email, salt: salt, hash: hash, iterations: PBKDF2_ITERATIONS, createdAt: now, lastLoginAt: now, updatedAt: now };
    var legacy = S.accountsLegacy();
    var state = S.normalizeState(legacy || S.defaultState());
    state.onboarded = true;
    state.profile.name = name;
    state.profile.currency = currency;
    state.createdAt = state.createdAt || now;
    return { acc: acc, state: state, key: S.stateStorageKey(acc.id), legacy: legacy };
  };

  S.accountsFinalize = function (prep) {
    var acc = prep.acc, state = prep.state, key = prep.key, legacy = prep.legacy, now = acc.createdAt;
    var list = S.accountsList();
    try { localStorage.setItem(key, JSON.stringify(state)); }
    catch (e) { throw new Error('Impossible d’enregistrer les données du compte : stockage du navigateur plein ou indisponible.'); }
    list.push(acc);
    try { S.accountsSaveList(list); }
    catch (e) { try { localStorage.removeItem(key); } catch (e2) {} throw e; }
    if (legacy) {
      try {
        localStorage.removeItem(S.STORAGE_KEY);
        localStorage.removeItem(S.OLD_SUBS_KEY);
        localStorage.removeItem(S.OLD_PURCHASES_KEY);
      } catch (e3) {}
    }
    S.account = acc;
    S.activeStorageKey = key;
    S.state = state;
    S.writeSession({ accountId: acc.id, startedAt: now, lastSeenAt: now });
    try { if (typeof S.celebrate === 'function') S.celebrate(); } catch (e5) {}
    return acc;
  };

  S.accountsCreate = async function (opts) {
    return S.accountsFinalize(await S.accountsPrepare(opts));
  };

  S.accountsAuthenticate = async function (email, password) {
    var e = normEmail(email), list = S.accountsList();
    var acc = list.filter(function (a) { return normEmail(a.email) === e; })[0];
    var generic = 'E-mail ou mot de passe incorrect.';
    if (!acc) throw new Error(generic);
    if (!acc.hash) throw new Error('Ce compte utilise la connexion Google. Clique sur « Continuer avec Google » pour te connecter.');
    var hash = await derivePassword(password, acc.salt, acc.iterations || PBKDF2_ITERATIONS);
    if (!sameHash(hash, acc.hash)) throw new Error(generic);
    if ((acc.iterations || 180000) < PBKDF2_ITERATIONS) {
      try { acc.hash = await derivePassword(password, acc.salt, PBKDF2_ITERATIONS); acc.iterations = PBKDF2_ITERATIONS; acc.rehashedAt = Date.now(); } catch (eRehash) {}
    }
    acc.lastLoginAt = Date.now();
    acc.updatedAt = Date.now();
    S.accountsSaveList(list);
    S.account = acc;
    S.activeStorageKey = S.stateStorageKey(acc.id);
    S.writeSession({ accountId: acc.id, startedAt: Date.now(), lastSeenAt: Date.now() });
    S.loadState();
    if (!S.state.onboarded) {
      S.state.onboarded = true;
      if (!S.state.profile.name) S.state.profile.name = acc.name || '';
      S.save();
    }
    return acc;
  };

  S.accountsResume = function () {
    var sess = readSession();
    if (!sess || !sess.accountId) return null;
    if (!sess.startedAt || (Date.now() - Number(sess.startedAt)) > 30 * 24 * 3600 * 1000) { clearSession(); return null; }
    var acc = S.accountsById(sess.accountId);
    if (!acc) { clearSession(); return null; }
    S.account = acc;
    S.activeStorageKey = S.stateStorageKey(acc.id);
    S.loadState();
    if (!S.state.onboarded) {
      S.state.onboarded = true;
      if (!S.state.profile.name) S.state.profile.name = acc.name || '';
      S.save();
    }
    return acc;
  };

  S.accountsLogout = function () {
    try { S.save(); } catch (e) {}
    try { if (typeof S.serverLogout === 'function') S.serverLogout(); } catch (eSrv) {}
    clearSession();
    S.account = null;
    S.activeStorageKey = null;
    try { S.closeAllSheets(); } catch (e3) {}
    location.href = 'index.html';
  };

  S.accountsUpdateProfile = function (name, email) {
    if (!S.account) throw new Error('Aucun compte connecté.');
    var finalName = String(name || '').trim().slice(0, 40);
    var finalEmail = normEmail(email);
    if (finalName.length < 2) throw new Error('Indique ton prénom (2 caractères minimum).');
    if (!validEmail(finalEmail)) throw new Error('Saisis une adresse e-mail valide.');
    var list = S.accountsList();
    if (list.some(function (a) { return a.id !== S.account.id && normEmail(a.email) === finalEmail; })) throw new Error('Cette adresse e-mail est déjà utilisée par un autre compte local.');
    var acc = list.filter(function (a) { return a.id === S.account.id; })[0];
    if (!acc) throw new Error('Compte introuvable.');
    if (acc.googleSub && finalEmail !== normEmail(acc.email)) throw new Error('L’adresse e-mail est gérée par ton compte Google.');
    acc.name = finalName;
    acc.email = finalEmail;
    acc.updatedAt = Date.now();
    S.accountsSaveList(list);
    S.account = acc;
    S.state.profile.name = finalName;
    S.save();
    return acc;
  };

  S.accountsChangePassword = async function (currentPwd, newPwd) {
    if (!S.account) throw new Error('Aucun compte connecté.');
    newPwd = String(newPwd || '');
    if (newPwd.length < 10) throw new Error('Le nouveau mot de passe doit contenir au moins 10 caractères.');
    var list = S.accountsList();
    var acc = list.filter(function (a) { return a.id === S.account.id; })[0];
    if (!acc) throw new Error('Compte introuvable.');
    if (acc.hash) {
      var oldHash = await derivePassword(currentPwd, acc.salt, acc.iterations || PBKDF2_ITERATIONS);
      if (!sameHash(oldHash, acc.hash)) throw new Error('Le mot de passe actuel est incorrect.');
    }
    var salt = makeSalt();
    var hash = await derivePassword(newPwd, salt, PBKDF2_ITERATIONS);
    if (acc.hash && sameHash(hash, acc.hash)) throw new Error('Choisis un mot de passe différent de l’actuel.');
    acc.salt = salt; acc.hash = hash; acc.iterations = PBKDF2_ITERATIONS; acc.passwordChangedAt = Date.now(); acc.updatedAt = Date.now();
    S.accountsSaveList(list);
    S.account = acc;
    return true;
  };

  S.accountsDeleteById = async function (accountId) {
    var list = S.accountsList();
    var acc = list.filter(function (a) { return a.id === accountId; })[0];
    if (!acc) return false;
    var key = S.stateStorageKey(accountId);
    try {
      var st = S.normalizeState(JSON.parse(localStorage.getItem(key) || 'null'));
      for (var i = 0; i < st.documents.length; i++) {
        try { await S.deleteBlob(st.documents[i].id); } catch (e) {}
      }
    } catch (e2) {}
    try { localStorage.removeItem(key); } catch (e3) {}
    try {
      var sess = readSession();
      if (sess && sess.accountId === accountId) clearSession();
    } catch (e4) {}
    S.accountsSaveList(list.filter(function (a) { return a.id !== accountId; }));
    if (S.account && S.account.id === accountId) {
      S.account = null;
      S.activeStorageKey = null;
      try { S.revokeAllDocURLs(); } catch (e5) {}
    }
    return true;
  };

  S.accountsDeleteCurrent = async function (password) {
    if (!S.account) throw new Error('Aucun compte connecté.');
    var list = S.accountsList();
    var acc = list.filter(function (a) { return a.id === S.account.id; })[0];
    if (!acc) throw new Error('Compte introuvable.');
    if (acc.hash) {
      var hash = await derivePassword(password, acc.salt, acc.iterations || PBKDF2_ITERATIONS);
      if (!sameHash(hash, acc.hash)) throw new Error('Mot de passe incorrect.');
    } else if (!acc.googleSub) {
      throw new Error('Compte introuvable.');
    }
    return S.accountsDeleteById(acc.id);
  };

  S.accountsAfterLogin = function (message) {
    S._pendingSignup = null;
    var strayToasts = document.querySelector('body > #toasts');
    if (strayToasts) strayToasts.remove();
    var auth = document.getElementById('authScreen');
    if (auth) {
      auth.classList.add('auth-leave');
      setTimeout(function () { if (auth.parentNode) auth.remove(); }, 360);
    }
    document.body.classList.remove('no-scroll');
    try { if (typeof S.generateNotifications === 'function') S.generateNotifications(); } catch (e) {}
    S.renderShell();
    S.renderCurrent();
    window.scrollTo(0, 0);
    if (message) setTimeout(function () { S.toast(message); }, 380);
  };

  S.openForgotPassword = function () {
    var accounts = S.accountsList();
    var body = '<div class="note-box">SAVELY fonctionne sans serveur : aucun e-mail de réinitialisation ne peut être envoyé. Ton mot de passe n’est pas stocké en clair et ne peut pas être retrouvé.</div>' +
      '<p class="small muted" style="margin:14px 2px 10px;line-height:1.6">Si tu as oublié ton mot de passe, tu peux supprimer ce compte local puis recréer un compte. Les données de ce compte seront effacées ; une sauvegarde exportée peut être réimportée après reconnexion.</p>' +
      (accounts.length ? '<div class="list">' + accounts.map(function (a) {
        return '<div class="row-card" style="align-items:center"><span class="stat-ico ico-emerald">' + S.icon('user', 18) + '</span><div class="row-main"><div class="row-title">' + S.esc(a.name || 'Compte') + '</div><div class="row-sub">' + S.esc(a.email) + '</div></div><button type="button" class="btn btn-danger btn-sm" data-action="auth-delete-account" data-id="' + S.esc(a.id) + '">' + S.icon('trash', 14) + ' Supprimer</button></div>';
      }).join('') + '</div>' : '<div class="empty" style="padding:22px 14px"><h3>Aucun compte local</h3><p>Crée un compte pour commencer.</p></div>');
    S.openSheet({ title: 'Mot de passe oublié', subtitle: 'Comptes enregistrés sur cet appareil', body: body, footer: '<button type="button" class="btn btn-ghost btn-block" data-sheet-close>Fermer</button>' });
  };

  S.actions['auth-delete-account'] = async function (el) {
    var id = el.getAttribute('data-id');
    var acc = S.accountsById(id);
    if (!acc) { S.toast('Compte introuvable.', 'error'); return; }
    var ok = await S.confirm({ title: 'Supprimer ce compte local ?', text: 'Le compte <strong>' + S.esc(acc.email) + '</strong> et toutes ses données seront définitivement effacés de cet appareil.', confirmLabel: 'Supprimer le compte', danger: true, requireText: acc.email });
    if (!ok) return;
    await S.accountsDeleteById(id);
    S.closeAllSheets();
    S.showAuthScreen();
    S.toast('Compte local supprimé.');
  };

  S.showAuthScreen = function () {
    var existing = document.getElementById('authScreen');
    if (existing) existing.remove();
    var app = document.getElementById('app'); if (app) app.innerHTML = '';
    try { var basePath = new URL('./', location.href).pathname; if (location.pathname !== basePath) history.replaceState(null, '', basePath + location.search + location.hash); } catch (eUrl) {}
    document.body.classList.add('no-scroll');
    var accounts = S.accountsList();
    var legacy = S.accountsLegacy();
    var legacyName = legacy && legacy.profile && legacy.profile.name ? legacy.profile.name : '';
    var legacyCurrency = legacy && legacy.profile && legacy.profile.currency ? legacy.profile.currency : 'EUR';
    var signupDraftEmail = '';
    var el = document.createElement('div');
    el.className = 'auth-screen';
    el.id = 'authScreen';

    var feats = [
      ['repeat', 'ico-emerald', 'Abonnements réels', 'Coût mensuel, annuel et historique des paiements.'],
      ['file-text', 'ico-violet', 'Achats & justificatifs', 'Tickets, factures, garanties et retours au même endroit.'],
      ['bell', 'ico-amber', 'Rappels utiles', 'Échéances, garanties et offres avant qu’il ne soit trop tard.'],
      ['shield-check', 'ico-blue', 'Privé par conception', 'Compte local, mode hors ligne et installation sur l’écran d’accueil.']
    ];
    el.innerHTML =
      '<div class="auth-aurora a1"></div><div class="auth-aurora a2"></div>' +
      '<div class="auth-shell">' +
        '<section class="auth-hero">' +
          '<div class="brand auth-brand"><img src="./icons/icon-192.png" alt="" width="44" height="44"><div><div class="brand-name">SAVELY</div><div class="brand-sub">Ton argent, sous contrôle</div></div></div>' +
          '<div class="auth-kicker">' + S.icon('shield-check', 15) + ' Ton espace financier personnel</div>' +
          '<h1>Un seul endroit pour <em>tout ce que tu paies.</em></h1>' +
          '<p class="auth-lead">SAVELY suit tes abonnements, achats, factures, garanties et retours. Une application rapide, élégante et privée, qui fonctionne même sans réseau.</p>' +
          '<div class="auth-feature-grid">' + feats.map(function (f) {
            return '<div class="auth-feature"><span class="stat-ico ' + f[1] + '">' + S.icon(f[0], 19) + '</span><div><strong>' + f[2] + '</strong><span>' + f[3] + '</span></div></div>';
          }).join('') + '</div>' +
          '<div class="auth-trust-row"><span>' + S.icon('lock', 14) + ' Compte local sécurisé</span><span>' + S.icon('download', 14) + ' Installable</span><span>' + S.icon('cloud', 14) + ' Hors ligne</span></div>' +
        '</section>' +
        '<section class="auth-card" aria-label="Accès à SAVELY">' +
          '<div class="auth-card-head"><div class="auth-card-icon">' + S.icon('lock', 20) + '</div><div><h2 id="authTitle">Crée ton compte</h2><p id="authSub">Ton espace personnel reste sur cet appareil.</p></div></div>' +
          '<div class="auth-tabs" role="tablist" aria-label="Créer un compte ou se connecter">' +
            '<button type="button" role="tab" data-auth-tab="signup">' + S.icon('user-plus', 16) + ' Créer mon compte</button>' +
            '<button type="button" role="tab" data-auth-tab="login">' + S.icon('log-in', 16) + ' Se connecter</button>' +
          '</div>' +
          '<div id="authPanel"></div>' +
          '<div class="auth-footnote">' + S.icon('shield-check', 14) + '<span>Mot de passe protégé par PBKDF2, ou connexion Google : dans les deux cas, tes données SAVELY restent sur cet appareil, non chiffrées. <a class="privacy-link" href="confidentialite.html">Confidentialité & données</a>.</span></div>' +
        '</section>' +
      '</div>';
    document.body.appendChild(el);

    var panel = el.querySelector('#authPanel');
    var titleEl = el.querySelector('#authTitle');
    var subEl = el.querySelector('#authSub');
    var tabs = el.querySelectorAll('[data-auth-tab]');

    function googleBlock() {
      return '<div class="google-slot" id="googleSlot" aria-label="Connexion avec Google"></div>' +
        '<div class="auth-divider">ou avec ton e-mail</div>';
    }
    function mountGoogle() {
      var slot = panel.querySelector('#googleSlot');
      if (!slot) return;
      S.mountGoogleButton(slot, {
        text: 'continue_with',
        onProfile: function (profile, credential) {
          try {
            var res = S.googleAccountFor(profile);
            var who = res.acc.name ? ', ' + res.acc.name : '';
            var msg = res.isNew ? ('Bienvenue' + who + ' ! Ton compte Google est connecté.') : (res.linked ? 'Compte Google associé. Bonjour' + who + ' !' : 'Bonjour' + who + ' !');
            S.accountsAfterLogin(msg);
            if (credential && typeof S.serverGoogleSync === 'function') S.serverGoogleSync(credential).then(function (acc) { if (acc && acc.role === 'admin') S.toast('Compte serveur administrateur synchronisé.'); }).catch(function (e) { console.warn('SAVELY serveur', e && e.message); if (typeof S.toast === 'function') S.toast('Connexion Google réussie, mais le compte serveur n’a pas pu être synchronisé. Réessaie depuis Aide IA.', 'error'); });
          } catch (err) { S.toast(err && err.message ? err.message : 'Connexion Google impossible.', 'error'); }
        },
        onError: function (err) { console.warn('SAVELY Google', err && err.message); }
      });
    }

    function setTab(tab) {
      var oldTurnstile = panel.querySelector('.turnstile-slot'); if (oldTurnstile) S.removeTurnstile(oldTurnstile);
      var tabsWrap = el.querySelector('.auth-tabs'); if (tabsWrap) tabsWrap.style.display = '';
      tabs.forEach(function (b) {
        var on = b.getAttribute('data-auth-tab') === tab;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (tab === 'login') {
        titleEl.textContent = 'Content de te revoir';
        subEl.textContent = 'Connecte-toi pour retrouver tes données.';
        panel.innerHTML =
          (accounts.length ? '<div class="auth-saved-note">' + S.icon('hard-drive', 14) + ' ' + accounts.length + ' ' + S.plural(accounts.length, 'compte local enregistré', 'comptes locaux enregistrés') + ' sur cet appareil</div>' : '') +
          googleBlock() +
          '<form id="loginForm" class="auth-form" novalidate autocomplete="on">' +
            '<div class="field"><label for="loginEmail">Adresse e-mail</label><input class="input" id="loginEmail" type="email" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="toi@exemple.fr" required></div>' +
            '<div class="field"><label for="loginPassword">Mot de passe</label><div class="pwd-wrap"><input class="input" id="loginPassword" type="password" autocomplete="current-password" placeholder="Ton mot de passe" required><button type="button" class="pwd-toggle" aria-label="Afficher le mot de passe">' + S.icon('eye', 17) + '</button></div></div>' +
            '<div class="auth-error" id="authError" role="alert" hidden></div>' +
            '<button type="submit" class="btn btn-primary btn-block auth-submit">' + S.icon('log-in', 17) + ' Se connecter</button>' +
          '</form>' +
          '<div class="auth-links"><button type="button" class="link-btn" id="authForgot">Mot de passe oublié ?</button><span>' + S.icon('lock', 12) + ' Données stockées sur cet appareil</span></div>';
      } else {
        titleEl.textContent = 'Crée ton compte';
        subEl.textContent = 'Quelques secondes, et ton espace est prêt.';
        panel.innerHTML =
          (legacy ? '<div class="auth-import-note">' + S.icon('check-circle', 15) + '<span>Les données déjà présentes sur cet appareil seront reprises dans ton nouveau compte.</span></div>' : '') +
          googleBlock() +
          '<form id="signupForm" class="auth-form" novalidate autocomplete="on">' +
            '<div class="form-grid two"><div class="field"><label for="signupName">Prénom</label><input class="input" id="signupName" type="text" maxlength="40" autocomplete="given-name" placeholder="Ex. Alex" value="' + S.esc(legacyName) + '" required><span class="field-error" data-auth-err="name">2 caractères minimum.</span></div>' +
            '<div class="field"><label for="signupCurrency">Devise</label><select class="select" id="signupCurrency">' + S.CURRENCIES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === legacyCurrency ? ' selected' : '') + '>' + c.label + '</option>'; }).join('') + '</select></div></div>' +
            '<div class="field"><label for="signupEmail">Adresse e-mail</label><input class="input" id="signupEmail" type="email" inputmode="email" autocomplete="email" placeholder="toi@exemple.fr" value="' + S.esc(signupDraftEmail) + '" required><span class="field-error" data-auth-err="email">Saisis une adresse e-mail valide.</span></div>' +
            '<div class="field"><label for="signupPassword">Mot de passe</label><div class="pwd-wrap"><input class="input" id="signupPassword" type="password" autocomplete="new-password" placeholder="8 caractères minimum" required><button type="button" class="pwd-toggle" aria-label="Afficher le mot de passe">' + S.icon('eye', 17) + '</button></div><div class="pwd-meter" id="pwdMeter"><i></i><i></i><i></i><i></i><span id="pwdLabel">8 caractères minimum</span></div><span class="field-error" data-auth-err="password">8 caractères minimum.</span></div>' +
            '<div class="field"><label for="signupConfirm">Confirmer le mot de passe</label><input class="input" id="signupConfirm" type="password" autocomplete="new-password" placeholder="Répète ton mot de passe" required><span class="field-error" data-auth-err="confirm">Les mots de passe ne correspondent pas.</span></div>' +
            '<div class="turnstile-slot" id="turnstileSignup" aria-label="Vérification anti-robot"></div>' +
            '<div class="auth-error" id="authError" role="alert" hidden></div>' +
            '<button type="submit" class="btn btn-primary btn-block auth-submit">' + S.icon('user-plus', 17) + ' Créer mon compte</button>' +
          '</form>' +
          '<div class="auth-links"><span>' + S.icon('mail', 12) + ' Un code de vérification à 6 chiffres te sera envoyé par e-mail</span></div>';
      }
      bindPanel(tab);
      mountGoogle();
    }

    function bindPanel(tab) {
      var errBox = panel.querySelector('#authError');
      function showError(msg) { if (!errBox) return; errBox.textContent = msg; errBox.hidden = false; }
      function clearError() { if (errBox) { errBox.hidden = true; errBox.textContent = ''; } }
      panel.querySelectorAll('.pwd-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var input = btn.parentNode.querySelector('input');
          if (!input) return;
          var show = input.type === 'password';
          input.type = show ? 'text' : 'password';
          btn.innerHTML = S.icon(show ? 'eye-off' : 'eye', 17);
          btn.setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
        });
      });
      if (tab === 'login') {
        var lf = panel.querySelector('#loginForm');
        var forgot = panel.querySelector('#authForgot');
        if (forgot) forgot.addEventListener('click', function () { clearError(); S.openForgotPassword(); });
        lf.addEventListener('submit', async function (e) {
          e.preventDefault();
          clearError();
          var email = lf.querySelector('#loginEmail').value.trim();
          var pwd = lf.querySelector('#loginPassword').value;
          if (!validEmail(email)) { showError('Saisis une adresse e-mail valide.'); return; }
          if (!pwd) { showError('Saisis ton mot de passe.'); return; }
          var btn = lf.querySelector('.auth-submit'); if (btn.disabled) return;
          var original = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Connexion…';
          try {
            var acc = await S.accountsAuthenticate(email, pwd);
            S.accountsAfterLogin(acc.name ? 'Bonjour, ' + acc.name + ' !' : 'Bonjour !');
          } catch (err) {
            btn.disabled = false; btn.innerHTML = original;
            showError(err && err.message ? err.message : 'Connexion impossible.');
          }
        });
      } else {
        var sf = panel.querySelector('#signupForm');
        var pw = sf.querySelector('#signupPassword');
        var meter = sf.querySelector('#pwdMeter');
        var label = sf.querySelector('#pwdLabel');
        pw.addEventListener('input', function () {
          var score = S.passwordScore(pw.value);
          meter.className = 'pwd-meter' + (pw.value ? ' score' + score : '');
          label.textContent = S.passwordScoreLabel(pw.value);
          sf.querySelector('[data-auth-err="password"]').classList.toggle('show', pw.value.length > 0 && pw.value.length < 8);
        });
        sf.addEventListener('submit', async function (e) {
          e.preventDefault();
          clearError();
          var name = sf.querySelector('#signupName').value.trim();
          var email = sf.querySelector('#signupEmail').value.trim();
          var pwd = pw.value;
          var confirm = sf.querySelector('#signupConfirm').value;
          var cur = sf.querySelector('#signupCurrency').value;
          var ok = true;
          function mark(key, show) { var target = key === 'password' ? pw : key === 'confirm' ? sf.querySelector('#signupConfirm') : sf.querySelector('#signup' + key.charAt(0).toUpperCase() + key.slice(1)); var fe = sf.querySelector('[data-auth-err="' + key + '"]'); if (target) target.classList.toggle('invalid', show); if (fe) fe.classList.toggle('show', show); if (show) ok = false; }
          mark('name', name.length < 2);
          mark('email', !validEmail(email));
          mark('password', pwd.length < 8);
          mark('confirm', !confirm || confirm !== pwd);
          if (!ok) return;
          var btn = sf.querySelector('.auth-submit'); if (btn.disabled) return;
          var original = btn.innerHTML; var tsBox = sf.querySelector('#turnstileSignup');
          btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Vérification anti-robot…';
          try {
            var tsToken = await S.requestTurnstileToken(tsBox);
            btn.innerHTML = '<span class="spinner"></span> Préparation du compte…';
            var prep = await S.accountsPrepare({ name: name, email: email, password: pwd, currency: cur });
            btn.innerHTML = '<span class="spinner"></span> Envoi du code…';
            var sent = await S.sendVerificationCode(prep.acc.email, prep.acc.name, tsToken);
            var ttlSec = sent.expiresIn || (sent.server ? 600 : 900);
            var resendSec = sent.resendIn || 30;
            S._pendingSignup = { prep: prep, code: sent.code || null, server: !!sent.server, expiresIn: ttlSec, resendIn: resendSec, expiresAt: Date.now() + ttlSec * 1000, attempts: 0, sentAt: Date.now(), resendAt: Date.now() + resendSec * 1000, email: prep.acc.email, name: prep.acc.name, currency: cur };
            S.removeTurnstile(tsBox);
            renderVerifyStep();
          } catch (err) {
            btn.disabled = false; btn.innerHTML = original;
            S.resetTurnstile(tsBox);
            showError(err && err.message ? err.message : 'Création impossible.');
          }
        });
      }
    }

    function renderVerifyStep() {
      var pending = S._pendingSignup;
      if (!pending) { setTab('signup'); return; }
      var tabsWrap = el.querySelector('.auth-tabs'); if (tabsWrap) tabsWrap.style.display = 'none';
      titleEl.textContent = 'Vérifie ton e-mail';
      subEl.textContent = 'Une dernière étape pour sécuriser ton compte.';
      panel.innerHTML =
        '<div class="otp-intro"><span class="otp-icon">' + S.icon('mail', 24) + '</span><div><strong>Code envoyé</strong><span>Un e-mail contenant un code à 6 chiffres vient de partir vers</span><b>' + S.esc(pending.email) + '</b></div></div>' +
        '<form id="verifyForm" class="auth-form" novalidate autocomplete="off">' +
          '<div class="field"><label for="verifyCode">Code de vérification</label><input class="input otp-input" id="verifyCode" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" placeholder="000000" aria-describedby="verifyHint" required></div>' +
          '<div class="turnstile-slot" id="turnstileVerify" aria-label="Vérification anti-robot pour un nouveau code"></div>' +
          '<div class="auth-error" id="verifyError" role="alert" hidden></div>' +
          '<button type="submit" class="btn btn-primary btn-block auth-submit">' + S.icon('shield-check', 17) + ' Vérifier et créer mon compte</button>' +
        '</form>' +
        '<div class="otp-meta" id="verifyHint">' + S.icon('clock', 13) + '<span>Code valable ' + Math.max(1, Math.round((pending.expiresIn || 900) / 60)) + ' minutes. Vérifie aussi tes courriers indésirables.</span></div>' +
        '<div class="otp-actions"><button type="button" class="link-btn" id="resendCode">Renvoyer le code</button><span class="sep-dot">•</span><button type="button" class="link-btn" id="changeSignup">Modifier l’adresse</button></div>';
      var vf = panel.querySelector('#verifyForm');
      var inp = panel.querySelector('#verifyCode');
      var vErr = panel.querySelector('#verifyError');
      var vBtn = panel.querySelector('.auth-submit');
      function vShow(msg) { vErr.textContent = msg; vErr.hidden = false; }
      function vClear() { vErr.hidden = true; vErr.textContent = ''; }
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/\D/g, '').slice(0, 6);
        inp.classList.remove('invalid'); vClear();
      });
      vf.addEventListener('submit', async function (e) {
        e.preventDefault(); vClear();
        var cur = S._pendingSignup;
        if (!cur) { setTab('signup'); return; }
        var val = inp.value.replace(/\D/g, '');
        if (val.length !== 6) { inp.classList.add('invalid'); vShow('Saisis les 6 chiffres du code reçu par e-mail.'); inp.focus(); return; }
        if (Date.now() > cur.expiresAt) { vShow('Ce code a expiré. Clique sur « Renvoyer le code » pour en recevoir un nouveau.'); return; }
        if (cur.attempts >= 5) { vShow('Trop de tentatives. Clique sur « Renvoyer le code » pour recevoir un nouveau code.'); return; }
        if (vBtn.disabled) return;
        var original = vBtn.innerHTML; vBtn.disabled = true; vBtn.innerHTML = '<span class="spinner"></span> Vérification…';
        try {
          if (S.accountsByEmail(cur.email)) throw new Error('Un compte utilise déjà cette adresse e-mail sur cet appareil.');
          var proof = await S.verifyEmailCode(cur.email, val);
          if (!proof || !proof.ok || !proof.token) throw new Error('Le service de vérification n’a pas confirmé le code. Réessaie.');
          cur.prep.acc.emailVerified = true;
          cur.prep.acc.emailVerifiedAt = Date.now();
          cur.prep.acc.emailVerification = 'server';
          cur.prep.acc.emailVerificationExpiresAt = Date.now() + (Number(proof.expiresIn) || 300) * 1000;
          var acc = S.accountsFinalize(cur.prep);
          S._pendingSignup = null;
          S.accountsAfterLogin('Bienvenue, ' + acc.name + ' ! Ton e-mail est vérifié et ton compte est prêt.');
        } catch (ex) {
          vBtn.disabled = false; vBtn.innerHTML = original;
          if (ex && ex.code === 'invalid_code') {
            inp.classList.add('invalid');
            if (typeof ex.remaining === 'number') cur.attempts = Math.max(cur.attempts, 5 - ex.remaining);
            if (!cur.attempts) cur.attempts = 1;
          }
          if (ex && ex.code === 'too_many_attempts') cur.attempts = 5;
          if (ex && ex.code === 'code_expired') cur.expiresAt = 0;
          vShow(ex && ex.message ? ex.message : 'Impossible de créer le compte.');
        }
      });
      var resend = panel.querySelector('#resendCode');
      resend.addEventListener('click', async function () {
        var cur = S._pendingSignup;
        if (!cur) { setTab('signup'); return; }
        vClear();
        if (Date.now() < cur.resendAt) { vShow('Patiente encore ' + Math.ceil((cur.resendAt - Date.now()) / 1000) + ' s avant de demander un nouveau code.'); return; }
        if (resend.disabled) return;
        var tsBox = panel.querySelector('#turnstileVerify');
        resend.disabled = true; resend.innerHTML = '<span class="spinner"></span> Vérification…';
        try {
          var tsToken = await S.requestTurnstileToken(tsBox);
          resend.innerHTML = '<span class="spinner"></span> Envoi…';
          var resent = await S.sendVerificationCode(cur.email, cur.name, tsToken);
          cur.server = true; cur.code = null; cur.expiresIn = resent.expiresIn || cur.expiresIn; cur.resendIn = resent.resendIn || cur.resendIn;
          cur.expiresAt = Date.now() + (cur.expiresIn || 600) * 1000; cur.attempts = 0; cur.sentAt = Date.now(); cur.resendAt = Date.now() + (cur.resendIn || 30) * 1000;
          inp.value = ''; inp.classList.remove('invalid');
          var hintSpan = panel.querySelector('#verifyHint span');
          if (hintSpan) hintSpan.textContent = 'Code valable ' + Math.max(1, Math.round((cur.expiresIn || 900) / 60)) + ' minutes. Vérifie aussi tes courriers indésirables.';
          S.toast('Un nouveau code vient d’être envoyé.');
          S.resetTurnstile(tsBox);
        } catch (ex) {
          if (ex && ex.retryAfter) cur.resendAt = Date.now() + Number(ex.retryAfter) * 1000;
          S.resetTurnstile(tsBox);
          vShow(ex && ex.message ? ex.message : 'Envoi impossible.');
        }
        if (resend.isConnected) { resend.disabled = false; resend.innerHTML = 'Renvoyer le code'; }
      });
      var change = panel.querySelector('#changeSignup');
      change.addEventListener('click', function () {
        S.removeTurnstile(panel.querySelector('#turnstileVerify'));
        var cur = S._pendingSignup;
        if (cur) { legacyName = cur.name; legacyCurrency = cur.currency; signupDraftEmail = cur.email; }
        S._pendingSignup = null;
        setTab('signup');
      });
      inp.focus();
    }

    tabs.forEach(function (b) { b.addEventListener('click', function () { S._pendingSignup = null; signupDraftEmail = ''; setTab(b.getAttribute('data-auth-tab')); }); });
    setTab(accounts.length ? 'login' : 'signup');
  };

  S.accountSettingsHTML = function () {
    var acc = S.accountsCurrent();
    if (!acc) return '';
    var created = S.fmtDate(S.toISO(acc.createdAt ? new Date(acc.createdAt) : new Date()));
    var seen = S.fmtDate(S.toISO(acc.lastLoginAt ? new Date(acc.lastLoginAt) : new Date()));
    var googleOn = !!acc.googleSub;
    var avatarHTML = googleOn && acc.picture ? '<img src="' + S.esc(acc.picture) + '" alt="" referrerpolicy="no-referrer">' : S.esc(S.initials(acc.name || 'Moi'));
    var badgeHTML = googleOn ? '<div class="account-badge google-badge">' + S.googleMark() + ' Connecté avec Google</div>' : '<div class="account-badge">' + S.icon('lock', 12) + ' Compte local sécurisé</div>';
    var pwdLabel = acc.hash ? 'Changer le mot de passe' : 'Définir un mot de passe';
    var googleCard = '<div class="google-link-card"><strong>' + S.googleMark() + (googleOn ? 'Google associé' : 'Connexion Google') + '</strong><p>' +
      (googleOn
        ? (acc.hash ? 'Tu peux te connecter avec Google ou avec ton mot de passe. Les deux mènent au même compte.' : 'Ta connexion passe par Google, sans mot de passe. Définis un mot de passe pour pouvoir aussi te connecter sans Google.')
        : 'Associe ton compte Google pour te connecter en un geste, sans retenir de mot de passe.') + '</p>' +
      (googleOn
        ? '<div class="g-actions"><button type="button" class="btn btn-ghost btn-sm" data-action="google-unlink">' + S.icon('unlink', 15) + ' Dissocier Google</button></div>'
        : '<div class="google-slot" id="googleLinkSlot" style="margin-top:10px"></div>') +
      '</div>';
    return '<section class="settings-card account-card" id="accountCard"><h3>' + S.icon('shield-check', 18) + ' Mon compte</h3>' +
      '<div class="account-hero"><div class="account-avatar">' + avatarHTML + '</div><div class="row-main"><strong>' + S.esc(acc.name || 'Mon compte') + '</strong><span>' + S.esc(acc.email) + '</span>' + badgeHTML + '</div></div>' +
      '<div class="kv"><span>Membre depuis</span><span>' + created + '</span></div>' +
      '<div class="kv"><span>Dernière connexion</span><span>' + seen + '</span></div>' +
      '<div class="kv"><span>Stockage</span><span>Cet appareil uniquement</span></div>' +
      googleCard +
      '<div class="account-actions"><button type="button" class="btn btn-soft btn-sm" data-action="edit-account">' + S.icon('pencil', 15) + ' Modifier le compte</button><button type="button" class="btn btn-ghost btn-sm" data-action="change-password">' + S.icon('key', 15) + ' ' + pwdLabel + '</button><button type="button" class="btn btn-ghost btn-sm" data-action="logout">' + S.icon('log-out', 15) + ' Se déconnecter</button></div>' +
      '<div class="divider"></div>' +
      '<button type="button" class="btn btn-danger btn-block btn-sm" data-action="delete-account">' + S.icon('trash', 15) + ' Supprimer mon compte</button>' +
      '<div class="form-note" style="margin-top:12px">' + S.icon('info', 16) + '<span>' + (acc.hash ? 'Ton mot de passe est stocké sous forme de condensat PBKDF2 sur cet appareil.' : 'Aucun mot de passe n’est stocké pour ce compte : la connexion se fait via Google.') + ' SAVELY n’envoie pas tes données financières sur Internet.</span></div></section>';
  };

  S.actions['google-unlink'] = async function () {
    var acc = S.accountsCurrent(); if (!acc) return;
    if (!acc.hash) { S.toast('Définis d’abord un mot de passe pour dissocier Google.', 'error'); return; }
    var ok = await S.confirm({ title: 'Dissocier Google ?', text: 'Tu pourras toujours te connecter avec ton adresse e-mail et ton mot de passe. La photo de profil Google sera retirée.', confirmLabel: 'Dissocier' });
    if (!ok) return;
    try { S.googleUnlinkCurrent(); S.renderShell(); S.refresh(); S.toast('Compte Google dissocié.'); }
    catch (err) { S.toast(err && err.message ? err.message : 'Action impossible.', 'error'); }
  };

  S.actions['edit-account'] = function () {
    var acc = S.accountsCurrent(); if (!acc) return;
    var body = '<form id="editAccountForm" novalidate autocomplete="on"><div class="form-grid two"><div class="field"><label for="accName">Prénom</label><input class="input" id="accName" type="text" maxlength="40" autocomplete="given-name" value="' + S.esc(acc.name || '') + '"></div><div class="field"><label for="accEmail">Adresse e-mail</label><input class="input" id="accEmail" type="email" inputmode="email" autocomplete="email" value="' + S.esc(acc.email) + '"></div></div><div class="form-note" style="margin-top:12px">' + S.icon('info', 16) + '<span>Cette adresse e-mail sert uniquement à te reconnecter sur cet appareil. Aucun e-mail n’est envoyé.</span></div><div class="auth-error" id="accErr" role="alert" hidden></div></form>';
    S.openSheet({ title: 'Modifier mon compte', subtitle: 'Prénom et adresse e-mail', body: body, footer: '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="editAccountForm" class="btn btn-primary">' + S.icon('check', 16) + ' Enregistrer</button>', onMount: function (wrap) {
      wrap.querySelector('#editAccountForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var err = wrap.querySelector('#accErr');
        try {
          S.accountsUpdateProfile(wrap.querySelector('#accName').value, wrap.querySelector('#accEmail').value);
          S.closeSheet(wrap);
          S.renderShell(); S.refresh();
          S.toast('Compte mis à jour.');
        } catch (ex) { err.textContent = ex.message; err.hidden = false; }
      });
    }});
  };

  S.actions['change-password'] = function () {
    var me = S.accountsCurrent();
    var hasPwd = !!(me && me.hash);
    var curField = hasPwd
      ? '<div class="field"><label for="cpCurrent">Mot de passe actuel</label><div class="pwd-wrap"><input class="input" id="cpCurrent" type="password" autocomplete="current-password" placeholder="Ton mot de passe actuel"><button type="button" class="pwd-toggle" aria-label="Afficher">' + S.icon('eye', 17) + '</button></div></div>'
      : '<div class="form-note" style="margin-bottom:12px">' + S.icon('info', 16) + '<span>Ton compte est connecté avec Google et n’a pas encore de mot de passe. Définis-en un pour pouvoir aussi te connecter avec ton e-mail.</span></div>';
    var body = '<form id="changePwdForm" novalidate autocomplete="off">' + curField +
      '<div class="field"><label for="cpNew">' + (hasPwd ? 'Nouveau mot de passe' : 'Mot de passe') + '</label><div class="pwd-wrap"><input class="input" id="cpNew" type="password" autocomplete="new-password" placeholder="8 caractères minimum"><button type="button" class="pwd-toggle" aria-label="Afficher">' + S.icon('eye', 17) + '</button></div><div class="pwd-meter" id="cpMeter"><i></i><i></i><i></i><i></i><span id="cpLabel">8 caractères minimum</span></div></div>' +
      '<div class="field"><label for="cpConfirm">Confirmer le mot de passe</label><input class="input" id="cpConfirm" type="password" autocomplete="new-password" placeholder="Répète le mot de passe"></div>' +
      '<div class="auth-error" id="cpErr" role="alert" hidden></div></form>';
    S.openSheet({ title: hasPwd ? 'Changer le mot de passe' : 'Définir un mot de passe', subtitle: hasPwd ? 'Ton compte local reste sur cet appareil' : 'Pour te connecter aussi sans Google', body: body, footer: '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="changePwdForm" class="btn btn-primary">' + S.icon('key', 16) + ' ' + (hasPwd ? 'Mettre à jour' : 'Définir le mot de passe') + '</button>', onMount: function (wrap) {
      wrap.querySelectorAll('.pwd-toggle').forEach(function (btn) { btn.addEventListener('click', function () { var input = btn.parentNode.querySelector('input'); var show = input.type === 'password'; input.type = show ? 'text' : 'password'; btn.innerHTML = S.icon(show ? 'eye-off' : 'eye', 17); }); });
      var np = wrap.querySelector('#cpNew'); var meter = wrap.querySelector('#cpMeter'); var label = wrap.querySelector('#cpLabel');
      np.addEventListener('input', function () { meter.className = 'pwd-meter' + (np.value ? ' score' + S.passwordScore(np.value) : ''); label.textContent = S.passwordScoreLabel(np.value); });
      wrap.querySelector('#changePwdForm').addEventListener('submit', async function (e) {
        e.preventDefault(); var err = wrap.querySelector('#cpErr'); err.hidden = true;
        if (np.value !== wrap.querySelector('#cpConfirm').value) { err.textContent = 'Les mots de passe ne correspondent pas.'; err.hidden = false; return; }
        var btn = wrap.querySelector('[form="changePwdForm"]'); if (btn.disabled) return; var original = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Mise à jour…';
        try {
          var curEl = wrap.querySelector('#cpCurrent');
          await S.accountsChangePassword(curEl ? curEl.value : '', np.value);
          S.closeSheet(wrap);
          S.toast(hasPwd ? 'Mot de passe mis à jour.' : 'Mot de passe défini. Tu peux aussi te connecter avec ton e-mail.');
          if (!hasPwd) { S.renderShell(); S.refresh(); }
        }
        catch (ex) { btn.disabled = false; btn.innerHTML = original; err.textContent = ex.message; err.hidden = false; }
      });
    }});
  };

  S.actions['logout'] = async function () {
    var ok = await S.confirm({ title: 'Se déconnecter ?', text: 'Tes données restent enregistrées sur cet appareil et seront là à ta prochaine connexion.', confirmLabel: 'Se déconnecter' });
    if (ok) S.accountsLogout();
  };

  S.actions['delete-account'] = function () {
    var acc = S.accountsCurrent(); if (!acc) return;
    var pwdField = acc.hash ? '<div class="field"><label for="delAccPwd">Confirme ton mot de passe</label><input class="input" id="delAccPwd" type="password" autocomplete="current-password" placeholder="Ton mot de passe"></div>' : '';
    var body = '<div class="note-box" style="border-color:rgba(248,113,113,.25);background:rgba(248,113,113,.07)">Cette action supprime définitivement le compte <strong>' + S.esc(acc.email) + '</strong>, ses abonnements, achats, documents, garanties, retours et offres de cet appareil. Elle est irréversible.' + (acc.googleSub ? ' Ton compte Google n’est pas supprimé.' : '') + '</div><form id="deleteAccForm" novalidate autocomplete="off" style="margin-top:14px">' + pwdField + '<div class="field"><label for="delAccText">Tape <strong>' + S.esc(acc.email) + '</strong> pour confirmer</label><input class="input" id="delAccText" type="text" autocomplete="off" placeholder="' + S.esc(acc.email) + '"></div><div class="auth-error" id="delAccErr" role="alert" hidden></div></form>';
    S.openSheet({ title: 'Supprimer mon compte', subtitle: 'Cette action est définitive', body: body, footer: '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="submit" form="deleteAccForm" class="btn btn-danger">' + S.icon('trash', 16) + ' Supprimer définitivement</button>', onMount: function (wrap) {
      wrap.querySelector('#deleteAccForm').addEventListener('submit', async function (e) {
        e.preventDefault(); var err = wrap.querySelector('#delAccErr'); err.hidden = true;
        if (normEmail(wrap.querySelector('#delAccText').value) !== normEmail(acc.email)) { err.textContent = 'Le texte de confirmation ne correspond pas.'; err.hidden = false; return; }
        var btn = wrap.querySelector('[form="deleteAccForm"]'); if (btn.disabled) return; var original = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Suppression…';
        try {
          var pwdEl = wrap.querySelector('#delAccPwd');
          await S.accountsDeleteCurrent(pwdEl ? pwdEl.value : '');
          S.closeAllSheets();
          S.showAuthScreen();
          S.toast('Compte et données supprimés de cet appareil.');
        } catch (ex) { btn.disabled = false; btn.innerHTML = original; err.textContent = ex.message; err.hidden = false; }
      });
    }});
  };
})(window.SAVELY = window.SAVELY || {});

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
    if (!root) {
      root = document.createElement('div');
      root.id = 'toasts'; root.className = 'toasts'; root.setAttribute('aria-live', 'polite');
      document.body.appendChild(root);
    }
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
    if (!target || target.getAttribute('data-closing')) return;
    target.setAttribute('data-closing', '1');
    openSheets = openSheets.filter(function (x) { return x !== target; });
    if (!openSheets.length) document.body.classList.remove('no-scroll');
    if (typeof S.motionOff === 'function' && S.motionOff()) { target.remove(); return; }
    target.classList.add('closing');
    setTimeout(function () { if (target.parentNode) target.remove(); }, 190);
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

/* SAVELY 2 — stockage des fichiers dans l'appareil (IndexedDB) et sauvegardes */
(function (S) {
  'use strict';

  var dbPromise = null;
  S._docUrls = {};
  S._viewUrls = [];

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
        t.oncomplete = function () {
          /* Un IDBRequest (get/put/delete) doit toujours renvoyer sa propriété result, même vide. */
          if (result && typeof result === 'object' && 'result' in result) resolve(result.result);
          else resolve(result);
        };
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
    if (!isImage && !isPdf) return 'Format non pris en charge : utilise une image (JPG, PNG, WEBP, HEIC) ou un PDF.';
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

  S.isHeicFile = function (file) {
    if (!file) return false;
    var type = String(file.type || '').toLowerCase();
    var name = String(file.name || '').toLowerCase();
    return type === 'image/heic' || type === 'image/heif' || /\.(heic|heif)$/.test(name);
  };

  var heicSeq = 0;
  /* La conversion HEIC s’exécute dans une page locale dédiée : la bibliothèque tierce utilise
     l’évaluation dynamique, autorisée uniquement dans ce cadre isolé, jamais dans l’application. */
  S.convertHeicInFrame = function (file) {
    return new Promise(function (resolve, reject) {
      var id = 'heic_' + (++heicSeq) + '_' + Date.now();
      var frame = document.createElement('iframe');
      frame.title = 'Conversion HEIC';
      frame.setAttribute('aria-hidden', 'true');
      frame.setAttribute('tabindex', '-1');
      frame.style.cssText = 'position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;border:0;opacity:0;pointer-events:none';
      var settled = false;
      var timer = null;
      function cleanup() { window.removeEventListener('message', onMsg); if (timer) clearTimeout(timer); if (frame.parentNode) frame.parentNode.removeChild(frame); }
      function finish(err, blob) { if (settled) return; settled = true; cleanup(); if (err) reject(err); else resolve(blob); }
      function onMsg(ev) {
        if (!frame.contentWindow || ev.source !== frame.contentWindow) return;
        var d = ev.data || {};
        if (d.type !== 'savely-heic-done' || d.id !== id) return;
        if (d.error) finish(new Error(d.error));
        else if (d.blob && d.blob.size) finish(null, d.blob);
        else finish(new Error('La conversion HEIC n’a produit aucun fichier.'));
      }
      timer = setTimeout(function () { finish(new Error('La conversion HEIC a expiré. Réessaie avec une photo plus légère.')); }, 45000);
      window.addEventListener('message', onMsg);
      frame.addEventListener('load', function () {
        try { frame.contentWindow.postMessage({ type: 'savely-heic', id: id, file: file }, '*'); }
        catch (e) { finish(new Error('La conversion HEIC a échoué. Exporte la photo en JPG depuis Photos puis réessaie.')); }
      }, { once: true });
      frame.src = new URL('./assets/heic-converter.html?v=3.4.0', document.baseURI).href;
      document.body.appendChild(frame);
    });
  };
  var heicLibPromise = null;
  S.ensureHeicLib = function () {
    if (typeof window.heic2any === 'function') return Promise.resolve(window.heic2any);
    if (heicLibPromise) return heicLibPromise;
    heicLibPromise = Promise.resolve(function (opts) {
      var blob = opts && opts.blob ? opts.blob : opts;
      return S.convertHeicInFrame(blob);
    });
    return heicLibPromise;
  };

  /* Convertit une photo HEIC/HEIF en JPEG avant stockage, pour qu’elle s’affiche partout. */
  S.convertHeicFile = async function (file) {
    if (!S.isHeicFile(file)) return file;
    var lib = await S.ensureHeicLib();
    var converted;
    try { converted = await lib({ blob: file, toType: 'image/jpeg', quality: 0.9 }); }
    catch (e) { throw new Error('La conversion de cette photo HEIC a échoué. Exporte-la en JPG depuis Photos puis réessaie.'); }
    var out = Array.isArray(converted) ? converted[0] : converted;
    if (!out || !out.size) throw new Error('La conversion HEIC n’a produit aucun fichier.');
    var name = String(file.name || 'photo').replace(/\.(heic|heif)$/i, '') + '.jpg';
    try { return new File([out], name, { type: 'image/jpeg', lastModified: Date.now() }); }
    catch (e2) { try { out.name = name; } catch (e3) {} return out; }
  };

  S.saveDocumentFile = async function (file, meta) {
    meta = meta || {};
    var error = S.checkFile(file);
    if (error) throw new Error(error);
    var sourceName = file.name || '';
    var prepared = file;
    if (S.isHeicFile(file)) {
      prepared = await S.convertHeicFile(file);
      var convertedError = S.checkFile(prepared);
      if (convertedError) throw new Error(convertedError);
    }
    var id = S.uid('doc');
    var mime = S.guessMime(prepared);
    var doc = {
      id: id,
      name: meta.name || prepared.name || sourceName || ('Document ' + S.fmtDate(S.todayISO())),
      mime: mime,
      size: prepared.size,
      category: meta.category || 'autre',
      date: S.parseISO(meta.date) ? meta.date : S.todayISO(),
      amount: S.normAmount(meta.amount),
      note: meta.note || '',
      purchaseId: meta.purchaseId || null,
      createdAt: Date.now()
    };
    await S.putBlob(id, prepared);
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

  var pdfLibPromise = null;
  S.ensurePdfLib = function () {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfLibPromise) return pdfLibPromise;
    pdfLibPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = new URL('./assets/vendor/pdf.min.js?v=3.4.0', document.baseURI).href;
      s.async = true;
      s.onload = function () {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./assets/vendor/pdf.worker.min.js?v=3.4.0', document.baseURI).href;
          resolve(window.pdfjsLib);
        } else { pdfLibPromise = null; reject(new Error('Lecteur PDF indisponible.')); }
      };
      s.onerror = function () { pdfLibPromise = null; reject(new Error('Impossible de charger le lecteur PDF.')); };
      document.head.appendChild(s);
    });
    return pdfLibPromise;
  };

  S.cancelPdfPreview = function () {
    S._pdfToken = (S._pdfToken || 0) + 1;
    if (S._pdfLoading) { try { S._pdfLoading.destroy(); } catch (e) {} S._pdfLoading = null; }
  };

  /* Affiche toutes les pages d’un PDF en canvas (lisible sur iPhone, contrairement à un iframe). */
  S.renderPdfPages = async function (container, url) {
    if (!container) return;
    S.cancelPdfPreview();
    var token = S._pdfToken;
    container.classList.add('pdf-mode');
    container.innerHTML = '<div class="pdf-status"><span class="spinner"></span> Chargement du PDF…</div>';
    var lib = await S.ensurePdfLib();
    if (token !== S._pdfToken || !container.isConnected) return;
    var loadingTask = lib.getDocument({ url: url, isEvalSupported: false });
    S._pdfLoading = loadingTask;
    var pdf = await loadingTask.promise;
    if (token !== S._pdfToken || !container.isConnected) return;
    container.innerHTML = '';
    var pagesEl = document.createElement('div');
    pagesEl.className = 'pdf-pages';
    container.appendChild(pagesEl);
    var avail = Math.max(260, Math.min(880, (container.clientWidth || window.innerWidth || 360) - 20));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (var n = 1; n <= pdf.numPages; n++) {
      if (token !== S._pdfToken || !container.isConnected) return;
      var page = await pdf.getPage(n);
      if (token !== S._pdfToken || !container.isConnected) return;
      var base = page.getViewport({ scale: 1 });
      var cssScale = avail / base.width;
      var viewport = page.getViewport({ scale: cssScale * dpr });
      var wrap = document.createElement('div');
      wrap.className = 'pdf-page';
      var canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.floor(viewport.width));
      canvas.height = Math.max(1, Math.floor(viewport.height));
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      canvas.setAttribute('aria-label', 'Page ' + n + ' sur ' + pdf.numPages);
      wrap.appendChild(canvas);
      var num = document.createElement('span');
      num.className = 'pdf-page-num';
      num.textContent = n + ' / ' + pdf.numPages;
      wrap.appendChild(num);
      pagesEl.appendChild(wrap);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise;
    }
  };

  S.docViewerURL = function (doc, url) {
    var name = S.esc((doc && doc.name) || 'Document');
    var isPdf = doc && doc.mime === 'application/pdf';
    var pdfScript = new URL('./assets/vendor/pdf.min.js?v=3.4.0', document.baseURI).href;
    var pdfWorker = new URL('./assets/vendor/pdf.worker.min.js?v=3.4.0', document.baseURI).href;
    var body;
    if (isPdf) {
      var jsUrl = JSON.stringify(url);
      body = '<div id="pages"><div class="status"><span class="spinner"></span> Chargement du PDF…</div></div>' +
        '<script src="' + S.esc(pdfScript) + '"></script>' +
        '<script>(function(){' +
          'var url=' + jsUrl + ';var box=document.getElementById("pages");' +
          'function fail(){box.innerHTML="";var p=document.createElement("p");p.className="status";p.textContent="Aperçu multipage indisponible. Affichage simplifié ci-dessous.";box.appendChild(p);var f=document.createElement("iframe");f.src=url;f.title="Document PDF";box.appendChild(f);}' +
          'if(!window.pdfjsLib){fail();return;}' +
          'pdfjsLib.GlobalWorkerOptions.workerSrc=' + JSON.stringify(pdfWorker) + ';' +
          'var dpr=Math.min(window.devicePixelRatio||1,2);' +
          'pdfjsLib.getDocument({url:url,isEvalSupported:false}).promise.then(function(pdf){' +
            'box.innerHTML="";var w=Math.min(900,Math.max(260,window.innerWidth-24));var n=1;' +
            'function next(){if(n>pdf.numPages)return;pdf.getPage(n).then(function(page){' +
              'var base=page.getViewport({scale:1});var css=w/base.width;var vp=page.getViewport({scale:css*dpr});' +
              'var wrap=document.createElement("div");wrap.className="page";var canvas=document.createElement("canvas");' +
              'canvas.width=Math.floor(vp.width);canvas.height=Math.floor(vp.height);canvas.style.width=w+"px";canvas.style.height="auto";' +
              'wrap.appendChild(canvas);box.appendChild(wrap);' +
              'page.render({canvasContext:canvas.getContext("2d"),viewport:vp}).promise.then(function(){n++;next();});' +
            '}).catch(fail);}next();' +
          '}).catch(fail);' +
        '})();</script>';
    } else {
      body = '<img src="' + S.esc(url) + '" alt="' + name + '">';
    }
    var html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + name + ' — SAVELY</title><style>' +
      'html,body{margin:0;min-height:100%;background:#060A09;color:#F2F7F5;font-family:system-ui,sans-serif}' +
      'body{padding:12px;display:block}img{max-width:100vw;max-height:calc(100vh - 24px);object-fit:contain;margin:auto;display:block}' +
      'iframe{width:100%;height:calc(100vh - 24px);border:0;background:#fff;border-radius:10px}' +
      '.status{display:flex;align-items:center;justify-content:center;gap:10px;padding:36px 16px;color:#8D9F98;font-size:14px;text-align:center}' +
      '.spinner{width:16px;height:16px;border-radius:50%;border:2px solid rgba(52,211,153,.25);border-top-color:#34D399;display:inline-block;animation:spin .8s linear infinite}' +
      '@keyframes spin{to{transform:rotate(360deg)}}' +
      '.page{width:fit-content;max-width:100%;margin:0 auto 12px;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.35)}canvas{display:block;max-width:100%}' +
      '@media(prefers-reduced-motion:reduce){.spinner{animation:none}}' +
      '</style></head><body>' + body + '</body></html>';
    var u = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    S._viewUrls.push(u);
    return u;
  };

  S.revokeDocURL = function (id) {
    if (!id || !S._docUrls[id]) return;
    try { URL.revokeObjectURL(S._docUrls[id]); } catch (e) {}
    delete S._docUrls[id];
  };

  S.revokeAllDocURLs = function () {
    if (typeof S.cancelPdfPreview === 'function') S.cancelPdfPreview();
    Object.keys(S._docUrls).forEach(function (id) { S.revokeDocURL(id); });
    (S._viewUrls || []).forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) {} });
    S._viewUrls = [];
  };

  S.deleteDocument = async function (id) {
    /* Corbeille 30 jours : le fichier reste sur l’appareil jusqu’à expiration ou vidage manuel. */
    if (!Array.isArray(S.state.trash)) S.state.trash = [];
    var d = S.state.documents.filter(function (x) { return x.id === id; })[0];
    if (d) { S.state.trash.unshift(Object.assign({}, d, { deletedAt: Date.now() })); S.state.documents = S.state.documents.filter(function (x) { return x.id !== id; }); S.save(); }
    else { try { await S.deleteBlob(id); } catch (e) {} S.revokeDocURL(id); }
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

  /* ---------- SAVELY 3.3 — sauvegardes ZIP, chiffrement, progression et stockage ---------- */
  var zipCrcTable = null;
  function zipCrc32(u8) {
    if (!zipCrcTable) {
      zipCrcTable = new Uint32Array(256);
      for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); zipCrcTable[n] = c >>> 0; }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) crc = zipCrcTable[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function dosDateTime(d) { d = d || new Date(); var y = Math.max(1980, d.getFullYear()); return { time: ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((Math.floor(d.getSeconds() / 2)) & 31), date: (((y - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31) }; }
  function zipHeader(size) { var b = new Uint8Array(size); return { b: b, v: new DataView(b.buffer) }; }
  S.zipStore = async function (entries, onProgress) {
    var enc = new TextEncoder(); var dt = dosDateTime(new Date()); var chunks = []; var central = []; var offset = 0;
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i]; var data;
      if (e.blob) data = new Uint8Array(await e.blob.arrayBuffer());
      else if (e.data instanceof Uint8Array) data = e.data;
      else data = enc.encode(String(e.data == null ? '' : e.data));
      var name = enc.encode(e.name); var crc = zipCrc32(data);
      var lh = zipHeader(30); lh.v.setUint32(0, 0x04034b50, true); lh.v.setUint16(4, 20, true); lh.v.setUint16(6, 0x0800, true); lh.v.setUint16(8, 0, true); lh.v.setUint16(10, dt.time, true); lh.v.setUint16(12, dt.date, true); lh.v.setUint32(14, crc, true); lh.v.setUint32(18, data.length, true); lh.v.setUint32(22, data.length, true); lh.v.setUint16(26, name.length, true); lh.v.setUint16(28, 0, true);
      chunks.push(lh.b, name, data);
      var ch = zipHeader(46); ch.v.setUint32(0, 0x02014b50, true); ch.v.setUint16(4, 20, true); ch.v.setUint16(6, 20, true); ch.v.setUint16(8, 0x0800, true); ch.v.setUint16(10, 0, true); ch.v.setUint16(12, dt.time, true); ch.v.setUint16(14, dt.date, true); ch.v.setUint32(16, crc, true); ch.v.setUint32(20, data.length, true); ch.v.setUint32(24, data.length, true); ch.v.setUint16(28, name.length, true); ch.v.setUint16(30, 0, true); ch.v.setUint16(32, 0, true); ch.v.setUint16(34, 0, true); ch.v.setUint16(36, 0, true); ch.v.setUint32(38, 0, true); ch.v.setUint32(42, offset, true);
      central.push(ch.b, name);
      offset += 30 + name.length + data.length;
      if (typeof onProgress === 'function') onProgress(i + 1, entries.length);
    }
    var cdSize = central.reduce(function (a, x) { return a + x.length; }, 0);
    var eocd = zipHeader(22); eocd.v.setUint32(0, 0x06054b50, true); eocd.v.setUint16(8, entries.length, true); eocd.v.setUint16(10, entries.length, true); eocd.v.setUint32(12, cdSize, true); eocd.v.setUint32(16, offset, true);
    return new Blob(chunks.concat(central, [eocd.b]), { type: 'application/zip' });
  };
  S.unzipStore = async function (buffer) {
    var u8 = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer); var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    var eocd = -1; for (var i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.');
    var count = dv.getUint16(eocd + 10, true); var cdOff = dv.getUint32(eocd + 16, true); var pos = cdOff; var out = {}; var dec = new TextDecoder();
    for (var n = 0; n < count; n++) {
      if (dv.getUint32(pos, true) !== 0x02014b50) throw new Error('Archive SAVELY endommagée.');
      var method = dv.getUint16(pos + 10, true); var compSize = dv.getUint32(pos + 20, true); var nameLen = dv.getUint16(pos + 28, true); var extraLen = dv.getUint16(pos + 30, true); var commentLen = dv.getUint16(pos + 32, true); var localOff = dv.getUint32(pos + 42, true);
      var name = dec.decode(u8.subarray(pos + 46, pos + 46 + nameLen));
      if (dv.getUint32(localOff, true) !== 0x04034b50) throw new Error('Archive SAVELY endommagée.');
      var lName = dv.getUint16(localOff + 26, true); var lExtra = dv.getUint16(localOff + 28, true); var dataStart = localOff + 30 + lName + lExtra; var comp = u8.subarray(dataStart, dataStart + compSize);
      if (method === 0) out[name] = { data: comp, blob: new Blob([comp], { type: 'application/octet-stream' }) };
      else if (method === 8 && typeof DecompressionStream === 'function') {
        var raw = await new Response(new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
        var arr = new Uint8Array(raw); out[name] = { data: arr, blob: new Blob([arr], { type: 'application/octet-stream' }) };
      } else throw new Error('Format de compression non pris en charge dans cette archive.');
      pos += 46 + nameLen + extraLen + commentLen;
    }
    return out;
  };
  var BACKUP_ENC_MAGIC = 'SAVELYENC1';
  S.isEncryptedBackupFile = async function (file) {
    try { var head = new Uint8Array(await file.slice(0, 10).arrayBuffer()); return new TextDecoder().decode(head) === BACKUP_ENC_MAGIC; } catch (e) { return false; }
  };
  function deriveBackupKey(password, salt) {
    if (!(window.crypto && window.crypto.subtle)) return Promise.reject(new Error('Le chiffrement est indisponible dans ce navigateur.'));
    var enc = new TextEncoder(); return window.crypto.subtle.importKey('raw', enc.encode(String(password)), 'PBKDF2', false, ['deriveKey']).then(function (base) { return window.crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); });
  }
  S.encryptBackupBlob = async function (blob, password) {
    if (!password) return blob;
    var salt = window.crypto.getRandomValues(new Uint8Array(16)); var iv = window.crypto.getRandomValues(new Uint8Array(12)); var key = await deriveBackupKey(password, salt); var ct = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, await blob.arrayBuffer());
    var magic = new TextEncoder().encode(BACKUP_ENC_MAGIC); return new Blob([magic, salt, iv, new Uint8Array(ct)], { type: 'application/octet-stream' });
  };
  S.decryptBackupBlob = async function (file, password) {
    if (!password) { var err = new Error('Cette sauvegarde est chiffrée. Saisis son mot de passe pour continuer.'); err.code = 'ENCRYPTED_BACKUP'; throw err; }
    var all = new Uint8Array(await file.arrayBuffer()); if (new TextDecoder().decode(all.subarray(0, 10)) !== BACKUP_ENC_MAGIC || all.length < 10 + 16 + 12 + 16) throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.');
    try { var key = await deriveBackupKey(password, all.slice(10, 26)); var pt = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(26, 38) }, key, all.slice(38)); return new Blob([pt]); }
    catch (e) { throw new Error('Mot de passe incorrect ou sauvegarde chiffrée endommagée.'); }
  };
  S.setBackupProgress = function (done, total, label) {
    S._backupProgress = { done: done, total: total, label: label || '' };
    try { var el = document.getElementById('backupProgress'); if (el) { el.hidden = false; var pct = total ? Math.round((done / total) * 100) : 0; el.innerHTML = '<div class="small">' + S.esc(label || 'Sauvegarde') + ' · ' + pct + ' %</div><div class="storage-bar" style="margin-top:6px"><i style="width:' + pct + '%"></i></div>'; } } catch (e) {}
  };
  S.exportBackup = async function (opts) {
    opts = opts || {}; var missing = 0; var docs = []; var zipEntries = []; var stateClone = JSON.parse(JSON.stringify(S.state)); stateClone.documents = [];
    S.setBackupProgress(0, S.state.documents.length + 1, 'Préparation de la sauvegarde');
    for (var i = 0; i < S.state.documents.length; i++) {
      var meta = S.state.documents[i]; var entry = Object.assign({}, meta);
      try { var blob = await S.getBlob(meta.id); if (blob && blob.size) { var path = 'documents/' + String(meta.id || ('doc' + i)).replace(/[^a-zA-Z0-9._-]/g, '_') + '-' + i; entry.file = path; entry.mime = blob.type || meta.mime || 'application/octet-stream'; entry.size = blob.size; zipEntries.push({ name: path, blob: blob }); } else { entry.missingFile = true; missing += 1; } } catch (e) { entry.missingFile = true; missing += 1; }
      docs.push(entry); S.setBackupProgress(i + 1, S.state.documents.length + 1, 'Lecture des documents');
    }
    var payload = { app: 'SAVELY', format: 3, version: S.APP_VERSION, exportedAt: new Date().toISOString(), state: stateClone, documents: docs };
    zipEntries.unshift({ name: 'savely.json', data: JSON.stringify(payload) });
    var zip = await S.zipStore(zipEntries, function (done, total) { S.setBackupProgress(done + 1, total + 1, opts.password ? 'Chiffrement de la sauvegarde' : 'Écriture de l’archive'); });
    var out = zip; var name = 'savely-sauvegarde-' + S.todayISO() + '.zip';
    if (opts.password) { if (String(opts.password).length < 8) throw new Error('Choisis un mot de passe de sauvegarde d’au moins 8 caractères.'); out = await S.encryptBackupBlob(zip, opts.password); name = 'savely-sauvegarde-' + S.todayISO() + '.savely'; }
    S.triggerDownload(out, name);
    if (typeof S.backupMarkDone === 'function') S.backupMarkDone(docs.length);
    S.setBackupProgress(1, 1, 'Sauvegarde terminée');
    return { count: docs.length, omitted: missing, encrypted: !!opts.password, format: 'zip' };
  };
  S.importBackup = async function (file, opts) {
    if (!file) throw new Error('Aucun fichier sélectionné.');
    opts = opts || {}; var source = file; var entries = null;
    if (await S.isEncryptedBackupFile(file)) source = await S.decryptBackupBlob(file, opts.password);
    var first = new Uint8Array(await source.slice(0, 4).arrayBuffer());
    var isZip = first.length >= 4 && first[0] === 0x50 && first[1] === 0x4B && first[2] === 3 && first[3] === 4;
    var payload = null; var zipFiles = {};
    if (isZip) {
      try { entries = await S.unzipStore(await source.arrayBuffer()); } catch (ez) { throw new Error(ez && ez.message ? ez.message : 'Ce fichier n’est pas une sauvegarde SAVELY valide.'); }
      if (!entries['savely.json']) throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.');
      try { payload = JSON.parse(new TextDecoder().decode(entries['savely.json'].data)); } catch (e0) { throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.'); }
      Object.keys(entries).forEach(function (n) { if (n !== 'savely.json') zipFiles[n] = entries[n].blob; });
    } else {
      var text; try { text = await source.text(); } catch (e) { throw new Error('Impossible de lire ce fichier.'); }
      try { payload = JSON.parse(text); } catch (e2) { throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.'); }
    }
    if (!payload || payload.app !== 'SAVELY' || !payload.state || typeof payload.state !== 'object') throw new Error('Ce fichier n’est pas une sauvegarde SAVELY valide.');
    if (payload.format && Number(payload.format) > 3) throw new Error('Cette sauvegarde vient d’une version plus récente de SAVELY.');
    var incoming = S.normalizeState(payload.state); var docsPayload = Array.isArray(payload.documents) ? payload.documents : []; var staged = []; var missing = 0;
    S.setBackupProgress(0, docsPayload.length + 1, 'Vérification de la sauvegarde');
    for (var i = 0; i < docsPayload.length; i++) {
      var d = docsPayload[i]; if (!d || typeof d !== 'object' || !d.id) continue;
      var meta = Object.assign({}, d); delete meta.data; delete meta.file; delete meta.omitted; delete meta.missingFile; meta.id = S.uid('doc'); var blob = null;
      if (typeof d.file === 'string' && zipFiles[d.file]) { blob = zipFiles[d.file]; if (d.mime) blob = new Blob([blob], { type: d.mime }); }
      else if (typeof d.data === 'string' && d.data) {
        if (!/^data:[^;,]+;base64,/.test(d.data)) throw new Error('Sauvegarde invalide : un fichier joint est illisible. Aucune donnée n’a été modifiée.');
        try { blob = S.dataURLToBlob(d.data); } catch (e3) { throw new Error('Sauvegarde invalide : un fichier joint est endommagé. Aucune donnée n’a été modifiée.'); }
      }
      if (blob) { if (!blob.size) throw new Error('Sauvegarde invalide : un fichier joint est vide. Aucune donnée n’a été modifiée.'); if (blob.size > S.MAX_FILE_BYTES) throw new Error('Sauvegarde refusée : un fichier dépasse la limite de 20 Mo. Aucune donnée n’a été modifiée.'); meta.mime = blob.type || meta.mime || 'application/octet-stream'; meta.size = blob.size; }
      else { meta.missingFile = true; missing += 1; }
      staged.push({ meta: meta, blob: blob }); S.setBackupProgress(i + 1, docsPayload.length + 1, 'Vérification des documents');
    }
    var written = [];
    try { for (var j = 0; j < staged.length; j++) { if (!staged[j].blob) continue; await S.putBlob(staged[j].meta.id, staged[j].blob); written.push(staged[j].meta.id); S.setBackupProgress(j + 1, staged.length + 1, 'Restauration des documents'); } }
    catch (e4) { for (var k = 0; k < written.length; k++) { try { await S.deleteBlob(written[k]); } catch (e5) {} } throw new Error('Import interrompu pendant l’écriture des fichiers. Aucune donnée n’a été modifiée.'); }
    var prevState = S.state; var prevIds = (prevState && Array.isArray(prevState.documents) ? prevState.documents : []).map(function (x) { return x && x.id; }).filter(Boolean);
    incoming.documents = staged.map(function (x) { return x.meta; });
    S.state = incoming;
    if (!S.save()) { S.state = prevState; for (var m = 0; m < written.length; m++) { try { await S.deleteBlob(written[m]); } catch (e6) {} } throw new Error('Import impossible : le stockage du navigateur est plein. Tes données actuelles sont intactes.'); }
    S.revokeAllDocURLs(); var keep = {}; written.forEach(function (id) { keep[id] = true; }); for (var n = 0; n < prevIds.length; n++) { if (!keep[prevIds[n]]) { try { await S.deleteBlob(prevIds[n]); } catch (e7) {} } }
    S.setBackupProgress(1, 1, 'Restauration terminée');
    return { subs: incoming.subscriptions.length, purchases: incoming.purchases.length, documents: staged.length, missing: missing };
  };
  S.storageEstimate = async function () { try { if (navigator.storage && navigator.storage.estimate) return await navigator.storage.estimate(); } catch (e) {} return null; };
  S.requestPersistentStorage = async function () { try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch (e) {} return false; };
  S.isPersistentStorage = async function () { try { if (navigator.storage && navigator.storage.persisted) return await navigator.storage.persisted(); } catch (e) { return false; } return false; };

  /* ---------- Rappel de sauvegarde ---------- */
  S.BACKUP_REMINDER_DAYS = 14;
  S.backupWho = function () { return (S.account && S.account.id) || 'local'; };
  S.backupReadMap = function () {
    try { var o = JSON.parse(localStorage.getItem('savely:backup:v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
  };
  S.backupInfo = function () {
    var rec = S.backupReadMap()[S.backupWho()] || {};
    return { lastAt: Number(rec.lastAt) || 0, count: Number(rec.count) || 0, documents: Number(rec.documents) || 0 };
  };
  S.backupMarkDone = function (docCount) {
    try {
      var map = S.backupReadMap();
      var who = S.backupWho();
      var prev = map[who] || {};
      map[who] = { lastAt: Date.now(), count: (Number(prev.count) || 0) + 1, documents: Number(docCount) || 0 };
      localStorage.setItem('savely:backup:v1', JSON.stringify(map));
    } catch (e) {}
  };
  S.backupReminder = function () {
    var st = S.state || {};
    var hasData = (st.subscriptions && st.subscriptions.length) || (st.purchases && st.purchases.length) || (st.documents && st.documents.length) || (st.warranties && st.warranties.length) || (st.returns && st.returns.length) || (st.promos && st.promos.length);
    if (!hasData) return { due: false };
    var info = S.backupInfo();
    var day = 86400000, now = Date.now();
    if (!info.lastAt) {
      var ageDays = Math.floor((now - (Number(st.createdAt) || now)) / day);
      if (ageDays < 3) return { due: false, never: true, days: null, lastAt: 0 };
      return { due: true, never: true, days: null, cycle: 'never-' + Math.floor(ageDays / S.BACKUP_REMINDER_DAYS), lastAt: 0 };
    }
    var days = Math.floor((now - info.lastAt) / day);
    if (days < S.BACKUP_REMINDER_DAYS) return { due: false, never: false, days: days, lastAt: info.lastAt };
    return { due: true, never: false, days: days, cycle: 'cycle-' + Math.floor(info.lastAt / (S.BACKUP_REMINDER_DAYS * day)), lastAt: info.lastAt };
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
    if (S.serverSession && S.serverSession.account && S.serverSession.account.role === 'admin') sideLinks += '<a class="side-link" href="aide-ia.html#adminSection" style="margin-top:10px;border:1px solid rgba(52,211,153,.38);color:#34D399">' + S.icon('shield', 19) + '<span>Admin</span></a>';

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
          '<div class="side-note">' + S.icon('lock', 13) + ' <a href="confidentialite.html">Données sur cet appareil · Confidentialité</a></div>' +
        '</div>' +
      '</aside>' +
      '<div class="main">' +
        '<header class="topbar">' +
          brandHTML('') +
          '<div class="topbar-actions">' +
            '<button type="button" class="icon-btn" data-action="open-search" aria-label="Rechercher">' + S.icon('search', 19) + '</button>' +
            '<a class="icon-btn" href="notifications.html" aria-label="Notifications">' + S.icon('bell', 19) + (unread ? '<span class="dot" data-badge="unread">' + unread + '</span>' : '') + '</a>' +
            '<a class="avatar top-avatar" href="parametres.html" aria-label="Paramètres" style="background:rgba(16,185,129,.16);color:#6EE7B7">' + ((S.account && S.account.googleSub && S.account.picture) ? '<img src="' + S.esc(S.account.picture) + '" alt="" referrerpolicy="no-referrer">' : initial) + '</a>' +
          '</div>' +
        '</header>' +
        '<div id="globalSyncBar" class="global-sync-bar" role="region" aria-label="État de la synchronisation" hidden>' +
          '<div class="global-sync-copy"><span class="global-sync-dot" aria-hidden="true"></span><div><strong id="globalSyncTitle">Synchronisation en attente…</strong><span id="globalSyncText" class="small muted"></span></div></div>' +
          '<button type="button" id="globalSyncBtn" class="btn btn-soft btn-sm">Synchroniser</button>' +
        '</div>' +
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
    if (typeof S.motionEnhance === 'function') { try { S.motionEnhance(view); } catch (e2) { console.error('SAVELY motion error', e2); } }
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
      { href: 'aide-ia.html#mailInvoicesPanel', icon: 'mail', cls: 'ico-emerald', title: 'Facture par mail', sub: 'Lire Gmail ou importer un e-mail' },
      { href: 'documents.html?new=1', icon: 'file-text', cls: 'ico-violet', title: 'Un document', sub: 'Ticket, facture ou photo' },
      { href: 'garanties.html?new=warranty', icon: 'shield', cls: 'ico-amber', title: 'Une garantie', sub: 'Suivre la fin de la garantie' },
      { href: 'garanties.html?new=return', icon: 'rotate-ccw', cls: 'ico-pink', title: 'Un retour', sub: 'Ne pas rater la date limite' },
      { href: 'promotions.html?new=1', icon: 'tag', cls: 'ico-emerald', title: 'Une offre', sub: 'Garder un code promo ou une remise' }
    ];
    if (S.serverSession && S.serverSession.account && S.serverSession.account.role === 'admin') {
      items.push({ href: 'aide-ia.html#adminSection', icon: 'shield', cls: 'ico-emerald', title: 'Administration', sub: 'Comptes serveur et statistiques' });
    }
    S.openSheet({
      title: 'Ajouter',
      subtitle: 'Que veux-tu enregistrer ?',
      body: '<div class="list">' + items.map(function (it) {
        return '<a class="row-card" href="' + it.href + '"><span class="stat-ico ' + it.cls + '">' + S.icon(it.icon, 19) + '</span><div class="row-main"><div class="row-title">' + S.esc(it.title) + '</div><div class="row-sub">' + S.esc(it.sub) + '</div></div><span class="row-chev">' + S.icon('chevron-right', 18) + '</span></a>';
      }).join('') + '</div>'
    });
  };
  S.actions['quick-add'] = S.openQuickAdd;
  S.actions['install-app'] = function () { S.installApp(); };
})(window.SAVELY = window.SAVELY || {});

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
      if (st.key === 'soon') alerts.push({ href: 'garanties.html?tab=warranties&open=' + encodeURIComponent(w.id), icon: 'shield', cls: 'ico-emerald', title: 'Garantie bientôt expirée : ' + w.product, text: 'Fin estimée ' + S.relativeDay(st.end) + ', le ' + S.fmtDate(st.end) + '.' });
    });
    S.state.returns.forEach(function (r) {
      var st = S.returnStatus(r);
      if (st.key === 'soon') alerts.push({ href: 'garanties.html?tab=returns&open=' + encodeURIComponent(r.id), icon: 'rotate-ccw', cls: 'ico-emerald', title: 'Retour à faire : ' + r.product, text: 'Date limite ' + S.relativeDay(st.end) + ', le ' + S.fmtDate(st.end) + '.' });
    });
    S.state.promos.forEach(function (p) {
      var st = S.promoStatus(p);
      if (st.key === 'soon') alerts.push({ href: 'promotions.html?open=' + encodeURIComponent(p.id), icon: 'badge-percent', cls: 'ico-emerald', title: 'Offre qui expire : ' + p.title, text: 'Se termine ' + S.relativeDay(p.expires) + ', le ' + S.fmtDate(p.expires) + '.' });
    });
    S.state.notifications.filter(function (n) { return !n.read && n.type === 'document'; }).slice(0, 2).forEach(function (n) {
      alerts.push({ href: 'notifications.html', icon: 'receipt', cls: 'ico-emerald', title: n.title, text: n.body });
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
    return '<div class="bars">' + rows.slice(0, 6).map(function (r) {
      return '<div class="bar-row"><div class="bar-top"><span>' + S.esc(r.label) + '</span><span>' + S.money(r.value) + ' / mois</span></div><div class="bar-track"><div class="bar-fill" style="width:' + Math.max(4, Math.round((r.value / max) * 100)) + '%"></div></div></div>';
    }).join('') + '</div>';
  }

  S.PAGES.dashboard = {
    html: function () {
      var st = S.state;
      var monthly = S.totalMonthly();
      var yearly = S.totalYearly();
      var active = S.activeSubs();
      var upcoming = S.nextPayments(4);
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
      var isEmpty = !st.subscriptions.length && !st.purchases.length && !st.documents.length && !st.warranties.length && !st.returns.length && !st.promos.length;
      var isAdmin = !!(S.serverSession && S.serverSession.account && S.serverSession.account.role === 'admin');
      var reminderDays = Number(st.settings.reminderDays || 7);
      function quietBar() {
        return '<nav class="home-quiet-bar" aria-label="Outils complémentaires">' +
          '<button type="button" class="home-quiet-link" data-action="open-guide">' + S.icon('circle-help', 16) + ' Guide</button>' +
          '<a class="home-quiet-link" href="aide-ia.html">' + S.icon('sparkles', 16) + ' Aide IA</a>' +
          '<span class="home-quiet-slot" data-sync-slot></span>' +
          (!S.isStandalone() && !st.settings.installDismissed ? '<button type="button" class="home-quiet-link" data-action="install-app">' + S.icon('smartphone', 16) + ' Installer l’app</button>' : '') +
          (isAdmin ? '<a class="home-quiet-link" href="aide-ia.html#adminSection">' + S.icon('shield', 16) + ' Administration</a>' : '') +
        '</nav>';
      }
      var footer = '<p class="footer-note">Par défaut, tes données restent sur cet appareil. La synchronisation est optionnelle et demandée avec ton accord.</p>';
      var html = '<div class="page-head home-head"><div><div class="eyebrow">Vue d’ensemble</div><h1 class="page-title">' + greeting() + '</h1><p class="page-sub">' + S.esc(dateLong) + ' · tes prochaines échéances et ton budget en un coup d’œil.</p></div><div class="page-actions"><button type="button" class="btn btn-primary home-add" data-action="quick-add">' + S.icon('plus', 18) + ' Ajouter</button></div></div>';

      if (isEmpty) {
        html += '<section class="home-start" aria-labelledby="homeStartTitle">' +
          '<span class="home-start-icon" aria-hidden="true">' + S.icon('wallet', 27) + '</span>' +
          '<h2 id="homeStartTitle">Ton suivi commence ici</h2>' +
          '<p>Ajoute un abonnement avec son montant et sa date de renouvellement : tu verras ici ta prochaine échéance, ton coût mensuel et les alertes utiles. Tes informations restent sur cet appareil.</p>' +
          '<div class="home-start-actions"><a class="btn btn-primary" href="abonnements.html?new=1">' + S.icon('plus', 17) + ' Ajouter un abonnement</a><a class="btn btn-ghost" href="achats.html?new=1">' + S.icon('shopping-bag', 17) + ' Ajouter un achat</a></div>' +
          '<ul class="home-start-points">' +
            '<li>' + S.icon('calendar', 18) + '<div><strong>Échéances à venir</strong><span>Les prochains prélèvements, classés par date, avec leur montant.</span></div></li>' +
            '<li>' + S.icon('credit-card', 18) + '<div><strong>Coût mensuel réel</strong><span>Le total de tes abonnements actifs, mois par mois et sur un an.</span></div></li>' +
            '<li>' + S.icon('bell', 18) + '<div><strong>Alertes avant la date limite</strong><span>Garanties, retours et offres qui approchent apparaissent ici.</span></div></li>' +
          '</ul>' +
        '</section>' + quietBar() + footer;
        return html;
      }

      var nextMain;
      if (next) {
        var parts = S.fmtDateParts(next.nextDate);
        var nd = S.diffDays(S.todayISO(), next.nextDate);
        var dateCls = nd < 0 ? ' late' : (nd <= reminderDays ? ' soon' : '');
        var nextWhen = nd < 0 ? 'en retard' : S.relativeDay(next.nextDate);
        nextMain = '<div class="home-next-main">' +
          '<div class="upcoming-date home-date-badge' + dateCls + '"><strong>' + parts.day + '</strong><span>' + S.esc(parts.month) + '</span></div>' +
          '<div class="home-next-copy"><div class="home-next-name">' + S.esc(next.name) + '</div><div class="home-next-meta">' + S.esc(S.FREQUENCIES[next.frequency].label) + ' <span class="sep"></span> ' + S.esc(next.category) + ' <span class="sep"></span> ' + nextWhen + '</div></div>' +
          '<div class="home-next-price"><strong>' + S.money(next.amount) + '</strong><span>' + S.fmtDate(next.nextDate, 'short') + '</span></div>' +
        '</div>';
      } else {
        nextMain = '<div class="empty compact"><div class="empty-ico">' + S.icon('calendar', 23) + '</div><h3>Aucune échéance planifiée</h3><p>Ajoute une date de prélèvement à un abonnement actif pour voir ici ta prochaine échéance.</p><a class="btn btn-primary btn-sm" href="abonnements.html?new=1">' + S.icon('plus', 15) + ' Ajouter un abonnement</a></div>';
      }
      var rest = upcoming.slice(1);
      if (rest.length) nextMain += '<div class="home-next-list" aria-label="Autres échéances">' + rest.map(upcomingItem).join('') + '</div>';

      html += '<section class="home-focus" aria-label="Prochaines échéances et coût mensuel">' +
        '<section class="home-next" aria-label="Prochaines échéances">' +
          '<div class="home-card-head"><div class="home-kicker">' + S.icon('calendar', 15) + ' Prochaines échéances</div>' + (upcoming.length ? '<a class="section-link" href="abonnements.html">Tout voir ' + S.icon('chevron-right', 14) + '</a>' : '') + '</div>' +
          nextMain +
        '</section>' +
        '<aside class="home-cost" aria-label="Coût mensuel des abonnements actifs">' +
          '<div class="home-cost-top"><div class="home-kicker">' + S.icon('credit-card', 15) + ' Coût mensuel</div>' +
          '<div class="home-cost-value" data-countup="' + monthly + '" aria-label="' + S.esc(S.money(monthly)) + '">' + S.money(monthly) + '</div>' +
          '<p class="home-cost-sub">' + (active.length ? S.plural(active.length, '1 abonnement actif', active.length + ' abonnements actifs') + ' · ' + S.money(yearly) + ' sur un an' : 'Aucun abonnement actif. Ajoute-en un pour calculer ton coût mensuel.') + '</p></div>' +
          '<dl class="home-cost-facts">' +
            '<div class="home-cost-fact"><dt>' + S.icon('calendar', 14) + ' Prochain paiement</dt><dd>' + (next ? S.money(next.amount) + ' · ' + S.fmtDate(next.nextDate, 'short') : '—') + '</dd></div>' +
            '<div class="home-cost-fact"><dt>' + S.icon('repeat', 14) + ' Abonnements actifs</dt><dd>' + active.length + '</dd></div>' +
          '</dl>' +
          (!active.length ? '<a class="btn btn-ghost btn-sm btn-block" href="abonnements.html?new=1">' + S.icon('plus', 15) + ' Ajouter un abonnement</a>' : '') +
        '</aside>' +
      '</section>';

      if (alerts.length) {
        html += '<section class="panel home-alerts" aria-label="À ne pas manquer"><div class="panel-head"><div class="panel-title">' + S.icon('bell', 18) + ' À ne pas manquer</div><a class="section-link" href="notifications.html">Alertes ' + S.icon('chevron-right', 14) + '</a></div>' +
          alerts.slice(0, 4).map(function (a) {
            return '<a class="alert-item" href="' + a.href + '"><span class="alert-ico ' + a.cls + '">' + S.icon(a.icon, 17) + '</span><div class="row-main"><strong>' + S.esc(a.title) + '</strong><p>' + S.esc(a.text) + '</p></div></a>';
          }).join('') + '</section>';
      } else {
        html += '<section class="home-calm" aria-label="À ne pas manquer"><div class="home-calm-main"><span class="home-calm-ico">' + S.icon('check-circle', 20) + '</span><div><strong>Rien d’urgent aujourd’hui</strong><p>Les garanties, retours et offres qui approchent de leur date limite apparaîtront ici.</p></div></div><a class="btn btn-ghost btn-sm" href="garanties.html">Voir mes garanties</a></section>';
      }

      function statItem(href, iconName, value, singular, plural, detail) {
        return '<a class="stat home-stat" href="' + href + '"><span class="stat-ico">' + S.icon(iconName, 18) + '</span><div><strong>' + value + '</strong><span>' + S.esc(S.plural(value, singular, plural)) + '</span><small>' + S.esc(detail) + '</small></div></a>';
      }
      html += '<div class="section-head home-section-head"><div class="section-title">En un coup d’œil</div></div>' +
        '<div class="stat-grid home-stats">' +
          statItem('achats.html', 'shopping-bag', st.purchases.length, 'achat enregistré', 'achats enregistrés', S.money(S.totalPurchases()) + ' au total') +
          statItem('documents.html', 'file-text', st.documents.length, 'document', 'documents', st.documents.length ? S.fmtBytes(docsBytes) + ' stockés' : 'Tickets et factures') +
          statItem('garanties.html?tab=warranties', 'shield', soonWarranties, 'garantie à surveiller', 'garanties à surveiller', soonWarranties ? 'Expire sous ' + st.settings.warrantyDays + ' jours' : 'Aucune alerte') +
          statItem('garanties.html?tab=returns', 'rotate-ccw', soonReturns, 'retour proche', 'retours proches', soonReturns ? 'Date limite proche' : 'Aucune urgence') +
        '</div>';

      var suggestionsHTML = suggestions.length ? suggestions.map(function (s) {
        return '<a class="suggestion" href="' + s.href + '"><span class="stat-ico ico-emerald">' + S.icon(s.icon, 17) + '</span><div class="row-main"><strong>' + S.esc(s.title) + '</strong><p>' + S.esc(s.text) + '</p></div><span class="row-chev">' + S.icon('chevron-right', 16) + '</span></a>';
      }).join('') : '<div class="empty compact"><div class="empty-ico">' + S.icon('badge-percent', 23) + '</div><h3>Pas encore de piste évidente</h3><p>Ajoute des paiements ou une date de dernière utilisation : SAVELY calculera ici les abonnements coûteux, les hausses de prix et les échéances à revoir.</p><a class="btn btn-ghost btn-sm" href="abonnements.html">Voir mes abonnements</a></div>';
      var categoriesHTML = bars || '<div class="empty compact"><div class="empty-ico">' + S.icon('trend', 23) + '</div><h3>Aucune dépense à répartir</h3><p>Dès que tu ajoutes un abonnement actif, tu verras combien chaque catégorie te coûte par mois.</p><a class="btn btn-ghost btn-sm" href="abonnements.html?new=1">' + S.icon('plus', 15) + ' Ajouter un abonnement</a></div>';
      html += '<div class="dash-grid home-insights">' +
        '<section class="panel"><div class="panel-head"><div class="panel-title">' + S.icon('piggy-bank', 18) + ' Suggestions d’économies</div></div>' + suggestionsHTML + '</section>' +
        '<section class="panel"><div class="panel-head"><div class="panel-title">' + S.icon('trend', 18) + ' Abonnements par catégorie</div></div>' + categoriesHTML + '</section>' +
      '</div>';

      if (recentPurchases.length) {
        html += '<div class="section-head home-section-head"><div class="section-title">' + S.icon('shopping-bag', 17) + ' Derniers achats</div><a class="section-link" href="achats.html">Tout voir ' + S.icon('chevron-right', 14) + '</a></div><div class="list home-list">' + recentPurchases.map(function (p) {
          return '<a class="row-card" href="achats.html?open=' + encodeURIComponent(p.id) + '">' + S.avatar(p.name, S.purMeta(p.category)) + '<div class="row-main"><div class="row-title">' + S.esc(p.name) + '</div><div class="row-sub">' + S.esc(p.category || 'Autre') + (p.store ? ' <span class="sep"></span> ' + S.esc(p.store) : '') + ' <span class="sep"></span> ' + S.fmtDate(p.date) + '</div></div><div class="row-right"><span class="row-amount">' + S.money(p.amount) + '</span></div></a>';
        }).join('') + '</div>';
      }

      var hasExpenses = st.purchases.length > 0 || st.subscriptions.some(function (sub) { return Array.isArray(sub.payments) && sub.payments.length > 0; });
      if (hasExpenses) html += S.spendingChartHTML();
      html += S.pageExtras('dashboard');
      html += quietBar() + footer;
      return html;
    },
    mount: function (view) {}
  };

  S.actions['dismiss-install'] = function () {
    S.state.settings.installDismissed = true;
    S.save();
    S.refresh();
  };
})(window.SAVELY = window.SAVELY || {});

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

      var html = '<div class="page-head"><div><div class="eyebrow">Chaque mois</div><h1 class="page-title">Abonnements</h1><p class="page-sub">' + (active.length ? S.plural(active.length, '1 abonnement actif', active.length + ' abonnements actifs') + ' · ' + S.money(S.totalMonthly()) + ' par mois, ' + S.money(S.totalYearly()) + ' par an.' : 'Ajoute tes abonnements pour voir leur coût réel et ne plus rater un prélèvement.') + '</p></div><div class="page-actions"><button type="button" class="btn btn-ghost" data-action="import-email">' + S.icon('mail', 16) + ' Importer d’un e-mail</button><button type="button" class="btn btn-primary" data-action="new-sub">' + S.icon('plus', 17) + ' Nouvel abonnement</button></div></div>';

      html += S.pageExtras('subscriptions');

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
  /* ---------- Import local depuis un e-mail ou une liste ---------- */
  var SERVICE_CATALOG = [
    { name: 'Netflix', category: 'Streaming', re: /\bnetflix\b/i },
    { name: 'Disney+', category: 'Streaming', re: /\bdisney\s*\+?|disneyplus\b/i },
    { name: 'Prime Video', category: 'Streaming', re: /\bprime\s*video\b/i },
    { name: 'Amazon Prime', category: 'Streaming', re: /\bamazon\s*prime\b/i },
    { name: 'Canal+', category: 'Streaming', re: /\bcanal\s*\+?|canalplus\b/i },
    { name: 'Apple TV+', category: 'Streaming', re: /\bapple\s*tv\s*\+?/i },
    { name: 'Paramount+', category: 'Streaming', re: /\bparamount\s*\+?/i },
    { name: 'Max', category: 'Streaming', re: /\bhbo\s*max\b/i },
    { name: 'Spotify', category: 'Musique', re: /\bspotify\b/i },
    { name: 'Deezer', category: 'Musique', re: /\bdeezer\b/i },
    { name: 'Apple Music', category: 'Musique', re: /\bapple\s*music\b/i },
    { name: 'YouTube Premium', category: 'Streaming', re: /\byoutube\s*(premium|music\s*premium)\b/i },
    { name: 'Google One', category: 'Cloud', re: /\bgoogle\s*one\b/i },
    { name: 'iCloud+', category: 'Cloud', re: /\bicloud(?:\s*\+)?\b/i },
    { name: 'Dropbox', category: 'Cloud', re: /\bdropbox\b/i },
    { name: 'OneDrive', category: 'Cloud', re: /\bonedrive\b/i },
    { name: 'Microsoft 365', category: 'Logiciels', re: /\b(microsoft\s*365|office\s*365)\b/i },
    { name: 'Adobe', category: 'Logiciels', re: /\badobe\b/i },
    { name: 'NordVPN', category: 'Logiciels', re: /\bnordvpn\b/i },
    { name: 'LinkedIn Premium', category: 'Logiciels', re: /\blinkedin\s*premium\b/i },
    { name: 'Strava', category: 'Sport', re: /\bstrava\b/i },
    { name: 'Basic-Fit', category: 'Sport', re: /\bbasic[\s-]*fit\b/i },
    { name: 'Tinder', category: 'Autre', re: /\btinder\b/i },
    { name: 'Le Monde', category: 'Presse', re: /\ble\s*monde\b/i },
    { name: 'Le Figaro', category: 'Presse', re: /\ble\s*figaro\b/i },
    { name: 'Mediapart', category: 'Presse', re: /\bmediapart\b/i },
    { name: 'Le Parisien', category: 'Presse', re: /\ble\s*parisien\b/i },
    { name: 'Les Échos', category: 'Presse', re: /\bles\s*echos\b|\bles\s*échos\b/i },
    { name: 'L’Équipe', category: 'Presse', re: /\bl.?equipe\b|\bl.?équipe\b/i },
    { name: 'Apple One', category: 'Streaming', re: /\bapple\s*one\b/i },
    { name: 'Amazon Music', category: 'Musique', re: /\bamazon\s*music\b/i },
    { name: 'Audible', category: 'Musique', re: /\baudible\b/i },
    { name: 'Kindle Unlimited', category: 'Autre', re: /\bkindle\s*unlimited\b/i },
    { name: 'Crunchyroll', category: 'Streaming', re: /\bcrunchyroll\b/i },
    { name: 'Twitch', category: 'Streaming', re: /\btwitch\b/i },
    { name: 'Molotov', category: 'Streaming', re: /\bmolotov\b/i },
    { name: 'MyCanal', category: 'Streaming', re: /\bmycanal\b/i },
    { name: 'RTL+', category: 'Streaming', re: /\brtl\s*\+|\brtlplus\b/i },
    { name: 'Canva', category: 'Logiciels', re: /\bcanva\b/i },
    { name: 'Notion', category: 'Logiciels', re: /\bnotion\b/i },
    { name: 'ChatGPT', category: 'Logiciels', re: /\b(chatgpt|openai)\b/i },
    { name: 'Claude Pro', category: 'Logiciels', re: /\b(claude\s+(pro|max)|anthropic)\b/i },
    { name: 'GitHub', category: 'Logiciels', re: /\bgithub\b/i },
    { name: 'Babbel', category: 'Logiciels', re: /\bbabbel\b/i },
    { name: 'Duolingo', category: 'Logiciels', re: /\bduolingo\b/i },
    { name: 'PlayStation Plus', category: 'Autre', re: /\b(playstation\s*(plus|premium|essential|extra|deluxe)|ps\s*plus)\b/i },
    { name: 'Xbox Game Pass', category: 'Autre', re: /\bxbox\s*game\s*pass\b/i },
    { name: 'Nintendo Switch Online', category: 'Autre', re: /\bnintendo\s*switch\s*online\b/i },
    { name: 'Google Play Pass', category: 'Autre', re: /\bgoogle\s*play\s*pass\b/i },
    { name: 'Uber One', category: 'Autre', re: /\buber\s*one\b/i },
    { name: 'Deliveroo Plus', category: 'Autre', re: /\bdeliveroo\s*(plus|premium)\b/i },
    { name: 'Fitness Park', category: 'Sport', re: /\bfitness\s*park\b/i },
    { name: 'Keep Cool', category: 'Sport', re: /\bkeep\s*cool\b/i },
    { name: 'Sosh', category: 'Autre', re: /\bsosh\b/i },
    { name: 'RED by SFR', category: 'Autre', re: /\bred\s*by\s*sfr\b/i }
  ];
  S.SERVICE_CATALOG = SERVICE_CATALOG;
  function utf8FromBinary(bin) {
    try { var bytes = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i) & 255; return new TextDecoder('utf-8').decode(bytes); } catch (e) { return bin; }
  }
  function decodeB64Text(value) {
    try { var b = String(value || '').replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '='; return utf8FromBinary(atob(b)); } catch (e) { return ''; }
  }
  function decodeQpText(value) {
    var raw;
    try { raw = new TextEncoder().encode(String(value || '')); } catch (e) { raw = null; }
    if (!raw) return String(value || '');
    var bytes = [];
    for (var i = 0; i < raw.length; i++) {
      if (raw[i] === 61) {
        if (raw[i + 1] === 10) { i++; continue; }
        if (raw[i + 1] === 13 && raw[i + 2] === 10) { i += 2; continue; }
        var h = String.fromCharCode(raw[i + 1] || 0) + String.fromCharCode(raw[i + 2] || 0);
        if (/^[0-9A-Fa-f]{2}$/.test(h)) { bytes.push(parseInt(h, 16)); i += 2; continue; }
      }
      bytes.push(raw[i]);
    }
    try { return new TextDecoder('utf-8').decode(new Uint8Array(bytes)); } catch (e2) { return String(value || ''); }
  }
  function decodeHeaderWords(value) {
    return String(value || '').replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=/g, function (_, cs, enc, val) {
      if (/^b$/i.test(enc)) return decodeB64Text(val);
      if (/^q$/i.test(enc)) return decodeQpText(val.replace(/_/g, ' '));
      return val;
    });
  }
  function decodeHtmlEntities(value) {
    var map = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', euro: '€', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', copy: '©', reg: '®', deg: '°', agrave: 'à', aacute: 'á', acirc: 'â', auml: 'ä', ccedil: 'ç', egrave: 'è', eacute: 'é', ecirc: 'ê', euml: 'ë', icirc: 'î', iuml: 'ï', ograve: 'ò', oacute: 'ó', ocirc: 'ô', ouml: 'ö', ugrave: 'ù', uacute: 'ú', ucirc: 'û', uuml: 'ü', yuml: 'ÿ', oelig: 'œ', aelig: 'æ' };
    return String(value || '').replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, function (m, code) {
      if (code.charAt(0) === '#') { try { var n = code.charAt(1).toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10); return isFinite(n) ? String.fromCharCode(n) : m; } catch (e) { return m; } }
      var v = map[code.toLowerCase()]; return v != null ? v : m;
    });
  }
  function htmlToPlain(value) {
    var s = String(value || '');
    s = s.replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, ' ');
    s = s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|tr|li|h[1-6]|table|section|article|blockquote)>/gi, '\n').replace(/<\/td>|<\/th>/gi, '  ');
    s = s.replace(/<[^>]+>/g, ' ');
    s = decodeHtmlEntities(s).replace(/\u00a0/g, ' ');
    s = s.replace(/[ \t]+/g, ' ').replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n');
    return s.trim();
  }
  function parseMimeEntity(raw, depth) {
    var norm = String(raw || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    var sep = norm.indexOf('\n\n');
    var head = sep > 0 ? norm.slice(0, sep) : '';
    var lines = head ? head.split('\n') : [];
    var looksLikeHeaders = head && lines.every(function (l) { return /^[A-Za-z0-9-]+:/.test(l) || /^[ \t]/.test(l); });
    if (!looksLikeHeaders || depth > 5) {
      var plain = /<(html|body|div|p|table|br)\b/i.test(norm) && !/^De\s*:/im.test(norm) ? htmlToPlain(norm) : norm;
      return { headers: {}, text: plain.trim(), ctype: /<(html|body|div|p|table)\b/i.test(norm) ? 'text/html' : 'text/plain' };
    }
    var headers = {};
    head.replace(/\n[ \t]+/g, ' ').split('\n').forEach(function (line) { var k = line.indexOf(':'); if (k > 0) headers[line.slice(0, k).trim().toLowerCase()] = line.slice(k + 1).trim(); });
    var body = norm.slice(sep + 2);
    var ct = headers['content-type'] || 'text/plain';
    var boundaryMatch = /boundary=(?:"([^"]+)"|([^;\s]+))/i.exec(ct);
    if (boundaryMatch) {
      var boundary = boundaryMatch[1] || boundaryMatch[2];
      var parts = body.split('--' + boundary);
      var items = [];
      parts.slice(1).forEach(function (part) {
        if (part.indexOf('--') === 0) return;
        var clean = part.replace(/^\n/, '');
        if (/content-disposition:\s*attachment/i.test(clean)) return;
        var parsed = parseMimeEntity(clean, (depth || 0) + 1);
        if (parsed && parsed.text && parsed.text.trim()) items.push(parsed);
      });
      var plainItems = items.filter(function (x) { return /text\/plain/i.test(x.ctype || ''); });
      var htmlItems = items.filter(function (x) { return /text\/html/i.test(x.ctype || ''); });
      var chosen = plainItems.length ? plainItems : (htmlItems.length ? htmlItems : items);
      return { headers: headers, text: chosen.map(function (x) { return x.text; }).join('\n').trim(), ctype: chosen.length ? chosen[0].ctype : 'text/plain' };
    }
    var cte = String(headers['content-transfer-encoding'] || '').toLowerCase();
    var text = body;
    if (cte.indexOf('base64') >= 0) text = decodeB64Text(body.replace(/\n/g, ''));
    else if (cte.indexOf('quoted-printable') >= 0) text = decodeQpText(body);
    var ctype = /text\/html/i.test(ct) || (/<html|<body|<div|<table|<p\b/i.test(text) && !/^De\s*:/im.test(text)) ? 'text/html' : 'text/plain';
    if (ctype === 'text/html') text = htmlToPlain(text);
    return { headers: headers, text: String(text || '').trim(), ctype: ctype };
  }
  S.emailToText = function (raw) {
    var input = String(raw == null ? '' : raw).replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if (!input) return '';
    var parsed = parseMimeEntity(input, 0);
    var h = parsed.headers || {};
    var from = decodeHeaderWords(h.from || h.de || h['reply-to'] || '');
    var subject = decodeHeaderWords(h.subject || h.objet || '');
    var rawDate = h.date || '';
    var dateLabel = rawDate;
    if (rawDate) { var dt = new Date(rawDate); if (!isNaN(dt.getTime())) dateLabel = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
    var body = parsed.text || '';
    var headLines = [];
    if (from) headLines.push('De: ' + from);
    if (subject) headLines.push('Objet: ' + subject);
    if (dateLabel) headLines.push('Date: ' + dateLabel);
    return (headLines.length ? headLines.join('\n') + '\n\n' : '') + body;
  };
  function normNumbers(text) { return String(text || '').replace(/[\u00a0\u202f\u2009]/g, ' '); }
  function amountsIn(text) {
    var clean = normNumbers(text), out = [], m;
    var re = /(?:€|EUR|\$|USD|£|GBP)\s*([0-9]{1,4}(?:[ .][0-9]{3})*(?:[.,][0-9]{1,2})?)|([0-9]{1,4}(?:[ .][0-9]{3})*(?:[.,][0-9]{1,2})?)\s*(?:€|EUR|\$|USD|£|GBP|par\s+mois|\/mois|par\s+an|\/an|par\s+semaine|\/semaine|par\s+trimestre|\/trimestre)/gi;
    function push(v) { v = parseFloat(String(v).replace(/ /g, '').replace(',', '.')); if (isFinite(v) && v >= 0.5 && v < 5000 && out.indexOf(v) < 0) out.push(v); }
    while ((m = re.exec(clean))) push(m[1] || m[2]);
    return out;
  }
  function frequencyIn(text) {
    var t = String(text || '');
    if (/\b(par\s+semaine|chaque\s+semaine|toutes\s+les\s+semaines?|hebdomadaire|weekly|\/semaine)\b/i.test(t)) return 'weekly';
    if (/\b(par\s+trimestre|chaque\s+trimestre|tous\s+les\s+3\s+mois|trimestriel(?:le)?|quarterly|\/trimestre)\b/i.test(t)) return 'quarterly';
    if (/\b(tous\s+les\s+6\s+mois|par\s+semestre|chaque\s+semestre|semestriel(?:le)?|semiannual|\/semestre)\b/i.test(t)) return 'semiannual';
    if (/\b(par\s+an|par\s+ann[eé]e|chaque\s+ann[eé]e|tous\s+les\s+ans?|tous\s+les\s+12\s+mois|annuel(?:le)?|yearly|annual|\/an)\b/i.test(t)) return 'yearly';
    if (/\b(par\s+mois|chaque\s+mois|tous\s+les\s+mois|mensuel(?:le)?|monthly|\/mois)\b/i.test(t)) return 'monthly';
    return '';
  }
  var MONTHS = { janvier: 1, janv: 1, january: 1, jan: 1, fevrier: 2, 'février': 2, fevr: 2, 'févr': 2, february: 2, feb: 2, mars: 3, march: 3, mar: 3, avril: 4, apr: 4, april: 4, mai: 5, may: 5, juin: 6, jun: 6, june: 6, juillet: 7, juil: 7, jul: 7, july: 7, aout: 8, 'août': 8, august: 8, aug: 8, septembre: 9, sept: 9, sep: 9, september: 9, octobre: 10, oct: 10, october: 10, novembre: 11, nov: 11, november: 11, decembre: 12, 'décembre': 12, dec: 12, december: 12 };
  function validIso(y, m, d) {
    y = Number(y); m = Number(m); d = Number(d);
    if (!(y >= 2000 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return '';
    var dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return '';
    return y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }
  function possibleDates(text) {
    var out = [], s = String(text || ''), m;
    var re = /\b(\d{4})-(\d{2})-(\d{2})\b|\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})\b|\b(\d{1,2})(?:er)?\s+([A-Za-zÀ-ÿ]{3,12})\.?\s+(\d{4})\b|\b([A-Za-z]{3,12})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/g;
    while ((m = re.exec(s))) {
      var iso = '';
      if (m[1]) iso = validIso(m[1], m[2], m[3]);
      else if (m[4]) iso = validIso(m[6], m[5], m[4]);
      else if (m[7]) { var mon = MONTHS[S.norm(m[8])] || MONTHS[String(m[8]).toLowerCase()]; if (mon) iso = validIso(m[9], mon, m[7]); }
      else if (m[10]) { var mon2 = MONTHS[S.norm(m[10])] || MONTHS[String(m[10]).toLowerCase()]; if (mon2) iso = validIso(m[11], mon2, m[12]); }
      if (iso) out.push({ iso: iso, index: m.index, end: m.index + m[0].length });
    }
    return out;
  }
  S.emailPossibleDates = possibleDates;
  function addPeriod(iso, frequency) {
    var d = S.parseISO(iso); if (!d) return '';
    var days = { weekly: 7 }[frequency];
    if (days) d.setDate(d.getDate() + days);
    else {
      var months = { monthly: 1, quarterly: 3, semiannual: 6, yearly: 12 }[frequency] || 1;
      var day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + months);
      var last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last));
    }
    return S.toISO(d);
  }
  function nextFutureDate(baseIso, frequency, explicit) {
    var iso = explicit === true ? baseIso : (explicit || baseIso); if (!S.parseISO(iso)) return '';
    var freq = frequency || 'monthly';
    if (explicit) {
      var d = S.diffDays(S.todayISO(), iso);
      if (d !== null && d >= 0) return iso;
    }
    var guard = 0;
    if (!explicit) { do { iso = addPeriod(iso, freq); guard++; } while (guard < 36 && iso <= S.todayISO()); }
    else { while (guard < 36 && iso < S.todayISO()) { iso = addPeriod(iso, freq); guard++; } }
    return iso;
  }
  function dateNearRenewal(text, frequency, fallbackIso) {
    var s = String(text || '');
    var kw = /prochain|prochaine|renouvel|r[eé]abonn|next\s+(payment|renewal)|renews|se\s+termine|fin\s+d.essai|trial\s+ends|sera\s+pr[eé]lev|pr[eé]l[eè]vement|date\s+de\s+renouvellement|expire|expiration|valable\s+jusqu/i;
    var dates = possibleDates(s);
    for (var i = 0; i < dates.length; i++) {
      var dd = dates[i]; var before = s.slice(Math.max(0, dd.index - 56), dd.index).replace(/\s+/g, ' '); var after = s.slice(dd.end, Math.min(s.length, dd.end + 18));
      if (/(?:Date|Envoy[eé]|Sent|Le)\s*:\s*$/i.test(before)) continue;
      if (kw.test(before.slice(-42)) || kw.test(before) || kw.test(after)) {
        var out = nextFutureDate(dd.iso, frequency, true);
        if (out) return out;
      }
    }
    if (fallbackIso && S.parseISO(fallbackIso)) return nextFutureDate(fallbackIso, frequency, false);
    var earlier = dates.filter(function (x) { return x.iso <= S.todayISO(); })[0] || dates[0];
    if (earlier) return nextFutureDate(earlier.iso, frequency, false);
    return '';
  }
  function emailDateFrom(text) {
    var m = String(text || '').match(/^(?:Date|Envoyé|Sent|Le)\s*:\s*(.+)$/im);
    if (!m) return '';
    var raw = m[1].trim(); var iso = raw.match(/\b(\d{4}-\d{2}-\d{2})\b/);
    if (iso && S.parseISO(iso[1])) return iso[1];
    var d = new Date(raw); if (!isNaN(d.getTime())) return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    var ds = possibleDates(raw); return ds.length ? ds[0].iso : '';
  }
  function detectSubscriptions(text) {
    var candidates = [], seen = {};
    function addCandidate(svc, amount, freq, line, nextDate) {
      var key = S.norm(svc.name || svc.title || '');
      if (!key || seen[key]) return;
      seen[key] = true;
      var fq = freq || 'monthly';
      var estimated = false;
      if (!nextDate) { nextDate = nextFutureDate(S.todayISO(), fq, false); estimated = !!nextDate; }
      candidates.push({ name: svc.name || svc.title, category: svc.category || 'Autre', amount: amount, frequency: fq, nextDate: nextDate || '', estimated: estimated, excerpt: String(line || '').replace(/\s+/g, ' ').trim().slice(0, 150) });
    }
    var raw = String(text || '');
    var lines = raw.split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var fallbackDate = emailDateFrom(raw);
    lines.forEach(function (line) {
      var svc = null;
      for (var i = 0; i < SERVICE_CATALOG.length; i++) { if (SERVICE_CATALOG[i].re.test(line) && !seen[S.norm(SERVICE_CATALOG[i].name)]) { svc = SERVICE_CATALOG[i]; break; } }
      if (!svc) return;
      var amts = amountsIn(line);
      var ctx = line;
      var idx = lines.indexOf(line);
      if (!amts.length && idx >= 0) {
        var near = lines.slice(idx + 1, idx + 5).join('\n');
        amts = amountsIn(near); if (amts.length) ctx = line + '\n' + near;
        if (!amts.length) { var nearBefore = lines.slice(Math.max(0, idx - 2), idx).join('\n'); amts = amountsIn(nearBefore); if (amts.length) ctx = nearBefore + '\n' + line; }
      }
      if (!amts.length) return;
      var freq = frequencyIn(ctx) || frequencyIn(raw) || 'monthly';
      var localCtx = idx >= 0 ? lines.slice(idx, idx + 8).join('\n') : line;
      var next = dateNearRenewal(localCtx, freq, fallbackDate);
      addCandidate(svc, amts[0], freq, line, next);
    });
    // Services présents dans l'e-mail mais dont le montant est sur une autre ligne ou un autre bloc
    SERVICE_CATALOG.forEach(function (svc) {
      if (seen[S.norm(svc.name)]) return;
      var m = svc.re.exec(raw); if (!m) return;
      var start = m.index;
      var region = raw.slice(Math.max(0, start - 250), Math.min(raw.length, start + 1200));
      var amts = amountsIn(region); if (!amts.length) return;
      var freq = frequencyIn(region) || frequencyIn(raw) || 'monthly';
      var next = dateNearRenewal(region, freq, fallbackDate);
      addCandidate(svc, amts[0], freq, raw.slice(Math.max(0, start - 70), start + 130), next);
    });
    // Lignes personnalisées : « Nom du service 12,99 € par mois »
    lines.forEach(function (line) {
      var amts = amountsIn(line); if (!amts.length) return;
      var freq = frequencyIn(line); if (!freq && !/abonnement|subscription|renouvel/i.test(line)) return;
      var known = false;
      for (var i = 0; i < SERVICE_CATALOG.length; i++) { if (SERVICE_CATALOG[i].re.test(line)) { known = true; break; } }
      if (known) return;
      var before = line.split(/[0-9]|€|EUR|\$|£/)[0].replace(/^(mon|notre|votre)\s+/i, '').replace(/[|•:–—-]+$/g, '').replace(/\s+/g, ' ').trim();
      if (before.length < 2 || before.length > 60) return;
      if (!/[A-Za-zÀ-ÿ]{2,}/.test(before)) return;
      if (/^(montant|total|prix|tarif|paiement|facture|re[çc]u|abonnement|co[uû]t|somme|tva|sous[- ]total|reste|solde|[eé]ch[eé]ance|date|objet|de|from|bonjour|merci)\b/i.test(before)) return;
      var idxC = lines.indexOf(line); var localC = idxC >= 0 ? lines.slice(idxC, idxC + 8).join('\n') : line;
      var next = dateNearRenewal(localC, freq || 'monthly', fallbackDate);
      addCandidate({ name: before.slice(0, 60), category: 'Autre' }, amts[0], freq || 'monthly', line, next);
    });
    return candidates.slice(0, 20);
  }
  S.detectSubscriptionsFromEmail = function (raw) { return detectSubscriptions(S.emailToText(raw)); };
  S.detectSubscriptions = detectSubscriptions;

  function openEmailImport() {
    var body = '<div class="note-box">Colle le texte d’un e-mail de confirmation, d’une facture ou dépose un fichier <strong>.eml</strong>, <strong>.txt</strong> ou <strong>.html</strong>. L’analyse se lance automatiquement et reste entièrement dans ton navigateur.</div>' +
      '<div class="field" style="margin-top:12px"><label for="impText">Texte de l’e-mail (ou dépose un fichier)</label><textarea class="textarea" id="impText" rows="8" placeholder="Colle ici l’e-mail reçu (objet, expéditeur, montants…). L’analyse démarre toute seule."></textarea></div>' +
      '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label class="btn btn-ghost btn-sm" style="cursor:pointer">' + S.icon('upload', 15) + ' Choisir un fichier<input id="impFile" type="file" accept=".txt,.eml,.html,.htm,text/plain,message/rfc822,text/html" hidden></label><span class="tiny muted">Le fichier est analysé dès qu’il est choisi · 2 Mo max</span></div>' +
      '<div class="form-note" style="margin-top:12px">' + S.icon('shield', 16) + '<span>SAVELY ne se connecte pas à ton compte Apple ou Google et ne lit pas ta boîte mail. Tu fournis uniquement le texte que tu veux analyser.</span></div>' +
      '<div id="impResults" style="margin-top:14px"></div>';
    S.openSheet({
      title: 'Importer depuis un e-mail',
      subtitle: 'Analyse automatique, vérification avant ajout',
      size: 'wide',
      body: body,
      footer: '<button type="button" class="btn btn-ghost" data-sheet-close>Annuler</button><button type="button" class="btn btn-primary" id="impAnalyze">' + S.icon('search', 16) + ' Analyser le texte</button>',
      onMount: function (wrap) {
        var textEl = wrap.querySelector('#impText');
        var results = wrap.querySelector('#impResults');
        var fileEl = wrap.querySelector('#impFile');
        var analyzeBtn = wrap.querySelector('#impAnalyze');
        var lastCandidates = [];
        var debounce = null;
        fileEl.addEventListener('change', async function () {
          var file = fileEl.files && fileEl.files[0]; if (!file) return;
          if (file.size > 2 * 1024 * 1024) { S.toast('Fichier trop volumineux : 2 Mo maximum pour un texte.', 'error'); fileEl.value = ''; return; }
          try {
            var raw = await file.text();
            textEl.value = S.emailToText(raw);
            renderCandidates(true);
            S.toast('Fichier analysé automatiquement.');
          } catch (e) { S.toast('Impossible de lire ce fichier.', 'error'); }
        });
        textEl.addEventListener('input', function () {
          clearTimeout(debounce);
          debounce = setTimeout(function () { if (textEl.value.trim().length >= 8) renderCandidates(true); }, 420);
        });
        textEl.addEventListener('paste', function () {
          clearTimeout(debounce);
          debounce = setTimeout(function () { if (textEl.value.trim().length >= 8) renderCandidates(true); }, 80);
        });
        function renderCandidates(auto) {
          var text = textEl.value.trim();
          if (!text) { if (!auto) { S.toast('Colle un texte ou choisis un fichier.', 'error'); textEl.focus(); } results.innerHTML = ''; return; }
          var decoded = S.emailToText(text);
          lastCandidates = detectSubscriptions(decoded);
          if (!lastCandidates.length) {
            if (auto && text.length < 25) { results.innerHTML = ''; return; }
            results.innerHTML = '<div class="empty" style="padding:22px 14px"><div class="empty-ico">' + S.icon('search', 23) + '</div><h3>Aucun abonnement reconnu</h3><p>Essaie de garder le nom du service et le montant sur la même ligne, par exemple « Spotify 10,99 € par mois ».</p></div>';
            return;
          }
          var rows = lastCandidates.map(function (c, i) {
            var dup = S.state.subscriptions.some(function (sub) { return S.norm(sub.name) === S.norm(c.name); });
            var fr = S.FREQUENCIES[c.frequency] || S.FREQUENCIES.monthly;
            return '<label class="imp-cand"><input type="checkbox" data-imp-check="' + i + '"' + (dup ? ' disabled' : ' checked') + '><span class="stat-ico ico-emerald">' + S.icon('repeat', 17) + '</span><div class="row-main"><div class="row-title">' + S.esc(c.name) + ' <span class="badge ' + (dup ? 'badge-gray' : 'badge-green') + '">' + (dup ? 'Déjà présent' : S.esc(c.category)) + '</span></div><div class="row-sub">' + S.money(c.amount) + ' · ' + S.esc(fr.label) + ' → ' + S.money(c.amount * fr.perMonth) + ' / mois' + (c.nextDate ? ' · prochaine échéance ' + S.fmtDate(c.nextDate) + (c.estimated ? ' <span class="tiny muted">(estimée)</span>' : '') : '') + '</div></div></label>';
          }).join('');
          results.innerHTML = '<div class="small muted" style="margin-bottom:8px">' + lastCandidates.length + ' ' + S.plural(lastCandidates.length, 'abonnement détecté', 'abonnements détectés') + ' · tout est prérempli, décoche ce que tu ne veux pas</div><div class="imp-list">' + rows + '</div><button type="button" class="btn btn-primary btn-block" id="impAddBtn" style="margin-top:12px">' + S.icon('plus', 16) + ' Tout ajouter</button>';
          var addBtn = results.querySelector('#impAddBtn');
          function updateCount() {
            var checks = results.querySelectorAll('[data-imp-check]:not(:disabled)');
            var n = 0; checks.forEach(function (c) { if (c.checked) n += 1; });
            addBtn.innerHTML = S.icon('plus', 16) + ' ' + (n ? 'Tout ajouter (' + n + ')' : 'Ajouter la sélection');
            addBtn.disabled = !n;
          }
          results.querySelectorAll('[data-imp-check]').forEach(function (chk) { chk.addEventListener('change', updateCount); });
          updateCount();
          addBtn.addEventListener('click', function () {
            var checks = results.querySelectorAll('[data-imp-check]');
            var added = 0;
            checks.forEach(function (chk) {
              if (!chk.checked || chk.disabled) return;
              var c = lastCandidates[Number(chk.getAttribute('data-imp-check'))];
              if (!c) return;
              if (S.state.subscriptions.some(function (sub) { return S.norm(sub.name) === S.norm(c.name); })) return;
              S.state.subscriptions.push({ id: S.uid('sub'), name: c.name.slice(0, 80), amount: Math.round(Number(c.amount) * 100) / 100, frequency: c.frequency, category: c.category, nextDate: c.nextDate || '', status: 'active', lastUsed: '', note: 'Importé depuis un e-mail le ' + S.fmtDate(S.todayISO()), payments: [], createdAt: Date.now(), updatedAt: Date.now() });
              added += 1;
            });
            if (!added) { S.toast('Aucun nouvel abonnement sélectionné.', 'error'); return; }
            S.save();
            S.closeSheet(wrap);
            S.refresh(true);
            S.toast(added + ' ' + S.plural(added, 'abonnement importé', 'abonnements importés') + '.');
          });
        }
        analyzeBtn.addEventListener('click', function () { clearTimeout(debounce); renderCandidates(false); });
      }
    });
  }
  S.actions['import-email'] = openEmailImport;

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

      html += S.pageExtras('purchases');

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
      body += '<div class="field span-2"><label>Ticket ou facture <span class="opt">facultatif</span></label><label class="file-drop"><input id="pfReceipt" type="file" accept="image/*,.heic,.heif,application/pdf"><span>' + S.icon('upload', 22) + '</span><strong data-file-label>Ajouter un ticket, une facture ou une photo</strong><span>JPG, PNG, WEBP ou PDF · 20 Mo max</span></label><span class="field-error" data-err="file"></span></div>';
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
        : '<label class="file-drop"><input id="purDocInput" type="file" accept="image/*,.heic,.heif,application/pdf"><span>' + S.icon('camera', 23) + '</span><strong>Joindre un ticket ou une facture</strong><span>Photo ou PDF · 20 Mo max</span></label>') +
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

/* SAVELY 2 — documents : import, aperçu, classement, suppression */
(function (S) {
  'use strict';

  var initialized = false, query = '', categoryFilter = 'all', sortMode = 'recent', pendingOpen = null, pendingNew = false, hydrationToken = 0;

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
  function byAdded(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }
  function filtered() {
    var q = S.norm(query);
    var list = S.state.documents.filter(function (d) {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      if (!q) return true;
      var amt = d.amount === null || typeof d.amount === 'undefined' ? '' : String(d.amount).replace('.', ',');
      return S.norm([d.name, d.note, S.DOC_CATEGORIES[d.category], amt].join(' ')).indexOf(q) >= 0;
    });
    return list.sort(function (a, b) {
      if (sortMode === 'date_desc') return String(b.date || '').localeCompare(String(a.date || '')) || byAdded(a, b);
      if (sortMode === 'date_asc') return String(a.date || '').localeCompare(String(b.date || '')) || byAdded(b, a);
      if (sortMode === 'amount_desc' || sortMode === 'amount_asc') {
        var av = a.amount === null || typeof a.amount === 'undefined' || a.amount === '' ? null : Number(a.amount);
        var bv = b.amount === null || typeof b.amount === 'undefined' || b.amount === '' ? null : Number(b.amount);
        if (av === null && bv === null) return byAdded(a, b);
        if (av === null) return 1;
        if (bv === null) return -1;
        if (av !== bv) return sortMode === 'amount_desc' ? bv - av : av - bv;
        return byAdded(a, b);
      }
      return byAdded(a, b);
    });
  }
  function isPdf(d) { return d.mime === 'application/pdf' || /\.pdf$/i.test(d.name || ''); }

  function docCard(d) {
    var label = d.category === 'ticket' ? 'Ticket' : d.category === 'facture' ? 'Facture' : 'Autre';
    var cls = d.category === 'ticket' ? 'badge-green' : d.category === 'facture' ? 'badge-blue' : 'badge-gray';
    var hasAmount = d.amount !== null && typeof d.amount !== 'undefined' && d.amount !== '';
    var amountHTML = hasAmount ? '<span class="doc-amount">' + S.money(d.amount) + '</span>' : '';
    var thumb;
    if (isPdf(d)) {
      thumb = '<span class="doc-type">' + label + '</span><div class="pdf-ico">' + S.icon('file-text', 34) + '<span>PDF</span></div>';
    } else {
      thumb = '<span class="doc-type">' + label + '</span><span data-thumb-placeholder style="color:var(--muted-2)">' + S.icon('image', 30) + '</span>';
    }
    return '<button type="button" class="doc-card" data-action="open-doc" data-id="' + S.esc(d.id) + '">' +
      '<div class="doc-thumb" data-doc-thumb="' + S.esc(d.id) + '" data-pdf="' + (isPdf(d) ? '1' : '0') + '">' + thumb + '</div>' +
      '<div class="doc-info"><div class="doc-name">' + S.esc(d.name) + '</div><div class="doc-meta"><span>' + S.fmtDate(d.date, 'short') + '</span><span>·</span><span>' + S.fmtBytes(d.size) + '</span>' + amountHTML + '</div></div>' +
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

      var html = '<div class="page-head"><div><div class="eyebrow">Mes preuves</div><h1 class="page-title">Tickets & factures</h1><p class="page-sub">' + (docs.length ? docs.length + ' ' + S.plural(docs.length, 'document', 'documents') + ' · ' + S.fmtBytes(bytes) + ' stockés sur cet appareil.' : 'Importe tes tickets, factures et PDF. Tout reste sur ton appareil, disponible même hors ligne.') + '</p></div><div class="page-actions"><button type="button" class="btn btn-primary" data-action="open-trash">' + S.icon('trash', 17) + ' Corbeille' + (st.trash && st.trash.length ? ' (' + st.trash.length + ')' : '') + '</button><button type="button" class="btn btn-primary" data-action="new-doc">' + S.icon('plus', 17) + ' Ajouter un document</button></div></div>';

      html += S.pageExtras('documents');

      if (docs.length) {
        html += '<div class="pill-row"><div class="sum-pill"><span>Documents</span><strong>' + docs.length + '</strong></div><div class="sum-pill"><span>Tickets</span><strong>' + count('ticket') + '</strong></div><div class="sum-pill"><span>Factures</span><strong>' + count('facture') + '</strong></div><div class="sum-pill"><span>Stockage</span><strong>' + S.fmtBytes(bytes) + '</strong></div></div>';
        html += '<div class="toolbar"><div class="search-box"><span>' + S.icon('search', 18) + '</span><input id="docSearch" type="search" placeholder="Rechercher un document, une note…" value="' + S.esc(query) + '" autocomplete="off"><button type="button" class="search-clear" id="docSearchClear"' + (query ? '' : ' hidden') + ' aria-label="Effacer">' + S.icon('x', 16) + '</button></div>' +
          '<div class="chips">' + [['all', 'Tous', docs.length], ['ticket', 'Tickets', count('ticket')], ['facture', 'Factures', count('facture')], ['autre', 'Autres', count('autre')]].map(function (x) {
            return '<button type="button" class="chip' + (categoryFilter === x[0] ? ' active' : '') + '" data-action="doc-category" data-category="' + x[0] + '">' + x[1] + ' · ' + x[2] + '</button>';
          }).join('') + '</div></div>' +
          '<div class="doc-sort-row"><label for="docSort">Trier par</label><select class="select doc-sort" id="docSort" aria-label="Trier les documents">' +
            [['recent', 'Ajoutés récemment'], ['date_desc', 'Date : plus récent'], ['date_asc', 'Date : plus ancien'], ['amount_desc', 'Montant : plus élevé'], ['amount_asc', 'Montant : plus faible']].map(function (o) {
              return '<option value="' + o[0] + '"' + (sortMode === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
            }).join('') + '</select></div>';
      }

      if (!docs.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('file-text', 27) + '</div><h3>Ton premier justificatif</h3><p>Prends en photo un ticket ou importe une facture PDF. SAVELY le range, l’affiche hors ligne et te permet de le retrouver en un mot.</p><button type="button" class="btn btn-primary" data-action="new-doc">' + S.icon('upload', 16) + ' Importer un document</button></div>';
      } else if (!list.length) {
        html += '<div class="empty"><div class="empty-ico">' + S.icon('search', 25) + '</div><h3>Aucun résultat</h3><p>Aucun document ne correspond à ces filtres.</p><button type="button" class="btn btn-ghost btn-sm" data-action="reset-doc-filters">Réinitialiser les filtres</button></div>';
      } else {
        html += '<div class="doc-grid">' + list.map(docCard).join('') + '</div>';
      }
      html += '<p class="footer-note">Tes fichiers restent dans le stockage privé de ce navigateur, sur cet appareil. Ils ne sont jamais envoyés sur Internet et ne sont pas chiffrés : toute personne ayant accès à cet appareil et à ce navigateur peut les ouvrir.</p>';
      return html;
    },
    mount: function (view) {
      ensureInit();
      var search = view.querySelector('#docSearch');
      var clear = view.querySelector('#docSearchClear');
      if (search) search.addEventListener('input', S.debounce(function () { query = search.value; var pos = search.selectionStart; S.refresh(); var next = document.getElementById('docSearch'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } }, 220));
      if (clear) clear.addEventListener('click', function () { query = ''; S.refresh(); });

      var sortSelect = view.querySelector('#docSort');
      if (sortSelect) sortSelect.addEventListener('change', function () { sortMode = sortSelect.value; S.refresh(); });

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
        '<div class="scan-ticket-card" id="scanTicketCard">' +
          '<div class="scan-ticket-head">' +
            '<div class="scan-ticket-icon">' + S.icon('file-text', 21) + '</div>' +
            '<div class="scan-ticket-copy"><strong>Scan de ticket</strong><span>Photo ou PDF · lecture privée sur cet appareil</span></div>' +
            '<span class="scan-ticket-badge">OCR local</span>' +
          '</div>' +
          '<div class="scan-ticket-preview" id="scanTicketPreview" hidden><img id="scanTicketImg" alt="Aperçu du ticket sélectionné" hidden><div class="scan-ticket-pdf" id="scanTicketPdf" hidden>' + S.icon('file-text', 28) + '<span data-pdf-name>Document PDF</span></div></div>' +
          '<div class="field"><label for="dfFiles">Fichier à lire</label><label class="file-drop"><input id="dfFiles" type="file" accept="image/*,.heic,.heif,application/pdf" multiple><span>' + S.icon('camera', 21) + '</span><strong data-file-label>Choisir une photo ou un PDF</strong><span>Plusieurs fichiers possibles · 20 Mo max · HEIC converti automatiquement</span></label><span class="field-error" data-err="files">Choisis au moins un fichier.</span></div>' +
          '<div class="scan-progress" id="scanProgress" hidden aria-live="polite"><div class="scan-progress-top"><span id="scanProgressLabel">Préparation de la lecture…</span><strong id="scanProgressPct">0 %</strong></div><div class="scan-progress-track"><i id="scanProgressBar"></i></div></div>' +
          '<div class="scan-ticket-actions"><button type="button" class="btn btn-primary btn-block" id="ocrUploadBtn">' + S.icon('file-text', 16) + ' Lire un ticket</button></div>' +
          '<p class="scan-ticket-help">Le commerçant, la date et le montant sont proposés. Tu vérifies toujours avant de remplir les champs.</p>' +
        '</div>' +
        '<div class="ocr-result" id="ocrResult" hidden aria-live="polite"></div>' +
        '<div class="form-grid two">' +
          '<div class="field"><label for="dfCategory">Type de document</label><select class="select" id="dfCategory"><option value="ticket">Ticket de caisse</option><option value="facture">Facture</option><option value="autre">Autre document</option></select></div>' +
          '<div class="field"><label for="dfDate">Date du document</label><input class="input" id="dfDate" type="date" max="' + S.todayISO() + '" value="' + S.todayISO() + '"></div>' +
          '<div class="field"><label for="dfAmount">Montant <span class="opt">facultatif</span></label><input class="input" id="dfAmount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0,00"></div>' +
        '</div>' +
        '<div class="field"><label for="dfNote">Note commune <span class="opt">facultatif</span></label><input class="input" id="dfNote" type="text" maxlength="200" placeholder="Ex. cours de yoga, garantie TV…"></div>' +
        '<div class="form-note">' + S.icon('lock', 16) + '<span>Les fichiers restent sur cet appareil, sans être envoyés ni chiffrés. Tu pourras renommer et modifier les informations de chaque document après l’import.</span></div>' +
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
        var ocrBtn = wrap.querySelector('#ocrUploadBtn');
        var scanCard = wrap.querySelector('#scanTicketCard');
        var resultBox = wrap.querySelector('#ocrResult');
        var progress = wrap.querySelector('#scanProgress');
        var pBar = wrap.querySelector('#scanProgressBar');
        var pPct = wrap.querySelector('#scanProgressPct');
        var pLabel = wrap.querySelector('#scanProgressLabel');
        var preview = wrap.querySelector('#scanTicketPreview');
        var previewImg = wrap.querySelector('#scanTicketImg');
        var previewPdf = wrap.querySelector('#scanTicketPdf');
        var previewUrl = null;
        function clearPreview() {
          if (previewUrl) { try { URL.revokeObjectURL(previewUrl); } catch (e) {} previewUrl = null; }
          if (previewImg) { previewImg.removeAttribute('src'); previewImg.hidden = true; }
          if (previewPdf) previewPdf.hidden = true;
          if (preview) preview.hidden = true;
        }
        function refreshPreview() {
          clearPreview();
          var f = input.files && input.files[0];
          if (!f) return;
          if (/^image\//i.test(f.type || '') && !/\.(heic|heif)$/i.test(f.name || '')) {
            try { previewUrl = URL.createObjectURL(f); previewImg.src = previewUrl; previewImg.hidden = false; preview.hidden = false; } catch (e) {}
          } else if (/^image\//i.test(f.type || '') || /\.(heic|heif)$/i.test(f.name || '')) {
            if (previewPdf) { previewPdf.innerHTML = S.icon('camera', 28) + '<span>Photo du ticket prête à être lue</span>'; previewPdf.hidden = false; preview.hidden = false; }
          } else {
            if (previewPdf) { previewPdf.innerHTML = S.icon('file-text', 28) + '<span>' + S.esc(f.name || 'Document PDF') + '</span>'; previewPdf.hidden = false; preview.hidden = false; }
          }
        }
        input.addEventListener('change', function () {
          errEl.classList.remove('show');
          if (resultBox) { resultBox.hidden = true; resultBox.innerHTML = ''; }
          if (progress) progress.hidden = true;
          refreshPreview();
        });
        if (window.MutationObserver) {
          var cleanupObserver = new MutationObserver(function () {
            if (!document.body.contains(wrap)) { clearPreview(); cleanupObserver.disconnect(); }
          });
          cleanupObserver.observe(document.body, { childList: true, subtree: true });
        }
        if (ocrBtn) ocrBtn.addEventListener('click', async function () {
          var f = input.files && input.files[0];
          if (!f) { errEl.textContent = 'Choisis une image ou un PDF de ticket à lire.'; errEl.classList.add('show'); return; }
          if (resultBox) { resultBox.hidden = true; resultBox.innerHTML = ''; }
          var old = ocrBtn.innerHTML;
          ocrBtn.disabled = true;
          ocrBtn.innerHTML = '<span class="spinner"></span> Lecture du ticket…';
          if (scanCard) scanCard.classList.add('is-scanning');
          if (progress) { progress.hidden = false; pBar.style.width = '4%'; pPct.textContent = '0 %'; pLabel.textContent = 'Préparation de la lecture…'; }
          S._ocrProgress = function (m) {
            if (!m) return;
            if (m.status === 'recognizing text') {
              var pct = Math.max(0, Math.min(100, Math.round((m.progress || 0) * 100)));
              if (pBar) pBar.style.width = Math.max(4, pct) + '%';
              if (pPct) pPct.textContent = pct + ' %';
              if (pLabel) pLabel.textContent = 'Lecture du ticket…';
            } else if (m.status === 'loading language traineddata' || m.status === 'loading language traineddata (from cache)' || m.status === 'initializing api') {
              if (pLabel) pLabel.textContent = 'Préparation du moteur OCR…';
            }
          };
          try {
            var res = await S.ocrTicket(f);
            var confidence = Number(res.confidence) || 0;
            var confClass = confidence >= 80 ? 'high' : confidence >= 55 ? 'mid' : 'low';
            var confLabel = confidence ? 'Fiabilité OCR ' + confidence + ' %' : 'Fiabilité non évaluée';
            var dateLabel = res.date ? S.esc(S.fmtDate(res.date)) : 'Non détectée';
            var amountLabel = res.amount != null && res.amount >= 0 ? S.esc(S.money(res.amount)) : 'Non détecté';
            if (resultBox) {
              resultBox.innerHTML = '<div class="ocr-result-head"><div class="ocr-result-icon">' + S.icon('check', 18) + '</div><div><strong>Ticket lu</strong><span>Vérifie les informations avant de les utiliser.</span></div><span class="ocr-conf ' + confClass + '">' + confLabel + '</span></div>' +
                '<div class="ocr-result-grid">' +
                  '<div class="ocr-result-item"><span>Commerçant</span><strong>' + (res.store ? S.esc(res.store) : 'Non détecté') + '</strong></div>' +
                  '<div class="ocr-result-item"><span>Date</span><strong>' + dateLabel + '</strong></div>' +
                  '<div class="ocr-result-item"><span>Montant</span><strong>' + amountLabel + '</strong></div>' +
                '</div>' +
                '<div class="ocr-result-actions"><button type="button" class="btn btn-primary btn-sm" id="ocrApplyBtn">' + S.icon('check', 15) + ' Utiliser ces informations</button><button type="button" class="btn btn-ghost btn-sm" id="ocrIgnoreBtn">Ignorer</button></div>';
              resultBox.hidden = false;
              var applyBtn = resultBox.querySelector('#ocrApplyBtn');
              if (applyBtn) applyBtn.addEventListener('click', function () {
                if (res.date) wrap.querySelector('#dfDate').value = res.date;
                if (res.amount != null && res.amount >= 0) wrap.querySelector('#dfAmount').value = String(res.amount);
                if (res.store) wrap.querySelector('#dfNote').value = res.store.slice(0, 200);
                var cat = wrap.querySelector('#dfCategory'); if (cat) cat.value = 'ticket';
                resultBox.hidden = true;
                S.toast('Informations du ticket utilisées — vérifie puis enregistre.');
              });
              var ignoreBtn = resultBox.querySelector('#ocrIgnoreBtn');
              if (ignoreBtn) ignoreBtn.addEventListener('click', function () { resultBox.hidden = true; });
              try { resultBox.scrollIntoView({ block: 'nearest' }); } catch (e) {}
            }
          } catch (err) { S.toast(err && err.message ? err.message : 'Lecture impossible.', 'error'); }
          S._ocrProgress = null;
          ocrBtn.disabled = false; ocrBtn.innerHTML = old;
          if (scanCard) scanCard.classList.remove('is-scanning');
          if (progress) progress.hidden = true;
        });
        form.addEventListener('submit', async function (e) {
          e.preventDefault();
          var files = Array.prototype.slice.call(input.files || []);
          if (!files.length) { errEl.textContent = 'Choisis au moins un fichier.'; errEl.classList.add('show'); return; }
          var category = wrap.querySelector('#dfCategory').value;
          var date = wrap.querySelector('#dfDate').value || S.todayISO();
          var note = wrap.querySelector('#dfNote').value.trim().slice(0, 200);
          var amount = S.normAmount(wrap.querySelector('#dfAmount').value);
          btn.disabled = true;
          var original = btn.innerHTML;
          btn.innerHTML = '<span class="spinner"></span> Traitement…';
          var added = 0, errors = [];
          for (var i = 0; i < files.length; i++) {
            var f = files[i];
            try {
              await S.saveDocumentFile(f, { category: category, date: date, note: note, amount: amount });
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
        '<div class="meta-box"><span>Montant</span><strong>' + (d.amount !== null && typeof d.amount !== 'undefined' && d.amount !== '' ? S.money(d.amount) : 'Non renseigné') + '</strong></div>' +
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
          if (typeof S.docViewerURL === 'function') openLink.href = S.docViewerURL(d, url); else openLink.href = url;
          dlLink.href = url;
          if (isPdf(d)) {
            S.renderPdfPages(box, url).catch(function () {
              if (!box.isConnected) return;
              box.classList.remove('pdf-mode');
              box.innerHTML = '<iframe id="docFrame" src="' + url + '" title="' + S.esc(d.name) + '"></iframe>';
            });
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
          '<div class="field"><label for="dmAmount">Montant <span class="opt">facultatif</span></label><input class="input" id="dmAmount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0,00" value="' + (d.amount !== null && typeof d.amount !== 'undefined' ? S.esc(d.amount) : '') + '"></div>' +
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
          d.amount = S.normAmount(wrap.querySelector('#dmAmount').value);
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
  S.actions['reset-doc-filters'] = function () { query = ''; categoryFilter = 'all'; sortMode = 'recent'; S.refresh(); };
})(window.SAVELY = window.SAVELY || {});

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
      html += S.pageExtras('warranties');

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

      html += S.pageExtras('promotions');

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
      (S.safeUrl(p.url) ? '<div style="margin-top:12px"><a class="btn btn-ghost btn-block" href="' + S.esc(S.safeUrl(p.url)) + '" target="_blank" rel="noopener noreferrer">' + S.icon('arrow-up-right', 16) + ' Ouvrir l’offre sur le site du marchand</a></div>' : '') +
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
    document: { icon: 'receipt', cls: 'ico-blue', label: 'Document' },
    backup: { icon: 'download', cls: 'ico-emerald', label: 'Sauvegarde' }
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
    var desired = {};
    function add(key, type, title, body, link, entityId) {
      desired[key] = true;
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

    if (typeof S.backupReminder === 'function') {
      var br = S.backupReminder();
      if (br.due) {
        var btxt = br.never ? 'Tu n’as encore jamais exporté de sauvegarde. Exporte-la pour pouvoir retrouver tes données si ce navigateur est effacé.' : 'Ta dernière sauvegarde date de ' + br.days + ' jours. Pense à en exporter une nouvelle pour protéger tes données.';
        add('backup:' + br.cycle, 'backup', 'Pense à sauvegarder tes données', btxt, 'parametres.html', '');
      }
    }

    /* Retire les rappels automatiques devenus obsolètes (ex. paiement déjà avancé). */
    st.notifications = st.notifications.filter(function (n) {
      if (!n || !n.key) return true;
      if (desired[n.key]) return true;
      st.notificationKeys = st.notificationKeys.filter(function (k) { return k !== n.key; });
      return false;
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

      html += S.pageExtras('notifications');

      if (all.length) {
        html += '<div class="chips" style="margin-bottom:15px">' + [
          ['all', 'Toutes', all.length], ['unread', 'Non lues', unread], ['payment', 'Paiements', count('payment')], ['warranty', 'Garanties', count('warranty')], ['return', 'Retours', count('return')], ['promo', 'Offres', count('promo')], ['saving', 'Économies', count('saving')], ['backup', 'Sauvegardes', count('backup')]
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

/* SAVELY 2 — paramètres, rappels, notifications, installation, sauvegardes */
(function (S) {
  'use strict';

  function notifState() {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  }

  function pushConfigured() {
    return !!(S.serverSession && S.serverSession.token && ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window));
  }

  function notifStatusHTML() {
    var st = notifState();
    var on = st === 'granted' && S.state.settings.browserNotifs;
    var pushOk = pushConfigured();
    var pushOn = pushOk && S.pushSubscribed === true;
    var p;
    if (st === 'unsupported') p = S.isIOS() ? 'Sur iPhone, ajoute d’abord SAVELY à l’écran d’accueil pour pouvoir recevoir des notifications.' : 'Ce navigateur ne prend pas en charge les notifications système. Les rappels restent disponibles dans l’application.';
    else if (st === 'denied') p = 'Les notifications sont bloquées pour ce site. Tu peux les autoriser dans les réglages du navigateur, puis revenir ici.';
    else if (on && pushOn) p = 'Activées : rappel avant chaque paiement, même application fermée (message push chiffré envoyé par le serveur sécurisé).';
    else if (on && pushOk) p = 'Notifications appareil activées. Le push serveur est en cours d’activation pour recevoir aussi les rappels application fermée.';
    else if (on) p = 'Activées sur cet appareil. Connecte ton compte serveur Google dans Aide IA pour recevoir aussi les rappels quand l’application est fermée.';
    else if (st === 'granted') p = 'Autorisation accordée, notifications désactivées dans SAVELY.';
    else p = pushOk ? 'Autorise les notifications pour recevoir un rappel avant chaque paiement, même application fermée. Les messages push sont chiffrés et aucune clé privée n’est exposée.' : 'Autorise SAVELY à afficher les rappels de ton appareil. Pour les alertes application fermée, connecte ton compte Google dans Aide IA.';
    return '<div class="switch-row"><div><strong>Notifications avant paiement</strong><p>' + S.esc(p) + '</p></div><button type="button" class="switch' + (on ? ' on' : '') + '" role="switch" aria-checked="' + (on ? 'true' : 'false') + '" aria-label="Activer ou désactiver les notifications avant paiement" data-action="toggle-device-notifs"' + (st === 'unsupported' || st === 'denied' ? ' disabled' : '') + '></button></div>' +
      (on ? '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-soft btn-sm" data-action="test-notif">' + S.icon('bell', 15) + ' Tester l’appareil</button>' + (pushOk ? '<button type="button" class="btn btn-soft btn-sm" data-action="test-push">' + S.icon('shield', 15) + ' Tester le push serveur</button>' : '') + '</div>' : '');
  }

  S.PAGES.settings = {
    html: function () {
      var st = S.state;
      var docsBytes = st.documents.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      var installed = S.isStandalone();
      var binfo = typeof S.backupInfo === 'function' ? S.backupInfo() : { lastAt: 0 };
      var html = '<div class="page-head"><div><div class="eyebrow">Mon application</div><h1 class="page-title">Paramètres</h1><p class="page-sub">Ton profil, tes rappels, l’installation et la gestion complète de tes données locales.</p></div></div>';

      html += S.pageExtras('settings');

      html += '<div class="settings-grid">';
      if (typeof S.accountSettingsHTML === 'function') html += S.accountSettingsHTML();

      /* Profil */
      html += '<section class="settings-card"><h3>' + S.icon('user', 18) + ' Mon profil</h3><form id="profileForm" novalidate autocomplete="on"><div class="field"><label for="setName">Prénom <span class="opt">facultatif</span></label><input class="input" id="setName" type="text" maxlength="40" placeholder="Comment veux-tu être accueilli ?" value="' + S.esc(st.profile.name || '') + '"></div><div class="field"><label for="setCurrency">Devise d’affichage</label><select class="select" id="setCurrency">' + S.CURRENCIES.map(function (c) { return '<option value="' + c.code + '"' + (st.profile.currency === c.code ? ' selected' : '') + '>' + c.label + '</option>'; }).join('') + '</select></div><div class="form-note" style="margin-bottom:12px">' + S.icon('info', 16) + '<span>Changer de devise change uniquement le symbole affiché : les montants ne sont pas convertis.</span></div><button type="submit" class="btn btn-primary btn-block">' + S.icon('check', 16) + ' Enregistrer le profil</button></form><div class="form-note" style="margin-top:12px">' + S.icon('lock', 16) + '<span>Ton compte local et tes données restent sur cet appareil.</span></div></section>';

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
        '<div class="field" style="margin-top:12px"><label for="backupPassword">Mot de passe de sauvegarde <span class="opt">facultatif</span></label><input class="input" id="backupPassword" type="password" autocomplete="new-password" minlength="8" placeholder="8 caractères minimum"><span class="field-error" data-err="backupPwd">8 caractères minimum.</span><div class="form-note" style="margin-top:6px">' + S.icon('alert-triangle', 16) + '<span>Si tu chiffres la sauvegarde, ce mot de passe n’est stocké nulle part : sans lui, la sauvegarde est définitivement irrécupérable.</span></div></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn btn-ghost btn-sm" data-action="export-backup">' + S.icon('download', 15) + ' Exporter la sauvegarde</button><label class="btn btn-ghost btn-sm" style="cursor:pointer">' + S.icon('upload', 15) + ' Importer<input id="importInput" type="file" accept=".zip,.json,.savely,application/zip,application/json,application/octet-stream" hidden></label><button type="button" class="btn btn-ghost btn-sm" data-action="export-csv-subs">' + S.icon('download', 15) + ' Abonnements CSV</button><button type="button" class="btn btn-ghost btn-sm" data-action="export-expenses-csv">' + S.icon('download', 15) + ' Dépenses CSV</button><button type="button" class="btn btn-ghost btn-sm" data-action="export-csv-purchases">' + S.icon('download', 15) + ' Achats CSV</button></div><div id="backupProgress" class="backup-progress" hidden></div>' +
        '<p class="tiny muted" style="margin-top:9px;line-height:1.55">La sauvegarde est une archive ZIP lue document par document. Sans mot de passe, elle n’est pas chiffrée : conserve-la dans un endroit sûr. Les anciennes sauvegardes JSON restent importables. Tu peux aussi demander un stockage persistant : <button type="button" class="link-btn" data-action="request-persist">demander le stockage persistant</button>.</p>' +
        '<div class="backup-status">' + S.icon('download', 15) + '<span>' + (binfo.lastAt ? 'Dernière sauvegarde : ' + S.fmtDate(S.toISO(new Date(binfo.lastAt)), 'long') : 'Aucune sauvegarde exportée pour ce compte.') + ' · rappel après 14 jours sans export.</span></div>' +
        '<p class="tiny muted" style="margin-top:8px;line-height:1.55"><a class="privacy-link" href="confidentialite.html">Confidentialité & données : ce qui reste sur cet appareil, ce qui passe par Cloudflare, EmailJS ou Google</a></p>' +
        '<div class="divider"></div>' +
        '<button type="button" class="btn btn-danger btn-block" data-action="reset-all">' + S.icon('trash', 16) + ' Effacer toutes mes données</button>' +
      '</section>';

      /* Apparence & mouvement */
      var reduceOn = document.documentElement.classList.contains('reduce-motion');
      html += '<section class="settings-card"><h3>' + S.icon('sparkles', 18) + ' Apparence & mouvement</h3>' +
        '<div class="switch-row"><div><strong>Animations complètes</strong><p>Transitions de page, compteurs animés, effets de lumière et confettis de bienvenue. Désactive pour une interface plus sobre.</p></div><button type="button" class="switch' + (reduceOn ? '' : ' on') + '" role="switch" aria-checked="' + (reduceOn ? 'false' : 'true') + '" aria-label="Activer ou désactiver les animations" data-action="toggle-motion"></button></div>' +
        '<div class="form-note" style="margin-top:10px">' + S.icon('info', 16) + '<span>SAVELY respecte aussi automatiquement le réglage « réduire les animations » de ton téléphone ou de ton ordinateur.</span></div></section>';

      /* À propos */
      html += '<section class="settings-card"><h3>' + S.icon('info', 18) + ' À propos</h3><div class="about-line"><span>Application</span><strong>SAVELY ' + S.APP_VERSION + '</strong></div><div class="about-line"><span>Mode</span><strong>Local, installable, hors ligne</strong></div><div class="about-line"><span>Compte</span><strong>Local (PBKDF2) ou Google</strong></div><div class="about-line"><span>Services externes</span><strong>Cloudflare (vérification du code), EmailJS (envoi du code), Google (connexion), GitHub Pages (hébergement)</strong></div><p class="small muted" style="margin-top:12px;line-height:1.6">SAVELY réunit tes abonnements, achats, tickets, factures, garanties et retours. Tes données et tes fichiers sont enregistrés dans le stockage de ce navigateur, sur cet appareil : ils ne sont pas chiffrés et ne sont jamais envoyés à un serveur SAVELY. <a class="privacy-link" href="confidentialite.html">Lire la page Confidentialité & données</a>.</p></section>';

      html += '</div><p class="footer-note">SAVELY ' + S.APP_VERSION + ' · Fait pour être utilisé au quotidien, sur mobile comme sur ordinateur.</p>';
      return html;
    },
    mount: function (view) {
      var googleLinkSlot = view.querySelector('#googleLinkSlot');
      if (googleLinkSlot && typeof S.mountGoogleButton === 'function' && !S.accountsCurrent().googleSub) {
        S.mountGoogleButton(googleLinkSlot, {
          text: 'signin_with',
          onProfile: function (profile) {
            try { S.googleLinkCurrent(profile); S.renderShell(); S.refresh(); S.toast('Compte Google associé.'); }
            catch (err) { S.toast(err && err.message ? err.message : 'Association impossible.', 'error'); }
          },
          onError: function (err) { console.warn('SAVELY Google', err && err.message); }
        });
      }
      /* Profil */
      var profileForm = view.querySelector('#profileForm');
      if (profileForm) profileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = view.querySelector('#setName').value.trim().slice(0, 40);
        var currency = view.querySelector('#setCurrency').value;
        if (!S.CURRENCIES.some(function (c) { return c.code === currency; })) currency = 'EUR';
        S.state.profile.name = name;
        S.state.profile.currency = currency;
        if (typeof S.accountsSyncName === 'function') S.accountsSyncName(name);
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
        var pwd = '';
        if (typeof S.isEncryptedBackupFile === 'function' && await S.isEncryptedBackupFile(file)) { pwd = window.prompt('Mot de passe de cette sauvegarde chiffrée :'); if (pwd === null) { importInput.value = ''; return; } }
        var ok = await S.confirm({ title: 'Importer cette sauvegarde ?', text: 'Les données du compte connecté sur cet appareil seront remplacées par le contenu du fichier « ' + S.esc(file.name) + ' ». Les autres comptes et leurs fichiers ne seront pas modifiés. En cas d’échec, tes données actuelles restent intactes.', confirmLabel: 'Importer et remplacer', danger: true });
        if (!ok) { importInput.value = ''; return; }
        try {
          var res = await S.importBackup(file, pwd ? { password: pwd } : {});
          S.generateNotifications();
          S.renderShell();
          S.renderCurrent();
          S.toast('Sauvegarde importée : ' + res.subs + ' abonnements, ' + res.purchases + ' achats, ' + res.documents + ' documents' + (res.missing ? ' · ' + res.missing + ' fichier' + (res.missing > 1 ? 's' : '') + ' absent' + (res.missing > 1 ? 's' : '') : '') + '.');
        } catch (e2) { S.toast(e2 && e2.message ? e2.message : 'Import impossible.', 'error'); }
        importInput.value = '';
      });
    }
  };

  S.actions['toggle-device-notifs'] = async function () {
    var st = notifState();
    if (st === 'unsupported') { S.toast('Notifications système non prises en charge sur cet appareil.', 'error'); return; }
    if (st === 'denied') { S.toast('Notifications bloquées dans les réglages du navigateur.', 'error'); return; }
    if (st === 'granted' && S.state.settings.browserNotifs) {
      S.state.settings.browserNotifs = false;
      S.save(); S.refresh();
      if (typeof S.unsubscribePush === 'function') S.unsubscribePush({ silent: true }).catch(function () {});
      S.toast('Notifications désactivées.');
      return;
    }
    function activate() {
      S.state.settings.browserNotifs = true;
      S.save(); S.refresh();
      S.toast('Notifications activées sur cet appareil.');
      if (typeof S.subscribePush === 'function' && pushConfigured()) {
        S.subscribePush().then(function () {
          try { S.refresh(); } catch (e) {}
          S.toast('Rappel push serveur activé : tu seras prévenu avant chaque paiement, même application fermée.');
        }).catch(function (err) {
          try { S.notifyPaymentRemindersNow(); } catch (e) {}
          S.toast('Notifications appareil activées. Push serveur : ' + ((err && err.message) || 'indisponible'), 'error');
        });
      } else {
        try { S.notifyPaymentRemindersNow(); S.deviceNotify({ title: 'SAVELY est prête', body: 'Tu recevras ici tes rappels de paiements, garanties et retours.', key: 'welcome:' + Date.now() }); } catch (e) {}
      }
    }
    if (st === 'granted') { activate(); return; }
    try {
      var perm = await Notification.requestPermission();
      if (perm === 'granted') activate();
      else { S.toast('Permission refusée : les rappels restent dans l’application.', 'error'); S.refresh(); }
    } catch (e) { S.toast('Demande de permission impossible.', 'error'); }
  };

  S.actions['test-notif'] = function () {
    S.deviceNotify({ title: 'Test SAVELY', body: 'Les notifications de cet appareil fonctionnent.', key: 'test:' + Date.now() });
    S.toast('Notification de test envoyée.');
  };

  S.actions['test-push'] = function () {
    if (typeof S.sendPushTest !== 'function') { S.toast('Notifications push indisponibles.', 'error'); return; }
    S.sendPushTest();
  };

  S.actions['export-backup'] = async function () {
    var pwdEl = document.getElementById('backupPassword'); var pwd = pwdEl ? pwdEl.value : ''; var errEl = document.querySelector('[data-err="backupPwd"]');
    if (pwd && pwd.length < 8) { if (pwdEl) pwdEl.classList.add('invalid'); if (errEl) errEl.classList.add('show'); return; }
    if (pwdEl) pwdEl.classList.remove('invalid'); if (errEl) errEl.classList.remove('show');
    try {
      var res = await S.exportBackup(pwd ? { password: pwd } : {});
      if (pwdEl) pwdEl.value = '';
      S.toast('Sauvegarde ' + (res.encrypted ? 'chiffrée ' : '') + 'exportée' + (res.count ? ' · ' + res.count + ' ' + S.plural(res.count, 'document', 'documents') + (res.omitted ? ' · ' + res.omitted + ' fichier' + (res.omitted > 1 ? 's' : '') + ' introuvable' + (res.omitted > 1 ? 's' : '') : '') : '') + '.');
    } catch (e) { S.toast('Export impossible : ' + (e && e.message ? e.message : 'erreur inconnue'), 'error'); }
  };

  S.actions['request-persist'] = async function () {
    var ok = await S.requestPersistentStorage();
    S.toast(ok ? 'Stockage persistant accordé : le navigateur ne devrait plus effacer tes données automatiquement.' : 'Le navigateur n’a pas accordé le stockage persistant. Installe SAVELY ou utilise-le régulièrement pour augmenter tes chances.', ok ? '' : 'error');
  };

  S.actions['reset-all'] = async function () {
    var ok = await S.confirm({ title: 'Effacer toutes les données ?', text: 'Abonnements, achats, documents, garanties, retours, offres et notifications seront définitivement supprimés de cet appareil. Cette action est irréversible.', confirmLabel: 'Tout effacer', danger: true, requireText: 'SUPPRIMER' });
    if (!ok) return;
    S.revokeAllDocURLs();
    var ownDocs = (S.state.documents || []).map(function (d) { return d && d.id; }).filter(Boolean);
    for (var di = 0; di < ownDocs.length; di++) { try { await S.deleteBlob(ownDocs[di]); } catch (e0) {} }
    try {
      localStorage.removeItem(S.activeStorageKey || S.STORAGE_KEY);
      localStorage.removeItem(S.OLD_SUBS_KEY);
      localStorage.removeItem(S.OLD_PURCHASES_KEY);
    } catch (e) {}
    var acc = S.accountsCurrent ? S.accountsCurrent() : null;
    S.state = S.defaultState();
    S.state.onboarded = true;
    if (acc) S.state.profile.name = acc.name || '';
    S.save();
    S.generateNotifications();
    S.closeAllSheets();
    if (document.getElementById('view')) { S.renderShell(); S.renderCurrent(); S.toast('Données effacées. Ton compte reste actif.'); }
  };

  function csvCell(value) {
    var str = String(value == null ? '' : value);
    return /[;"\r\n]/.test(str) ? '"' + str.replace(/"/g, '""') + '"' : str;
  }
  function downloadCSV(rows, filename) {
    var csv = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n');
    S.triggerDownload(new Blob([csv], { type: 'text/csv;charset=utf-8' }), filename);
  }
  S.actions['export-csv-subs'] = function () {
    if (!S.state.subscriptions.length) { S.toast('Aucun abonnement à exporter.', 'error'); return; }
    var rows = [['Nom', 'Montant', 'Fréquence', 'Statut', 'Catégorie', 'Prochain paiement', 'Dernière utilisation', 'Paiements', 'Total payé', 'Note']];
    S.state.subscriptions.forEach(function (sub) {
      var paid = (sub.payments || []).reduce(function (a, p) { return a + (Number(p.amount) || 0); }, 0);
      rows.push([sub.name, String(Number(sub.amount) || 0).replace('.', ','), S.FREQUENCIES[sub.frequency] ? S.FREQUENCIES[sub.frequency].label : sub.frequency, S.SUB_STATUS[sub.status] ? S.SUB_STATUS[sub.status].label : sub.status, sub.category || '', sub.nextDate || '', sub.lastUsed || '', (sub.payments || []).length, String(Math.round(paid * 100) / 100).replace('.', ','), sub.note || '']);
    });
    downloadCSV(rows, 'savely-abonnements-' + S.todayISO() + '.csv');
    S.toast('Export CSV des abonnements téléchargé.');
  };
  S.actions['export-csv-purchases'] = function () {
    if (!S.state.purchases.length) { S.toast('Aucun achat à exporter.', 'error'); return; }
    var rows = [['Nom', 'Montant', 'Date', 'Magasin', 'Catégorie', 'Note', 'Justificatif']];
    S.state.purchases.forEach(function (pur) {
      var doc = S.purchaseDoc(pur.id);
      rows.push([pur.name, String(Number(pur.amount) || 0).replace('.', ','), pur.date || '', pur.store || '', pur.category || '', pur.note || '', doc ? doc.name : '']);
    });
    downloadCSV(rows, 'savely-achats-' + S.todayISO() + '.csv');
    S.toast('Export CSV des achats téléchargé.');
  };
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.0 — connexion Google : Google Identity Services, comptes liés et association */
(function (S) {
  'use strict';

  /* Identifiant client OAuth public (application Web) — vérifié par Google sur l’origine du site. */
  S.GOOGLE_CLIENT_ID = '106553956966-i7gqsjc5s69joust7eb0u2j0c313devh.apps.googleusercontent.com';
  S.GMAIL_SCOPE = 'https://www.googleapis.com/auth/gmail.readonly';
  var GSI_SRC = 'https://accounts.google.com/gsi/client';
  var gsiPromise = null;
  var activeGoogleCallback = null;
  var gsiInitialized = false;
  var gmailTokenClient = null;
  var gmailTokenCache = null;
  var gmailTokenExpiresAt = 0;
  var gmailPending = null;

  S.googleConfigured = function () {
    return typeof S.GOOGLE_CLIENT_ID === 'string' && /\.apps\.googleusercontent\.com$/.test(S.GOOGLE_CLIENT_ID);
  };

  S.googleMark = function () {
    return '<span class="g-avatar" aria-hidden="true"><svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.4-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg></span>';
  };

  S.loadGoogleIdentity = function () {
    if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve(window.google);
    if (gsiPromise) return gsiPromise;
    gsiPromise = new Promise(function (resolve, reject) {
      var done = false;
      function fail(msg) {
        if (done) return; done = true; clearTimeout(timer); gsiPromise = null;
        reject(new Error(msg));
      }
      function finish() {
        if (done) return; done = true; clearTimeout(timer);
        if (window.google && window.google.accounts && window.google.accounts.id) resolve(window.google);
        else fail('La connexion Google n’a pas pu être chargée.');
      }
      var timer = setTimeout(function () { fail('Google met trop de temps à répondre. Vérifie ta connexion puis réessaie.'); }, 10000);
      var existing = document.querySelector('script[data-savelly-gsi]');
      if (existing) { existing.addEventListener('load', finish); existing.addEventListener('error', function () { fail('La connexion Google est indisponible hors ligne.'); }); return; }
      var s = document.createElement('script');
      s.src = GSI_SRC; s.async = true; s.defer = true;
      s.setAttribute('data-savelly-gsi', '1');
      s.onload = finish;
      s.onerror = function () { fail('La connexion Google est indisponible hors ligne.'); };
      document.head.appendChild(s);
    });
    return gsiPromise;
  };

  function gmailAuthError(code, message) { var e = new Error(message); e.code = 'gmail_' + code; return e; }
  function settleGmail(err, resp) {
    if (!gmailPending) return;
    var p = gmailPending; gmailPending = null;
    if (p.timer) clearTimeout(p.timer);
    if (err) p.reject(err); else p.resolve(resp);
  }
  S.clearGmailToken = function () { gmailTokenCache = null; gmailTokenExpiresAt = 0; };
  S.getGmailAccessToken = function (forcePrompt) {
    if (!forcePrompt && gmailTokenCache && Date.now() < gmailTokenExpiresAt - 60000) return Promise.resolve({ access_token: gmailTokenCache, cached: true });
    if (gmailPending) return gmailPending.promise;
    return S.loadGoogleIdentity().then(function (google) {
      if (!google || !google.accounts || !google.accounts.oauth2 || typeof google.accounts.oauth2.initTokenClient !== 'function') {
        throw gmailAuthError('unavailable', 'La connexion Google n’est pas disponible dans ce navigateur. Ouvre SAVELY dans Safari ou Chrome puis réessaie.');
      }
      if (!gmailTokenClient) {
        gmailTokenClient = google.accounts.oauth2.initTokenClient({
          client_id: S.GOOGLE_CLIENT_ID,
          scope: S.GMAIL_SCOPE,
          callback: function (resp) {
            if (resp && resp.access_token) {
              var granted = String(resp.scope || '');
              var hasScope = !granted || granted.split(/\s+/).indexOf(S.GMAIL_SCOPE) >= 0;
              if (!hasScope && google.accounts.oauth2.hasGrantedAllScopes) {
                try { hasScope = google.accounts.oauth2.hasGrantedAllScopes(resp, S.GMAIL_SCOPE); } catch (eS) {}
              }
              if (!hasScope) { settleGmail(gmailAuthError('scope', 'L’accès à Gmail n’a pas été coché. Relance et laisse la case de lecture des e-mails autorisée.')); return; }
              gmailTokenCache = resp.access_token;
              gmailTokenExpiresAt = Date.now() + Math.max(60, Number(resp.expires_in) || 3300) * 1000;
              settleGmail(null, resp); return;
            }
            var rcode = resp && (resp.error || resp.error_description) ? (resp.error || resp.error_description) : 'refus';
            settleGmail(gmailAuthError(rcode, 'Autorisation Gmail refusée (' + rcode + '). Relance et accepte l’accès en lecture.'));
          },
          error_callback: function (err) {
            var code = String((err && (err.type || err.error)) || 'unknown');
            var msg = 'Autorisation Google interrompue (' + code + '). Réessaie.';
            if (code === 'popup_closed' || code === 'popup_closed_by_user') msg = 'La fenêtre Google a été fermée avant la fin. Relance et va jusqu’à « Continuer ».';
            else if (code === 'popup_failed_to_open') msg = 'Le navigateur a bloqué la fenêtre Google. Autorise les fenêtres pop-up pour SAVELY puis réessaie.';
            else if (code === 'access_denied') msg = 'Tu as refusé l’accès à Gmail. Relance et accepte la lecture pour que SAVELY trouve tes factures.';
            settleGmail(gmailAuthError(code, msg));
          }
        });
      }
      var p = {};
      p.promise = new Promise(function (resolve, reject) { p.resolve = resolve; p.reject = reject; });
      p.timer = setTimeout(function () {
        if (gmailPending === p) settleGmail(gmailAuthError('timeout', 'Google n’a pas répondu à temps. Vérifie que la fenêtre Google n’est pas bloquée, puis réessaie.'));
      }, 180000);
      gmailPending = p;
      try { gmailTokenClient.requestAccessToken({ prompt: forcePrompt ? 'consent' : '' }); }
      catch (eR) { settleGmail(gmailAuthError('request', 'Impossible d’ouvrir l’autorisation Google. Vérifie ta connexion puis réessaie.')); }
      return p.promise;
    });
  };

  function b64urlDecode(input) {
    var str = String(input || '').replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (window.TextDecoder) return new TextDecoder('utf-8').decode(bytes);
    return decodeURIComponent(escape(bin));
  }

  /* Décode et contrôle le jeton d’identité Google (JWT) : audience, émetteur, expiration, e-mail vérifié. */
  S.googleProfileFromCredential = function (credential) {
    if (!credential || typeof credential !== 'string') throw new Error('Réponse Google invalide.');
    var parts = credential.split('.');
    if (parts.length !== 3) throw new Error('Réponse Google invalide.');
    var payload;
    try { payload = JSON.parse(b64urlDecode(parts[1])); } catch (e) { throw new Error('Réponse Google illisible.'); }
    if (!payload || !payload.sub || !payload.email) throw new Error('Réponse Google incomplète.');
    if (payload.aud !== S.GOOGLE_CLIENT_ID) throw new Error('Cette réponse Google ne correspond pas à SAVELY.');
    if (payload.iss !== 'https://accounts.google.com' && payload.iss !== 'accounts.google.com') throw new Error('Émetteur Google inconnu.');
    if (!payload.exp || payload.exp * 1000 < Date.now()) throw new Error('La session Google a expiré. Réessaie.');
    if (payload.email_verified !== true && payload.email_verified !== 'true') throw new Error('Ton adresse Google n’est pas vérifiée.');
    return {
      sub: String(payload.sub),
      email: String(payload.email).trim().toLowerCase(),
      name: String(payload.given_name || payload.name || '').trim().slice(0, 40),
      fullName: String(payload.name || '').trim(),
      picture: typeof payload.picture === 'string' && /^https:\/\//.test(payload.picture) ? payload.picture : '',
      emailVerified: true
    };
  };

  /* Connexion ou création du compte local à partir du profil Google. */
  S.googleAccountFor = function (profile) {
    if (!profile || !profile.sub || !profile.email) throw new Error('Profil Google incomplet.');
    var list = S.accountsList();
    var mail = profile.email;
    var existing = list.filter(function (a) { return a.googleSub === profile.sub; })[0] || null;
    if (!existing) {
      existing = list.filter(function (a) { return String(a.email || '').trim().toLowerCase() === mail; })[0] || null;
      if (existing && existing.googleSub && existing.googleSub !== profile.sub) throw new Error('Cette adresse e-mail est déjà associée à un autre compte Google.');
    }
    if (existing) {
      var linked = false;
      if (!existing.googleSub) { existing.googleSub = profile.sub; linked = true; }
      existing.picture = profile.picture || existing.picture || '';
      existing.emailVerified = true;
      existing.lastLoginAt = Date.now(); existing.updatedAt = Date.now();
      if (!existing.name && profile.name) existing.name = profile.name;
      S.accountsSaveList(list);
      S.account = existing;
      S.activeStorageKey = S.stateStorageKey(existing.id);
      S.writeSession({ accountId: existing.id, startedAt: Date.now(), lastSeenAt: Date.now() });
      S.loadState();
      if (!S.state.onboarded) { S.state.onboarded = true; if (!S.state.profile.name) S.state.profile.name = existing.name || ''; S.save(); }
      return { acc: existing, isNew: false, linked: linked };
    }
    var name = (profile.name || profile.fullName || mail.split('@')[0] || 'Moi').slice(0, 40);
    var now = Date.now();
    var legacy = S.accountsLegacy();
    var state = S.normalizeState(legacy || S.defaultState());
    state.onboarded = true;
    state.profile.name = name;
    if (!state.profile.currency) state.profile.currency = 'EUR';
    state.createdAt = state.createdAt || now;
    var acc = { id: S.uid('acc'), name: name, email: mail, salt: null, hash: null, iterations: 0, provider: 'google', googleSub: profile.sub, picture: profile.picture || '', emailVerified: true, createdAt: now, lastLoginAt: now, updatedAt: now };
    var key = S.stateStorageKey(acc.id);
    var fresh = S.accountsList();
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (e2) { throw new Error('Impossible d’enregistrer les données du compte : stockage du navigateur plein ou indisponible.'); }
    fresh.push(acc);
    try { S.accountsSaveList(fresh); } catch (e3) { try { localStorage.removeItem(key); } catch (e4) {} throw e3; }
    if (legacy) { try { localStorage.removeItem(S.STORAGE_KEY); localStorage.removeItem(S.OLD_SUBS_KEY); localStorage.removeItem(S.OLD_PURCHASES_KEY); } catch (e5) {} }
    S.account = acc; S.activeStorageKey = key; S.state = state;
    S.writeSession({ accountId: acc.id, startedAt: now, lastSeenAt: now });
    try { if (typeof S.celebrate === 'function') S.celebrate(); } catch (e7) {}
    return { acc: acc, isNew: true, linked: false };
  };

  S.googleLinkCurrent = function (profile) {
    if (!S.account) throw new Error('Aucun compte connecté.');
    var list = S.accountsList();
    var acc = list.filter(function (a) { return a.id === S.account.id; })[0];
    if (!acc) throw new Error('Compte introuvable.');
    var other = list.filter(function (a) { return a.googleSub === profile.sub && a.id !== acc.id; })[0];
    if (other) throw new Error('Ce compte Google est déjà associé à un autre compte SAVELY sur cet appareil.');
    acc.googleSub = profile.sub;
    acc.picture = profile.picture || acc.picture || '';
    acc.emailVerified = true;
    acc.updatedAt = Date.now();
    S.accountsSaveList(list);
    S.account = acc;
    return acc;
  };

  S.googleUnlinkCurrent = function () {
    if (!S.account) throw new Error('Aucun compte connecté.');
    var list = S.accountsList();
    var acc = list.filter(function (a) { return a.id === S.account.id; })[0];
    if (!acc || !acc.googleSub) throw new Error('Aucun compte Google associé.');
    if (!acc.hash) throw new Error('Définis d’abord un mot de passe : sans lui, tu ne pourrais plus te connecter à ton compte.');
    delete acc.googleSub; delete acc.picture; delete acc.provider;
    acc.updatedAt = Date.now();
    S.accountsSaveList(list);
    S.account = acc;
    return acc;
  };

  /* Affiche le bouton officiel « Continuer avec Google » dans un conteneur. */
  S.mountGoogleButton = function (slot, opts) {
    opts = opts || {};
    if (!slot) return;
    if (!S.googleConfigured()) {
      slot.innerHTML = '<div class="google-unavailable">' + S.googleMark() + ' Connexion Google bientôt disponible</div>';
      return;
    }
    slot.innerHTML = '<div class="google-unavailable">' + S.googleMark() + ' Chargement de Google…</div>';
    S.loadGoogleIdentity().then(function (google) {
      if (!slot.isConnected) return;
      slot.innerHTML = '';
      var holder = document.createElement('div');
      holder.style.width = '100%';
      slot.appendChild(holder);
      activeGoogleCallback = function (response) {
        try {
          var profile = S.googleProfileFromCredential(response && response.credential);
          if (typeof opts.onProfile === 'function') opts.onProfile(profile, response && response.credential);
        } catch (err) {
          if (typeof opts.onError === 'function') opts.onError(err); else S.toast(err && err.message ? err.message : 'Connexion Google impossible.', 'error');
        }
      };
      if (!gsiInitialized) {
        google.accounts.id.initialize({
          client_id: S.GOOGLE_CLIENT_ID,
          callback: function (response) { if (activeGoogleCallback) activeGoogleCallback(response); },
          ux_mode: 'popup',
          auto_select: false,
          cancel_on_tap_outside: true,
          context: 'signin',
          itp_support: true,
          locale: 'fr'
        });
        gsiInitialized = true;
      }
      var width = Math.max(200, Math.min(400, Math.floor((slot.getBoundingClientRect().width || holder.offsetWidth || 320) - 2)));
      google.accounts.id.renderButton(holder, { type: 'standard', theme: 'filled_black', size: 'large', text: opts.text || 'continue_with', shape: 'pill', logo_alignment: 'center', width: width, locale: 'fr' });
    }).catch(function (err) {
      slot.innerHTML = '<div class="google-unavailable">' + S.googleMark() + ' Connexion Google indisponible pour le moment</div>';
      if (typeof opts.onError === 'function') opts.onError(err);
    });
  };
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.0 — mouvement : compteurs, cascade, ondulation, confettis et réglage utilisateur */
(function (S) {
  'use strict';

  var MOTION_KEY = 'savely:motion:v1';
  S.MOTION_KEY = MOTION_KEY;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function applyStored() {
    var m = {};
    try { m = JSON.parse(localStorage.getItem(MOTION_KEY) || '{}') || {}; } catch (e) {}
    document.documentElement.classList.toggle('reduce-motion', !!m.reduce);
  }
  applyStored();

  S.motionOff = function () {
    return !!((reduceQuery && reduceQuery.matches) || document.documentElement.classList.contains('reduce-motion'));
  };
  S.setReduceMotion = function (on) {
    document.documentElement.classList.toggle('reduce-motion', !!on);
    try { localStorage.setItem(MOTION_KEY, JSON.stringify({ reduce: !!on })); } catch (e) {}
  };
  S.actions = S.actions || {};
  S.actions['toggle-motion'] = function () {
    var next = !document.documentElement.classList.contains('reduce-motion');
    S.setReduceMotion(next);
    S.refresh();
    S.toast(next ? 'Animations réduites.' : 'Animations complètes activées.');
  };

  /* Compteurs animés des montants (data-countup) */
  S.animateCount = function (el) {
    var target = parseFloat(el.getAttribute('data-countup'));
    if (!isFinite(target)) return;
    if (S.motionOff() || Math.abs(target) < 0.005) { el.textContent = S.money(target); return; }
    if (el._countRaf) { try { cancelAnimationFrame(el._countRaf); } catch (e) {} }
    var dur = Math.max(650, Math.min(1300, 520 + Math.log10(Math.abs(target) + 1) * 220));
    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = S.money(target * e);
      if (p < 1) el._countRaf = requestAnimationFrame(frame);
      else { el.textContent = S.money(target); el._countRaf = null; }
    }
    el.textContent = S.money(0);
    el._countRaf = requestAnimationFrame(frame);
  };

  function syncTopbar() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var bars = document.querySelectorAll('.topbar');
    for (var i = 0; i < bars.length; i++) bars[i].classList.toggle('scrolled', y > 6);
  }
  window.addEventListener('scroll', syncTopbar, { passive: true });

  /* Appelé après chaque rendu de page */
  S.motionEnhance = function (view) {
    if (!view) return;
    var kids = view.children || [];
    for (var i = 0; i < kids.length; i++) { if (kids[i].style) kids[i].style.setProperty('--i', String(Math.min(i, 9))); }
    var bars = view.querySelectorAll('.bar-row');
    for (var b = 0; b < bars.length; b++) bars[b].style.setProperty('--bi', String(Math.min(b, 8)));
    var counts = view.querySelectorAll('[data-countup]');
    for (var c = 0; c < counts.length; c++) S.animateCount(counts[c]);
    syncTopbar();
  };

  /* Ondulation au toucher sur les boutons et cartes */
  document.addEventListener('pointerdown', function (e) {
    if (S.motionOff()) return;
    var t = e.target && e.target.closest ? e.target.closest('.btn,.fab,.tab,.quick,.row-card,.icon-btn,.side-link,.chip,.seg button,.upcoming-item,.suggestion,.alert-item,.notif-item,.quick-grid a') : null;
    if (!t) return;
    var r = t.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var d = Math.max(r.width, r.height) * 1.05;
    var span = document.createElement('span');
    span.className = 'ripple';
    span.style.width = d + 'px'; span.style.height = d + 'px';
    span.style.left = (e.clientX - r.left - d / 2) + 'px';
    span.style.top = (e.clientY - r.top - d / 2) + 'px';
    t.classList.add('ripple-host');
    t.appendChild(span);
    setTimeout(function () { if (span.parentNode) span.parentNode.removeChild(span); }, 680);
  }, { passive: true });

  /* Les pastilles de compteur rebondissent quand leur valeur change */
  if (typeof S.updateBadges === 'function') {
    var origBadges = S.updateBadges;
    S.updateBadges = function () {
      var els = S.qsa('[data-badge]');
      var before = els.map(function (el) { return el.textContent; });
      var res = origBadges.apply(this, arguments);
      for (var i = 0; i < els.length; i++) {
        if (before[i] !== els[i].textContent && els[i].textContent && !S.motionOff()) {
          els[i].classList.remove('bump');
          void els[i].offsetWidth;
          els[i].classList.add('bump');
        }
      }
      return res;
    };
  }

  /* Confettis discrets à la création d’un compte */
  S.celebrate = function () {
    if (S.motionOff()) return;
    if (document.querySelector('.confetti-layer')) return;
    var colors = ['#34D399', '#10B981', '#6EE7B7', '#FBBF24', '#60A5FA', '#A78BFA', '#F472B6'];
    var layer = document.createElement('div');
    layer.className = 'confetti-layer'; layer.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 44; i++) {
      var bit = document.createElement('i');
      var angle = (Math.PI * 2 * i) / 44 + Math.random() * 0.3;
      var dist = 110 + Math.random() * 200;
      bit.style.background = colors[i % colors.length];
      bit.style.setProperty('--cx', Math.round(Math.cos(angle) * dist) + 'px');
      bit.style.setProperty('--cy', Math.round(Math.sin(angle) * dist - 80) + 'px');
      bit.style.setProperty('--cr', Math.round((Math.random() * 2 - 1) * 560) + 'deg');
      bit.style.setProperty('--cd', Math.round(760 + Math.random() * 520) + 'ms');
      bit.style.setProperty('--cl', Math.round(Math.random() * 120) + 'ms');
      if (i % 3 === 0) bit.style.borderRadius = '50%';
      layer.appendChild(bit);
    }
    document.body.appendChild(layer);
    setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1750);
  };
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.3 — corbeille, dépenses, graphique, lecture de tickets et actions multiples */
(function (S) {
  'use strict';
  var TRASH_DAYS = 30;
  S.purgeTrash = async function () {
    if (!Array.isArray(S.state.trash)) S.state.trash = [];
    var cutoff = Date.now() - TRASH_DAYS * 86400000; var keep = []; var removed = 0;
    for (var i = 0; i < S.state.trash.length; i++) {
      var d = S.state.trash[i];
      if (Number(d.deletedAt) && Number(d.deletedAt) < cutoff) { try { await S.deleteBlob(d.id); } catch (e) {} try { S.revokeDocURL(d.id); } catch (e2) {} removed += 1; }
      else keep.push(d);
    }
    if (removed) { S.state.trash = keep; S.save(); }
    return removed;
  };
  S.restoreTrashDoc = function (id) {
    if (!Array.isArray(S.state.trash)) return false;
    var d = S.state.trash.filter(function (x) { return x.id === id; })[0]; if (!d) return false;
    var meta = Object.assign({}, d); delete meta.deletedAt;
    S.state.trash = S.state.trash.filter(function (x) { return x.id !== id; });
    if (!S.state.documents.some(function (x) { return x.id === id; })) S.state.documents.unshift(meta);
    S.save(); return true;
  };
  S.emptyTrash = async function () {
    var list = Array.isArray(S.state.trash) ? S.state.trash.slice() : [];
    for (var i = 0; i < list.length; i++) { try { await S.deleteBlob(list[i].id); } catch (e) {} try { S.revokeDocURL(list[i].id); } catch (e2) {} }
    S.state.trash = []; S.save();
  };
  S.openTrashSheet = function () {
    S.purgeTrash().catch(function () {});
    var list = Array.isArray(S.state.trash) ? S.state.trash : [];
    var rows = list.length ? list.map(function (d) {
      var daysLeft = Math.max(0, TRASH_DAYS - Math.floor((Date.now() - (Number(d.deletedAt) || Date.now())) / 86400000));
      return '<div class="row-card" style="cursor:default"><span class="stat-ico ico-gray">' + S.icon('trash', 18) + '</span><div class="row-main"><div class="row-title">' + S.esc(d.name) + '</div><div class="row-sub">Supprimé · encore ' + daysLeft + ' jour' + (daysLeft > 1 ? 's' : '') + '</div></div><button type="button" class="btn btn-ghost btn-sm" data-action="restore-trash" data-id="' + S.esc(d.id) + '">Restaurer</button></div>';
    }).join('') : '<div class="empty" style="padding:24px 14px"><div class="empty-ico">' + S.icon('trash', 24) + '</div><h3>Corbeille vide</h3><p>Les documents supprimés restent ici 30 jours avant d’être effacés définitivement.</p></div>';
    var body = '<p class="small muted" style="margin-bottom:12px">Les documents supprimés sont conservés ' + TRASH_DAYS + ' jours sur cet appareil, puis effacés automatiquement.</p><div class="list">' + rows + '</div>' + (list.length ? '<button type="button" class="btn btn-danger btn-sm" style="margin-top:12px" data-action="empty-trash">Vider la corbeille</button>' : '');
    S.openSheet({ title: 'Corbeille', subtitle: 'Suppression réversible pendant 30 jours', body: body, onMount: function (wrap) {
      wrap.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-action]') : null; if (!b) return;
        var act = b.getAttribute('data-action');
        if (act === 'restore-trash') { S.restoreTrashDoc(b.getAttribute('data-id')); S.closeSheet(wrap); S.refresh(true); S.toast('Document restauré.'); }
        if (act === 'empty-trash') { S.emptyTrash().then(function () { S.closeSheet(wrap); S.refresh(true); S.toast('Corbeille vidée.'); }); }
      });
    } });
  };
  S.actions['open-trash'] = function () { S.openTrashSheet(); };
  S.bulkDeleteDocuments = async function (ids) { for (var i = 0; i < ids.length; i++) await S.deleteDocument(ids[i]); S.save(); };
  S.bulkClassifyDocuments = function (ids, category) { if (!S.DOC_CATEGORIES[category]) return 0; var n = 0; S.state.documents.forEach(function (d) { if (ids.indexOf(d.id) >= 0) { d.category = category; n += 1; } }); S.save(); return n; };

  /* Export CSV consolidé des dépenses (achats + paiements d’abonnements). */
  S.expensesRows = function () {
    var rows = [];
    (S.state.purchases || []).forEach(function (p) { rows.push({ date: p.date || '', type: 'Achat', name: p.name || '', category: p.category || 'Autre', store: p.store || '', amount: Number(p.amount) || 0, note: p.note || '' }); });
    (S.state.subscriptions || []).forEach(function (sub) { (sub.payments || []).forEach(function (pay) { rows.push({ date: pay.date || '', type: 'Abonnement', name: sub.name || '', category: sub.category || 'Autre', store: '', amount: Number(pay.amount) || 0, note: sub.name || '' }); }); });
    rows.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    return rows;
  };
  S.exportExpensesCSV = function () {
    var list = S.expensesRows(); if (!list.length) { S.toast('Aucune dépense à exporter.', 'error'); return null; }
    function cell(v) { var t = String(v == null ? '' : v); return /[";\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }
    var rows = [['Date', 'Type', 'Nom', 'Catégorie', 'Magasin', 'Montant', 'Note']];
    list.forEach(function (r) { rows.push([r.date, r.type, r.name, r.category, r.store, String(Math.round(r.amount * 100) / 100).replace('.', ','), r.note]); });
    var csv = '\uFEFF' + rows.map(function (r) { return r.map(cell).join(';'); }).join('\r\n');
    S.triggerDownload(new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'savely-depenses-' + S.todayISO() + '.csv');
    S.toast('Export CSV des dépenses téléchargé.');
    return list.length;
  };
  S.actions['export-expenses-csv'] = function () { S.exportExpensesCSV(); };

  /* Graphique SVG des dépenses par mois et par catégorie. */
  S.spendingSeries = function () {
    var now = new Date(); var months = []; var map = {};
    for (var i = 5; i >= 0; i--) { var d = new Date(now.getFullYear(), now.getMonth() - i, 1); var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); map[key] = { key: key, label: d.toLocaleDateString('fr-FR', { month: 'short' }), total: 0 }; months.push(map[key]); }
    S.expensesRows().forEach(function (r) { var k = String(r.date || '').slice(0, 7); if (map[k]) map[k].total += r.amount; });
    var cats = {}; S.expensesRows().forEach(function (r) { cats[r.category || 'Autre'] = (cats[r.category || 'Autre'] || 0) + r.amount; });
    var catList = Object.keys(cats).map(function (k) { return { name: k, total: cats[k] }; }).sort(function (a, b) { return b.total - a.total; }).slice(0, 5);
    return { months: months, categories: catList };
  };
  S.spendingChartHTML = function () {
    var data = S.spendingSeries(); var max = Math.max.apply(null, data.months.map(function (m) { return m.total; }).concat([1]));
    var bars = data.months.map(function (m, i) { var h = Math.max(4, Math.round((m.total / max) * 110)); var x = 16 + i * 62; return '<rect x="' + x + '" y="' + (130 - h) + '" width="38" height="' + h + '" rx="8" fill="#10B981"></rect><text x="' + (x + 19) + '" y="148" text-anchor="middle" font-size="10" fill="#9FB3AC">' + S.esc(m.label) + '</text><text x="' + (x + 19) + '" y="' + (123 - h) + '" text-anchor="middle" font-size="10" fill="#DCEBE5">' + (m.total ? Math.round(m.total) + ' €' : '') + '</text>'; }).join('');
    var cats = data.categories.length ? data.categories.map(function (c) { return '<span class="chip" style="cursor:default">' + S.esc(c.name) + ' · ' + S.money(c.total) + '</span>'; }).join('') : '<span class="small muted">Ajoute des achats ou des paiements pour voir la répartition.</span>';
    return '<section class="panel" aria-label="Dépenses des six derniers mois"><div class="panel-head"><div class="panel-title">' + S.icon('trend', 18) + ' Dépenses des 6 derniers mois</div></div><svg viewBox="0 0 392 155" role="img" aria-label="Graphique des dépenses mensuelles" style="width:100%;height:auto;display:block">' + bars + '</svg><div class="chips" style="margin-top:10px">' + cats + '</div></section>';
  };

  /* SAVELY 4.6 — lecture réelle des tickets et factures (PDF texte ou OCR local Tesseract.js) */
  var ocrLibPromise = null;
  S.ensureOcrLib = function () {
    if (window.Tesseract && typeof window.Tesseract.createWorker === 'function') return Promise.resolve(window.Tesseract);
    if (ocrLibPromise) return ocrLibPromise;
    ocrLibPromise = new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = new URL('./assets/vendor/tesseract.min.js?v=4.8.7', document.baseURI).href;
      sc.async = true;
      sc.onload = function () {
        if (window.Tesseract && typeof window.Tesseract.createWorker === 'function') resolve(window.Tesseract);
        else { ocrLibPromise = null; reject(new Error('Le moteur OCR local n’a pas pu démarrer.')); }
      };
      sc.onerror = function () { ocrLibPromise = null; reject(new Error('Impossible de charger le moteur OCR local. Vérifie ta connexion puis réessaie.')); };
      document.head.appendChild(sc);
    });
    return ocrLibPromise;
  };
  S._ocrWorkerPromise = null;
  S.ocrImageText = async function (source, onProgress) {
    var lib = await S.ensureOcrLib();
    if (!S._ocrWorkerPromise) {
      var workerPath = new URL('./assets/vendor/tesseract-worker.min.js?v=4.8.7', document.baseURI).href;
      var corePath = new URL('./assets/vendor/', document.baseURI).href;
      var langPath = new URL('./assets/vendor/tessdata', document.baseURI).href;
      S._ocrWorkerPromise = lib.createWorker('fra+eng', 1, {
        workerPath: workerPath,
        corePath: corePath,
        langPath: langPath,
        logger: function (m) { if (typeof S._ocrProgress === 'function') { try { S._ocrProgress(m); } catch (e) {} } }
      }).catch(function (err) { S._ocrWorkerPromise = null; throw err; });
    }
    var worker = await S._ocrWorkerPromise;
    var out = await worker.recognize(source);
    var txt = (out && out.data && out.data.text) ? out.data.text : String(out || '');
    var conf = out && out.data && typeof out.data.confidence === 'number' ? out.data.confidence : 0;
    return { text: txt, confidence: conf };
  };
  S.prepareOcrImage = async function (file) {
    try {
      if (!file || typeof createImageBitmap !== 'function') return file;
      var bmp = await createImageBitmap(file);
      var max = 2200;
      var scale = Math.min(1, max / Math.max(bmp.width || 1, bmp.height || 1));
      if (scale >= 0.98) { if (bmp.close) bmp.close(); return file; }
      var w = Math.max(1, Math.round(bmp.width * scale));
      var h = Math.max(1, Math.round(bmp.height * scale));
      var canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
      var ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(bmp, 0, 0, w, h);
      if (bmp.close) bmp.close();
      var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, 'image/jpeg', 0.92); });
      return blob || file;
    } catch (e) { return file; }
  };
  S.extractTicketText = async function (file, onProgress) {
    if (!file) throw new Error('Aucun fichier sélectionné.');
    var isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
    if (isPdf) {
      var lib = await S.ensurePdfLib();
      var data = new Uint8Array(await file.arrayBuffer());
      var pdf = await lib.getDocument({ data: data, isEvalSupported: false }).promise;
      var out = [];
      for (var n = 1; n <= Math.min(pdf.numPages, 3); n++) {
        var page = await pdf.getPage(n);
        var tc = await page.getTextContent();
        out.push((tc.items || []).map(function (it) { return it.str || ''; }).join(' '));
      }
      var pdfText = out.join('\n');
      if (pdfText.replace(/\s+/g, '').length >= 12) return { text: pdfText, confidence: 100, kind: 'pdf-text' };
      /* PDF scanné sans texte : rendu de la première page puis OCR local. */
      var first = await pdf.getPage(1);
      var viewport = first.getViewport({ scale: 2 });
      var canvas = document.createElement('canvas'); canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
      var ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      await first.render({ canvasContext: ctx, viewport: viewport }).promise;
      var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, 'image/png'); });
      if (!blob) throw new Error('Impossible de préparer la page du PDF pour la lecture.');
      var resPdf = await S.ocrImageText(blob, onProgress);
      if (!resPdf.text || resPdf.text.replace(/\s+/g, '').length < 3) throw new Error('Aucun texte lisible dans ce PDF. Vérifie que la page est bien nette.');
      return { text: resPdf.text, confidence: resPdf.confidence, kind: 'ocr-pdf' };
    }
    var img = file;
    if (typeof S.isHeicFile === 'function' && S.isHeicFile(file)) img = await S.convertHeicFile(file);
    img = await S.prepareOcrImage(img);
    var res = await S.ocrImageText(img, onProgress);
    if (!res.text || res.text.replace(/\s+/g, '').length < 3) throw new Error('Aucun texte lisible détecté. Reprends la photo bien à plat, avec plus de lumière, puis réessaie.');
    return { text: res.text, confidence: res.confidence, kind: 'ocr-image' };
  };
  S.parseTicketText = function (text, confidence) {
    var lines = String(text || '').split(/\r?\n/).map(function (l) { return l.replace(/[ \t]+/g, ' ').trim(); }).filter(Boolean);
    var amount = null; var date = null; var store = '';
    var badStore = /^(ticket|re[cç]u|facture|bon de commande|duplicata|merci|bienvenue|caisse|original|client|date|heure|tel|t[ée]l[ée]phone|www\.|https?:)/i;
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (!store && l.length >= 3 && l.length <= 90 && /[A-Za-zÀ-ÖØ-öø-ÿ]{3}/.test(l) && !/^\d+[\d\s.,\/-]*$/.test(l) && !badStore.test(l)) store = l.slice(0, 80);
    }
    var candidates = [];
    for (var j = 0; j < lines.length; j++) {
      var line = lines[j]; var low = line.toLowerCase();
      var totalMatch = line.match(/(?:total|montant|ttc|à payer|a payer|net a payer|net à payer|pay[ée])\D{0,24}(\d{1,4}[.,]\d{2})/i);
      if (totalMatch) { candidates.push({ value: S.normAmount(totalMatch[1]), score: 3, idx: j }); continue; }
      var curMatch = line.match(/(\d{1,4}[.,]\d{2})\s*(?:€|eur)\b/i);
      if (curMatch) { var score = /total|ttc|payer|montant/i.test(low) ? 3 : 1; candidates.push({ value: S.normAmount(curMatch[1]), score: score, idx: j }); }
    }
    candidates = candidates.filter(function (c) { return c.value !== null && isFinite(c.value) && c.value >= 0; });
    if (candidates.length) {
      candidates.sort(function (a, b) { return (b.score - a.score) || (b.idx - a.idx); });
      amount = candidates[0].value;
    }
    for (var k = 0; k < lines.length && !date; k++) {
      var m = lines[k].match(/\b(\d{1,2})\s*[\/.-]\s*(\d{1,2})\s*[\/.-]\s*(20\d{2}|\d{2})\b/);
      if (m) {
        var dd = Number(m[1]), mm = Number(m[2]), yy = Number(m[3]); if (yy < 100) yy += 2000;
        if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31 && yy >= 2000 && yy <= 2100) {
          var dt = new Date(yy, mm - 1, dd);
          if (dt.getFullYear() === yy && dt.getMonth() === mm - 1 && dt.getDate() === dd) date = yy + '-' + String(mm).padStart(2, '0') + '-' + String(dd).padStart(2, '0');
        }
      } else {
        var iso = lines[k].match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
        if (iso) {
          var y2 = Number(iso[1]), m2 = Number(iso[2]), d2 = Number(iso[3]);
          if (m2 >= 1 && m2 <= 12 && d2 >= 1 && d2 <= 31) date = iso[0];
        }
      }
    }
    if (!store && lines.length) store = lines[0].slice(0, 80);
    return { store: store, date: date, amount: amount, text: text, lines: lines.length, confidence: Math.round(Number(confidence) || 0) };
  };
  S.ocrTicket = async function (file, onProgress) {
    var extracted = await S.extractTicketText(file, onProgress);
    return S.parseTicketText(extracted.text, extracted.confidence);
  };
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.4 — compte serveur sécurisé et page Aide IA (Workers AI) */
(function (S) {
  'use strict';
  S.SERVER_SESSION_KEY = 'savely:serverSession:v1';
  S.loadServerSession = function () {
    try {
      var raw = localStorage.getItem(S.SERVER_SESSION_KEY) || sessionStorage.getItem(S.SERVER_SESSION_KEY);
      if (raw && !localStorage.getItem(S.SERVER_SESSION_KEY)) localStorage.setItem(S.SERVER_SESSION_KEY, raw);
      var obj = raw ? JSON.parse(raw) : null; return obj && obj.token ? obj : null;
    } catch (e) { return null; }
  };
  S.serverSession = S.loadServerSession();
  S.saveServerSession = function (obj) {
    S.serverSession = obj || null;
    try { if (obj) localStorage.setItem(S.SERVER_SESSION_KEY, JSON.stringify(obj)); else localStorage.removeItem(S.SERVER_SESSION_KEY); } catch (e) {}
    try { sessionStorage.removeItem(S.SERVER_SESSION_KEY); } catch (eOld2) {}
  };
  S.serverGoogleSync = async function (credential) {
    if (!credential) return null;
    var res = await fetch(S.VERIFY_ENDPOINT + '/account/google', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ credential: credential }) });
    var data = null; try { data = await res.json(); } catch (e) {}
    if (!res.ok || !data || !data.ok || !data.token) throw new Error((data && data.message) || 'Synchronisation du compte serveur impossible.');
    S.saveServerSession({ token: data.token, account: data.account });
    return data.account;
  };
  S.serverLogout = function () {
    var sess = S.serverSession;
    S.saveServerSession(null);
    if (!sess || !sess.token) return;
    try {
      fetch(S.VERIFY_ENDPOINT + '/account/logout', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sess.token }, body: '{}' }).catch(function () {});
    } catch (e) {}
  };

  S.PAGES = S.PAGES || {};
  S.PAGES.ai = {
    html: function () {
      var sess = S.serverSession;
      var acc = sess && sess.account ? sess.account : null;
      var badge = acc && acc.role === 'admin' ? '<span class="badge badge-green">Administrateur</span>' : '';
      var accountLine = acc ? '<div class="sum-pill"><span>Compte serveur</span><strong>' + S.esc(acc.email || '') + '</strong> ' + badge + '</div>' : '<div class="sum-pill"><span>Compte serveur</span><strong>Non synchronisé</strong></div>';
      var html = '<div class="page-head"><div><div class="eyebrow">Assistant SAVELY</div><h1 class="page-title">Aide IA</h1><p class="page-sub">Pose tes questions sur tes abonnements, ton budget, tes achats, tes garanties ou tes retours. Les réponses passent par un serveur sécurisé : aucune clé API n’est exposée dans ton navigateur.</p></div></div>';
      html += '<div class="pill-row">' + accountLine + '<div class="sum-pill"><span>Service</span><strong>Cloudflare Workers AI</strong></div></div>';
      html += S.pageExtras('ai');
      html += '<section class="panel" id="aiAvailability" aria-label="Disponibilité de l’assistant IA" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><div style="font-weight:800"><span id="aiAvailDot" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#f59e0b;margin-right:8px"></span><span id="aiAvailText">Vérification de l’IA…</span></div><div id="aiAvailSub" class="small muted" style="margin-top:4px">Contrôle de la connexion au serveur SAVELY.</div></div><button type="button" id="aiTestBtn" class="btn btn-soft btn-sm">Tester l’IA</button></section>';
      html += '<section class="panel" aria-label="Conversation avec l’assistant SAVELY"><div id="aiMessages" role="log" aria-live="polite" aria-label="Messages de l’assistant" style="display:flex;flex-direction:column;gap:10px;min-height:140px;margin-bottom:14px"><div class="small muted">Bonjour ! Je suis l’assistant d’aide SAVELY. Je ne vois pas tes données locales : décris simplement ta situation et je te réponds.</div></div>' +
        '<form id="aiForm" novalidate><div class="field"><label for="aiInput">Ton message</label><textarea id="aiInput" class="input" rows="3" maxlength="1500" placeholder="Ex. Comment repérer un abonnement que je n’utilise plus ?" style="min-height:86px;resize:vertical"></textarea></div><div class="action-row" style="margin-top:10px"><button type="submit" id="aiSend" class="btn btn-primary">' + S.icon('info', 16) + ' Envoyer</button><button type="button" id="aiClear" class="btn btn-ghost">Effacer</button></div></form>' +
        '<p class="tiny muted" style="margin-top:10px;line-height:1.55">Les réponses sont générées automatiquement et peuvent contenir des erreurs. Ne communique jamais de mot de passe, de numéro de carte bancaire ni de secret.</p></section>';
      html += '<section class="panel" aria-label="Synchronisation automatique" style="margin-top:14px"><div class="panel-head"><div class="panel-title">' + S.icon('repeat', 18) + ' Synchronisation automatique</div></div>' +
        '<p class="small muted" style="line-height:1.55;margin-bottom:10px">Tes abonnements, achats, garanties, retours, promotions, notifications et préférences sont synchronisés automatiquement avec ton compte serveur sécurisé (Cloudflare KV) et retrouvés sur tes autres appareils.</p>' +
        '<div class="action-row"><button type="button" id="syncEnableBtn" class="btn btn-soft btn-sm" disabled>Synchronisation en attente…</button><button type="button" id="syncNowBtn" class="btn btn-ghost btn-sm">' + S.icon('repeat', 15) + ' Synchroniser maintenant</button></div><div id="syncStatus" class="small muted" style="margin-top:9px"></div></section>';
      html += '<section class="panel" id="mailInvoicesPanel" aria-label="Factures par e-mail" style="margin-top:14px"><div class="panel-head"><div class="panel-title">' + S.icon('file-text', 18) + ' Factures depuis mes e-mails</div></div>' +
        '<p class="small muted" style="line-height:1.55;margin-bottom:10px">La lecture automatique de ta boîte mail reste <strong>désactivée sans ton accord</strong>. Dépose un fichier <strong>.eml</strong>, <strong>.txt</strong> ou <strong>.html</strong>, ou colle le texte d’un e-mail : l’analyse se lance automatiquement. Les factures détectées sont préremplies (nom, commerçant, montant, date, catégorie) et rien n’est ajouté avant ta confirmation.</p>' +
        '<div class="field"><label for="mailScanFile">Fichier e-mail <span class="opt">facultatif</span></label><input id="mailScanFile" class="input" type="file" accept=".eml,.txt,.html,.htm,message/rfc822,text/plain,text/html"></div>' +
        '<div class="field" style="margin-top:8px"><label for="mailScanText">Ou colle le texte de l’e-mail</label><textarea id="mailScanText" class="input" rows="3" placeholder="Colle ici l’e-mail de facture : l’analyse démarre automatiquement." style="min-height:76px"></textarea></div>' +
        '<div class="action-row" style="margin-top:9px"><button type="button" id="mailScanBtn" class="btn btn-primary btn-sm">' + S.icon('search', 15) + ' Analyser le texte</button><button type="button" id="gmailConnectBtn" class="btn btn-soft btn-sm">' + S.icon('mail', 15) + ' Lire ma boîte Gmail</button></div><div id="gmProgress" class="gmail-progress" role="progressbar" aria-label="Progression du scan Gmail" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" hidden><div id="gmProgressBar" class="gmail-progress-bar"></div></div><div id="gmStatus" class="small muted" style="margin-top:8px">Gmail : connexion avec ton autorisation Google (lecture seule). Apple/iCloud : Apple n’autorise pas un site à lire iCloud Mail ; sur iPhone, copie l’e-mail ou importe le fichier .eml ci-dessus.</div><div id="mailScanResults" class="small" style="margin-top:10px"></div></section>';
      if (acc && acc.role === 'admin') {
        html += '<section class="panel admin-panel" id="adminSection" aria-label="Administration SAVELY" style="margin-top:14px">' +
          '<div class="admin-head">' +
            '<div><div class="admin-eyebrow">' + S.icon('shield', 14) + ' Espace administrateur</div><div class="panel-title" style="font-size:19px;margin-top:4px">Administration SAVELY</div><p class="small muted" style="margin-top:5px;line-height:1.5">Vue en temps réel des comptes, de la synchronisation et des rappels. Accès réservé à l’administrateur.</p></div>' +
            '<span id="adminServerBadge" class="badge badge-gray">Connexion…</span>' +
          '</div>' +
          '<div id="adminStats" class="admin-kpis" aria-live="polite">' +
            '<div class="admin-kpi"><span class="admin-kpi-ico ico-emerald">' + S.icon('user', 18) + '</span><div><span class="admin-kpi-label">Comptes</span><strong class="admin-kpi-value">—</strong></div></div>' +
            '<div class="admin-kpi"><span class="admin-kpi-ico ico-blue">' + S.icon('trend', 18) + '</span><div><span class="admin-kpi-label">Actifs 30 j</span><strong class="admin-kpi-value">—</strong></div></div>' +
            '<div class="admin-kpi"><span class="admin-kpi-ico ico-violet">' + S.icon('cloud', 18) + '</span><div><span class="admin-kpi-label">Synchronisés</span><strong class="admin-kpi-value">—</strong></div></div>' +
            '<div class="admin-kpi"><span class="admin-kpi-ico ico-amber">' + S.icon('repeat', 18) + '</span><div><span class="admin-kpi-label">Abonnements suivis</span><strong class="admin-kpi-value">—</strong></div></div>' +
          '</div>' +
          '<div id="adminHealthLine" class="admin-healthline small muted" style="margin-top:10px">Chargement de l’état du serveur…</div>' +
          '<div class="admin-toolbar">' +
            '<div class="admin-search">' + S.icon('search', 16) + '<input id="adminSearch" type="search" class="input" placeholder="Rechercher un nom ou un e-mail" aria-label="Rechercher un compte" autocomplete="off"></div>' +
            '<div class="admin-actions"><button type="button" id="adminRefresh" class="btn btn-soft btn-sm">' + S.icon('repeat', 15) + ' Actualiser</button><button type="button" id="adminExport" class="btn btn-ghost btn-sm">' + S.icon('download', 15) + ' CSV</button></div>' +
          '</div>' +
          '<div id="adminFilters" class="admin-chips" role="group" aria-label="Filtrer les comptes">' +
            '<button type="button" class="admin-chip active" data-admin-filter="all" aria-pressed="true">Tous <span id="adminCountAll">0</span></button>' +
            '<button type="button" class="admin-chip" data-admin-filter="active" aria-pressed="false">Actifs</button>' +
            '<button type="button" class="admin-chip" data-admin-filter="synced" aria-pressed="false">Synchronisés</button>' +
            '<button type="button" class="admin-chip" data-admin-filter="google" aria-pressed="false">Google</button>' +
            '<button type="button" class="admin-chip" data-admin-filter="disabled" aria-pressed="false">Suspendus</button>' +
          '</div>' +
          '<div id="adminAlert" class="admin-alert" role="status" aria-live="polite" hidden></div>' +
          '<div id="adminUsers" class="admin-users" style="margin-top:10px"><div class="admin-skel"></div><div class="admin-skel"></div><div class="admin-skel"></div></div>' +
          '<div class="admin-audit-wrap"><div class="admin-subhead">' + S.icon('clock', 15) + ' Activité récente</div><div id="adminAudit" class="small muted">Chargement…</div></div>' +
        '</section>';
      }
      return html;
    },
    mount: function (view) {
      if (S.googleConfigured && S.googleConfigured() && S.loadGoogleIdentity) { try { S.loadGoogleIdentity().catch(function () {}); } catch (e) {} }
      var form = view.querySelector('#aiForm'); var input = view.querySelector('#aiInput'); var box = view.querySelector('#aiMessages'); var send = view.querySelector('#aiSend'); var clear = view.querySelector('#aiClear');
      if (!form || !box) return;
      var aiDot = view.querySelector('#aiAvailDot'), aiTxt = view.querySelector('#aiAvailText'), aiSub = view.querySelector('#aiAvailSub'), aiTest = view.querySelector('#aiTestBtn');
      function setAiState(state, txt, sub) {
        if (aiTxt) aiTxt.textContent = txt;
        if (aiSub) aiSub.textContent = sub || '';
        if (aiDot) aiDot.style.background = state === 'ok' ? '#10B981' : (state === 'checking' ? '#f59e0b' : '#ef4444');
      }
      async function checkAi(auto) {
        if (!navigator.onLine) { setAiState('down', 'IA indisponible — hors connexion', 'Reconnecte-toi à Internet pour utiliser l’assistant.'); return false; }
        if (auto) setAiState('checking', 'Vérification de l’IA…', 'Connexion au serveur SAVELY.');
        try {
          var r = await fetch(S.VERIFY_ENDPOINT + '/health', { cache: 'no-store' }); var d = await r.json();
          if (!r.ok || !d.ok) throw new Error('Serveur indisponible');
          setAiState('ok', 'IA disponible', 'Serveur connecté · réponses générées côté serveur sécurisé.');
          return true;
        } catch (e) { setAiState('down', 'IA indisponible', 'Le serveur SAVELY ne répond pas ou la connexion est coupée.'); return false; }
      }
      checkAi(true);
      window.addEventListener('online', function () { checkAi(true); });
      window.addEventListener('offline', function () { setAiState('down', 'IA indisponible — hors connexion', 'Reconnecte-toi à Internet pour utiliser l’assistant.'); });
      if (aiTest) aiTest.addEventListener('click', async function () {
        aiTest.disabled = true; setAiState('checking', 'Test de l’IA en cours…', 'Envoi d’une demande test au serveur.');
        try {
          var headers = { 'Content-Type': 'application/json' }; if (S.serverSession && S.serverSession.token) headers.Authorization = 'Bearer ' + S.serverSession.token;
          var res = await fetch(S.VERIFY_ENDPOINT + '/ai/chat', { method: 'POST', headers: headers, body: JSON.stringify({ messages: [{ role: 'user', content: 'Réponds uniquement par OK.' }] }) });
          var data = null; try { data = await res.json(); } catch (e) {}
          if (!res.ok || !data || !data.ok) throw new Error((data && data.message) || 'Réponse invalide.');
          setAiState('ok', 'IA disponible — test réussi', 'Réponse reçue du serveur : ' + String(data.answer || '').slice(0, 80));
        } catch (err) { setAiState('down', 'IA indisponible', (err && err.message) ? err.message : 'Le test a échoué.'); }
        aiTest.disabled = false;
      });
      var history = [];
      function bubble(role, text) {
        var el = document.createElement('div');
        el.setAttribute('data-role', role);
        el.style.cssText = 'max-width:92%;padding:10px 12px;border-radius:14px;line-height:1.55;white-space:pre-wrap;word-break:break-word;' + (role === 'user' ? 'align-self:flex-end;background:#10B981;color:#04110C;font-weight:600;' : 'align-self:flex-start;background:rgba(255,255,255,.07);color:#EAF4F0;border:1px solid rgba(255,255,255,.08);');
        el.textContent = text;
        box.appendChild(el); box.scrollIntoView({ block: 'nearest' });
      }
      form.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        var text = input.value.trim(); if (!text || send.disabled) return;
        bubble('user', text); input.value = ''; history.push({ role: 'user', content: text });
        if (history.length > 12) history = history.slice(-12);
        send.disabled = true; var old = send.innerHTML; send.innerHTML = '<span class="spinner"></span> Réflexion…';
        try {
          var headers = { 'Content-Type': 'application/json' };
          if (S.serverSession && S.serverSession.token) headers['Authorization'] = 'Bearer ' + S.serverSession.token;
          var res = await fetch(S.VERIFY_ENDPOINT + '/ai/chat', { method: 'POST', headers: headers, body: JSON.stringify({ messages: history }) });
          var data = null; try { data = await res.json(); } catch (e) {}
          if (!res.ok || !data || !data.ok) throw new Error((data && data.message) || 'L’assistant est momentanément indisponible.');
          bubble('assistant', data.answer); history.push({ role: 'assistant', content: data.answer });
        } catch (err) { bubble('assistant', err && err.message ? err.message : 'L’assistant est momentanément indisponible.'); }
        send.disabled = false; send.innerHTML = old;
      });
      if (clear) clear.addEventListener('click', function () { history = []; box.innerHTML = '<div class="small muted">Conversation effacée. Pose une nouvelle question.</div>'; input.focus(); });
      var syncEnableBtn = view.querySelector('#syncEnableBtn'), syncNowBtn = view.querySelector('#syncNowBtn'), syncStatus = view.querySelector('#syncStatus');
      function refreshSyncUI() {
        if (!syncStatus) return;
        if (typeof S.updateSyncUI === 'function') { S.updateSyncUI(); return; }
        var mail = (S.serverSession && S.serverSession.account && S.serverSession.account.email) || (S.serverSession && S.serverSession.email) || 'ton compte';
        if (!S.serverSession) syncStatus.textContent = 'Connecte-toi avec Google pour activer la synchronisation automatique.';
        else syncStatus.textContent = 'Synchronisation automatique activée pour ' + mail + ' — toutes tes données sont enregistrées et retrouvées sur tes appareils.';
      }
      refreshSyncUI();
      if (syncEnableBtn) syncEnableBtn.addEventListener('click', function () { if (typeof S.handleSyncAction === 'function') S.handleSyncAction(syncEnableBtn); });
      if (syncNowBtn) syncNowBtn.addEventListener('click', function () { if (typeof S.handleSyncAction === 'function') S.handleSyncAction(syncNowBtn); });
      var mailFile = view.querySelector('#mailScanFile'), mailText = view.querySelector('#mailScanText'), mailBtn = view.querySelector('#mailScanBtn'), mailOut = view.querySelector('#mailScanResults');
      var mailTimer = null, mailCandidates = [], mailEntries = [];
      function mailAddable(c) { return !S.invoiceCandidateDuplicate(c); }
      function renderInvoiceCandidates(list, auto) {
        if (!mailOut) return; mailOut.textContent = ''; mailCandidates = (list || []).slice(); mailEntries = [];
        if (!mailCandidates.length) {
          if (!auto || (mailText && mailText.value.trim().length >= 25)) mailOut.textContent = 'Aucune facture détectée. Vérifie que l’e-mail contient un montant et le mot facture, reçu, paiement ou commande.';
          return;
        }
        var note = document.createElement('div'); note.className = 'small muted'; note.style.marginBottom = '8px';
        note.textContent = mailCandidates.length + ' facture' + (mailCandidates.length > 1 ? 's' : '') + ' détectée' + (mailCandidates.length > 1 ? 's' : '') + ' · nom, commerçant, montant, date et catégorie sont préremplis. Les factures marquées « Abonnement probable » peuvent aussi créer un abonnement. Rien n’est ajouté sans ta confirmation.';
        mailOut.appendChild(note);
        var bulk = null;
        function updateBulk() {
          if (!bulk) return;
          var n = mailEntries.filter(function (e) { return !e.skipped && !e.added && mailOut.contains(e.card); }).length;
          bulk.disabled = !n;
          bulk.textContent = n > 1 ? 'Tout ajouter (' + n + ')' : 'Ajouter la facture';
          if (!n) bulk.textContent = 'Factures traitées';
        }
        function markDuplicate(e) {
          e.added = true; e.addBtn.disabled = true; e.addBtn.textContent = 'Déjà enregistré ✓';
          if (e.dupBadge) { e.dupBadge.hidden = false; }
        }
        function addEntry(e) {
          if (e.added || e.skipped) return false;
          if (S.invoiceCandidateDuplicate(e.c)) { markDuplicate(e); updateBulk(); return false; }
          var ok = S.addInvoiceCandidate(e.c);
          if (ok) { e.added = true; e.addBtn.disabled = true; e.addBtn.textContent = 'Ajouté ✓'; if (S.toast) S.toast('Achat ajouté — catégorie et date préremplies.'); }
          else { markDuplicate(e); }
          updateBulk();
          return ok;
        }
        var duplicates = mailCandidates.filter(function (c) { return !mailAddable(c); }).length;
        if (mailCandidates.length > 1 || duplicates < mailCandidates.length) {
          bulk = document.createElement('button'); bulk.type = 'button'; bulk.className = 'btn btn-primary btn-sm'; bulk.style.marginBottom = '10px';
          bulk.addEventListener('click', function () {
            var added = 0;
            mailEntries.forEach(function (e) { if (!e.skipped && !e.added && mailOut.contains(e.card) && addEntry(e)) added += 1; });
            if (added) S.toast(added + ' ' + S.plural(added, 'achat ajouté', 'achats ajoutés') + ' depuis les factures.');
            else S.toast('Ces factures sont déjà enregistrées dans tes achats.');
          });
          mailOut.appendChild(bulk);
        }
        mailCandidates.forEach(function (c) {
          var card = document.createElement('div'); card.className = 'mail-inv-card'; card.style.cssText = 'padding:11px;border:1px solid rgba(255,255,255,.09);border-radius:14px;margin-bottom:8px';
          var title = document.createElement('div'); title.style.fontWeight = '700'; title.textContent = c.name; card.appendChild(title);
          var meta = document.createElement('div'); meta.className = 'small muted'; meta.style.margin = '4px 0 7px';
          meta.textContent = c.store + ' · ' + Number(c.amount || 0).toFixed(2).replace('.', ',') + ' € · ' + S.fmtDate(c.date) + ' · ' + (c.category || 'Autre');
          card.appendChild(meta);
          var badges = document.createElement('div'); badges.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px';
          var catBadge = document.createElement('span'); catBadge.className = 'badge badge-green'; catBadge.textContent = c.category || 'Autre'; badges.appendChild(catBadge);
          if (c.isSubscription) { var subBadge = document.createElement('span'); subBadge.className = 'badge badge-blue'; subBadge.textContent = 'Abonnement probable'; badges.appendChild(subBadge); }
          var dupBadge = document.createElement('span'); dupBadge.className = 'badge badge-gray'; dupBadge.textContent = 'Déjà enregistré'; dupBadge.hidden = mailAddable(c); badges.appendChild(dupBadge);
          card.appendChild(badges);
          var actions = document.createElement('div'); actions.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center';
          var add = document.createElement('button'); add.type = 'button'; add.className = 'btn btn-primary btn-sm'; add.textContent = mailAddable(c) ? 'Oui, ajouter' : 'Déjà enregistré ✓'; add.disabled = !mailAddable(c);
          var entry = { c: c, card: card, addBtn: add, dupBadge: dupBadge, added: false, skipped: false };
          add.addEventListener('click', function () { addEntry(entry); });
          actions.appendChild(add);
          if (c.isSubscription) {
            var subBtn = document.createElement('button'); subBtn.type = 'button'; subBtn.className = 'btn btn-soft btn-sm'; subBtn.setAttribute('data-sub-action', '1');
            var subExists = S.invoiceSubscriptionDuplicate(c);
            subBtn.textContent = subExists ? 'Abonnement déjà suivi ✓' : 'Créer l’abonnement';
            subBtn.disabled = subExists;
            subBtn.addEventListener('click', function () {
              if (S.addSubscriptionCandidate(c)) {
                subBtn.disabled = true; subBtn.textContent = 'Abonnement ajouté ✓';
                S.toast('Abonnement ajouté — vérifie sa fréquence et sa prochaine échéance.');
              } else { subBtn.disabled = true; subBtn.textContent = 'Abonnement déjà suivi ✓'; }
            });
            actions.appendChild(subBtn);
          }
          var skip = document.createElement('button'); skip.type = 'button'; skip.className = 'btn btn-ghost btn-sm'; skip.textContent = 'Non'; skip.addEventListener('click', function () { entry.skipped = true; card.remove(); updateBulk(); }); actions.appendChild(skip);
          card.appendChild(actions);
          mailOut.appendChild(card); mailEntries.push(entry);
          if (!mailAddable(c)) entry.added = true;
        });
        updateBulk();
      }
      function analyzeMail(auto) {
        if (!mailOut || !mailText) return;
        var text = mailText.value.trim();
        if (!text) { if (!auto) S.toast('Colle un texte ou choisis un fichier.', 'error'); mailOut.textContent = ''; return; }
        renderInvoiceCandidates(S.parseInvoiceEmail(text), auto);
      }
      if (mailFile) mailFile.addEventListener('change', async function () {
        var f = mailFile.files && mailFile.files[0]; if (!f) return;
        if (f.size > 2 * 1024 * 1024) { S.toast('Fichier trop volumineux (2 Mo max).', 'error'); mailFile.value = ''; return; }
        try { var rawMail = await f.text(); mailText.value = S.emailToText(rawMail); analyzeMail(true); S.toast('Fichier analysé automatiquement.'); } catch (e) { S.toast('Lecture du fichier impossible.', 'error'); }
      });
      if (mailText) {
        mailText.addEventListener('input', function () { clearTimeout(mailTimer); mailTimer = setTimeout(function () { if (mailText.value.trim().length >= 8) analyzeMail(true); }, 420); });
        mailText.addEventListener('paste', function () { clearTimeout(mailTimer); mailTimer = setTimeout(function () { if (mailText.value.trim().length >= 8) analyzeMail(true); }, 80); });
      }
      if (mailBtn) mailBtn.addEventListener('click', function () { clearTimeout(mailTimer); analyzeMail(false); });
      var gmailBtn = view.querySelector('#gmailConnectBtn'), gmStatus = view.querySelector('#gmStatus');
      var gmProgress = view.querySelector('#gmProgress'), gmProgressBar = view.querySelector('#gmProgressBar');
      function setGmailProgress(pct, mode) {
        if (!gmProgress || !gmProgressBar) return;
        gmProgress.hidden = false;
        gmProgress.classList.toggle('is-indeterminate', mode === 'indeterminate');
        gmProgress.classList.toggle('is-done', mode === 'done');
        if (mode === 'indeterminate') {
          gmProgress.removeAttribute('aria-valuenow');
          gmProgressBar.style.width = '';
        } else {
          var p = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
          gmProgress.setAttribute('aria-valuenow', String(p));
          gmProgressBar.style.width = p + '%';
        }
      }
      function gmailQpDecode(value, charset) {
        var raw;
        try { raw = new TextEncoder().encode(String(value || '')); } catch (e) { raw = null; }
        if (!raw) return String(value || '');
        var bytes = [];
        for (var i = 0; i < raw.length; i++) {
          if (raw[i] === 61) {
            if (raw[i + 1] === 10) { i++; continue; }
            if (raw[i + 1] === 13 && raw[i + 2] === 10) { i += 2; continue; }
            var hx = String.fromCharCode(raw[i + 1] || 0) + String.fromCharCode(raw[i + 2] || 0);
            if (/^[0-9A-Fa-f]{2}$/.test(hx)) { bytes.push(parseInt(hx, 16)); i += 2; continue; }
          }
          bytes.push(raw[i]);
        }
        try { return new TextDecoder(charset || 'utf-8').decode(new Uint8Array(bytes)); }
        catch (e2) { try { return new TextDecoder('utf-8').decode(new Uint8Array(bytes)); } catch (e3) { return String(value || ''); } }
      }
      function gmailText(data, charset, transferEncoding) {
        try {
          var b = String(data || '').replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
          var bin = atob(b), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          var cs = String(charset || 'utf-8').replace(/["']/g, '').trim() || 'utf-8', out;
          try { out = new TextDecoder(cs).decode(arr); } catch (e) { out = new TextDecoder('utf-8').decode(arr); }
          var cte = String(transferEncoding || '').toLowerCase();
          if (cte.indexOf('quoted-printable') >= 0 && /(?:=\r?\n|=[0-9A-Fa-f]{2})/.test(out)) out = gmailQpDecode(out, cs);
          return out;
        } catch (e2) { return ''; }
      }
      function gmailApiError(res, data) {
        var raw = (data && data.error && data.error.message) || '';
        var low = raw.toLowerCase();
        var msg = raw || 'Accès Gmail refusé.';
        if (res.status === 401) msg = 'Session Google expirée. Reconnexion nécessaire.';
        else if (res.status === 403) {
          if (/has not been used|disabled|not been enabled/.test(low)) msg = 'L’API Gmail n’est pas activée dans le projet Google Cloud. Ouvre https://console.cloud.google.com/apis/library/gmail.googleapis.com?project=106553956966 puis clique sur Activer.';
          else if (/insufficient|scope|permission/.test(low)) msg = 'L’autorisation Gmail est insuffisante. Relance et coche l’accès en lecture.';
          else msg = 'Google refuse l’accès à Gmail : ' + raw;
        } else if (res.status === 429) msg = 'Gmail limite temporairement les requêtes. Réessaie dans une minute.';
        var err = new Error(msg); err.gmailStatus = res.status; return err;
      }
      S.readGmailInvoices = async function (accessToken, onProgress) {
        var h = { Authorization: 'Bearer ' + accessToken };
        async function gfetch(url, opts) {
          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 20000) : null;
          try { var o = Object.assign({}, opts || {}); if (ctrl) o.signal = ctrl.signal; return await fetch(url, o); }
          finally { if (timer) clearTimeout(timer); }
        }
        var queries = [
          '(facture OR invoice OR receipt OR reçu OR "preuve d\'achat" OR "confirmation de commande" OR "order confirmation" OR "paiement confirmé" OR "payment received" OR "merci pour votre achat" OR "merci de votre confiance" OR prélèvement OR justificatif)',
          '(abonnement OR subscription OR renouvellement OR renewal OR "prochain paiement" OR "recurring payment" OR "paiement de votre abonnement")',
          '("votre commande" OR "your order" OR "commande n°" OR "order #" OR "votre achat" OR "your purchase" OR "confirmation d\'achat" OR "order confirmed")'
        ];
        var stats = { queries: 0, listed: 0, scanned: 0, failed: 0, withoutAmount: 0, invoices: 0, email: '', perQuery: [] };
        var pr = null;
        try { pr = await gfetch('https://gmail.googleapis.com/gmail/v1/users/me/profile', { headers: h }); } catch (ePr) {}
        if (pr) {
          var pdata = null; try { pdata = await pr.json(); } catch (ePd) {}
          if (pr.status === 401) throw gmailApiError(pr, pdata);
          if (pr.ok && pdata && pdata.emailAddress) stats.email = pdata.emailAddress;
        }
        var perQuery = [];
        for (var qi = 0; qi < queries.length; qi++) {
          var max = qi === 0 ? 50 : (qi === 1 ? 30 : 20);
          var lr;
          try { lr = await gfetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=' + max + '&includeSpamTrash=true&q=' + encodeURIComponent(queries[qi]), { headers: h }); }
          catch (eQ) { if (qi === 0) throw new Error('Gmail met trop de temps à répondre. Vérifie ta connexion puis réessaie.'); continue; }
          var list = null; try { list = await lr.json(); } catch (eL) {}
          if (!lr.ok) { if (qi === 0) throw gmailApiError(lr, list); continue; }
          stats.queries++;
          var arr = [];
          ((list && list.messages) || []).forEach(function (msg) { if (msg && msg.id && arr.indexOf(msg.id) < 0) arr.push(msg.id); });
          perQuery.push(arr);
          stats.perQuery.push(arr.length);
        }
        var idSeen = {}, ids = [];
        var maxLen = 0; perQuery.forEach(function (a) { if (a.length > maxLen) maxLen = a.length; });
        for (var k = 0; k < maxLen && ids.length < 70; k++) {
          for (var li = 0; li < perQuery.length && ids.length < 70; li++) {
            var mid = perQuery[li][k];
            if (mid && !idSeen[mid]) { idSeen[mid] = 1; ids.push(mid); }
          }
        }
        stats.listed = ids.length;
        var total = ids.length, results = new Array(total), done = 0, cursor = 0;
        async function fetchOne(id) {
          try {
            var mr = await gfetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/' + encodeURIComponent(id) + '?format=full', { headers: h });
            if (!mr.ok) { stats.failed++; return null; }
            return await mr.json();
          } catch (eF) { stats.failed++; return null; }
        }
        async function worker() {
          while (cursor < total) {
            var my = cursor++; results[my] = await fetchOne(ids[my]); done++;
            if (typeof onProgress === 'function') { try { onProgress(done, total); } catch (eP) {} }
          }
        }
        var workers = []; for (var wi = 0; wi < Math.min(6, total); wi++) workers.push(worker());
        await Promise.all(workers);
        var out = [], seen = {};
        results.forEach(function (md) {
          if (!md) return;
          stats.scanned++;
          var headers = (md.payload && md.payload.headers) || [];
          var getH = function (name) { var f = headers.filter(function (x) { return String(x.name).toLowerCase() === name.toLowerCase(); })[0]; return f ? f.value : ''; };
          var plains = [], htmls = [];
          function partHeader(part, name) { var hs = (part && part.headers) || []; var f = hs.filter(function (x) { return String(x.name).toLowerCase() === name.toLowerCase(); })[0]; return f ? String(f.value || '') : ''; }
          function walk(part, depth) {
            if (!part || depth > 8 || part.filename) return;
            var mime = String(part.mimeType || '').toLowerCase();
            if (part.body && part.body.data) {
              var ct = partHeader(part, 'Content-Type'), cte = partHeader(part, 'Content-Transfer-Encoding');
              var csMatch = ct.match(/charset\s*=\s*["']?([^;"'\s]+)/i); var cs = csMatch ? csMatch[1] : 'utf-8';
              var decoded = gmailText(part.body.data, cs, cte);
              if (mime === 'text/plain') plains.push(decoded); else if (mime === 'text/html') htmls.push(decoded);
            }
            (part.parts || []).forEach(function (p) { walk(p, depth + 1); });
          }
          walk(md.payload, 0);
          var plainTxt = plains.join('\n').trim(), htmlTxt = '';
          if (htmls.length) { try { htmlTxt = S.emailToText('Content-Type: text/html; charset=utf-8\n\n' + htmls.join('\n')); } catch (eH) { htmlTxt = ''; } }
          var body = '';
          if (plainTxt && htmlTxt) {
            var scorePart = function (t) { return (t.match(/(?:€|EUR|USD|GBP|£|\$|total|montant|amount|facture|invoice|re[çc]u|receipt|paiement|payment)/gi) || []).length + Math.min(t.length / 800, 3); };
            body = scorePart(htmlTxt) >= scorePart(plainTxt) ? (htmlTxt + '\n\n' + plainTxt) : (plainTxt + '\n\n' + htmlTxt);
          } else body = plainTxt || htmlTxt || (md.snippet || '');
          var subject = getH('Subject') || '', sender = getH('From') || '';
          var text = 'De: ' + sender + '\nObjet: ' + subject + '\nDate: ' + getH('Date') + '\n\n' + body;
          var cands = S.parseInvoiceEmail(text);
          if (!cands.length) {
            var low = (subject + '\n' + body).toLowerCase();
            var invoiceWord = /(facture|invoice|re[çc]u|receipt|paiement|payment|abonnement|subscription|renouvellement|renewal|commande|order|achat|purchase)/i.test(low);
            var moneyWord = /(montant|total|amount|somme|tva|ttc|pay[eé]|paid|€|eur|usd|gbp|£|\$)/i.test(low);
            if (invoiceWord && moneyWord) stats.withoutAmount++;
          }
          cands.forEach(function (c) {
            c.note = 'Facture Gmail — préremplie ; tu peux vérifier dans Achats.';
            var k = S.norm(c.store) + '|' + c.amount + '|' + c.date;
            if (seen[k]) return; seen[k] = 1; out.push(c);
          });
        });
        out.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
        if (out.length > 30) out.length = 30;
        stats.invoices = out.length;
        try { Object.defineProperty(out, 'stats', { value: stats, enumerable: false }); } catch (eS) { out.stats = stats; }
        return out;
      };
      async function runGmailScan() {
        if (!gmailBtn || gmailBtn.getAttribute('data-busy') === '1') return;
        gmailBtn.setAttribute('data-busy', '1'); gmailBtn.disabled = true;
        setGmailProgress(0, 'indeterminate');
        if (gmStatus) gmStatus.textContent = 'Connexion à Gmail… si Google demande une autorisation, va jusqu’à « Continuer ».';
        try {
          var cands = null;
          for (var attempt = 0; attempt < 2; attempt++) {
            var tokResp = await S.getGmailAccessToken(false);
            var token = tokResp && tokResp.access_token;
            if (!token) throw new Error('Autorisation Google vide. Réessaie.');
            setGmailProgress(8, 'determinate');
            if (gmStatus) gmStatus.textContent = 'Recherche des e-mails' + (tokResp.cached ? ' (session Google réutilisée)' : '') + '…';
            try {
              cands = await S.readGmailInvoices(token, function (done, total) {
                var pct = total > 0 ? 8 + Math.round((done / total) * 92) : 100;
                setGmailProgress(pct, 'determinate');
                if (gmStatus) gmStatus.textContent = 'Analyse Gmail en cours… ' + done + '/' + total + ' e-mail(s) vérifié(s).';
              });
              break;
            } catch (eR) {
              if (eR && eR.gmailStatus === 401 && attempt === 0) { S.clearGmailToken(); setGmailProgress(0, 'indeterminate'); if (gmStatus) gmStatus.textContent = 'Session Google expirée, reconnexion automatique…'; continue; }
              throw eR;
            }
          }
          if (!cands) throw new Error('Aucune réponse de Gmail. Réessaie.');
          setGmailProgress(100, 'done');
          var gst = cands.stats || {};
          var who = gst.email ? ' (' + gst.email + ')' : '';
          if (cands.length) {
            if (gmStatus) gmStatus.textContent = 'Gmail lu' + who + ' : ' + (gst.scanned || cands.length) + ' e-mail(s) analysé(s), ' + cands.length + ' facture(s) détectée(s). Vérifie puis ajoute en un clic.';
          } else {
            if (gmStatus) gmStatus.textContent = 'Gmail lu' + who + ' : ' + (gst.scanned || 0) + ' e-mail(s) analysé(s)' + (gst.withoutAmount ? ' · ' + gst.withoutAmount + ' facture(s) sans montant lisible (pièce jointe ou image)' : '') + (gst.failed ? ' · ' + gst.failed + ' e-mail(s) illisible(s)' : '') + '. Aucune facture avec un montant détectée. Aucun abonnement trouvé, veuillez les mettre manuellement.';
          }
          renderInvoiceCandidates(cands, true);
          if (!cands.length && mailOut) mailOut.textContent = 'Aucun abonnement trouvé, veuillez les mettre manuellement. Aucune facture avec un montant détectée dans ' + (gst.scanned || 0) + ' e-mail(s) analysé(s)' + (gst.email ? ' du compte ' + gst.email : '') + '.' + (gst.withoutAmount ? ' ' + gst.withoutAmount + ' e-mail(s) de facture sans montant lisible dans le corps (souvent une pièce jointe ou une image).' : '') + ' Tu peux aussi importer le fichier .eml ou coller le texte d’une facture.';
        } catch (err) {
          if (gmProgress) gmProgress.hidden = true;
          if (gmStatus) gmStatus.textContent = 'Lecture Gmail impossible : ' + (err && err.message ? err.message : 'autorisation ou API Gmail non activée.');
        }
        gmailBtn.removeAttribute('data-busy'); gmailBtn.disabled = false;
      }
      if (gmailBtn) gmailBtn.addEventListener('click', function () { runGmailScan(); });
      var adminLoad = view.querySelector('#adminLoad');
      if (adminLoad) adminLoad.addEventListener('click', async function () {
        var out = view.querySelector('#adminUsers'), statsOut = view.querySelector('#adminStats'); if (!out || !S.serverSession) return;
        adminLoad.disabled = true; out.textContent = 'Chargement…';
        try {
          var auth = { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + S.serverSession.token };
          var responses = await Promise.all([fetch(S.VERIFY_ENDPOINT + '/admin/users', { method: 'POST', headers: auth, body: '{}' }), fetch(S.VERIFY_ENDPOINT + '/admin/stats', { method: 'POST', headers: auth, body: '{}' })]);
          var data = await responses[0].json(); var st = await responses[1].json();
          if (!responses[0].ok || !data.ok) throw new Error((data && data.message) || 'Accès refusé.');
          if (statsOut && st && st.ok && st.stats) statsOut.textContent = 'Comptes serveur : ' + st.stats.accounts + ' · Administrateurs : ' + st.stats.admins + ' · Comptes avec abonnements synchronisés : ' + st.stats.syncedAccounts;
          out.textContent = '';
          (data.users || []).forEach(function (u) { var row = document.createElement('div'); row.style.cssText = 'padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07)'; row.textContent = (u.email || '') + ' · ' + (u.role || 'user') + (u.name ? ' · ' + u.name : ''); out.appendChild(row); });
          if (!data.users || !data.users.length) out.textContent = 'Aucun compte serveur.';
        } catch (err) { out.textContent = err && err.message ? err.message : 'Erreur admin.'; }
        adminLoad.disabled = false;
      });
      if (location.hash === '#mailInvoicesPanel') {
        setTimeout(function () { var el = document.getElementById('mailInvoicesPanel'); if (el) { try { el.scrollIntoView({ behavior: 'instant', block: 'start' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) {} } } }, 300);
      }
      if (S.adminMount) { try { S.adminMount(view); } catch (eAdmin) {} }
    }
  };
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 4.5.0 — synchronisation automatique complète */
(function (S) {
  'use strict';
  var META_PREFIX = 'savely:syncStateMeta:v1:';
  var syncTimer = null;
  var syncInFlight = null;
  var applyingRemote = false;
  var syncRetryTimer = null, syncRetryCount = 0, syncQueued = false, syncQueuedOpts = null;
  var SYNC_STATUS_KEY = 'savely:syncStatus:v1';
  function syncErr(code, message) { var e = new Error(message); e.code = code; return e; }
  function isNetErr(err) { return !!(err && (err.code === 'network' || err.code === 'timeout' || err.code === 'offline' || err.name === 'AbortError' || /Failed to fetch|NetworkError|network|r[eé]seau|fetch/i.test(String(err.message || '')))); }
  function accountMail() { return (S.serverSession && S.serverSession.account && S.serverSession.account.email) || (S.serverSession && S.serverSession.email) || 'ton compte'; }
  async function syncFetch(url, opts, timeoutMs) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw syncErr('offline', 'Hors ligne — les modifications seront envoyées dès le retour du réseau.');
    var keepalive = !!(opts && opts.keepalive);
    var ctrl = !keepalive && typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, timeoutMs || 15000) : null;
    try {
      var o = Object.assign({}, opts || {}); if (ctrl) o.signal = ctrl.signal; if (keepalive) o.keepalive = true;
      return await fetch(url, o);
    } catch (e) {
      if (e && (e.name === 'AbortError' || (ctrl && ctrl.signal && ctrl.signal.aborted))) throw syncErr('timeout', 'Le serveur met trop de temps à répondre.');
      throw syncErr('network', 'Connexion au serveur impossible.');
    } finally { if (timer) clearTimeout(timer); }
  }
  S.syncStatus = null;
  try { S.syncStatus = JSON.parse(localStorage.getItem(SYNC_STATUS_KEY) || 'null'); } catch (e) {}
  if (!S.syncStatus || S.syncStatus.state === 'syncing' || S.syncStatus.state === 'synced' || S.syncStatus.state === 'offline' || S.syncStatus.state === 'retrying' || S.syncStatus.state === 'error' || S.syncStatus.state === 'auth') S.syncStatus = { state: 'idle', message: '', at: 0 };
  function setSyncState(state, message) {
    S.syncStatus = { state: state, message: message || '', at: Date.now() };
    try { localStorage.setItem(SYNC_STATUS_KEY, JSON.stringify(S.syncStatus)); } catch (e) {}
    renderSyncUI();
  }
  function renderSyncUI() {
    var el = document.getElementById('syncStatus'), cs = document.getElementById('centerSyncStatus');
    var mail = accountMail(); var st = S.syncStatus || { state: 'idle' };
    var hasSession = !!(S.serverSession && S.serverSession.token);
    var synced = hasSession && st.state === 'synced';
    var text = '', ctext = '', gtitle = '', gtext = '', gbtn = '', gdisabled = false;
    if (!hasSession) {
      text = 'Connecte-toi avec Google pour activer la synchronisation automatique.';
      ctext = 'Connexion Google requise pour synchroniser.';
      gtitle = 'Sauvegarde en ligne désactivée';
      gtext = 'Connecte-toi pour retrouver tes données sur tes autres appareils.';
      gbtn = 'Se connecter';
    } else if (st.state === 'syncing') {
      text = 'Synchronisation en cours…'; ctext = 'Synchronisation en cours…';
      gtitle = 'Synchronisation en cours…'; gtext = 'Envoi et vérification de tes données.'; gbtn = 'Synchronisation…'; gdisabled = true;
    } else if (st.state === 'offline') {
      text = 'Hors ligne — tes modifications sont enregistrées sur cet appareil et seront envoyées dès le retour du réseau.';
      ctext = 'Hors ligne — modifications enregistrées localement.';
      gtitle = 'Hors ligne'; gtext = 'Modifications enregistrées sur cet appareil, envoi au retour du réseau.'; gbtn = 'Réessayer';
    } else if (st.state === 'retrying') {
      text = 'Synchronisation momentanément indisponible — nouvelle tentative automatique en cours…';
      ctext = 'Synchronisation en attente — nouvelle tentative automatique.';
      gtitle = 'Synchronisation en attente'; gtext = 'Nouvelle tentative automatique en cours…'; gbtn = 'Réessayer maintenant';
    } else if (st.state === 'auth') {
      text = 'Session expirée — reconnecte-toi pour retrouver la synchronisation.';
      ctext = 'Session expirée — reconnexion nécessaire.';
      gtitle = 'Session expirée'; gtext = 'Reconnecte-toi pour reprendre la synchronisation.'; gbtn = 'Se reconnecter';
    } else if (st.state === 'error') {
      text = (st.message ? st.message + ' ' : '') + 'Tes données restent enregistrées sur cet appareil.';
      ctext = 'Synchronisation impossible — données conservées localement.';
      gtitle = 'Synchronisation impossible'; gtext = (st.message ? st.message + ' ' : '') + 'Tes données restent sur cet appareil.'; gbtn = 'Réessayer';
    } else if (st.state === 'synced') {
      text = 'Synchronisation automatique activée pour ' + mail + ' — toutes tes données sont enregistrées et retrouvées sur tes appareils.';
      ctext = 'Tout est synchronisé automatiquement pour ' + mail + '.';
    } else {
      text = 'Synchronisation prête pour ' + mail + ' — vérification en cours…';
      ctext = 'Synchronisation prête — vérification en cours.';
      gtitle = 'Synchronisation en attente…'; gtext = 'Vérification de ta synchronisation en cours…'; gbtn = 'Synchroniser';
    }
    if (el) el.textContent = text;
    if (cs) cs.textContent = ctext;
    var pendingBtn = document.getElementById('syncEnableBtn');
    if (pendingBtn) {
      if (synced) {
        pendingBtn.style.display = 'none';
        pendingBtn.setAttribute('aria-hidden', 'true');
        pendingBtn.disabled = true;
      } else {
        pendingBtn.style.display = '';
        pendingBtn.removeAttribute('aria-hidden');
        pendingBtn.setAttribute('aria-hidden', 'false');
        if (!hasSession) { pendingBtn.disabled = false; pendingBtn.textContent = 'Se connecter pour synchroniser'; }
        else if (st.state === 'syncing') { pendingBtn.disabled = true; pendingBtn.textContent = 'Synchronisation en cours…'; }
        else if (st.state === 'offline') { pendingBtn.disabled = false; pendingBtn.textContent = 'Réessayer la synchronisation'; }
        else if (st.state === 'retrying') { pendingBtn.disabled = false; pendingBtn.textContent = 'Réessayer maintenant'; }
        else if (st.state === 'auth') { pendingBtn.disabled = false; pendingBtn.textContent = 'Se reconnecter'; }
        else if (st.state === 'idle') { pendingBtn.disabled = false; pendingBtn.textContent = 'Synchroniser maintenant'; }
        else { pendingBtn.disabled = false; pendingBtn.textContent = 'Réessayer la synchronisation'; }
      }
    }
    var centerBtn = document.getElementById('centerSyncBtn');
    if (centerBtn) {
      if (!hasSession) { centerBtn.disabled = false; centerBtn.innerHTML = S.icon('repeat', 16) + ' Se connecter'; }
      else if (st.state === 'syncing') { centerBtn.disabled = true; centerBtn.innerHTML = S.icon('repeat', 16) + ' Synchronisation…'; }
      else if (st.state === 'auth') { centerBtn.disabled = false; centerBtn.innerHTML = S.icon('repeat', 16) + ' Se reconnecter'; }
      else if (!synced) { centerBtn.disabled = false; centerBtn.innerHTML = S.icon('repeat', 16) + ' Réessayer la synchronisation'; }
      else { centerBtn.disabled = false; centerBtn.innerHTML = S.icon('repeat', 16) + ' Synchroniser'; }
    }
    var gbar = document.getElementById('globalSyncBar');
    if (gbar) {
      if (synced) {
        gbar.hidden = true; gbar.style.display = 'none'; gbar.setAttribute('aria-hidden', 'true');
      } else {
        gbar.hidden = false; gbar.style.display = ''; gbar.removeAttribute('aria-hidden');
        gbar.setAttribute('data-state', hasSession ? st.state : 'nosession');
        var gt = document.getElementById('globalSyncTitle'), gx = document.getElementById('globalSyncText'), gb = document.getElementById('globalSyncBtn');
        if (gt) gt.textContent = gtitle;
        if (gx) gx.textContent = gtext;
        if (gb) { gb.textContent = gbtn; gb.disabled = !!gdisabled; }
      }
    }
  }
  S.updateSyncUI = renderSyncUI;

  S.serverSyncEnabled = function () { return !!(S.serverSession && S.serverSession.token); };
  S.setServerSyncEnabled = function () {};

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function same(a, b) { if (a === b) return true; if (!a || !b) return false; return JSON.stringify(a) === JSON.stringify(b); }
  function itemTime(x) { return (x && Number(x.updatedAt)) || (x && Number(x.createdAt)) || 0; }
  function hasContent(st) {
    st = S.normalizeState(st);
    return ['subscriptions', 'purchases', 'documents', 'warranties', 'returns', 'promos', 'notifications', 'trash'].some(function (k) { return arr(st[k]).length > 0; });
  }
  function statePayload(st) {
    st = S.normalizeState(st || S.state || {});
    return {
      version: 2,
      onboarded: !!st.onboarded,
      profile: clone(st.profile || {}),
      settings: clone(st.settings || {}),
      subscriptions: clone(arr(st.subscriptions)),
      purchases: clone(arr(st.purchases)),
      documents: clone(arr(st.documents)),
      warranties: clone(arr(st.warranties)),
      returns: clone(arr(st.returns)),
      promos: clone(arr(st.promos)),
      notifications: clone(arr(st.notifications)),
      notificationKeys: clone(arr(st.notificationKeys)),
      trash: clone(arr(st.trash)),
      createdAt: Number(st.createdAt) || Date.now()
    };
  }
  function metaKey() {
    var mail = (S.serverSession && S.serverSession.account && S.serverSession.account.email) || (S.serverSession && S.serverSession.email) || '';
    var aid = S.account && S.account.id ? S.account.id : 'local';
    return META_PREFIX + mail.toLowerCase() + ':' + aid;
  }
  function loadMeta() {
    try { var o = JSON.parse(localStorage.getItem(metaKey()) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
  }
  function saveMeta(m) {
    try { localStorage.setItem(metaKey(), JSON.stringify(m)); } catch (e) { try { delete m.baseState; localStorage.setItem(metaKey(), JSON.stringify(m)); } catch (e2) {} }
  }
  function mergeObject(localObj, remoteObj, baseObj) {
    var l = localObj && typeof localObj === 'object' ? localObj : {};
    var r = remoteObj && typeof remoteObj === 'object' ? remoteObj : {};
    var b = baseObj && typeof baseObj === 'object' ? baseObj : null;
    var out = {}, keys = {};
    Object.keys(l).concat(Object.keys(r)).forEach(function (k) { keys[k] = 1; });
    Object.keys(keys).forEach(function (k) {
      var hasL = Object.prototype.hasOwnProperty.call(l, k), hasR = Object.prototype.hasOwnProperty.call(r, k);
      var lv = l[k], rv = r[k];
      if (!hasL) { out[k] = rv; return; }
      if (!hasR) { out[k] = lv; return; }
      if (!b) { out[k] = lv !== undefined && lv !== null && lv !== '' ? lv : rv; return; }
      if (same(lv, b[k])) out[k] = rv; else out[k] = lv;
    });
    return out;
  }
  function mergeCollection(localArr, remoteArr, baseArr) {
    var l = arr(localArr), r = arr(remoteArr), b = arr(baseArr);
    var byL = {}, byR = {}, byB = {}, out = [], seen = {};
    function map(list, target) { list.forEach(function (x) { if (x && x.id != null) target[String(x.id)] = x; }); }
    map(l, byL); map(r, byR); map(b, byB);
    function add(id, item) { if (!item || seen[id]) return; seen[id] = 1; out.push(clone(item)); }
    l.forEach(function (item) {
      if (!item) return;
      if (item.id == null) { out.push(clone(item)); return; }
      var id = String(item.id), lv = byL[id], rv = byR[id], bv = byB[id];
      if (!rv) { if (!(bv && same(lv, bv))) add(id, lv); return; }
      if (same(lv, rv)) { add(id, lv); return; }
      if (bv && same(lv, bv)) { add(id, rv); return; }
      if (bv && same(rv, bv)) { add(id, lv); return; }
      add(id, itemTime(lv) >= itemTime(rv) ? lv : rv);
    });
    r.forEach(function (item) {
      if (!item || item.id == null) { out.push(clone(item)); return; }
      var id = String(item.id); if (seen[id]) return;
      var lv = byL[id], rv = byR[id], bv = byB[id];
      if (!lv && rv && !(bv && same(rv, bv))) add(id, rv);
    });
    return out;
  }
  function mergeStringList(localArr, remoteArr) {
    var out = [], seen = {};
    arr(localArr).concat(arr(remoteArr)).forEach(function (x) { var k = String(x); if (!seen[k]) { seen[k] = 1; out.push(x); } });
    return out;
  }
  S.mergeStateSnapshots = function (localRaw, remoteRaw, baseRaw) {
    var l = S.normalizeState(clone(localRaw || {})), r = S.normalizeState(clone(remoteRaw || {})), b = baseRaw ? S.normalizeState(clone(baseRaw)) : null;
    var out = S.defaultState();
    out.onboarded = !!(l.onboarded || r.onboarded);
    out.profile = mergeObject(l.profile, r.profile, b && b.profile);
    out.settings = mergeObject(l.settings, r.settings, b && b.settings);
    ['subscriptions', 'purchases', 'documents', 'warranties', 'returns', 'promos', 'notifications', 'trash'].forEach(function (k) { out[k] = mergeCollection(l[k], r[k], b ? b[k] : []); });
    out.notificationKeys = mergeStringList(l.notificationKeys, r.notificationKeys);
    out.createdAt = Math.min(Number(l.createdAt) || Date.now(), Number(r.createdAt) || Date.now());
    return S.normalizeState(out);
  };

  S.subscriptionSyncPayload = function () {
    return arr(S.state && S.state.subscriptions).map(function (sub) {
      return { id: sub.id, name: sub.name, amount: sub.amount, frequency: sub.frequency, category: sub.category, nextDate: sub.nextDate, status: sub.status, lastUsed: sub.lastUsed, note: sub.note || '' };
    });
  };
  function legacySubscriptions() {
    return syncFetch(S.VERIFY_ENDPOINT + '/sync/subscriptions', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + S.serverSession.token }, body: JSON.stringify({ action: 'load' }) }, 8000)
      .then(function (res) { return res.json().catch(function () { return null; }).then(function (data) { return (res.ok && data && data.ok && Array.isArray(data.subscriptions)) ? data.subscriptions : []; }); })
      .catch(function () { return []; });
  }
  S.pullStateFromServer = async function () {
    if (!S.serverSession || !S.serverSession.token) throw new Error('Connecte-toi avec Google pour synchroniser tes données.');
    var res = await syncFetch(S.VERIFY_ENDPOINT + '/sync/state', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + S.serverSession.token }, body: JSON.stringify({ action: 'load' }) }, 15000);
    var data = null; try { data = await res.json(); } catch (e) {}
    if (res.status === 401 || res.status === 403) throw syncErr('auth', 'Session expirée — reconnecte-toi pour synchroniser.');
    if (!res.ok || !data || !data.ok) throw syncErr(res.status >= 500 ? 'server' : 'sync', (data && data.message) || 'Récupération impossible.');
    return { state: data.state || null, updatedAt: Number(data.updatedAt) || 0 };
  };
  S.pushStateToServer = async function (opts) {
    opts = opts || {};
    if (!S.serverSession || !S.serverSession.token) throw new Error('Connecte-toi d’abord avec Google pour activer la synchronisation.');
    var pushOpts = { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + S.serverSession.token }, body: JSON.stringify({ action: 'save', state: statePayload(opts.state || S.state), baseUpdatedAt: Number(opts.baseUpdatedAt) || 0 }) };
    if (opts.keepalive) pushOpts.keepalive = true;
    var res = await syncFetch(S.VERIFY_ENDPOINT + '/sync/state', pushOpts, 15000);
    var data = null; try { data = await res.json(); } catch (e) {}
    if (res.status === 409 || (data && data.error === 'conflict')) {
      var err = new Error((data && data.message) || 'Les données ont changé sur un autre appareil.');
      err.code = 'conflict'; err.remote = data && data.state ? data.state : null; err.updatedAt = Number(data && data.updatedAt) || 0;
      throw err;
    }
    if (res.status === 401 || res.status === 403) throw syncErr('auth', 'Session expirée — reconnecte-toi pour synchroniser.');
    if (!res.ok || !data || !data.ok) throw syncErr(res.status >= 500 ? 'server' : 'sync', (data && data.message) || 'Synchronisation impossible.');
    return data;
  };
  S.pushSubscriptionsToServer = async function (silent) {
    var r = await S.syncNow({ silent: true });
    if (!silent) S.toast('Données synchronisées sur ton compte serveur.');
    return { ok: true, count: arr(S.state && S.state.subscriptions).length, updatedAt: r && r.updatedAt || Date.now() };
  };
  S.pullSubscriptionsFromServer = async function () {
    var r = await S.pullStateFromServer();
    return r.state ? arr(r.state.subscriptions) : [];
  };
  S.mergeServerSubscriptions = function () { return 0; };

  function applyStateToLocal(nextState) {
    applyingRemote = true;
    try {
      S.state = S.normalizeState(clone(nextState));
      if (typeof S.save === 'function') S.save();
      try { if (typeof S.refresh === 'function') S.refresh(false); } catch (e) {}
    } finally { applyingRemote = false; }
  }
  function setSyncedState(stamp) {
    S.lastSyncAt = Number(stamp) || Date.now();
    setSyncState('synced', '');
  }
  function scheduleRetry() {
    if (!S.serverSession || !S.serverSession.token) return;
    if (S.syncStatus && S.syncStatus.state === 'auth') return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (syncRetryTimer) return;
    syncRetryCount = Math.min(syncRetryCount + 1, 5);
    var delay = Math.min(60000, 2000 * Math.pow(2, syncRetryCount - 1));
    syncRetryTimer = setTimeout(function () {
      syncRetryTimer = null;
      if (S.serverSession && S.state && (typeof navigator === 'undefined' || navigator.onLine !== false)) S.syncNow({ silent: true }).catch(function () {});
    }, delay);
  }
  function onSyncFailure(err) {
    var offline = (typeof navigator !== 'undefined' && navigator.onLine === false) || (err && err.code === 'offline');
    if (err && err.code === 'auth') { setSyncState('auth', err.message || ''); return; }
    if (offline) { setSyncState('offline', ''); return; }
    if (isNetErr(err) || err && err.code === 'timeout') { setSyncState('retrying', ''); }
    else setSyncState('error', err && err.message ? err.message : 'Synchronisation impossible.');
    scheduleRetry();
  }
  function hasUnsyncedLocal() {
    if (!S.state) return false;
    if (S.syncStatus && S.syncStatus.state !== 'synced') return true;
    var meta = loadMeta();
    var stamp = Number(S.state.updatedAt) || 0;
    return stamp > Number(meta.localUpdatedAt || 0);
  }
  function flushOnHide() {
    if (!S.serverSession || !S.serverSession.token || !S.state) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { setSyncState('offline', ''); return; }
    if (!hasUnsyncedLocal()) return;
    var meta = loadMeta();
    var stamp = Number(S.state.updatedAt) || Date.now();
    if (stamp <= Number(meta.localUpdatedAt || 0)) return;
    try {
      S.pushStateToServer({ state: S.state, baseUpdatedAt: Number(meta.serverUpdatedAt) || 0, keepalive: true }).then(function (saved) {
        meta.localUpdatedAt = stamp; meta.serverUpdatedAt = Number(saved.updatedAt) || meta.serverUpdatedAt; meta.baseState = statePayload(S.state); saveMeta(meta);
      }).catch(function () {});
    } catch (e) {}
  }
  async function pushWithRetry(state, baseUpdatedAt, meta) {
    var cur = state, base = Number(baseUpdatedAt) || 0;
    for (var attempt = 0; attempt < 4; attempt++) {
      try { return await S.pushStateToServer({ state: cur, baseUpdatedAt: base }); }
      catch (err) {
        if (!err || err.code !== 'conflict') throw err;
        if (!err.remote) { base = Number(err.updatedAt) || 0; continue; }
        var merged = S.mergeStateSnapshots(cur, err.remote, meta.baseState || null);
        cur = merged; base = Number(err.updatedAt) || 0;
        meta.baseState = err.remote;
        applyStateToLocal(cur);
        cur.updatedAt = Date.now(); S.state.updatedAt = cur.updatedAt;
        applyingRemote = true; try { if (typeof S.save === 'function') S.save(); } finally { applyingRemote = false; }
      }
    }
    throw new Error('Synchronisation impossible pour le moment.');
  }
  async function runSync(opts) {
    opts = opts || {};
    if (!S.serverSession || !S.serverSession.token || !S.state) return { ok: false, reason: 'no_session' };
    var meta = loadMeta();
    var remote = await S.pullStateFromServer();
    var localState = S.normalizeState(clone(S.state));
    var localStamp = Number(S.state.updatedAt) || Number(meta.localUpdatedAt) || 0;
    var remoteStamp = Number(remote.updatedAt) || 0;
    if (!remote.state) {
      if (!localStamp) { localStamp = Date.now(); S.state.updatedAt = localStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; } localState.updatedAt = localStamp; }
      if (hasContent(S.state)) {
        var legacy = await legacySubscriptions();
        if (legacy.length) { var mergedLegacy = S.mergeStateSnapshots(localState, { subscriptions: legacy }, null); applyStateToLocal(mergedLegacy); localState = S.normalizeState(clone(S.state)); localState.updatedAt = localStamp; S.state.updatedAt = localStamp; }
      }
      var saved0 = await pushWithRetry(localState, 0, meta);
      meta.localUpdatedAt = localStamp; meta.serverUpdatedAt = saved0.updatedAt; meta.baseState = statePayload(localState); saveMeta(meta); setSyncedState(saved0.updatedAt);
      return { ok: true, direction: 'up', updatedAt: saved0.updatedAt };
    }
    if (!meta.serverUpdatedAt && !meta.baseState) {
      var localContent = hasContent(localState), remoteContent = hasContent(remote.state);
      if (!localContent && remoteContent) {
        applyStateToLocal(remote.state); S.state.updatedAt = remoteStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; }
        meta.localUpdatedAt = remoteStamp; meta.serverUpdatedAt = remoteStamp; meta.baseState = statePayload(remote.state); saveMeta(meta); setSyncedState(remoteStamp);
        return { ok: true, direction: 'down', updatedAt: remoteStamp };
      }
      if (localContent && remoteContent) {
        var mergedFirst = S.mergeStateSnapshots(localState, remote.state, null);
        localStamp = Date.now(); mergedFirst.updatedAt = localStamp;
        applyStateToLocal(mergedFirst); S.state.updatedAt = localStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; }
        var savedFirst = await pushWithRetry(mergedFirst, remoteStamp, meta);
        meta.localUpdatedAt = localStamp; meta.serverUpdatedAt = savedFirst.updatedAt; meta.baseState = statePayload(mergedFirst); saveMeta(meta); setSyncedState(savedFirst.updatedAt);
        return { ok: true, direction: 'both', updatedAt: savedFirst.updatedAt };
      }
      if (localContent && !remoteContent) {
        if (!localStamp) localStamp = Date.now();
        S.state.updatedAt = localStamp; localState.updatedAt = localStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; }
        var savedOnly = await pushWithRetry(localState, remoteStamp, meta);
        meta.localUpdatedAt = localStamp; meta.serverUpdatedAt = savedOnly.updatedAt; meta.baseState = statePayload(localState); saveMeta(meta); setSyncedState(savedOnly.updatedAt);
        return { ok: true, direction: 'up', updatedAt: savedOnly.updatedAt };
      }
      applyStateToLocal(remote.state); S.state.updatedAt = remoteStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; }
      meta.localUpdatedAt = remoteStamp; meta.serverUpdatedAt = remoteStamp; meta.baseState = statePayload(remote.state); saveMeta(meta); setSyncedState(remoteStamp);
      return { ok: true, direction: 'down', updatedAt: remoteStamp };
    }
    var localDirty = localStamp > Number(meta.localUpdatedAt || 0);
    var remoteChanged = remoteStamp > Number(meta.serverUpdatedAt || 0);
    if (!localDirty && remoteChanged) {
      applyStateToLocal(remote.state); S.state.updatedAt = remoteStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; }
      meta.localUpdatedAt = remoteStamp; meta.serverUpdatedAt = remoteStamp; meta.baseState = statePayload(remote.state); saveMeta(meta); setSyncedState(remoteStamp);
      return { ok: true, direction: 'down', updatedAt: remoteStamp };
    }
    if (!localDirty && !remoteChanged) { setSyncedState(remoteStamp); return { ok: true, direction: 'none', updatedAt: remoteStamp }; }
    if (localDirty && !remoteChanged) {
      if (!localStamp) localStamp = Date.now();
      localState.updatedAt = localStamp;
      var savedUp = await pushWithRetry(localState, remoteStamp, meta);
      meta.localUpdatedAt = localStamp; meta.serverUpdatedAt = savedUp.updatedAt; meta.baseState = statePayload(localState); saveMeta(meta); setSyncedState(savedUp.updatedAt);
      return { ok: true, direction: 'up', updatedAt: savedUp.updatedAt };
    }
    var merged = S.mergeStateSnapshots(localState, remote.state, meta.baseState || null);
    localStamp = Date.now(); merged.updatedAt = localStamp;
    applyStateToLocal(merged); S.state.updatedAt = localStamp; applyingRemote = true; try { S.save(); } finally { applyingRemote = false; }
    var savedBoth = await pushWithRetry(merged, remoteStamp, meta);
    meta.localUpdatedAt = localStamp; meta.serverUpdatedAt = savedBoth.updatedAt; meta.baseState = statePayload(merged); saveMeta(meta); setSyncedState(savedBoth.updatedAt);
    return { ok: true, direction: 'both', updatedAt: savedBoth.updatedAt };
  }
  S.syncNow = function (opts) {
    opts = opts || {};
    if (!S.serverSession || !S.serverSession.token) return Promise.resolve({ ok: false, reason: 'no_session' });
    if (syncInFlight) {
      syncQueued = true; syncQueuedOpts = opts;
      return syncInFlight.then(function () {
        if (syncQueued) { syncQueued = false; var qo = syncQueuedOpts || {}; syncQueuedOpts = null; return S.syncNow(qo); }
        return { ok: false, reason: 'noop' };
      }, function (err) { syncQueued = false; syncQueuedOpts = null; throw err; });
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSyncState('offline', '');
      return Promise.reject(syncErr('offline', 'Hors ligne — les modifications seront envoyées dès le retour du réseau.'));
    }
    setSyncState('syncing', '');
    syncInFlight = runSync(opts).then(function (r) {
      syncInFlight = null; syncRetryCount = 0;
      if (syncRetryTimer) { clearTimeout(syncRetryTimer); syncRetryTimer = null; }
      if (r && r.ok) setSyncedState(r.updatedAt || Date.now());
      else if (!r || r.reason === 'no_session') renderSyncUI();
      return r;
    }).catch(function (err) { syncInFlight = null; onSyncFailure(err); throw err; });
    return syncInFlight;
  };
  S.scheduleSync = function (delay) {
    if (!S.serverSession || !S.serverSession.token) return;
    if (S.syncStatus && S.syncStatus.state === 'auth') return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { S.syncNow({ silent: true }).catch(function () {}); }, typeof delay === 'number' ? delay : 120);
  };
  S.handleSyncAction = async function (btn) {
    if (!S.serverSession || !S.serverSession.token || (S.syncStatus && S.syncStatus.state === 'auth')) {
      if (typeof S.openCenterSyncLogin === 'function') S.openCenterSyncLogin();
      else if (typeof S.toast === 'function') S.toast('Connecte-toi avec Google pour synchroniser.', 'error');
      return;
    }
    if (btn) btn.disabled = true;
    try {
      await S.syncNow({ silent: true });
      if (typeof S.refresh === 'function') S.refresh(false);
      if (typeof S.toast === 'function') S.toast('Tout est synchronisé.');
    } catch (err) {
      if (typeof S.toast === 'function') S.toast(err && err.message ? err.message : 'Synchronisation impossible.', 'error');
    }
    renderSyncUI();
    if (btn) btn.disabled = false;
  };
  var originalSave = S.save;
  S.save = function () {
    if (!applyingRemote && S.state) S.state.updatedAt = Date.now();
    var ok = originalSave.apply(S, arguments);
    if (ok) { S.lastLocalSaveAt = Date.now(); if (!applyingRemote && S.serverSession && S.serverSession.token) S.scheduleSync(120); if (S.state && S.state.settings && S.state.settings.browserNotifs && typeof S.registerPushIfEnabled === 'function') { try { S.registerPushIfEnabled(); } catch (e) {} } }
    return ok;
  };
  if (!S._fullSyncBootHooked) {
    S._fullSyncBootHooked = true;
    if (!S._globalSyncClickHooked) {
      S._globalSyncClickHooked = true;
      document.addEventListener('click', function (ev) {
        var t = ev.target && ev.target.closest ? ev.target.closest('#globalSyncBtn') : null;
        if (!t || t.disabled) return;
        if (typeof S.handleSyncAction === 'function') S.handleSyncAction(t);
      });
    }
    setTimeout(function () { if (S.serverSession && S.state) { renderSyncUI(); S.scheduleSync(120); } else renderSyncUI(); }, 350);
    document.addEventListener('visibilitychange', function () {
      if (!S.serverSession || !S.state) return;
      if (document.hidden) {
        if (typeof navigator === 'undefined' || navigator.onLine !== false) { if (!(S.syncStatus && S.syncStatus.state === 'auth') && hasUnsyncedLocal()) S.syncNow({ silent: true, background: true }).catch(function () {}); }
      } else if (typeof navigator === 'undefined' || navigator.onLine !== false) S.scheduleSync(120);
    });
    window.addEventListener('pagehide', flushOnHide);
    window.addEventListener('beforeunload', flushOnHide);
    window.addEventListener('pageshow', function () { if (S.serverSession && S.state && (typeof navigator === 'undefined' || navigator.onLine !== false)) S.scheduleSync(150); });
    window.addEventListener('online', function () {
      if (!S.serverSession || !S.state) return;
      if (S.syncStatus && S.syncStatus.state === 'auth') return;
      syncRetryCount = 0; if (syncRetryTimer) { clearTimeout(syncRetryTimer); syncRetryTimer = null; }
      setSyncState('syncing', '');
      S.syncNow({ silent: true }).catch(function () {});
    });
    window.addEventListener('offline', function () { if (S.serverSession) setSyncState('offline', ''); });
    window.addEventListener('focus', function () { if (S.serverSession && S.state && (typeof navigator === 'undefined' || navigator.onLine !== false)) S.scheduleSync(250); });
    setInterval(function () { if (S.serverSession && S.state && !(S.syncStatus && S.syncStatus.state === 'auth') && (typeof navigator === 'undefined' || navigator.onLine !== false)) S.syncNow({ silent: true, background: true }).catch(function () {}); }, 15000);
  }

  S.guessPurchaseCategory = function (store, text) {
    var t = S.norm([store || '', text || ''].join(' '));
    if (/\b(netflix|disney|prime\s*video|amazon\s*prime|canal|apple\s*(tv|music|one)|spotify|deezer|youtube|google\s*one|icloud|dropbox|onedrive|microsoft|adobe|nordvpn|linkedin\s*premium|strava|basic[\s-]*fit|chatgpt|openai|claude\s*(pro|max)|anthropic|github|canva|notion|audible|kindle|crunchyroll|twitch|molotov|mycanal|playstation|xbox|nintendo|duolingo|babbel|fitness\s*park|keep\s*cool|sosh|l.figaro|mediapart|le\s*monde)\b/.test(t)) return 'Loisirs';
    if (/\b(pharmacie|doctolib|mutuelle|h[oô]pital|clinique|sant[eé]|optique|dentiste|laboratoire)\b/.test(t)) return 'Santé';
    if (/\b(sephora|nocibe|parfum|marionnaud|beaut[eé]|coiffeur|yves rocher)\b/.test(t)) return 'Beauté';
    if (/\b(sncf|train|blablacar|essence|totalenergies|p[eé]age|ratp|m[eé]tro|taxi|air\s*france|easyjet|ryanair|transavia)\b/.test(t) || /\buber\b(?!\s*one)/.test(t)) return 'Transport';
    if (/\b(carrefour|leclerc|auchan|lidl|intermarch[eé]|monoprix|franprix|supermarche|supermarche|boulangerie|picard|deliveroo|uber\s*eats|restaurant|starbucks|mcdonald|burger|pizza|sushi)\b/.test(t)) return 'Alimentation';
    if (/\b(fnac|darty|apple\s*store|boulanger|electromenager|électroménager|ordinateur|smartphone|casque|écran|ecran)\b/.test(t)) return 'Électronique';
    if (/\b(zara|h&m|uniqlo|decathlon|zalando|v[eê]tement|chaussure|nike|adidas|celio|kiabi)\b/.test(t)) return 'Vêtements';
    if (/\b(ikea|conforama|maison|leroy\s*merlin|castorama|bricolage|amazon)\b/.test(t)) return 'Maison';
    return 'Autre';
  };
  function invoiceAmount(text) {
    var clean = String(text || '').replace(/[\u00a0\u202f\u2009]/g, ' ');
    var out = [], re = /(?:€|EUR|\$|USD|£|GBP)\s*([0-9]{1,4}(?:[ .][0-9]{3})*(?:[.,][0-9]{1,2})?)|([0-9]{1,4}(?:[ .][0-9]{3})*(?:[.,][0-9]{1,2})?)\s*(?:€|EUR|\$|USD|£|GBP)/gi, m;
    function add(raw, pos, len) {
      var v = parseFloat(String(raw).replace(/ /g, '').replace(',', '.')); if (!isFinite(v) || v <= 0 || v > 100000) return;
      var before = clean.slice(Math.max(0, pos - 95), pos), after = clean.slice(pos + len, pos + len + 38);
      var lineBefore = before.split('\n').pop(), lineAfter = after.split('\n')[0];
      var cleanBefore = lineBefore.replace(/subtotal|sous[- ]total/ig, ' ');
      var score = 0;
      if (/(total\s*(ttc|due|paid|payable|factur[eé]|pay[eé]|d[uû])?|montant\s*(total|ttc|pay[eé]|d[uû])?|amount\s*(paid|due|charged)?|grand\s*total|invoice\s*total|net\s*payable|balance\s*due)/i.test(cleanBefore)) score += 6;
      else if (/(total|montant|amount|pay[eé]|factur[eé]|pr[eé]lev[eé]|charg[eé]|payment|charged|d[uû])/i.test(cleanBefore)) score += 3;
      if (/(tva|tax|hors\s*taxe|hors-taxe|\bht\b|sous[- ]total|subtotal|remise|discount|[eé]conomie|saving|unit[eé]|prix\s*unitaire|frais\s*de\s*dossier)/i.test(lineBefore + ' ' + lineAfter)) score -= 5;
      if (/\b(tva|ttc|total|montant|amount|pay[eé]|facture|invoice)\b/i.test(after)) score += 1;
      out.push({ value: v, score: score, pos: pos });
    }
    while ((m = re.exec(clean))) add(m[1] || m[2], m.index, m[0].length);
    var re2 = /(?:total(?:\s*ttc)?|montant(?:\s*total)?|amount|pay[eé]|factur[eé]|pr[eé]lev[eé])\D{0,22}([0-9]{1,4}(?:[ .][0-9]{3})*[.,][0-9]{2})/gi;
    while ((m = re2.exec(clean))) add(m[1], m.index + m[0].indexOf(m[1]), m[1].length);
    if (!out.length) return null;
    out.sort(function (a, b) { return b.score - a.score || b.value - a.value; });
    return Math.round(out[0].value * 100) / 100;
  }
  function invoiceFrequencyIn(text) {
    var v = String(text || '');
    if (/\b(par\s+semaine|chaque\s+semaine|toutes\s+les\s+semaines?|hebdomadaire|weekly|\/semaine)\b/i.test(v)) return 'weekly';
    if (/\b(par\s+trimestre|chaque\s+trimestre|tous\s+les\s+3\s+mois|trimestriel(?:le)?|quarterly|\/trimestre)\b/i.test(v)) return 'quarterly';
    if (/\b(tous\s+les\s+6\s+mois|par\s+semestre|chaque\s+semestre|semestriel(?:le)?|semiannual|\/semestre)\b/i.test(v)) return 'semiannual';
    if (/\b(par\s+an|par\s+ann[eé]e|chaque\s+ann[eé]e|tous\s+les\s+ans?|tous\s+les\s+12\s+mois|annuel(?:le)?|yearly|annual|\/an)\b/i.test(v)) return 'yearly';
    if (/\b(par\s+mois|chaque\s+mois|tous\s+les\s+mois|mensuel(?:le)?|monthly|\/mois)\b/i.test(v)) return 'monthly';
    return '';
  }
  S.parseInvoiceEmail = function (text) {
    var decoded = S.emailToText(text); if (!decoded) return [];
    var sources = decoded.split(/(?=^(?:De|From)\s*:)/im).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!sources.length) sources = [decoded];
    var out = [];
    sources.forEach(function (src) {
      var dateHeader = '';
      var hm = src.match(/^Date\s*:\s*(.+)$/im); if (hm) { var hd = hm[1].trim(); var hdi = hd.match(/^\d{4}-\d{2}-\d{2}$/); if (hdi && S.parseISO(hdi[0])) dateHeader = hdi[0]; else { var hds = S.emailPossibleDates(hd); if (hds.length) dateHeader = hds[0].iso; } }
      var bodyStart = src.indexOf('\n\n'); var bodyOnly = bodyStart > 0 ? src.slice(bodyStart + 2) : src;
      var blocks = bodyOnly.split(/\n\s*\n+/).map(function (b) { return b.trim(); }).filter(Boolean);
      var invoiceBlocks = blocks.filter(function (b) { return /(facture|invoice|re[çc]u|receipt|paiement|payment|abonnement|subscription|renouvellement|commande|order)/i.test(b) && invoiceAmount(b) != null; });
      var chunks = invoiceBlocks.length > 1 ? invoiceBlocks : [src];
      chunks.forEach(function (chunk) {
        var full = chunk === src ? src : chunk;
        var hasOwnHeaders = /^(?:De|From)\s*:/im.test(full);
        var context = hasOwnHeaders ? full : src;
        var low = (chunk + ' ' + context).toLowerCase();
        if (!/(facture|invoice|re[çc]u|receipt|paiement|payment|abonnement|subscription|renouvellement|commande|order)/i.test(low)) return;
        var amount = invoiceAmount(chunk); if (amount == null) amount = invoiceAmount(context); if (amount == null) return;
        var senderM = context.match(/^(?:De|From)\s*:\s*(.+)$/im);
        var subjectM = context.match(/^(?:Objet|Subject)\s*:\s*(.+)$/im);
        var senderRaw = senderM ? senderM[1].trim() : '';
        var display = senderRaw.replace(/<[^>]*>/g, '').trim().replace(/^["']|["']$/g, '').replace(/\s+/g, ' ');
        var emailM = senderRaw.match(/<([^>]+)>/) || senderRaw.match(/([^\s<>]+@[^\s<>]+)/);
        var email = emailM ? emailM[1] : '';
        var domain = email && email.indexOf('@') > 0 ? email.split('@')[1].toLowerCase() : '';
        var genericSender = !display || /^(no.?reply|noreply|notifications?|support|billing|facturation|service|contact|hello|team|[eé]quipe|info|commande|orders?|mail|newsletter|account|compte)$/i.test(display);
        var hay = [display, email, subjectM ? subjectM[1] : '', chunk].join(' ');
        var hit = null;
        for (var ci = 0; ci < S.SERVICE_CATALOG.length; ci++) { var cat = S.SERVICE_CATALOG[ci]; var target = [display, email, subjectM ? subjectM[1] : ''].join(' '); if (cat.re.test(target)) { hit = cat; break; } }
        if (!hit) { var lowHay = S.norm(hay); for (var cj = 0; cj < S.SERVICE_CATALOG.length; cj++) { if (S.norm(S.SERVICE_CATALOG[cj].name).split(/\s+/)[0].length > 3 && lowHay.indexOf(S.norm(S.SERVICE_CATALOG[cj].name)) >= 0) { hit = S.SERVICE_CATALOG[cj]; break; } } }
        var store = hit ? hit.name : (genericSender ? '' : display);
        if (!store && domain) { var root = domain.replace(/^www\./, '').split('.'); var namePart = root.length >= 2 ? root[root.length - 2] : root[0]; store = namePart ? namePart.charAt(0).toUpperCase() + namePart.slice(1) : domain; }
        if (!store) store = 'E-mail';
        var subjectRaw = subjectM ? subjectM[1].trim().replace(/\s+/g, ' ') : '';
        var subject = subjectRaw.replace(/^(re|fw|fwd)\s*:\s*/i, '').replace(/^(votre|your|ton|ta)\s+/i, '').replace(/^(facture|invoice|re[çc]u|receipt|confirmation de commande|order confirmation|paiement|payment)\s+(de\s+|d['’]|du\s+|pour\s+|from\s+|for\s+)?/i, '').trim();
        var name = subjectRaw ? (hit && subject && S.norm(subject).indexOf(S.norm(hit.name)) < 0 ? hit.name + ' — ' + subject : subjectRaw) : (hit ? hit.name + ' — Facture' : 'Facture ' + store);
        if (name.length < 3 || /^(facture|invoice|re[çc]u|receipt)$/i.test(name)) name = (hit ? hit.name : store) + ' — Facture';
        name = name.slice(0, 80);
        var bodyForDate = chunk;
        var dates = S.emailPossibleDates(bodyForDate);
        var chosenDate = '';
        for (var di = 0; di < dates.length; di++) {
          var around = bodyForDate.slice(Math.max(0, dates[di].index - 70), Math.min(bodyForDate.length, dates[di].end + 50));
          if (/(prochain|prochaine|renouvel|next\s+(payment|renewal)|sera\s+pr[eé]lev|will\s+be\s+charged)/i.test(around)) continue;
          if (dates[di].iso <= S.todayISO()) { if (/(date\s+(de\s+)?facture|invoice\s+date|date\s+d.achat|date\s+de\s+commande|date\s+de\s+paiement|pay[eé]\s+le|paid\s+on|le\s+\d)/i.test(around)) { chosenDate = dates[di].iso; break; } if (!chosenDate) chosenDate = dates[di].iso; }
        }
        if (!chosenDate) chosenDate = dateHeader || S.todayISO();
        var frequencyText = chunk + ' ' + (subjectRaw || '');
        var isSub = /\b(abonnement|subscription|renouvellement|renews|renewal|mensualit[eé]|monthly\s+plan|par\s+mois|chaque\s+mois|par\s+an|chaque\s+ann[eé]e)\b/i.test(frequencyText);
        var category = S.guessPurchaseCategory(store, [subjectRaw, chunk].join(' '));
        var subFrequency = invoiceFrequencyIn(frequencyText) || (isSub ? 'monthly' : '');
        var subCategory = hit && S.SUB_CATEGORIES.indexOf(hit.category) >= 0 ? hit.category : 'Autre';
        var note = 'Facture par e-mail — préremplie' + (isSub ? ' · abonnement probable' : '') + ' ; tu peux vérifier dans Achats.';
        out.push({ name: name || (store + ' — Facture'), store: store, amount: amount, date: chosenDate, category: category, isSubscription: isSub, frequency: subFrequency, subCategory: subCategory, note: note });
      });
    });
    var seen = {}, uniq = [];
    out.forEach(function (c) { var k = S.norm(c.store) + '|' + c.amount + '|' + c.date; if (!seen[k]) { seen[k] = 1; uniq.push(c); } });
    return uniq.slice(0, 12);
  };
  S.invoiceCandidateDuplicate = function (candidate) {
    if (!candidate) return false;
    return (S.state.purchases || []).some(function (p) { return S.norm(p.name) === S.norm(candidate.name) && Math.abs((Number(p.amount) || 0) - (Number(candidate.amount) || 0)) < 0.01 && p.date === candidate.date; });
  };
  S.addInvoiceCandidate = function (candidate) {
    if (!candidate || !candidate.name) return false;
    if (S.invoiceCandidateDuplicate(candidate)) return false;
    S.state.purchases.unshift({ id: S.uid('pur'), name: String(candidate.name).slice(0, 80), store: String(candidate.store || '').slice(0, 70), amount: Math.max(0, Math.round((Number(candidate.amount) || 0) * 100) / 100), date: S.parseISO(candidate.date) ? candidate.date : S.todayISO(), category: candidate.category || S.guessPurchaseCategory(candidate.store, candidate.note), note: String(candidate.note || 'Facture par e-mail').slice(0, 200), createdAt: Date.now(), updatedAt: Date.now() });
    S.save(); return true;
  };
  S.invoiceSubscriptionName = function (candidate) {
    if (!candidate) return '';
    var store = String(candidate.store || '').trim();
    var name = store && store !== 'E-mail' ? store : String(candidate.name || '').trim();
    return name.slice(0, 80);
  };
  S.invoiceSubscriptionDuplicate = function (candidate) {
    if (!candidate) return false;
    var name = S.norm(S.invoiceSubscriptionName(candidate));
    var amount = Number(candidate.amount) || 0;
    return (S.state.subscriptions || []).some(function (s) { return S.norm(s.name) === name && Math.abs((Number(s.amount) || 0) - amount) < 0.01; });
  };
  S.nextSubscriptionDate = function (dateISO, frequency) {
    var base = S.parseISO(dateISO) ? dateISO : S.todayISO();
    var today = S.todayISO();
    var freq = S.FREQUENCIES[frequency] ? frequency : 'monthly';
    if (freq === 'weekly') {
      var guardW = 0;
      while (base < today && guardW < 520) { base = S.addDaysISO(base, 7); guardW++; }
      if (base < today) base = S.addDaysISO(today, 7);
      return base;
    }
    var months = freq === 'quarterly' ? 3 : freq === 'semiannual' ? 6 : freq === 'yearly' ? 12 : 1;
    var guard = 0;
    while (base < today && guard < 240) { base = S.addMonthsISO(base, months); guard++; }
    if (base < today) base = S.addMonthsISO(today, months);
    return base;
  };
  S.addSubscriptionCandidate = function (candidate) {
    if (!candidate) return false;
    var name = S.invoiceSubscriptionName(candidate);
    if (!name || S.invoiceSubscriptionDuplicate(candidate)) return false;
    var freq = S.FREQUENCIES[candidate.frequency] ? candidate.frequency : 'monthly';
    var amount = Math.max(0, Math.round((Number(candidate.amount) || 0) * 100) / 100);
    var category = S.SUB_CATEGORIES && S.SUB_CATEGORIES.indexOf(candidate.subCategory) >= 0 ? candidate.subCategory : 'Autre';
    var sub = { id: S.uid('sub'), name: name, amount: amount, frequency: freq, category: category, status: 'active', nextDate: S.nextSubscriptionDate(candidate.date, freq), lastUsed: '', note: 'Ajouté depuis une facture e-mail — vérifie la fréquence et la prochaine échéance.', payments: [], createdAt: Date.now(), updatedAt: Date.now() };
    S.state.subscriptions.push(sub);
    S.save(); return true;
  };
  var originalServerGoogleSync = S.serverGoogleSync;
  S.serverGoogleSync = async function (credential) {
    var r = await originalServerGoogleSync.call(S, credential);
    try {
      if (S.serverSession && typeof S.syncNow === 'function') { localStorage.removeItem('savely:syncAsked:v1'); await S.syncNow({ silent: true }); }
    } catch (e) {}
    return r;
  };
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 4.4.0 — panneaux enrichis sur toutes les pages */
(function (S) {
  'use strict';
  function safe(fn, fb) { try { return fn(); } catch (e) { return fb; } }
  function money(v) { return safe(function () { return S.money(v); }, '—'); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function tile(icon, label, value, sub) {
    return '<div class="enh-tile"><span class="enh-tile-ico">' + S.icon(icon, 17) + '</span><div><span class="enh-tile-label">' + S.esc(label) + '</span><strong class="enh-tile-value">' + S.esc(String(value)) + '</strong>' + (sub ? '<small class="enh-tile-sub">' + S.esc(String(sub)) + '</small>' : '') + '</div></div>';
  }
  function nav(href, icon, label) {
    return '<a class="enh-action" href="' + href + '">' + S.icon(icon, 15) + ' ' + S.esc(label) + '</a>';
  }
  function act(action, icon, label, attrs) {
    return '<button type="button" class="enh-action" data-action="' + action + '"' + (attrs || '') + '>' + S.icon(icon, 15) + ' ' + S.esc(label) + '</button>';
  }
  function board(title, tiles, actions, tip, extra) {
    return '<section class="enh-board" aria-label="' + S.esc(title) + '">' +
      '<div class="enh-head"><div><div class="enh-eyebrow">' + S.icon('sparkles', 13) + ' Vue rapide</div><h2 class="enh-title">' + S.esc(title) + '</h2></div>' + (extra || '') + '</div>' +
      '<div class="enh-grid">' + tiles.join('') + '</div>' +
      (actions && actions.length ? '<div class="enh-actions">' + actions.join('') + '</div>' : '') +
      (tip ? '<div class="enh-tip">' + S.icon('info', 15) + '<span>' + tip + '</span></div>' : '') +
    '</section>';
  }
  S.pageExtras = function (page) {
    var st = S.state || {};
    var subs = arr(st.subscriptions), purchases = arr(st.purchases), docs = arr(st.documents), warranties = arr(st.warranties), returns = arr(st.returns), promos = arr(st.promos), notifs = arr(st.notifications);
    var active = subs.filter(function (x) { return x.status === 'active'; });
    var unique = function (a, key) { var seen = {}; a.forEach(function (x) { if (x && x[key]) seen[x[key]] = 1; }); return Object.keys(seen).length; };

    if (page === 'dashboard') {
      var next = active.filter(function (x) { return x.nextDate; }).sort(function (a, b) { return String(a.nextDate).localeCompare(String(b.nextDate)); })[0];
      var potential = promos.filter(function (p) { var k = safe(function () { return S.promoStatus(p).key; }, 'expired'); return k === 'active' || k === 'soon'; }).reduce(function (a, p) { return a + (Number(p.gain) || 0); }, 0);
      var docsBytes = docs.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      return board('Prévisions & raccourcis', [
        tile('calendar', 'Prochaine échéance', next ? safe(function () { return S.fmtDate(next.nextDate, 'short'); }, next.nextDate) : '—', next ? next.name : 'Aucune date planifiée'),
        tile('credit-card', 'Coût mensuel actif', money(safe(function () { return S.totalMonthly(); }, 0)), safe(function () { return S.plural(active.length, '1 abonnement actif', active.length + ' abonnements actifs'); }, active.length + ' actifs')),
        tile('piggy-bank', 'Gain possible', money(potential), promos.length ? promos.length + ' ' + S.plural(promos.length, 'offre suivie', 'offres suivies') : 'Aucune offre enregistrée'),
        tile('file-text', 'Preuves stockées', docs.length, docs.length ? S.fmtBytes(docsBytes) + ' sur cet appareil' : 'Tickets et factures')
      ], [
        nav('abonnements.html?new=1', 'plus', 'Ajouter un abonnement'),
        nav('achats.html?new=1', 'shopping-bag', 'Ajouter un achat'),
        nav('promotions.html', 'tag', 'Voir les économies')
      ], 'Tout est calculé localement à partir de tes données : aucune estimation n’est inventée.', '');
    }

    if (page === 'subscriptions') {
      var monthly = safe(function () { return S.totalMonthly(); }, 0);
      var avg = active.length ? monthly / active.length : 0;
      var top = active.slice().sort(function (a, b) { return (safe(function () { return S.subMonthly(b); }, 0)) - (safe(function () { return S.subMonthly(a); }, 0)); })[0];
      var nextSub = active.filter(function (x) { return x.nextDate; }).sort(function (a, b) { return String(a.nextDate).localeCompare(String(b.nextDate)); })[0];
      return board('Analyse de tes abonnements', [
        tile('repeat', 'Abonnements actifs', active.length, unique(active, 'category') + ' ' + S.plural(unique(active, 'category'), 'catégorie', 'catégories')),
        tile('credit-card', 'Coût moyen', money(avg), 'par abonnement actif et par mois'),
        tile('trend', 'Le plus coûteux', top ? top.name : '—', top ? money(safe(function () { return S.subMonthly(top); }, 0)) + ' / mois' : 'Aucun abonnement actif'),
        tile('calendar', 'Prochaine échéance', nextSub ? safe(function () { return S.fmtDate(nextSub.nextDate, 'short'); }, nextSub.nextDate) : '—', nextSub ? nextSub.name : 'Aucune date planifiée')
      ], [
        nav('abonnements.html?new=1', 'plus', 'Ajouter'),
        nav('achats.html?new=1', 'shopping-bag', 'Achats'),
        nav('promotions.html', 'piggy-bank', 'Économiser')
      ], active.length ? 'Pense à vérifier les abonnements en pause ou résiliés : ils n’entrent pas dans le coût mensuel.' : 'Ajoute ton premier abonnement pour débloquer l’analyse et les alertes.', '');
    }

    if (page === 'purchases') {
      var total = safe(function () { return S.totalPurchases(); }, 0);
      var avgP = purchases.length ? total / purchases.length : 0;
      var withDoc = purchases.filter(function (p) { return safe(function () { return !!S.purchaseDoc(p.id); }, false); }).length;
      var stores = {}; purchases.forEach(function (p) { if (p.store) stores[p.store] = (stores[p.store] || 0) + 1; });
      var topStore = Object.keys(stores).sort(function (a, b) { return stores[b] - stores[a]; })[0];
      var topCat = Object.keys(purchases.reduce(function (m, p) { var c = p.category || 'Autre'; m[c] = (m[c] || 0) + 1; return m; }, {})).sort(function (a, b) { return 0; })[0];
      var catMap = purchases.reduce(function (m, p) { var c = p.category || 'Autre'; m[c] = (m[c] || 0) + 1; return m; }, {});
      topCat = Object.keys(catMap).sort(function (a, b) { return catMap[b] - catMap[a]; })[0];
      return board('Analyse de tes achats', [
        tile('shopping-bag', 'Total dépensé', money(total), purchases.length + ' ' + S.plural(purchases.length, 'achat enregistré', 'achats enregistrés')),
        tile('receipt', 'Panier moyen', money(avgP), purchases.length ? 'sur les achats enregistrés' : 'Aucun achat'),
        tile('file-text', 'Avec justificatif', withDoc + ' / ' + purchases.length, withDoc < purchases.length ? 'Il en manque ' + (purchases.length - withDoc) : 'Tous sont documentés'),
        tile('tag', 'Magasin principal', topStore || '—', topCat ? 'Catégorie : ' + topCat : 'Aucune catégorie')
      ], [
        nav('achats.html?new=1', 'plus', 'Ajouter un achat'),
        nav('documents.html', 'file-text', 'Mes documents'),
        nav('garanties.html', 'shield', 'Garanties & retours')
      ], purchases.length && withDoc < purchases.length ? 'Ajoute un ticket ou une facture aux achats sans justificatif pour retrouver la preuve en un geste.' : 'Les justificatifs restent stockés sur cet appareil et ne sont jamais envoyés.', '');
    }

    if (page === 'documents') {
      var bytes = docs.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      var ccount = function (c) { return docs.filter(function (d) { return d.category === c; }).length; };
      var lastDoc = docs.slice().sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); })[0];
      return board('Bibliothèque de preuves', [
        tile('file-text', 'Documents', docs.length, docs.length ? S.fmtBytes(bytes) + ' stockés ici' : 'Aucun fichier'),
        tile('receipt', 'Tickets', ccount('ticket'), 'Photos et tickets de caisse'),
        tile('shield', 'Factures', ccount('facture'), 'PDF et justificatifs'),
        tile('clock', 'Dernier ajout', lastDoc ? safe(function () { return S.fmtDate(S.toISO(new Date(lastDoc.createdAt || Date.now())), 'short'); }, '—') : '—', lastDoc ? lastDoc.name : 'Aucun document')
      ], [
        nav('documents.html?new=1', 'upload', 'Importer'),
        nav('achats.html', 'shopping-bag', 'Achats liés'),
        nav('garanties.html', 'shield', 'Garanties')
      ], 'Ces fichiers restent dans le stockage de ce navigateur et ne sont pas chiffrés : garde ton appareil protégé.', '');
    }

    if (page === 'warranties') {
      var wSoon = warranties.filter(function (w) { return safe(function () { return S.warrantyStatus(w).key; }, '') === 'soon'; }).length;
      var wActive = warranties.filter(function (w) { return safe(function () { return S.warrantyStatus(w).key; }, '') === 'active'; }).length;
      var rSoon = returns.filter(function (r) { return safe(function () { return S.returnStatus(r).key; }, '') === 'soon'; }).length;
      var rActive = returns.filter(function (r) { return safe(function () { return S.returnStatus(r).key; }, '') === 'active'; }).length;
      return board('Surveillance des échéances', [
        tile('shield', 'Garanties actives', wActive, warranties.length + ' ' + S.plural(warranties.length, 'garantie suivie', 'garanties suivies')),
        tile('clock', 'Garanties à surveiller', wSoon, wSoon ? 'Expirent bientôt' : 'Aucune alerte'),
        tile('rotate-ccw', 'Retours ouverts', rActive, returns.length + ' ' + S.plural(returns.length, 'retour suivi', 'retours suivis')),
        tile('bell', 'Retours à surveiller', rSoon, rSoon ? 'Date limite proche' : 'Aucune urgence')
      ], [
        nav('garanties.html?new=warranty', 'plus', 'Nouvelle garantie'),
        nav('garanties.html?new=return', 'rotate-ccw', 'Nouveau retour'),
        nav('achats.html', 'shopping-bag', 'Voir les achats')
      ], 'SAVELY n’invente aucune durée ni date légale : les alertes viennent uniquement des informations que tu as saisies.', '');
    }

    if (page === 'promotions') {
      var realized = safe(function () { return S.realizedSavings(); }, 0);
      var used = promos.filter(function (p) { return p.usedAt; }).length;
      var activeP = promos.filter(function (p) { var k = safe(function () { return S.promoStatus(p).key; }, 'expired'); return k === 'active' || k === 'soon'; });
      var potential = activeP.reduce(function (a, p) { return a + (Number(p.gain) || 0); }, 0);
      var best = activeP.slice().sort(function (a, b) { return (Number(b.gain) || 0) - (Number(a.gain) || 0); })[0];
      return board('Tes économies en un coup d’œil', [
        tile('piggy-bank', 'Déjà économisé', money(realized), used + ' ' + S.plural(used, 'offre utilisée', 'offres utilisées')),
        tile('trend', 'Gain encore possible', money(potential), activeP.length + ' ' + S.plural(activeP.length, 'offre en cours', 'offres en cours')),
        tile('tag', 'Meilleure offre', best ? money(Number(best.gain) || 0) : '—', best ? (best.title || best.merchant || 'Offre') : 'Aucune offre active'),
        tile('badge-percent', 'Offres suivies', promos.length, promos.length ? 'Toutes confondues' : 'Aucune offre')
      ], [
        nav('promotions.html?new=1', 'plus', 'Ajouter une offre'),
        nav('abonnements.html', 'repeat', 'Abonnements'),
        nav('achats.html', 'shopping-bag', 'Achats')
      ], 'Les suggestions sont calculées depuis tes données locales : aucune offre n’est inventée ni achetée.', '');
    }

    if (page === 'notifications') {
      var unread = safe(function () { return S.unreadCount(); }, 0);
      var latest = notifs.slice().sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); })[0];
      return board('Résumé des rappels', [
        tile('bell', 'Non lues', unread, unread ? 'À consulter' : 'Tout est à jour'),
        tile('check-circle', 'Total', notifs.length, notifs.length + ' ' + S.plural(notifs.length, 'notification', 'notifications')),
        tile('clock', 'Dernière alerte', latest ? safe(function () { return S.fmtDate(S.toISO(new Date(latest.createdAt || Date.now())), 'short'); }, '—') : '—', latest ? latest.title : 'Aucune notification'),
        tile('tag', 'Catégories', unique(notifs, 'type'), 'Paiements, garanties, retours…')
      ], [
        act('notif-filter', 'bell', 'Voir les non lues', ' data-filter="unread"'),
        nav('parametres.html', 'lock', 'Réglages des rappels'),
        nav('abonnements.html', 'repeat', 'Abonnements')
      ], 'Les rappels sont créés localement à partir de tes dates et s’affichent à l’ouverture de l’application.', '');
    }

    if (page === 'settings') {
      var docsBytes = docs.reduce(function (a, d) { return a + (Number(d.size) || 0); }, 0);
      var binfo = safe(function () { return S.backupInfo(); }, { lastAt: 0 });
      var accountLabel = S.account ? (S.account.provider === 'google' ? 'Google' : 'Local') : '—';
      var totalItems = subs.length + purchases.length + docs.length + warranties.length + returns.length + promos.length;
      return board('État de l’application', [
        tile('info', 'Version', 'SAVELY ' + S.APP_VERSION, safe(function () { return S.isStandalone() ? 'Installée en plein écran' : 'Dans le navigateur'; }, 'Dans le navigateur')),
        tile('lock', 'Compte', accountLabel, S.account && S.account.email ? S.account.email : 'Aucun compte connecté'),
        tile('database', 'Données suivies', totalItems, S.fmtBytes(safe(function () { return S.storageBytes() + docsBytes; }, docsBytes)) + ' utilisés'),
        tile('download', 'Dernière sauvegarde', binfo.lastAt ? safe(function () { return S.fmtDate(S.toISO(new Date(binfo.lastAt)), 'short'); }, '—') : 'Jamais', binfo.lastAt ? 'Pense à exporter régulièrement' : 'Aucune sauvegarde exportée')
      ], [
        act('export-backup', 'download', 'Exporter la sauvegarde'),
        nav('confidentialite.html', 'shield-check', 'Confidentialité'),
        nav('aide-ia.html', 'sparkles', 'Aide IA')
      ], 'Sauvegarde et données restent sous ton contrôle : exporte une copie avant de changer d’appareil.', '');
    }

    if (page === 'ai') {
      var sess = S.serverSession, acc = sess && sess.account ? sess.account : null;
      var syncOn = safe(function () { return S.serverSyncEnabled(); }, false);
      return board('Assistant & compte', [
        tile('lock', 'Compte serveur', acc ? 'Connecté' : 'Non synchronisé', acc ? (acc.email || '') : 'Connexion Google requise'),
        tile('shield', 'Rôle', acc && acc.role === 'admin' ? 'Administrateur' : (acc ? 'Utilisateur' : '—'), acc && acc.role === 'admin' ? 'Accès administration' : 'Compte standard'),
        tile('repeat', 'Synchronisation', syncOn ? 'Automatique' : 'Inactive', syncOn ? 'Toutes tes données, en direct' : 'Connexion Google requise'),
        tile('sparkles', 'Assistant', 'Cloudflare Workers AI', 'Réponses générées côté serveur')
      ], [
        nav('aide-ia.html#aiMessages', 'info', 'Ouvrir la conversation'),
        nav('aide-ia.html#syncStatus', 'repeat', 'Voir la synchronisation'),
        nav('parametres.html', 'lock', 'Paramètres')
      ], 'Ne communique jamais de mot de passe, de carte bancaire ni de secret dans la conversation.', '<div class="enh-prompts" aria-label="Questions suggérées"><button type="button" class="enh-prompt" data-enh-prompt="Comment repérer un abonnement que je n’utilise plus ?">Repérer un abonnement inutile</button><button type="button" class="enh-prompt" data-enh-prompt="Comment réduire mon budget abonnements ?">Réduire mon budget</button><button type="button" class="enh-prompt" data-enh-prompt="Comment organiser mes garanties et mes retours ?">Organiser garanties et retours</button></div>');
    }

    return '';
  };
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-enh-prompt]') : null;
    if (!btn) return;
    var input = document.getElementById('aiInput');
    if (!input) return;
    input.value = btn.getAttribute('data-enh-prompt') || '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 2.1 — démarrage, session de compte et service worker hors ligne */
(function (S) {
  'use strict';

  S.boot = function () {
    var bootEl = document.getElementById('boot');
    try {
      var account = typeof S.accountsResume === 'function' ? S.accountsResume() : null;
      if (account) {
        if (S.state.onboarded && typeof S.generateNotifications === 'function') S.generateNotifications();
        S.renderShell();
        S.renderCurrent();
      } else {
        S.showAuthScreen();
      }
      if (bootEl) {
        requestAnimationFrame(function () { bootEl.classList.add('done'); });
        setTimeout(function () { if (bootEl.parentNode) bootEl.remove(); }, 600);
      }
    } catch (err) {
      console.error('SAVELY boot error', err);
      if (bootEl) {
        bootEl.classList.remove('done');
        bootEl.innerHTML = '<img src="./icons/icon-192.png" alt="" width="64" height="64" style="border-radius:18px"><span style="letter-spacing:.02em;font-size:14px;max-width:300px;text-align:center;line-height:1.5">Impossible de démarrer SAVELY. Recharge la page ou vérifie que JavaScript est activé.</span>';
      }
    }

    if ('serviceWorker' in navigator) {
      var register = function () {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function (e) { console.warn('Service worker', e); });
      };
      if (document.readyState === 'complete') register();
      else window.addEventListener('load', register, { once: true });
    }

    window.addEventListener('storage', S.debounce(function (e) {
      if (e.key === S.SESSION_KEY) { location.reload(); return; }
      if (!S.account) return;
      if (e.key === (S.activeStorageKey || S.STORAGE_KEY)) {
        S.loadState();
        if (document.getElementById('view')) S.refresh();
      }
    }, 300));
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', S.boot);
  else S.boot();
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.6 — bouton IA flottant, synchronisation centrale et Apple */
(function (S) {
  'use strict';
  function ensureStyles() {
    if (document.getElementById('savely36-styles')) return;
    var st = document.createElement('style'); st.id = 'savely36-styles';
    st.textContent = '@keyframes savelyPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}.savely-ai-fab{position:fixed;right:16px;bottom:82px;z-index:9500;width:58px;height:58px;border-radius:50%;border:1px solid rgba(52,211,153,.55);background:linear-gradient(145deg,#10B981,#059669);color:#03130d;font-weight:900;font-size:15px;box-shadow:0 10px 30px rgba(16,185,129,.38);cursor:pointer;display:flex;align-items:center;justify-content:center;letter-spacing:.02em}.savely-ai-fab:hover{animation:savelyPulse .9s ease-in-out infinite}.savely-ai-panel{position:fixed;right:16px;bottom:150px;z-index:9501;width:min(365px,calc(100vw - 32px));max-height:min(65vh,520px);display:none;flex-direction:column;border-radius:22px;border:1px solid rgba(52,211,153,.3);background:#0c1412;color:#eef7f3;box-shadow:0 24px 70px rgba(0,0,0,.55);overflow:hidden}.savely-ai-panel.open{display:flex}.savely-ai-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.08);font-weight:800}.savely-ai-body{padding:12px;overflow:auto;display:flex;flex-direction:column;gap:8px;min-height:120px}.savely-ai-msg{max-width:88%;padding:8px 11px;border-radius:14px;font-size:13px;line-height:1.45;white-space:pre-wrap}.savely-ai-msg.user{align-self:flex-end;background:rgba(16,185,129,.25)}.savely-ai-msg.bot{align-self:flex-start;background:rgba(255,255,255,.08)}.savely-ai-form{display:flex;gap:7px;padding:10px;border-top:1px solid rgba(255,255,255,.08)}.savely-ai-form input{flex:1;min-width:0;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:#111c19;color:#fff;padding:10px 11px;font-size:13px}.savely-ai-form button{border:0;border-radius:14px;padding:0 14px;background:#10B981;color:#03130d;font-weight:800;cursor:pointer}';
    document.head.appendChild(st);
  }
  S.openCenterSyncLogin = function () {
    if (document.getElementById('centerSyncLogin')) return;
    var ov = document.createElement('div'); ov.id = 'centerSyncLogin'; ov.style.cssText = 'position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:20px';
    var card = document.createElement('div'); card.style.cssText = 'width:min(420px,100%);background:#0c1412;color:#eef7f3;border:1px solid rgba(52,211,153,.35);border-radius:22px;padding:22px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.55)';
    card.innerHTML = '<div style="font-weight:900;font-size:18px;margin-bottom:8px">Synchroniser avec mon compte</div><p style="font-size:13px;line-height:1.55;opacity:.8;margin:0 0 14px">Connecte-toi avec Google pour relier tes abonnements à ton compte serveur sécurisé. Rien n’est envoyé sans ton accord.</p><div id="centerSyncGoogleSlot"></div><button type="button" id="centerSyncClose" class="btn btn-ghost btn-sm" style="margin-top:12px">Fermer</button>';
    ov.appendChild(card); document.body.appendChild(ov);
    card.querySelector('#centerSyncClose').addEventListener('click', function () { ov.remove(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    var slot = card.querySelector('#centerSyncGoogleSlot');
    if (typeof S.mountGoogleButton === 'function') S.mountGoogleButton(slot, {
      text: 'signin_with',
      onProfile: async function (profile, credential) {
        try {
          await S.serverGoogleSync(credential);
          ov.remove();
          try { await S.syncNow({ silent: true }); } catch (eSync) {}
          if (S.refresh) S.refresh(false);
          S.toast('Compte Google relié — synchronisation automatique activée.');
        } catch (err) { S.toast(err && err.message ? err.message : 'Connexion serveur impossible.', 'error'); }
      },
      onError: function (err) { S.toast(err && err.message ? err.message : 'Connexion Google impossible.', 'error'); }
    });
  };
  window.SAVELY_SYNC_NOW = async function () {
    if (typeof S.handleSyncAction === 'function') return S.handleSyncAction(null);
    if (!S.serverSession) { S.openCenterSyncLogin(); return; }
    try {
      await S.syncNow({ silent: true });
      if (S.refresh) S.refresh(false);
      S.toast('Tout est synchronisé.');
    } catch (err) { S.toast(err && err.message ? err.message : 'Synchronisation impossible.', 'error'); }
  };
  S.enhanceGlobalUI = function () {
    ensureStyles();
    if (!document.getElementById('savelyAiFab')) {
      var fab = document.createElement('button'); fab.id = 'savelyAiFab'; fab.type = 'button'; fab.className = 'savely-ai-fab'; fab.setAttribute('aria-label', 'Ouvrir l’assistant IA SAVELY'); fab.textContent = 'IA';
      var panel = document.createElement('div'); panel.id = 'savelyAiPanel'; panel.className = 'savely-ai-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Assistant IA SAVELY');
      panel.innerHTML = '<div class="savely-ai-head"><span>Assistant IA <small id="savelyAiStatus" style="font-size:10px;font-weight:600;color:#34D399;margin-left:4px"></small></span><span><a href="aide-ia.html" style="color:#34D399;font-size:12px;margin-right:10px;text-decoration:none">Page complète</a><button type="button" id="savelyAiClose" aria-label="Fermer" style="background:none;border:0;color:#fff;font-size:19px;cursor:pointer">×</button></span></div><div class="savely-ai-body" id="savelyAiBody"><div class="savely-ai-msg bot">Bonjour, pose-moi une question sur tes abonnements, tes achats ou SAVELY.</div></div><form class="savely-ai-form" id="savelyAiForm"><input id="savelyAiInput" type="text" maxlength="1000" placeholder="Écris ton message…" aria-label="Message à l’assistant IA"><button type="submit">Envoyer</button></form>';
      document.body.appendChild(fab); document.body.appendChild(panel);
      var history = [];
      function addMsg(role, text) { var b = document.getElementById('savelyAiBody'); var d = document.createElement('div'); d.className = 'savely-ai-msg ' + (role === 'user' ? 'user' : 'bot'); d.textContent = text; b.appendChild(d); b.scrollTop = b.scrollHeight; }
      fab.addEventListener('click', function () { panel.classList.toggle('open'); if (panel.classList.contains('open')) document.getElementById('savelyAiInput').focus(); });
      panel.querySelector('#savelyAiClose').addEventListener('click', function () { panel.classList.remove('open'); });
      panel.querySelector('#savelyAiForm').addEventListener('submit', async function (e) {
        e.preventDefault(); var inp = document.getElementById('savelyAiInput'); var q = inp.value.trim(); if (!q) return; inp.value = ''; addMsg('user', q); history.push({ role: 'user', content: q }); history = history.slice(-12);
        var send = panel.querySelector('.savely-ai-form button'); send.disabled = true;
        try {
          var headers = { 'Content-Type': 'application/json' }; if (S.serverSession && S.serverSession.token) headers.Authorization = 'Bearer ' + S.serverSession.token;
          var res = await fetch(S.VERIFY_ENDPOINT + '/ai/chat', { method: 'POST', headers: headers, body: JSON.stringify({ messages: history }) });
          var data = await res.json(); if (!res.ok || !data.ok) throw new Error((data && data.message) || 'Assistant indisponible.');
          addMsg('assistant', data.answer); history.push({ role: 'assistant', content: data.answer }); history = history.slice(-12);
        } catch (err) { addMsg('assistant', err && err.message ? err.message : 'Assistant indisponible.'); }
        send.disabled = false;
      });
    }
    var view = document.getElementById('view');
    if (view && document.body.dataset.page === 'dashboard') {
      var slot = view.querySelector('[data-sync-slot]');
      if (slot && !document.getElementById('centerSyncBtn')) {
        var hasSession = !!(S.serverSession && S.serverSession.token);
        var syncOn = S.serverSyncEnabled();
        var btn = document.createElement('button');
        btn.type = 'button'; btn.id = 'centerSyncBtn'; btn.className = 'home-quiet-link';
        btn.innerHTML = S.icon('repeat', 16) + ' ' + (hasSession ? (syncOn ? 'Synchroniser' : 'Activer la synchro') : 'Se connecter');
        slot.appendChild(btn);
        var note = document.createElement('div');
        note.id = 'centerSyncCard'; note.className = 'home-tools-note';
        note.innerHTML = '<span id="centerSyncStatus"></span>';
        var bar = view.querySelector('.home-quiet-bar');
        if (bar) bar.insertAdjacentElement('afterend', note);
        var status = note.querySelector('#centerSyncStatus');
        if (typeof S.updateSyncUI === 'function') S.updateSyncUI(); else status.textContent = 'Synchronisation automatique activée pour ' + ((S.serverSession.account && S.serverSession.account.email) || S.serverSession.email || 'ton compte') + '.';
        btn.addEventListener('click', function () {
          if (typeof S.handleSyncAction === 'function') S.handleSyncAction(btn);
          else window.SAVELY_SYNC_NOW();
        });
      }
    }
    if (typeof S.updateSyncUI === 'function') { try { S.updateSyncUI(); } catch (eSyncUI) {} }
  };
  var origRender = S.renderCurrent;
  S.renderCurrent = function () { var r = origRender.apply(S, arguments); try { setTimeout(S.enhanceGlobalUI, 0); } catch (e) {} return r; };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(S.enhanceGlobalUI, 0); });
  else setTimeout(S.enhanceGlobalUI, 0);
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.8 — thème premium connexion et statut IA */
(function (S) {
  'use strict';
  function injectTheme() {
    if (document.getElementById('savely38-styles')) return;
    var st = document.createElement('style'); st.id = 'savely38-styles';
    st.textContent = 'body .auth-screen{background:radial-gradient(900px 500px at 12% 8%,rgba(16,185,129,.18),transparent 55%),radial-gradient(800px 480px at 90% 88%,rgba(52,211,153,.12),transparent 55%),linear-gradient(160deg,#06110d 0%,#081611 48%,#050c0a 100%)!important;padding:28px 18px!important}body .auth-screen .auth-shell{max-width:1180px;gap:34px;align-items:center}body .auth-screen .auth-card{background:linear-gradient(180deg,rgba(17,30,26,.94),rgba(8,17,14,.97))!important;border:1px solid rgba(52,211,153,.24)!important;border-radius:28px!important;box-shadow:0 34px 90px rgba(0,0,0,.52),inset 0 1px 0 rgba(255,255,255,.07)!important;backdrop-filter:blur(22px);padding:32px!important}body .auth-screen .auth-card-head h2{font-size:27px!important;letter-spacing:-.035em;font-weight:900}body .auth-screen .auth-hero h1{font-size:clamp(34px,4.6vw,58px)!important;line-height:1.04;letter-spacing:-.045em;font-weight:900}body .auth-screen .auth-hero h1 em{color:#34D399!important;font-style:normal}body .auth-screen .auth-kicker{border:1px solid rgba(52,211,153,.25);background:rgba(16,185,129,.09);padding:7px 12px;border-radius:999px;display:inline-flex;gap:7px;align-items:center}body .auth-screen .auth-feature{background:rgba(255,255,255,.035)!important;border:1px solid rgba(255,255,255,.07)!important;border-radius:18px!important;padding:13px!important}body .auth-screen .auth-tabs{background:rgba(255,255,255,.045)!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:16px!important;padding:4px!important;gap:4px!important}body .auth-screen .auth-tabs button{border-radius:12px!important;padding:10px 12px!important;font-weight:800}body .auth-screen .auth-tabs button.active{background:linear-gradient(135deg,#10B981,#34D399)!important;color:#03130d!important;box-shadow:0 7px 20px rgba(16,185,129,.3)!important}body .auth-screen .input{height:50px!important;border-radius:14px!important;background:rgba(5,14,11,.72)!important;border:1px solid rgba(255,255,255,.13)!important;padding:0 14px!important;font-size:15px!important;transition:border-color .18s,box-shadow .18s}body .auth-screen .input:focus{border-color:#34D399!important;box-shadow:0 0 0 4px rgba(16,185,129,.15)!important;outline:none!important}body .auth-screen .auth-submit{height:51px!important;border-radius:15px!important;font-weight:900!important;font-size:15px!important;background:linear-gradient(135deg,#10B981,#34D399)!important;color:#03130d!important;box-shadow:0 12px 30px rgba(16,185,129,.3)!important}body .auth-screen .btn-primary:hover{filter:brightness(1.06);transform:translateY(-1px)}body .auth-screen .pwd-toggle{border-radius:12px!important}body .auth-screen .auth-footnote{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:14px;padding:11px 12px;line-height:1.55}body .auth-screen .auth-card-head .auth-card-icon{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:rgba(16,185,129,.14);border:1px solid rgba(52,211,153,.28)}@media(max-width:860px){body .auth-screen{padding:16px 12px!important}body .auth-screen .auth-card{padding:22px!important;border-radius:24px!important}body .auth-screen .auth-hero h1{font-size:32px!important}}';
    document.head.appendChild(st);
  }
  async function updateFabStatus() {
    var el = document.getElementById('savelyAiStatus'); if (!el) return;
    if (!navigator.onLine) { el.textContent = '· indisponible'; el.style.color = '#f87171'; return; }
    el.textContent = '· vérification…'; el.style.color = '#fbbf24';
    try {
      var r = await fetch(S.VERIFY_ENDPOINT + '/health', { cache: 'no-store' }); var d = await r.json();
      if (!r.ok || !d.ok) throw new Error('down');
      el.textContent = '· disponible'; el.style.color = '#34D399';
    } catch (e) { el.textContent = '· indisponible'; el.style.color = '#f87171'; }
  }
  S.updateAiFabStatus = updateFabStatus;
  function bootTheme() { injectTheme(); setTimeout(updateFabStatus, 400); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootTheme); else bootTheme();
  window.addEventListener('online', updateFabStatus);
  window.addEventListener('offline', updateFabStatus);
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.9 — guide utilisateur, visite de démarrage et options d’affichage */
(function (S) {
  'use strict';
  var KEY = 'savely:prefs:v1';
  function loadPrefs() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function savePrefs(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function applyPrefs() {
    var p = loadPrefs();
    document.documentElement.classList.toggle('savely-large-text', !!p.largeText);
    document.documentElement.classList.toggle('savely-reduce-motion', !!p.reduceMotion);
    var fab = document.getElementById('savelyAiFab'), panel = document.getElementById('savelyAiPanel');
    if (fab) fab.style.display = p.hideFab ? 'none' : 'flex';
    if (p.hideFab && panel) panel.classList.remove('open');
  }
  function injectStyles() {
    if (document.getElementById('savely39-styles')) return;
    var st = document.createElement('style'); st.id = 'savely39-styles';
    st.textContent = 'html.savely-large-text{font-size:112.5%}html.savely-reduce-motion *,html.savely-reduce-motion *::before,html.savely-reduce-motion *::after{animation-duration:.001ms!important;transition-duration:.001ms!important;scroll-behavior:auto!important}.savely-help-btn{position:fixed;left:16px;bottom:82px;z-index:9499;border:1px solid rgba(52,211,153,.4);background:rgba(10,21,18,.94);color:#d8f7e9;border-radius:999px;padding:11px 15px;font-weight:800;font-size:13px;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.35);display:flex;align-items:center;gap:7px}.savely-help-panel{position:fixed;left:16px;bottom:140px;z-index:9502;width:min(380px,calc(100vw - 32px));max-height:min(74vh,620px);overflow:auto;background:#0b1512;color:#eef7f3;border:1px solid rgba(52,211,153,.3);border-radius:22px;padding:16px;box-shadow:0 24px 70px rgba(0,0,0,.55);display:none}.savely-help-panel.open{display:block}.savely-help-head{display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:17px;margin-bottom:6px}.savely-help-sub{font-size:12px;color:#9fb8ae;line-height:1.5;margin-bottom:12px}.savely-step{display:flex;gap:10px;padding:10px;border:1px solid rgba(255,255,255,.08);border-radius:14px;margin-bottom:8px;text-decoration:none;color:inherit}.savely-step:hover{border-color:rgba(52,211,153,.45);background:rgba(16,185,129,.06)}.savely-step-num{width:25px;height:25px;border-radius:50%;background:rgba(16,185,129,.18);color:#34D399;font-weight:900;display:grid;place-items:center;flex:0 0 25px;font-size:12px}.savely-step strong{display:block;font-size:13px;margin-bottom:2px}.savely-step span{font-size:11.5px;color:#9fb8ae;line-height:1.45}.savely-pref{display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:13px}.savely-pref input{accent-color:#10B981;width:18px;height:18px}.savely-guide-modal{position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:20px}.savely-guide-card{width:min(560px,100%);max-height:88vh;overflow:auto;background:linear-gradient(180deg,#12231e,#08120f);color:#eef7f3;border:1px solid rgba(52,211,153,.35);border-radius:24px;padding:24px;box-shadow:0 30px 80px rgba(0,0,0,.6)}.savely-guide-card h2{margin:0 0 6px;font-size:23px;letter-spacing:-.03em}.savely-guide-card p{font-size:13px;color:#a8c0b7;line-height:1.55;margin:0 0 15px}';
    document.head.appendChild(st);
  }
  function openHelp() {
    var p = document.getElementById('savelyHelpPanel');
    if (p) { p.classList.toggle('open'); return; }
    p = document.createElement('div'); p.id = 'savelyHelpPanel'; p.className = 'savely-help-panel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Guide SAVELY');
    var prefs = loadPrefs();
    p.innerHTML = '<div class="savely-help-head"><span>Guide SAVELY</span><button type="button" id="savelyHelpClose" aria-label="Fermer" style="background:none;border:0;color:#fff;font-size:20px;cursor:pointer">×</button></div><div class="savely-help-sub">SAVELY sert à suivre ce que tu paies : abonnements, achats, factures et garanties. Commence par une étape, tout reste sur ton appareil sauf si tu choisis de synchroniser.</div>' +
      '<a class="savely-step" href="abonnements.html"><span class="savely-step-num">1</span><div><strong>Ajouter un abonnement</strong><span>Note le prix, la fréquence et la date de renouvellement pour voir ton coût mensuel et annuel.</span></div></a>' +
      '<a class="savely-step" href="achats.html"><span class="savely-step-num">2</span><div><strong>Ajouter un achat ou scanner un ticket</strong><span>Garde la date, le montant et le magasin ; le bouton Lire un ticket peut remplir les champs depuis une photo.</span></div></a>' +
      '<a class="savely-step" href="documents.html"><span class="savely-step-num">3</span><div><strong>Classer factures et documents</strong><span>Range tes justificatifs, garanties et retours pour les retrouver facilement.</span></div></a>' +
      '<a class="savely-step" href="aide-ia.html"><span class="savely-step-num">4</span><div><strong>Synchroniser ou demander à l’IA</strong><span>La synchronisation est optionnelle et demande ton accord. L’IA répond à tes questions depuis la page Aide IA.</span></div></a>' +
      '<div style="margin:14px 0 4px;font-weight:900;font-size:14px">Options d’affichage</div>' +
      '<label class="savely-pref"><span>Grand texte (plus lisible)</span><input type="checkbox" id="prefLarge"' + (prefs.largeText ? ' checked' : '') + '></label>' +
      '<label class="savely-pref"><span>Réduire les animations</span><input type="checkbox" id="prefMotion"' + (prefs.reduceMotion ? ' checked' : '') + '></label>' +
      '<label class="savely-pref"><span>Masquer le bouton IA flottant</span><input type="checkbox" id="prefHideFab"' + (prefs.hideFab ? ' checked' : '') + '></label>' +
      '<label class="savely-pref"><span>Verrouillage auto après 20 min d’inactivité</span><input type="checkbox" id="prefAutoLock"' + (prefs.autoLock ? ' checked' : '') + '></label>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" id="savelyLockNow" class="btn btn-ghost btn-sm">Verrouiller maintenant</button>' +
      '<button type="button" id="savelyReplayGuide" class="btn btn-soft btn-sm">Revoir le guide de démarrage</button></div>';
    document.body.appendChild(p);
    p.querySelector('#savelyHelpClose').addEventListener('click', function () { p.classList.remove('open'); });
    function bind(id, key) { var el = p.querySelector(id); if (!el) return; el.addEventListener('change', function () { var pr = loadPrefs(); pr[key] = el.checked; savePrefs(pr); applyPrefs(); S.toast(el.checked ? 'Option activée.' : 'Option désactivée.'); }); }
    bind('#prefLarge', 'largeText'); bind('#prefMotion', 'reduceMotion'); bind('#prefHideFab', 'hideFab');
    var al = p.querySelector('#prefAutoLock'); if (al) al.addEventListener('change', function () { var pr = loadPrefs(); pr.autoLock = al.checked; savePrefs(pr); S.toast(al.checked ? 'Verrouillage automatique activé.' : 'Verrouillage automatique désactivé.'); });
    var lk = p.querySelector('#savelyLockNow'); if (lk) lk.addEventListener('click', function () { p.classList.remove('open'); if (S.accountsLogout) S.accountsLogout(); });
    p.querySelector('#savelyReplayGuide').addEventListener('click', function () { p.classList.remove('open'); var pr = loadPrefs(); pr.guideDone = false; savePrefs(pr); showWelcome(true); });
  }
  function showWelcome(force) {
    if (document.getElementById('savelyWelcome')) return;
    if (document.getElementById('authScreen')) return;
    var prefs = loadPrefs(); if (prefs.guideDone && !force) return;
    var m = document.createElement('div'); m.id = 'savelyWelcome'; m.className = 'savely-guide-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Bienvenue dans SAVELY');
    m.innerHTML = '<div class="savely-guide-card"><div class="eyebrow" style="color:#34D399;font-weight:800;font-size:11px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:7px">Bienvenue dans SAVELY</div><h2>Ton argent, simple à suivre</h2><p>Voici comment commencer en 4 étapes. Tu peux tout faire à ton rythme, et rien n’est partagé sans ton accord.</p>' +
      '<div class="savely-step"><span class="savely-step-num">1</span><div><strong>Ajoute tes abonnements</strong><span>Renseigne le nom, le montant et la fréquence : SAVELY calcule le total par mois et par an.</span></div></div>' +
      '<div class="savely-step"><span class="savely-step-num">2</span><div><strong>Note tes achats et scanne un ticket</strong><span>Dans Achats, ajoute un achat ou utilise « Lire un ticket » avec une photo pour remplir les montants.</span></div></div>' +
      '<div class="savely-step"><span class="savely-step-num">3</span><div><strong>Range tes documents</strong><span>Factures, garanties et retours sont classés dans Documents et Garanties.</span></div></div>' +
      '<div class="savely-step"><span class="savely-step-num">4</span><div><strong>Utilise l’aide si besoin</strong><span>Le bouton Guide en bas à gauche explique chaque page. Aide IA répond à tes questions ; la synchronisation reste optionnelle.</span></div></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button type="button" id="savelyWelcomeStart" class="btn btn-primary">C’est parti</button><a class="btn btn-ghost" href="abonnements.html">Ajouter un abonnement</a></div></div>';
    document.body.appendChild(m);
    m.querySelector('#savelyWelcomeStart').addEventListener('click', function () { var pr = loadPrefs(); pr.guideDone = true; savePrefs(pr); m.remove(); });
  }
  S.openGuide = openHelp;
  S.actions['open-guide'] = function () { openHelp(); };
  S.enhanceGuideUI = function () {
    injectStyles(); applyPrefs();
    if (document.getElementById('authScreen')) return;
    if (!document.getElementById('savelyHelpBtn')) {
      var b = document.createElement('button'); b.id = 'savelyHelpBtn'; b.type = 'button'; b.className = 'savely-help-btn'; b.setAttribute('aria-label', 'Ouvrir le guide SAVELY'); b.innerHTML = '? Guide';
      b.addEventListener('click', openHelp); document.body.appendChild(b);
    }
    if (document.body.dataset.page === 'dashboard') setTimeout(function () { showWelcome(false); }, 500);
  };
  var orig = S.renderCurrent;
  S.renderCurrent = function () { var r = orig.apply(S, arguments); try { setTimeout(S.enhanceGuideUI, 0); } catch (e) {} return r; };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(S.enhanceGuideUI, 100); }); else setTimeout(S.enhanceGuideUI, 100);
  window.addEventListener('online', applyPrefs);
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 3.9.1 — bouton Admin visible pour le rôle admin */
(function (S) {
  'use strict';
  function injectStyle() { if (document.getElementById('savely-admin-style')) return; var st = document.createElement('style'); st.id = 'savely-admin-style'; st.textContent = '.savely-admin-btn{position:fixed;left:16px;bottom:132px;z-index:9500;display:none;align-items:center;gap:7px;border:1px solid rgba(52,211,153,.55);background:linear-gradient(135deg,rgba(16,185,129,.22),rgba(5,25,19,.95));color:#34D399;border-radius:999px;padding:10px 15px;font-weight:900;font-size:13px;text-decoration:none;box-shadow:0 10px 28px rgba(0,0,0,.35)}.savely-admin-btn.show{display:inline-flex}'; document.head.appendChild(st); }
  S.enhanceAdminButton = function () {
    injectStyle();
    var isAdmin = !!(S.serverSession && S.serverSession.account && S.serverSession.account.role === 'admin');
    var btn = document.getElementById('savelyAdminBtn');
    if (isAdmin && !document.getElementById('authScreen')) {
      if (!btn) { btn = document.createElement('a'); btn.id = 'savelyAdminBtn'; btn.className = 'savely-admin-btn'; btn.href = 'aide-ia.html#adminSection'; btn.setAttribute('aria-label', 'Administration SAVELY'); btn.innerHTML = S.icon('shield', 15) + ' Admin'; document.body.appendChild(btn); }
      btn.classList.add('show');
    } else if (btn) btn.classList.remove('show');
    if (location.pathname.endsWith('aide-ia.html') && location.hash === '#adminSection') setTimeout(function () { var el = document.getElementById('adminSection'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
    if (location.pathname.endsWith('aide-ia.html') && location.hash === '#mailInvoicesPanel') setTimeout(function () { var el = document.getElementById('mailInvoicesPanel'); if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { el.scrollIntoView(); } } }, 300);
  };
  var origRender = S.renderCurrent;
  S.renderCurrent = function () { var r = origRender.apply(S, arguments); try { setTimeout(S.enhanceAdminButton, 50); } catch (e) {} return r; };
  var origServer = S.serverGoogleSync;
  if (typeof origServer === 'function') S.serverGoogleSync = async function () {
    var r = await origServer.apply(S, arguments);
    try {
      var applyAdmin = function () {
        try {
          S.renderShell();
          if (typeof S.renderCurrent === 'function') S.renderCurrent();
          S.enhanceAdminButton();
        } catch (e) {}
      };
      /* L’écran de connexion est retiré après 360 ms : on attend sa disparition pour créer le bouton Admin. */
      if (document.getElementById('authScreen')) setTimeout(applyAdmin, 420);
      else applyAdmin();
    } catch (e) {}
    return r;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(S.enhanceAdminButton, 200); }); else setTimeout(S.enhanceAdminButton, 200);
})(window.SAVELY = window.SAVELY || {});

/* SAVELY 4.0 — sécurité : verrouillage automatique et protection d’affichage */
(function (S) {
  'use strict';
  try { if (window.top !== window.self) { document.documentElement.style.display = 'none'; try { window.top.location = window.self.location; } catch (e) {} } } catch (e) {}
  try { if (location.protocol === 'http:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') location.replace('https://' + location.host + location.pathname + location.search + location.hash); } catch (e) {}
  var IDLE_MS = 20 * 60 * 1000;
  var timer = null;
  function autoLockEnabled() { try { var p = JSON.parse(localStorage.getItem('savely:prefs:v1') || '{}'); return p.autoLock === true; } catch (e) { return false; } }
  function resetIdle() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (document.getElementById('authScreen')) return;
    if (typeof S.accountsCurrent !== 'function' || !S.accountsCurrent()) return;
    if (!autoLockEnabled()) return;
    timer = setTimeout(function () {
      if (document.getElementById('authScreen')) return;
      if (typeof S.accountsCurrent !== 'function' || !S.accountsCurrent()) return;
      try { if (S.accountsLogout) S.accountsLogout(); } catch (e) {}
    }, IDLE_MS);
  }
  ['click', 'keydown', 'pointerdown', 'touchstart', 'scroll'].forEach(function (ev) { document.addEventListener(ev, resetIdle, { passive: true, capture: true }); });
  var origRender = S.renderCurrent;
  S.renderCurrent = function () { var r = origRender.apply(S, arguments); try { setTimeout(resetIdle, 0); } catch (e) {} return r; };
  document.addEventListener('visibilitychange', function () { if (!document.hidden) resetIdle(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(resetIdle, 200); }); else setTimeout(resetIdle, 200);
})(window.SAVELY = window.SAVELY || {});


/* SAVELY 4.6 — notifications push sécurisées et rappels avant paiement */
(function (S) {
  'use strict';
  S.APP_VERSION = '4.8.7';
  var pushPromise = null;
  var keyPromise = null;
  var lastRegisterTry = 0;

  S.b64UrlToUint8Array = function (value) {
    var s = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  };

  S.pushAvailable = function () {
    return !!(S.serverSession && S.serverSession.token && typeof S.VERIFY_ENDPOINT === 'string' && /^https:\/\//.test(S.VERIFY_ENDPOINT) && ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window));
  };

  function serviceWorkerReady() {
    if (!('serviceWorker' in navigator)) return Promise.reject(new Error('Service worker indisponible.'));
    return Promise.race([
      navigator.serviceWorker.ready,
      new Promise(function (_, reject) { setTimeout(function () { reject(new Error('Service worker indisponible sur cet appareil.')); }, 3000); })
    ]);
  }

  S.postPushApi = async function (path, payload) {
    var headers = { 'Content-Type': 'application/json' };
    if (S.serverSession && S.serverSession.token) headers.Authorization = 'Bearer ' + S.serverSession.token;
    var res = await fetch(S.VERIFY_ENDPOINT + path, { method: 'POST', headers: headers, body: JSON.stringify(payload || {}) });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok || !data || !data.ok) {
      var err = new Error((data && data.message) || 'Service de notifications indisponible.');
      err.code = data && data.error || 'push_error';
      err.status = res.status;
      throw err;
    }
    return data;
  };

  S.getPushKey = function () {
    if (keyPromise) return keyPromise;
    keyPromise = S.postPushApi('/push/key', {}).then(function (d) {
      if (!d.key) throw new Error('Clé de notification absente.');
      return d.key;
    }).catch(function (e) { keyPromise = null; throw e; });
    return keyPromise;
  };

  S.subscribePush = async function (opts) {
    opts = opts || {};
    if (!S.pushAvailable()) throw new Error('Connecte ton compte Google et utilise un navigateur compatible pour le push.');
    if (!('Notification' in window) || Notification.permission !== 'granted') throw new Error('Autorisation de notifications requise.');
    if (pushPromise) return pushPromise;
    pushPromise = (async function () {
      try {
        var reg = await serviceWorkerReady();
        var key = await S.getPushKey();
        var keyBytes = S.b64UrlToUint8Array(key);
        var sub = await reg.pushManager.getSubscription();
        if (!sub) {
          try {
            sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes });
          } catch (firstErr) {
            var old = await reg.pushManager.getSubscription().catch(function () { return null; });
            if (old) { try { await old.unsubscribe(); } catch (eOld) {} }
            sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes });
          }
        }
        var tz = 'Europe/Paris';
        try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (eTz) {}
        var saved = await S.postPushApi('/push/subscribe', { subscription: sub.toJSON(), tz: tz });
        S.pushSubscribed = true;
        return { subscription: sub, count: Number(saved.count) || 1 };
      } finally {
        pushPromise = null;
      }
    })();
    return pushPromise;
  };

  S.unsubscribePush = async function (opts) {
    opts = opts || {};
    S.pushSubscribed = false;
    try {
      if (!('serviceWorker' in navigator)) return;
      var reg = await Promise.race([navigator.serviceWorker.ready, new Promise(function (resolve) { setTimeout(function () { resolve(null); }, 1200); })]);
      if (!reg || !reg.pushManager) return;
      var sub = await reg.pushManager.getSubscription();
      if (sub) {
        var endpoint = sub.endpoint;
        try { await S.postPushApi('/push/unsubscribe', { endpoint: endpoint }); } catch (e1) {}
        try { await sub.unsubscribe(); } catch (e2) {}
      } else if (S.serverSession && S.serverSession.token) {
        try { await S.postPushApi('/push/unsubscribe', {}); } catch (e3) {}
      }
    } catch (e) {}
  };

  S.registerPushIfEnabled = function () {
    try {
      if (!S.state || !S.state.settings || !S.state.settings.browserNotifs) return;
      if (!S.pushAvailable() || Notification.permission !== 'granted') return;
      var now = Date.now();
      if (now - lastRegisterTry < 60000) return;
      lastRegisterTry = now;
      S.subscribePush({ silent: true }).then(function () { try { if (document.getElementById('view')) S.refresh(); } catch (e) {} }).catch(function () {});
    } catch (e) {}
  };

  S.sendPushTest = async function () {
    try {
      var r = await S.postPushApi('/push/test', {});
      S.toast('Notification push de test envoyée (' + (Number(r.sent) || 1) + ').');
      return true;
    } catch (e) {
      S.toast((e && e.message) || 'Test push impossible.', 'error');
      return false;
    }
  };

  S.notifyPaymentRemindersNow = function () {
    var today = S.todayISO();
    var limit = Number(S.state.settings.reminderDays);
    if (!isFinite(limit)) limit = 7;
    var due = [];
    (S.state.subscriptions || []).forEach(function (sub) {
      if (!sub || sub.status !== 'active' || !S.parseISO(sub.nextDate)) return;
      var d = S.diffDays(today, sub.nextDate);
      if (d !== null && d <= limit) due.push({ sub: sub, d: d });
    });
    due.sort(function (a, b) { return a.d - b.d; });
    due.slice(0, 3).forEach(function (x) {
      var when = x.d === 0 ? 'aujourd’hui' : (x.d === 1 ? 'demain' : (x.d > 1 ? 'dans ' + x.d + ' jours' : 'en retard'));
      S.deviceNotify({ title: 'Paiement à venir : ' + x.sub.name, body: S.money(x.sub.amount) + ' sera prélevé ' + when + ' (' + S.fmtDate(x.sub.nextDate) + ').', key: 'pay:' + x.sub.id + ':' + x.sub.nextDate });
    });
    return due.length;
  };

  if (!S._pushBootHooked) {
    S._pushBootHooked = true;
    setTimeout(function () { S.registerPushIfEnabled(); }, 1600);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) S.registerPushIfEnabled(); });
    window.addEventListener('online', function () { S.registerPushIfEnabled(); });
    if ('serviceWorker' in navigator) {
      try { navigator.serviceWorker.addEventListener('message', function (ev) { if (ev.data && ev.data.type === 'savely-push-resubscribe') setTimeout(function () { lastRegisterTry = 0; S.registerPushIfEnabled(); }, 200); }); } catch (e) {}
    }
  }
})(window.SAVELY = window.SAVELY || {});


/* SAVELY 4.8.7 — panneau d’administration professionnel */
(function (S) {
  'use strict';
  var state = { users: [], stats: {}, audit: [], server: null, query: '', filter: 'all', loaded: false, loading: false, error: '', actionError: '', latencyMs: 0, updatedAt: 0 };

  function fmtDateTime(ts) {
    if (!ts) return '—';
    try { return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(ts)); } catch (e) { return '—'; }
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    try { return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(ts)); } catch (e) { return '—'; }
  }
  function initialOf(u) {
    var v = String(u && (u.name || u.email) || '?').trim();
    return (v.charAt(0) || '?').toUpperCase();
  }
  function adminHeaders() {
    return { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (S.serverSession && S.serverSession.token ? S.serverSession.token : '') };
  }
  async function postAdmin(path, body) {
    var ctrl = null, timer = null;
    try { ctrl = new AbortController(); timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 12000); } catch (eNoAbort) {}
    try {
      var res = await fetch(S.VERIFY_ENDPOINT + path, { method: 'POST', headers: adminHeaders(), body: JSON.stringify(body || {}), signal: ctrl ? ctrl.signal : undefined });
      var data = null;
      try { data = await res.json(); } catch (eJson) {}
      if (!res.ok || !data || data.ok === false) {
        if (res.status === 401 || res.status === 403) throw new Error('Accès administrateur refusé. Reconnecte-toi avec le compte administrateur.');
        throw new Error((data && data.message) || 'Le serveur n’a pas répondu correctement.');
      }
      return data;
    } catch (err) {
      if (err && err.name === 'AbortError') throw new Error('Le serveur met trop de temps à répondre.');
      throw err;
    } finally { if (timer) clearTimeout(timer); }
  }

  function filteredUsers() {
    var q = S.norm(state.query || '');
    return state.users.filter(function (u) {
      if (q && S.norm((u.name || '') + ' ' + (u.email || '')).indexOf(q) < 0) return false;
      if (state.filter === 'active') return !u.disabled;
      if (state.filter === 'disabled') return !!u.disabled;
      if (state.filter === 'synced') return (u.stateUpdatedAt || 0) > 0;
      if (state.filter === 'google') return u.provider === 'google';
      return true;
    });
  }

  function renderUsers() {
    var out = document.getElementById('adminUsers');
    if (!out) return;
    if (!state.loaded) {
      if (state.error) out.innerHTML = '';
      return;
    }
    var list = filteredUsers();
    if (!list.length) {
      out.innerHTML = '<div class="admin-empty"><div class="admin-empty-ico">' + S.icon('search', 22) + '</div><strong>' + (state.users.length ? 'Aucun compte ne correspond' : 'Aucun compte serveur') + '</strong><span>' + (state.users.length ? 'Essaie un autre nom, un autre e-mail ou retire le filtre.' : 'Les nouveaux comptes apparaîtront ici automatiquement.') + '</span></div>';
      return;
    }
    var self = S.serverSession && S.serverSession.account ? String(S.serverSession.account.email || '').toLowerCase() : '';
    out.innerHTML = list.map(function (u) {
      var email = String(u.email || '');
      var isSelf = email.toLowerCase() === self;
      var canToggle = u.role !== 'admin' && !isSelf;
      var badges = '<span class="badge badge-gray">' + (u.provider === 'google' ? 'Google' : 'Mot de passe') + '</span>' +
        (u.emailVerified ? '<span class="badge badge-green">Vérifié</span>' : '<span class="badge badge-amber">Non vérifié</span>') +
        ((u.subscriptionCount || 0) > 0 ? '<span class="badge badge-violet">' + Number(u.subscriptionCount) + ' abonnement' + (Number(u.subscriptionCount) > 1 ? 's' : '') + '</span>' : '') +
        ((u.pushDevices || 0) > 0 ? '<span class="badge badge-blue">' + Number(u.pushDevices) + ' appareil' + (Number(u.pushDevices) > 1 ? 's' : '') + ' push</span>' : '');
      var meta = '<span><b>Créé</b> ' + S.esc(fmtDate(u.createdAt)) + '</span><span><b>Dernière connexion</b> ' + S.esc(fmtDateTime(u.lastLoginAt)) + '</span>' +
        ((u.stateUpdatedAt || 0) > 0 ? '<span><b>Synchro</b> ' + S.esc(fmtDateTime(u.stateUpdatedAt)) + '</span>' : '');
      var toggle = canToggle ? '<button type="button" class="btn btn-sm admin-toggle ' + (u.disabled ? 'btn-soft' : 'btn-danger') + '" data-admin-toggle="' + S.esc(email) + '" data-admin-disabled="' + (u.disabled ? '1' : '0') + '">' + S.esc(u.disabled ? 'Réactiver' : 'Suspendre') + '</button>' : '';
      return '<article class="admin-user' + (u.disabled ? ' is-disabled' : '') + '">' +
        '<div class="admin-avatar" aria-hidden="true">' + S.esc(initialOf(u)) + '</div>' +
        '<div class="admin-user-main">' +
          '<div class="admin-user-top"><strong class="admin-user-name">' + S.esc(u.name || 'Sans nom') + '</strong>' +
            (isSelf ? '<span class="badge badge-blue">Vous</span>' : '') +
            (u.role === 'admin' ? '<span class="badge badge-green">Admin</span>' : '') +
            (u.disabled ? '<span class="badge badge-red">Suspendu</span>' : '') +
          '</div>' +
          '<div class="admin-user-email">' + S.esc(email) + '</div>' +
          '<div class="admin-badges">' + badges + '</div>' +
          '<div class="admin-meta">' + meta + '</div>' +
        '</div>' + toggle +
      '</article>';
    }).join('');
  }

  function renderAudit() {
    var el = document.getElementById('adminAudit');
    if (!el) return;
    if (!state.loaded) { el.textContent = 'Chargement…'; return; }
    if (!state.audit.length) { el.innerHTML = '<div class="admin-empty-audit">Aucune action administrative récente.</div>'; return; }
    el.innerHTML = state.audit.map(function (a) {
      var label = a.action === 'disable' ? 'Compte suspendu' : a.action === 'enable' ? 'Compte réactivé' : String(a.action || 'Action');
      return '<div class="admin-audit-row"><span class="admin-audit-dot" aria-hidden="true"></span><div><strong>' + S.esc(label) + '</strong> · ' + S.esc(a.target || '') + '<div class="tiny muted">' + S.esc(fmtDateTime(a.at)) + ' · par ' + S.esc(a.by || '') + '</div></div></div>';
    }).join('');
  }

  S.adminRender = function () {
    var sec = document.getElementById('adminSection');
    if (!sec) return;
    var st = state.stats || {};
    var values = [st.accounts, st.activeLast30Days, st.syncedAccounts, st.totalSubscriptions];
    var kpis = sec.querySelectorAll('.admin-kpi-value');
    for (var i = 0; i < kpis.length; i++) {
      kpis[i].textContent = state.loaded ? Number(values[i] || 0).toLocaleString('fr-FR') : '—';
    }
    var badge = document.getElementById('adminServerBadge');
    if (badge) {
      if (state.error) { badge.className = 'badge badge-red'; badge.textContent = 'Hors ligne'; }
      else if (state.server) { badge.className = 'badge badge-green'; badge.textContent = 'Serveur v' + (state.server.version || '—') + ' · ' + Number(state.latencyMs) + ' ms'; }
      else { badge.className = 'badge badge-gray'; badge.textContent = 'Connexion…'; }
    }
    var health = document.getElementById('adminHealthLine');
    if (health) {
      if (!state.loaded) health.textContent = state.error ? 'État du serveur indisponible.' : 'Chargement de l’état du serveur…';
      else health.textContent = 'Vérifiés : ' + Number(st.verifiedAccounts || 0) + ' · Google : ' + Number(st.googleAccounts || 0) + ' · Push : ' + Number(st.pushAccounts || 0) + ' comptes / ' + Number(st.pushDevices || 0) + ' appareils · Suspendus : ' + Number(st.disabledAccounts || 0) + ' · Nouveaux 7 j : ' + Number(st.newLast7Days || 0) + ' · Actualisé à ' + fmtDateTime(state.updatedAt);
    }
    var countAll = document.getElementById('adminCountAll');
    if (countAll) countAll.textContent = String(state.loaded ? state.users.length : 0);
    var chips = sec.querySelectorAll('[data-admin-filter]');
    for (var k = 0; k < chips.length; k++) {
      var active = chips[k].getAttribute('data-admin-filter') === state.filter;
      chips[k].classList.toggle('active', active);
      chips[k].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    var alert = document.getElementById('adminAlert');
    if (alert) {
      var msg = state.actionError || state.error;
      if (msg) { alert.hidden = false; alert.textContent = msg; } else { alert.hidden = true; alert.textContent = ''; }
    }
    renderUsers();
    renderAudit();
  };

  S.adminLoad = async function () {
    if (state.loading) return;
    state.loading = true; state.actionError = '';
    var sec = document.getElementById('adminSection');
    if (sec) sec.setAttribute('aria-busy', 'true');
    var refresh = document.getElementById('adminRefresh');
    if (refresh) refresh.disabled = true;
    var started = Date.now();
    try {
      var data = await postAdmin('/admin/overview', {});
      state.users = Array.isArray(data.users) ? data.users : [];
      state.stats = data.stats || {};
      state.audit = Array.isArray(data.recentAudit) ? data.recentAudit : [];
      state.server = data.server || null;
      state.latencyMs = Date.now() - started;
      state.updatedAt = Date.now();
      state.loaded = true; state.error = '';
    } catch (err) {
      state.error = err && err.message ? err.message : 'Erreur admin.';
    } finally {
      state.loading = false;
      if (sec) sec.removeAttribute('aria-busy');
      if (refresh) refresh.disabled = false;
    }
    S.adminRender();
  };

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }
  S.adminExport = function () {
    if (!state.loaded || !state.users.length) { S.toast('Aucun compte à exporter.', 'error'); return; }
    var rows = [['Nom', 'E-mail', 'Rôle', 'Fournisseur', 'Vérifié', 'Statut', 'Abonnements', 'Appareils push', 'Créé le', 'Dernière connexion']];
    state.users.forEach(function (u) {
      rows.push([u.name || '', u.email || '', u.role || 'user', u.provider === 'google' ? 'Google' : 'Mot de passe', u.emailVerified ? 'Oui' : 'Non', u.disabled ? 'Suspendu' : 'Actif', u.subscriptionCount || 0, u.pushDevices || 0, fmtDateTime(u.createdAt), fmtDateTime(u.lastLoginAt)]);
    });
    var csv = '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n');
    var url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url; a.download = 'savely-comptes-' + S.todayISO() + '.csv'; a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 1500);
    S.toast('Export CSV prêt (' + state.users.length + ' comptes).');
  };

  S.adminMount = function (view) {
    var sec = (view && view.querySelector ? view.querySelector('#adminSection') : null) || document.getElementById('adminSection');
    if (!sec || sec.dataset.adminBound === '1') return;
    sec.dataset.adminBound = '1';
    var search = sec.querySelector('#adminSearch');
    if (search) search.addEventListener('input', function () { state.query = search.value || ''; S.adminRender(); });
    var refresh = sec.querySelector('#adminRefresh');
    if (refresh) refresh.addEventListener('click', function () { S.adminLoad(); });
    var exp = sec.querySelector('#adminExport');
    if (exp) exp.addEventListener('click', function () { S.adminExport(); });
    var chips = sec.querySelectorAll('[data-admin-filter]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        state.filter = this.getAttribute('data-admin-filter') || 'all';
        S.adminRender();
      });
    }
    sec.addEventListener('click', async function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-admin-toggle]') : null;
      if (!btn) return;
      var email = btn.getAttribute('data-admin-toggle') || '';
      var currentlyDisabled = btn.getAttribute('data-admin-disabled') === '1';
      var disable = !currentlyDisabled;
      if (disable) {
        var ok = await S.confirm({ title: 'Suspendre ce compte ?', text: 'Le compte <strong>' + S.esc(email) + '</strong> ne pourra plus se connecter et ses sessions en cours seront révoquées. Tu pourras le réactiver à tout moment.', danger: true, confirmLabel: 'Suspendre' });
        if (!ok) return;
      }
      btn.disabled = true;
      state.actionError = '';
      try {
        await postAdmin('/admin/set-status', { email: email, disabled: disable });
        S.toast(disable ? 'Compte suspendu.' : 'Compte réactivé.');
        await S.adminLoad();
      } catch (err) {
        state.actionError = err && err.message ? err.message : 'Action impossible.';
        S.adminRender();
      } finally { btn.disabled = false; }
    });
    if (!state.loaded && !state.loading) S.adminLoad();
    if (location.hash === '#adminSection') {
      setTimeout(function () { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { sec.scrollIntoView(); } catch (e2) {} } }, 80);
    }
  };
  var origRenderAdmin = S.renderCurrent;
  if (typeof origRenderAdmin === 'function') {
    S.renderCurrent = function () {
      var r = origRenderAdmin.apply(S, arguments);
      try { setTimeout(function () { S.adminMount(document.getElementById('view')); }, 40); } catch (e) {}
      return r;
    };
  }
  try { setTimeout(function () { S.adminMount(document.getElementById('view')); }, 0); } catch (e) {}
})(window.SAVELY = window.SAVELY || {});
