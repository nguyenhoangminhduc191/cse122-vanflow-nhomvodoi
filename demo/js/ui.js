'use strict';

/* VănFlow — giao diện dùng chung: icon, toast, modal, drawer, router, khung trang */

VF.I = {
  home: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
  tasks: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2v4M15 2v4M9 12l2 2 4-4"/></svg>',
  grades: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
  works: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6c-2-1.6-4.5-2-8-2v14c3.5 0 6 .4 8 2 2-1.6 4.5-2 8-2V4c-3.5 0-6 .4-8 2z"/><path d="M12 6v14"/></svg>',
  classes: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.7-3.4 3.3-5 6.5-5s5.8 1.6 6.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 15.2c2.8.2 4.7 1.7 5.3 4.3"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L20 8l-4-4L4 16v4z"/><path d="M13 7l4 4"/></svg>',
  assign: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M12 11v6M9 14h6"/></svg>',
  review: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h9"/></svg>',
  users: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.9-3.8 3.9-5.5 7.5-5.5s6.6 1.7 7.5 5.5"/></svg>',
  settings: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/></svg>',
  outline: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M8 12h12M8 18h12"/><circle cx="4" cy="12" r="1.4"/><circle cx="4" cy="18" r="1.4"/></svg>',
  pen: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.9-3.8 3.9-5.5 7.5-5.5s6.6 1.7 7.5 5.5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  down: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6 11l6 6 6-6"/><path d="M4 21h16"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9M6 13l6-6 6 6"/><path d="M4 3h16"/></svg>'
};

/* ---------- toast / modal / drawer ---------- */
let toastTimer = null;
let undoRef = null;
VF.showToast = function (message, undoFn) {
  const toast = VF.$('#toast');
  clearTimeout(toastTimer);
  undoRef = undoFn || null;
  toast.innerHTML = `<span>${VF.esc(message)}</span>` + (undoFn ? '<button type="button" data-action="undo">Hoàn tác</button>' : '');
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => { toast.classList.remove('is-visible'); undoRef = null; }, undoFn ? 6000 : 3200);
};
VF.undoNow = function () { if (undoRef) { undoRef(); undoRef = null; } VF.$('#toast').classList.remove('is-visible'); };
VF.openModal = function (title, html) {
  VF.$('#modal-title').textContent = title;
  VF.$('#modal-body').innerHTML = html;
  const m = VF.$('#modal');
  if (!m.open) m.showModal();
};
VF.closeModal = function () { const m = VF.$('#modal'); if (m.open) m.close(); };
VF.openDrawer = function (title, html) {
  VF.$('#drawer-title').textContent = title;
  VF.$('#drawer-body').innerHTML = html;
  VF.$('#drawer').hidden = false;
  VF.$('#drawer-scrim').hidden = false;
};
VF.closeDrawer = function () { VF.$('#drawer').hidden = true; VF.$('#drawer-scrim').hidden = true; };

/* ---------- settings / theme ---------- */
VF.applySettings = function () {
  const s = VF.db.settings;
  document.documentElement.style.setProperty('--accent', s.accent);
  document.title = `${s.siteName} — Học Văn hiệu quả`;
  const bar = VF.$('#announce-bar');
  bar.hidden = !(s.announcementOn && s.announcement.trim());
  VF.$('#announce-text').textContent = s.announcement;
  const prefs = VF.session?.prefs || { theme: localStorage.getItem('vanflow-theme') || 'light', font: 100, motion: true };
  document.documentElement.dataset.theme = prefs.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.motion = prefs.motion === false ? 'off' : 'on';
  document.documentElement.style.setProperty('--font-scale', String((prefs.font || 100) / 100));
};

/* ---------- router ---------- */
VF.routes = [];
VF.route = function (pattern, opts) { VF.routes.push({ pattern, segs: pattern.split('/').filter(Boolean), ...opts }); };
VF.current = null;

VF.parseHash = function () {
  const raw = (location.hash || '#/').slice(1);
  const [pathPart, queryPart] = raw.split('?');
  const query = {};
  if (queryPart) for (const kv of queryPart.split('&')) { const [k, v] = kv.split('='); if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || ''); }
  return { path: '/' + pathPart.split('/').filter(Boolean).join('/'), query };
};

VF.matchRoute = function (path) {
  const segs = path.split('/').filter(Boolean);
  for (const r of VF.routes) {
    if (r.segs.length !== segs.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < segs.length; i++) {
      if (r.segs[i].startsWith(':')) params[r.segs[i].slice(1)] = decodeURIComponent(segs[i]);
      else if (r.segs[i] !== segs[i]) { ok = false; break; }
    }
    if (ok) return { route: r, params };
  }
  return null;
};

VF.homeHash = function () {
  if (!VF.session) return '#/';
  return { student: '#/student', teacher: '#/teacher', admin: '#/admin' }[VF.session.role];
};

VF.navigate = function (hash) {
  if (location.hash === hash) VF.renderRoute();
  else location.hash = hash;
};

