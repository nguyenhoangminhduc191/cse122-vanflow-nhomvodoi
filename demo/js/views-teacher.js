'use strict';

/* VănFlow — giao diện giáo viên: tổng quan, tác phẩm, dàn ý mẫu, giao bài, chấm bài, bảng điểm, lớp học */

VF.ui = Object.assign(VF.ui || {}, { gbClass: null, gbAssign: null, classTab: null });

VF.viewTeacherHome = function () {
  const me = VF.session;
  const myClasses = VF.classesOf(me.id);
  const ids = myClasses.map((c) => c.id);
  const myStudents = VF.db.users.filter((u) => u.role === 'student' && ids.includes(u.classId));
  const myAssigns = VF.db.assignments.filter((a) => ids.includes(a.classId));
  const waiting = VF.db.submissions.filter((s) => s.status === 'submitted' && ids.includes(VF.assignById(s.assignmentId)?.classId));
  const upcoming = myAssigns.filter((a) => new Date(a.dueAt) > Date.now()).sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt)).slice(0, 4);
  return VF.head('GIÁO VIÊN', `Chào ${VF.esc(me.name)}!`, `Bạn đang phụ trách ${myClasses.map((c) => c.name).join(', ') || 'chưa có lớp'}.`) + `
    <div class="grid grid-4">
      ${VF.stat('Học sinh phụ trách', myStudents.length, `trong ${myClasses.length} lớp`, 'var(--accent-deep)', 'var(--accent-soft)')}
      ${VF.stat('Bài chờ chấm', waiting.length, 'cần phản hồi sớm', 'var(--blue)', 'var(--blue-soft)')}
      ${VF.stat('Bài tập đang giao', myAssigns.filter((a) => new Date(a.dueAt) > Date.now()).length, 'còn hạn nộp', 'var(--amber)', 'var(--amber-soft)')}
      ${VF.stat('Tác phẩm quản lý', VF.db.works.length, 'kèm nhân vật & sự kiện', 'var(--green)', 'var(--green-soft)')}
    </div>
    <h2 class="section-title">Bài tập sắp đến hạn</h2>
    <div class="grid">${upcoming.length ? upcoming.map((a) => {
      const total = VF.studentsOf(a.classId).length;
      const submitted = VF.db.submissions.filter((s) => s.assignmentId === a.id).length;
      return `<div class="card task-item"><span class="task-icon ${a.type}">${VF.TYPE_ICON[a.type]}</span>
        <div><div class="task-title">${VF.esc(a.title)}</div>
        <div class="task-meta"><span>Lớp ${VF.esc(VF.classById(a.classId)?.name)}</span>·<span>${submitted}/${total} đã nộp</span>·<span>Hạn ${VF.fmtDT(a.dueAt)}</span></div></div>
        <div class="task-side"><span class="due ${VF.dueInfo(a).cls}" data-due="${a.id}">${VF.dueInfo(a).label}</span>
        <a class="btn btn-secondary btn-sm" href="#/gradebook?class=${a.classId}&assign=${a.id}">Mở bảng điểm</a></div></div>`;
    }).join('') : '<div class="empty">Chưa giao bài tập nào còn hạn.</div>'}</div>
    <h2 class="section-title">Hoạt động gần đây</h2>
    <div class="card"><ul class="activity-list">${VF.db.activity.slice(0, 6).map((g) => `<li><span class="activity-dot"></span><span>${VF.esc(g.text)}</span><span class="activity-time">${VF.timeAgo(g.at)}</span></li>`).join('')}</ul></div>`;
};

/* ---------- Quản lý tác phẩm ---------- */
VF.viewTWorks = function () {
  return VF.head('GIÁO VIÊN', 'Quản lý tác phẩm', 'Thêm, sửa, xóa tác phẩm cùng hệ thống nhân vật và dòng sự kiện.',
    '<button class="btn btn-primary" data-action="add-work">+ Tác phẩm mới</button>') + `
    <div class="work-grid">${VF.db.works.map((w) => `<div class="card work-card">
      <div class="work-cover" style="background:${w.color}">${VF.esc(w.title)}</div>
      <div class="work-body"><span class="chip chip-teal" style="justify-self:start">${VF.esc(w.genre)} · ${w.year || ''}</span>
      <h3>${VF.esc(w.title)}</h3><span class="work-author">${VF.esc(w.author)}</span>
      <span class="work-author">${w.characters.length} nhân vật · ${w.events.length} sự kiện</span>
      <div class="toolbar" style="margin:4px 0 0"><a class="btn btn-secondary btn-sm" href="#/tworks/${w.id}">Sửa nội dung</a>
      <button class="btn btn-danger btn-sm" data-action="delete-work" data-work="${w.id}">Xóa</button></div></div>
    </div>`).join('')}</div>`;
};

