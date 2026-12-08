'use strict';

/* ================= Data ================= */
const DB_KEY = 'vanflow-demo-v2';
const SESSION_KEY = 'vanflow-session-v2';
const DAY = 864e5;

const WORKS = [
  { title: 'Chí Phèo', author: 'Nam Cao', genre: 'Truyện', color: 'linear-gradient(135deg,#0F766E,#115E59)', desc: 'Bi kịch bị cự tuyệt quyền làm người của người nông dân trước Cách mạng, qua hình tượng Chí Phèo và tiếng kêu cuối cùng.' },
  { title: 'Vợ nhặt', author: 'Kim Lân', genre: 'Truyện', color: 'linear-gradient(135deg,#2563EB,#1E40AF)', desc: 'Tình người và khát vọng sống giữa nạn đói 1945, qua câu chuyện Tràng "nhặt" được vợ.' },
  { title: 'Lão Hạc', author: 'Nam Cao', genre: 'Truyện', color: 'linear-gradient(135deg,#B45309,#92400E)', desc: 'Số phận lão nông nghèo, tình thương con chó Vàng và lòng tự trọng đến đau đớn.' },
  { title: 'Viếng lăng Bác', author: 'Viễn Phương', genre: 'Thơ', color: 'linear-gradient(135deg,#7C3AED,#5B21B6)', desc: 'Lòng thành kính và niềm xúc động của nhà thơ cùng nhân dân khi vào lăng viếng Bác.' }
];

const QUIZ = [
  { q: 'Tác giả của truyện ngắn "Chí Phèo" là ai?', options: ['Kim Lân', 'Nam Cao', 'Ngô Tất Tố'], right: 1 },
  { q: 'Lão Hạc đã gửi tiền và vườn cho ai trông nom hộ?', options: ['Binh Tư', 'Lý trưởng', 'Ông giáo'], right: 2 },
  { q: 'Bài thơ "Viếng lăng Bác" do ai sáng tác?', options: ['Viễn Phương', 'Huy Cận', 'Tố Hữu'], right: 0 }
];

const TYPE_LABEL = { viet: 'Bài viết', dany: 'Dàn ý', quiz: 'Trắc nghiệm' };
const TYPE_ICON = { viet: '✍️', dany: '🗂️', quiz: '✅' };
const ROLE_LABEL = { student: 'Học sinh', teacher: 'Giáo viên', admin: 'Quản trị viên' };

function seed() {
  const now = Date.now();
  return {
    settings: {
      siteName: 'VănFlow',
      heroTitle: 'Học Văn theo cách của bạn',
      tagline: 'Đọc hiểu tác phẩm, lập dàn ý, viết bài và luyện tập trên một nền tảng đơn giản, trực quan.',
      announcement: 'Tuần 12: nộp bài phân tích Chí Phèo trước hạn 48 giờ tới. Xem mục Bài tập để biết chi tiết.',
      announcementOn: true,
      accent: '#0F766E',
      showWorks: true
    },
    classes: [
      { id: 'c1', name: '10A1', teacherId: 't1' },
      { id: 'c2', name: '10A2', teacherId: 't2' },
      { id: 'c3', name: '11A3', teacherId: 't1' }
    ],
    users: [
      { id: 't1', role: 'teacher', name: 'Nguyễn Thị Lan', email: 'co.lan@vanflow.local' },
      { id: 't2', role: 'teacher', name: 'Trần Văn Hùng', email: 'thay.hung@vanflow.local' },
      { id: 'a1', role: 'admin', name: 'Đỗ Quản Trị', email: 'admin@vanflow.local' },
      { id: 's1', role: 'student', name: 'Lê Minh Anh', email: 'minhanh@vanflow.local', classId: 'c1' },
      { id: 's2', role: 'student', name: 'Phạm Quốc Bảo', email: 'quocbao@vanflow.local', classId: 'c1' },
      { id: 's3', role: 'student', name: 'Trần Thu Hà', email: 'thuha@vanflow.local', classId: 'c1' },
      { id: 's4', role: 'student', name: 'Ngô Đức Huy', email: 'duchuy@vanflow.local', classId: 'c1' },
      { id: 's5', role: 'student', name: 'Vũ Ngọc Mai', email: 'ngocmai@vanflow.local', classId: 'c2' },
      { id: 's6', role: 'student', name: 'Đặng Văn Nam', email: 'vannam@vanflow.local', classId: 'c2' },
      { id: 's7', role: 'student', name: 'Bùi Khánh Linh', email: 'khanhlinh@vanflow.local', classId: 'c3' },
      { id: 's8', role: 'student', name: 'Đỗ Hoàng Yến', email: 'hoangyen@vanflow.local', classId: 'c3' }
    ],
    assignments: [
      { id: 'a0', title: 'Kiểm tra 15 phút: Thơ hiện đại', work: 'Viếng lăng Bác', type: 'quiz', classId: 'c1', dueAt: new Date(now - 6 * DAY).toISOString(), description: 'Bài trắc nghiệm nhanh về tác giả, tác phẩm thơ hiện đại.', createdBy: 't1', createdAt: new Date(now - 7 * DAY).toISOString() },
      { id: 'a1', title: 'Phân tích nhân vật Chí Phèo', work: 'Chí Phèo', type: 'viet', classId: 'c1', dueAt: new Date(now + 2 * DAY).toISOString(), description: 'Viết bài văn phân tích quá trình tha hóa và thức tỉnh của Chí Phèo. Độ dài 600–800 từ.', createdBy: 't1', createdAt: new Date(now - 2 * DAY).toISOString() },
      { id: 'a2', title: 'Dàn ý: Tình người trong Vợ nhặt', work: 'Vợ nhặt', type: 'dany', classId: 'c1', dueAt: new Date(now + 5 * DAY).toISOString(), description: 'Lập dàn ý chi tiết làm nổi bật tình người giữa nạn đói.', createdBy: 't1', createdAt: new Date(now - 1 * DAY).toISOString() },
      { id: 'a3', title: 'Trắc nghiệm: Lão Hạc', work: 'Lão Hạc', type: 'quiz', classId: 'c1', dueAt: new Date(now + 1 * DAY).toISOString(), description: 'Ba câu hỏi về nhân vật và chi tiết trong truyện.', createdBy: 't1', createdAt: new Date(now - 1 * DAY).toISOString() },
      { id: 'a4', title: 'Cảm nhận khổ cuối Viếng lăng Bác', work: 'Viếng lăng Bác', type: 'viet', classId: 'c1', dueAt: new Date(now - 1 * DAY).toISOString(), description: 'Đoạn văn 200 từ cảm nhận khổ thơ cuối.', createdBy: 't1', createdAt: new Date(now - 4 * DAY).toISOString() },
      { id: 'a5', title: 'Phân tích nhân vật Lão Hạc', work: 'Lão Hạc', type: 'viet', classId: 'c2', dueAt: new Date(now + 3 * DAY).toISOString(), description: 'Bài văn phân tích vẻ đẹp tâm hồn của lão Hạc.', createdBy: 't2', createdAt: new Date(now - 2 * DAY).toISOString() },
      { id: 'a6', title: 'Dàn ý nghị luận xã hội', work: 'Vợ nhặt', type: 'dany', classId: 'c3', dueAt: new Date(now + 4 * DAY).toISOString(), description: 'Dàn ý nghị luận về lòng tự trọng, liên hệ tác phẩm.', createdBy: 't1', createdAt: new Date(now - 1 * DAY).toISOString() }
    ],
    submissions: [
      { id: 'b1', assignmentId: 'a0', studentId: 's1', content: 'Trả lời trắc nghiệm: 3/3 câu đúng.', submittedAt: new Date(now - 6 * DAY).toISOString(), score: 9, feedback: 'Nắm chắc tác giả, tác phẩm. Phát huy!', status: 'graded' },
      { id: 'b2', assignmentId: 'a0', studentId: 's2', content: 'Trả lời trắc nghiệm: 2/3 câu đúng.', submittedAt: new Date(now - 6 * DAY).toISOString(), score: 7.5, feedback: 'Cần xem lại phần thơ hiện đại.', status: 'graded' },
      { id: 'b3', assignmentId: 'a0', studentId: 's3', content: 'Trả lời trắc nghiệm: 2/3 câu đúng.', submittedAt: new Date(now - 6 * DAY).toISOString(), score: 8, feedback: 'Khá tốt.', status: 'graded' },
      { id: 'b4', assignmentId: 'a0', studentId: 's4', content: 'Trả lời trắc nghiệm: 2/3 câu đúng.', submittedAt: new Date(now - 6 * DAY).toISOString(), score: 6.5, feedback: 'Cố gắng hơn ở bài sau.', status: 'graded' },
      { id: 'b5', assignmentId: 'a3', studentId: 's1', content: 'Trả lời trắc nghiệm: 3/3 câu đúng.', submittedAt: new Date(now - 0.4 * DAY).toISOString(), score: 8.5, feedback: 'Làm tốt, cần chú ý chi tiết cuối truyện.', status: 'graded' },
      { id: 'b6', assignmentId: 'a3', studentId: 's2', content: 'Trả lời trắc nghiệm: 3/3 câu đúng.', submittedAt: new Date(now - 0.3 * DAY).toISOString(), score: 9.5, feedback: 'Xuất sắc!', status: 'graded' },
      { id: 'b7', assignmentId: 'a1', studentId: 's1', content: 'Mở bài: Chí Phèo là kiệt tác của Nam Cao về người nông dân bị tha hóa.\nThân bài: Từ anh canh điền hiền lành, nhà tù thực dân đã đẩy Chí vào con đường lưu manh. Tiếng chửi mở đầu là tiếng kêu của một con người đòi được làm người. Gặp Thị Nở, bát cháo hành đánh thức phần người trong Chí. Bị cự tuyệt, Chí giết Bá Kiến rồi tự kết liễu — bi kịch khép lại bằng câu hỏi day dứt.\nKết bài: Giá trị hiện thực và nhân đạo sâu sắc.', submittedAt: new Date(now - 0.2 * DAY).toISOString(), score: null, feedback: '', status: 'submitted' },
      { id: 'b8', assignmentId: 'a1', studentId: 's3', content: 'Bài phân tích Chí Phèo: tập trung vào diễn biến tâm lý sau khi gặp Thị Nở và ý nghĩa của chi tiết bát cháo hành.', submittedAt: new Date(now - 0.5 * DAY).toISOString(), score: null, feedback: '', status: 'submitted' },
      { id: 'b9', assignmentId: 'a5', studentId: 's5', content: 'Bài văn phân tích lão Hạc: lòng tự trọng và tình yêu thương con.', submittedAt: new Date(now - 1 * DAY).toISOString(), score: 8, feedback: 'Luận điểm rõ, cần thêm dẫn chứng.', status: 'graded' },
      { id: 'b10', assignmentId: 'a6', studentId: 's7', content: 'Dàn ý nghị luận về lòng tự trọng, liên hệ nhân vật lão Hạc và Chí Phèo.', submittedAt: new Date(now - 0.1 * DAY).toISOString(), score: null, feedback: '', status: 'submitted' }
    ],
    activity: [
      { id: 'g1', at: new Date(now - 0.1 * DAY).toISOString(), text: 'Bùi Khánh Linh nộp "Dàn ý nghị luận xã hội" (11A3).' },
      { id: 'g2', at: new Date(now - 0.2 * DAY).toISOString(), text: 'Lê Minh Anh nộp "Phân tích nhân vật Chí Phèo" (10A1).' },
      { id: 'g3', at: new Date(now - 0.3 * DAY).toISOString(), text: 'Cô Nguyễn Thị Lan chấm điểm trắc nghiệm Lão Hạc cho 10A1.' },
      { id: 'g4', at: new Date(now - 1 * DAY).toISOString(), text: 'Cô Nguyễn Thị Lan giao bài "Dàn ý: Tình người trong Vợ nhặt" cho 10A1.' }
    ]
  };
}

