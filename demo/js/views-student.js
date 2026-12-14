'use strict';

/* VănFlow — giao diện học sinh: tổng quan, bài tập, bảng điểm, dàn ý, bài viết, trắc nghiệm */

VF.ui = { taskFilter: 'all', gradeSort: 'date' };

/* ---------- Tổng quan ---------- */
VF.viewStudentHome = function () {
  const me = VF.session;
  const cls = VF.classById(me.classId);
  const teacher = VF.userById(cls?.teacherId);
  const list = VF.assignmentsOf(me.classId);
  const pending = list.filter((a) => ['todo', 'late'].includes(VF.studentStatus(a, me.id)));
  const waiting = list.filter((a) => VF.studentStatus(a, me.id) === 'submitted');
  const avg = VF.studentAvg(me.id);
  const upcoming = pending.slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  const recentGraded = VF.db.submissions.filter((s) => s.studentId === me.id && s.status === 'graded')
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 3);
  const myOutlines = VF.db.outlines.filter((o) => o.ownerId === me.id && !o.template).length;
  const myWritings = VF.db.writings.filter((w) => w.ownerId === me.id).length;
  return VF.head('HỌC SINH', `Chào ${VF.esc(me.name.split(' ').pop())}!`, 'Theo dõi lớp học, hạn nộp và điểm số của bạn.') + `
    <div class="class-banner">
      <span class="class-avatar">${VF.esc(cls?.name || '?')}</span>
      <div>
        <div class="class-name">Lớp ${VF.esc(cls?.name || 'chưa xếp')}</div>
        <div class="class-meta">
          <span>Giáo viên phụ trách: <strong>${VF.esc(teacher?.name || 'Chưa phân công')}</strong></span>
          <span>Sĩ số: <strong>${VF.studentsOf(me.classId).length} học sinh</strong> · Liên hệ: ${VF.esc(teacher?.email || '—')}</span>
        </div>
      </div>
    </div>
    <div class="grid grid-4">
      ${VF.stat('Bài tập cần làm', pending.length, 'gồm cả bài quá hạn', 'var(--amber)', 'var(--amber-soft)')}
      ${VF.stat('Đang chờ chấm', waiting.length, 'bài đã nộp', 'var(--blue)', 'var(--blue-soft)')}
      ${VF.stat('Điểm trung bình', avg == null ? '—' : avg.toFixed(1), 'trên các bài đã chấm', 'var(--accent-deep)', 'var(--accent-soft)')}
      ${VF.stat('Hạn gần nhất', upcoming.length ? VF.dueInfo(upcoming[0]).label : 'Không có', upcoming.length ? VF.esc(upcoming[0].title) : 'Bạn đã làm hết bài', 'var(--red)', 'var(--red-soft)')}
    </div>
    <div class="grid grid-2" style="margin-top:16px">
      <a class="card quick-link" href="#/outlines">${VF.I.outline}<div><strong>${myOutlines} dàn ý của tôi</strong><span>Dựng cây Mở – Thân – Kết, nộp thẳng vào bài tập</span></div></a>
      <a class="card quick-link" href="#/writings">${VF.I.pen}<div><strong>${myWritings} bài viết của tôi</strong><span>Soạn thảo có đếm từ, lưu nháp tự động</span></div></a>
    </div>
    <h2 class="section-title">Hạn nộp sắp tới</h2>
    <div class="grid">${upcoming.length ? upcoming.slice(0, 4).map((a) => VF.taskItem(a, me.id)).join('') : '<div class="empty">🎉 Bạn đã hoàn thành mọi bài tập được giao.</div>'}</div>
    <h2 class="section-title">Điểm gần đây</h2>
    <div class="grid">${recentGraded.length ? recentGraded.map((s) => {
      const a = VF.assignById(s.assignmentId);
      return `<div class="card task-item"><span class="task-icon ${a?.type || 'viet'}">${VF.TYPE_ICON[a?.type] || '📄'}</span>
        <div><div class="task-title">${VF.esc(a?.title || 'Bài tập')}</div><div class="task-meta">${VF.esc(s.feedback || 'Chưa có nhận xét')}</div></div>
        <div class="task-side">${VF.scorePill(s.score)}</div></div>`;
    }).join('') : '<div class="empty">Chưa có bài nào được chấm.</div>'}</div>`;
};

