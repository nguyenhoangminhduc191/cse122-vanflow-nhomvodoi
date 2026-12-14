'use strict';

/* VănFlow — lớp dữ liệu: seed, lưu trữ, adapter JSON Server / localStorage */
const VF = window.VF = {};

VF.DB_KEY = 'vanflow-db-v3';
VF.SESSION_KEY = 'vanflow-session-v3';
VF.DAY = 864e5;
VF.API_URL = 'http://localhost:3000';

VF.TYPE_LABEL = { viet: 'Bài viết', dany: 'Dàn ý', quiz: 'Trắc nghiệm' };
VF.TYPE_ICON = { viet: '✍️', dany: '🗂️', quiz: '✅' };
VF.ROLE_LABEL = { student: 'Học sinh', teacher: 'Giáo viên', admin: 'Quản trị viên' };
VF.AV_COLORS = ['#0F766E', '#2563EB', '#B45309', '#7C3AED', '#BE123C', '#15803D', '#0E7490', '#9333EA'];
VF.WORK_COLORS = [
  'linear-gradient(135deg,#0F766E,#115E59)',
  'linear-gradient(135deg,#2563EB,#1E40AF)',
  'linear-gradient(135deg,#B45309,#92400E)',
  'linear-gradient(135deg,#7C3AED,#5B21B6)',
  'linear-gradient(135deg,#BE123C,#881337)',
  'linear-gradient(135deg,#15803D,#14532D)',
  'linear-gradient(135deg,#0E7490,#164E63)',
  'linear-gradient(135deg,#9333EA,#6B21A8)',
  'linear-gradient(135deg,#DC2626,#991B1B)',
  'linear-gradient(135deg,#059669,#065F46)',
  'linear-gradient(135deg,#D97706,#92400E)',
  'linear-gradient(135deg,#4F46E5,#3730A3)'
];