let db;
try { db = JSON.parse(localStorage.getItem(DB_KEY)) || seed(); } catch { db = seed(); }
if (!db.settings || !db.users) db = seed();

let session = null;
const savedSession = localStorage.getItem(SESSION_KEY);
if (savedSession && db.users.some((u) => u.id === savedSession)) session = db.users.find((u) => u.id === savedSession);

const ui = {
  view: 'home', taskFilter: 'all', gradeSort: 'date', workSearch: '', workGenre: 'all',
  gbClass: null, gbAssign: null, classTab: null, userSearch: '', userRole: 'all'
};
let quizState = null;
let undoRef = null;
let toastTimer = null;

function save() { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
save();

/* ================= Helpers ================= */
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => 'x' + Math.random().toString(36).slice(2, 9);
const userById = (id) => db.users.find((u) => u.id === id);
const classById = (id) => db.classes.find((c) => c.id === id);
const assignById = (id) => db.assignments.find((a) => a.id === id);
const subFor = (aid, sid) => db.submissions.find((s) => s.assignmentId === aid && s.studentId === sid);
const studentsOf = (cid) => db.users.filter((u) => u.role === 'student' && u.classId === cid);
const classesOf = (tid) => db.classes.filter((c) => c.teacherId === tid);
const assignmentsOf = (cid) => db.assignments.filter((a) => a.classId === cid);
const pad = (n) => String(n).padStart(2, '0');

function fmtDT(iso) {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
}
function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 36e5) return `${Math.max(1, Math.round(diff / 6e4))} phút trước`;
  if (diff < DAY) return `${Math.round(diff / 36e5)} giờ trước`;
  return `${Math.round(diff / DAY)} ngày trước`;
}
function dueInfo(a) {
  const diff = new Date(a.dueAt).getTime() - Date.now();
  if (diff < 0) return { label: `Quá hạn ${Math.max(1, Math.ceil(-diff / DAY))} ngày`, cls: 'due-late', late: true };
  if (diff < DAY) return { label: `Còn ${Math.max(1, Math.round(diff / 36e5))} giờ`, cls: 'due-soon', late: false };
  const days = Math.ceil(diff / DAY);
  return { label: `Còn ${days} ngày`, cls: days <= 3 ? 'due-soon' : 'due-ok', late: false };
}
function studentStatus(a, sid) {
  const sub = subFor(a.id, sid);
  if (sub) return sub.status === 'graded' ? 'graded' : 'submitted';
  return dueInfo(a).late ? 'late' : 'todo';
}
const STATUS_CHIP = {
  todo: '<span class="chip chip-amber">Chưa làm</span>',
  late: '<span class="chip chip-red">Quá hạn</span>',
  submitted: '<span class="chip chip-blue">Chờ chấm</span>',
  graded: '<span class="chip chip-green">Đã chấm</span>'
};
function studentAvg(sid) {
  const graded = db.submissions.filter((s) => s.studentId === sid && s.status === 'graded');
  if (!graded.length) return null;
  return graded.reduce((t, s) => t + s.score, 0) / graded.length;
}
function scorePill(score) {
  if (score == null) return '<span class="score-pill score-none">Chưa chấm</span>';
  const cls = score >= 8 ? 'score-good' : score >= 6.5 ? 'score-mid' : 'score-low';
  return `<span class="score-pill ${cls}">${score.toFixed(1)}</span>`;
}
const AV_COLORS = ['#0F766E', '#2563EB', '#B45309', '#7C3AED', '#BE123C', '#15803D', '#0E7490', '#9333EA'];
function avatarColor(id) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return AV_COLORS[h % AV_COLORS.length];
}
function initials(name) {
  const parts = name.trim().split(/\s+/);
  return (parts[parts.length - 2]?.[0] || '') + (parts[parts.length - 1]?.[0] || '');
}
function avatar(user, cls = 'qa-avatar') {
  return `<span class="${cls}" style="background:${avatarColor(user.id)}">${esc(initials(user.name).toUpperCase())}</span>`;
}
function log(text) {
  db.activity.unshift({ id: uid(), at: new Date().toISOString(), text });
  db.activity = db.activity.slice(0, 60);
}

/* ================= Toast / modal / drawer ================= */
function showToast(message, undoFn) {
  const toast = $('#toast');
  clearTimeout(toastTimer);
  undoRef = undoFn || null;
  toast.innerHTML = `<span>${esc(message)}</span>` + (undoFn ? '<button type="button" data-action="undo">Hoàn tác</button>' : '');
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => { toast.classList.remove('is-visible'); undoRef = null; }, undoFn ? 6000 : 3200);
}
function openModal(title, html) {
  $('#modal-title').textContent = title;
  $('#modal-body').innerHTML = html;
  const m = $('#modal');
  if (!m.open) m.showModal();
}
function closeModal() { const m = $('#modal'); if (m.open) m.close(); }
function openDrawer(title, html) {
  $('#drawer-title').textContent = title;
  $('#drawer-body').innerHTML = html;
  $('#drawer').hidden = false;
  $('#drawer-scrim').hidden = false;
}
function closeDrawer() { $('#drawer').hidden = true; $('#drawer-scrim').hidden = true; }

/* ================= Settings / session ================= */
function applySettings() {
  const s = db.settings;
  document.documentElement.style.setProperty('--accent', s.accent);
  document.title = `${s.siteName} - Học Văn hiệu quả`;
  $('#brand-name').textContent = s.siteName;
  $('#brand-hero').textContent = s.heroTitle;
  $('#brand-tagline').textContent = s.tagline;
  $('#topbar-site-name').textContent = s.siteName;
  const bar = $('#announce-bar');
  bar.hidden = !(s.announcementOn && s.announcement.trim());
  $('#announce-text').textContent = s.announcement;
}
function login(user) {
  session = user;
  localStorage.setItem(SESSION_KEY, user.id);
  ui.view = 'home';
  ui.gbClass = null; ui.gbAssign = null; ui.classTab = null;
  log(`${user.name} đăng nhập với vai trò ${ROLE_LABEL[user.role]}.`);
  save();
  renderApp();
  showToast(`Xin chào ${user.name}! Bạn đang ở giao diện ${ROLE_LABEL[user.role].toLowerCase()}.`);
}
function logout() {
  session = null;
  localStorage.removeItem(SESSION_KEY);
  closeModal(); closeDrawer();
  $('#app').hidden = true;
  $('#login-screen').hidden = false;
  renderQuickAccounts();
  window.scrollTo(0, 0);
}