/* ---------- Bài tập ---------- */
VF.viewStudentTasks = function (params, query) {
  const filter = query.filter || 'all';
  const list = VF.assignmentsOf(VF.session.classId).slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  const filtered = list.filter((a) => filter === 'all' || VF.studentStatus(a, VF.session.id) === filter || (filter === 'todo' && VF.studentStatus(a, VF.session.id) === 'late'));
  const seg = [['all', 'Tất cả'], ['todo', 'Cần làm'], ['submitted', 'Chờ chấm'], ['graded', 'Đã chấm']]
    .map(([k, l]) => `<a href="#/tasks?filter=${k}" class="${filter === k ? 'is-active' : ''}">${l}</a>`).join('');
  return VF.head('HỌC SINH', 'Bài tập cần làm', `Bài tập cô/thầy giao cho lớp ${VF.esc(VF.classById(VF.session.classId)?.name || '?')}.`, `<div class="seg">${seg}</div>`) +
    `<div class="grid">${filtered.length ? filtered.map((a) => VF.taskItem(a, VF.session.id)).join('') : '<div class="empty">Không có bài tập nào trong mục này.</div>'}</div>`;
};

/* ---------- Bảng điểm ---------- */
VF.viewStudentGrades = function (params, query) {
  const sort = query.sort || 'date';
  const rows = VF.db.submissions.filter((s) => s.studentId === VF.session.id).map((s) => ({ s, a: VF.assignById(s.assignmentId) })).filter((r) => r.a);
  if (sort === 'score-desc') rows.sort((x, y) => (y.s.score ?? -1) - (x.s.score ?? -1));
  else if (sort === 'score-asc') rows.sort((x, y) => (x.s.score ?? 99) - (y.s.score ?? 99));
  else rows.sort((x, y) => new Date(y.a.dueAt) - new Date(x.a.dueAt));
  const avg = VF.studentAvg(VF.session.id);
  const total = VF.assignmentsOf(VF.session.classId).length;
  const pct = total ? Math.round(rows.length / total * 100) : 0;
  return VF.head('HỌC SINH', 'Bảng điểm cá nhân', 'Điểm và nhận xét từ giáo viên phụ trách lớp bạn.',
    `<select id="grade-sort" aria-label="Sắp xếp"><option value="date" ${sort === 'date' ? 'selected' : ''}>Mới nhất</option><option value="score-desc" ${sort === 'score-desc' ? 'selected' : ''}>Điểm cao → thấp</option><option value="score-asc" ${sort === 'score-asc' ? 'selected' : ''}>Điểm thấp → cao</option></select>`) + `
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:7px"><span>Tiến độ nộp bài: ${rows.length}/${total} bài</span><span>${pct}%</span></div>
      <div class="progress"><span style="width:${pct}%"></span></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Bài tập</th><th>Loại</th><th>Hạn nộp</th><th>Điểm</th><th>Nhận xét của giáo viên</th></tr></thead>
      <tbody>${rows.length ? rows.map(({ s, a }) => `<tr>
        <td><strong>${VF.esc(a.title)}</strong><br><span style="color:var(--ink-3);font-size:12px">${VF.esc(VF.workById(a.workId)?.title || '')}</span></td>
        <td><span class="chip chip-teal">${VF.TYPE_LABEL[a.type]}</span></td>
        <td>${VF.fmtDT(a.dueAt)}</td>
        <td>${VF.scorePill(s.score)}</td>
        <td>${s.status === 'graded' ? VF.esc(s.feedback || '—') : '<span class="chip chip-blue">Đang chờ chấm</span>'}</td>
      </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--ink-3)">Chưa có bài nộp nào.</td></tr>'}</tbody>
      <tfoot><tr><td colspan="3">Điểm trung bình (bài đã chấm)</td><td colspan="2">${avg == null ? '—' : VF.scorePill(avg)}</td></tr></tfoot>
    </table></div>`;
};

/* ---------- Dàn ý ---------- */
VF.viewOutlines = function () {
  const mine = VF.db.outlines.filter((o) => o.ownerId === VF.session.id && !o.template).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  const templates = VF.db.outlines.filter((o) => o.template);
  return VF.head('HỌC SINH', 'Dàn ý của tôi', 'Mỗi dàn ý là một cây luận điểm; nộp thẳng vào bài tập dạng dàn ý.',
    '<a class="btn btn-primary" href="#/outlines/new">+ Dàn ý mới</a>') + `
    <div class="grid">${mine.length ? mine.map((o) => {
      const w = VF.workById(o.workId);
      const count = (function cnt(ns) { return ns.reduce((t, n) => t + 1 + cnt(n.children), 0); })(o.nodes);
      return `<div class="card task-item"><span class="task-icon dany">🗂️</span>
        <div><div class="task-title">${VF.esc(o.title)}</div>
        <div class="task-meta"><span>${VF.esc(w?.title || 'Chưa gắn tác phẩm')}</span>·<span>${count} luận điểm</span>·<span>Cập nhật ${VF.timeAgo(o.updatedAt)}</span>${o.assignmentId ? '<span class="chip chip-blue">Gắn bài tập</span>' : ''}</div></div>
        <div class="task-side"><a class="btn btn-secondary btn-sm" href="#/outlines/${o.id}">Mở dàn ý</a>
        <button class="btn btn-danger btn-sm" data-action="delete-outline" data-outline="${o.id}">Xóa</button></div></div>`;
    }).join('') : '<div class="empty">Bạn chưa có dàn ý nào. Bấm "+ Dàn ý mới" hoặc mở một tác phẩm để bắt đầu.</div>'}</div>
    <h2 class="section-title">Dàn ý mẫu của giáo viên</h2>
    <div class="grid grid-2">${templates.length ? templates.map((o) => `<div class="card"><h3 style="margin:0 0 6px">${VF.esc(o.title)}</h3>
      <p class="form-note">${VF.esc(VF.workById(o.workId)?.title || '')} · ${VF.esc(VF.userById(o.ownerId)?.name || '')}</p>
      <div class="submission-preview" style="max-height:150px">${VF.esc(VF.outlineText(o.nodes))}</div>
      <div class="modal-actions"><button class="btn btn-secondary btn-sm" data-action="copy-outline" data-outline="${o.id}">Sao chép thành dàn ý của tôi</button></div></div>`).join('') : '<div class="empty">Giáo viên chưa đăng dàn ý mẫu.</div>'}</div>`;
};

VF.findNode = function (nodes, id, parent = null) {
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].id === id) return { node: nodes[i], arr: nodes, index: i, parent };
    const hit = VF.findNode(nodes[i].children, id, nodes[i]);
    if (hit) return hit;
  }
  return null;
};

VF.viewOutlineEditor = function (params, query) {
  let o;
  if (params.id === 'new') {
    o = VF.outlineDraft && VF.outlineDraft.isNew ? VF.outlineDraft : null;
    if (!o) {
      o = VF.outlineDraft = {
        id: VF.uid(), isNew: true, ownerId: VF.session.id, template: false,
        workId: query.work || VF.db.works[0]?.id, assignmentId: query.assignment || null,
        title: query.assignment ? 'Dàn ý: ' + (VF.assignById(query.assignment)?.title || '') : 'Dàn ý mới',
        nodes: [
          { id: VF.uid(), text: 'Mở bài: giới thiệu vấn đề', children: [] },
          { id: VF.uid(), text: 'Thân bài: các luận điểm và dẫn chứng', children: [] },
          { id: VF.uid(), text: 'Kết bài: khẳng định góc nhìn', children: [] }
        ],
        updatedAt: new Date().toISOString()
      };
    }
  } else {
    o = VF.db.outlines.find((x) => x.id === params.id);
    if (!o || (o.ownerId !== VF.session.id && !o.template)) return VF.view403();
    if (o.template) return VF.viewOutlineReadonly(o);
    VF.outlineDraft = o;
  }
  const a = o.assignmentId ? VF.assignById(o.assignmentId) : null;
  const rows = (function walk(ns, depth) {
    return ns.map((n) => `
      <div class="ol-node" style="--depth:${depth}">
        <span class="ol-bullet">${depth === 0 ? '◆' : depth === 1 ? '•' : '–'}</span>
        <input class="ol-text" data-ol-text="${n.id}" value="${VF.esc(n.text)}" aria-label="Luận điểm">
        <span class="ol-tools">
          <button class="icon-btn" title="Thêm luận điểm con" data-action="ol-child" data-node="${n.id}">+ con</button>
          <button class="icon-btn" title="Thêm luận điểm cùng cấp" data-action="ol-sibling" data-node="${n.id}">+ ngang</button>
          <button class="icon-btn" title="Lên trên" data-action="ol-up" data-node="${n.id}">↑</button>
          <button class="icon-btn" title="Xuống dưới" data-action="ol-down" data-node="${n.id}">↓</button>
          <button class="icon-btn" title="Xóa nhánh" data-action="ol-del" data-node="${n.id}">✕</button>
        </span>
      </div>` + walk(n.children, depth + 1)).join('');
  })(o.nodes, 0);
  return VF.head('HỌC SINH', 'Trình dựng dàn ý', 'Sửa trực tiếp từng luận điểm; thêm nhánh con để triển khai ý sâu hơn.',
    `<div class="toolbar" style="margin:0"><button class="btn btn-secondary" data-action="ol-save">Lưu dàn ý</button>${a ? `<button class="btn btn-primary" data-action="ol-submit" data-outline="${o.id}">Nộp vào "${VF.esc(a.title)}"</button>` : `<button class="btn btn-primary" data-action="ol-submit" data-outline="${o.id}">Nộp bài tập dạng dàn ý</button>`}</div>`) + `
    <div class="card editor-card">
      <div class="grid grid-2" style="gap:12px;margin-bottom:14px">
        <label class="field">Tên dàn ý<input id="ol-title" value="${VF.esc(o.title)}" maxlength="90"></label>
        <label class="field">Tác phẩm<select id="ol-work">${VF.db.works.map((w) => `<option value="${w.id}" ${o.workId === w.id ? 'selected' : ''}>${VF.esc(w.title)}</option>`).join('')}</select></label>
      </div>
      ${a ? `<p class="form-note" style="margin-bottom:12px"><span class="chip chip-teal">${VF.TYPE_LABEL[a.type]}</span> ${VF.esc(a.description || '')} · Hạn ${VF.fmtDT(a.dueAt)}</p>` : ''}
      <div class="ol-tree">${rows}</div>
      <p class="form-note" style="margin-top:12px">Mẹo: nhánh cấp 1 là luận điểm chính, nhánh con là dẫn chứng hoặc triển khai. Giáo viên sẽ thấy đúng cấu trúc này khi chấm.</p>
    </div>`;
};

VF.viewOutlineReadonly = function (o) {
  return VF.head('DÀN Ý MẪU', VF.esc(o.title), `Giáo viên ${VF.esc(VF.userById(o.ownerId)?.name || '')} · ${VF.esc(VF.workById(o.workId)?.title || '')}`,
    `<button class="btn btn-primary" data-action="copy-outline" data-outline="${o.id}">Sao chép thành dàn ý của tôi</button>`) +
    `<div class="card"><div class="submission-preview" style="max-height:420px">${VF.esc(VF.outlineText(o.nodes))}</div></div>`;
};

/* ---------- Bài viết ---------- */
VF.viewWritings = function () {
  const mine = VF.db.writings.filter((w) => w.ownerId === VF.session.id).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  return VF.head('HỌC SINH', 'Bài viết của tôi', 'Nháp được lưu tự động; nộp bài khi đã sẵn sàng để giáo viên chấm.',
    '<a class="btn btn-primary" href="#/writings/new">+ Bài viết mới</a>') + `
    <div class="grid">${mine.length ? mine.map((w) => `<div class="card task-item"><span class="task-icon viet">✍️</span>
      <div><div class="task-title">${VF.esc(w.title || 'Chưa đặt tên')}</div>
      <div class="task-meta"><span>${VF.esc(VF.workById(w.workId)?.title || 'Chưa gắn tác phẩm')}</span>·<span>${VF.wordCount(w.body)} từ</span>·<span>${VF.timeAgo(w.updatedAt)}</span>
      ${w.status === 'submitted' ? '<span class="chip chip-blue">Đã nộp</span>' : '<span class="chip chip-gray">Nháp</span>'}</div></div>
      <div class="task-side"><a class="btn btn-secondary btn-sm" href="#/writings/${w.id}">Mở bài</a>
      <button class="btn btn-danger btn-sm" data-action="delete-writing" data-writing="${w.id}">Xóa</button></div></div>`).join('') : '<div class="empty">Chưa có bài viết nào. Bấm "+ Bài viết mới" để soạn bài đầu tiên.</div>'}</div>`;
};

VF.viewWritingEditor = function (params, query) {
  let w;
  if (params.id === 'new') {
    w = VF.writingDraft && VF.writingDraft.isNew ? VF.writingDraft : null;
    if (!w) {
      w = VF.writingDraft = {
        id: VF.uid(), isNew: true, ownerId: VF.session.id, status: 'draft',
        workId: query.work || VF.db.works[0]?.id, assignmentId: query.assignment || null,
        title: query.assignment ? VF.assignById(query.assignment)?.title || 'Bài viết mới' : 'Bài viết mới',
        body: '', updatedAt: new Date().toISOString()
      };
    }
  } else {
    w = VF.db.writings.find((x) => x.id === params.id);
    if (!w || w.ownerId !== VF.session.id) return VF.view403();
    VF.writingDraft = w;
  }
  const a = w.assignmentId ? VF.assignById(w.assignmentId) : null;
  const openAssigns = VF.assignmentsOf(VF.session.classId).filter((x) => x.type !== 'quiz' && ['todo', 'late'].includes(VF.studentStatus(x, VF.session.id)));
  return VF.head('HỌC SINH', 'Soạn bài viết', 'Đếm từ trực tiếp và lưu nháp tự động sau mỗi giây ngừng gõ.',
    `<div class="toolbar" style="margin:0"><button class="btn btn-secondary" data-action="wr-save">Lưu nháp</button><button class="btn btn-primary" data-action="wr-submit" data-writing="${w.id}">Nộp bài</button></div>`) + `
    <div class="card editor-card">
      <div class="grid grid-2" style="gap:12px;margin-bottom:12px">
        <label class="field">Tên bài viết<input id="wr-title" value="${VF.esc(w.title)}" maxlength="90"></label>
        <label class="field">Tác phẩm<select id="wr-work">${VF.db.works.map((x) => `<option value="${x.id}" ${w.workId === x.id ? 'selected' : ''}>${VF.esc(x.title)}</option>`).join('')}</select></label>
      </div>
      ${a ? `<p class="form-note" style="margin-bottom:10px"><span class="chip chip-teal">${VF.TYPE_LABEL[a.type]}</span> ${VF.esc(a.description || '')} · Hạn ${VF.fmtDT(a.dueAt)}</p>` : `
      <label class="field" style="margin-bottom:12px">Nộp vào bài tập<select id="wr-assign"><option value="">— Chọn bài tập (không bắt buộc) —</option>${openAssigns.map((x) => `<option value="${x.id}">${VF.esc(x.title)} · hạn ${VF.fmtDT(x.dueAt)}</option>`).join('')}</select></label>`}
      <textarea id="wr-body" class="writing-area" rows="14" placeholder="Viết bài của bạn tại đây...">${VF.esc(w.body)}</textarea>
      <div class="editor-foot"><span id="wr-count">${VF.wordCount(w.body)} từ</span><span id="wr-saved" class="form-note">Đã lưu nháp</span></div>
    </div>`;
};

/* ---------- Trắc nghiệm ---------- */
VF.viewQuiz = function (params) {
  const a = VF.assignById(params.id);
  if (!a || a.type !== 'quiz') return VF.view404();
  if (!VF.quizState || VF.quizState.assignmentId !== a.id) VF.quizState = { assignmentId: a.id, idx: 0, correct: 0, done: false, picked: null };
  const st = VF.quizState;
  const qs = a.questions || [];
  if (!qs.length) return VF.head('TRẮC NGHIỆM', VF.esc(a.title), '') + '<div class="empty">Bài trắc nghiệm chưa có câu hỏi. Báo giáo viên kiểm tra lại.</div>';
  if (st.done) {
    const score = Math.round(st.correct / qs.length * 100) / 10;
    return VF.head('TRẮC NGHIỆM', VF.esc(a.title), 'Kết quả chấm tự động.') + `
      <div class="card quiz-result">
        <div class="quiz-score">${score.toFixed(1)}</div>
        <p>Đúng <strong>${st.correct}/${qs.length}</strong> câu. Điểm đã lưu vào bảng điểm của bạn.</p>
        <div class="hero-cta" style="justify-content:center"><a class="btn btn-primary" href="#/grades">Xem bảng điểm</a><a class="btn btn-secondary" href="#/tasks">Về danh sách bài tập</a></div>
      </div>`;
  }
  const q = qs[st.idx];
  return VF.head('TRẮC NGHIỆM', VF.esc(a.title), `Câu ${st.idx + 1}/${qs.length} · trả lời đúng được tính điểm tự động.`) + `
    <div class="card quiz-card">
      <div class="progress" style="margin-bottom:16px"><span style="width:${(st.idx / qs.length) * 100}%"></span></div>
      <h2 style="font-size:19px">${VF.esc(q.q)}</h2>
      <div class="quiz-options">${q.options.map((opt, i) => {
        let cls = '';
        if (st.picked != null) cls = i === q.right ? 'is-right' : i === st.picked ? 'is-wrong' : '';
        return `<button type="button" class="btn btn-secondary quiz-option ${cls}" data-action="quiz-answer" data-i="${i}" ${st.picked != null ? 'disabled' : ''}>${VF.esc(opt)}</button>`;
      }).join('')}</div>
      ${st.picked != null ? `<p class="form-note" style="margin-top:10px">${st.picked === q.right ? '✅ Chính xác!' : '❌ Chưa đúng.'}</p>
      <div class="modal-actions"><button class="btn btn-primary" data-action="quiz-next">${st.idx === qs.length - 1 ? 'Hoàn thành & nộp bài' : 'Câu tiếp theo →'}</button></div>` : ''}
    </div>`;
};

/* ---------- routes ---------- */
VF.route('/student', { roles: ['student'], shell: 'app', render: VF.viewStudentHome });
VF.route('/tasks', { roles: ['student'], shell: 'app', render: VF.viewStudentTasks });
VF.route('/grades', { roles: ['student'], shell: 'app', render: VF.viewStudentGrades });
VF.route('/outlines', { roles: ['student'], shell: 'app', render: VF.viewOutlines });
VF.route('/outlines/:id', { roles: ['student'], shell: 'app', render: VF.viewOutlineEditor });
VF.route('/writings', { roles: ['student'], shell: 'app', render: VF.viewWritings });
VF.route('/writings/:id', { roles: ['student'], shell: 'app', render: VF.viewWritingEditor });
VF.route('/quiz/:id', { roles: ['student'], shell: 'app', render: VF.viewQuiz });

/* ---------- handlers ---------- */
VF.on('do-task', (el) => {
  const a = VF.assignById(el.dataset.assignment);
  if (!a) return;
  if (a.type === 'quiz') { VF.quizState = null; VF.navigate('#/quiz/' + a.id); return; }
  if (a.type === 'dany') { VF.outlineDraft = null; VF.navigate('#/outlines/new?assignment=' + a.id + '&work=' + a.workId); return; }
  VF.writingDraft = null;
  VF.navigate('#/writings/new?assignment=' + a.id + '&work=' + a.workId);
});

VF.on('view-submission', (el) => {
  const a = VF.assignById(el.dataset.assignment);
  const sub = VF.subFor(a.id, VF.session.id);
  if (!sub) return;
  VF.openModal(a.title, `
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${VF.STATUS_CHIP[sub.status === 'graded' ? 'graded' : 'submitted']}<span class="form-note">Nộp lúc ${VF.fmtDT(sub.submittedAt)}</span>${sub.status === 'graded' ? VF.scorePill(sub.score) : ''}</div>
    <div class="submission-preview">${VF.esc(sub.content)}</div>
    ${sub.status === 'graded' ? `<p style="margin:0"><strong>Nhận xét của giáo viên:</strong> ${VF.esc(sub.feedback || '—')}</p>` : '<p class="form-note">Bài đang chờ giáo viên chấm. Điểm sẽ xuất hiện trong Bảng điểm.</p>'}`);
});

VF.on('delete-outline', (el) => {
  const o = VF.db.outlines.find((x) => x.id === el.dataset.outline);
  VF.db.outlines = VF.db.outlines.filter((x) => x.id !== o.id);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa dàn ý "${o.title}".`, () => { VF.db.outlines.push(o); VF.persist(); VF.renderRoute(); VF.showToast('Đã khôi phục dàn ý.'); });
});
VF.on('copy-outline', (el) => {
  const src = VF.db.outlines.find((x) => x.id === el.dataset.outline);
  const clone = (ns) => ns.map((n) => ({ id: VF.uid(), text: n.text, children: clone(n.children) }));
  const copy = { id: VF.uid(), ownerId: VF.session.id, workId: src.workId, title: src.title + ' (bản của tôi)', template: false, assignmentId: null, nodes: clone(src.nodes), updatedAt: new Date().toISOString() };
  VF.db.outlines.push(copy);
  VF.persist();
  VF.navigate('#/outlines/' + copy.id);
  VF.showToast('Đã sao chép dàn ý mẫu. Sửa thoải mái rồi nộp bài.');
});