VF.viewTWorkDetail = function (params) {
  const w = VF.workById(params.id);
  if (!w) return VF.view404();
  return VF.head('GIÁO VIÊN', VF.esc(w.title), 'Sửa thông tin tác phẩm, nhân vật và sự kiện. Học sinh thấy ngay trong thư viện.') + `
    <div class="grid grid-2">
      <form class="card" data-form="work" data-work="${w.id}" style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Thông tin tác phẩm</h3>
        <label class="field">Tên tác phẩm<input name="title" required maxlength="60" value="${VF.esc(w.title)}"></label>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Tác giả<input name="author" required maxlength="40" value="${VF.esc(w.author)}"></label>
          <label class="field">Năm<input name="year" type="number" min="1000" max="2100" value="${w.year || ''}"></label>
        </div>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Thể loại<select name="genre"><option ${w.genre === 'Truyện' ? 'selected' : ''}>Truyện</option><option ${w.genre === 'Thơ' ? 'selected' : ''}>Thơ</option><option ${w.genre === 'Ký' ? 'selected' : ''}>Ký</option><option ${w.genre === 'Nghị luận' ? 'selected' : ''}>Nghị luận</option></select></label>
          <label class="field">Màu bìa<select name="color">${VF.WORK_COLORS.map((c, i) => `<option value="${i}" ${w.color === c ? 'selected' : ''}>Bảng màu ${i + 1}</option>`).join('')}</select></label>
        </div>
        <label class="field">Giới thiệu ngắn<textarea name="desc" rows="2" maxlength="220">${VF.esc(w.desc)}</textarea></label>
        <label class="field">Trích đoạn / tóm tắt<textarea name="excerpt" rows="6">${VF.esc(w.excerpt)}</textarea></label>
        <button class="btn btn-primary" type="submit">Lưu tác phẩm</button>
      </form>
      <div style="display:grid;gap:16px;align-content:start">
        <div class="card">
          <div class="public-head" style="margin-bottom:10px"><h3 style="margin:0">Nhân vật (${w.characters.length})</h3><button class="btn btn-secondary btn-sm" data-action="add-char" data-work="${w.id}">+ Nhân vật</button></div>
          ${w.characters.map((c) => `<div class="mini-row"><span class="char-avatar sm" style="background:${VF.avatarColor(c.id)}">${VF.esc(VF.initials(c.name))}</span>
            <div><strong>${VF.esc(c.name)}</strong> <span class="chip chip-teal">${VF.esc(c.role)}</span><p class="form-note">${VF.esc(c.desc)}</p></div>
            <span class="mini-tools"><button class="icon-btn" data-action="edit-char" data-work="${w.id}" data-char="${c.id}">Sửa</button><button class="icon-btn" data-action="del-char" data-work="${w.id}" data-char="${c.id}">✕</button></span></div>`).join('') || '<p class="form-note">Chưa có nhân vật.</p>'}
        </div>
        <div class="card">
          <div class="public-head" style="margin-bottom:10px"><h3 style="margin:0">Sự kiện (${w.events.length})</h3><button class="btn btn-secondary btn-sm" data-action="add-event" data-work="${w.id}">+ Sự kiện</button></div>
          ${w.events.map((e) => `<div class="mini-row"><span class="tl-when">${VF.esc(e.when)}</span>
            <div><strong>${VF.esc(e.title)}</strong><p class="form-note">${VF.esc(e.desc)}</p></div>
            <span class="mini-tools"><button class="icon-btn" data-action="edit-event" data-work="${w.id}" data-event="${e.id}">Sửa</button><button class="icon-btn" data-action="del-event" data-work="${w.id}" data-event="${e.id}">✕</button></span></div>`).join('') || '<p class="form-note">Chưa có sự kiện.</p>'}
        </div>
      </div>
    </div>`;
};