/* ================= Icons ================= */
const I = {
  home: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
  tasks: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2v4M15 2v4M9 12l2 2 4-4"/></svg>',
  grades: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
  works: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6c-2-1.6-4.5-2-8-2v14c3.5 0 6 .4 8 2 2-1.6 4.5-2 8-2V4c-3.5 0-6 .4-8 2z"/><path d="M12 6v14"/></svg>',
  classes: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.7-3.4 3.3-5 6.5-5s5.8 1.6 6.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 15.2c2.8.2 4.7 1.7 5.3 4.3"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L20 8l-4-4L4 16v4z"/><path d="M13 7l4 4"/></svg>',
  assign: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M12 11v6M9 14h6"/></svg>',
  review: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h9"/></svg>',
  users: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.9-3.8 3.9-5.5 7.5-5.5s6.6 1.7 7.5 5.5"/></svg>',
  settings: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/></svg>'
};

function navItems() {
  if (session.role === 'student') {
    const pending = assignmentsOf(session.classId).filter((a) => ['todo', 'late'].includes(studentStatus(a, session.id))).length;
    return [
      ['home', I.home, 'Tổng quan'],
      ['tasks', I.tasks, 'Bài tập cần làm', pending],
      ['grades', I.grades, 'Bảng điểm'],
      ...(db.settings.showWorks ? [['works', I.works, 'Thư viện tác phẩm']] : [])
    ];
  }
  if (session.role === 'teacher') {
    const myClassIds = classesOf(session.id).map((c) => c.id);
    const waiting = db.submissions.filter((s) => s.status === 'submitted' && myClassIds.includes(assignById(s.assignmentId)?.classId)).length;
    return [
      ['home', I.home, 'Tổng quan'],
      ['classes', I.classes, 'Lớp học'],
      ['gradebook', I.edit, 'Sửa bảng điểm'],
      ['assign', I.assign, 'Giao bài tập'],
      ['review', I.review, 'Chấm bài', waiting]
    ];
  }
  return [
    ['home', I.home, 'Tổng quan hệ thống'],
    ['users', I.users, 'Người dùng'],
    ['settings', I.settings, 'Cấu hình web']
  ];
}

/* ================= Render ================= */
function renderQuickAccounts() {
  const picks = [
    db.users.find((u) => u.role === 'student'),
    db.users.find((u) => u.role === 'teacher'),
    db.users.find((u) => u.role === 'admin')
  ].filter(Boolean);
  $('#quick-accounts').innerHTML = picks.map((u) => {
    const meta = u.role === 'student'
      ? `Học sinh lớp ${classById(u.classId)?.name || '?'} · GV ${userById(classById(u.classId)?.teacherId)?.name || '—'}`
      : u.role === 'teacher'
        ? `Giáo viên phụ trách ${classesOf(u.id).map((c) => c.name).join(', ') || '—'}`
        : 'Toàn quyền cấu hình website';
    return `<button type="button" class="quick-account" data-action="quick-login" data-user="${u.id}">
      ${avatar(u)}
      <span class="qa-meta"><strong>${esc(u.name)}</strong><span>${esc(meta)}</span></span>
    </button>`;
  }).join('');
}

function renderApp() {
  $('#login-screen').hidden = true;
  $('#app').hidden = false;
  applySettings();
  $('#role-badge').textContent = ROLE_LABEL[session.role];
  $('#user-chip').innerHTML = `${avatar(session)}<span class="uc-name">${esc(session.name)}</span>`;
  $('#sidebar').innerHTML = navItems().map(([view, icon, label, count]) =>
    `<button class="nav-item ${ui.view === view ? 'is-active' : ''}" data-action="nav" data-view="${view}">${icon}<span>${label}</span>${count ? `<span class="nav-count">${count}</span>` : ''}</button>`
  ).join('') + `<div class="sidebar-foot">Bản demo tương tác<br>Dữ liệu lưu trong trình duyệt · 2026</div>`;
  renderView();
}

function renderView() {
  const main = $('#main');
  const r = session.role;
  const views = {
    student: { home: viewStudentHome, tasks: viewStudentTasks, grades: viewStudentGrades, works: viewWorks },
    teacher: { home: viewTeacherHome, classes: viewTeacherClasses, gradebook: viewGradebook, assign: viewAssign, review: viewReview },
    admin: { home: viewAdminHome, users: viewAdminUsers, settings: viewAdminSettings }
  };
  const fn = views[r][ui.view] || views[r].home;
  main.innerHTML = fn();
  window.scrollTo({ top: 0 });
}

function head(eyebrow, title, sub, actions = '') {
  return `<div class="view-head"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${sub}</p></div>${actions}</div>`;
}
function stat(label, value, sub, color, tint) {
  return `<div class="card stat-card" style="--stat-color:${color};--stat-tint:${tint}"><span class="stat-label">${label}</span><span class="stat-value">${value}</span><span class="stat-sub">${sub}</span></div>`;
}
function taskItem(a, sid, withAction = true) {
  const status = studentStatus(a, sid);
  const due = dueInfo(a);
  const cls = classById(a.classId);
  let action = '';
  if (withAction) {
    if (status === 'todo' || status === 'late') action = `<button class="btn btn-primary btn-sm" data-action="do-task" data-assignment="${a.id}">Làm bài</button>`;
    else if (status === 'submitted') action = `<button class="btn btn-secondary btn-sm" data-action="view-submission" data-assignment="${a.id}">Xem bài nộp</button>`;
    else action = `<button class="btn btn-secondary btn-sm" data-action="view-submission" data-assignment="${a.id}">Xem điểm</button>`;
  }
  return `<div class="card task-item">
    <span class="task-icon ${a.type}">${TYPE_ICON[a.type]}</span>
    <div>
      <div class="task-title">${esc(a.title)}</div>
      <div class="task-meta">
        <span class="chip chip-teal">${TYPE_LABEL[a.type]}</span>
        <span>${esc(a.work)}</span>·<span>Lớp ${esc(cls?.name || '?')}</span>·<span>Hạn ${fmtDT(a.dueAt)}</span>
        ${STATUS_CHIP[status]}
      </div>
    </div>
    <div class="task-side"><span class="due ${due.cls}">${due.label}</span>${action}</div>
  </div>`;
}

/* ---------- Student ---------- */
function viewStudentHome() {
  const cls = classById(session.classId);
  const teacher = userById(cls?.teacherId);
  const list = assignmentsOf(session.classId);
  const pending = list.filter((a) => ['todo', 'late'].includes(studentStatus(a, session.id)));
  const waiting = list.filter((a) => studentStatus(a, session.id) === 'submitted');
  const avg = studentAvg(session.id);
  const upcoming = pending.slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  const recentGraded = db.submissions.filter((s) => s.studentId === session.id && s.status === 'graded')
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 3);
  return head('HỌC SINH', `Chào ${esc(session.name.split(' ').pop())}!`, 'Theo dõi lớp học, hạn nộp và điểm số của bạn.') + `
    <div class="class-banner">
      <span class="class-avatar">${esc(cls?.name || '?')}</span>
      <div>
        <div class="class-name">Lớp ${esc(cls?.name || 'chưa xếp')}</div>
        <div class="class-meta">
          <span>Giáo viên phụ trách: <strong>${esc(teacher?.name || 'Chưa phân công')}</strong></span>
          <span>Sĩ số: <strong>${studentsOf(session.classId).length} học sinh</strong> · Liên hệ: ${esc(teacher?.email || '—')}</span>
        </div>
      </div>
    </div>
    <div class="grid grid-4">
      ${stat('Bài tập cần làm', pending.length, 'gồm cả bài quá hạn', 'var(--amber)', 'var(--amber-soft)')}
      ${stat('Đang chờ chấm', waiting.length, 'bài đã nộp', 'var(--blue)', 'var(--blue-soft)')}
      ${stat('Điểm trung bình', avg == null ? '—' : avg.toFixed(1), 'trên các bài đã chấm', 'var(--accent-deep)', 'var(--accent-soft)')}
      ${stat('Hạn gần nhất', upcoming.length ? dueInfo(upcoming[0]).label : 'Không có', upcoming.length ? esc(upcoming[0].title) : 'Bạn đã làm hết bài', 'var(--red)', 'var(--red-soft)')}
    </div>
    <h2 class="section-title">Hạn nộp sắp tới</h2>
    <div class="grid">${upcoming.length ? upcoming.slice(0, 4).map((a) => taskItem(a, session.id)).join('') : '<div class="empty">🎉 Bạn đã hoàn thành mọi bài tập được giao.</div>'}</div>
    <h2 class="section-title">Điểm gần đây</h2>
    <div class="grid">${recentGraded.length ? recentGraded.map((s) => {
      const a = assignById(s.assignmentId);
      return `<div class="card task-item"><span class="task-icon ${a?.type || 'viet'}">${TYPE_ICON[a?.type] || '📄'}</span>
        <div><div class="task-title">${esc(a?.title || 'Bài tập')}</div><div class="task-meta">${esc(s.feedback || 'Chưa có nhận xét')}</div></div>
        <div class="task-side">${scorePill(s.score)}</div></div>`;
    }).join('') : '<div class="empty">Chưa có bài nào được chấm.</div>'}</div>`;
}