function olMutate(fn) {
  const o = VF.outlineDraft;
  if (!o) return;
  fn(o);
  o.updatedAt = new Date().toISOString();
  VF.renderRoute();
}
VF.on('ol-child', (el) => olMutate((o) => { VF.findNode(o.nodes, el.dataset.node).node.children.push({ id: VF.uid(), text: 'Luận điểm mới', children: [] }); }));
VF.on('ol-sibling', (el) => olMutate((o) => { const h = VF.findNode(o.nodes, el.dataset.node); h.arr.splice(h.index + 1, 0, { id: VF.uid(), text: 'Luận điểm mới', children: [] }); }));
VF.on('ol-up', (el) => olMutate((o) => { const h = VF.findNode(o.nodes, el.dataset.node); if (h.index > 0) { [h.arr[h.index - 1], h.arr[h.index]] = [h.arr[h.index], h.arr[h.index - 1]]; } }));
VF.on('ol-down', (el) => olMutate((o) => { const h = VF.findNode(o.nodes, el.dataset.node); if (h.index < h.arr.length - 1) { [h.arr[h.index + 1], h.arr[h.index]] = [h.arr[h.index], h.arr[h.index + 1]]; } }));
VF.on('ol-del', (el) => olMutate((o) => { const h = VF.findNode(o.nodes, el.dataset.node); h.arr.splice(h.index, 1); }));