VF.seed = function () {
  const now = Date.now();
  const iso = (d) => new Date(now + d * VF.DAY).toISOString();
  const prefs = () => ({ theme: 'light', font: 100, motion: true, notifyGrade: true, notifyAssign: true });
  return {
    settings: {
      siteName: 'VănFlow',
      heroTitle: 'Học Văn theo cách của bạn',
      tagline: 'Đọc hiểu tác phẩm, lập dàn ý, viết bài và luyện tập trên một nền tảng đơn giản, trực quan.',
      announcement: 'Tuần 12: nộp bài phân tích Chí Phèo trước hạn 48 giờ tới. Xem mục Bài tập để biết chi tiết.',
      announcementOn: true,
      accent: '#0F766E',
      showWorks: true,
      allowRegister: true,
      dataSource: 'auto'
    },
    classes: [
      { id: 'c1', name: '10A1', teacherId: 't1' },
      { id: 'c2', name: '10A2', teacherId: 't2' },
      { id: 'c3', name: '11A3', teacherId: 't1' }
    ],
    users: [
      { id: 't1', role: 'teacher', name: 'Nguyễn Thị Lan', email: 'co.lan@vanflow.local', password: 'demo123', status: 'active', prefs: prefs() },
      { id: 't2', role: 'teacher', name: 'Trần Văn Hùng', email: 'thay.hung@vanflow.local', password: 'demo123', status: 'active', prefs: prefs() },
      { id: 'a1', role: 'admin', name: 'Đỗ Quản Trị', email: 'admin@vanflow.local', password: 'demo123', status: 'active', prefs: prefs() },
      { id: 's1', role: 'student', name: 'Lê Minh Anh', email: 'minhanh@vanflow.local', password: 'demo123', status: 'active', classId: 'c1', prefs: prefs() },
      { id: 's2', role: 'student', name: 'Phạm Quốc Bảo', email: 'quocbao@vanflow.local', password: 'demo123', status: 'active', classId: 'c1', prefs: prefs() },
      { id: 's3', role: 'student', name: 'Trần Thu Hà', email: 'thuha@vanflow.local', password: 'demo123', status: 'active', classId: 'c1', prefs: prefs() },
      { id: 's4', role: 'student', name: 'Ngô Đức Huy', email: 'duchuy@vanflow.local', password: 'demo123', status: 'active', classId: 'c1', prefs: prefs() },
      { id: 's5', role: 'student', name: 'Vũ Ngọc Mai', email: 'ngocmai@vanflow.local', password: 'demo123', status: 'active', classId: 'c2', prefs: prefs() },
      { id: 's6', role: 'student', name: 'Đặng Văn Nam', email: 'vannam@vanflow.local', password: 'demo123', status: 'active', classId: 'c2', prefs: prefs() },
      { id: 's7', role: 'student', name: 'Bùi Khánh Linh', email: 'khanhlinh@vanflow.local', password: 'demo123', status: 'active', classId: 'c3', prefs: prefs() },
      { id: 's8', role: 'student', name: 'Đỗ Hoàng Yến', email: 'hoangyen@vanflow.local', password: 'demo123', status: 'active', classId: 'c3', prefs: prefs() }
    ],
    works: [
      {
        id: 'w1', title: 'Chí Phèo', author: 'Nam Cao', genre: 'Truyện', year: 1941, color: VF.WORK_COLORS[0],
        desc: 'Bi kịch bị cự tuyệt quyền làm người của người nông dân trước Cách mạng, qua hình tượng Chí Phèo và tiếng kêu cuối cùng.',
        excerpt: 'Hắn vừa đi vừa chửi. Bao giờ cũng thế, cứ rượu xong là hắn chửi. Bắt đầu hắn chửi trời. Có hề gì? Trời nào của riêng ai? Rồi hắn chửi đời. Việc gì đến hắn? Hắn chửi cả làng Vũ Đại. Ai cũng mặc kệ. Hắn chửi đứa nào sinh ra hắn để rồi hắn phải chửi nhau với đời. Rồi hắn chửi ngay đứa chết cha nào đẻ ra hắn để hắn phải chửi nhau với cả loài người. Không ai đáp lại. Chắc hắn cũng biết thế, nên hắn mới chửi to hơn.',
        characters: [
          { id: 'k1', name: 'Chí Phèo', role: 'Nhân vật chính', desc: 'Người nông dân hiền lành bị nhà tù thực dân tha hóa thành con quỷ dữ của làng Vũ Đại; khao khát được làm người lương thiện.' },
          { id: 'k2', name: 'Thị Nở', role: 'Nhân vật phụ', desc: 'Người đàn bà nghèo, xấu xí nhưng giàu tình thương; bát cháo hành của thị đánh thức phần người trong Chí.' },
          { id: 'k3', name: 'Bá Kiến', role: 'Phản diện', desc: 'Cường hào xảo quyệt, đẩy Chí vào tù rồi lợi dụng hắn như một tay đâm thuê chém mướn.' }
        ],
        events: [
          { id: 'e1', title: 'Tiếng chửi mở đầu', when: 'Đầu truyện', desc: 'Chí say rượu chửi trời, chửi đời, chửi làng — tiếng kêu của một con người đòi được thừa nhận.' },
          { id: 'e2', title: 'Gặp Thị Nở và bát cháo hành', when: 'Giữa truyện', desc: 'Tình thương mộc mạc khiến Chí tỉnh rượu, nhớ về ước mơ làm người lương thiện.' },
          { id: 'e3', title: 'Bị cự tuyệt và cái chết', when: 'Cuối truyện', desc: 'Bà cô Thị Nở ngăn cửa; Chí giết Bá Kiến rồi tự kết liễu, khép lại bi kịch bằng câu hỏi day dứt.' }
        ]
      },
      {
        id: 'w2', title: 'Vợ nhặt', author: 'Kim Lân', genre: 'Truyện', year: 1962, color: VF.WORK_COLORS[1],
        desc: 'Tình người và khát vọng sống giữa nạn đói 1945, qua câu chuyện Tràng "nhặt" được vợ.',
        excerpt: 'Tràng đưa tay lên đầu, gãi gãi. Hắn vẫn chưa hết ngạc nhiên. Chỉ mấy câu hát bông đùa và bốn bát bánh đúc, người đàn bà xa lạ đã theo hắn về làm vợ. Giữa lúc người chết đói như ngả rạ, một mái nhà tranh lại nhen lên niềm tin vào ngày mai. Bà cụ Tứ nhìn dâu, mừng lòng mà tủi phận: biết rằng chúng nó có nuôi nổi nhau qua được cơn đói khát này không?',
        characters: [
          { id: 'k4', name: 'Tràng', role: 'Nhân vật chính', desc: 'Người nông dân nghèo, thô kệch nhưng hiền hậu; "nhặt" vợ giữa nạn đói bằng sự cưu mang chân thành.' },
          { id: 'k5', name: 'Bà cụ Tứ', role: 'Nhân vật phụ', desc: 'Người mẹ nghèo khổ, lo lắng rồi chấp nhận nàng dâu, gieo vào các con niềm tin về tương lai.' },
          { id: 'k6', name: 'Người vợ nhặt', role: 'Nhân vật phụ', desc: 'Người đàn bà đói khát, không tên tuổi; theo Tràng vì miếng ăn rồi đổi thay thành người vợ đảm đang.' }
        ],
        events: [
          { id: 'e4', title: 'Bốn bát bánh đúc', when: 'Đầu truyện', desc: 'Câu hò bông đùa đổi lấy một người vợ — bi hài giữa nạn đói.' },
          { id: 'e5', title: 'Bữa cơm ngày đói', when: 'Giữa truyện', desc: 'Niêu cháo loãng và nồi chè khoán: bữa ăn của tình người và niềm tin.' },
          { id: 'e6', title: 'Hình ảnh lá cờ đỏ', when: 'Cuối truyện', desc: 'Tràng nghĩ đến đoàn người đi phá kho thóc và lá cờ Việt Minh — hướng thoát cho tương lai.' }
        ]
      },
      {
        id: 'w3', title: 'Lão Hạc', author: 'Nam Cao', genre: 'Truyện', year: 1943, color: VF.WORK_COLORS[2],
        desc: 'Số phận lão nông nghèo, tình thương con chó Vàng và lòng tự trọng đến đau đớn.',
        excerpt: 'Lão Hạc khóc hu hu. Lão vừa khóc vừa cười, bảo cậu Vàng ơi, ông cho mày đi là để mày được sống. Lão gửi ông giáo mảnh vườn và ba mươi đồng bạc, dặn khi nào thằng con trai về thì trao lại. Rồi lão xin Binh Tư một ít bả chó. Cái chết của lão dữ dội và đau đớn, như một cách giữ trọn lòng tự trọng của người cha không muốn tiêu vào vốn của con.',
        characters: [
          { id: 'k7', name: 'Lão Hạc', role: 'Nhân vật chính', desc: 'Lão nông nghèo, cô độc, thương con và thương con chó Vàng; chọn cái chết để giữ lòng tự trọng.' },
          { id: 'k8', name: 'Ông giáo', role: 'Người kể chuyện', desc: 'Người trí thức nghèo chứng kiến và suy ngẫm về nỗi khổ cùng nhân cách của lão Hạc.' },
          { id: 'k9', name: 'Cậu Vàng', role: 'Con chó', desc: 'Kỷ vật của người con trai; là chỗ dựa tinh thần cuối cùng của lão Hạc.' }
        ],
        events: [
          { id: 'e7', title: 'Quyết định bán cậu Vàng', when: 'Giữa truyện', desc: 'Lão dứt ruột bán con chó để dành tiền cho con — nước mắt của người cha nghèo.' },
          { id: 'e8', title: 'Gửi vườn và tiền cho ông giáo', when: 'Sau đó', desc: 'Lão gửi lại mảnh vườn và ba mươi đồng bạc, nhờ ông giáo giữ hộ cho con trai.' },
          { id: 'e9', title: 'Cái chết bằng bả chó', when: 'Cuối truyện', desc: 'Lão tự kết liễu bằng cách đau đớn nhất, khiến cả làng bàng hoàng và kính trọng.' }
        ]
      },
      {
        id: 'w4', title: 'Viếng lăng Bác', author: 'Viễn Phương', genre: 'Thơ', year: 1976, color: VF.WORK_COLORS[3],
        desc: 'Lòng thành kính và niềm xúc động của nhà thơ cùng nhân dân khi vào lăng viếng Bác.',
        excerpt: 'Con ở miền Nam ra thăm lăng Bác\nĐã thấy trong sương hàng tre bát ngát\nÔi! Hàng tre xanh xanh Việt Nam\nBão táp mưa sa đứng thẳng hàng.\n\nNgày ngày mặt trời đi qua trên lăng\nThấy một mặt trời trong lăng rất đỏ\nNgày ngày dòng người đi trong thương nhớ\nKết tràng hoa dâng bảy mươi chín mùa xuân...',
        characters: [
          { id: 'k10', name: 'Nhân vật trữ tình "con"', role: 'Chủ thể trữ tình', desc: 'Người con miền Nam ra viếng Bác, mang lòng thành kính và nỗi thương nhớ của cả dân tộc.' },
          { id: 'k11', name: 'Bác Hồ', role: 'Đối tượng trữ tình', desc: 'Hình ảnh "mặt trời trong lăng", kết tinh của niềm tin và lòng biết ơn.' }
        ],
        events: [
          { id: 'e10', title: 'Hàng tre trước lăng', when: 'Khổ 1', desc: 'Ẩn dụ hàng tre Việt Nam kiên cường, mở đầu cảm xúc thành kính.' },
          { id: 'e11', title: 'Mặt trời trong lăng', when: 'Khổ 2', desc: 'Hai hình ảnh mặt trời sóng đôi: thiên nhiên và lãnh tụ.' },
          { id: 'e12', title: 'Muốn làm con chim, đóa hoa, hàng tre', when: 'Khổ cuối', desc: 'Ước nguyện hòa mình vào lăng Bác, điệp khúc "muốn làm" dâng cao cảm xúc.' }
        ]
      },
      {
        id: 'w5', title: 'Tắt đèn', author: 'Ngô Tất Tố', genre: 'Tiểu thuyết', year: 1937, color: VF.WORK_COLORS[4],
        desc: 'Cuộc đấu tranh của người nông dân trước sưu thuế hà khắc, qua hình tượng chị Dậu.',
        excerpt: 'Chị Dậu run rẩy: "Thầy em ơi! Thầy em có dậy không?". Chị không dám gọi to hơn nữa. Tiếng thầy Dậu ở trong nhà vẳng ra: "Mời u vào ăn khoai". Chị Dậu bước vào, vẻ mặt rầu rầu: "Thầy nó ạ, con cả nó đã chết rồi!". Thầy Dậu ngẩn người ra. Chị Dậu òa khóc.',
        characters: [
          { id: 'k12', name: 'Chị Dậu', role: 'Nhân vật chính', desc: 'Người phụ nữ đảm đang, giàu tình thương, dám vùng lên chống lại cai lệ.' },
          { id: 'k13', name: 'Anh Dậu', role: 'Nhân vật phụ', desc: 'Người chồng ốm yếu, bị bắt vì thiếu sưu, đại diện cho nỗi bất lực của nông dân.' },
          { id: 'k14', name: 'Cai lệ', role: 'Phản diện', desc: 'Kẻ tay sai tàn bạo, đại diện cho cường quyền áp bức.' }
        ],
        events: [
          { id: 'e13', title: 'Cai lệ đến bắt người', when: 'Đầu truyện', desc: 'Cai lệ và người nhà lý trưởng xông vào bắt anh Dậu vì thiếu sưu.' },
          { id: 'e14', title: 'Chị Dậu vùng lên', when: 'Cao trào', desc: 'Chị Dậu túm cổ cai lệ, đẩy ngã hắn — sự phản kháng của người bị áp bức.' },
          { id: 'e15', title: 'Bán con và chó', when: 'Giữa truyện', desc: 'Chị Dậu phải bán con và con chó để lo tiền sưu cho chồng.' }
        ]
      },
      {
        id: 'w6', title: 'Làng', author: 'Kim Lân', genre: 'Truyện ngắn', year: 1948, color: VF.WORK_COLORS[5],
        desc: 'Tình yêu làng quê và lòng trung thành với kháng chiến qua nhân vật ông Hai.',
        excerpt: 'Ông Hai nằm vật ra giường, không ngủ được. Ông trằn trọc nghĩ ngợi. Làng ông bị Việt gian theo Tây. Ông xấu hổ, đau đớn. Ông muốn về làng, nhưng về làng tức là bỏ kháng chiến. Ông Hai quyết tâm: "Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù!"',
        characters: [
          { id: 'k15', name: 'Ông Hai', role: 'Nhân vật chính', desc: 'Người nông dân yêu làng, tự hào về Chợ Dầu, đau đớn khi nghe tin làng theo giặc.' },
          { id: 'k16', name: 'Bà Hai', role: 'Nhân vật phụ', desc: 'Vợ ông Hai, chia sẻ nỗi lo lắng và niềm vui với chồng.' },
          { id: 'k17', name: 'Thằng cu Húc', role: 'Nhân vật phụ', desc: 'Con trai ông Hai, ngây thơ hỏi "Cha ơi, làng ta là làng nào?"' }
        ],
        events: [
          { id: 'e16', title: 'Ông Hai khoe làng', when: 'Đầu truyện', desc: 'Ông Hai tự hào kể về làng Chợ Dầu, khoe cái sinh phần của tổng đốc.' },
          { id: 'e17', title: 'Tin làng theo Tây', when: 'Cao trào', desc: 'Ông Hai nghe tin làng mình theo giặc, xấu hổ không dám ra đường.' },
          { id: 'e18', title: 'Tin cải chính', when: 'Cuối truyện', desc: 'Ông Hai vui sướng khi biết làng mình vẫn trung thành với kháng chiến.' }
        ]
      },
      {
        id: 'w7', title: 'Chữ người tử tù', author: 'Nguyễn Tuân', genre: 'Truyện ngắn', year: 1938, color: VF.WORK_COLORS[6],
        desc: 'Vẻ đẹp của tài hoa và khí phách, cuộc gặp gỡ giữa Huấn Cao và viên quản ngục.',
        excerpt: 'Đêm hôm ấy, lúc trại giam tỉnh Sơn chỉ còn vẳng tiếng mõ trên vọng canh, một cảnh tượng xưa nay chưa từng có đã bày ra trong một buồng tối chật hẹp, ẩm ướt, tường đầy mạng nhện, tổ rệp, đất bừa bãi phân chuột, phân gián. Trong một không khí khói tỏa như đám cháy nhà, ánh sáng đỏ rực của một bó đuốc tẩm dầu rọi lên ba cái đầu người đang chăm chú nhìn trên tấm lụa bạch còn nguyên vẹn lần hồ.',
        characters: [
          { id: 'k18', name: 'Huấn Cao', role: 'Nhân vật chính', desc: 'Người tử tù tài hoa, khí phách, viết chữ đẹp, không khuất phục trước cường quyền.' },
          { id: 'k19', name: 'Viên quản ngục', role: 'Nhân vật phụ', desc: 'Người coi ngục yêu cái đẹp, kính trọng Huấn Cao, dám xin chữ.' },
          { id: 'k20', name: 'Thơ lại', role: 'Nhân vật phụ', desc: 'Người giúp việc cho quản ngục, đồng cảm với tấm lòng biệt nhỡn liên tài.' }
        ],
        events: [
          { id: 'e19', title: 'Huấn Cao vào ngục', when: 'Đầu truyện', desc: 'Huấn Cao bị giải đến nhà lao, viên quản ngục biệt đãi.' },
          { id: 'e20', title: 'Quản ngục xin chữ', when: 'Giữa truyện', desc: 'Viên quản ngục nhờ thơ lại chuyển lời xin Huấn Cao viết chữ.' },
          { id: 'e21', title: 'Cảnh cho chữ', when: 'Cuối truyện', desc: 'Huấn Cao viết chữ trong nhà lao tối tăm — "một cảnh tượng xưa nay chưa từng có".' }
        ]
      },
      {
        id: 'w8', title: 'Tây Tiến', author: 'Quang Dũng', genre: 'Thơ', year: 1948, color: VF.WORK_COLORS[7],
        desc: 'Hình tượng người lính Tây Tiến hào hoa, bi tráng trên nền thiên nhiên Tây Bắc hùng vĩ.',
        excerpt: 'Sông Mã xa rồi Tây Tiến ơi!\nNhớ về rừng núi nhớ chơi vơi.\nSài Khao sương lấp đoàn quân mỏi\nMường Lát hoa về trong đêm hơi.\n\nNgười đi Châu Mộc chiều sương ấy\nCó thấy hồn lau nẻo bến bờ\nCó nhớ dáng người trên độc mộc\nTrôi dòng nước lũ hoa đong đưa...',
        characters: [
          { id: 'k21', name: 'Người lính Tây Tiến', role: 'Chủ thể trữ tình', desc: 'Những chàng trai Hà thành hào hoa, gian khổ mà vẫn lạc quan, "không mọc tóc", "quân xanh màu lá".' },
          { id: 'k22', name: 'Thiên nhiên Tây Bắc', role: 'Nền cảnh', desc: 'Sài Khao, Mường Lát, Mường Hịch, Mai Châu — hùng vĩ và dữ dội.' }
        ],
        events: [
          { id: 'e22', title: 'Đoàn quân Tây Tiến', when: 'Khổ 1', desc: 'Hành quân qua những vùng rừng núi hiểm trở, gian khổ.' },
          { id: 'e23', title: 'Đêm liên hoan và chiều sương Châu Mộc', when: 'Khổ 2', desc: 'Cảnh đẹp thơ mộng và tình quân dân thắm thiết.' },
          { id: 'e24', title: 'Chân dung người lính', when: 'Khổ 3', desc: '"Mắt trừng gửi mộng qua biên giới" — bi tráng mà hào hùng.' },
          { id: 'e25', title: 'Lời thề gắn bó', when: 'Khổ cuối', desc: 'Tâm hồn mãi gắn với Tây Tiến, "Hồn về Sầm Nứa chẳng về xuôi".' }
        ]
      },
      {
        id: 'w9', title: 'Sóng', author: 'Xuân Quỳnh', genre: 'Thơ', year: 1967, color: VF.WORK_COLORS[0],
        desc: 'Tình yêu phụ nữ vừa dịu dàng vừa mãnh liệt, qua hình tượng sóng.',
        excerpt: 'Dữ dội và dịu êm\nỒn ào và lặng lẽ\nSông không hiểu nổi mình\nSóng tìm ra tận bể.\n\nÔi con sóng ngày xưa\nVà ngày sau vẫn thế\nNỗi khát vọng tình yêu\nBồi hồi trong ngực trẻ...',
        characters: [
          { id: 'k23', name: 'Em', role: 'Chủ thể trữ tình', desc: 'Người phụ nữ đang yêu, khao khát tình yêu chân thành, vĩnh cửu.' },
          { id: 'k24', name: 'Sóng', role: 'Hình tượng trung tâm', desc: 'Ẩn dụ cho tình yêu: dữ dội và dịu êm, nhớ bờ, hướng về đại dương.' }
        ],
        events: [
          { id: 'e26', title: 'Sóng và em', when: 'Khổ đầu', desc: 'Sóng đối lập, em cũng vậy — khát vọng tình yêu.' },
          { id: 'e27', title: 'Nhớ bờ', when: 'Khổ giữa', desc: 'Sóng nhớ bờ — em nhớ anh; nỗi nhớ vượt qua không gian, thời gian.' },
          { id: 'e28', title: 'Hướng về đại dương', when: 'Khổ cuối', desc: 'Khát vọng tình yêu vĩnh cửu, "Làm sao được tan ra / Thành trăm con sóng nhỏ".' }
        ]
      },
      {
        id: 'w10', title: 'Chiếc thuyền ngoài xa', author: 'Nguyễn Minh Châu', genre: 'Truyện ngắn', year: 1987, color: VF.WORK_COLORS[1],
        desc: 'Nghịch lý giữa vẻ đẹp nghệ thuật và hiện thực cuộc sống, qua câu chuyện về người đàn bà hàng chài.',
        excerpt: 'Mấy hôm sau, tôi lại ra bãi biển. Tôi nhìn thấy người đàn bà và lão đàn ông lần nữa. Lão đánh vợ bằng chiếc thắt lưng, người đàn bà chịu đòn không hề kêu một tiếng. Phùng cay đắng nhận ra: đằng sau vẻ đẹp của chiếc thuyền ngoài xa là một hiện thực trần trụi, đau đớn.',
        characters: [
          { id: 'k25', name: 'Phùng', role: 'Nhân vật chính', desc: 'Nhiếp ảnh gia nhận ra nghệ thuật không thể tách rời hiện thực.' },
          { id: 'k26', name: 'Người đàn bà hàng chài', role: 'Nhân vật trung tâm', desc: 'Người mẹ nghèo khổ, chịu đòn chồng nhưng không bỏ con, hiểu nỗi khổ của chồng.' },
          { id: 'k27', name: 'Lão đàn ông', role: 'Nhân vật phụ', desc: 'Người chồng thô bạo, đánh vợ vì đói nghèo và bế tắc.' },
          { id: 'k28', name: 'Đẩu', role: 'Nhân vật phụ', desc: 'Chánh án huyện, muốn giúp người đàn bà nhưng chưa hiểu hết nỗi lòng bà.' }
        ],
        events: [
          { id: 'e29', title: 'Chiếc thuyền trong sương sớm', when: 'Đầu truyện', desc: 'Phùng chụp được bức ảnh đẹp tuyệt vời.' },
          { id: 'e30', title: 'Cảnh đánh vợ', when: 'Cao trào', desc: 'Phùng chứng kiến cảnh bạo lực — vỡ mộng nghệ thuật thuần túy.' },
          { id: 'e31', title: 'Câu chuyện ở tòa án', when: 'Cuối truyện', desc: 'Người đàn bà kể lý do không bỏ chồng — cái nhìn sâu sắc về cuộc sống.' }
        ]
      },
      {
        id: 'w11', title: 'Hai đứa trẻ', author: 'Thạch Lam', genre: 'Truyện ngắn', year: 1938, color: VF.WORK_COLORS[2],
        desc: 'Tâm trạng chờ đợi chuyến tàu đêm của hai chị em Liên và An, bức tranh phố huyện nghèo.',
        excerpt: 'Hai chị em Liên ngồi bên chõng hàng, ngóng trông đoàn tàu đêm. Tàu đến rồi đi, mang theo ánh sáng và tiếng động, để lại phố huyện chìm trong đêm tối. Liên mơ tưởng về Hà Nội xa xăm, Hà Nội sáng rực vui vẻ và huyên náo.',
        characters: [
          { id: 'k29', name: 'Liên', role: 'Nhân vật chính', desc: 'Cô bé nhạy cảm, mơ mộng, khao khát ánh sáng từ Hà Nội.' },
          { id: 'k30', name: 'An', role: 'Nhân vật phụ', desc: 'Em trai Liên, ngây thơ, buồn ngủ nhưng vẫn cố chờ tàu.' },
          { id: 'k31', name: 'Mẹ Liên', role: 'Nhân vật phụ', desc: 'Người mẹ tần tảo bán hàng ở phố huyện nghèo.' }
        ],
        events: [
          { id: 'e32', title: 'Phố huyện lúc chiều tà', when: 'Đầu truyện', desc: 'Bức tranh phố huyện buồn, những kiếp người nhỏ bé.' },
          { id: 'e33', title: 'Đêm khuya chờ tàu', when: 'Cao trào', desc: 'Hai chị em thức chờ đoàn tàu từ Hà Nội đi qua.' },
          { id: 'e34', title: 'Tàu đến và đi', when: 'Cuối truyện', desc: 'Ánh sáng vụt tắt, phố huyện trở lại tối tăm — giấc mơ tan vỡ.' }
        ]
      },
      {
        id: 'w12', title: 'Đất Nước', author: 'Nguyễn Khoa Điềm', genre: 'Thơ', year: 1974, color: VF.WORK_COLORS[3],
        desc: 'Đất Nước trong cái nhìn mới mẻ, gần gũi: Đất Nước của nhân dân, của những điều bình dị.',
        excerpt: 'Khi ta lớn lên Đất Nước đã có rồi\nĐất Nước có trong những cái "ngày xửa ngày xưa..." mẹ thường hay kể.\n\nĐất Nước bắt đầu với miếng trầu bây giờ bà ăn\nĐất Nước lớn lên khi dân mình biết trồng tre mà đánh giặc\nTóc mẹ thì bới sau đầu\nCha mẹ thương nhau bằng gừng cay muối mặn...',
        characters: [
          { id: 'k32', name: 'Đất Nước', role: 'Đối tượng trữ tình', desc: 'Hình tượng Đất Nước gần gũi, bình dị, gắn với đời sống nhân dân.' },
          { id: 'k33', name: 'Nhân dân', role: 'Chủ thể sáng tạo', desc: 'Nhân dân làm nên Đất Nước, là chủ thể của lịch sử.' }
        ],
        events: [
          { id: 'e35', title: 'Đất Nước trong cổ tích', when: 'Phần đầu', desc: 'Đất Nước gắn với "ngày xửa ngày xưa", với miếng trầu, với tre đánh giặc.' },
          { id: 'e36', title: 'Đất Nước trong đời thường', when: 'Phần đầu', desc: '"Tóc mẹ bới sau đầu", "cha mẹ thương nhau bằng gừng cay muối mặn".' },
          { id: 'e37', title: 'Đất Nước của nhân dân', when: 'Phần sau', desc: '"Đất Nước này là Đất Nước của nhân dân" — tư tưởng cốt lõi.' }
        ]
      }
    ],
    assignments: [
      { id: 'a0', title: 'Kiểm tra 15 phút: Thơ hiện đại', workId: 'w4', type: 'quiz', classId: 'c1', dueAt: iso(-6), description: 'Bài trắc nghiệm nhanh về tác giả, tác phẩm thơ hiện đại.', createdBy: 't1', createdAt: iso(-7), questions: [
        { q: 'Tác giả của truyện ngắn "Chí Phèo" là ai?', options: ['Kim Lân', 'Nam Cao', 'Ngô Tất Tố'], right: 1 },
        { q: 'Lão Hạc đã gửi tiền và vườn cho ai trông nom hộ?', options: ['Binh Tư', 'Lý trưởng', 'Ông giáo'], right: 2 },
        { q: 'Bài thơ "Viếng lăng Bác" do ai sáng tác?', options: ['Viễn Phương', 'Huy Cận', 'Tố Hữu'], right: 0 }
      ] },
      { id: 'a1', title: 'Phân tích nhân vật Chí Phèo', workId: 'w1', type: 'viet', classId: 'c1', dueAt: iso(2), description: 'Viết bài văn phân tích quá trình tha hóa và thức tỉnh của Chí Phèo. Độ dài 600–800 từ.', createdBy: 't1', createdAt: iso(-2), questions: [] },
      { id: 'a2', title: 'Dàn ý: Tình người trong Vợ nhặt', workId: 'w2', type: 'dany', classId: 'c1', dueAt: iso(5), description: 'Lập dàn ý chi tiết làm nổi bật tình người giữa nạn đói.', createdBy: 't1', createdAt: iso(-1), questions: [] },
      { id: 'a3', title: 'Trắc nghiệm: Lão Hạc', workId: 'w3', type: 'quiz', classId: 'c1', dueAt: iso(1), description: 'Ba câu hỏi về nhân vật và chi tiết trong truyện.', createdBy: 't1', createdAt: iso(-1), questions: [
        { q: 'Con chó của lão Hạc tên là gì?', options: ['Cậu Vàng', 'Mực', 'Lu'], right: 0 },
        { q: 'Lão Hạc xin ai bả chó?', options: ['Ông giáo', 'Binh Tư', 'Lý trưởng'], right: 1 },
        { q: 'Lão Hạc gửi ông giáo giữ hộ thứ gì?', options: ['Mảnh vườn và tiền', 'Con chó Vàng', 'Nhà cửa'], right: 0 }
      ] },
      { id: 'a4', title: 'Cảm nhận khổ cuối Viếng lăng Bác', workId: 'w4', type: 'viet', classId: 'c1', dueAt: iso(-1), description: 'Đoạn văn 200 từ cảm nhận khổ thơ cuối.', createdBy: 't1', createdAt: iso(-4), questions: [] },
      { id: 'a5', title: 'Phân tích nhân vật Lão Hạc', workId: 'w3', type: 'viet', classId: 'c2', dueAt: iso(3), description: 'Bài văn phân tích vẻ đẹp tâm hồn của lão Hạc.', createdBy: 't2', createdAt: iso(-2), questions: [] },
      { id: 'a6', title: 'Dàn ý nghị luận xã hội', workId: 'w2', type: 'dany', classId: 'c3', dueAt: iso(4), description: 'Dàn ý nghị luận về lòng tự trọng, liên hệ tác phẩm.', createdBy: 't1', createdAt: iso(-1), questions: [] },
      { id: 'a7', title: 'Phân tích nhân vật chị Dậu', workId: 'w5', type: 'viet', classId: 'c1', dueAt: iso(3), description: 'Viết bài phân tích nhân vật chị Dậu trong đoạn trích Tức nước vỡ bờ.', createdBy: 't1', createdAt: iso(-2), questions: [] },
      { id: 'a8', title: 'Trắc nghiệm: Chữ người tử tù', workId: 'w7', type: 'quiz', classId: 'c2', dueAt: iso(2), description: 'Kiểm tra kiến thức về tác phẩm Chữ người tử tù.', createdBy: 't2', createdAt: iso(-1), questions: [
        { q: 'Huấn Cao viết chữ trong hoàn cảnh nào?', options: ['Trong thư viện', 'Trong nhà lao tối tăm', 'Trên chiếc thuyền'], right: 1 },
        { q: 'Ai xin chữ Huấn Cao?', options: ['Thơ lại', 'Viên quản ngục', 'Phùng'], right: 1 },
        { q: 'Tác phẩm Chữ người tử tù của ai?', options: ['Nguyễn Tuân', 'Nam Cao', 'Thạch Lam'], right: 0 }
      ] },
      { id: 'a9', title: 'Dàn ý phân tích Tây Tiến', workId: 'w8', type: 'dany', classId: 'c2', dueAt: iso(4), description: 'Lập dàn ý phân tích khổ thơ đầu bài Tây Tiến.', createdBy: 't2', createdAt: iso(-1), questions: [] },
      { id: 'a10', title: 'Cảm nhận bài thơ Sóng', workId: 'w9', type: 'viet', classId: 'c3', dueAt: iso(5), description: 'Cảm nhận về hình tượng sóng trong bài thơ của Xuân Quỳnh.', createdBy: 't1', createdAt: iso(-2), questions: [] },
      { id: 'a11', title: 'Phân tích Chiếc thuyền ngoài xa', workId: 'w10', type: 'viet', classId: 'c1', dueAt: iso(6), description: 'Phân tích nghịch lý giữa nghệ thuật và hiện thực trong truyện ngắn.', createdBy: 't1', createdAt: iso(-1), questions: [] },
      { id: 'a12', title: 'Trắc nghiệm: Làng', workId: 'w6', type: 'quiz', classId: 'c3', dueAt: iso(3), description: 'Kiểm tra kiến thức về truyện ngắn Làng.', createdBy: 't1', createdAt: iso(-1), questions: [
        { q: 'Ông Hai yêu làng nào?', options: ['Làng Chợ Dầu', 'Làng Đông Hồ', 'Làng Vũ Đại'], right: 0 },
        { q: 'Ông Hai đau đớn vì tin gì?', options: ['Làng bị đốt', 'Làng theo Việt gian', 'Con bị ốm'], right: 1 },
        { q: 'Tác giả truyện ngắn Làng là ai?', options: ['Nam Cao', 'Kim Lân', 'Ngô Tất Tố'], right: 1 }
      ] }
    ],
    submissions: [
      { id: 'b1', assignmentId: 'a0', studentId: 's1', content: 'Trả lời trắc nghiệm: 3/3 câu đúng.', submittedAt: iso(-6), score: 9, feedback: 'Nắm chắc tác giả, tác phẩm. Phát huy!', status: 'graded' },
      { id: 'b2', assignmentId: 'a0', studentId: 's2', content: 'Trả lời trắc nghiệm: 2/3 câu đúng.', submittedAt: iso(-6), score: 7.5, feedback: 'Cần xem lại phần thơ hiện đại.', status: 'graded' },
      { id: 'b3', assignmentId: 'a0', studentId: 's3', content: 'Trả lời trắc nghiệm: 2/3 câu đúng.', submittedAt: iso(-6), score: 8, feedback: 'Khá tốt.', status: 'graded' },
      { id: 'b4', assignmentId: 'a0', studentId: 's4', content: 'Trả lời trắc nghiệm: 2/3 câu đúng.', submittedAt: iso(-6), score: 6.5, feedback: 'Cố gắng hơn ở bài sau.', status: 'graded' },
      { id: 'b5', assignmentId: 'a3', studentId: 's1', content: 'Trả lời trắc nghiệm: 3/3 câu đúng.', submittedAt: iso(-0.4), score: 8.5, feedback: 'Làm tốt, cần chú ý chi tiết cuối truyện.', status: 'graded' },
      { id: 'b6', assignmentId: 'a3', studentId: 's2', content: 'Trả lời trắc nghiệm: 3/3 câu đúng.', submittedAt: iso(-0.3), score: 9.5, feedback: 'Xuất sắc!', status: 'graded' },
      { id: 'b7', assignmentId: 'a1', studentId: 's1', content: 'Mở bài: Chí Phèo là kiệt tác của Nam Cao về người nông dân bị tha hóa.\nThân bài: Từ anh canh điền hiền lành, nhà tù thực dân đã đẩy Chí vào con đường lưu manh. Tiếng chửi mở đầu là tiếng kêu của một con người đòi được làm người. Gặp Thị Nở, bát cháo hành đánh thức phần người trong Chí. Bị cự tuyệt, Chí giết Bá Kiến rồi tự kết liễu — bi kịch khép lại bằng câu hỏi day dứt.\nKết bài: Giá trị hiện thực và nhân đạo sâu sắc.', submittedAt: iso(-0.2), score: null, feedback: '', status: 'submitted' },
      { id: 'b8', assignmentId: 'a1', studentId: 's3', content: 'Bài phân tích Chí Phèo: tập trung vào diễn biến tâm lý sau khi gặp Thị Nở và ý nghĩa của chi tiết bát cháo hành.', submittedAt: iso(-0.5), score: null, feedback: '', status: 'submitted' },
      { id: 'b9', assignmentId: 'a5', studentId: 's5', content: 'Bài văn phân tích lão Hạc: lòng tự trọng và tình yêu thương con.', submittedAt: iso(-1), score: 8, feedback: 'Luận điểm rõ, cần thêm dẫn chứng.', status: 'graded' },
      { id: 'b10', assignmentId: 'a6', studentId: 's7', content: 'Dàn ý nghị luận về lòng tự trọng, liên hệ nhân vật lão Hạc và Chí Phèo.', submittedAt: iso(-0.1), score: null, feedback: '', status: 'submitted' }
    ],
    outlines: [
      { id: 'o1', ownerId: 't1', workId: 'w1', title: 'Dàn ý mẫu: Phân tích Chí Phèo', template: true, assignmentId: null, updatedAt: iso(-3), nodes: [
        { id: 'n1', text: 'Mở bài: giới thiệu Nam Cao và kiệt tác Chí Phèo', children: [
          { id: 'n2', text: 'Dẫn dắt: đề tài người nông dân trước Cách mạng', children: [] }
        ] },
        { id: 'n3', text: 'Thân bài', children: [
          { id: 'n4', text: 'Luận điểm 1: quá trình tha hóa — từ canh điền đến lưu manh', children: [
            { id: 'n5', text: 'Dẫn chứng: tiếng chửi mở đầu, bộ dạng say rượu', children: [] }
          ] },
          { id: 'n6', text: 'Luận điểm 2: thức tỉnh nhờ tình thương Thị Nở', children: [
            { id: 'n7', text: 'Dẫn chứng: bát cháo hành, ước mơ lương thiện', children: [] }
          ] },
          { id: 'n8', text: 'Luận điểm 3: bi kịch bị cự tuyệt và cái chết', children: [] }
        ] },
        { id: 'n9', text: 'Kết bài: giá trị hiện thực và nhân đạo', children: [] }
      ] },
      { id: 'o2', ownerId: 's1', workId: 'w2', title: 'Dàn ý: Tình người trong Vợ nhặt', template: false, assignmentId: 'a2', updatedAt: iso(-0.6), nodes: [
        { id: 'n10', text: 'Mở bài: nạn đói 1945 và tình người tỏa sáng', children: [] },
        { id: 'n11', text: 'Thân bài: Tràng cưu mang người vợ nhặt', children: [
          { id: 'n12', text: 'Bữa cơm ngày đói và niềm tin của bà cụ Tứ', children: [] }
        ] },
        { id: 'n13', text: 'Kết bài: khát vọng sống hướng về cách mạng', children: [] }
      ] }
    ],
    writings: [
      { id: 'wr1', ownerId: 's1', workId: 'w1', title: 'Nháp: Phân tích Chí Phèo', body: 'Nam Cao là cây bút hiện thực xuất sắc. Chí Phèo mở đầu bằng tiếng chửi — một tiếng chửi đòi quyền được làm người...', status: 'draft', assignmentId: null, updatedAt: iso(-0.8) }
    ],
    notifications: [
      { id: 'nt1', userId: 's1', type: 'grade', text: 'Cô Nguyễn Thị Lan đã chấm 8.5 điểm bài "Trắc nghiệm: Lão Hạc".', at: iso(-0.3), read: false, link: '#/grades' },
      { id: 'nt2', userId: 's1', type: 'assign', text: 'Bài tập mới: "Dàn ý: Tình người trong Vợ nhặt" — hạn 5 ngày tới.', at: iso(-1), read: false, link: '#/tasks' },
      { id: 'nt3', userId: 't1', type: 'system', text: 'Lê Minh Anh vừa nộp bài "Phân tích nhân vật Chí Phèo".', at: iso(-0.2), read: false, link: '#/review' },
      { id: 'nt4', userId: 'a1', type: 'system', text: 'Hệ thống khởi tạo dữ liệu mẫu VănFlow.', at: iso(-2), read: true, link: '#/admin' }
    ],
    activity: [
      { id: 'g1', at: iso(-0.1), text: 'Bùi Khánh Linh nộp "Dàn ý nghị luận xã hội" (11A3).' },
      { id: 'g2', at: iso(-0.2), text: 'Lê Minh Anh nộp "Phân tích nhân vật Chí Phèo" (10A1).' },
      { id: 'g3', at: iso(-0.3), text: 'Cô Nguyễn Thị Lan chấm điểm trắc nghiệm Lão Hạc cho 10A1.' },
      { id: 'g4', at: iso(-1), text: 'Cô Nguyễn Thị Lan giao bài "Dàn ý: Tình người trong Vợ nhặt" cho 10A1.' }
    ]
  };
};