/* ---------- Dàn ý mẫu ---------- */
VF.olTree = function (o) {
  return (function walk(ns, depth) {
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
};

VF.viewTOutlines = function () {
  const mine = VF.db.outlines.filter((o) => o.template && o.ownerId === VF.session.id);
  return VF.head('GIÁO VIÊN', 'Dàn ý mẫu', 'Dựng dàn ý chuẩn để học sinh sao chép và phát triển thành bài của mình.',
    '<a class="btn btn-primary" href="#/toutlines/new">+ Dàn ý mẫu mới</a>') + `
    <div class="grid">${mine.length ? mine.map((o) => `<div class="card task-item"><span class="task-icon dany">🗂️</span>
      <div><div class="task-title">${VF.esc(o.title)}</div><div class="task-meta"><span>${VF.esc(VF.workById(o.workId)?.title || '')}</span>·<span>Cập nhật ${VF.timeAgo(o.updatedAt)}</span></div></div>
      <div class="task-side"><a class="btn btn-secondary btn-sm" href="#/toutlines/${o.id}">Mở dàn ý</a>
      <button class="btn btn-danger btn-sm" data-action="delete-outline" data-outline="${o.id}">Xóa</button></div></div>`).join('') : '<div class="empty">Bạn chưa đăng dàn ý mẫu nào.</div>'}</div>`;
};

VF.viewTOutlineEditor = function (params, query) {
  let o;
  if (params.id === 'new') {
    o = VF.outlineDraft && VF.outlineDraft.isNew && VF.outlineDraft.template ? VF.outlineDraft : null;
    if (!o) {
      o = VF.outlineDraft = {
        id: VF.uid(), isNew: true, template: true, ownerId: VF.session.id,
        workId: query.work || VF.db.works[0]?.id, assignmentId: null, title: 'Dàn ý mẫu mới',
        nodes: [
          { id: VF.uid(), text: 'Mở bài', children: [] },
          { id: VF.uid(), text: 'Thân bài', children: [{ id: VF.uid(), text: 'Luận điểm 1 + dẫn chứng', children: [] }] },
          { id: VF.uid(), text: 'Kết bài', children: [] }
        ],
        updatedAt: new Date().toISOString()
      };
    }
  } else {
    o = VF.db.outlines.find((x) => x.id === params.id && x.template);
    if (!o) return VF.view404();
    VF.outlineDraft = o;
  }
  return VF.head('GIÁO VIÊN', 'Trình dựng dàn ý mẫu', 'Học sinh sẽ thấy dàn ý này trong mục "Dàn ý mẫu của giáo viên".',
    '<button class="btn btn-primary" data-action="ol-save">Lưu dàn ý mẫu</button>') + `
    <div class="card editor-card">
      <div class="grid grid-2" style="gap:12px;margin-bottom:14px">
        <label class="field">Tên dàn ý<input id="ol-title" value="${VF.esc(o.title)}" maxlength="90"></label>
        <label class="field">Tác phẩm<select id="ol-work">${VF.db.works.map((w) => `<option value="${w.id}" ${o.workId === w.id ? 'selected' : ''}>${VF.esc(w.title)}</option>`).join('')}</select></label>
      </div>
      <div class="ol-tree">${VF.olTree(o)}</div>
    </div>`;
};

/* ---------- Giao bài ---------- */
VF.viewAssign = function (params, query) {
  const myClasses = VF.classesOf(VF.session.id);
  const mine = VF.db.assignments.filter((a) => a.createdBy === VF.session.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const d = new Date(Date.now() + 3 * VF.DAY);
  const dueValue = `${d.getFullYear()}-${VF.pad(d.getMonth() + 1)}-${VF.pad(d.getDate())}T20:00`;
  const editing = query.edit ? VF.assignById(query.edit) : null;
  return VF.head('GIÁO VIÊN', editing ? 'Sửa bài tập' : 'Giao bài tập có hạn nộp', 'Bài mới xuất hiện ngay trong "Bài tập cần làm" của học sinh lớp được giao, kèm thông báo.') + `
    <div class="grid grid-2">
      <form class="card" data-form="assign" data-assign="${editing?.id || ''}" style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">${editing ? 'Sửa: ' + VF.esc(editing.title) : 'Tạo bài tập mới'}</h3>
        <label class="field">Tên bài tập<input name="title" required maxlength="90" value="${VF.esc(editing?.title || '')}" placeholder="VD: Phân tích nhân vật Tràng"></label>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Tác phẩm<select name="workId">${VF.db.works.map((w) => `<option value="${w.id}" ${editing?.workId === w.id ? 'selected' : ''}>${VF.esc(w.title)}</option>`).join('')}</select></label>
          <label class="field">Hình thức<select name="type" id="assign-type"><option value="viet" ${editing?.type === 'viet' ? 'selected' : ''}>Bài viết</option><option value="dany" ${editing?.type === 'dany' ? 'selected' : ''}>Dàn ý</option><option value="quiz" ${editing?.type === 'quiz' ? 'selected' : ''}>Trắc nghiệm</option></select></label>
        </div>
        <div class="grid grid-2" style="gap:12px">
          <label class="field">Giao cho lớp<select name="classId">${myClasses.map((c) => `<option value="${c.id}" ${editing?.classId === c.id ? 'selected' : ''}>Lớp ${c.name}</option>`).join('')}</select></label>
          <label class="field">Hạn nộp<input name="dueAt" type="datetime-local" required value="${editing ? editing.dueAt.slice(0, 16) : dueValue}"></label>
        </div>
        <label class="field">Yêu cầu / mô tả<textarea name="description" rows="3" placeholder="Độ dài, nội dung cần đạt...">${VF.esc(editing?.description || '')}</textarea></label>
        <div id="quiz-builder" ${editing?.type === 'quiz' ? '' : 'hidden'}>
          <div class="public-head" style="margin-bottom:8px"><strong style="font-size:13.5px">Câu hỏi trắc nghiệm</strong><button type="button" class="btn btn-secondary btn-sm" data-action="add-question">+ Câu hỏi</button></div>
          <div id="q-rows">${(editing?.questions || [{ q: '', options: ['', '', ''], right: 0 }]).map((q, i) => VF.questionRow(q, i)).join('')}</div>
        </div>
        <button class="btn btn-primary" type="submit" ${myClasses.length ? '' : 'disabled'}>${editing ? 'Lưu thay đổi' : 'Giao bài tập'}</button>
        ${myClasses.length ? '' : '<p class="form-error">Bạn chưa phụ trách lớp nào nên chưa thể giao bài.</p>'}
      </form>
      <div style="display:grid;gap:12px;align-content:start">
        <h3 style="margin:0">Bài bạn đã giao (${mine.length})</h3>
        ${mine.length ? mine.map((a) => {
          const total = VF.studentsOf(a.classId).length;
          const submitted = VF.db.submissions.filter((s) => s.assignmentId === a.id).length;
          const due = VF.dueInfo(a);
          return `<div class="card task-item"><span class="task-icon ${a.type}">${VF.TYPE_ICON[a.type]}</span>
            <div><div class="task-title">${VF.esc(a.title)}</div>
            <div class="task-meta"><span>Lớp ${VF.esc(VF.classById(a.classId)?.name)}</span>·<span>${submitted}/${total} nộp</span>·<span class="due ${due.cls}">${due.label}</span></div></div>
            <div class="task-side"><a class="btn btn-secondary btn-sm" href="#/assign?edit=${a.id}">Sửa</a>
            <button class="btn btn-danger btn-sm" data-action="delete-assignment" data-assignment="${a.id}">Xóa</button></div></div>`;
        }).join('') : '<div class="empty">Chưa giao bài nào.</div>'}
      </div>
    </div>`;
};

VF.questionRow = function (q, i) {
  return `<div class="card q-row" data-qrow="${i}" style="padding:12px 14px;margin-bottom:10px">
    <div class="public-head" style="margin-bottom:8px"><strong style="font-size:13px">Câu ${i + 1}</strong><button type="button" class="icon-btn" data-action="del-question" data-qrow="${i}">✕</button></div>
    <input name="q${i}" placeholder="Nội dung câu hỏi..." value="${VF.esc(q.q)}" required style="margin-bottom:8px">
    ${q.options.map((opt, j) => `<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
      <input type="radio" name="right${i}" value="${j}" ${q.right === j ? 'checked' : ''} style="width:auto" aria-label="Đáp án đúng">
      <input name="q${i}o${j}" placeholder="Đáp án ${j + 1}" value="${VF.esc(opt)}" required>
    </div>`).join('')}
  </div>`;
};

/* ---------- Chấm bài & bảng điểm ---------- */
VF.viewReview = function () {
  const ids = VF.classesOf(VF.session.id).map((c) => c.id);
  const waiting = VF.db.submissions.filter((s) => s.status === 'submitted' && ids.includes(VF.assignById(s.assignmentId)?.classId))
    .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt));
  return VF.head('GIÁO VIÊN', 'Chấm bài đã nộp', `${waiting.length} bài đang chờ bạn chấm và phản hồi.`) +
    `<div class="grid">${waiting.length ? waiting.map((s) => {
      const a = VF.assignById(s.assignmentId);
      const st = VF.userById(s.studentId);
      return `<div class="card task-item"><span class="task-icon ${a?.type || 'viet'}">${VF.TYPE_ICON[a?.type] || '📄'}</span>
        <div><div class="task-title">${VF.esc(a?.title || '')}</div>
        <div class="task-meta"><span class="student-cell" style="font-weight:600">${VF.avatar(st)}${VF.esc(st?.name || '?')}</span>
        <span>Lớp ${VF.esc(VF.classById(a?.classId)?.name || '?')}</span>·<span>Nộp ${VF.timeAgo(s.submittedAt)}</span></div></div>
        <div class="task-side"><button class="btn btn-blue btn-sm" data-action="open-grade" data-submission="${s.id}">Chấm bài</button></div></div>`;
    }).join('') : '<div class="empty">🎉 Không còn bài nào chờ chấm.</div>'}</div>`;
};

VF.viewGradebook = function (params, query) {
  const myClasses = VF.classesOf(VF.session.id);
  if (!myClasses.length) return VF.head('GIÁO VIÊN', 'Sửa bảng điểm', 'Bạn chưa phụ trách lớp nào.') + '<div class="empty">Chưa có lớp để chấm điểm.</div>';
  const gbClass = query.class && myClasses.some((c) => c.id === query.class) ? query.class : myClasses[0].id;
  const classAssigns = VF.assignmentsOf(gbClass);
  const gbAssign = query.assign && classAssigns.some((a) => a.id === query.assign) ? query.assign : classAssigns[0]?.id || null;
  const a = VF.assignById(gbAssign);
  const roster = VF.studentsOf(gbClass);
  return VF.head('GIÁO VIÊN', 'Sửa bảng điểm', 'Nhập điểm (0–10) và nhận xét cho từng học sinh rồi bấm lưu. Học sinh thấy ngay kèm thông báo.') + `
    <div class="toolbar">
      <select id="gb-class" aria-label="Chọn lớp">${myClasses.map((c) => `<option value="${c.id}" ${gbClass === c.id ? 'selected' : ''}>Lớp ${c.name}</option>`).join('')}</select>
      <select id="gb-assign" aria-label="Chọn bài tập">${classAssigns.map((x) => `<option value="${x.id}" ${gbAssign === x.id ? 'selected' : ''}>${VF.esc(x.title)}</option>`).join('') || '<option>Chưa có bài tập</option>'}</select>
      <span class="spacer"></span>
      ${a ? '<button class="btn btn-primary" data-action="save-gradebook">Lưu bảng điểm</button>' : ''}
    </div>
    ${a ? `<div class="table-wrap"><table>
      <thead><tr><th>Học sinh</th><th>Trạng thái</th><th>Điểm (0–10)</th><th>Nhận xét</th></tr></thead>
      <tbody>${roster.map((s) => {
        const sub = VF.subFor(a.id, s.id);
        const st = sub ? (sub.status === 'graded' ? 'graded' : 'submitted') : 'todo';
        return `<tr>
          <td><span class="student-cell">${VF.avatar(s)}${VF.esc(s.name)}</span></td>
          <td>${VF.STATUS_CHIP[st]}</td>
          <td><input class="cell-input" type="number" min="0" max="10" step="0.1" data-gb-score="${s.id}" value="${sub?.score ?? ''}" placeholder="—"></td>
          <td><input class="cell-feedback" type="text" data-gb-feedback="${s.id}" value="${VF.esc(sub?.feedback || '')}" placeholder="Nhận xét cho học sinh..."></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>
    <p class="form-note" style="margin-top:10px">Ô điểm để trống giữ nguyên trạng thái hiện tại. Nhập điểm mới chuyển bài sang "Đã chấm" và gửi thông báo cho học sinh.</p>`
    : '<div class="empty">Lớp này chưa có bài tập. Hãy giao bài ở mục "Giao bài tập".</div>'}`;
};

VF.viewTeacherClasses = function (params, query) {
  const myClasses = VF.classesOf(VF.session.id);
  if (!myClasses.length) return VF.head('GIÁO VIÊN', 'Lớp học', 'Bạn chưa được phân công lớp nào.') + '<div class="empty">Liên hệ quản trị viên để được xếp lớp phụ trách.</div>';
  const tab = query.class && myClasses.some((c) => c.id === query.class) ? query.class : myClasses[0].id;
  const cls = VF.classById(tab);
  const roster = VF.studentsOf(cls.id);
  const tabs = myClasses.map((c) => `<a href="#/classes?class=${c.id}" class="${tab === c.id ? 'is-active' : ''}">Lớp ${c.name}</a>`).join('');
  const avgs = roster.map((s) => VF.studentAvg(s.id)).filter((v) => v != null);
  return VF.head('GIÁO VIÊN', 'Quản lý lớp học', 'Xem học sinh, tiến độ và điểm trung bình. Bấm một học sinh để xem chi tiết.', `<div class="seg">${tabs}</div>`) + `
    <div class="grid grid-3" style="margin-bottom:16px">
      ${VF.stat('Sĩ số', roster.length, `lớp ${cls.name}`, 'var(--accent-deep)', 'var(--accent-soft)')}
      ${VF.stat('ĐTB cả lớp', avgs.length ? (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(1) : '—', 'trên bài đã chấm', 'var(--blue)', 'var(--blue-soft)')}
      ${VF.stat('Bài tập của lớp', VF.assignmentsOf(cls.id).length, 'đã giao từ trước tới nay', 'var(--amber)', 'var(--amber-soft)')}
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Học sinh</th><th>Email</th><th>Đã nộp</th><th>Đã chấm</th><th>Điểm TB</th></tr></thead>
      <tbody>${roster.map((s) => {
        const subs = VF.db.submissions.filter((x) => x.studentId === s.id);
        const avg = VF.studentAvg(s.id);
        return `<tr class="row-click" data-action="open-student" data-student="${s.id}">
          <td><span class="student-cell">${VF.avatar(s)}${VF.esc(s.name)}</span></td>
          <td>${VF.esc(s.email)}</td><td>${subs.length}</td><td>${subs.filter((x) => x.status === 'graded').length}</td>
          <td>${avg == null ? '<span class="score-pill score-none">—</span>' : VF.scorePill(avg)}</td></tr>`;
      }).join('')}</tbody>
    </table></div>`;
};

/* ---------- routes ---------- */
VF.route('/teacher', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewTeacherHome });
VF.route('/tworks', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewTWorks });
VF.route('/tworks/:id', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewTWorkDetail });
VF.route('/toutlines', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewTOutlines });
VF.route('/toutlines/:id', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewTOutlineEditor });
VF.route('/assign', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewAssign });
VF.route('/review', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewReview });
VF.route('/gradebook', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewGradebook });
VF.route('/classes', { roles: ['teacher', 'admin'], shell: 'app', render: VF.viewTeacherClasses });

/* ---------- handlers ---------- */
VF.on('add-work', () => {
  VF.openModal('Tác phẩm mới', `
    <form data-form="work" data-work="" style="display:grid;gap:12px">
      <label class="field">Tên tác phẩm<input name="title" required maxlength="60" placeholder="VD: Chữ người tử tù"></label>
      <div class="grid grid-2" style="gap:12px">
        <label class="field">Tác giả<input name="author" required maxlength="40" placeholder="Nguyễn Tuân"></label>
        <label class="field">Năm<input name="year" type="number" min="1000" max="2100" value="1940"></label>
      </div>
      <div class="grid grid-2" style="gap:12px">
        <label class="field">Thể loại<select name="genre"><option>Truyện</option><option>Thơ</option><option>Ký</option><option>Nghị luận</option></select></label>
        <label class="field">Màu bìa<select name="color">${VF.WORK_COLORS.map((c, i) => `<option value="${i}">Bảng màu ${i + 1}</option>`).join('')}</select></label>
      </div>
      <label class="field">Giới thiệu ngắn<textarea name="desc" rows="2" maxlength="220"></textarea></label>
      <label class="field">Trích đoạn / tóm tắt<textarea name="excerpt" rows="5"></textarea></label>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">Tạo tác phẩm</button></div>
    </form>`);
});
VF.on('delete-work', (el) => {
  const w = VF.workById(el.dataset.work);
  const removedAssigns = VF.db.assignments.filter((a) => a.workId === w.id);
  VF.db.works = VF.db.works.filter((x) => x.id !== w.id);
  VF.log(`${VF.session.name} xóa tác phẩm "${w.title}".`);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa "${w.title}" (${removedAssigns.length} bài tập vẫn giữ, cần gắn tác phẩm khác).`, () => {
    VF.db.works.push(w); VF.persist(); VF.renderRoute(); VF.showToast('Đã khôi phục tác phẩm.');
  });
});
VF.form('work', (form, fd) => {
  const id = form.dataset.work;
  const data = {
    title: String(fd.get('title')).trim(),
    author: String(fd.get('author')).trim(),
    year: Number(fd.get('year')) || null,
    genre: String(fd.get('genre')),
    color: VF.WORK_COLORS[Number(fd.get('color')) || 0],
    desc: String(fd.get('desc') || '').trim(),
    excerpt: String(fd.get('excerpt') || '').trim()
  };
  if (id) {
    Object.assign(VF.workById(id), data);
    VF.log(`${VF.session.name} cập nhật tác phẩm "${data.title}".`);
    VF.showToast('Đã lưu tác phẩm. Học sinh thấy ngay trong thư viện.');
  } else {
    const w = { id: VF.uid(), ...data, characters: [], events: [] };
    VF.db.works.push(w);
    VF.log(`${VF.session.name} thêm tác phẩm "${data.title}".`);
    VF.showToast(`Đã tạo "${data.title}". Thêm nhân vật và sự kiện ở trang sửa.`);
    VF.closeModal(); VF.persist(); VF.navigate('#/tworks/' + w.id); return;
  }
  VF.persist(); VF.closeModal(); VF.renderRoute();
});

function charEventModal(kind, w, item) {
  const isChar = kind === 'char';
  VF.openModal(item ? `Sửa ${isChar ? 'nhân vật' : 'sự kiện'}` : `Thêm ${isChar ? 'nhân vật' : 'sự kiện'}`, `
    <form data-form="${kind}" data-work="${w.id}" data-item="${item?.id || ''}" style="display:grid;gap:12px">
      <label class="field">${isChar ? 'Tên nhân vật' : 'Tên sự kiện'}<input name="name" required maxlength="60" value="${VF.esc(item?.name || item?.title || '')}"></label>
      <label class="field">${isChar ? 'Vai trò' : 'Thời điểm'}<input name="meta" required maxlength="40" value="${VF.esc(item?.role || item?.when || '')}" placeholder="${isChar ? 'Nhân vật chính / phản diện...' : 'Đầu truyện / khổ 2...'}"></label>
      <label class="field">Mô tả<textarea name="desc" rows="3" maxlength="300">${VF.esc(item?.desc || '')}</textarea></label>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">Lưu</button></div>
    </form>`);
}
VF.on('add-char', (el) => charEventModal('char', VF.workById(el.dataset.work), null));
VF.on('edit-char', (el) => charEventModal('char', VF.workById(el.dataset.work), VF.workById(el.dataset.work).characters.find((c) => c.id === el.dataset.char)));
VF.on('add-event', (el) => charEventModal('event', VF.workById(el.dataset.work), null));
VF.on('edit-event', (el) => charEventModal('event', VF.workById(el.dataset.work), VF.workById(el.dataset.work).events.find((c) => c.id === el.dataset.event)));
VF.on('del-char', (el) => {
  const w = VF.workById(el.dataset.work);
  const removed = w.characters.find((c) => c.id === el.dataset.char);
  w.characters = w.characters.filter((c) => c.id !== removed.id);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa nhân vật ${removed.name}.`, () => { w.characters.push(removed); VF.persist(); VF.renderRoute(); });
});
VF.on('del-event', (el) => {
  const w = VF.workById(el.dataset.work);
  const removed = w.events.find((c) => c.id === el.dataset.event);
  w.events = w.events.filter((c) => c.id !== removed.id);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa sự kiện ${removed.title}.`, () => { w.events.push(removed); VF.persist(); VF.renderRoute(); });
});
VF.form('char', (form, fd) => {
  const w = VF.workById(form.dataset.work);
  const id = form.dataset.item;
  const data = { name: String(fd.get('name')).trim(), role: String(fd.get('meta')).trim(), desc: String(fd.get('desc') || '').trim() };
  if (id) Object.assign(w.characters.find((c) => c.id === id), data);
  else w.characters.push({ id: VF.uid(), ...data });
  VF.persist(); VF.closeModal(); VF.renderRoute();
  VF.showToast('Đã lưu nhân vật.');
});
VF.form('event', (form, fd) => {
  const w = VF.workById(form.dataset.work);
  const id = form.dataset.item;
  const data = { title: String(fd.get('name')).trim(), when: String(fd.get('meta')).trim(), desc: String(fd.get('desc') || '').trim() };
  if (id) Object.assign(w.events.find((c) => c.id === id), data);
  else w.events.push({ id: VF.uid(), ...data });
  VF.persist(); VF.closeModal(); VF.renderRoute();
  VF.showToast('Đã lưu sự kiện.');
});

VF.on('add-question', () => {
  const rows = VF.$('#q-rows');
  const i = rows.children.length;
  rows.insertAdjacentHTML('beforeend', VF.questionRow({ q: '', options: ['', '', ''], right: 0 }, i));
});
VF.on('del-question', (el) => {
  const rows = VF.$('#q-rows');
  if (rows.children.length <= 1) { VF.showToast('Cần ít nhất một câu hỏi.'); return; }
  rows.querySelector(`[data-qrow="${el.dataset.qrow}"]`).remove();
  [...rows.children].forEach((row, i) => {
    row.dataset.qrow = i;
    row.querySelector('strong').textContent = 'Câu ' + (i + 1);
    row.querySelector('[data-action="del-question"]').dataset.qrow = i;
    row.querySelectorAll('input[name]').forEach((inp) => { inp.name = inp.name.replace(/\d+/, String(i)); });
    row.querySelectorAll('input[type="radio"]').forEach((r) => { r.name = 'right' + i; });
  });
});

VF.form('assign', (form, fd) => {
  const due = new Date(String(fd.get('dueAt')));
  if (Number.isNaN(due.getTime())) { VF.showToast('Hạn nộp không hợp lệ.'); return; }
  const type = String(fd.get('type'));
  const questions = [];
  if (type === 'quiz') {
    const rows = VF.$('#q-rows').children;
    for (let i = 0; i < rows.length; i++) {
      const q = String(fd.get('q' + i) || '').trim();
      const options = [0, 1, 2].map((j) => String(fd.get(`q${i}o${j}`) || '').trim());
      if (!q || options.some((o) => !o)) { VF.showToast(`Câu ${i + 1} thiếu nội dung hoặc đáp án.`); return; }
      questions.push({ q, options, right: Number(fd.get('right' + i) || 0) });
    }
  }
  const id = form.dataset.assign;
  const data = {
    title: String(fd.get('title')).trim(),
    workId: String(fd.get('workId')),
    type,
    classId: String(fd.get('classId')),
    dueAt: due.toISOString(),
    description: String(fd.get('description') || '').trim(),
    questions
  };
  if (id) {
    Object.assign(VF.assignById(id), data);
    VF.log(`${VF.session.name} sửa bài tập "${data.title}".`);
    VF.persist(); VF.navigate('#/assign');
    VF.showToast('Đã lưu thay đổi bài tập.');
    return;
  }
  const a = { id: VF.uid(), ...data, createdBy: VF.session.id, createdAt: new Date().toISOString() };
  VF.db.assignments.push(a);
  VF.studentsOf(a.classId).forEach((s) => VF.notify(s.id, 'assign', `Bài tập mới: "${a.title}" — hạn ${VF.fmtDT(a.dueAt)}.`, '#/tasks'));
  VF.log(`${VF.session.name} giao bài "${a.title}" cho lớp ${VF.classById(a.classId)?.name}, hạn ${VF.fmtDT(a.dueAt)}.`);
  VF.persist(); VF.navigate('#/assign');
  VF.showToast(`Đã giao "${a.title}" cho lớp ${VF.classById(a.classId)?.name}. Học sinh thấy bài ngay.`);
});

VF.on('delete-assignment', (el) => {
  const a = VF.assignById(el.dataset.assignment);
  const removedSubs = VF.db.submissions.filter((s) => s.assignmentId === a.id);
  VF.db.assignments = VF.db.assignments.filter((x) => x.id !== a.id);
  VF.db.submissions = VF.db.submissions.filter((s) => s.assignmentId !== a.id);
  VF.log(`${VF.session.name} xóa bài tập "${a.title}".`);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã xóa "${a.title}".`, () => {
    VF.db.assignments.push(a); VF.db.submissions.push(...removedSubs);
    VF.persist(); VF.renderRoute(); VF.showToast('Đã khôi phục bài tập.');
  });
});

VF.on('open-grade', (el) => {
  const sub = VF.db.submissions.find((s) => s.id === el.dataset.submission);
  const a = VF.assignById(sub.assignmentId);
  const st = VF.userById(sub.studentId);
  VF.openModal(`Chấm bài: ${st?.name || ''}`, `
    <p class="form-note" style="margin:0">${VF.esc(a?.title || '')} · Lớp ${VF.esc(VF.classById(a?.classId)?.name || '?')} · Nộp ${VF.fmtDT(sub.submittedAt)}</p>
    <div class="submission-preview" style="max-height:260px">${VF.esc(sub.content)}</div>
    <form data-form="grade" data-submission="${sub.id}" style="display:grid;gap:12px">
      <label class="field">Điểm (0–10)<input name="score" type="number" min="0" max="10" step="0.1" required value="${sub.score ?? ''}"></label>
      <label class="field">Nhận xét gửi học sinh<textarea name="feedback" rows="3" placeholder="Ưu điểm, điểm cần cải thiện...">${VF.esc(sub.feedback || '')}</textarea></label>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit">Lưu điểm & nhận xét</button></div>
    </form>`);
});
VF.form('grade', (form, fd) => {
  const sub = VF.db.submissions.find((s) => s.id === form.dataset.submission);
  const score = Number(fd.get('score'));
  if (Number.isNaN(score) || score < 0 || score > 10) { VF.showToast('Điểm phải từ 0 đến 10.'); return; }
  sub.score = score;
  sub.feedback = String(fd.get('feedback') || '').trim();
  sub.status = 'graded';
  const a = VF.assignById(sub.assignmentId);
  VF.notify(sub.studentId, 'grade', `${VF.session.name} đã chấm ${score.toFixed(1)} điểm bài "${a?.title}".`, '#/grades');
  VF.log(`${VF.session.name} chấm ${score.toFixed(1)} điểm cho ${VF.userById(sub.studentId)?.name} — "${a?.title}".`);
  VF.persist(); VF.closeModal(); VF.renderRoute();
  VF.showToast(`Đã chấm ${score.toFixed(1)} điểm. Học sinh thấy ngay trong bảng điểm.`);
});

VF.on('save-gradebook', () => {
  const { query } = VF.parseHash();
  const myClasses = VF.classesOf(VF.session.id);
  const gbClass = query.class && myClasses.some((c) => c.id === query.class) ? query.class : myClasses[0].id;
  const classAssigns = VF.assignmentsOf(gbClass);
  const gbAssign = query.assign && classAssigns.some((a) => a.id === query.assign) ? query.assign : classAssigns[0]?.id;
  const a = VF.assignById(gbAssign);
  if (!a) return;
  let changed = 0; let invalid = false;
  document.querySelectorAll('[data-gb-score]').forEach((input) => {
    const sid = input.dataset.gbScore;
    const raw = input.value.trim();
    const fb = document.querySelector(`[data-gb-feedback="${sid}"]`).value.trim();
    const existing = VF.subFor(a.id, sid);
    if (raw === '') {
      if (existing && fb !== (existing.feedback || '')) { existing.feedback = fb; changed++; }
      return;
    }
    const score = Number(raw);
    if (Number.isNaN(score) || score < 0 || score > 10) { invalid = true; input.style.borderColor = 'var(--red)'; return; }
    const sub = existing || { id: VF.uid(), assignmentId: a.id, studentId: sid, content: '(Giáo viên chấm trực tiếp trên bảng điểm)', submittedAt: new Date().toISOString() };
    const wasGraded = existing?.status === 'graded';
    Object.assign(sub, { score, feedback: fb, status: 'graded' });
    if (!existing) VF.db.submissions.push(sub);
    if (!wasGraded) VF.notify(sid, 'grade', `${VF.session.name} đã chấm ${score.toFixed(1)} điểm bài "${a.title}".`, '#/grades');
    changed++;
  });
  if (invalid) { VF.showToast('Điểm phải từ 0 đến 10. Ô sai được tô đỏ.'); return; }
  if (!changed) { VF.showToast('Không có thay đổi nào để lưu.'); return; }
  VF.log(`${VF.session.name} cập nhật bảng điểm "${a.title}" (lớp ${VF.classById(a.classId)?.name}).`);
  VF.persist(); VF.renderRoute();
  VF.showToast(`Đã lưu bảng điểm: ${changed} học sinh được cập nhật.`);
});

VF.on('open-student', (el) => {
  const s = VF.userById(el.dataset.student);
  const subs = VF.db.submissions.filter((x) => x.studentId === s.id).map((x) => ({ x, a: VF.assignById(x.assignmentId) })).filter((r) => r.a);
  const avg = VF.studentAvg(s.id);
  VF.openDrawer(s.name, `
    <div style="display:flex;gap:13px;align-items:center">${VF.avatar(s)}<div><strong>${VF.esc(s.name)}</strong><br><span class="form-note">${VF.esc(s.email)} · Lớp ${VF.esc(VF.classById(s.classId)?.name || '?')}</span></div></div>
    <div class="grid grid-2" style="gap:10px">
      ${VF.stat('Điểm TB', avg == null ? '—' : avg.toFixed(1), 'bài đã chấm', 'var(--accent-deep)', 'var(--accent-soft)')}
      ${VF.stat('Đã nộp', subs.length, `${subs.filter((r) => r.x.status === 'graded').length} đã chấm`, 'var(--blue)', 'var(--blue-soft)')}
    </div>
    <h3 style="margin:4px 0 0">Chi tiết điểm</h3>
    ${subs.length ? subs.map(({ x, a }) => `<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed var(--line);padding:8px 0"><span style="font-size:13.5px">${VF.esc(a.title)}</span>${VF.scorePill(x.score)}</div>`).join('') : '<p class="form-note">Học sinh chưa nộp bài nào.</p>'}`);
});