VF.renderRoute = function () {
  const { path, query } = VF.parseHash();
  if (path === '/' && VF.session) { location.hash = VF.homeHash(); return; }
  const hit = VF.matchRoute(path);
  VF.closeModal(); VF.closeDrawer();
  if (!hit) { VF.current = { path, query, params: {}, route: { render: VF.view404, shell: 'auto', roles: 'public' } }; }
  else {
    const r = hit.route;
    if (r.roles === 'guest' && VF.session) { location.hash = VF.homeHash(); return; }
    if (Array.isArray(r.roles)) {
      if (!VF.session) { VF.pendingHash = location.hash; location.hash = '#/login'; return; }
      if (!r.roles.includes(VF.session.role)) { VF.current = { path, query, params: hit.params, route: { render: VF.view403, shell: 'auto', roles: 'public' } }; VF.paint(); return; }
    }
    VF.current = { path, query, params: hit.params, route: r };
  }
  VF.paint();
};

VF.navItems = function () {
  const role = VF.session.role;
  if (role === 'student') {
    const pending = VF.assignmentsOf(VF.session.classId).filter((a) => ['todo', 'late'].includes(VF.studentStatus(a, VF.session.id))).length;
    return [
      ['#/student', VF.I.home, 'Tổng quan'],
      ['#/tasks', VF.I.tasks, 'Bài tập cần làm', pending],
      ['#/outlines', VF.I.outline, 'Dàn ý của tôi'],
      ['#/writings', VF.I.pen, 'Bài viết của tôi'],
      ['#/grades', VF.I.grades, 'Bảng điểm'],
      ...(VF.db.settings.showWorks ? [['#/works', VF.I.works, 'Thư viện tác phẩm']] : [])
    ];
  }
  if (role === 'teacher') {
    const ids = VF.classesOf(VF.session.id).map((c) => c.id);
    const waiting = VF.db.submissions.filter((s) => s.status === 'submitted' && ids.includes(VF.assignById(s.assignmentId)?.classId)).length;
    return [
      ['#/teacher', VF.I.home, 'Tổng quan'],
      ['#/tworks', VF.I.works, 'Quản lý tác phẩm'],
      ['#/toutlines', VF.I.outline, 'Dàn ý mẫu'],
      ['#/assign', VF.I.assign, 'Giao bài tập'],
      ['#/review', VF.I.review, 'Chấm bài', waiting],
      ['#/gradebook', VF.I.edit, 'Sửa bảng điểm'],
      ['#/classes', VF.I.classes, 'Lớp học']
    ];
  }
  const pendingUsers = VF.db.users.filter((u) => u.status === 'pending').length;
  return [
    ['#/admin', VF.I.home, 'Tổng quan hệ thống'],
    ['#/users', VF.I.users, 'Người dùng', pendingUsers],
    ['#/config', VF.I.settings, 'Cấu hình web']
  ];
};

VF.paint = function () {
  VF.applySettings();
  const r = VF.current.route;
  const shell = r.shell === 'auto' ? (VF.session ? 'app' : 'public') : r.shell;
  const topbar = VF.$('#topbar');
  const site = VF.esc(VF.db.settings.siteName);
  const logo = `<a class="topbar-logo" href="${VF.homeHash()}">${VF.I.works.replace('width="18" height="18"', 'width="24" height="24"')}<span>${site}</span></a>`;
  if (shell === 'public') {
    topbar.className = 'topbar topbar-public';
    topbar.innerHTML = logo + `<nav class="public-nav">
      <a href="#/" class="${VF.current.path === '/' ? 'is-active' : ''}">Trang chủ</a>
      <a href="#/works" class="${VF.current.path.startsWith('/works') || VF.current.path.startsWith('/preview') ? 'is-active' : ''}">Tác phẩm</a>
      <a href="#/notifications" class="${VF.current.path === '/notifications' ? 'is-active' : ''}" ${VF.session ? '' : 'hidden'}>Thông báo</a>
    </nav>
    <div class="topbar-right">
      ${VF.session
        ? `<a class="user-chip" href="#/profile">${VF.avatar(VF.session)}<span class="uc-name">${VF.esc(VF.session.name)}</span></a><a class="btn btn-primary btn-sm" href="${VF.homeHash()}">Vào ứng dụng</a>`
        : `<a class="btn btn-ghost" href="#/login">Đăng nhập</a><a class="btn btn-primary btn-sm" href="#/register">Đăng ký</a>`}
    </div>`;
    VF.$('#shell').hidden = true;
    VF.$('#public-main').hidden = false;
    VF.$('#public-footer').hidden = false;
    VF.$('#public-main').innerHTML = r.render(VF.current.params, VF.current.query);
  } else {
    topbar.className = 'topbar';
    const un = VF.unread(VF.session.id);
    topbar.innerHTML = logo + `<div class="topbar-right">
      <a class="bell" href="#/notifications" aria-label="Thông báo">${VF.I.bell}${un ? `<span class="bell-count">${un}</span>` : ''}</a>
      <span class="role-badge">${VF.ROLE_LABEL[VF.session.role]}</span>
      <a class="user-chip" href="#/profile">${VF.avatar(VF.session)}<span class="uc-name">${VF.esc(VF.session.name)}</span></a>
      <button class="btn btn-ghost" data-action="logout">Đăng xuất</button>
    </div>`;
    VF.$('#shell').hidden = false;
    VF.$('#public-main').hidden = true;
    VF.$('#public-footer').hidden = true;
    VF.$('#sidebar').innerHTML = VF.navItems().map(([href, icon, label, count]) => {
      const base = href.slice(1);
      const active = VF.current.path === base || VF.current.path.startsWith(base + '/');
      return `<a class="nav-item ${active ? 'is-active' : ''}" href="${href}">${icon}<span>${label}</span>${count ? `<span class="nav-count">${count}</span>` : ''}</a>`;
    }).join('') + `<div class="sidebar-foot">
      <span class="chip ${VF.mode === 'server' ? 'chip-green' : 'chip-gray'}">${VF.mode === 'server' ? 'API: JSON Server' : 'Dữ liệu: trình duyệt'}</span>
      <span>${VF.db.settings.siteName} · CSE122 · 2026</span>
    </div>`;
    VF.$('#main').innerHTML = r.render(VF.current.params, VF.current.query);
  }
  window.scrollTo({ top: 0 });
  VF.observeReveals();
};