VF.on('ol-save', () => {
  const o = VF.outlineDraft;
  if (!o) return;
  o.title = VF.$('#ol-title').value.trim() || 'Dàn ý chưa đặt tên';
  o.workId = VF.$('#ol-work').value;
  o.template = VF.session.role !== 'student';
  delete o.isNew;
  if (!VF.db.outlines.some((x) => x.id === o.id)) VF.db.outlines.push(o);
  VF.persist();
  VF.showToast('Đã lưu dàn ý.');
  VF.navigate((VF.session.role === 'student' ? '#/outlines/' : '#/toutlines/') + o.id);
});
VF.on('ol-submit', (el) => {
  const o = VF.outlineDraft;
  if (!o) return;
  o.title = VF.$('#ol-title').value.trim() || o.title;
  o.workId = VF.$('#ol-work').value;
  delete o.isNew;
  if (!VF.db.outlines.some((x) => x.id === o.id)) VF.db.outlines.push(o);
  const options = VF.assignmentsOf(VF.session.classId).filter((x) => x.type === 'dany' && ['todo', 'late'].includes(VF.studentStatus(x, VF.session.id)));
  if (o.assignmentId) { VF.submitOutline(o, o.assignmentId); return; }
  if (!options.length) { VF.persist(); VF.showToast('Đã lưu dàn ý. Lớp bạn chưa có bài tập dạng dàn ý đang mở.'); VF.navigate('#/outlines/' + o.id); return; }
  VF.openModal('Nộp dàn ý vào bài tập nào?', `
    <form data-form="ol-submit" data-outline="${o.id}" style="display:grid;gap:12px">
      <label class="field">Bài tập dạng dàn ý<select name="assignmentId">${options.map((x) => `<option value="${x.id}">${VF.esc(x.title)} · hạn ${VF.fmtDT(x.dueAt)}</option>`).join('')}</select></label>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">Nộp bài</button></div>
    </form>`);
});
VF.submitOutline = function (o, aid) {
  const a = VF.assignById(aid);
  const existing = VF.subFor(aid, VF.session.id);
  const sub = existing || { id: VF.uid(), assignmentId: aid, studentId: VF.session.id };
  Object.assign(sub, { content: VF.outlineText(o.nodes), outlineId: o.id, submittedAt: new Date().toISOString(), score: null, feedback: '', status: 'submitted' });
  if (!existing) VF.db.submissions.push(sub);
  o.assignmentId = aid;
  VF.log(`${VF.session.name} nộp dàn ý cho "${a.title}".`);
  VF.notify(a.createdBy, 'system', `${VF.session.name} vừa nộp dàn ý "${a.title}".`, '#/review');
  VF.persist(); VF.closeModal();
  VF.navigate('#/tasks');
  VF.showToast('Đã nộp dàn ý! Giáo viên phụ trách lớp sẽ chấm sớm.');
};
VF.form('ol-submit', (form, fd) => {
  const o = VF.db.outlines.find((x) => x.id === form.dataset.outline) || VF.outlineDraft;
  VF.submitOutline(o, String(fd.get('assignmentId')));
});