/* ---------- helpers ---------- */
VF.$ = (sel) => document.querySelector(sel);
VF.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
VF.uid = () => 'x' + Math.random().toString(36).slice(2, 9);
VF.pad = (n) => String(n).padStart(2, '0');
VF.fmtDT = (iso) => { const d = new Date(iso); return `${VF.pad(d.getHours())}:${VF.pad(d.getMinutes())} ${VF.pad(d.getDate())}/${VF.pad(d.getMonth() + 1)}`; };
VF.timeAgo = (iso) => {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 36e5) return `${Math.max(1, Math.round(diff / 6e4))} phút trước`;
  if (diff < VF.DAY) return `${Math.round(diff / 36e5)} giờ trước`;
  return `${Math.round(diff / VF.DAY)} ngày trước`;
};
VF.dueInfo = (a) => {
  const diff = new Date(a.dueAt).getTime() - Date.now();
  if (diff < 0) return { label: `Quá hạn ${Math.max(1, Math.ceil(-diff / VF.DAY))} ngày`, cls: 'due-late', late: true };
  if (diff < VF.DAY) return { label: `Còn ${Math.max(1, Math.round(diff / 36e5))} giờ`, cls: 'due-soon', late: false };
  const days = Math.ceil(diff / VF.DAY);
  return { label: `Còn ${days} ngày`, cls: days <= 3 ? 'due-soon' : 'due-ok', late: false };
};
VF.userById = (id) => VF.db.users.find((u) => u.id === id);
VF.classById = (id) => VF.db.classes.find((c) => c.id === id);
VF.assignById = (id) => VF.db.assignments.find((a) => a.id === id);
VF.workById = (id) => VF.db.works.find((w) => w.id === id);
VF.workByTitle = (t) => VF.db.works.find((w) => w.title === t);
VF.subFor = (aid, sid) => VF.db.submissions.find((s) => s.assignmentId === aid && s.studentId === sid);
VF.studentsOf = (cid) => VF.db.users.filter((u) => u.role === 'student' && u.classId === cid);
VF.classesOf = (tid) => VF.db.classes.filter((c) => c.teacherId === tid);
VF.assignmentsOf = (cid) => VF.db.assignments.filter((a) => a.classId === cid);
VF.studentStatus = (a, sid) => {
  const sub = VF.subFor(a.id, sid);
  if (sub) return sub.status === 'graded' ? 'graded' : 'submitted';
  return VF.dueInfo(a).late ? 'late' : 'todo';
};
VF.STATUS_CHIP = {
  todo: '<span class="chip chip-amber">Chưa làm</span>',
  late: '<span class="chip chip-red">Quá hạn</span>',
  submitted: '<span class="chip chip-blue">Chờ chấm</span>',
  graded: '<span class="chip chip-green">Đã chấm</span>'
};
VF.studentAvg = (sid) => {
  const graded = VF.db.submissions.filter((s) => s.studentId === sid && s.status === 'graded');
  if (!graded.length) return null;
  return graded.reduce((t, s) => t + s.score, 0) / graded.length;
};
VF.scorePill = (score) => {
  if (score == null) return '<span class="score-pill score-none">Chưa chấm</span>';
  const cls = score >= 8 ? 'score-good' : score >= 6.5 ? 'score-mid' : 'score-low';
  return `<span class="score-pill ${cls}">${score.toFixed(1)}</span>`;
};
VF.avatarColor = (id) => {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return VF.AV_COLORS[h % VF.AV_COLORS.length];
};
VF.initials = (name) => {
  const parts = String(name || '?').trim().split(/\s+/);
  return ((parts[parts.length - 2]?.[0] || '') + (parts[parts.length - 1]?.[0] || '')).toUpperCase();
};
VF.avatar = (user, cls = 'qa-avatar') => `<span class="${cls}" style="background:${VF.avatarColor(user.id)}">${VF.esc(VF.initials(user.name))}</span>`;
VF.log = (text) => {
  VF.db.activity.unshift({ id: VF.uid(), at: new Date().toISOString(), text });
  VF.db.activity = VF.db.activity.slice(0, 80);
};
VF.notify = (userId, type, text, link) => {
  const u = VF.userById(userId);
  if (!u) return;
  if (type === 'grade' && u.prefs && u.prefs.notifyGrade === false) return;
  if (type === 'assign' && u.prefs && u.prefs.notifyAssign === false) return;
  VF.db.notifications.unshift({ id: VF.uid(), userId, type, text, at: new Date().toISOString(), read: false, link: link || '#/' });
  VF.db.notifications = VF.db.notifications.slice(0, 200);
};
VF.unread = (uid) => VF.db.notifications.filter((n) => n.userId === uid && !n.read).length;
VF.outlineText = (nodes, depth = 0) => nodes.map((n) => `${'  '.repeat(depth)}${depth ? '• ' : ''}${n.text}${n.children.length ? '\n' + VF.outlineText(n.children, depth + 1) : ''}`).join('\n');
VF.wordCount = (s) => (String(s || '').trim().match(/\S+/g) || []).length;

