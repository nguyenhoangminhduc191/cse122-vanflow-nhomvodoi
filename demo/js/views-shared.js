'use strict';

/* VănFlow — màn hình chung cho mọi vai trò: hồ sơ, cài đặt cá nhân, thông báo */

VF.viewProfile = function () {
  const me = VF.session;
  const cls = me.role === 'student' ? VF.classById(me.classId) : null;
  return VF.head('TÀI KHOẢN', 'Hồ sơ cá nhân', 'Thông tin hiển thị với giáo viên và bạn học; đổi mật khẩu tại đây.') + `
    <div class="grid grid-2">
      <form class="card" data-form="profile" style="display:grid;gap:12px;align-content:start">
        <div style="display:flex;gap:14px;align-items:center">${VF.avatar(me, 'qa-avatar avatar-lg')}<div><strong style="font-size:17px">${VF.esc(me.name)}</strong><br><span class="form-note">${VF.esc(me.email)}</span></div></div>
        <label class="field">Họ và tên<input name="name" required maxlength="50" value="${VF.esc(me.name)}"></label>
        <label class="field">Email (không đổi được)<input value="${VF.esc(me.email)}" disabled></label>
        <p style="margin:0">Vai trò: <span class="chip chip-teal">${VF.ROLE_LABEL[me.role]}</span>
        ${cls ? ` · Lớp: <strong>${VF.esc(cls.name)}</strong> · GV phụ trách: <strong>${VF.esc(VF.userById(cls.teacherId)?.name || '—')}</strong>` : ''}
        ${me.role === 'teacher' ? ` · Lớp phụ trách: <strong>${VF.classesOf(me.id).map((c) => c.name).join(', ') || '—'}</strong>` : ''}</p>
        <button class="btn btn-primary" type="submit">Lưu hồ sơ</button>
      </form>
      <form class="card" data-form="password" style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Đổi mật khẩu</h3>
        <label class="field">Mật khẩu hiện tại<input name="current" type="password" required></label>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Mật khẩu mới<input name="next" type="password" required minlength="6"></label>
          <label class="field">Nhập lại<input name="confirm" type="password" required minlength="6"></label>
        </div>
        <p class="form-error" id="pw-error" hidden></p>
        <button class="btn btn-secondary" type="submit">Cập nhật mật khẩu</button>
        <p class="form-note">Mật khẩu mới áp dụng từ lần đăng nhập sau trên mọi thiết bị dùng chung nguồn dữ liệu.</p>
      </form>
    </div>`;
};

VF.viewSettings = function () {
  const p = VF.session.prefs || (VF.session.prefs = { theme: 'light', font: 100, motion: true, notifyGrade: true, notifyAssign: true });
  return VF.head('TÀI KHOẢN', 'Cài đặt cá nhân', 'Giao diện và thông báo của riêng bạn, lưu theo tài khoản.') + `
    <div class="grid grid-2">
      <div class="card">
        <h3 style="margin:0 0 6px">Giao diện</h3>
        <label class="field" style="margin-bottom:12px">Chế độ màu<select data-pref="theme">
          <option value="light" ${p.theme !== 'dark' ? 'selected' : ''}>Sáng</option>
          <option value="dark" ${p.theme === 'dark' ? 'selected' : ''}>Tối</option>
        </select></label>
        <label class="field" style="margin-bottom:12px">Cỡ chữ<select data-pref="font">
          ${[90, 100, 110, 120].map((f) => `<option value="${f}" ${Number(p.font) === f ? 'selected' : ''}>${f}%${f === 100 ? ' (mặc định)' : ''}</option>`).join('')}
        </select></label>
        <div class="toggle-row">
          <div class="tr-meta"><strong>Hiệu ứng chuyển động</strong><span>Tắt nếu bạn muốn giao diện đứng yên, đỡ rối mắt</span></div>
          <label class="switch"><input type="checkbox" data-pref-toggle="motion" ${p.motion !== false ? 'checked' : ''}><span class="track"></span></label>
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 6px">Thông báo</h3>
        <div class="toggle-row">
          <div class="tr-meta"><strong>Khi có điểm mới</strong><span>Nhận thông báo mỗi khi giáo viên chấm bài của bạn</span></div>
          <label class="switch"><input type="checkbox" data-pref-toggle="notifyGrade" ${p.notifyGrade !== false ? 'checked' : ''}><span class="track"></span></label>
        </div>
        <div class="toggle-row">
          <div class="tr-meta"><strong>Khi có bài tập mới</strong><span>Nhận thông báo khi lớp được giao bài</span></div>
          <label class="switch"><input type="checkbox" data-pref-toggle="notifyAssign" ${p.notifyAssign !== false ? 'checked' : ''}><span class="track"></span></label>
        </div>
        <p class="form-note" style="margin-top:10px">Thông báo vẫn được ghi vào hộp thư; tắt mục nào thì mục đó không hiện chuông đếm số.</p>
      </div>
    </div>`;
};

