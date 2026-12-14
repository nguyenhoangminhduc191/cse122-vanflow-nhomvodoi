'use strict';

/* VănFlow — điểm vào: ủy quyền sự kiện, khởi động phiên và nguồn dữ liệu */

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'undo') { VF.undoNow(); return; }
  if (action === 'logout') { VF.logout(); return; }
  if (action === 'close-modal') { VF.closeModal(); return; }
  if (action === 'close-drawer') { VF.closeDrawer(); return; }
  const fn = VF.actions[action];
  if (fn) fn(el, event);
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  const kind = form.dataset.form;
  if (!kind) return;
  event.preventDefault();
  const fn = VF.forms[kind];
  if (fn) fn(form, new FormData(form));
});

let wrSaveTimer = null;
document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.dataset.olText && VF.outlineDraft) {
    const hit = VF.findNode(VF.outlineDraft.nodes, el.dataset.olText);
    if (hit) hit.node.text = el.value;
    return;
  }
  if (el.id === 'ol-title' && VF.outlineDraft) { VF.outlineDraft.title = el.value; return; }
  if (el.id === 'wr-title' && VF.writingDraft) { VF.writingDraft.title = el.value; return; }
  if (el.id === 'wr-body' && VF.writingDraft) {
    VF.writingDraft.body = el.value;
    const wc = VF.$('#wr-count');
    if (wc) wc.textContent = VF.wordCount(el.value) + ' từ';
    const saved = VF.$('#wr-saved');
    if (saved) saved.textContent = 'Đang soạn…';
    clearTimeout(wrSaveTimer);
    wrSaveTimer = setTimeout(() => {
      const w = VF.wrCollect();
      if (!w) return;
      VF.wrPersist(w);
      const s2 = VF.$('#wr-saved');
      if (s2) s2.textContent = 'Tự lưu nháp lúc ' + VF.fmtDT(w.updatedAt);
    }, 900);
    return;
  }
  if (el.dataset.setting) {
    VF.db.settings[el.dataset.setting] = el.value;
    VF.persist();
    VF.applySettings();
    document.querySelectorAll('.topbar-logo span').forEach((s) => { s.textContent = VF.db.settings.siteName; });
    return;
  }
});

document.addEventListener('change', (event) => {
  const el = event.target;
  const q = VF.parseHash().query;
  if (el.id === 'grade-sort') { VF.navigate('#/grades?sort=' + el.value); return; }
  if (el.id === 'gb-class') { VF.navigate('#/gradebook?class=' + el.value); return; }
  if (el.id === 'gb-assign') { VF.navigate('#/gradebook?class=' + (q.class || VF.classesOf(VF.session.id)[0]?.id) + '&assign=' + el.value); return; }
  if (el.id === 'user-role-filter') { VF.navigate('#/users?role=' + el.value + (q.q ? '&q=' + encodeURIComponent(q.q) : '')); return; }
  if (el.id === 'user-role-select') { VF.$('#user-class-field').hidden = el.value !== 'student'; return; }
  if (el.id === 'reg-role') { VF.$('#reg-class-field').hidden = el.value !== 'student'; return; }
  if (el.id === 'assign-type') { VF.$('#quiz-builder').hidden = el.value !== 'quiz'; return; }
  if (el.id === 'ol-work' && VF.outlineDraft) { VF.outlineDraft.workId = el.value; return; }
  if (el.id === 'wr-work' && VF.writingDraft) { VF.writingDraft.workId = el.value; return; }
  if (el.id === 'data-source') {
    VF.db.settings.dataSource = el.value;
    VF.persist();
    location.reload();
    return;
  }
  if (el.id === 'import-file') {
    const file = el.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        VF.importJSON(String(reader.result));
        VF.showToast('Đã nhập dữ liệu từ db.json.');
        setTimeout(() => location.reload(), 600);
      } catch (err) {
        VF.showToast('File không hợp lệ: ' + err.message);
      }
    };
    reader.readAsText(file);
    return;
  }
  if (el.dataset.settingToggle) {
    VF.db.settings[el.dataset.settingToggle] = el.checked;
    VF.log(`${VF.session.name} ${el.checked ? 'bật' : 'tắt'} tính năng "${el.dataset.settingToggle}".`);
    VF.persist(); VF.paint();
    VF.showToast('Đã cập nhật cấu hình website.');
    return;
  }
  if (el.dataset.pref) {
    VF.session.prefs[el.dataset.pref] = el.dataset.pref === 'font' ? Number(el.value) : el.value;
    VF.persist(); VF.applySettings();
    VF.showToast('Đã lưu cài đặt cá nhân.');
    return;
  }
  if (el.dataset.prefToggle) {
    VF.session.prefs[el.dataset.prefToggle] = el.checked;
    VF.persist(); VF.applySettings();
    VF.showToast('Đã lưu cài đặt cá nhân.');
    return;
  }
});

VF.$('#modal').addEventListener('click', (event) => { if (event.target === VF.$('#modal')) VF.closeModal(); });

function render() {
  VF.renderRoute();
  if (VF.current && VF.current.route.render === VF.viewGuestHome) VF.animateCounters();
}
window.addEventListener('hashchange', render);

(async function boot() {
  await VF.bootStore();
  const sid = localStorage.getItem(VF.SESSION_KEY);
  VF.session = VF.db.users.find((u) => u.id === sid && u.status === 'active') || null;
  if (!location.hash) location.hash = VF.session ? VF.homeHash() : '#/';
  else render();
})();