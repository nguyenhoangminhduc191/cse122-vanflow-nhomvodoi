'use strict';

/* VănFlow — giao diện quản trị: tổng quan, người dùng, cấu hình hệ thống */

VF.viewAdminHome = function () {
  const graded = VF.db.submissions.filter((s) => s.status === 'graded').length;
  const pending = VF.db.users.filter((u) => u.status === 'pending');
  return VF.head('QUẢN TRỊ', 'Tổng quan hệ thống', 'Theo dõi người dùng, lớp học, nguồn dữ liệu và nhật ký hoạt động.') + `
    <div class="grid grid-4">
      ${VF.stat('Người dùng', VF.db.users.length, `${VF.db.users.filter((u) => u.role === 'student').length} học sinh · ${VF.db.users.filter((u) => u.role === 'teacher').length} giáo viên`, 'var(--accent-deep)', 'var(--accent-soft)')}
      ${VF.stat('Lớp học', VF.db.classes.length, VF.db.classes.map((c) => c.name).join(' · '), 'var(--blue)', 'var(--blue-soft)')}
      ${VF.stat('Bài tập', VF.db.assignments.length, 'trên toàn hệ thống', 'var(--amber)', 'var(--amber-soft)')}
      ${VF.stat('Bài đã chấm', graded, `${VF.db.submissions.length - graded} bài chờ chấm`, 'var(--green)', 'var(--green-soft)')}
    </div>
    ${pending.length ? `<h2 class="section-title">Chờ duyệt (${pending.length})</h2>
    <div class="grid">${pending.map((u) => `<div class="card task-item"><span class="task-icon viet">${VF.avatar(u)}</span>
      <div><div class="task-title">${VF.esc(u.name)}</div><div class="task-meta"><span>${VF.esc(u.email)}</span>·<span class="chip chip-amber">Đăng ký ${VF.ROLE_LABEL[u.role]}</span></div></div>
      <div class="task-side"><button class="btn btn-primary btn-sm" data-action="approve-user" data-user="${u.id}">Duyệt</button>
      <button class="btn btn-danger btn-sm" data-action="delete-user" data-user="${u.id}">Từ chối</button></div></div>`).join('')}</div>` : ''}
    <div class="grid grid-2" style="margin-top:16px">
      <div class="card"><h3 style="margin:0 0 8px">Nguồn dữ liệu</h3>
        <p style="margin:0 0 8px"><span class="chip ${VF.mode === 'server' ? 'chip-green' : 'chip-gray'}">${VF.mode === 'server' ? 'JSON Server đang nối' : 'Lưu trong trình duyệt'}</span></p>
        <p class="form-note">${VF.mode === 'server' ? 'Mọi thao tác CRUD được đồng bộ tới http://localhost:3000 theo thời gian thực.' : 'Chạy server JSON Server (xem server/README.md) rồi chọn nguồn "JSON Server" trong Cấu hình web để nối API giả lập.'}</p>
        <a class="btn btn-secondary btn-sm" href="#/config">Mở cấu hình</a>
      </div>
      <div class="card"><h3 style="margin:0 0 8px">Tác phẩm & học liệu</h3>
        <p class="form-note" style="margin-bottom:10px">${VF.db.works.length} tác phẩm · ${VF.db.works.reduce((t, w) => t + w.characters.length, 0)} nhân vật · ${VF.db.works.reduce((t, w) => t + w.events.length, 0)} sự kiện · ${VF.db.outlines.filter((o) => o.template).length} dàn ý mẫu.</p>
        <a class="btn btn-secondary btn-sm" href="#/tworks">Quản lý tác phẩm</a>
      </div>
    </div>
    <h2 class="section-title">Nhật ký hoạt động</h2>
    <div class="card"><ul class="activity-list">${VF.db.activity.slice(0, 20).map((g) => `<li><span class="activity-dot"></span><span>${VF.esc(g.text)}</span><span class="activity-time">${VF.timeAgo(g.at)}</span></li>`).join('') || '<li>Chưa có hoạt động.</li>'}</ul></div>`;
};

