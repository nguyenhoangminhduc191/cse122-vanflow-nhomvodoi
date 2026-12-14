'use strict';

/* VănFlow — màn hình công khai: trang chủ khách, thư viện, xem trước, đăng nhập/đăng ký/quên mật khẩu, 403/404 */

VF.actions = {};
VF.forms = {};
VF.on = (name, fn) => { VF.actions[name] = fn; };
VF.form = (name, fn) => { VF.forms[name] = fn; };

/* ---------- Trang chủ khách ---------- */
VF.viewGuestHome = function () {
  const s = VF.db.settings;
  const works = VF.db.works.slice(0, 4);
  const graded = VF.db.submissions.filter((x) => x.status === 'graded');
  const avg = graded.length ? (graded.reduce((t, x) => t + x.score, 0) / graded.length).toFixed(1) : '—';
  return `
  <section class="hero">
    <div class="hero-copy reveal">
      <span class="eyebrow">NỀN TẢNG HỌC NGỮ VĂN · 3 VAI TRÒ</span>
      <h1>${VF.esc(s.heroTitle)}</h1>
      <p class="hero-tagline">${VF.esc(s.tagline)}</p>
      <div class="hero-cta">
        ${VF.session ? `<a class="btn btn-primary" href="${VF.homeHash()}">Vào bảng điều khiển</a>` : `<a class="btn btn-primary" href="#/register">Tạo tài khoản miễn phí</a>`}
        <a class="btn btn-secondary" href="#/works">Khám phá tác phẩm</a>
      </div>
      <div class="hero-stats">
        <div><strong data-count="${VF.db.works.length}">0</strong><span>tác phẩm có sẵn</span></div>
        <div><strong data-count="${VF.db.assignments.length}">0</strong><span>bài tập đã giao</span></div>
        <div><strong data-count="${VF.db.classes.length}">0</strong><span>lớp học</span></div>
        <div><strong>${avg}</strong><span>điểm trung bình</span></div>
      </div>
    </div>
    <div class="hero-art reveal" aria-hidden="true">
      ${works.map((w, i) => `<div class="float-card fc${i}" style="background:${w.color}"><span>${VF.esc(w.title)}</span><em>${VF.esc(w.author)}</em></div>`).join('')}
      <div class="hero-ring"></div>
    </div>
  </section>

  <section class="public-section">
    <h2 class="public-title reveal">Học Văn theo một quy trình rõ ràng</h2>
    <div class="grid grid-3">
      ${[
        ['01', 'Đọc hiểu tác phẩm', 'Mỗi tác phẩm kèm tóm tắt, hệ thống nhân vật và dòng sự kiện để nắm chắc trước khi viết.', VF.I.works],
        ['02', 'Lập dàn ý có cấu trúc', 'Dựng cây dàn ý Mở – Thân – Kết bằng thao tác thêm nhánh, sửa, sắp xếp; giáo viên có dàn ý mẫu.', VF.I.outline],
        ['03', 'Viết bài & luyện tập', 'Soạn bài với đếm từ trực tiếp, nộp theo hạn nộp, làm trắc nghiệm tự chấm và xem điểm kèm nhận xét.', VF.I.pen]
      ].map(([n, t, d, ic]) => `<div class="card step-card reveal"><span class="step-num">${n}</span><span class="step-icon">${ic}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </section>

  <section class="public-section">
    <div class="public-head reveal"><h2 class="public-title">Tác phẩm nổi bật</h2><a class="btn btn-secondary btn-sm" href="#/works">Xem tất cả →</a></div>
    <div class="work-grid">${works.map((w) => VF.workCard(w, '#/preview/' + w.id)).join('')}</div>
  </section>

  <section class="public-section">
    <h2 class="public-title reveal">Một nền tảng, ba vai trò</h2>
    <div class="grid grid-3">
      <div class="card role-card reveal"><span class="role-dot" style="background:var(--accent)"></span><h3>Học sinh</h3>
        <ul><li>Thấy lớp và giáo viên phụ trách</li><li>Bài tập đếm ngược hạn nộp</li><li>Dàn ý, bài viết, trắc nghiệm</li><li>Bảng điểm kèm nhận xét</li></ul></div>
      <div class="card role-card reveal"><span class="role-dot" style="background:var(--blue)"></span><h3>Giáo viên</h3>
        <ul><li>Quản lý tác phẩm, nhân vật, sự kiện</li><li>Dựng dàn ý mẫu cho lớp</li><li>Giao bài viết / dàn ý / trắc nghiệm</li><li>Chấm bài và sửa bảng điểm</li></ul></div>
      <div class="card role-card reveal"><span class="role-dot" style="background:var(--amber-bright)"></span><h3>Quản trị viên</h3>
        <ul><li>Duyệt tài khoản giáo viên mới</li><li>Quản lý người dùng và lớp học</li><li>Đổi tên, màu, thông báo toàn web</li><li>Sao lưu / khôi phục dữ liệu</li></ul></div>
    </div>
  </section>

  <section class="cta-band reveal">
    <div><h2>Sẵn sàng học Văn hiệu quả hơn?</h2><p>Đăng ký bằng email, chọn lớp và bắt đầu với bài tập đầu tiên ngay hôm nay.</p></div>
    ${VF.session ? `<a class="btn btn-primary" href="${VF.homeHash()}">Tiếp tục học</a>` : `<a class="btn btn-primary" href="#/register">Đăng ký ngay</a>`}
  </section>`;
};

/* ---------- Thư viện & xem trước tác phẩm ---------- */
VF.viewWorks = function (params, query) {
  const kw = (query.q || '').trim().toLowerCase();
  const genre = query.genre || 'all';
  const list = VF.db.works.filter((w) => (genre === 'all' || w.genre === genre) && (w.title.toLowerCase().includes(kw) || w.author.toLowerCase().includes(kw)));
  const seg = [['all', 'Tất cả'], ['Truyện', 'Truyện'], ['Thơ', 'Thơ']]
    .map(([k, l]) => `<a class="${genre === k ? 'is-active' : ''}" href="#/works?genre=${k}${kw ? '&q=' + encodeURIComponent(kw) : ''}">${l}</a>`).join('');
  const inner = `
    <div class="toolbar">
      <form class="search-form" data-form="work-search"><input type="search" name="q" placeholder="Tìm tác phẩm hoặc tác giả..." value="${VF.esc(query.q || '')}"><button class="btn btn-secondary btn-sm" type="submit">Tìm</button></form>
      <div class="seg">${seg}</div>
    </div>
    <div class="work-grid">${list.length ? list.map((w) => VF.workCard(w, '#/preview/' + w.id)).join('') : '<div class="empty" style="grid-column:1/-1">Không tìm thấy tác phẩm phù hợp.</div>'}</div>`;
  if (VF.session) return VF.head('THƯ VIỆN', 'Tác phẩm Ngữ văn', 'Đọc thông tin, nhân vật và sự kiện; mở bài tập liên quan của lớp bạn.') + inner;
  return `<div class="public-section">${VF.head('THƯ VIỆN', 'Tác phẩm Ngữ văn', 'Xem trước miễn phí không cần tài khoản. Đăng nhập để lập dàn ý và viết bài.')}${inner}</div>`;
};

VF.viewWorkDetail = function (params) {
  const w = VF.workById(params.id);
  if (!w) return VF.view404();
  const related = VF.session?.role === 'student' ? VF.assignmentsOf(VF.session.classId).filter((a) => a.workId === w.id) : [];
  const canEdit = VF.session && (VF.session.role === 'teacher' || VF.session.role === 'admin');
  const body = `
    <div class="work-hero" style="background:${w.color}">
      <div><span class="chip chip-gray" style="background:rgba(255,255,255,.2);color:#fff">${VF.esc(w.genre)} · ${w.year || ''}</span>
      <h1>${VF.esc(w.title)}</h1><p>${VF.esc(w.author)}</p></div>
      ${canEdit ? `<a class="btn btn-secondary btn-sm" href="#/tworks/${w.id}">Quản lý tác phẩm</a>` : ''}
    </div>
    <p class="work-desc">${VF.esc(w.desc)}</p>
    <div class="grid grid-2">
      <div class="card"><h3 class="section-title" style="margin-top:0">Trích đoạn / tóm tắt</h3><div class="excerpt">${VF.esc(w.excerpt)}</div></div>
      <div class="card"><h3 class="section-title" style="margin-top:0">Dòng sự kiện</h3>
        <ol class="timeline">${w.events.map((e) => `<li><span class="tl-when">${VF.esc(e.when)}</span><strong>${VF.esc(e.title)}</strong><p>${VF.esc(e.desc)}</p></li>`).join('') || '<li>Chưa có sự kiện.</li>'}</ol>
      </div>
    </div>
    <h2 class="section-title">Nhân vật</h2>
    <div class="grid grid-3">${w.characters.map((c) => `<div class="card char-card"><span class="char-avatar" style="background:${VF.avatarColor(c.id)}">${VF.esc(VF.initials(c.name))}</span><h3>${VF.esc(c.name)}</h3><span class="chip chip-teal">${VF.esc(c.role)}</span><p>${VF.esc(c.desc)}</p></div>`).join('') || '<div class="empty">Chưa có nhân vật.</div>'}</div>
    ${VF.session?.role === 'student' ? `
      <h2 class="section-title">Bài tập của lớp bạn về tác phẩm này</h2>
      <div class="grid">${related.length ? related.map((a) => VF.taskItem(a, VF.session.id)).join('') : '<div class="empty">Chưa có bài tập nào về tác phẩm này.</div>'}</div>
      <div class="toolbar" style="margin-top:16px">
        <a class="btn btn-primary" href="#/outlines/new?work=${w.id}">Lập dàn ý cho tác phẩm</a>
        <a class="btn btn-secondary" href="#/writings/new?work=${w.id}">Viết bài về tác phẩm</a>
      </div>` : ''}
    ${!VF.session ? `<div class="lock-panel reveal">${VF.I.lock}<div><strong>Mở khóa toàn bộ công cụ học tập</strong><p>Đăng nhập để lập dàn ý, viết bài và làm bài tập về ${VF.esc(w.title)}.</p></div><a class="btn btn-primary" href="#/login">Đăng nhập</a><a class="btn btn-secondary" href="#/register">Đăng ký</a></div>` : ''}`;
  if (VF.session) return VF.head('TÁC PHẨM', VF.esc(w.title), VF.esc(w.author)) + body;
  return `<div class="public-section">${body}</div>`;
};

/* ---------- Đăng nhập / đăng ký / quên mật khẩu ---------- */
VF.viewLogin = function (params, query) {
  const s = VF.db.settings;
  const picks = ['student', 'teacher', 'admin'].map((r) => VF.db.users.find((u) => u.role === r && u.status === 'active')).filter(Boolean);
  const banner = query.registered === 'pending'
    ? '<p class="form-note" style="background:var(--amber-soft);color:var(--amber);padding:9px 12px;border-radius:10px">Tài khoản giáo viên đã tạo và đang chờ quản trị viên duyệt. Bạn sẽ đăng nhập được sau khi được duyệt.</p>'
    : query.registered === 'reset'
      ? '<p class="form-note" style="background:var(--green-soft);color:var(--green);padding:9px 12px;border-radius:10px">Đặt lại mật khẩu thành công. Đăng nhập bằng mật khẩu mới.</p>'
      : '';
  return `<div class="login-screen">
    <div class="login-brand">
      <div class="brand-mark">${VF.I.works.replace('width="18" height="18"', 'width="34" height="34"')}<span>${VF.esc(s.siteName)}</span></div>
      <h1>${VF.esc(s.heroTitle)}</h1>
      <p>${VF.esc(s.tagline)}</p>
      <ul class="brand-points">
        <li><strong>Lớp học rõ ràng</strong> — mỗi học sinh thuộc một lớp, có giáo viên phụ trách.</li>
        <li><strong>Bài tập có hạn nộp</strong> — đếm ngược thời gian, không bỏ lỡ deadline.</li>
        <li><strong>Bảng điểm minh bạch</strong> — giáo viên chấm, học sinh xem kèm nhận xét.</li>
      </ul>
      <p class="brand-note">Nguồn dữ liệu: ${VF.mode === 'server' ? 'JSON Server (localhost:3000)' : 'trình duyệt của bạn'} · mật khẩu mẫu <code>demo123</code></p>
    </div>
    <div class="login-card">
      <h2>Đăng nhập</h2>
      <p class="login-sub">Chọn nhanh một tài khoản mẫu hoặc nhập email của bạn.</p>
      ${banner}
      <div class="quick-accounts">${picks.map((u) => {
        const meta = u.role === 'student'
          ? `Học sinh lớp ${VF.classById(u.classId)?.name || '?'} · GV ${VF.userById(VF.classById(u.classId)?.teacherId)?.name || '—'}`
          : u.role === 'teacher' ? `Giáo viên phụ trách ${VF.classesOf(u.id).map((c) => c.name).join(', ') || '—'}` : 'Toàn quyền cấu hình website';
        return `<button type="button" class="quick-account" data-action="quick-login" data-user="${u.id}">${VF.avatar(u)}<span class="qa-meta"><strong>${VF.esc(u.name)}</strong><span>${VF.esc(meta)}</span></span></button>`;
      }).join('')}</div>
      <div class="login-divider"><span>hoặc</span></div>
      <form class="login-form" data-form="login">
        <label>Email<input type="email" name="email" required placeholder="ban@vanflow.local" autocomplete="username"></label>
        <label>Mật khẩu<input type="password" name="password" required placeholder="demo123" autocomplete="current-password"></label>
        <p class="form-error" id="login-error" hidden></p>
        <button type="submit" class="btn btn-primary btn-block">Đăng nhập</button>
        <div class="auth-links"><a href="#/forgot">Quên mật khẩu?</a><a href="#/register">Chưa có tài khoản? Đăng ký</a></div>
      </form>
    </div>
  </div>`;
};

VF.viewRegister = function () {
  if (!VF.db.settings.allowRegister) return `<div class="public-section"><div class="empty">Quản trị viên đang tạm tắt đăng ký. Vui lòng quay lại sau hoặc liên hệ giáo viên của bạn.</div></div>`;
  return `<div class="auth-wrap"><div class="login-card auth-card">
    <h2>Đăng ký tài khoản</h2>
    <p class="login-sub">Học sinh được vào ngay sau khi đăng ký. Giáo viên mới cần quản trị viên duyệt.</p>
    <form class="login-form" data-form="register">
      <label class="field">Họ và tên<input name="name" required maxlength="50" placeholder="VD: Nguyễn Văn A"></label>
      <label class="field">Email<input name="email" type="email" required placeholder="ban@vanflow.local"></label>
      <div class="grid grid-2" style="gap:12px">
        <label class="field">Mật khẩu<input name="password" type="password" required minlength="6" placeholder="Tối thiểu 6 ký tự"></label>
        <label class="field">Nhập lại mật khẩu<input name="confirm" type="password" required minlength="6"></label>
      </div>
      <div class="grid grid-2" style="gap:12px">
        <label class="field">Bạn là<select name="role" id="reg-role"><option value="student">Học sinh</option><option value="teacher">Giáo viên</option></select></label>
        <label class="field" id="reg-class-field">Lớp học<select name="classId">${VF.db.classes.map((c) => `<option value="${c.id}">Lớp ${c.name} — GV ${VF.esc(VF.userById(c.teacherId)?.name || '?')}</option>`).join('')}</select></label>
      </div>
      <p class="form-error" id="reg-error" hidden></p>
      <button class="btn btn-primary btn-block" type="submit">Tạo tài khoản</button>
      <div class="auth-links"><a href="#/login">Đã có tài khoản? Đăng nhập</a></div>
    </form>
  </div></div>`;
};

VF.forgotState = null;
VF.viewForgot = function () {
  const st = VF.forgotState;
  return `<div class="auth-wrap"><div class="login-card auth-card">
    <h2>Quên mật khẩu</h2>
    <p class="login-sub">Nhập email đã đăng ký. Bản demo không gửi email thật nên mã xác nhận hiện ngay trong hộp thư mô phỏng bên dưới.</p>
    ${!st ? `
      <form class="login-form" data-form="forgot-request">
        <label class="field">Email<input name="email" type="email" required placeholder="ban@vanflow.local"></label>
        <p class="form-error" id="forgot-error" hidden></p>
        <button class="btn btn-primary btn-block" type="submit">Gửi mã xác nhận</button>
        <div class="auth-links"><a href="#/login">Quay lại đăng nhập</a></div>
      </form>` : `
      <div class="demo-mail">${VF.I.mail}<div><strong>Hộp thư mô phỏng gửi ${VF.esc(st.email)}</strong><p>Mã xác nhận của bạn: <code class="mail-code">${st.code}</code> (hiệu lực trong phiên này)</p></div></div>
      <form class="login-form" data-form="forgot-reset">
        <label class="field">Mã xác nhận<input name="code" required maxlength="6" placeholder="6 chữ số"></label>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Mật khẩu mới<input name="password" type="password" required minlength="6"></label>
          <label class="field">Nhập lại<input name="confirm" type="password" required minlength="6"></label>
        </div>
        <p class="form-error" id="forgot-error" hidden></p>
        <button class="btn btn-primary btn-block" type="submit">Đặt lại mật khẩu</button>
        <div class="auth-links"><a href="#/forgot" data-action="forgot-restart">Gửi lại mã / đổi email</a></div>
      </form>`}
  </div></div>`;
};

/* ---------- 403 / 404 ---------- */
VF.view403 = function () {
  const need = VF.current?.route?.roles;
  return `<div class="error-page">
    <div class="error-art err-403"><span>403</span>${VF.I.lock.replace('width="18" height="18"', 'width="46" height="46"')}</div>
    <h1>Khu vực này không dành cho vai trò của bạn</h1>
    <p>${VF.session ? `Bạn đang đăng nhập với vai trò <strong>${VF.ROLE_LABEL[VF.session.role]}</strong>. ` : ''}Hãy quay về bảng điều khiển của mình, hoặc đăng nhập bằng tài khoản có quyền phù hợp.</p>
    <div class="hero-cta" style="justify-content:center">
      <a class="btn btn-primary" href="${VF.homeHash()}">Về trang của tôi</a>
      ${VF.session ? '<button class="btn btn-secondary" data-action="logout">Đăng nhập tài khoản khác</button>' : '<a class="btn btn-secondary" href="#/login">Đăng nhập</a>'}
    </div>
  </div>`;
};
VF.view404 = function () {
  return `<div class="error-page">
    <div class="error-art err-404"><span>404</span>${VF.I.works.replace('width="18" height="18"', 'width="46" height="46"')}</div>
    <h1>Không tìm thấy trang bạn mở</h1>
    <p>Đường dẫn <code>${VF.esc(VF.current?.path || '')}</code> không tồn tại hoặc đã bị di chuyển. Kiểm tra lại địa chỉ, hoặc bắt đầu từ trang chủ.</p>
    <div class="hero-cta" style="justify-content:center">
      <a class="btn btn-primary" href="${VF.homeHash()}">Về trang chủ</a>
      <a class="btn btn-secondary" href="#/works">Xem thư viện tác phẩm</a>
    </div>
  </div>`;
};

/* ---------- routes ---------- */
VF.route('/', { roles: 'public', shell: 'auto', render: VF.viewGuestHome });
VF.route('/works', { roles: 'public', shell: 'auto', render: VF.viewWorks });
VF.route('/works/:id', { roles: 'public', shell: 'auto', render: VF.viewWorkDetail });
VF.route('/preview/:id', { roles: 'public', shell: 'auto', render: VF.viewWorkDetail });
VF.route('/login', { roles: 'guest', shell: 'public', render: VF.viewLogin });
VF.route('/register', { roles: 'guest', shell: 'public', render: VF.viewRegister });
VF.route('/forgot', { roles: 'guest', shell: 'public', render: VF.viewForgot });
VF.route('/403', { roles: 'public', shell: 'auto', render: VF.view403 });
VF.route('/404', { roles: 'public', shell: 'auto', render: VF.view404 });

/* ---------- handlers ---------- */
VF.on('quick-login', (el) => VF.login(VF.userById(el.dataset.user)));
VF.on('forgot-restart', () => { VF.forgotState = null; });

VF.form('login', (form, fd) => {
  const email = String(fd.get('email')).trim().toLowerCase();
  const password = String(fd.get('password'));
  const err = VF.$('#login-error');
  const user = VF.db.users.find((u) => u.email.toLowerCase() === email);
  const fail = (msg) => { err.textContent = msg; err.hidden = false; };
  if (!user) return fail('Email không tồn tại. Thử tài khoản gợi ý phía trên hoặc đăng ký mới.');
  if (user.status === 'pending') return fail('Tài khoản đang chờ quản trị viên duyệt.');
  if (user.status === 'locked') return fail('Tài khoản đã bị khóa. Liên hệ quản trị viên.');
  if ((user.password || 'demo123') !== password) return fail('Mật khẩu không đúng. Tài khoản mẫu dùng demo123.');
  err.hidden = true;
  const target = VF.pendingHash;
  VF.pendingHash = null;
  VF.login(user);
  if (target && target !== '#/login') VF.navigate(target);
});

VF.form('register', (form, fd) => {
  const err = VF.$('#reg-error');
  const fail = (msg) => { err.textContent = msg; err.hidden = false; };
  const name = String(fd.get('name')).trim();
  const email = String(fd.get('email')).trim().toLowerCase();
  const password = String(fd.get('password'));
  const confirm = String(fd.get('confirm'));
  const role = String(fd.get('role'));
  if (name.length < 2) return fail('Họ tên quá ngắn.');
  if (VF.db.users.some((u) => u.email.toLowerCase() === email)) return fail('Email đã được đăng ký. Hãy đăng nhập hoặc dùng email khác.');
  if (password.length < 6) return fail('Mật khẩu cần tối thiểu 6 ký tự.');
  if (password !== confirm) return fail('Mật khẩu nhập lại không khớp.');
  const user = {
    id: VF.uid(), role, name, email, password,
    status: role === 'teacher' ? 'pending' : 'active',
    classId: role === 'student' ? String(fd.get('classId')) : undefined,
    prefs: { theme: 'light', font: 100, motion: true, notifyGrade: true, notifyAssign: true }
  };
  VF.db.users.push(user);
  VF.log(`${name} đăng ký tài khoản ${VF.ROLE_LABEL[role]}${role === 'teacher' ? ' (chờ duyệt)' : ''}.`);
  if (role === 'teacher') {
    VF.db.users.filter((u) => u.role === 'admin').forEach((a) => VF.notify(a.id, 'account', `${name} đăng ký vai trò giáo viên, chờ bạn duyệt.`, '#/users'));
    VF.persist();
    VF.navigate('#/login?registered=pending');
    VF.showToast('Đã gửi yêu cầu đăng ký giáo viên tới quản trị viên.');
  } else {
    VF.persist();
    VF.login(user);
    VF.showToast(`Chào ${name}! Bạn đã vào lớp ${VF.classById(user.classId)?.name || '?'}.`);
  }
});

VF.form('forgot-request', (form, fd) => {
  const email = String(fd.get('email')).trim().toLowerCase();
  const err = VF.$('#forgot-error');
  const user = VF.db.users.find((u) => u.email.toLowerCase() === email);
  if (!user) { err.textContent = 'Email chưa đăng ký trong hệ thống.'; err.hidden = false; return; }
  VF.forgotState = { email, userId: user.id, code: String(Math.floor(100000 + Math.random() * 900000)) };
  VF.renderRoute();
});

VF.form('forgot-reset', (form, fd) => {
  const err = VF.$('#forgot-error');
  const fail = (msg) => { err.textContent = msg; err.hidden = false; };
  const st = VF.forgotState;
  if (!st) return fail('Phiên đặt lại đã hết hạn, hãy gửi lại mã.');
  if (String(fd.get('code')).trim() !== st.code) return fail('Mã xác nhận không đúng.');
  const p = String(fd.get('password'));
  if (p.length < 6) return fail('Mật khẩu cần tối thiểu 6 ký tự.');
  if (p !== String(fd.get('confirm'))) return fail('Mật khẩu nhập lại không khớp.');
  const user = VF.userById(st.userId);
  user.password = p;
  VF.forgotState = null;
  VF.log(`${user.name} đặt lại mật khẩu qua mã xác nhận.`);
  VF.persist();
  VF.navigate('#/login?registered=reset');
});

VF.form('work-search', (form, fd) => {
  const q = String(fd.get('q') || '').trim();
  const genre = VF.parseHash().query.genre || 'all';
  VF.navigate('#/works?genre=' + genre + (q ? '&q=' + encodeURIComponent(q) : ''));
});

/* đếm số tăng dần ở trang chủ khách */
VF.animateCounters = function () {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 900);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
};