function viewStudentTasks() {
  const list = assignmentsOf(session.classId).slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  const filtered = list.filter((a) => ui.taskFilter === 'all' || studentStatus(a, session.id) === ui.taskFilter || (ui.taskFilter === 'todo' && studentStatus(a, session.id) === 'late'));
  const seg = [['all', 'Tất cả'], ['todo', 'Cần làm'], ['submitted', 'Chờ chấm'], ['graded', 'Đã chấm']]
    .map(([k, label]) => `<button data-action="task-filter" data-filter="${k}" class="${ui.taskFilter === k ? 'is-active' : ''}">${label}</button>`).join('');
  return head('HỌC SINH', 'Bài tập cần làm', `Bài tập cô/thầy giao cho lớp ${esc(classById(session.classId)?.name || '?')}.`, `<div class="seg">${seg}</div>`) +
    `<div class="grid">${filtered.length ? filtered.map((a) => taskItem(a, session.id)).join('') : '<div class="empty">Không có bài tập nào trong mục này.</div>'}</div>`;
}

function viewStudentGrades() {
  const rows = db.submissions.filter((s) => s.studentId === session.id).map((s) => ({ s, a: assignById(s.assignmentId) })).filter((r) => r.a);
  if (ui.gradeSort === 'score-desc') rows.sort((x, y) => (y.s.score ?? -1) - (x.s.score ?? -1));
  else if (ui.gradeSort === 'score-asc') rows.sort((x, y) => (x.s.score ?? 99) - (y.s.score ?? 99));
  else rows.sort((x, y) => new Date(y.a.dueAt) - new Date(x.a.dueAt));
  const avg = studentAvg(session.id);
  const total = assignmentsOf(session.classId).length;
  const done = rows.length;
  const pct = total ? Math.round(done / total * 100) : 0;
  return head('HỌC SINH', 'Bảng điểm cá nhân', 'Điểm và nhận xét từ giáo viên phụ trách lớp bạn.',
    `<select id="grade-sort" aria-label="Sắp xếp"><option value="date" ${ui.gradeSort === 'date' ? 'selected' : ''}>Mới nhất</option><option value="score-desc" ${ui.gradeSort === 'score-desc' ? 'selected' : ''}>Điểm cao → thấp</option><option value="score-asc" ${ui.gradeSort === 'score-asc' ? 'selected' : ''}>Điểm thấp → cao</option></select>`) + `
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:7px"><span>Tiến độ nộp bài: ${done}/${total} bài</span><span>${pct}%</span></div>
      <div class="progress"><span style="width:${pct}%"></span></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Bài tập</th><th>Loại</th><th>Hạn nộp</th><th>Điểm</th><th>Nhận xét của giáo viên</th></tr></thead>
      <tbody>${rows.length ? rows.map(({ s, a }) => `<tr>
        <td><strong>${esc(a.title)}</strong><br><span style="color:var(--ink-3);font-size:12px">${esc(a.work)}</span></td>
        <td><span class="chip chip-teal">${TYPE_LABEL[a.type]}</span></td>
        <td>${fmtDT(a.dueAt)}</td>
        <td>${scorePill(s.score)}</td>
        <td>${s.status === 'graded' ? esc(s.feedback || '—') : '<span class="chip chip-blue">Đang chờ chấm</span>'}</td>
      </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--ink-3)">Chưa có bài nộp nào.</td></tr>'}</tbody>
      <tfoot><tr><td colspan="3">Điểm trung bình (bài đã chấm)</td><td colspan="2">${avg == null ? '—' : scorePill(avg)}</td></tr></tfoot>
    </table></div>`;
}

function viewWorks() {
  const kw = ui.workSearch.trim().toLowerCase();
  const list = WORKS.filter((w) => (ui.workGenre === 'all' || w.genre === ui.workGenre) && w.title.toLowerCase().includes(kw));
  const seg = [['all', 'Tất cả'], ['Truyện', 'Truyện'], ['Thơ', 'Thơ']]
    .map(([k, l]) => `<button data-action="work-genre" data-genre="${k}" class="${ui.workGenre === k ? 'is-active' : ''}">${l}</button>`).join('');
  return head('THƯ VIỆN', 'Tác phẩm Ngữ văn', 'Đọc thông tin tác phẩm và xem bài tập liên quan lớp bạn.', `<div class="seg">${seg}</div>`) + `
    <div class="toolbar"><input type="search" id="work-search" placeholder="Tìm tác phẩm..." value="${esc(ui.workSearch)}"></div>
    <div class="work-grid">${list.length ? list.map((w) => `<div class="card work-card">
      <div class="work-cover" style="background:${w.color}">${esc(w.title)}</div>
      <div class="work-body"><span class="chip chip-teal" style="justify-self:start">${w.genre}</span><h3>${esc(w.title)}</h3>
      <span class="work-author">${esc(w.author)}</span>
      <button class="btn btn-secondary btn-sm" data-action="open-work" data-work="${esc(w.title)}">Xem chi tiết</button></div>
    </div>`).join('') : '<div class="empty" style="grid-column:1/-1">Không tìm thấy tác phẩm phù hợp.</div>'}</div>`;
}

/* ---------- Teacher ---------- */
function viewTeacherHome() {
  const myClasses = classesOf(session.id);
  const ids = myClasses.map((c) => c.id);
  const myStudents = db.users.filter((u) => u.role === 'student' && ids.includes(u.classId));
  const myAssigns = db.assignments.filter((a) => ids.includes(a.classId));
  const waiting = db.submissions.filter((s) => s.status === 'submitted' && ids.includes(assignById(s.assignmentId)?.classId));
  const upcoming = myAssigns.filter((a) => new Date(a.dueAt) > Date.now()).sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt)).slice(0, 4);
  return head('GIÁO VIÊN', `Chào ${esc(session.name)}!`, `Bạn đang phụ trách ${myClasses.map((c) => c.name).join(', ') || 'chưa có lớp'}.`) + `
    <div class="grid grid-4">
      ${stat('Học sinh phụ trách', myStudents.length, `trong ${myClasses.length} lớp`, 'var(--accent-deep)', 'var(--accent-soft)')}
      ${stat('Bài chờ chấm', waiting.length, 'cần phản hồi sớm', 'var(--blue)', 'var(--blue-soft)')}
      ${stat('Bài tập đang giao', myAssigns.filter((a) => new Date(a.dueAt) > Date.now()).length, 'còn hạn nộp', 'var(--amber)', 'var(--amber-soft)')}
      ${stat('Lớp quản lý', myClasses.length, myClasses.map((c) => c.name).join(' · ') || '—', 'var(--green)', 'var(--green-soft)')}
    </div>
    <h2 class="section-title">Bài tập sắp đến hạn</h2>
    <div class="grid">${upcoming.length ? upcoming.map((a) => {
      const total = studentsOf(a.classId).length;
      const submitted = db.submissions.filter((s) => s.assignmentId === a.id).length;
      return `<div class="card task-item"><span class="task-icon ${a.type}">${TYPE_ICON[a.type]}</span>
        <div><div class="task-title">${esc(a.title)}</div>
        <div class="task-meta"><span>Lớp ${esc(classById(a.classId)?.name)}</span>·<span>${submitted}/${total} đã nộp</span>·<span>Hạn ${fmtDT(a.dueAt)}</span></div></div>
        <div class="task-side"><span class="due ${dueInfo(a).cls}">${dueInfo(a).label}</span>
        <button class="btn btn-secondary btn-sm" data-action="goto-gradebook" data-assignment="${a.id}">Mở bảng điểm</button></div></div>`;
    }).join('') : '<div class="empty">Chưa giao bài tập nào còn hạn.</div>'}</div>
    <h2 class="section-title">Hoạt động gần đây</h2>
    <div class="card"><ul class="activity-list">${db.activity.slice(0, 6).map((g) => `<li><span class="activity-dot"></span><span>${esc(g.text)}</span><span class="activity-time">${timeAgo(g.at)}</span></li>`).join('')}</ul></div>`;
}

function viewTeacherClasses() {
  const myClasses = classesOf(session.id);
  if (!myClasses.length) return head('GIÁO VIÊN', 'Lớp học', 'Bạn chưa được phân công lớp nào.') + '<div class="empty">Liên hệ quản trị viên để được xếp lớp phụ trách.</div>';
  if (!ui.classTab || !myClasses.some((c) => c.id === ui.classTab)) ui.classTab = myClasses[0].id;
  const cls = classById(ui.classTab);
  const roster = studentsOf(cls.id);
  const tabs = myClasses.map((c) => `<button data-action="class-tab" data-class="${c.id}" class="${ui.classTab === c.id ? 'is-active' : ''}">Lớp ${c.name}</button>`).join('');
  return head('GIÁO VIÊN', 'Quản lý lớp học', 'Xem học sinh, tiến độ và điểm trung bình. Bấm vào một học sinh để xem chi tiết.', `<div class="seg">${tabs}</div>`) + `
    <div class="grid grid-3" style="margin-bottom:16px">
      ${stat('Sĩ số', roster.length, `lớp ${cls.name}`, 'var(--accent-deep)', 'var(--accent-soft)')}
      ${stat('ĐTB cả lớp', (() => { const avgs = roster.map((s) => studentAvg(s.id)).filter((v) => v != null); return avgs.length ? (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(1) : '—'; })(), 'trên bài đã chấm', 'var(--blue)', 'var(--blue-soft)')}
      ${stat('Bài tập của lớp', assignmentsOf(cls.id).length, 'đã giao từ trước tới nay', 'var(--amber)', 'var(--amber-soft)')}
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Học sinh</th><th>Email</th><th>Đã nộp</th><th>Đã chấm</th><th>Điểm TB</th></tr></thead>
      <tbody>${roster.map((s) => {
        const subs = db.submissions.filter((x) => x.studentId === s.id);
        const avg = studentAvg(s.id);
        return `<tr class="row-click" data-action="open-student" data-student="${s.id}">
          <td><span class="student-cell">${avatar(s)}${esc(s.name)}</span></td>
          <td>${esc(s.email)}</td><td>${subs.length}</td><td>${subs.filter((x) => x.status === 'graded').length}</td>
          <td>${avg == null ? '<span class="score-pill score-none">—</span>' : scorePill(avg)}</td></tr>`;
      }).join('')}</tbody>
    </table></div>`;
}

function viewGradebook() {
  const myClasses = classesOf(session.id);
  if (!myClasses.length) return head('GIÁO VIÊN', 'Sửa bảng điểm', 'Bạn chưa phụ trách lớp nào.') + '<div class="empty">Chưa có lớp để chấm điểm.</div>';
  if (!ui.gbClass || !myClasses.some((c) => c.id === ui.gbClass)) ui.gbClass = myClasses[0].id;
  const classAssigns = assignmentsOf(ui.gbClass);
  if (!ui.gbAssign || !classAssigns.some((a) => a.id === ui.gbAssign)) ui.gbAssign = classAssigns[0]?.id || null;
  const a = assignById(ui.gbAssign);
  const roster = studentsOf(ui.gbClass);
  const classOpts = myClasses.map((c) => `<option value="${c.id}" ${ui.gbClass === c.id ? 'selected' : ''}>Lớp ${c.name}</option>`).join('');
  const assignOpts = classAssigns.map((x) => `<option value="${x.id}" ${ui.gbAssign === x.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('');
  return head('GIÁO VIÊN', 'Sửa bảng điểm', 'Nhập điểm (0–10) và nhận xét cho từng học sinh, rồi bấm lưu. Học sinh sẽ thấy ngay trong bảng điểm của mình.') + `
    <div class="toolbar">
      <select id="gb-class" aria-label="Chọn lớp">${classOpts}</select>
      <select id="gb-assign" aria-label="Chọn bài tập">${assignOpts || '<option>Chưa có bài tập</option>'}</select>
      <span class="spacer"></span>
      ${a ? `<button class="btn btn-primary" data-action="save-gradebook">Lưu bảng điểm</button>` : ''}
    </div>
    ${a ? `<div class="table-wrap"><table>
      <thead><tr><th>Học sinh</th><th>Trạng thái</th><th>Điểm (0–10)</th><th>Nhận xét</th></tr></thead>
      <tbody>${roster.map((s) => {
        const sub = subFor(a.id, s.id);
        const st = sub ? (sub.status === 'graded' ? 'graded' : 'submitted') : 'todo';
        return `<tr>
          <td><span class="student-cell">${avatar(s)}${esc(s.name)}</span></td>
          <td>${STATUS_CHIP[st]}</td>
          <td><input class="cell-input" type="number" min="0" max="10" step="0.1" data-gb-score="${s.id}" value="${sub?.score ?? ''}" placeholder="—"></td>
          <td><input class="cell-feedback" type="text" data-gb-feedback="${s.id}" value="${esc(sub?.feedback || '')}" placeholder="Nhận xét cho học sinh..."></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>
    <p class="form-note" style="margin-top:10px">Ô điểm để trống sẽ giữ nguyên trạng thái hiện tại. Nhập điểm mới sẽ chuyển bài sang "Đã chấm".</p>`
    : '<div class="empty">Lớp này chưa có bài tập. Hãy giao bài ở mục "Giao bài tập".</div>'}`;
}

function viewAssign() {
  const myClasses = classesOf(session.id);
  const mine = db.assignments.filter((a) => a.createdBy === session.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const defaultDue = new Date(Date.now() + 3 * DAY);
  const dueValue = `${defaultDue.getFullYear()}-${pad(defaultDue.getMonth() + 1)}-${pad(defaultDue.getDate())}T20:00`;
  return head('GIÁO VIÊN', 'Giao bài tập có hạn nộp', 'Bài mới sẽ xuất hiện ngay trong mục "Bài tập cần làm" của học sinh lớp được giao.') + `
    <div class="grid grid-2">
      <form class="card" data-form="assign" style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Tạo bài tập mới</h3>
        <label class="field">Tên bài tập<input name="title" required maxlength="90" placeholder="VD: Phân tích nhân vật Tràng"></label>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Tác phẩm<select name="work">${WORKS.map((w) => `<option>${esc(w.title)}</option>`).join('')}</select></label>
          <label class="field">Hình thức<select name="type"><option value="viet">Bài viết</option><option value="dany">Dàn ý</option><option value="quiz">Trắc nghiệm</option></select></label>
        </div>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Giao cho lớp<select name="classId">${myClasses.map((c) => `<option value="${c.id}">Lớp ${c.name}</option>`).join('')}</select></label>
          <label class="field">Hạn nộp<input name="dueAt" type="datetime-local" required value="${dueValue}"></label>
        </div>
        <label class="field">Yêu cầu / mô tả<textarea name="description" rows="3" placeholder="Độ dài, nội dung cần đạt..."></textarea></label>
        <button class="btn btn-primary" type="submit" ${myClasses.length ? '' : 'disabled'}>Giao bài tập</button>
        ${myClasses.length ? '' : '<p class="form-error">Bạn chưa phụ trách lớp nào nên chưa thể giao bài.</p>'}
      </form>
      <div style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Bài bạn đã giao (${mine.length})</h3>
        ${mine.length ? mine.map((a) => {
          const total = studentsOf(a.classId).length;
          const submitted = db.submissions.filter((s) => s.assignmentId === a.id).length;
          const due = dueInfo(a);
          return `<div class="card task-item"><span class="task-icon ${a.type}">${TYPE_ICON[a.type]}</span>
            <div><div class="task-title">${esc(a.title)}</div>
            <div class="task-meta"><span>Lớp ${esc(classById(a.classId)?.name)}</span>·<span>${submitted}/${total} nộp</span>·<span class="due ${due.cls}">${due.label}</span></div></div>
            <div class="task-side"><button class="btn btn-danger btn-sm" data-action="delete-assignment" data-assignment="${a.id}">Xóa</button></div></div>`;
        }).join('') : '<div class="empty">Chưa giao bài nào.</div>'}
      </div>
    </div>`;
}

function viewReview() {
  const ids = classesOf(session.id).map((c) => c.id);
  const waiting = db.submissions.filter((s) => s.status === 'submitted' && ids.includes(assignById(s.assignmentId)?.classId))
    .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt));
  return head('GIÁO VIÊN', 'Chấm bài đã nộp', `${waiting.length} bài đang chờ bạn chấm và phản hồi.`) +
    `<div class="grid">${waiting.length ? waiting.map((s) => {
      const a = assignById(s.assignmentId);
      const st = userById(s.studentId);
      return `<div class="card task-item"><span class="task-icon ${a?.type || 'viet'}">${TYPE_ICON[a?.type] || '📄'}</span>
        <div><div class="task-title">${esc(a?.title || '')}</div>
        <div class="task-meta"><span class="student-cell" style="font-weight:600">${avatar(st)}${esc(st?.name || '?')}</span>
        <span>Lớp ${esc(classById(a?.classId)?.name || '?')}</span>·<span>Nộp ${timeAgo(s.submittedAt)}</span></div></div>
        <div class="task-side"><button class="btn btn-blue btn-sm" data-action="open-grade" data-submission="${s.id}">Chấm bài</button></div></div>`;
    }).join('') : '<div class="empty">🎉 Không còn bài nào chờ chấm.</div>'}</div>`;
}

/* ---------- Admin ---------- */
function viewAdminHome() {
  const graded = db.submissions.filter((s) => s.status === 'graded').length;
  return head('QUẢN TRỊ', 'Tổng quan hệ thống', 'Theo dõi người dùng, lớp học và nhật ký hoạt động của toàn nền tảng.') + `
    <div class="grid grid-4">
      ${stat('Người dùng', db.users.length, `${db.users.filter((u) => u.role === 'student').length} học sinh · ${db.users.filter((u) => u.role === 'teacher').length} giáo viên`, 'var(--accent-deep)', 'var(--accent-soft)')}
      ${stat('Lớp học', db.classes.length, db.classes.map((c) => c.name).join(' · '), 'var(--blue)', 'var(--blue-soft)')}
      ${stat('Bài tập', db.assignments.length, 'trên toàn hệ thống', 'var(--amber)', 'var(--amber-soft)')}
      ${stat('Bài đã chấm', graded, `${db.submissions.length - graded} bài chờ chấm`, 'var(--green)', 'var(--green-soft)')}
    </div>
    <h2 class="section-title">Nhật ký hoạt động</h2>
    <div class="card"><ul class="activity-list">${db.activity.slice(0, 20).map((g) => `<li><span class="activity-dot"></span><span>${esc(g.text)}</span><span class="activity-time">${timeAgo(g.at)}</span></li>`).join('') || '<li>Chưa có hoạt động.</li>'}</ul></div>`;
}

function viewAdminUsers() {
  const kw = ui.userSearch.trim().toLowerCase();
  const list = db.users.filter((u) =>
    (ui.userRole === 'all' || u.role === ui.userRole) &&
    (u.name.toLowerCase().includes(kw) || u.email.toLowerCase().includes(kw)));
  const roleOpts = [['all', 'Mọi vai trò'], ['student', 'Học sinh'], ['teacher', 'Giáo viên'], ['admin', 'Quản trị']]
    .map(([k, l]) => `<option value="${k}" ${ui.userRole === k ? 'selected' : ''}>${l}</option>`).join('');
  return head('QUẢN TRỊ', 'Quản lý người dùng', 'Thêm, sửa vai trò / lớp học hoặc xóa tài khoản. Thay đổi áp dụng ngay cho các giao diện.',
    '<button class="btn btn-primary" data-action="add-user">+ Thêm người dùng</button>') + `
    <div class="toolbar">
      <input type="search" id="user-search" placeholder="Tìm theo tên hoặc email..." value="${esc(ui.userSearch)}">
      <select id="user-role-filter">${roleOpts}</select>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Người dùng</th><th>Email</th><th>Vai trò</th><th>Lớp</th><th style="text-align:right">Thao tác</th></tr></thead>
      <tbody>${list.map((u) => `<tr>
        <td><span class="student-cell">${avatar(u)}${esc(u.name)}</span></td>
        <td>${esc(u.email)}</td>
        <td><span class="chip ${u.role === 'admin' ? 'chip-red' : u.role === 'teacher' ? 'chip-blue' : 'chip-teal'}">${ROLE_LABEL[u.role]}</span></td>
        <td>${u.role === 'student' ? esc(classById(u.classId)?.name || 'Chưa xếp') : u.role === 'teacher' ? (classesOf(u.id).map((c) => c.name).join(', ') || '—') : '—'}</td>
        <td style="text-align:right;white-space:nowrap">
          <button class="btn btn-secondary btn-sm" data-action="edit-user" data-user="${u.id}">Sửa</button>
          <button class="btn btn-danger btn-sm" data-action="delete-user" data-user="${u.id}" ${u.id === session.id ? 'disabled title="Không thể tự xóa chính mình"' : ''}>Xóa</button>
        </td></tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--ink-3)">Không tìm thấy người dùng.</td></tr>'}</tbody>
    </table></div>`;
}

function viewAdminSettings() {
  const s = db.settings;
  const swatches = ['#0F766E', '#1D4ED8', '#7C3AED', '#B45309', '#BE123C', '#15803D'];
  return head('QUẢN TRỊ', 'Cấu hình website', 'Mọi chỉnh sửa áp dụng trực tiếp lên giao diện của tất cả vai trò — thử đổi tên web hoặc màu chủ đạo và quan sát.') + `
    <div class="grid grid-2">
      <div class="card" style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Nhận diện trang web</h3>
        <label class="field">Tên website<input data-setting="siteName" value="${esc(s.siteName)}" maxlength="30"></label>
        <label class="field">Tiêu đề lớn trang đăng nhập<input data-setting="heroTitle" value="${esc(s.heroTitle)}" maxlength="70"></label>
        <label class="field">Khẩu hiệu (tagline)<textarea data-setting="tagline" rows="2" maxlength="160">${esc(s.tagline)}</textarea></label>
        <label class="field">Màu chủ đạo
          <div style="display:flex;gap:12px;align-items:center">
            <input type="color" data-setting="accent" value="${esc(s.accent)}" style="width:56px;height:38px;padding:3px">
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
          <label class="field" style="margin-top:10px">Nội dung thông báo<textarea data-setting="announcement" rows="2" maxlength="180">${esc(s.announcement)}</textarea></label>
        </div>
        <div class="card">
          <h3 style="margin:0 0 6px">Tính năng</h3>
          <div class="toggle-row">
            <div class="tr-meta"><strong>Thư viện tác phẩm</strong><span>Cho phép học sinh xem mục Thư viện tác phẩm</span></div>
            <label class="switch"><input type="checkbox" data-setting-toggle="showWorks" ${s.showWorks ? 'checked' : ''}><span class="track"></span></label>
          </div>
        </div>
        <div class="card" style="border-color:#FECACA">
          <h3 style="margin:0 0 6px;color:var(--red)">Vùng nguy hiểm</h3>
          <p style="font-size:13px;color:var(--ink-2)">Xóa toàn bộ thay đổi và đưa dữ liệu demo về trạng thái ban đầu.</p>
          <button class="btn btn-danger" data-action="reset-data">Khôi phục dữ liệu mẫu</button>
        </div>
      </div>
    </div>`;
}

/* ================= Task flows ================= */
function openTask(a) {
  if (a.type === 'quiz') {
    quizState = { assignmentId: a.id, idx: 0, correct: 0 };
    renderQuizQuestion(a);
    return;
  }
  const isOutline = a.type === 'dany';
  openModal(a.title, `
    <p class="form-note"><span class="chip chip-teal">${TYPE_LABEL[a.type]}</span> · ${esc(a.description || '')} · Hạn nộp: <strong>${fmtDT(a.dueAt)}</strong></p>
    <form data-form="writing" data-assignment="${a.id}" style="display:grid;gap:12px">
      ${isOutline ? `
        <label class="field">Mở bài<textarea name="mo" rows="2" required placeholder="Giới thiệu vấn đề..."></textarea></label>
        <label class="field">Thân bài<textarea name="than" rows="4" required placeholder="Các luận điểm và dẫn chứng..."></textarea></label>
        <label class="field">Kết bài<textarea name="ket" rows="2" required placeholder="Khẳng định góc nhìn..."></textarea></label>`
      : `<label class="field">Bài làm của bạn<textarea name="content" rows="9" required placeholder="Viết bài tại đây..."></textarea></label>`}
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-action="close-modal">Để sau</button>
        <button type="submit" class="btn btn-primary">Nộp bài</button>
      </div>
    </form>`);
}

function renderQuizQuestion(a) {
  const q = QUIZ[quizState.idx];
  openModal(a.title, `
    <p class="form-note">Câu ${quizState.idx + 1}/${QUIZ.length} · Trả lời đúng được tính điểm tự động.</p>
    <h3 style="margin:0">${esc(q.q)}</h3>
    <div>${q.options.map((opt, i) => `<button type="button" class="btn btn-secondary quiz-option" data-action="quiz-answer" data-i="${i}">${esc(opt)}</button>`).join('')}</div>
    <div id="quiz-next"></div>`);
}

function answerQuiz(i) {
  const a = assignById(quizState.assignmentId);
  const q = QUIZ[quizState.idx];
  const right = i === q.right;
  if (right) quizState.correct += 1;
  document.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.disabled = true;
    const bi = Number(btn.dataset.i);
    if (bi === q.right) btn.classList.add('is-right');
    else if (bi === i) btn.classList.add('is-wrong');
  });
  const last = quizState.idx === QUIZ.length - 1;
  $('#quiz-next').innerHTML = `<p class="form-note" style="margin-top:8px">${right ? '✅ Chính xác!' : '❌ Chưa đúng.'}</p>
    <div class="modal-actions"><button class="btn btn-primary" data-action="quiz-next">${last ? 'Hoàn thành & nộp bài' : 'Câu tiếp theo →'}</button></div>`;
}

function nextQuiz() {
  const a = assignById(quizState.assignmentId);
  if (quizState.idx < QUIZ.length - 1) {
    quizState.idx += 1;
    renderQuizQuestion(a);
    return;
  }
  const score = Math.round(quizState.correct / QUIZ.length * 100) / 10;
  const existing = subFor(a.id, session.id);
  const sub = existing || { id: uid(), assignmentId: a.id, studentId: session.id };
  Object.assign(sub, {
    content: `Trả lời trắc nghiệm: ${quizState.correct}/${QUIZ.length} câu đúng.`,
    submittedAt: new Date().toISOString(),
    score, feedback: `Chấm tự động: đúng ${quizState.correct}/${QUIZ.length} câu.`, status: 'graded'
  });
  if (!existing) db.submissions.push(sub);
  log(`${session.name} hoàn thành trắc nghiệm "${a.title}" — ${score.toFixed(1)} điểm.`);
  save();
  quizState = null;
  closeModal();
  renderApp();
  showToast(`Đã nộp và chấm tự động: ${score.toFixed(1)} điểm. Xem trong Bảng điểm.`);
}

function viewSubmission(a) {
  const sub = subFor(a.id, session.id);
  if (!sub) return;
  openModal(a.title, `
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${STATUS_CHIP[sub.status === 'graded' ? 'graded' : 'submitted']}<span class="form-note">Nộp lúc ${fmtDT(sub.submittedAt)}</span>${sub.status === 'graded' ? scorePill(sub.score) : ''}</div>
    <div class="submission-preview">${esc(sub.content)}</div>
    ${sub.status === 'graded' ? `<p style="margin:0"><strong>Nhận xét của giáo viên:</strong> ${esc(sub.feedback || '—')}</p>` : '<p class="form-note">Bài đang chờ giáo viên chấm. Điểm sẽ xuất hiện trong Bảng điểm.</p>'}`);
}

/* ================= Events ================= */
document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'quick-login') { login(userById(el.dataset.user)); return; }
  if (action === 'logout') { logout(); return; }
  if (action === 'go-home') { ui.view = 'home'; renderApp(); return; }
  if (action === 'nav') { ui.view = el.dataset.view; renderApp(); return; }
  if (action === 'close-modal') { closeModal(); return; }
  if (action === 'close-drawer') { closeDrawer(); return; }
  if (action === 'undo') { if (undoRef) { undoRef(); undoRef = null; } $('#toast').classList.remove('is-visible'); return; }

  if (action === 'open-account') {
    const cls = session.role === 'student' ? classById(session.classId) : null;
    openModal('Tài khoản của bạn', `
      <div style="display:flex;gap:14px;align-items:center">${avatar(session)}<div><strong style="font-size:16px">${esc(session.name)}</strong><br><span class="form-note">${esc(session.email)}</span></div></div>
      <p style="margin:0">Vai trò: <span class="chip chip-teal">${ROLE_LABEL[session.role]}</span></p>
      ${cls ? `<p style="margin:0">Lớp: <strong>${esc(cls.name)}</strong> · Giáo viên phụ trách: <strong>${esc(userById(cls.teacherId)?.name || '—')}</strong></p>` : ''}
      ${session.role === 'teacher' ? `<p style="margin:0">Lớp phụ trách: <strong>${classesOf(session.id).map((c) => c.name).join(', ') || '—'}</strong></p>` : ''}
      <div class="modal-actions"><button class="btn btn-danger" data-action="logout">Đăng xuất</button></div>`);
    return;
  }

  if (action === 'task-filter') { ui.taskFilter = el.dataset.filter; renderView(); return; }
  if (action === 'work-genre') { ui.workGenre = el.dataset.genre; renderView(); return; }
  if (action === 'do-task') { openTask(assignById(el.dataset.assignment)); return; }
  if (action === 'view-submission') { viewSubmission(assignById(el.dataset.assignment)); return; }
  if (action === 'quiz-answer') { answerQuiz(Number(el.dataset.i)); return; }
  if (action === 'quiz-next') { nextQuiz(); return; }

  if (action === 'open-work') {
    const w = WORKS.find((x) => x.title === el.dataset.work);
    const related = assignmentsOf(session.classId).filter((a) => a.work === w.title);
    openModal(w.title, `
      <div class="work-cover" style="background:${w.color};border-radius:12px">${esc(w.title)}</div>
      <p style="margin:0"><span class="chip chip-teal">${w.genre}</span> · Tác giả: <strong>${esc(w.author)}</strong></p>
      <p style="margin:0">${esc(w.desc)}</p>
      <h3 style="margin:6px 0 0">Bài tập của lớp bạn về tác phẩm này</h3>
      ${related.length ? related.map((a) => `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><span>${esc(a.title)}</span>${STATUS_CHIP[studentStatus(a, session.id)]}</div>`).join('') : '<p class="form-note">Chưa có bài tập nào về tác phẩm này.</p>'}`);
    return;
  }

  if (action === 'class-tab') { ui.classTab = el.dataset.class; renderView(); return; }
  if (action === 'goto-gradebook') {
    const a = assignById(el.dataset.assignment);
    ui.gbClass = a.classId; ui.gbAssign = a.id; ui.view = 'gradebook'; renderApp(); return;
  }
  if (action === 'open-student') {
    const s = userById(el.dataset.student);
    const subs = db.submissions.filter((x) => x.studentId === s.id).map((x) => ({ x, a: assignById(x.assignmentId) })).filter((r) => r.a);
    const avg = studentAvg(s.id);
    openDrawer(s.name, `
      <div style="display:flex;gap:13px;align-items:center">${avatar(s)}<div><strong>${esc(s.name)}</strong><br><span class="form-note">${esc(s.email)} · Lớp ${esc(classById(s.classId)?.name || '?')}</span></div></div>
      <div class="grid grid-2" style="gap:10px">
        ${stat('Điểm TB', avg == null ? '—' : avg.toFixed(1), 'bài đã chấm', 'var(--accent-deep)', 'var(--accent-soft)')}
        ${stat('Đã nộp', subs.length, `${subs.filter((r) => r.x.status === 'graded').length} đã chấm`, 'var(--blue)', 'var(--blue-soft)')}
      </div>
      <h3 style="margin:4px 0 0">Chi tiết điểm</h3>
      ${subs.length ? subs.map(({ x, a }) => `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed var(--line);padding:8px 0"><span style="font-size:13.5px">${esc(a.title)}</span>${scorePill(x.score)}</div>`).join('') : '<p class="form-note">Học sinh chưa nộp bài nào.</p>'}`);
    return;
  }
  if (action === 'save-gradebook') {
    const a = assignById(ui.gbAssign);
    let changed = 0; let invalid = false;
    document.querySelectorAll('[data-gb-score]').forEach((input) => {
      const sid = input.dataset.gbScore;
      const raw = input.value.trim();
      const fb = document.querySelector(`[data-gb-feedback="${sid}"]`).value.trim();
      const existing = subFor(a.id, sid);
      if (raw === '') {
        if (existing && fb !== (existing.feedback || '')) { existing.feedback = fb; changed++; }
        return;
      }
      const score = Number(raw);
      if (Number.isNaN(score) || score < 0 || score > 10) { invalid = true; input.style.borderColor = 'var(--red)'; return; }
      const sub = existing || { id: uid(), assignmentId: a.id, studentId: sid, content: '(Giáo viên chấm trực tiếp trên bảng điểm)', submittedAt: new Date().toISOString() };
      Object.assign(sub, { score, feedback: fb, status: 'graded' });
      if (!existing) db.submissions.push(sub);
      changed++;
    });
    if (invalid) { showToast('Điểm phải từ 0 đến 10. Ô sai được tô đỏ.'); return; }
    if (!changed) { showToast('Không có thay đổi nào để lưu.'); return; }
    log(`${session.name} cập nhật bảng điểm "${a.title}" (lớp ${classById(a.classId)?.name}).`);
    save(); renderApp();
    showToast(`Đã lưu bảng điểm: ${changed} học sinh được cập nhật.`);
    return;
  }
  if (action === 'delete-assignment') {
    const a = assignById(el.dataset.assignment);
    const removedSubs = db.submissions.filter((s) => s.assignmentId === a.id);
    db.assignments = db.assignments.filter((x) => x.id !== a.id);
    db.submissions = db.submissions.filter((s) => s.assignmentId !== a.id);
    log(`${session.name} xóa bài tập "${a.title}".`);
    save(); renderApp();
    showToast(`Đã xóa "${a.title}".`, () => {
      db.assignments.push(a); db.submissions.push(...removedSubs);
      log(`Hoàn tác: khôi phục bài tập "${a.title}".`);
      save(); renderApp(); showToast('Đã khôi phục bài tập.');
    });
    return;
  }
  if (action === 'open-grade') {
    const sub = db.submissions.find((s) => s.id === el.dataset.submission);
    const a = assignById(sub.assignmentId);
    const st = userById(sub.studentId);
    openModal(`Chấm bài: ${st?.name || ''}`, `
      <p class="form-note" style="margin:0">${esc(a?.title || '')} · Lớp ${esc(classById(a?.classId)?.name || '?')} · Nộp ${fmtDT(sub.submittedAt)}</p>
      <div class="submission-preview">${esc(sub.content)}</div>
      <form data-form="grade" data-submission="${sub.id}" style="display:grid;gap:12px">
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Điểm (0–10)<input name="score" type="number" min="0" max="10" step="0.1" required value="${sub.score ?? ''}"></label>
          <label class="field">Trạng thái sau chấm<input value="Đã chấm — học sinh thấy ngay" disabled></label>
        </div>
        <label class="field">Nhận xét gửi học sinh<textarea name="feedback" rows="3" placeholder="Ưu điểm, điểm cần cải thiện...">${esc(sub.feedback || '')}</textarea></label>
        <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">Lưu điểm & nhận xét</button></div>
      </form>`);
    return;
  }

  if (action === 'add-user' || action === 'edit-user') {
    const u = action === 'edit-user' ? userById(el.dataset.user) : null;
    openModal(u ? `Sửa: ${u.name}` : 'Thêm người dùng', `
      <form data-form="user" data-user="${u?.id || ''}" style="display:grid;gap:12px">
        <label class="field">Họ tên<input name="name" required maxlength="50" value="${esc(u?.name || '')}" placeholder="VD: Nguyễn Văn A"></label>
        <label class="field">Email<input name="email" type="email" required value="${esc(u?.email || '')}" placeholder="ten@vanflow.local"></label>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Vai trò<select name="role" id="user-role-select">
            <option value="student" ${u?.role === 'student' ? 'selected' : ''}>Học sinh</option>
            <option value="teacher" ${u?.role === 'teacher' ? 'selected' : ''}>Giáo viên</option>
            <option value="admin" ${u?.role === 'admin' ? 'selected' : ''}>Quản trị viên</option>
          </select></label>
          <label class="field" id="user-class-field" ${u && u.role !== 'student' ? 'hidden' : ''}>Lớp học<select name="classId">${db.classes.map((c) => `<option value="${c.id}" ${u?.classId === c.id ? 'selected' : ''}>Lớp ${c.name} — GV ${esc(userById(c.teacherId)?.name || '?')}</option>`).join('')}</select></label>
        </div>
        <p class="form-note">Mật khẩu demo mặc định: <code>demo123</code>. Học sinh sẽ chịu sự quản lý của giáo viên phụ trách lớp được chọn.</p>
        <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">${u ? 'Lưu thay đổi' : 'Tạo tài khoản'}</button></div>
      </form>`);
    return;
  }
  if (action === 'delete-user') {
    const u = userById(el.dataset.user);
    if (u.id === session.id) return;
    const removedSubs = db.submissions.filter((s) => s.studentId === u.id);
    const removedAssigns = db.assignments.filter((a) => a.createdBy === u.id);
    db.users = db.users.filter((x) => x.id !== u.id);
    db.submissions = db.submissions.filter((s) => s.studentId !== u.id);
    log(`${session.name} xóa tài khoản ${u.name} (${ROLE_LABEL[u.role]}).`);
    save(); renderApp();
    showToast(`Đã xóa ${u.name}.`, () => {
      db.users.push(u); db.submissions.push(...removedSubs);
      log(`Hoàn tác: khôi phục tài khoản ${u.name}.`);
      save(); renderApp(); showToast('Đã khôi phục tài khoản.');
    });
    return;
  }

  if (action === 'swatch') {
    db.settings.accent = el.dataset.color;
    log(`${session.name} đổi màu chủ đạo website sang ${el.dataset.color}.`);
    save(); applySettings(); renderView();
    showToast('Đã đổi màu chủ đạo toàn website.');
    return;
  }
  if (action === 'reset-data') {
    openModal('Khôi phục dữ liệu mẫu?', `
      <p>Toàn bộ bài tập, điểm số, người dùng và cấu hình sẽ trở về trạng thái ban đầu. Thao tác này không thể hoàn tác.</p>
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-danger" data-action="confirm-reset">Xóa & khôi phục</button></div>`);
    return;
  }
  if (action === 'confirm-reset') {
    localStorage.removeItem(DB_KEY);
    localStorage.removeItem(SESSION_KEY);
    db = seed(); save();
    session = null;
    closeModal();
    $('#app').hidden = true;
    $('#login-screen').hidden = false;
    applySettings(); renderQuickAccounts();
    showToast('Đã khôi phục dữ liệu mẫu. Đăng nhập lại để bắt đầu.');
    return;
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  event.preventDefault();

  if (form.id === 'login-form') {
    const email = $('#login-email').value.trim().toLowerCase();
    const password = $('#login-password').value;
    const err = $('#login-error');
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || password !== 'demo123') {
      err.textContent = !user ? 'Email không tồn tại trong hệ thống demo. Thử các tài khoản gợi ý phía trên.' : 'Mật khẩu demo là demo123.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    form.reset();
    login(user);
    return;
  }

  const kind = form.dataset.form;
  if (kind === 'writing') {
    const a = assignById(form.dataset.assignment);
    const fd = new FormData(form);
    const content = a.type === 'dany'
      ? `Mở bài: ${fd.get('mo')}\n\nThân bài: ${fd.get('than')}\n\nKết bài: ${fd.get('ket')}`
      : String(fd.get('content'));
    const existing = subFor(a.id, session.id);
    const sub = existing || { id: uid(), assignmentId: a.id, studentId: session.id };
    Object.assign(sub, { content, submittedAt: new Date().toISOString(), score: null, feedback: '', status: 'submitted' });
    if (!existing) db.submissions.push(sub);
    log(`${session.name} nộp "${a.title}" (lớp ${classById(a.classId)?.name}).`);
    save(); closeModal(); renderApp();
    showToast('Đã nộp bài! Giáo viên phụ trách lớp sẽ chấm sớm.');
    return;
  }

  if (kind === 'grade') {
    const sub = db.submissions.find((s) => s.id === form.dataset.submission);
    const fd = new FormData(form);
    const score = Number(fd.get('score'));
    if (Number.isNaN(score) || score < 0 || score > 10) { showToast('Điểm phải từ 0 đến 10.'); return; }
    sub.score = score;
    sub.feedback = String(fd.get('feedback') || '').trim();
    sub.status = 'graded';
    const a = assignById(sub.assignmentId);
    log(`${session.name} chấm ${score.toFixed(1)} điểm cho ${userById(sub.studentId)?.name} — "${a?.title}".`);
    save(); closeModal(); renderApp();
    showToast(`Đã chấm ${score.toFixed(1)} điểm. Học sinh thấy ngay trong bảng điểm.`);
    return;
  }

  if (kind === 'assign') {
    const fd = new FormData(form);
    const due = new Date(String(fd.get('dueAt')));
    if (Number.isNaN(due.getTime())) { showToast('Hạn nộp không hợp lệ.'); return; }
    const a = {
      id: uid(),
      title: String(fd.get('title')).trim(),
      work: String(fd.get('work')),
      type: String(fd.get('type')),
      classId: String(fd.get('classId')),
      dueAt: due.toISOString(),
      description: String(fd.get('description') || '').trim(),
      createdBy: session.id,
      createdAt: new Date().toISOString()
    };
    db.assignments.push(a);
    log(`${session.name} giao bài "${a.title}" cho lớp ${classById(a.classId)?.name}, hạn ${fmtDT(a.dueAt)}.`);
    save(); renderApp();
    showToast(`Đã giao "${a.title}" cho lớp ${classById(a.classId)?.name}. Học sinh thấy bài ngay.`);
    return;
  }

  if (kind === 'user') {
    const fd = new FormData(form);
    const id = form.dataset.user;
    const email = String(fd.get('email')).trim().toLowerCase();
    const clash = db.users.find((u) => u.email.toLowerCase() === email && u.id !== id);
    if (clash) { showToast('Email đã tồn tại, hãy dùng email khác.'); return; }
    const role = String(fd.get('role'));
    const data = {
      name: String(fd.get('name')).trim(),
      email,
      role,
      classId: role === 'student' ? String(fd.get('classId')) : undefined
    };
    if (id) {
      const u = userById(id);
      Object.assign(u, data);
      if (role !== 'student') delete u.classId;
      if (u.id === session.id) session = u;
      log(`${session.name} cập nhật tài khoản ${u.name}.`);
      showToast('Đã lưu thay đổi tài khoản.');
    } else {
      db.users.push({ id: uid(), ...data });
      log(`${session.name} tạo tài khoản ${data.name} (${ROLE_LABEL[role]}).`);
      showToast(`Đã tạo tài khoản ${data.name}. Đăng nhập bằng email + demo123.`);
    }
    save(); closeModal(); renderApp();
    return;
  }
});

document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.id === 'work-search') { ui.workSearch = el.value; renderView(); refocus('work-search', el.selectionStart); return; }
  if (el.id === 'user-search') { ui.userSearch = el.value; renderView(); refocus('user-search', el.selectionStart); return; }
  if (el.dataset.setting) {
    db.settings[el.dataset.setting] = el.value;
    save(); applySettings();
    if (el.dataset.setting === 'siteName') $('#topbar-site-name').textContent = el.value;
    return;
  }
});

document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.id === 'grade-sort') { ui.gradeSort = el.value; renderView(); return; }
  if (el.id === 'gb-class') { ui.gbClass = el.value; ui.gbAssign = null; renderView(); return; }
  if (el.id === 'gb-assign') { ui.gbAssign = el.value; renderView(); return; }
  if (el.id === 'user-role-filter') { ui.userRole = el.value; renderView(); return; }
  if (el.id === 'user-role-select') { $('#user-class-field').hidden = el.value !== 'student'; return; }
  if (el.dataset.settingToggle) {
    db.settings[el.dataset.settingToggle] = el.checked;
    log(`${session.name} ${el.checked ? 'bật' : 'tắt'} "${el.dataset.settingToggle === 'showWorks' ? 'Thư viện tác phẩm' : 'Bảng thông báo'}".`);
    save(); applySettings(); renderApp();
    showToast('Đã cập nhật cấu hình website.');
    return;
  }
});

function refocus(id, pos) {
  const el = document.getElementById(id);
  if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch {} }
}

$('#modal').addEventListener('click', (event) => { if (event.target === $('#modal')) closeModal(); });

/* ================= Boot ================= */
applySettings();
renderQuickAccounts();
if (session) renderApp();