VF.viewAdminUsers = function (params, query) {
  const kw = (query.q || '').trim().toLowerCase();
  const role = query.role || 'all';
  const list = VF.db.users.filter((u) => (role === 'all' || u.role === role) && (u.name.toLowerCase().includes(kw) || u.email.toLowerCase().includes(kw)));
  const roleOpts = [['all', 'Mọi vai trò'], ['student', 'Học sinh'], ['teacher', 'Giáo viên'], ['admin', 'Quản trị']]
    .map(([k, l]) => `<option value="${k}" ${role === k ? 'selected' : ''}>${l}</option>`).join('');
  const statusChip = { active: '<span class="chip chip-green">Hoạt động</span>', pending: '<span class="chip chip-amber">Chờ duyệt</span>', locked: '<span class="chip chip-red">Bị khóa</span>' };
  return VF.head('QUẢN TRỊ', 'Quản lý người dùng', 'Thêm, sửa vai trò / lớp / trạng thái hoặc xóa tài khoản. Thay đổi áp dụng ngay.',
    '<button class="btn btn-primary" data-action="add-user">+ Thêm người dùng</button>') + `
    <div class="toolbar">
      <form class="search-form" data-form="user-search"><input type="search" name="q" placeholder="Tìm theo tên hoặc email..." value="${VF.esc(query.q || '')}"><button class="btn btn-secondary btn-sm" type="submit">Tìm</button></form>
      <select id="user-role-filter">${roleOpts}</select>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Người dùng</th><th>Email</th><th>Vai trò</th><th>Lớp</th><th>Trạng thái</th><th style="text-align:right">Thao tác</th></tr></thead>
      <tbody>${list.map((u) => `<tr>
        <td><span class="student-cell">${VF.avatar(u)}${VF.esc(u.name)}</span></td>
        <td>${VF.esc(u.email)}</td>
        <td><span class="chip ${u.role === 'admin' ? 'chip-red' : u.role === 'teacher' ? 'chip-blue' : 'chip-teal'}">${VF.ROLE_LABEL[u.role]}</span></td>
        <td>${u.role === 'student' ? VF.esc(VF.classById(u.classId)?.name || 'Chưa xếp') : u.role === 'teacher' ? (VF.classesOf(u.id).map((c) => c.name).join(', ') || '—') : '—'}</td>
        <td>${statusChip[u.status || 'active']}</td>
        <td style="text-align:right;white-space:nowrap">
          ${u.status === 'pending' ? `<button class="btn btn-primary btn-sm" data-action="approve-user" data-user="${u.id}">Duyệt</button>` : ''}
          <button class="btn btn-secondary btn-sm" data-action="edit-user" data-user="${u.id}">Sửa</button>
          <button class="btn btn-danger btn-sm" data-action="delete-user" data-user="${u.id}" ${u.id === VF.session.id ? 'disabled title="Không thể tự xóa chính mình"' : ''}>Xóa</button>
        </td></tr>`).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--ink-3)">Không tìm thấy người dùng.</td></tr>'}</tbody>
    </table></div>`;
};