/* ---------- store + adapters ---------- */
VF.ARRAYS = ['classes', 'users', 'works', 'assignments', 'submissions', 'outlines', 'writings', 'notifications', 'activity'];
VF.mode = 'local';
VF.serverOk = false;
let syncSnap = null;

function readLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(VF.DB_KEY));
    if (raw && raw.settings && raw.users && raw.works) return raw;
  } catch {}
  return null;
}

async function probeServer() {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 900);
  try {
    const r = await fetch(VF.API_URL + '/settings', { signal: ctl.signal });
    return r.ok;
  } catch { return false; } finally { clearTimeout(t); }
}

async function loadServer() {
  const out = {};
  const rs = await fetch(VF.API_URL + '/settings');
  out.settings = await rs.json();
  for (const key of VF.ARRAYS) {
    const r = await fetch(VF.API_URL + '/' + key);
    out[key] = await r.json();
  }
  return out;
}

VF.persist = function () {
  localStorage.setItem(VF.DB_KEY, JSON.stringify(VF.db));
  if (VF.mode !== 'server' || !syncSnap) return;
  const jobs = [];
  for (const key of VF.ARRAYS) {
    const prev = syncSnap[key] || {};
    const next = {};
    for (const row of VF.db[key]) {
      const json = JSON.stringify(row);
      next[row.id] = json;
      if (prev[row.id] === undefined) jobs.push(['POST', '/' + key, row]);
      else if (prev[row.id] !== json) jobs.push(['PUT', '/' + key + '/' + row.id, row]);
    }
    for (const id of Object.keys(prev)) if (!next[id]) jobs.push(['DELETE', '/' + key + '/' + id, null]);
    syncSnap[key] = next;
  }
  const sj = JSON.stringify(VF.db.settings);
  if (syncSnap.settings !== sj) { jobs.push(['PUT', '/settings', VF.db.settings]); syncSnap.settings = sj; }
  for (const [method, path, body] of jobs) {
    fetch(VF.API_URL + path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    }).catch(() => { VF.serverOk = false; });
  }
};