/* ---------- reveal on scroll ---------- */
let revealObserver = null;
VF.observeReveals = function () {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); revealObserver.unobserve(e.target); }
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => revealObserver.observe(el));
};

/* ---------- shared view helpers ---------- */
VF.head = function (eyebrow, title, sub, actions = '') {
  return `<div class="view-head"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${sub}</p></div>${actions}</div>`;
};
VF.stat = function (label, value, sub, color, tint) {
  return `<div class="card stat-card" style="--stat-color:${color};--stat-tint:${tint}"><span class="stat-label">${label}</span><span class="stat-value">${value}</span><span class="stat-sub">${sub}</span></div>`;
};
VF.taskItem = function (a, sid, withAction = true) {
  const status = VF.studentStatus(a, sid);
  const due = VF.dueInfo(a);
  const cls = VF.classById(a.classId);
  const work = VF.workById(a.workId);
  let action = '';
  if (withAction) {
    if (status === 'todo' || status === 'late') action = `<button class="btn btn-primary btn-sm" data-action="do-task" data-assignment="${a.id}">Làm bài</button>`;
    else action = `<button class="btn btn-secondary btn-sm" data-action="view-submission" data-assignment="${a.id}">${status === 'graded' ? 'Xem điểm' : 'Xem bài nộp'}</button>`;
  }
  return `<div class="card task-item">
    <span class="task-icon ${a.type}">${VF.TYPE_ICON[a.type]}</span>
    <div>
      <div class="task-title">${VF.esc(a.title)}</div>
      <div class="task-meta">
        <span class="chip chip-teal">${VF.TYPE_LABEL[a.type]}</span>
        <span>${VF.esc(work?.title || '?')}</span>·<span>Lớp ${VF.esc(cls?.name || '?')}</span>·<span>Hạn ${VF.fmtDT(a.dueAt)}</span>
        ${VF.STATUS_CHIP[status]}
      </div>
    </div>
    <div class="task-side"><span class="due ${due.cls}" data-due="${a.id}">${due.label}</span>${action}</div>
  </div>`;
};
VF.workCard = function (w, href) {
  return `<a class="card work-card" href="${href}">
    <div class="work-cover" style="background:${w.color}">${VF.esc(w.title)}</div>
    <div class="work-body"><span class="chip chip-teal" style="justify-self:start">${VF.esc(w.genre)} · ${w.year || ''}</span>
    <h3>${VF.esc(w.title)}</h3><span class="work-author">${VF.esc(w.author)}</span>
    <span class="work-link">Xem chi tiết →</span></div>
  </a>`;
};

/* ---------- session ---------- */
VF.login = function (user, silent) {
  VF.session = user;
  localStorage.setItem(VF.SESSION_KEY, user.id);
  VF.log(`${user.name} đăng nhập với vai trò ${VF.ROLE_LABEL[user.role]}.`);
  VF.persist();
  VF.navigate(VF.homeHash());
  if (!silent) VF.showToast(`Xin chào ${user.name}! Bạn đang ở giao diện ${VF.ROLE_LABEL[user.role].toLowerCase()}.`);
};
VF.logout = function () {
  VF.session = null;
  localStorage.removeItem(VF.SESSION_KEY);
  VF.closeModal(); VF.closeDrawer();
  VF.navigate('#/');
  VF.showToast('Đã đăng xuất. Hẹn gặp lại!');
};

/* ---------- live countdown ---------- */
setInterval(() => {
  document.querySelectorAll('[data-due]').forEach((el) => {
    const a = VF.assignById(el.dataset.due);
    if (!a) return;
    const d = VF.dueInfo(a);
    el.textContent = d.label;
    el.className = 'due ' + d.cls;
  });
}, 30000);