VF.viewAdminConfig = function () {
  const s = VF.db.settings;
  const swatches = ['#0F766E', '#1D4ED8', '#7C3AED', '#B45309', '#BE123C', '#15803D'];
  return VF.head('QUẢN TRỊ', 'Cấu hình website', 'Mọi chỉnh sửa áp dụng trực tiếp lên giao diện của tất cả vai trò — thử đổi tên web hoặc màu chủ đạo và quan sát.') + `
    <div class="grid grid-2">
      <div class="card" style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Nhận diện trang web</h3>
        <label class="field">Tên website<input data-setting="siteName" value="${VF.esc(s.siteName)}" maxlength="30"></label>
        <label class="field">Tiêu đề lớn trang chủ / đăng nhập<input data-setting="heroTitle" value="${VF.esc(s.heroTitle)}" maxlength="70"></label>
        <label class="field">Khẩu hiệu (tagline)<textarea data-setting="tagline" rows="2" maxlength="160">${VF.esc(s.tagline)}</textarea></label>
        <label class="field">Màu chủ đạo
          <div style="display:flex;gap:12px;align-items:center">
            <input type="color" data-setting="accent" value="${VF.esc(s.accent)}" style="width:56px;height:38px;padding:3px">
            <div class="swatches">${swatches.map((c) => `<button type="button" class="swatch ${s.accent.toLowerCase() === c.toLowerCase() ? 'is-active' : ''}" style="background:${c}" data-action="swatch" data-color="${c}" aria-label="Màu ${c}"></button>`).join('')}</div>
          </div>
        </label>
      </div>
      <div style="display:grid;gap:16px;align-content:start">
        <div class="card">
          <h3 style="margin:0 0 6px">Bảng thông báo</h3>
          <div class="toggle-row">
            <div class="tr-meta"><strong>Hiện thanh thông báo</strong><span>Thanh vàng chạy trên đầu mọi trang</span></div>
            <label class="switch"><input type="checkbox" data-setting-toggle="announcementOn" ${s.announcementOn ? 'checked' : ''}><span class="track"></span></label>
          </div>
          <label class="field" style="margin-top:10px">Nội dung thông báo<textarea data-setting="announcement" rows="2" maxlength="180">${VF.esc(s.announcement)}</textarea></label>
        </div>
        <div class="card">
          <h3 style="margin:0 0 6px">Tính năng</h3>
          <div class="toggle-row">
            <div class="tr-meta"><strong>Thư viện tác phẩm</strong><span>Cho phép học sinh xem mục Thư viện tác phẩm</span></div>
            <label class="switch"><input type="checkbox" data-setting-toggle="showWorks" ${s.showWorks ? 'checked' : ''}><span class="track"></span></label>
          </div>
          <div class="toggle-row">
            <div class="tr-meta"><strong>Mở đăng ký tự do</strong><span>Tắt để ngừng nhận tài khoản mới từ trang đăng ký</span></div>
            <label class="switch"><input type="checkbox" data-setting-toggle="allowRegister" ${s.allowRegister ? 'checked' : ''}><span class="track"></span></label>
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 6px">Nguồn dữ liệu (JSON Server)</h3>
          <label class="field">Chọn nguồn<select id="data-source">
            <option value="auto" ${s.dataSource === 'auto' ? 'selected' : ''}>Tự động: nối JSON Server nếu đang chạy</option>
            <option value="server" ${s.dataSource === 'server' ? 'selected' : ''}>JSON Server (localhost:3000)</option>
            <option value="local" ${s.dataSource === 'local' ? 'selected' : ''}>Trình duyệt (localStorage)</option>
          </select></label>
          <p class="form-note" style="margin:8px 0">Hiện tại: <span class="chip ${VF.mode === 'server' ? 'chip-green' : 'chip-gray'}">${VF.mode === 'server' ? 'JSON Server' : 'Trình duyệt'}</span> — đổi nguồn sẽ tải lại trang.</p>
          <div class="toolbar" style="margin:0">
            <button class="btn btn-secondary btn-sm" data-action="export-data">${VF.I.down} Xuất db.json</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer">${VF.I.up} Nhập db.json<input type="file" id="import-file" accept=".json,application/json" hidden></label>
          </div>
        </div>
        <div class="card" style="border-color:#FECACA">
          <h3 style="margin:0 0 6px;color:var(--red)">Vùng nguy hiểm</h3>
          <p style="font-size:13px;color:var(--ink-2)">Xóa toàn bộ thay đổi và đưa dữ liệu về trạng thái ban đầu.</p>
          <button class="btn btn-danger" data-action="reset-data">Khôi phục dữ liệu mẫu</button>
        </div>
      </div>
    </div>`;
};

VF.route('/admin', { roles: ['admin'], shell: 'app', render: VF.viewAdminHome });
VF.route('/users', { roles: ['admin'], shell: 'app', render: VF.viewAdminUsers });
VF.route('/config', { roles: ['admin'], shell: 'app', render: VF.viewAdminConfig });