VF.on('delete-writing', (el) => {
  const w = VF.db.writings.find((x) => x.id === el.dataset.writing);
  VF.db.writings = VF.db.writings.filter((x) => x.id !== w.id);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa bài viết "${w.title}".`, () => { VF.db.writings.push(w); VF.persist(); VF.renderRoute(); VF.showToast('Đã khôi phục bài viết.'); });
});

VF.wrCollect = function () {
  const w = VF.writingDraft;
  if (!w) return null;
  w.title = VF.$('#wr-title').value.trim() || 'Bài viết chưa đặt tên';
  w.workId = VF.$('#wr-work').value;
  w.body = VF.$('#wr-body').value;
  const sel = VF.$('#wr-assign');
  if (sel && sel.value) w.assignmentId = sel.value;
  w.updatedAt = new Date().toISOString();
  return w;
};
VF.wrPersist = function (w) {
  delete w.isNew;
  if (!VF.db.writings.some((x) => x.id === w.id)) VF.db.writings.push(w);
  VF.persist();
};
VF.on('wr-save', () => {
  const w = VF.wrCollect();
  if (!w) return;
  VF.wrPersist(w);
  VF.showToast('Đã lưu nháp bài viết.');
  VF.navigate('#/writings/' + w.id);
});
VF.on('wr-submit', () => {
  const w = VF.wrCollect();
  if (!w) return;
  if (VF.wordCount(w.body) < 20) { VF.showToast('Bài quá ngắn (dưới 20 từ). Viết thêm trước khi nộp.'); return; }
  VF.wrPersist(w);
  if (!w.assignmentId) { VF.showToast('Đã lưu. Chọn bài tập ở ô "Nộp vào bài tập" rồi bấm Nộp bài lại.'); return; }
  const a = VF.assignById(w.assignmentId);
  const existing = VF.subFor(a.id, VF.session.id);
  const sub = existing || { id: VF.uid(), assignmentId: a.id, studentId: VF.session.id };
  Object.assign(sub, { content: w.body, writingId: w.id, submittedAt: new Date().toISOString(), score: null, feedback: '', status: 'submitted' });
  if (!existing) VF.db.submissions.push(sub);
  w.status = 'submitted';
  VF.log(`${VF.session.name} nộp "${a.title}" (lớp ${VF.classById(a.classId)?.name}).`);
  VF.notify(a.createdBy, 'system', `${VF.session.name} vừa nộp bài "${a.title}".`, '#/review');
  VF.persist();
  VF.navigate('#/tasks');
  VF.showToast('Đã nộp bài! Giáo viên phụ trách lớp sẽ chấm sớm.');
});

VF.on('quiz-answer', (el) => {
  const st = VF.quizState;
  const a = VF.assignById(st.assignmentId);
  const q = a.questions[st.idx];
  const i = Number(el.dataset.i);
  if (st.picked != null) return;
  st.picked = i;
  if (i === q.right) st.correct += 1;
  VF.renderRoute();
});
VF.on('quiz-next', () => {
  const st = VF.quizState;
  const a = VF.assignById(st.assignmentId);
  if (st.idx < a.questions.length - 1) { st.idx += 1; st.picked = null; VF.renderRoute(); return; }
  const score = Math.round(st.correct / a.questions.length * 100) / 10;
  const existing = VF.subFor(a.id, VF.session.id);
  const sub = existing || { id: VF.uid(), assignmentId: a.id, studentId: VF.session.id };
  Object.assign(sub, {
    content: `Trả lời trắc nghiệm: ${st.correct}/${a.questions.length} câu đúng.`,
    submittedAt: new Date().toISOString(), score, feedback: `Chấm tự động: đúng ${st.correct}/${a.questions.length} câu.`, status: 'graded'
  });
  if (!existing) VF.db.submissions.push(sub);
  VF.log(`${VF.session.name} hoàn thành trắc nghiệm "${a.title}" — ${score.toFixed(1)} điểm.`);
  VF.notify(a.createdBy, 'system', `${VF.session.name} hoàn thành trắc nghiệm "${a.title}" (${score.toFixed(1)} điểm).`, '#/gradebook');
  VF.persist();
  st.done = true;
  VF.renderRoute();
});