function snapshot() {
  syncSnap = { settings: JSON.stringify(VF.db.settings) };
  for (const key of VF.ARRAYS) {
    syncSnap[key] = {};
    for (const row of VF.db[key]) syncSnap[key][row.id] = JSON.stringify(row);
  }
}

VF.bootStore = async function () {
  const local = readLocal();
  const want = local?.settings?.dataSource || 'auto';
  if (want !== 'local') {
    const up = await probeServer();
    if (up) {
      try {
        VF.db = await loadServer();
        VF.mode = 'server'; VF.serverOk = true;
        snapshot();
        localStorage.setItem(VF.DB_KEY, JSON.stringify(VF.db));
        return;
      } catch { VF.serverOk = false; }
    }
  }
  VF.db = local || VF.seed();
  VF.mode = 'local';
  VF.persist();
};

VF.resetData = function () {
  localStorage.removeItem(VF.DB_KEY);
  VF.db = VF.seed();
  if (VF.mode === 'server') snapshot();
  VF.persist();
};

VF.exportJSON = () => JSON.stringify(VF.db, null, 2);
VF.importJSON = function (text) {
  const data = JSON.parse(text);
  if (!data.settings || !data.users || !data.works) throw new Error('Thiếu settings/users/works');
  VF.db = data;
  if (VF.mode === 'server') snapshot();
  VF.persist();
};