VF.on('add-user', () => VF.userModal(null));
VF.on('edit-user', (el) => VF.userModal(VF.userById(el.dataset.user)));
VF.userModal = function (u) {
  VF.openModal(u ? `Sửa: ${u.name}` : 'Thêm người dùng', `
    <form data-form="user" data-user="${u?.id || ''}" style="display:grid;gap:12px">
      <label class="field">Họ tên<input name="name" required maxlength="50" value="${VF.esc(u?.name || '')}" placeholder="VD: Nguyễn Văn A"></label>
      <label class="field">Email<input name="email" type="email" required value="${VF.esc(u?.email || '')}" placeholder="ten@vanflow.local"></label>
      <div class="grid grid-2" style="gap:12px">
        <label class="field">Vai trò<select name="role" id="user-role-select">
          <option value="student" ${u?.role === 'student' ? 'selected' : ''}>Học sinh</option>
          <option value="teacher" ${u?.role === 'teacher' ? 'selected' : ''}>Giáo viên</option>
          <option value="admin" ${u?.role === 'admin' ? 'selected' : ''}>Quản trị viên</option>
        </select></label>
        <label class="field" id="user-class-field" ${u && u.role !== 'student' ? 'hidden' : ''}>Lớp học<select name="classId">${VF.db.classes.map((c) => `<option value="${c.id}" ${u?.classId === c.id ? 'selected' : ''}>Lớp ${c.name} — GV ${VF.esc(VF.userById(c.teacherId)?.name || '?')}</option>`).join('')}</select></label>
      </div>
      <div class="grid grid-2" style="gap:12px">
        <label class="field">Trạng thái<select name="status">
          <option value="active" ${u?.status !== 'pending' && u?.status !== 'locked' ? 'selected' : ''}>Hoạt động</option>
          <option value="pending" ${u?.status === 'pending' ? 'selected' : ''}>Chờ duyệt</option>
          <option value="locked" ${u?.status === 'locked' ? 'selected' : ''}>Khóa</option>
        </select></label>
        <label class="field">Mật khẩu<input name="password" type="text" value="${VF.esc(u?.password || 'demo123')}" minlength="6"></label>
      </div>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">${u ? 'Lưu thay đổi' : 'Tạo tài khoản'}</button></div>
    </form>`);
};
VF.form('user', (form, fd) => {
  const id = form.dataset.user;
  const email = String(fd.get('email')).trim().toLowerCase();
  if (VF.db.users.find((u) => u.email.toLowerCase() === email && u.id !== id)) { VF.showToast('Email đã tồn tại, hãy dùng email khác.'); return; }
  const role = String(fd.get('role'));
  const data = {
    name: String(fd.get('name')).trim(),
    email, role,
    status: String(fd.get('status')),
    password: String(fd.get('password')) || 'demo123',
    classId: role === 'student' ? String(fd.get('classId')) : undefined
  };
  if (id) {
    const u = VF.userById(id);
    Object.assign(u, data);
    if (role !== 'student') delete u.classId;
    if (u.id === VF.session.id) VF.session = u;
    VF.log(`${VF.session.name} cập nhật tài khoản ${u.name}.`);
    VF.showToast('Đã lưu thay đổi tài khoản.');
  } else {
    const u = { id: VF.uid(), ...data, prefs: { theme: 'light', font: 100, motion: true, notifyGrade: true, notifyAssign: true } };
    VF.db.users.push(u);
    VF.log(`${VF.session.name} tạo tài khoản ${u.name} (${VF.ROLE_LABEL[role]}).`);
    VF.showToast(`Đã tạo tài khoản ${u.name}.`);
  }
  VF.persist(); VF.closeModal(); VF.renderRoute();
});
VF.on('approve-user', (el) => {
  const u = VF.userById(el.dataset.user);
  u.status = 'active';
  VF.notify(u.id, 'account', 'Tài khoản của bạn đã được quản trị viên duyệt. Chào mừng!', VF.homeHash());
  VF.log(`${VF.session.name} duyệt tài khoản ${u.name}.`);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã duyệt ${u.name}. Người này đăng nhập được ngay.`);
});
VF.on('delete-user', (el) => {
  const u = VF.userById(el.dataset.user);
  if (u.id === VF.session.id) return;
  const removedSubs = VF.db.submissions.filter((s) => s.studentId === u.id);
  VF.db.users = VF.db.users.filter((x) => x.id !== u.id);
  VF.db.submissions = VF.db.submissions.filter((s) => s.studentId !== u.id);
  VF.log(`${VF.session.name} xóa tài khoản ${u.name} (${VF.ROLE_LABEL[u.role]}).`);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa ${u.name}.`, () => {
    VF.db.users.push(u); VF.db.submissions.push(...removedSubs);
    VF.persist(); VF.renderRoute(); VF.showToast('Đã khôi phục tài khoản.');
  });
});
VF.on('swatch', (el) => {
  VF.db.settings.accent = el.dataset.color;
  VF.log(`${VF.session.name} đổi màu chủ đạo website sang ${el.dataset.color}.`);
  VF.persist(); VF.paint();
  VF.showToast('Đã đổi màu chủ đạo toàn website.');
});
VF.on('reset-data', () => {
  VF.openModal('Khôi phục dữ liệu mẫu?', `
    <p>Toàn bộ bài tập, điểm số, người dùng và cấu hình sẽ trở về trạng thái ban đầu. Thao tác này không thể hoàn tác.</p>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-danger" data-action="confirm-reset">Xóa & khôi phục</button></div>`);
});
VF.on('confirm-reset', () => {
  VF.resetData();
  VF.session = null;
  localStorage.removeItem(VF.SESSION_KEY);
  VF.closeModal();
  VF.navigate('#/');
  VF.showToast('Đã khôi phục dữ liệu mẫu. Đăng nhập lại để bắt đầu.');
});
VF.on('export-data', () => {
  const blob = new Blob([VF.exportJSON()], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'db.json';
  a.click();
  URL.revokeObjectURL(a.href);
  VF.showToast('Đã tải db.json — đặt vào thư mục server/ rồi chạy JSON Server.');
});
VF.form('user-search', (form, fd) => {
  const q = String(fd.get('q') || '').trim();
  const role = VF.parseHash().query.role || 'all';
  VF.navigate('#/users?role=' + role + (q ? '&q=' + encodeURIComponent(q) : ''));
});