VF.viewNotifications = function (params, query) {
  const onlyUnread = query.filter === 'unread';
  const mine = VF.db.notifications.filter((n) => n.userId === VF.session.id && (!onlyUnread || !n.read));
  const icons = { grade: '🏅', assign: '📌', system: '🔔', account: '👤' };
  const seg = [['all', 'Tất cả'], ['unread', 'Chưa đọc']]
    .map(([k, l]) => `<a href="#/notifications?filter=${k}" class="${(query.filter || 'all') === k ? 'is-active' : ''}">${l}</a>`).join('');
  return VF.head('TÀI KHOẢN', 'Thông báo', `${VF.unread(VF.session.id)} thông báo chưa đọc.`,
    `<div class="toolbar" style="margin:0"><div class="seg">${seg}</div><button class="btn btn-secondary btn-sm" data-action="read-all">Đánh dấu đã đọc tất cả</button></div>`) + `
    <div class="grid">${mine.length ? mine.map((n) => `
      <a class="card notif ${n.read ? '' : 'is-unread'}" href="${VF.esc(n.link || '#/')}" data-action="open-notif" data-notif="${n.id}">
        <span class="notif-icon">${icons[n.type] || '🔔'}</span>
        <div><p style="margin:0;font-weight:${n.read ? 500 : 700}">${VF.esc(n.text)}</p><span class="form-note">${VF.timeAgo(n.at)}</span></div>
        ${n.read ? '' : '<span class="notif-dot"></span>'}
      </a>`).join('') : '<div class="empty">Không có thông báo nào trong mục này.</div>'}</div>`;
};

VF.route('/profile', { roles: ['student', 'teacher', 'admin'], shell: 'app', render: VF.viewProfile });
VF.route('/settings', { roles: ['student', 'teacher', 'admin'], shell: 'app', render: VF.viewSettings });
VF.route('/notifications', { roles: ['student', 'teacher', 'admin'], shell: 'app', render: VF.viewNotifications });

VF.form('profile', (form, fd) => {
  VF.session.name = String(fd.get('name')).trim();
  VF.log(`${VF.session.name} cập nhật hồ sơ cá nhân.`);
  VF.persist(); VF.paint();
  VF.showToast('Đã lưu hồ sơ.');
});
VF.form('password', (form, fd) => {
  const err = VF.$('#pw-error');
  const fail = (m) => { err.textContent = m; err.hidden = false; };
  if (String(fd.get('current')) !== (VF.session.password || 'demo123')) return fail('Mật khẩu hiện tại không đúng.');
  const next = String(fd.get('next'));
  if (next.length < 6) return fail('Mật khẩu mới cần tối thiểu 6 ký tự.');
  if (next !== String(fd.get('confirm'))) return fail('Mật khẩu nhập lại không khớp.');
  VF.session.password = next;
  VF.persist(); form.reset(); err.hidden = true;
  VF.showToast('Đã đổi mật khẩu thành công.');
});
VF.on('read-all', () => {
  VF.db.notifications.forEach((n) => { if (n.userId === VF.session.id) n.read = true; });
  VF.persist(); VF.paint();
  VF.showToast('Đã đánh dấu tất cả là đã đọc.');
});
VF.on('open-notif', (el) => {
  const n = VF.db.notifications.find((x) => x.id === el.dataset.notif);
  if (n && !n.read) { n.read = true; VF.persist(); }
});