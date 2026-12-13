/* =========================================================================
   TOEIC GRAMMAR DATASET - UNIT 5: CÂU ĐƠN & DANH TỪ
   Giáo trình AGENA English Center • Biên soạn chuẩn bài giảng
   ========================================================================= */

var TOEIC_GRAMMAR_DATA = {
  unitId: "unit_5_simple_sentences_and_nouns",
  unitTitle: "Chương 5: Tổng Ôn Ngữ Pháp TOEIC Toàn Diện",
  unitSubtitle: "Full Unit 5.0 → 5.6 + Bí Kíp Trắc Nghiệm Phụ Lục 2 & 3",
  description: "Phao ôn thi 1 trang, toàn bộ lý thuyết 5.0 → 5.6 (Câu đơn, Danh-Tính-Trạng, Đại từ, Giới/Liên từ, Động từ & Thì, MĐQH & Rút gọn, So sánh & ĐK) + 48 câu Trắc Nghiệm A/B/C/D.",

  // 1. NỘI DUNG LÝ THUYẾT (5 CHUYÊN ĐỀ BÀI HỌC TỪ 6 TRANG ẢNH)
  // 1.1 DỮ LIỆU BẢNG ĐẠI TỪ TƯƠNG TÁC
  pronounTableData: [
    {
      person: "Tôi (Ngôi 1 số ít)",
      subject: "I",
      object: "me",
      posAdj: "my",
      posPro: "mine",
      reflexive: "myself"
    },
    {
      person: "Bạn / Các bạn (Ngôi 2)",
      subject: "you",
      object: "you",
      posAdj: "your",
      posPro: "yours",
      reflexive: "yourself"
    },
    {
      person: "Anh ấy (Ngôi 3 nam ít)",
      subject: "he",
      object: "him",
      posAdj: "his",
      posPro: "his",
      reflexive: "himself"
    },
    {
      person: "Cô ấy (Ngôi 3 nữ ít)",
      subject: "she",
      object: "her",
      posAdj: "her",
      posPro: "hers",
      reflexive: "herself"
    },
    {
      person: "Nó (Ngôi 3 vật/sự việc)",
      subject: "it",
      object: "it",
      posAdj: "its",
      posPro: "its",
      reflexive: "itself"
    },
    {
      person: "Chúng tôi (Ngôi 1 nhiều)",
      subject: "we",
      object: "us",
      posAdj: "our",
      posPro: "ours",
      reflexive: "ourselves"
    },
    {
      person: "Họ / Chúng nó (Ngôi 3 nhiều)",
      subject: "they",
      object: "them",
      posAdj: "their",
      posPro: "theirs",
      reflexive: "themselves"
    }
  ],
  theoryTopics: [
    {
      id: "topic_phao_cap_toc_chuong_5",
      category: "phao_chuong_5",
      categoryLabel: "⚡ Phao Cấp Tốc 1 Trang",
      icon: "⚡",
      title: "TỜ PHAO ÔN THI CẤP TỐC TOÀN CHƯƠNG 5 (Đọc 10 phút trước giờ thi!)",
      badge: "Tổng hợp 5.0 → 5.6 + Phụ lục",
      contentHtml: `
        <div class="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-gradient-to-r from-indigo-700 via-blue-700 to-sky-600 text-white rounded-2xl shadow-sm">
            <div class="font-black text-sm sm:text-base flex items-center gap-1.5">
              <span>⚡</span> <span>BÍ KÍP TỐI THƯỢNG: ĐỌC CÂU NÀY TRƯỚC KHI CHỌN A/B/C/D</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-xs">
              <div class="p-2.5 bg-white/15 rounded-xl border border-white/20">
                <strong class="text-amber-200 block">1. Đề cho 4 đáp án CÙNG GỐC, KHÁC ĐUÔI (Từ loại):</strong>
                Khoanh vùng từ <strong>trước</strong> & <strong>sau</strong> chỗ trống:<br>
                • <code>MT/TTSH + [ N ]</code> | <code>MT/TTSH + [ Adj ] + N</code><br>
                • <code>be + [ Adv ] + Adj / V-ing / V3ed</code><br>
                • <code>V_linking + [ Adj ]</code> | <code>V_thường + [ Adv ]</code>
              </div>
              <div class="p-2.5 bg-white/15 rounded-xl border border-white/20">
                <strong class="text-amber-200 block">2. Đề cho 4 đáp án CHIA ĐỘNG TỪ (Vo, Ving, to V, Ved):</strong>
                Hỏi: <em>"Mệnh đề đã có V chính (chia thì/MV) chưa?"</em><br>
                • <strong>CHƯA:</strong> Loại V phụ (<code>to V, Ving, V3</code>) ➔ Xét S ít/nhiều ➔ Thì ➔ Chủ động (có NP/to V sau) vs Bị động (không có NP).<br>
                • <strong>RỒI:</strong> Loại V chia thì ➔ Rút gọn (<code>V-ing</code> / <code>V3ed</code>) hoặc <code>to Vo</code>.
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            <!-- 5.0 & 5.1 -->
            <div class="p-3 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1">
              <div class="font-black text-blue-950">📘 5.0 & 5.1: Danh - Tính - Trạng & 5 V_ngoại đặc biệt</div>
              <p>• <strong>Bẫy N đuôi -al:</strong> <em>proposal, approval, renewal, arrival, denial, disposal</em> (là N, KHÔNG phải Adj!).</p>
              <p>• <strong>5 V_ngoại đặc biệt + O + Adj:</strong> <code>Find, Deem, Make, Keep, Leave</code>.</p>
              <p>• <strong>Tính từ phân từ:</strong> <code>-ing</code> (bản chất/chủ động) vs <code>-ed</code> (cảm xúc người/bị động).</p>
              <p>• <strong>Bẫy Adv không có -ly:</strong> <code>hard, late, early, far, fast</code>, <code>good → well</code>. (<em>hardly</em> = hiếm khi, <em>lately</em> = gần đây).</p>
            </div>

            <!-- 5.2 -->
            <div class="p-3 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-1">
              <div class="font-black text-amber-950">📙 5.2: 6 Vị Trí Đại Từ & Bất Định</div>
              <p>• <code>___ V</code> ➔ <strong>S</strong> (hoặc ĐTSH khi so sánh) | <code>___ NP</code> ➔ <strong>TTSH</strong>.</p>
              <p>• <code>V ___</code> ➔ <strong>O</strong> | <code>giới từ ___</code> ➔ <strong>O</strong> | <code>by ___</code> & nhấn mạnh ➔ <strong>ĐTPT (-self)</strong>.</p>
              <p>• <strong>Bất định Số ít (Vs):</strong> <code>one, each, either, another, someone/everyone/anyone/everything...</code></p>
              <p>• <strong>Số nhiều (Vo):</strong> <code>a few, both, several, many</code>, <code>Those who (= People who) + Vo</code>.</p>
              <p>• <strong>Kđđ (Vs):</strong> <code>a little, much</code> | <strong>Cả 2:</strong> <code>all, most, none, half, some, any</code>.</p>
            </div>

            <!-- 5.3 -->
            <div class="p-3 bg-rose-50/70 rounded-2xl border border-rose-200 space-y-1">
              <div class="font-black text-rose-950">📕 5.3: Giới Từ (+ NP/Ving) vs Liên Từ (+ S+V)</div>
              <p>• <strong>Nhân-quả:</strong> <code>Because of / Due to / On account of / In light of</code> (+NP) vs <code>Because / Since / As / Now that</code> (+SV).</p>
              <p>• <strong>Nhượng bộ:</strong> <code>Despite / In spite of</code> (+NP) vs <code>Although / Even though / Though</code> (+SV).</p>
              <p>• <strong>Điều kiện:</strong> <code>In case of</code> (+NP) vs <code>If / Unless / As long as / Providing that</code> (+SV).</p>
              <p>• <strong>Tuân thủ (+to/by/with):</strong> <code>adhere to</code>, <code>abide by</code>, <code>comply with</code> | <code>prior to</code> (trước), <code>on behalf of</code> (thay mặt).</p>
            </div>

            <!-- 5.4 -->
            <div class="p-3 bg-indigo-50/70 rounded-2xl border border-indigo-200 space-y-1">
              <div class="font-black text-indigo-950">⏳ 5.4: Hòa Hợp S-V, Thì & Thể Giả Định</div>
              <p>• <strong>Luôn chia Vs:</strong> <code>Each/Every</code>, ĐTBĐ, <code>V-ing</code>, <code>That S+V</code>, tiền/tgian/k/cách, <code>The number of N</code>.</p>
              <p>• <strong>Chia V_nhiều:</strong> <code>A number of N</code> | Cụm <code>A giới từ B</code> ➔ <strong>chia theo A</strong>.</p>
              <p>• <strong>Bẫy Tương Lai:</strong> Mệnh đề thời gian (<code>when/after/before/as soon as</code>) chia <strong>Hiện tại đơn</strong> (KHÔNG will).</p>
              <p>• <strong>Thể Giả Định:</strong> <code>suggest/recommend/insist/require/advise/important/necessary + that + S + (should) + Vo / be</code>.</p>
            </div>

            <!-- 5.5 -->
            <div class="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-1">
              <div class="font-black text-emerald-950">🔀 5.5: Mệnh Đề Quan Hệ & Rút Gọn</div>
              <p>• <strong>CẤM dùng THAT:</strong> 1) Sau <strong>giới từ</strong> (<code>at which</code> ✅, <code>at that</code> ❌) &nbsp; 2) Sau <strong>dấu phẩy</strong> (<code>, who/which</code> ✅, <code>, that</code> ❌).</p>
              <p>• <code>Whose + N</code> (sở hữu) | <code>When/Where/Why = Prep + which</code> | <code>What = The thing which</code>.</p>
              <p>• <strong>Rút gọn MĐQH / Phân từ:</strong> Chủ động ➔ <strong>V-ing</strong> | Bị động ➔ <strong>V3/ed</strong> | Miêu tả ➔ <strong>Adj</strong>.</p>
            </div>

            <!-- 5.6 -->
            <div class="p-3 bg-purple-50/70 rounded-2xl border border-purple-200 space-y-1">
              <div class="font-black text-purple-950">⚖️ 5.6: So Sánh & Câu Điều Kiện (Đảo Ngữ)</div>
              <p>• <strong>Nhấn mạnh SS hơn:</strong> dùng <code>much / far / even</code> (KHÔNG dùng <code>very</code>!). SS nhất dùng <code>very</code> (<em>the very best</em>).</p>
              <p>• <strong>7 Cụm thi:</strong> <code>no longer</code>, <code>rather than</code>, <code>no later than</code>, <code>at the latest</code>, <code>at least</code>, <code>the same...as</code>, <code>as soon as possible</code>.</p>
              <p>• <strong>ĐK Loại 1:</strong> <code>If HTĐ, will Vo</code> (Đảo: <code>Should S Vo</code>) | <strong>Loại 2:</strong> <code>If V2/were, would Vo</code> (Đảo: <code>Were S to Vo / Were S...</code>).</p>
              <p>• <strong>Loại 3:</strong> <code>If had V3, would have V3</code> (Đảo: <code>Had S V3</code>) | <code>Unless = If...not</code> | <code>Without = If there be no</code>.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_cau_don",
      category: "dong_danh_tu",
      categoryLabel: "Động danh từ",
      icon: "📌",
      title: "1. Câu Đơn (Simple Sentences) & 3 Mẫu Câu Cốt Lõi",
      badge: "Mẫu câu cơ bản",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3 bg-blue-50 rounded-2xl border border-blue-200">
            <h4 class="font-extrabold text-blue-900 mb-1.5 flex items-center gap-1.5">
              <span>🎯</span> <span>Các thành phần và từ loại trong câu đơn:</span>
            </h4>
            <ul class="list-disc list-inside space-y-1 text-slate-700">
              <li><strong>S (Subject - Chủ ngữ):</strong> Chủ thể trong câu $\\to$ Do <em>Danh từ (N)</em> hoặc <em>Đại từ (Pronoun)</em> đảm nhận.</li>
              <li><strong>V (Verb - Động từ):</strong> Hành động hoặc dùng để nối phần miêu tả $\\to$ Do <em>Động từ (V)</em>, <em>to be</em>, hoặc <em>V_linking</em> đảm nhận.</li>
              <li><strong>O (Object - Tân ngữ):</strong> Đối tượng chịu tác động của hành động $\\to$ Do <em>Danh từ (N)</em> hoặc <em>Đại từ tân ngữ</em> đảm nhận.</li>
              <li><strong>Phần miêu tả (Complement):</strong> Miêu tả chủ ngữ $\\to$ Do <em>Tính từ (Adj)</em> hoặc <em>Danh từ (N)</em> đảm nhận.</li>
            </ul>
          </div>

          <div>
            <h4 class="font-extrabold text-slate-900 mb-2">3 Mẫu câu đơn cốt lõi phải thuộc lòng:</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div class="p-3.5 bg-white rounded-2xl border-2 border-indigo-100 shadow-2xs">
                <span class="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-extrabold text-[10px] rounded-md">MẪU 1</span>
                <div class="text-sm font-black text-indigo-900 font-mono mt-1 mb-1">S + V_nội</div>
                <div class="text-[11px] text-slate-500 mb-2">Dùng để kể về hành động của bản thân chủ thể.</div>
                <div class="p-2 bg-slate-50 rounded-xl text-xs font-semibold text-slate-800">
                  VD: <em>I sleep.</em><br>
                  VD: <em>An employee interprets.</em>
                </div>
              </div>

              <div class="p-3.5 bg-white rounded-2xl border-2 border-blue-100 shadow-2xs">
                <span class="px-2 py-0.5 bg-blue-50 text-blue-700 font-extrabold text-[10px] rounded-md">MẪU 2</span>
                <div class="text-sm font-black text-blue-900 font-mono mt-1 mb-1">S + V_ngoại + O</div>
                <div class="text-[11px] text-slate-500 mb-2">Hành động bắt buộc tác động lên đối tượng khác (O).</div>
                <div class="p-2 bg-slate-50 rounded-xl text-xs font-semibold text-slate-800">
                  VD: <em>My mother made a cake.</em><br>
                  VD: <em>The staff evaluates the report.</em>
                </div>
              </div>

              <div class="p-3.5 bg-white rounded-2xl border-2 border-emerald-100 shadow-2xs">
                <span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-extrabold text-[10px] rounded-md">MẪU 3</span>
                <div class="text-sm font-black text-emerald-900 font-mono mt-1 mb-1">S + V_linking + Miêu tả</div>
                <div class="text-[11px] text-slate-500 mb-2">Dùng để miêu tả đặc điểm (Adj) hoặc danh tính (N).</div>
                <div class="p-2 bg-slate-50 rounded-xl text-xs font-semibold text-slate-800">
                  VD: <em>The girl is attractive.</em> (Adj)<br>
                  VD: <em>The document is a report.</em> (N)
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_noi_ngoai",
      category: "dong_danh_tu",
      categoryLabel: "Động danh từ",
      icon: "⚡",
      title: "2. Phân Biệt Nội Động Từ & Ngoại Động Từ",
      badge: "Mẹo làm bài",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900">
            <strong>💡 Mẹo nhận diện trong vở:</strong> Gắn chữ <em>"bị"</em> hoặc <em>"được"</em> vào động từ. Nếu câu hỏi có ý nghĩa rõ ràng (được nộp, được duyệt, được mua) thì đó là <strong>Ngoại động từ (V_ngoại)</strong>!
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <h5 class="font-extrabold text-slate-900 mb-1">1. Intransitive Verb (V_nội):</h5>
              <p class="text-slate-600 mb-2 text-xs">Chủ thể (S) thực hiện hành động lên bản thân, <strong>không nhận tân ngữ O</strong>, không có dạng bị động.</p>
              <ul class="list-disc list-inside space-y-1 text-xs font-semibold text-slate-800">
                <li><em>I slept at 9 pm.</em></li>
                <li><em>I walked to his house.</em></li>
                <li><em>Happen</em> (xảy ra) $\\to$ <em>An accident happened.</em></li>
                <li><em>Exist</em> (tồn tại) $\\to$ <em>Problems still exist.</em></li>
              </ul>
            </div>

            <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
              <h5 class="font-extrabold text-slate-900 mb-1">2. Transitive Verb (V_ngoại):</h5>
              <p class="text-slate-600 mb-2 text-xs">Chủ thể (S) thực hiện hành động <strong>lên đối tượng khác (Tân ngữ O)</strong>.</p>
              <ul class="list-disc list-inside space-y-1 text-xs font-semibold text-slate-800">
                <li><em>I eat pizza.</em> (pizza là tân ngữ O)</li>
                <li><em>I bought an iPhone yesterday.</em></li>
                <li><em>Submit a report</em> (nộp báo cáo)</li>
                <li><em>Approve the proposal</em> (duyệt đề xuất)</li>
              </ul>
            </div>
          </div>

          <div class="p-3 bg-slate-100 rounded-2xl">
            <h5 class="font-bold text-slate-900 mb-1">6 Cụm V + O thương mại xuất hiện 99% trong đề thi:</h5>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              <span class="p-2 bg-white rounded-xl border border-slate-200"><strong>Submit</strong> a report</span>
              <span class="p-2 bg-white rounded-xl border border-slate-200"><strong>Complete</strong> the task</span>
              <span class="p-2 bg-white rounded-xl border border-slate-200"><strong>Increase</strong> the budget</span>
              <span class="p-2 bg-white rounded-xl border border-slate-200"><strong>Launch</strong> a campaign</span>
              <span class="p-2 bg-white rounded-xl border border-slate-200"><strong>Approve</strong> the proposal</span>
              <span class="p-2 bg-white rounded-xl border border-slate-200"><strong>Grow</strong> the business</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_duoi_danh_tu",
      category: "dong_danh_tu",
      categoryLabel: "Động danh từ",
      icon: "📚",
      title: "3. Nhận Biết Danh Từ & Bẫy Đuôi Đặc Biệt",
      badge: "Bẫy Part 5",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200">
              <h5 class="font-extrabold text-blue-900 mb-1.5 flex items-center gap-1">
                <span>👤</span> <span>7 Đuôi chỉ NGƯỜI (Luôn đếm được):</span>
              </h5>
              <ul class="space-y-1 text-xs">
                <li><code>-ee</code>: <em>employee</em> (nhân viên), <em>trainee</em> (thực tập sinh)</li>
                <li><code>-er</code>: <em>manager</em> (quản lý), <em>leader</em> (lãnh đạo)</li>
                <li><code>-or</code>: <em>instructor</em> (giảng viên), <em>supervisor</em> (giám sát)</li>
                <li><code>-ant</code>: <em>assistant</em> (trợ lý), <em>accountant</em> (kế toán)</li>
                <li><code>-ist</code>: <em>specialist</em> (chuyên gia), <em>receptionist</em> (lễ tân)</li>
                <li><code>-yst</code>: <em>analyst</em> (nhà phân tích)</li>
                <li><code>-ian</code>: <em>technician</em> (kỹ thuật viên), <em>musician</em> (nhạc sĩ)</li>
              </ul>
            </div>

            <div class="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-200">
              <h5 class="font-extrabold text-indigo-900 mb-1.5 flex items-center gap-1">
                <span>📦</span> <span>7 Đuôi chỉ VẬT & SỰ VIỆC:</span>
              </h5>
              <ul class="space-y-1 text-xs">
                <li><code>-ion</code>: <em>confirmation, notification, decision, registration</em></li>
                <li><code>-ment</code>: <em>document, management, agreement, equipment</em></li>
                <li><code>-ness</code>: <em>business, happiness, awareness</em></li>
                <li><code>-sis</code>: <em>analysis, basis, diagnosis</em></li>
                <li><code>-ce / -ance / -ence</code>: <em>attendance, difference, conference</em></li>
                <li><code>-ity</code>: <em>priority, security, availability</em></li>
                <li><code>-ism</code>: <em>criticism, tourism, optimism</em></li>
              </ul>
            </div>
          </div>

          <div class="p-3.5 bg-rose-50/80 rounded-2xl border border-rose-200">
            <h5 class="font-extrabold text-rose-900 mb-2 flex items-center gap-1.5">
              <span>⚠️</span> <span>BẪY ĐẶC BIỆT CỰC NGUY HIỂM: Đuôi -al và -ive là Danh từ!</span>
            </h5>
            <div class="space-y-2 text-xs">
              <div>
                <strong class="text-rose-800">1. Đuôi -al CHỈ là Danh từ (Không phải tính từ!):</strong>
                <p class="font-mono text-slate-800 bg-white p-2 rounded-xl border border-rose-200 mt-1">
                  proposal (bản đề xuất), approval (sự phê duyệt), renewal (sự gia hạn), arrival (sự đến nơi), denial (sự từ chối), disposal (sự loại bỏ/vứt bỏ)
                </p>
              </div>
              <div>
                <strong class="text-indigo-800">2. Đuôi -al VỪA là Danh từ, VỪA là Tính từ:</strong>
                <p class="font-mono text-slate-800 bg-white p-2 rounded-xl border border-indigo-200 mt-1">
                  professional (chuyên gia / chuyên nghiệp), individual (cá nhân / riêng lẻ), official (quan chức / chính thức)
                </p>
              </div>
              <div>
                <strong class="text-emerald-800">3. Đuôi -ive VỪA là Danh từ, VỪA là Tính từ:</strong>
                <p class="font-mono text-slate-800 bg-white p-2 rounded-xl border border-emerald-200 mt-1">
                  representative (người đại diện / mang tính đại diện), alternative (phương án thay thế), initiative (sáng kiến), relative (họ hàng / tương đối), objective (mục tiêu / khách quan)
                </p>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_cum_danh_tu",
      category: "dong_danh_tu",
      categoryLabel: "Động danh từ",
      icon: "🧩",
      title: "4. Cụm Danh Từ (Noun Phrase) & 3 Bước Dịch Câu",
      badge: "Kỹ năng dịch",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200">
            <h5 class="font-black text-blue-900 mb-1">Công thức chuẩn của Cụm danh từ:</h5>
            <div class="font-mono text-xs sm:text-sm font-extrabold text-indigo-700 bg-white p-2.5 rounded-xl border border-indigo-200 text-center shadow-2xs">
              [Mạo từ / TTSH / Hạn định từ] + ADV(s) + ADJ(s) + NOUN CHÍNH
            </div>
            <div class="text-xs text-slate-600 mt-2">
              Ví dụ: <em>An</em> (Mạo từ) + <em>extremely</em> (Adv) + <em>beautiful</em> (Adj) + <em>actress</em> (Noun chính).
            </div>
          </div>

          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2">
            <h5 class="font-extrabold text-slate-900">3 Bước dịch câu cơ bản chuẩn giáo trình:</h5>
            <ol class="list-decimal list-inside space-y-1.5 text-xs">
              <li><strong>Bước 1:</strong> Xác định $S, V, O$ trong câu. Động từ chính $V$ thường có $-s/es$ hoặc $-ed$.</li>
              <li><strong>Bước 2:</strong> Dịch tổng thể câu theo chiều từ <strong>Trái $\\to$ Phải</strong>.</li>
              <li><strong>Bước 3:</strong> Khi gặp Cụm danh từ, dịch ngược từ <strong>Phải $\\to$ Trái</strong> (dịch Danh từ cuối cụm trước, sau đó dịch ngược các từ bổ nghĩa phía trước).</li>
            </ol>
            <div class="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              <strong>Ví dụ phân tích:</strong> <em>"The highly experienced team reviewed the detailed financial analysis report."</em><br>
              $\\to$ S = <em>The highly experienced team</em> (đội ngũ có kinh nghiệm cao)<br>
              $\\to$ V = <em>reviewed</em> (đã đánh giá/xem xét)<br>
              $\\to$ O = <em>the detailed financial analysis report</em> (bản báo cáo phân tích tài chính chi tiết)<br>
              $\\to$ <strong>Dịch hoàn chỉnh:</strong> Đội ngũ có kinh nghiệm cao đã đánh giá bản báo cáo phân tích tài chính chi tiết.
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_phan_loai_danh_tu",
      category: "dong_danh_tu",
      categoryLabel: "Động danh từ",
      icon: "🎯",
      title: "5. Phân Loại Danh Từ & 6 Vị Trí Vàng Trong Part 5",
      badge: "Quy tắc ngữ pháp",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200">
              <h5 class="font-black text-emerald-900 mb-1">Danh từ đếm được (Countable)</h5>
              <ul class="text-xs space-y-1 text-slate-700">
                <li>• <strong>Số ít:</strong> Bắt buộc có mạo từ (a/an/the) hoặc TTSH (my/your...). <em>Không bao giờ đứng trơ trọi một mình!</em> (a book, an apple, the brochure).</li>
                <li>• <strong>Số nhiều:</strong> Thêm -s/es (several books, tasks), động từ chia số nhiều.</li>
                <li>• <strong>Danh từ chỉ người:</strong> LUÔN LUÔN đếm được!</li>
              </ul>
            </div>

            <div class="p-3.5 bg-rose-50 rounded-2xl border border-rose-200">
              <h5 class="font-black text-rose-900 mb-1">Danh từ KHÔNG đếm được (Uncountable)</h5>
              <ul class="text-xs space-y-1 text-slate-700">
                <li>• <strong>Từ điển TOEIC hay ra:</strong> <em>information, equipment, knowledge, progress, water, money, furniture, luggage</em>.</li>
                <li>• <strong>Quy tắc 3 KHÔNG:</strong> KHÔNG dùng a/an, KHÔNG thêm -s/es, ĐỘNG TỪ LUÔN CHIA SỐ ÍT (is, has, V_s/es).</li>
              </ul>
            </div>
          </div>

          <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
            <h5 class="font-black text-slate-900 mb-1.5">6 Vị trí vàng của Danh từ trong câu Part 5:</h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="p-2 bg-white rounded-xl border border-slate-200"><strong>1. Đầu câu làm S:</strong> <em>[Attendance] is mandatory.</em></div>
              <div class="p-2 bg-white rounded-xl border border-slate-200"><strong>2. Sau Ngoại động từ làm O:</strong> <em>Review the [contract].</em></div>
              <div class="p-2 bg-white rounded-xl border border-slate-200"><strong>3. Sau Giới từ (in/on/at/for):</strong> <em>In the [office].</em></div>
              <div class="p-2 bg-white rounded-xl border border-slate-200"><strong>4. Sau Tính từ sở hữu:</strong> <em>His management [position].</em></div>
              <div class="p-2 bg-white rounded-xl border border-slate-200"><strong>5. Sau Mạo từ (a/an/the):</strong> <em>A [proposal] was sent.</em></div>
              <div class="p-2 bg-white rounded-xl border border-slate-200"><strong>6. Sau Tính từ bổ nghĩa:</strong> <em>Successful [project].</em></div>
            </div>
          </div>
        </div>
      `
    }
,
    {
      id: "topic_nhan_biet_tinh_tu",
      category: "tinh_trang_tu",
      categoryLabel: "Tính từ & Trạng từ",
      icon: "⭐",
      title: "1. Nhận Biết Tính Từ, 6 Đuôi Thông Dụng & Tính Từ Phân Từ (-ing / -ed)",
      badge: "Đuôi & Phân từ",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200">
            <h5 class="font-extrabold text-blue-900 mb-1 flex items-center gap-1.5">
              <span>🎯</span> <span>1. Định nghĩa Tính từ (Adjective - Adj):</span>
            </h5>
            <p class="text-slate-700">
              Tính từ là từ dùng để <strong>mô tả tính chất, trạng thái</strong> của người hoặc vật.
            </p>
            <div class="flex flex-wrap gap-1.5 mt-2 text-xs">
              <span class="px-2 py-0.5 bg-white border border-blue-200 rounded-md font-semibold">smart (thông minh)</span>
              <span class="px-2 py-0.5 bg-white border border-blue-200 rounded-md font-semibold">cold (lạnh)</span>
              <span class="px-2 py-0.5 bg-white border border-blue-200 rounded-md font-semibold">fast (nhanh)</span>
              <span class="px-2 py-0.5 bg-white border border-blue-200 rounded-md font-semibold">sharp (sắc bén)</span>
            </div>
          </div>

          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>🏷️</span> <span>2. 6 Đuôi tính từ thông dụng (Học thuộc lòng):</span>
            </h5>
            <div class="p-2.5 bg-amber-50 border border-amber-200 rounded-xl font-mono text-center font-extrabold text-amber-900 text-xs sm:text-sm shadow-2xs">
              -ful, -al, -able, -ic, -ive, -ous
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs">
              <div class="p-2 bg-slate-50 rounded-xl border border-slate-100"><code>-ful</code>: helpful, careful</div>
              <div class="p-2 bg-slate-50 rounded-xl border border-slate-100"><code>-al</code>: central, financial</div>
              <div class="p-2 bg-slate-50 rounded-xl border border-slate-100"><code>-able</code>: flexible, available</div>
              <div class="p-2 bg-slate-50 rounded-xl border border-slate-100"><code>-ic</code>: specific, artistic</div>
              <div class="p-2 bg-slate-50 rounded-xl border border-slate-100"><code>-ive</code>: creative, active</div>
              <div class="p-2 bg-slate-50 rounded-xl border border-slate-100"><code>-ous</code>: dangerous, famous</div>
            </div>
            <p class="text-[11px] text-indigo-700 font-semibold italic pt-1">
              💡 Lưu ý thứ tự ưu tiên: Ưu tiên xét đuôi tính từ gốc trước, sau đó mới xét đến tính từ phân từ (-ing / -ed).
            </p>
          </div>

          <div class="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-2">
            <h5 class="font-extrabold text-emerald-950 flex items-center gap-1.5">
              <span>⚖️</span> <span>3. Tính từ phân từ: -ing vs -ed (Bẫy kinh điển Part 5):</span>
            </h5>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div class="bg-white p-3 rounded-xl border border-emerald-200 shadow-2xs space-y-1.5">
                <span class="font-extrabold text-emerald-800 text-xs uppercase tracking-wider block">Adj (-ing) • Bản chất / Chủ động</span>
                <p class="text-xs text-slate-700">Diễn tả <strong>bản chất, tính chất</strong> của một ai hoặc cái gì đó.</p>
                <div class="text-[11px] bg-emerald-50/60 p-2 rounded-lg font-mono text-emerald-950 space-y-0.5">
                  <div>• <em>swimming pool</em> (hồ bơi)</div>
                  <div>• <em>The movie is interesting.</em> (bộ phim hay)</div>
                  <div>• <em>a demanding job</em> (công việc đòi hỏi cao)</div>
                </div>
              </div>

              <div class="bg-white p-3 rounded-xl border border-emerald-200 shadow-2xs space-y-1.5">
                <span class="font-extrabold text-teal-800 text-xs uppercase tracking-wider block">Adj (-ed) • Cảm nhận / Bị động</span>
                <p class="text-xs text-slate-700">Diễn tả <strong>cảm nhận của con người</strong> về thứ gì đó, hoặc mang ý <strong>bị động</strong>.</p>
                <div class="text-[11px] bg-teal-50/60 p-2 rounded-lg font-mono text-teal-950 space-y-0.5">
                  <div>• <em>I am interested in reading books.</em> (cảm xúc)</div>
                  <div>• <em>an attached file</em> (tập tin được đính kèm)</div>
                  <div>• <em>The door is locked.</em> (cửa bị khóa)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_vi_tri_tinh_tu",
      category: "tinh_trang_tu",
      categoryLabel: "Tính từ & Trạng từ",
      icon: "📍",
      title: "2. Vị Trí Của Tính Từ & Cấu Trúc Ngoại Động Từ Đặc Biệt",
      badge: "Vị trí & Ngoại V đặc biệt",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-1.5">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>1️⃣</span> <span>Trong Cụm Danh Từ (Noun Phrase):</span>
            </h5>
            <div class="font-mono text-xs sm:text-sm font-extrabold text-indigo-700 bg-indigo-50 p-2.5 rounded-xl border border-indigo-200 text-center">
              [MT / TTSH / Hạn định từ] + Adj + N
            </div>
            <p class="text-xs text-slate-600">
              Tính từ đứng trong cụm danh từ để <strong>bổ nghĩa cho danh từ đứng sau (danh từ cuối cụm)</strong>.
            </p>
            <div class="p-2 bg-slate-50 rounded-xl text-xs font-mono">
              VD: <em>A <strong>smart</strong> student is doing his homework.</em>
            </div>
          </div>

          <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
            <h5 class="font-extrabold text-blue-900 flex items-center gap-1.5">
              <span>2️⃣</span> <span>Ngoài Cụm Danh Từ (Sau Linking Verbs - Động từ nối):</span>
            </h5>
            <div class="font-mono text-xs sm:text-sm font-extrabold text-blue-800 bg-white p-2.5 rounded-xl border border-blue-200 text-center shadow-2xs">
              S + V_linking + Adj
            </div>
            <p class="text-xs text-slate-700">
              Tính từ đứng sau Linking Verb để <strong>bổ nghĩa cho danh từ ở vị trí chủ ngữ</strong>.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="p-2 bg-white rounded-xl border border-blue-100">
                <strong>• Giác quan:</strong> <em>look</em> (trông), <em>taste</em> (nếm), <em>smell</em> (ngửi), <em>sound</em> (nghe), <em>feel</em> (cảm thấy)
              </div>
              <div class="p-2 bg-white rounded-xl border border-blue-100">
                <strong>• Miêu tả trạng thái:</strong> <em>be</em> (thì, là), <em>seem</em> (dường như), <em>appear</em> (có vẻ)
              </div>
              <div class="p-2 bg-white rounded-xl border border-blue-100">
                <strong>• Chuyển đổi trạng thái:</strong> <em>turn, become, get</em> (trở nên)
              </div>
              <div class="p-2 bg-white rounded-xl border border-blue-100">
                <strong>• Giữ nguyên trạng thái:</strong> <em>remain, stay</em> (giữ nguyên)
              </div>
            </div>
            <div class="p-2 bg-white rounded-xl text-xs font-mono border border-blue-100">
              VD: <em>The sky became <strong>dark</strong>.</em> (dark bổ nghĩa cho The sky)
            </div>
          </div>

          <div class="p-3.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-300 space-y-2">
            <h5 class="font-extrabold text-amber-950 flex items-center gap-1.5">
              <span>⭐</span> <span>3. Cấu trúc Ngoại Động Từ Đặc Biệt (Bắt buộc học thuộc):</span>
            </h5>
            <div class="font-mono text-xs sm:text-sm font-black text-rose-700 bg-white p-2.5 rounded-xl border border-rose-200 text-center shadow-2xs">
              S + V_ngoại_đặc_biệt + O + Adj
            </div>
            <p class="text-xs text-amber-900 font-semibold">
              👉 Tính từ đứng sau tân ngữ để <strong>bổ nghĩa cho danh từ ở vị trí tân ngữ (O)</strong>!
            </p>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left bg-white rounded-xl overflow-hidden border border-amber-200">
                <thead class="bg-amber-100/70 text-amber-900 font-bold border-b border-amber-200">
                  <tr>
                    <th class="p-2">Động từ đặc biệt</th>
                    <th class="p-2">Ý nghĩa</th>
                    <th class="p-2">Ví dụ thực tế</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-amber-100 font-medium">
                  <tr><td class="p-2 font-bold font-mono">Find</td><td class="p-2">Cảm thấy</td><td class="p-2">I find the test <strong>easy</strong>.</td></tr>
                  <tr><td class="p-2 font-bold font-mono">Deem</td><td class="p-2">Cho rằng / Cảm thấy</td><td class="p-2">The board deemed it <strong>necessary</strong>.</td></tr>
                  <tr><td class="p-2 font-bold font-mono">Make</td><td class="p-2">Làm cho</td><td class="p-2">The mother made the cake <strong>delicious</strong>.</td></tr>
                  <tr><td class="p-2 font-bold font-mono">Keep</td><td class="p-2">Giữ cho</td><td class="p-2">Please keep the room <strong>clean</strong>.</td></tr>
                  <tr><td class="p-2 font-bold font-mono">Leave</td><td class="p-2">Để cho</td><td class="p-2">Don't leave the door <strong>open</strong>.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_nhan_biet_trang_tu",
      category: "tinh_trang_tu",
      categoryLabel: "Tính từ & Trạng từ",
      icon: "⚡",
      title: "3. Nhận Biết Trạng Từ (Adverb) & Các Trường Hợp Bất Quy Tắc",
      badge: "Đuôi & Bất quy tắc",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 space-y-1.5">
            <h5 class="font-extrabold text-indigo-900 flex items-center gap-1.5">
              <span>🎯</span> <span>1. Định nghĩa & Công thức cấu tạo Trạng từ:</span>
            </h5>
            <p class="text-slate-700">
              Trạng từ (Adverb) là từ dùng để bổ nghĩa cho <strong>động từ, tính từ, trạng từ khác hoặc cả câu</strong>, chỉ cách thức, thời gian, mức độ, nơi chốn...
            </p>
            <div class="font-mono text-xs sm:text-sm font-extrabold text-indigo-800 bg-white p-2.5 rounded-xl border border-indigo-200 text-center shadow-2xs">
              Adj + -ly ➔ Adverb (Trạng từ)
            </div>
            <div class="flex flex-wrap gap-2 text-xs pt-1">
              <span class="p-1.5 bg-white rounded-lg border border-indigo-100">quick + -ly ➔ <strong>quickly</strong></span>
              <span class="p-1.5 bg-white rounded-lg border border-indigo-100">happy + -ly ➔ <strong>happily</strong></span>
              <span class="p-1.5 bg-white rounded-lg border border-indigo-100">careful + -ly ➔ <strong>carefully</strong></span>
            </div>
            <p class="text-[11px] text-indigo-700 font-semibold italic pt-0.5">
              💡 Mẹo đảo ngược: Trạng từ bỏ đuôi -ly ➔ Tính từ (quickly bỏ -ly ➔ quick).
            </p>
          </div>

          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>⚖️</span> <span>2. Phân biệt Tính từ vs Trạng từ:</span>
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div class="p-3 bg-blue-50/70 rounded-xl border border-blue-200">
                <span class="font-bold text-blue-900 block mb-1">Về Ý Nghĩa:</span>
                Trạng từ và tính từ thường có cùng ý nghĩa gốc:<br>
                • <em>good</em> (tốt) – <em>well</em> (tốt)<br>
                • <em>quick</em> (nhanh) – <em>quickly</em> (nhanh)
              </div>
              <div class="p-3 bg-purple-50/70 rounded-xl border border-purple-200">
                <span class="font-bold text-purple-900 block mb-1">Về Vai Trò:</span>
                • <strong>Tính từ:</strong> Bổ nghĩa duy nhất cho <strong>Danh từ</strong>.<br>
                • <strong>Trạng từ:</strong> Bổ nghĩa cho các thành phần khác <strong>TRỪ Danh từ</strong>.
              </div>
            </div>
          </div>

          <div class="p-3.5 bg-rose-50/80 rounded-2xl border border-rose-200 space-y-2">
            <h5 class="font-extrabold text-rose-950 flex items-center gap-1.5">
              <span>⚠️</span> <span>3. Các Trạng từ đặc biệt & Bẫy nguy hiểm trong đề thi:</span>
            </h5>
            <div class="space-y-1.5 text-xs">
              <div class="p-2 bg-white rounded-xl border border-rose-100">
                <strong>• Từ vừa là Tính từ, vừa là Trạng từ (KHÔNG thêm -ly):</strong><br>
                <code class="text-rose-700 font-bold">hard, late, early, fast, far, high, close</code><br>
                VD: <em>He works hard (adv).</em> KHÔNG dùng <em>hardly</em> với nghĩa chăm chỉ!
              </div>
              <div class="p-2 bg-white rounded-xl border border-rose-100">
                <strong>• Bẫy đổi nghĩa khi thêm -ly:</strong><br>
                • <code>hard</code> (chăm chỉ/vất vả) $\neq$ <code>hardly</code> (hầu như không, hiếm khi).<br>
                • <code>late</code> (muộn, trễ) $\neq$ <code>lately</code> (dạo gần đây).
              </div>
              <div class="p-2 bg-white rounded-xl border border-rose-100">
                <strong>• Trạng từ bất quy tắc:</strong><br>
                Tính từ <code>good</code> ➔ Trạng từ là <code>well</code> (không có goodly).
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_vi_tri_trang_tu",
      category: "tinh_trang_tu",
      categoryLabel: "Tính từ & Trạng từ",
      icon: "🎯",
      title: "4. 4 Vị Trí Của Trạng Từ & 3 'Vị Trí Vàng' Bắt Buộc Chọn Adv Trong Part 5",
      badge: "Mẹo thi Part 5",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>📌</span> <span>1. 4 Vị trí và chức năng cơ bản của Trạng từ:</span>
            </h5>
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                <thead class="bg-slate-200/80 text-slate-800 font-bold">
                  <tr>
                    <th class="p-2">Câu ví dụ</th>
                    <th class="p-2">Vị trí</th>
                    <th class="p-2">Chức năng</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td class="p-2 font-mono">She <strong>quietly</strong> opened the door.</td>
                    <td class="p-2 font-semibold text-blue-700">Trước động từ thường</td>
                    <td class="p-2 text-slate-600">Bổ nghĩa cho động từ thường</td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono">The manager is <strong>really</strong> kind.</td>
                    <td class="p-2 font-semibold text-indigo-700">Adv + Adj</td>
                    <td class="p-2 text-slate-600">Bổ nghĩa cho tính từ</td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono">Delivered <strong>very</strong> professionally.</td>
                    <td class="p-2 font-semibold text-purple-700">Adv + Adv</td>
                    <td class="p-2 text-slate-600">Bổ nghĩa cho trạng từ khác</td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono"><strong>Generally</strong>, a worker needs...</td>
                    <td class="p-2 font-semibold text-emerald-700">Adv, S + V...</td>
                    <td class="p-2 text-slate-600">Đầu câu, bổ nghĩa cho cả câu</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="p-4 bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 rounded-3xl text-white shadow-md space-y-3">
            <div class="flex items-center gap-2">
              <span class="text-xl">🏆</span>
              <h5 class="font-black text-sm sm:text-base text-white">3 "VỊ TRÍ VÀNG" BẮT BUỘC CHỌN TRẠNG TỪ TRONG PART 5:</h5>
            </div>
            <p class="text-xs text-blue-100 leading-relaxed">
              Trong đề thi TOEIC Part 5, khi thấy khoảng trống bị <strong>kẹp giữa</strong> 3 cấu trúc sau, 99% chọn ngay <strong>Trạng từ (-ly)</strong>:
            </p>

            <div class="space-y-2 text-xs">
              <div class="p-2.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-xs">
                <span class="font-extrabold text-amber-300 block mb-0.5">(1) Kẹp giữa to be và Adj / V-ing / V3/ed:</span>
                <div class="font-mono font-bold text-white bg-black/25 px-2 py-1 rounded-lg">
                  S + be + <span class="text-amber-300 underline">[ Adv ]</span> + Adj / V-ing / V3/ed
                </div>
                <div class="text-[11px] text-blue-100 mt-1">VD: The project was <em>successfully</em> completed.</div>
              </div>

              <div class="p-2.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-xs">
                <span class="font-extrabold text-amber-300 block mb-0.5">(2) Kẹp giữa have/has/had và V3/ed:</span>
                <div class="font-mono font-bold text-white bg-black/25 px-2 py-1 rounded-lg">
                  S + have / has / had + <span class="text-amber-300 underline">[ Adv ]</span> + V3/ed
                </div>
                <div class="text-[11px] text-blue-100 mt-1">VD: We have <em>already</em> received the payment.</div>
              </div>

              <div class="p-2.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-xs">
                <span class="font-extrabold text-amber-300 block mb-0.5">(3) Kẹp giữa Động từ khiếm khuyết (Modal Verb) và V0:</span>
                <div class="font-mono font-bold text-white bg-black/25 px-2 py-1 rounded-lg">
                  S + Modal Verb (can, may, should, must...) + <span class="text-amber-300 underline">[ Adv ]</span> + V0
                </div>
                <div class="text-[11px] text-blue-100 mt-1">VD: You should <em>strictly</em> follow the regulations.</div>
              </div>
            </div>
          </div>
        </div>
      `
    }
,
    {
      id: "topic_bang_dai_tu_tuong_tac",
      category: "dai_tu",
      categoryLabel: "📙 Đại từ & Bất định",
      icon: "📊",
      title: "1. Bảng 4 Loại Đại Từ Cốt Lõi & Bảng Luyện Điền Khuyết Tương Tác",
      badge: "Bảng tương tác & 4 Loại",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200">
            <h5 class="font-extrabold text-amber-950 mb-1 flex items-center gap-1.5">
              <span>🎯</span> <span>Bảng 4 loại Đại từ cốt lõi trong tiếng Anh:</span>
            </h5>
            <p class="text-slate-700 text-xs">
              4 Cột đại từ bắt buộc phải phân biệt chính xác: <strong>Chủ ngữ (S), Tân ngữ (O), Tính từ sở hữu (TTSH)</strong> và <strong>Đại từ sở hữu (ĐTSH)</strong> (kèm Đại từ phản thân).
            </p>
          </div>

          <!-- WIDGET BẢNG ĐIỀN KHUYẾT TƯƠNG TÁC -->
          <div class="p-4 bg-white rounded-3xl border-2 border-indigo-200 shadow-sm space-y-3.5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div>
                <h4 class="font-black text-sm sm:text-base text-indigo-950 flex items-center gap-1.5">
                  <span>🎮</span> <span>Thực Hành: Điền Khuyết Bảng Đại Từ</span>
                </h4>
                <p class="text-[11px] text-slate-500">
                  Chọn 1 hoặc 2 hàng dọc (cột) bên dưới để ẩn đi, sau đó gõ đáp án vào các ô trống!
                </p>
              </div>
              <div id="pronoun-score-badge" class="px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-800 rounded-xl font-extrabold text-xs flex items-center gap-1 self-start sm:self-auto">
                <span>🎯 Đúng:</span> <span id="pronoun-correct-count">0</span> / <span id="pronoun-total-count">0</span>
              </div>
            </div>

            <!-- CHỌN CỘT ĐỂ ẨN (HÀNG DỌC) -->
            <div class="space-y-1.5">
              <span class="text-[11px] font-bold text-slate-700 block">👇 Chọn cột (hàng dọc) bạn muốn làm trống để điền:</span>
              <div class="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                <button type="button" onclick="setPronounColumnPreset('object')" class="pronoun-preset-btn px-2.5 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition active:scale-95" data-preset="object">
                  Ẩn 1 cột: Tân ngữ
                </button>
                <button type="button" onclick="setPronounColumnPreset('posAdj')" class="pronoun-preset-btn px-2.5 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition active:scale-95" data-preset="posAdj">
                  Ẩn 1 cột: Tính từ sở hữu
                </button>
                <button type="button" onclick="setPronounColumnPreset('posPro')" class="pronoun-preset-btn px-2.5 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition active:scale-95" data-preset="posPro">
                  Ẩn 1 cột: Đại từ sở hữu
                </button>
                <button type="button" onclick="setPronounColumnPreset('random1')" class="pronoun-preset-btn px-2.5 py-1 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition active:scale-95" data-preset="random1">
                  🎲 Ngẫu nhiên 1 cột
                </button>
                <button type="button" onclick="setPronounColumnPreset('random2')" class="pronoun-preset-btn px-2.5 py-1 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition active:scale-95" data-preset="random2">
                  🎲 Ngẫu nhiên 2 cột
                </button>
                <button type="button" onclick="setPronounColumnPreset('all4')" class="pronoun-preset-btn px-2.5 py-1 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition active:scale-95 font-bold" data-preset="all4">
                  🔥 Ẩn cả 4 cột
                </button>
              </div>

              <!-- Hoặc chọn từng checkbox tự do -->
              <div class="pt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span class="font-bold text-slate-800">Tùy chọn tự do:</span>
                <label class="flex items-center gap-1 cursor-pointer">
                  <input type="checkbox" id="chk-col-subject" onchange="togglePronounCustomCol('subject')" class="rounded text-blue-600">
                  <span>Chủ ngữ (S)</span>
                </label>
                <label class="flex items-center gap-1 cursor-pointer">
                  <input type="checkbox" id="chk-col-object" onchange="togglePronounCustomCol('object')" class="rounded text-blue-600">
                  <span>Tân ngữ (O)</span>
                </label>
                <label class="flex items-center gap-1 cursor-pointer">
                  <input type="checkbox" id="chk-col-posAdj" onchange="togglePronounCustomCol('posAdj')" class="rounded text-blue-600">
                  <span>Tính từ sở hữu</span>
                </label>
                <label class="flex items-center gap-1 cursor-pointer">
                  <input type="checkbox" id="chk-col-posPro" onchange="togglePronounCustomCol('posPro')" class="rounded text-blue-600">
                  <span>Đại từ sở hữu</span>
                </label>
                <label class="flex items-center gap-1 cursor-pointer">
                  <input type="checkbox" id="chk-col-reflexive" onchange="togglePronounCustomCol('reflexive')" class="rounded text-blue-600">
                  <span>Phản thân</span>
                </label>
              </div>
            </div>

            <!-- BẢNG TƯƠNG TÁC -->
            <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
              <table class="w-full text-xs text-center border-collapse bg-white" id="interactive-pronoun-table">
                <thead class="bg-slate-100/90 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th class="p-2.5 text-left whitespace-nowrap">Ngôi</th>
                    <th class="p-2.5 whitespace-nowrap">1. Chủ ngữ (S)</th>
                    <th class="p-2.5 whitespace-nowrap">2. Tân ngữ (O)</th>
                    <th class="p-2.5 whitespace-nowrap">3. Tính từ sở hữu</th>
                    <th class="p-2.5 whitespace-nowrap">4. Đại từ sở hữu</th>
                    <th class="p-2.5 whitespace-nowrap">5. Phản thân</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100" id="interactive-pronoun-tbody">
                  <!-- Injected via JavaScript -->
                </tbody>
              </table>
            </div>

            <!-- CÁC NÚT ĐIỀU KHIỂN & CHẤM ĐIỂM -->
            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div class="flex items-center gap-2">
                <button type="button" onclick="checkAllPronounInputs()" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold rounded-xl transition shadow-xs text-xs flex items-center gap-1">
                  <span>✓</span> <span>Kiểm tra</span>
                </button>
                <button type="button" onclick="revealAllPronounInputs()" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition active:scale-95 text-xs flex items-center gap-1">
                  <span>👁️</span> <span>Xem đáp án</span>
                </button>
                <button type="button" onclick="resetPronounTable()" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition active:scale-95 text-xs flex items-center gap-1">
                  <span>🔄</span> <span>Làm lại</span>
                </button>
              </div>
              <div class="text-[11px] text-slate-500 font-medium">
                💡 Ô đúng sẽ đổi <strong class="text-emerald-700">Màu Xanh</strong>, ô sai sẽ đổi <strong class="text-rose-700">Màu Đỏ</strong>.
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_phan_biet_ttsh_dtsh_phan_than",
      category: "dai_tu",
      categoryLabel: "📙 Đại từ & Bất định",
      icon: "⚖️",
      title: "2. Phân Biệt Tính Từ Sở Hữu vs Đại Từ Sở Hữu & Đại Từ Phản Thân",
      badge: "Vị trí & Bẫy Part 5",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <!-- Tính từ sở hữu -->
            <div class="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1.5">
              <span class="font-extrabold text-blue-900 text-xs uppercase tracking-wider block">1. Tính từ sở hữu (Possessive Adjectives)</span>
              <div class="font-mono font-bold text-blue-800 bg-white p-2 rounded-xl border border-blue-200 text-center">
                TTSH + NOUN (Bắt buộc có Danh từ)
              </div>
              <ul class="text-xs space-y-1 text-slate-700 pt-1">
                <li>• Bao gồm: <em>my, your, his, her, its, our, their</em>.</li>
                <li>• <strong>Quy tắc vàng:</strong> Luôn luôn phải có Danh từ đi liền phía sau để làm rõ chủ sở hữu!</li>
                <li>• VD: <em>This is <strong>my</strong> report. <strong>Her</strong> presentation was excellent.</em></li>
              </ul>
            </div>

            <!-- Đại từ sở hữu -->
            <div class="p-3.5 bg-purple-50/70 rounded-2xl border border-purple-200 space-y-1.5">
              <span class="font-extrabold text-purple-900 text-xs uppercase tracking-wider block">2. Đại từ sở hữu (Possessive Pronouns)</span>
              <div class="font-mono font-bold text-purple-800 bg-white p-2 rounded-xl border border-purple-200 text-center">
                ĐTSH = TTSH + N (Đứng ĐỘC LẬP)
              </div>
              <ul class="text-xs space-y-1 text-slate-700 pt-1">
                <li>• Bao gồm: <em>mine, yours, his, hers, its, ours, theirs</em>.</li>
                <li>• <strong>Quy tắc vàng:</strong> Tuyệt đối <strong>KHÔNG</strong> có Danh từ theo sau! Đứng độc lập làm S hoặc O để tránh lặp từ đã nêu trước đó.</li>
                <li>• VD: <em>Your car is fast, but <strong>mine</strong> (= my car) is faster.</em></li>
              </ul>
            </div>
          </div>

          <!-- Đại từ phản thân -->
          <div class="p-3.5 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-2">
            <h5 class="font-extrabold text-emerald-950 flex items-center gap-1.5">
              <span>🛡️</span> <span>3. Đại từ phản thân (Reflexive Pronouns):</span>
            </h5>
            <p class="text-xs text-slate-700">
              Kết thúc bằng <code>-self</code> (số ít: <em>myself, yourself, himself, herself, itself</em>) hoặc <code>-selves</code> (số nhiều: <em>ourselves, yourselves, themselves</em>).
            </p>
            <div class="space-y-2 text-xs pt-1">
              <div class="p-2.5 bg-white rounded-xl border border-emerald-200">
                <strong>1. Khi Chủ ngữ và Tân ngữ cùng là 1 người (S = O):</strong><br>
                <em>She introduced <strong>herself</strong> to the new manager.</em>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-emerald-200">
                <strong>2. Đứng sau động từ hoặc cuối câu để nhấn mạnh tự thân làm:</strong><br>
                <em>The director signed the contract <strong>himself</strong>.</em>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-emerald-200">
                <strong>3. Cụm thi cử kinh điển:</strong><br>
                <code class="font-mono font-bold text-emerald-800">by + oneself = on + one's + own = independently</code> (tự mình làm, độc lập).<br>
                VD: <em>He solved the problem <strong>by himself</strong> (= on his own).</em>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_dai_tu_bat_dinh",
      category: "dai_tu",
      categoryLabel: "📙 Đại từ & Bất định",
      icon: "🧩",
      title: "3. Đại Từ Bất Định (Indefinite Pronouns) - Bảng Phân Loại & Chia Động Từ",
      badge: "Giáo trình AGENA TOEIC",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <!-- ĐỊNH NGHĨA CHUẨN GIÁO TRÌNH -->
          <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-base">📘</span>
              <h5 class="font-extrabold text-blue-950 text-xs sm:text-sm">b. Đại từ bất định (Indefinite Pronouns)</h5>
            </div>
            <p class="text-xs text-blue-900 font-medium">
              ■ <strong>Định nghĩa:</strong> Đây là những đại từ thay thế cho các đối tượng <strong>chưa xác định cụ thể</strong>.
            </p>
          </div>

          <!-- BẢNG ĐẠI TỪ BẤT ĐỊNH CỐT LÕI (THEO SÁCH AGENA TOEIC) -->
          <div class="p-4 bg-white rounded-3xl border-2 border-indigo-200 shadow-xs space-y-3">
            <div class="flex items-center justify-between pb-1 border-b border-slate-100">
              <h5 class="font-black text-xs sm:text-sm text-indigo-950 flex items-center gap-1.5">
                <span>📋</span> <span>Bảng Phân Loại Đại Từ Bất Định & Cách Chia Động Từ</span>
              </h5>
              <span class="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold text-[10px] rounded-lg border border-indigo-200">Chuẩn bài giảng</span>
            </div>

            <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
              <table class="w-full text-xs text-left border-collapse bg-white">
                <thead class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th class="p-3 w-1/3 min-w-[150px] text-slate-900">Phân loại & Dạng động từ</th>
                    <th class="p-3 text-slate-900">Các đại từ bất định</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <!-- Hàng 1: Số ít -->
                  <tr class="hover:bg-amber-50/30 transition-colors">
                    <td class="p-3 align-middle bg-slate-50/60">
                      <div class="font-extrabold text-amber-900 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                        <span>Số ít (N<sub>đ</sub>)</span>
                      </div>
                      <div class="text-[11px] font-bold text-amber-700 mt-0.5">
                        ➔ Đi với động từ <code>V<sub>s</sub></code> (số ít)
                      </div>
                    </td>
                    <td class="p-3 align-middle">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-950 border border-amber-200 font-mono font-bold">one</span>
                        <span class="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-950 border border-amber-200 font-mono font-bold flex items-center gap-1">
                          <span>each</span> <span class="text-[10px] font-sans font-medium text-amber-700">(mỗi)</span>
                        </span>
                        <span class="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-950 border border-amber-200 font-mono font-bold flex items-center gap-1">
                          <span>either</span> <span class="text-[10px] font-sans font-medium text-amber-700">(cái này)</span>
                        </span>
                        <span class="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-950 border border-amber-200 font-mono font-bold flex items-center gap-1">
                          <span>another</span> <span class="text-[10px] font-sans font-medium text-amber-700">(khác)</span>
                        </span>
                      </div>
                    </td>
                  </tr>

                  <!-- Hàng 2: Số nhiều -->
                  <tr class="hover:bg-blue-50/30 transition-colors">
                    <td class="p-3 align-middle bg-slate-50/60">
                      <div class="font-extrabold text-blue-900 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span>Số nhiều (N<sub>s</sub>)</span>
                      </div>
                      <div class="text-[11px] font-bold text-blue-700 mt-0.5">
                        ➔ Đi với động từ nguyên mẫu <code>V<sub>o</sub></code>
                      </div>
                    </td>
                    <td class="p-3 align-middle">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-950 border border-blue-200 font-mono font-bold">a few</span>
                        <span class="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-950 border border-blue-200 font-mono font-bold">both</span>
                        <span class="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-950 border border-blue-200 font-mono font-bold">several</span>
                        <span class="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-950 border border-blue-200 font-mono font-bold">many</span>
                      </div>
                    </td>
                  </tr>

                  <!-- Hàng 3: Không đếm được -->
                  <tr class="hover:bg-rose-50/30 transition-colors">
                    <td class="p-3 align-middle bg-slate-50/60">
                      <div class="font-extrabold text-rose-900 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-rose-500"></span>
                        <span>Không đếm được (N<sub>kđđ</sub>)</span>
                      </div>
                      <div class="text-[11px] font-bold text-rose-700 mt-0.5">
                        ➔ Đi với động từ <code>V<sub>s</sub></code> (số ít)
                      </div>
                    </td>
                    <td class="p-3 align-middle">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-1 rounded-xl bg-rose-50 text-rose-950 border border-rose-200 font-mono font-bold">a little</span>
                        <span class="px-2.5 py-1 rounded-xl bg-rose-50 text-rose-950 border border-rose-200 font-mono font-bold">much</span>
                      </div>
                    </td>
                  </tr>

                  <!-- Hàng 4: Số nhiều hoặc Không đếm được -->
                  <tr class="hover:bg-emerald-50/30 transition-colors">
                    <td class="p-3 align-middle bg-slate-50/60">
                      <div class="font-extrabold text-emerald-900 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span>Số nhiều HOẶC Không đếm được</span>
                      </div>
                      <div class="text-[11px] font-bold text-emerald-700 mt-0.5">
                        ➔ Chia V theo danh từ đi cùng
                      </div>
                    </td>
                    <td class="p-3 align-middle">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200 font-mono font-bold">all</span>
                        <span class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200 font-mono font-bold">most</span>
                        <span class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200 font-mono font-bold">none</span>
                        <span class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200 font-mono font-bold">half</span>
                        <span class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200 font-mono font-bold">some</span>
                        <span class="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200 font-mono font-bold">any</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- GHI CHÚ VIẾT TAY CỦA GIÁO VIÊN -->
            <div class="p-3 bg-indigo-50/80 rounded-2xl border border-indigo-200 flex items-start gap-2.5">
              <span class="text-base flex-shrink-0">✍️</span>
              <div class="text-xs text-indigo-950 space-y-0.5">
                <div class="font-bold">Ghi chú viết tay quan trọng:</div>
                <p class="font-mono font-extrabold text-indigo-900 text-xs sm:text-sm">
                  ĐTBD: anyone, everyone, everything, someone + V<sub>s/es</sub>
                </p>
                <p class="text-[11px] text-slate-600">
                  (Tất cả các đại từ bất định tận cùng bằng <em>-one, -body, -thing</em> luôn chia động từ ở dạng <strong>số ít V<sub>s/es</sub></strong>).
                </p>
              </div>
            </div>
          </div>

          <!-- CỤM ĐẠI TỪ CHỈ ĐỊNH ĐẶC BIỆT (EXAMPLE 01 TỪ BÀI GIẢNG) -->
          <div class="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2">
            <h5 class="font-extrabold text-amber-950 text-xs sm:text-sm flex items-center gap-1.5">
              <span>🎯</span> <span>Đại Từ Chỉ Định & Cụm Thi Cử Kinh Điển (Example 01):</span>
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 bg-white rounded-xl border border-amber-200 space-y-0.5">
                <div class="font-bold text-amber-900 font-mono">This (~ cái)</div>
                <p class="text-slate-600 italic">"This is the last announcement for Train 101 to Da Nang."</p>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-amber-200 space-y-0.5">
                <div class="font-bold text-amber-900 font-mono">Those (~ những cái)</div>
                <p class="text-slate-600 italic">"Those with red tags are on sale."</p>
              </div>
            </div>
            <div class="p-2.5 bg-indigo-900 text-white rounded-xl border border-indigo-800 space-y-1">
              <div class="font-mono font-black text-amber-300 text-xs sm:text-sm flex items-center gap-1">
                <span>⭐ BẪY PART 5:</span> <span>Those who (= People who) + V<sub>o</sub></span>
              </div>
              <p class="text-xs text-indigo-100">
                <em>"<strong>Those who</strong> use the parking area must obtain a permit."</em><br>
                ➔ Dịch: <strong>Những người mà</strong> sử dụng khu vực đỗ xe phải xin giấy phép.
              </p>
            </div>
          </div>

          <!-- VÍ DỤ MINH HỌA & BÀI TẬP ÁP DỤNG TRONG SÁCH -->
          <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>📝</span> <span>Ví Dụ & Bài Tập Vận Dụng (Example 02 & Exercise 05):</span>
            </h5>
            
            <div class="p-2.5 bg-white rounded-xl border border-slate-200 space-y-1">
              <div class="font-bold text-slate-800">Example 02 (Bản chất đại từ bất định):</div>
              <p class="text-slate-700 italic">"<strong>Most of the employees</strong> who have attended the seminar rate it highly."</p>
              <p class="text-[11px] text-slate-600 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                ➔ <em>Most of employees</em> (Hầu hết những nhân viên) trong câu trên chưa xác định cụ thể là những nhân viên nào.
              </p>
            </div>

            <div class="p-2.5 bg-white rounded-xl border border-slate-200 space-y-2">
              <div class="font-bold text-slate-800">Exercise 05: Chọn đáp án đúng (Đã phân tích từ vựng & cấu trúc):</div>
              <div class="space-y-1.5">
                <div class="p-2.5 bg-white rounded-lg border border-slate-200">
                  <p class="font-semibold text-slate-800">1. <span class="underline font-bold text-blue-700">All</span> need to renew their subscription before it expires next month.</p>
                  <p class="text-[11px] text-emerald-800 font-bold mt-0.5">
                    ✓ Chọn (A) All vì sau chỗ trống là động từ nguyên mẫu <code>need (V<sub>o</sub>)</code> ➔ loại Anyone, Each, Everyone (chỉ đi với V<sub>s</sub>).<br>
                    <span class="text-slate-500 font-normal">Từ vựng: subscription (sự đăng ký), expire (hết hạn).</span>
                  </p>
                </div>

                <div class="p-2.5 bg-white rounded-lg border border-slate-200">
                  <p class="font-semibold text-slate-800">2. <span class="underline font-bold text-blue-700">None</span> of the proposals met the client's expectations, so we need to revise them.</p>
                  <p class="text-[11px] text-emerald-800 font-bold mt-0.5">
                    ✓ Chọn (C) None vì <em>proposals</em> là danh từ số nhiều ➔ loại Much, Little (chỉ đi với danh từ không đếm được).<br>
                    <span class="text-slate-500 font-normal">Từ vựng: meet client's expectations (đáp ứng kỳ vọng của khách hàng).</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    }
,
    {
      id: "topic_6_buoc_xac_dinh_dai_tu",
      category: "dai_tu",
      categoryLabel: "📙 Đại từ & Bất định",
      icon: "🎯",
      title: "4. 6 Bước Vàng Xác Định Đại Từ & Bí Kíp Chọn Đúng Part 5",
      badge: "Mẹo giải đề TOEIC",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <!-- Banner giới thiệu -->
          <div class="p-3.5 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white rounded-2xl shadow-xs space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-lg">🎯</span>
              <h5 class="font-extrabold text-white text-xs sm:text-sm">6 BƯỚC VÀNG XÁC ĐỊNH ĐẠI TỪ TƯƠNG ỨNG TRONG TOEIC PART 5</h5>
            </div>
            <p class="text-xs text-blue-100">
              Bí kíp độc quyền từ bài giảng: Nhìn nhanh vị trí trước/sau chỗ trống để chọn ngay <strong>Chủ ngữ (S), Tân ngữ (O), Tính từ sở hữu (TTSH), Đại từ sở hữu (ĐTSH) hay Đại từ phản thân (ĐTPT)</strong>.
            </p>
          </div>

          <!-- BẢNG TỔNG QUAN 6 BƯỚC -->
          <div class="p-4 bg-white rounded-3xl border-2 border-indigo-200 shadow-xs space-y-3">
            <div class="flex items-center justify-between pb-1 border-b border-slate-100">
              <h5 class="font-black text-xs sm:text-sm text-indigo-950 flex items-center gap-1.5">
                <span>📋</span> <span>Bảng Tổng Hợp 6 Dạng Vị Trí Điển Hình</span>
              </h5>
              <span class="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold text-[10px] rounded-lg border border-indigo-200">Ghi chú lớp học</span>
            </div>

            <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
              <table class="w-full text-xs text-left border-collapse bg-white">
                <thead class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th class="p-2.5 sm:p-3 w-16 text-center">Bước</th>
                    <th class="p-2.5 sm:p-3 w-1/3 min-w-[140px]">Vị trí chỗ trống</th>
                    <th class="p-2.5 sm:p-3">Loại đại từ cần chọn</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <!-- Bước 1 -->
                  <tr class="hover:bg-blue-50/40 transition-colors">
                    <td class="p-2.5 sm:p-3 text-center font-black text-blue-700 bg-blue-50/50">1</td>
                    <td class="p-2.5 sm:p-3 font-mono font-bold text-slate-900 bg-slate-50/40">
                      <code>___ V</code> (Trước Động từ)
                    </td>
                    <td class="p-2.5 sm:p-3 font-bold text-blue-800">
                      ➔ Chọn <span class="px-2 py-0.5 rounded-lg bg-blue-100 text-blue-900 font-extrabold">S</span> hoặc <span class="px-2 py-0.5 rounded-lg bg-purple-100 text-purple-900 font-extrabold">ĐTSH</span>
                    </td>
                  </tr>
                  <!-- Bước 2 -->
                  <tr class="hover:bg-emerald-50/40 transition-colors">
                    <td class="p-2.5 sm:p-3 text-center font-black text-emerald-700 bg-emerald-50/50">2</td>
                    <td class="p-2.5 sm:p-3 font-mono font-bold text-slate-900 bg-slate-50/40">
                      <code>___ NP</code> (Trước Cụm Danh Từ)
                    </td>
                    <td class="p-2.5 sm:p-3 font-bold text-emerald-800">
                      ➔ Chọn <span class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 font-extrabold">TTSH</span> (Tính từ sở hữu + N)
                    </td>
                  </tr>
                  <!-- Bước 3 -->
                  <tr class="hover:bg-amber-50/40 transition-colors">
                    <td class="p-2.5 sm:p-3 text-center font-black text-amber-700 bg-amber-50/50">3</td>
                    <td class="p-2.5 sm:p-3 font-mono font-bold text-slate-900 bg-slate-50/40">
                      <code>V ___ N</code> (Sau Động từ, trước N)
                    </td>
                    <td class="p-2.5 sm:p-3 font-bold text-amber-800">
                      ➔ Chọn <span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 font-extrabold">O</span> hoặc <span class="px-2 py-0.5 rounded-lg bg-purple-100 text-purple-900 font-extrabold">ĐTSH</span>
                    </td>
                  </tr>
                  <!-- Bước 4 -->
                  <tr class="hover:bg-rose-50/40 transition-colors">
                    <td class="p-2.5 sm:p-3 text-center font-black text-rose-700 bg-rose-50/50">4</td>
                    <td class="p-2.5 sm:p-3 font-mono font-bold text-slate-900 bg-slate-50/40">
                      <code>by ___</code> (Sau giới từ 'by')
                    </td>
                    <td class="p-2.5 sm:p-3 font-bold text-rose-800">
                      ➔ Chọn <span class="px-2 py-0.5 rounded-lg bg-rose-100 text-rose-900 font-extrabold">ĐTPT</span> (by + oneself = tự mình)
                    </td>
                  </tr>
                  <!-- Bước 5 -->
                  <tr class="hover:bg-indigo-50/40 transition-colors">
                    <td class="p-2.5 sm:p-3 text-center font-black text-indigo-700 bg-indigo-50/50">5</td>
                    <td class="p-2.5 sm:p-3 font-mono font-bold text-slate-900 bg-slate-50/40">
                      <code>giới từ ___</code> (at, for, with, to...)
                    </td>
                    <td class="p-2.5 sm:p-3 font-bold text-indigo-800">
                      ➔ Chọn <span class="px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-900 font-extrabold">O</span> (Tân ngữ của giới từ)
                    </td>
                  </tr>
                  <!-- Bước 6 -->
                  <tr class="hover:bg-teal-50/40 transition-colors">
                    <td class="p-2.5 sm:p-3 text-center font-black text-teal-700 bg-teal-50/50">6</td>
                    <td class="p-2.5 sm:p-3 font-mono font-bold text-slate-900 bg-slate-50/40">
                      <code>Câu chữ</code> (Nhấn mạnh chủ thể)
                    </td>
                    <td class="p-2.5 sm:p-3 font-bold text-teal-800">
                      ➔ Chọn <span class="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-900 font-extrabold">ĐTPT</span> (Đứng cuối câu hoặc sau S)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- PHÂN TÍCH CHI TIẾT TỪNG TRƯỜNG HỢP: KHI NÀO CHỌN GÌ? -->
          <div class="space-y-3">
            <h5 class="font-black text-sm text-slate-900 flex items-center gap-1.5 pt-1">
              <span>🔍</span> <span>Phân Tích Chi Tiết Cách Nhận Biết Từng Bước:</span>
            </h5>

            <!-- Phân tích Bước 1 -->
            <div class="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-extrabold text-blue-950 text-xs sm:text-sm flex items-center gap-1.5">
                  <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">1</span>
                  <span>Bước 1: ___ V ➔ Lúc nào chọn S? Lúc nào chọn ĐTSH?</span>
                </span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div class="p-2.5 bg-white rounded-xl border border-blue-200 space-y-1">
                  <div class="font-bold text-blue-900 flex items-center gap-1">
                    <span>✅ Chọn S (Chủ ngữ):</span>
                  </div>
                  <p class="text-slate-600">
                    Khi câu đang <strong>thiếu người thực hiện hành động chính</strong>. Đây là trường hợp phổ biến nhất (90%).
                  </p>
                  <p class="text-blue-800 font-mono text-[11px] bg-blue-50/50 p-1 rounded">
                    <strong>He</strong> found that the meeting was canceled.
                  </p>
                </div>
                <div class="p-2.5 bg-white rounded-xl border border-blue-200 space-y-1">
                  <div class="font-bold text-purple-900 flex items-center gap-1">
                    <span>✅ Chọn ĐTSH (mine, hers, theirs...):</span>
                  </div>
                  <p class="text-slate-600">
                    Khi câu có <strong>sự đối chiếu hoặc so sánh</strong> với 1 đối tượng đã nêu ở vế trước (thay cho TTSH + N).
                  </p>
                  <p class="text-purple-800 font-mono text-[11px] bg-purple-50/50 p-1 rounded">
                    Your car is fast, but <strong>mine</strong> (= my car) is faster.
                  </p>
                </div>
              </div>
            </div>

            <!-- Phân tích Bước 2 -->
            <div class="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-1.5">
              <span class="font-extrabold text-emerald-950 text-xs sm:text-sm flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-black">2</span>
                <span>Bước 2: ___ NP (Noun Phrase) ➔ Luôn chọn TTSH (my, your, his, her, its...)</span>
              </span>
              <p class="text-xs text-slate-700">
                Bất cứ khi nào nhìn thấy phía sau chỗ trống là một <strong>Danh từ hoặc Cụm danh từ</strong>, 99% đáp án là <strong>Tính từ sở hữu</strong> vì TTSH bắt buộc phải có Danh từ theo sau để bổ nghĩa (<em>TTSH + N</em>).
              </p>
              <div class="p-2 bg-white rounded-xl border border-emerald-200 font-mono text-xs text-emerald-900">
                ... workshop at <strong class="text-emerald-700">her</strong> studio. (studio là Danh từ ➔ chọn her)
              </div>
            </div>

            <!-- Phân tích Bước 3 -->
            <div class="p-3.5 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-2">
              <span class="font-extrabold text-amber-950 text-xs sm:text-sm flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-black">3</span>
                <span>Bước 3: V ___ (N) ➔ Khi nào chọn O? Khi nào chọn ĐTSH?</span>
              </span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div class="p-2.5 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div class="font-bold text-amber-900">✅ Chọn O (Tân ngữ - me, him, them...):</div>
                  <p class="text-slate-600">
                    Đứng ngay sau Ngoại động từ để làm đối tượng chịu tác động trực tiếp của hành động.
                  </p>
                  <p class="text-amber-800 font-mono text-[11px] bg-amber-50/50 p-1 rounded">
                    Mr. Poole organized <strong>them</strong> by subject. (V + O)
                  </p>
                </div>
                <div class="p-2.5 bg-white rounded-xl border border-amber-200 space-y-1">
                  <div class="font-bold text-purple-900">✅ Chọn ĐTSH (mine, yours...):</div>
                  <p class="text-slate-600">
                    Khi động từ tác động lên đồ vật thuộc quyền sở hữu đã được nhắc ở câu trước để tránh lặp từ.
                  </p>
                  <p class="text-purple-800 font-mono text-[11px] bg-purple-50/50 p-1 rounded">
                    I forgot my pen, so can I borrow <strong>yours</strong> (= your pen)?
                  </p>
                </div>
              </div>
            </div>

            <!-- Phân tích Bước 4 & 5 & 6 -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <!-- Bước 4 -->
              <div class="p-3 bg-rose-50/70 rounded-2xl border border-rose-200 space-y-1">
                <div class="font-extrabold text-rose-950 flex items-center gap-1.5">
                  <span class="w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center text-[9px] font-black">4</span>
                  <span>by ___ ➔ ĐTPT</span>
                </div>
                <p class="text-slate-600">
                  Cụm cố định mang nghĩa <em>tự mình làm</em>:
                </p>
                <p class="font-mono font-bold text-rose-900 bg-white p-1 rounded border border-rose-100">
                  by + oneself = on one's own
                </p>
                <p class="text-[11px] italic text-slate-500">He solved it by himself.</p>
              </div>

              <!-- Bước 5 -->
              <div class="p-3 bg-indigo-50/70 rounded-2xl border border-indigo-200 space-y-1">
                <div class="font-extrabold text-indigo-950 flex items-center gap-1.5">
                  <span class="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] font-black">5</span>
                  <span>Giới từ ___ ➔ Tân ngữ O</span>
                </div>
                <p class="text-slate-600">
                  Sau các giới từ (<em>at, for, with, to, among...</em>) mà phía sau không có N thì chọn <strong>Tân ngữ</strong>.
                </p>
                <p class="font-mono font-bold text-indigo-900 bg-white p-1 rounded border border-indigo-100">
                  Prep + O (me, him, them...)
                </p>
                <p class="text-[11px] italic text-slate-500">Send the email to them.</p>
              </div>

              <!-- Bước 6 -->
              <div class="p-3 bg-teal-50/70 rounded-2xl border border-teal-200 space-y-1">
                <div class="font-extrabold text-teal-950 flex items-center gap-1.5">
                  <span class="w-4 h-4 rounded-full bg-teal-600 text-white flex items-center justify-center text-[9px] font-black">6</span>
                  <span>Câu chữ ➔ ĐTPT</span>
                </div>
                <p class="text-slate-600">
                  Câu đã đủ S + V + O nhưng muốn <strong>nhấn mạnh chính bản thân chủ ngữ tự làm</strong>.
                </p>
                <p class="font-mono font-bold text-teal-900 bg-white p-1 rounded border border-teal-100">
                  S + V + O + oneself
                </p>
                <p class="text-[11px] italic text-slate-500">The CEO called me himself.</p>
              </div>
            </div>
          </div>

          <!-- VÍ DỤ THỰC HÀNH TỪ BÀI HỌC CỦA BẠN -->
          <div class="p-3.5 bg-slate-100 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <h5 class="font-black text-slate-900 flex items-center gap-1.5">
              <span>📝</span> <span>Các Câu Ví Dụ Thực Chiến Trong Bài Giảng (Từ ảnh chụp):</span>
            </h5>
            <div class="space-y-1.5">
              <div class="p-2.5 bg-white rounded-xl border border-slate-200">
                <p class="font-bold text-slate-800">1. <span class="text-blue-700 underline">______</span> found that the meeting had been canceled.</p>
                <p class="text-[11px] text-slate-600 mt-0.5">
                  ➔ Áp dụng <strong>Bước 1</strong>: Chỗ trống đứng trước động từ <code>found (V)</code> và làm chủ thể hành động ➔ Chọn <strong>Chủ ngữ S</strong> (<em>He / She / They</em>).
                </p>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-slate-200">
                <p class="font-bold text-slate-800">2. ...-week workshop at <span class="text-emerald-700 underline">______</span> studio.</p>
                <p class="text-[11px] text-slate-600 mt-0.5">
                  ➔ Áp dụng <strong>Bước 2</strong>: Phía sau chỗ trống là danh từ <code>studio (NP)</code> ➔ Cần <strong>Tính từ sở hữu TTSH</strong> để bổ nghĩa (<em>TTSH + N</em>) ➔ Chọn <strong>her / his / their</strong> (Gạch bỏ phương án giới từ + O).
                </p>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-slate-200">
                <p class="font-bold text-slate-800">3. ... Mr. Poole organized <span class="text-amber-700 underline">______</span> by subject.</p>
                <p class="text-[11px] text-slate-600 mt-0.5">
                  ➔ Áp dụng <strong>Bước 3</strong>: Chỗ trống đứng sau ngoại động từ <code>organized (V)</code> ➔ Chọn <strong>Tân ngữ O</strong> (<em>them / it</em>).
                </p>
              </div>
            </div>
          </div>
        </div>
      `
    }
,
    {
      id: "topic_gioi_tu_dinh_nghia_vai_tro",
      category: "gioi_lien_tu",
      categoryLabel: "📕 Giới từ & Liên từ",
      icon: "🧭",
      title: "1. Giới Từ (Prepositions) - Công Thức & 9 Nhóm Bổ Sung Thông Tin",
      badge: "Unit 5.3 • Page 101-102",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <!-- I. Định nghĩa Giới từ -->
          <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-2">
            <h5 class="font-extrabold text-blue-950 flex items-center gap-1.5">
              <span>📌</span> <span>I. Định nghĩa & Công thức Cụm giới từ:</span>
            </h5>
            <div class="p-2.5 bg-white rounded-xl border border-blue-200 font-mono font-black text-blue-900 text-center text-xs sm:text-sm">
              Giới từ + NP / V-ing / N ➔ Cụm giới từ
            </div>
            <ul class="list-disc list-inside text-xs space-y-1 text-slate-700">
              <li>Giới từ thường đi kèm theo <strong>Cụm danh từ (NP)</strong> hoặc <strong>Danh động từ (V-ing)</strong>, tạo thành cụm giới từ.</li>
              <li>Cụm giới từ bổ sung thêm ý nghĩa cho các thành phần trong câu.</li>
              <li><strong>Example 01:</strong> <em>They are going to attend a meeting <strong>at 9 AM</strong>.</em> (Làm rõ thời gian của cuộc họp).</li>
            </ul>
          </div>

          <!-- II. Vai trò của Giới từ: 9 nhóm nghĩa -->
          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2.5">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>📋</span> <span>II. Bảng 9 Nhóm Cụm Giới Từ Thường Gặp Trong TOEIC:</span>
            </h5>
            <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
              <table class="w-full text-xs text-left border-collapse bg-white">
                <thead class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th class="p-2.5 w-1/4 min-w-[125px]">Bổ sung thông tin về</th>
                    <th class="p-2.5">Các cụm giới từ điển hình & Ghi chú bài giảng</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <!-- 1. Thời gian -->
                  <tr class="hover:bg-blue-50/30">
                    <td class="p-2.5 font-extrabold text-blue-900 bg-slate-50/70 align-top">1. Thời gian</td>
                    <td class="p-2.5 space-y-1">
                      <div>• <strong>At</strong> noon; <strong>At</strong> 9 A.M. <span class="text-blue-700 font-semibold">(giờ cụ thể)</span></div>
                      <div>• <strong>On</strong> Monday; <strong>On</strong> January 1<sup>st</sup> <span class="text-blue-700 font-semibold">(ngày / thứ)</span></div>
                      <div>• <strong>In</strong> the morning; <strong>In</strong> February; <strong>In</strong> 2025 <span class="text-blue-700 font-semibold">(buổi, tháng, năm, thế kỷ)</span></div>
                      <div>• <strong>Before</strong> the meeting; <strong>After</strong> lunch; <strong>By</strong> 5 P.M. <span class="text-blue-700 font-semibold">(trước 5h chiều)</span></div>
                      <div>• <strong>Since</strong> yesterday <span class="text-indigo-700 font-semibold">(từ hôm qua)</span>; <strong>For</strong> two days <span class="text-indigo-700 font-semibold">(trong 2 ngày — thời gian + số)</span></div>
                      <div>• <strong>During</strong> Christmas time <span class="text-indigo-700 font-semibold">(trong suốt)</span>; <strong>Till/Until</strong> next Friday <span class="text-indigo-700 font-semibold">(cho đến khi)</span></div>
                    </td>
                  </tr>

                  <!-- 2. Nơi chốn -->
                  <tr class="hover:bg-emerald-50/30">
                    <td class="p-2.5 font-extrabold text-emerald-900 bg-slate-50/70 align-top">2. Nơi chốn</td>
                    <td class="p-2.5 space-y-1">
                      <div>• <strong>At</strong> the office <span class="text-emerald-700 font-semibold">(tại VP)</span>; <strong>On</strong> the highway <span class="text-emerald-700 font-semibold">(trên đường cao tốc)</span>; <strong>In</strong> Vietnam; <strong>In</strong> Europe</div>
                      <div>• <strong>On</strong> the table <span class="text-emerald-700 font-semibold">(trên bàn — có tiếp xúc)</span> vs <strong>Over/above</strong> the head <span class="text-emerald-700 font-semibold">(bên trên — không tiếp xúc)</span></div>
                      <div>• <strong>Under/underneath</strong> the desk <span class="text-emerald-700 font-semibold">(dưới bàn)</span>; <strong>Below</strong> this line <span class="text-emerald-700 font-semibold">(dưới dòng này)</span></div>
                      <div>• <strong>Near</strong> the entrance <span class="text-emerald-700 font-semibold">(gần lối vào)</span>; <strong>By</strong> the truck <span class="text-emerald-700 font-semibold">(bên cạnh xe tải)</span></div>
                      <div>• <strong>Between</strong> the bank and the bookstore <span class="text-emerald-700 font-semibold">(giữa 2 vật)</span> vs <strong>Among</strong> the trees <span class="text-emerald-700 font-semibold">(giữa nhiều cái cây, từ 3 trở lên / ghi chú: 2↑)</span></div>
                    </td>
                  </tr>

                  <!-- 3. Phương hướng -->
                  <tr class="hover:bg-amber-50/30">
                    <td class="p-2.5 font-extrabold text-amber-900 bg-slate-50/70 align-top">3. Phương hướng</td>
                    <td class="p-2.5 space-y-1">
                      <div>• <strong>To</strong> the meeting room <span class="text-amber-800 font-semibold">(đến phòng họp)</span>; <strong>Into</strong> the building <span class="text-amber-800 font-semibold">(vào trong)</span>; <strong>Onto</strong> the stage <span class="text-amber-800 font-semibold">(lên sân khấu)</span></div>
                      <div>• <strong>Out of</strong> the office <span class="text-amber-800 font-semibold">(ra khỏi)</span>; <strong>Toward</strong> the exit <span class="text-amber-800 font-semibold">(hướng về)</span></div>
                    </td>
                  </tr>

                  <!-- 4. Cách thức -->
                  <tr class="hover:bg-purple-50/30">
                    <td class="p-2.5 font-extrabold text-purple-900 bg-slate-50/70 align-top">4. Cách thức</td>
                    <td class="p-2.5 space-y-1">
                      <div>• <strong>By</strong> email <span class="text-purple-700 font-semibold">(bằng/qua email)</span>; <strong>With</strong> care <span class="text-purple-700 font-semibold">(với sự cẩn thận)</span></div>
                      <div>• <strong>Through</strong> hard work <span class="text-purple-700 font-semibold">(bằng sự chăm chỉ)</span>; <strong>By means of</strong> a new strategy <span class="text-purple-700 font-semibold">(bằng cách)</span></div>
                    </td>
                  </tr>

                  <!-- 5. Quan hệ, đối tượng -->
                  <tr class="hover:bg-indigo-50/30">
                    <td class="p-2.5 font-extrabold text-indigo-900 bg-slate-50/70 align-top">5. Quan hệ, đối tượng</td>
                    <td class="p-2.5 space-y-1">
                      <div>• <strong>In terms of</strong> cost / <strong>With regard to</strong> the proposal <span class="text-indigo-700 font-semibold">(liên quan tới)</span></div>
                      <div>• <strong>According to</strong> company policy <span class="text-indigo-700 font-semibold">(theo chính sách)</span></div>
                      <div>• <strong>For</strong> the new employee <span class="text-indigo-700 font-semibold">(dành cho)</span>; <strong>To</strong> his supervisor <span class="text-indigo-700 font-semibold">(gửi đến)</span>; <strong>With</strong> the package <span class="text-indigo-700 font-semibold">(với)</span></div>
                    </td>
                  </tr>

                  <!-- 6. Mục đích -->
                  <tr class="hover:bg-teal-50/30">
                    <td class="p-2.5 font-extrabold text-teal-900 bg-slate-50/70 align-top">6. Mục đích</td>
                    <td class="p-2.5 space-y-1">
                      <div>• <strong>For the sake of</strong> clarity <span class="text-teal-700 font-semibold">(để cho rõ ràng)</span>; <strong>With the aim of</strong> increasing sales <span class="text-teal-700 font-semibold">(với mục đích)</span></div>
                      <div>• <strong>In order to</strong> meet the deadline <span class="text-teal-700 font-semibold">(= to + V<sub>o</sub>: để làm gì)</span></div>
                    </td>
                  </tr>

                  <!-- 7. Nhân - quả -->
                  <tr class="hover:bg-rose-50/30">
                    <td class="p-2.5 font-extrabold text-rose-900 bg-slate-50/70 align-top">7. Nhân - quả</td>
                    <td class="p-2.5">
                      <strong>Because of</strong> the delay; <strong>Due to</strong> unforeseen circumstances; <strong>On account of</strong> the weather <span class="text-rose-700 font-semibold">(vì + NP/V-ing)</span>
                    </td>
                  </tr>

                  <!-- 8. Nhượng bộ -->
                  <tr class="hover:bg-orange-50/30">
                    <td class="p-2.5 font-extrabold text-orange-900 bg-slate-50/70 align-top">8. Nhượng bộ</td>
                    <td class="p-2.5">
                      <strong>Despite</strong> the difficulties; <strong>In spite of</strong> the rain <span class="text-orange-700 font-semibold">(mặc dù + NP/V-ing)</span>
                    </td>
                  </tr>

                  <!-- 9. Điều kiện -->
                  <tr class="hover:bg-slate-50">
                    <td class="p-2.5 font-extrabold text-slate-900 bg-slate-50/70 align-top">9. Điều kiện / Ngoại trừ</td>
                    <td class="p-2.5">
                      <strong>In case of</strong> emergency <span class="text-slate-700 font-semibold">(trong trường hợp khẩn cấp)</span>; <strong>Except for</strong> holidays <span class="text-slate-700 font-semibold">(ngoại trừ)</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Exercise 01 & 03 + Lưu ý 'to' -->
          <div class="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2 text-xs">
            <h5 class="font-extrabold text-amber-950 flex items-center gap-1.5">
              <span>📝</span> <span>Bài Tập Thực Hành & Lưu Ý Chữ "to" (Page 102):</span>
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>1. in New York</strong> ➔ Địa điểm</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>2. during the campaign</strong> ➔ Thời gian</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>3. in detail</strong> ➔ Cách thức</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>4. on Monday</strong> ➔ Thời gian</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>5. Despite the high costs</strong> ➔ So sánh nhượng bộ</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>6. on the reimbursement process</strong> <em>(quy trình hoàn tiền)</em> ➔ Đối tượng</div>
            </div>
            <div class="p-2.5 bg-white rounded-xl border border-amber-300 text-amber-950">
              <strong>⚠️ Lưu ý phân biệt "to" có 2 loại:</strong><br>
              1) <code>to + V<sub>o</sub></code> (chỉ mục đích: <em>để làm gì</em>).<br>
              2) Giới từ <code>to + NP / V-ing</code> (chỉ phương hướng/đối tượng: <em>tới, đối với</em> — VD: <em>look forward to V-ing, dedicated to NP</em>).
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_lien_tu_7_quan_he_va_phan_loai",
      category: "gioi_lien_tu",
      categoryLabel: "📕 Giới từ & Liên từ",
      icon: "🔗",
      title: "2. Liên Từ (Conjunctions) - 7 Quan Hệ & Liên Từ Kết Hợp / Tương Quan",
      badge: "Unit 5.3 • Page 106",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <!-- 7 Quan hệ ý nghĩa -->
          <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 space-y-2">
            <h5 class="font-extrabold text-indigo-950 flex items-center gap-1.5">
              <span>🎯</span> <span>7 Quan Hệ Ý Nghĩa Của Liên Từ Trong Câu:</span>
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              <div class="p-2 bg-white rounded-xl border border-indigo-100"><strong>1. Quan hệ thời gian:</strong> Once, when, while, before, after, until, by the time...</div>
              <div class="p-2 bg-white rounded-xl border border-indigo-100"><strong>2. Quan hệ nhân quả:</strong> Because, since, as, now that, for, so, therefore...</div>
              <div class="p-2 bg-white rounded-xl border border-indigo-100"><strong>3. Quan hệ điều kiện:</strong> If, unless, as long as, providing that, otherwise...</div>
              <div class="p-2 bg-white rounded-xl border border-indigo-100"><strong>4. Quan hệ lựa chọn:</strong> Or, nor, either...or, neither...nor, whether...or</div>
              <div class="p-2 bg-white rounded-xl border border-indigo-100"><strong>5. Quan hệ bổ sung:</strong> And, not only...but also, both...and, besides, moreover...</div>
              <div class="p-2 bg-white rounded-xl border border-indigo-100"><strong>6. Quan hệ tương phản:</strong> While, whereas, on the other hand, but...</div>
              <div class="p-2 bg-white rounded-xl border border-indigo-100 sm:col-span-2"><strong>7. Quan hệ nhượng bộ:</strong> Although, even though, though, however, nevertheless, yet...</div>
            </div>
          </div>

          <!-- Liên từ kết hợp (FANBOYS) -->
          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>⚡</span> <span>1. Liên Từ Kết Hợp (FANBOYS):</span>
            </h5>
            <div class="overflow-x-auto rounded-xl border border-slate-200">
              <table class="w-full text-xs text-left border-collapse">
                <thead class="bg-slate-100 text-slate-800 font-bold">
                  <tr>
                    <th class="p-2">Liên từ</th>
                    <th class="p-2">Nghĩa</th>
                    <th class="p-2">Ví dụ bài giảng & Quan hệ</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr>
                    <td class="p-2 font-mono font-bold text-blue-700">for</td>
                    <td class="p-2 font-semibold">vì</td>
                    <td class="p-2">She cannot join the party, <strong>for</strong> her schedule is tight <em>(bận)</em>. <span class="text-indigo-700 font-bold">(Nhân quả)</span></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono font-bold text-blue-700">so</td>
                    <td class="p-2 font-semibold">vì vậy</td>
                    <td class="p-2">He is very hard working, <strong>so</strong> he deserves it. <span class="text-indigo-700 font-bold">(Nhân quả)</span></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono font-bold text-rose-700">but</td>
                    <td class="p-2 font-semibold">nhưng</td>
                    <td class="p-2">He is poor <em>(nghèo)</em> <strong>but</strong> kind-hearted. <span class="text-rose-700 font-bold">(Tương phản)</span></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono font-bold text-rose-700">yet</td>
                    <td class="p-2 font-semibold">nhưng</td>
                    <td class="p-2">He is poor <strong>yet</strong> kind-hearted. <span class="text-rose-700 font-bold">(Tương phản / Nhượng bộ)</span></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono font-bold text-emerald-700">and</td>
                    <td class="p-2 font-semibold">và</td>
                    <td class="p-2">I love cats <strong>and</strong> dogs. <span class="text-emerald-700 font-bold">(Bổ sung)</span></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono font-bold text-amber-700">or</td>
                    <td class="p-2 font-semibold">hoặc</td>
                    <td class="p-2">You can go there by train <strong>or</strong> by airplane. <span class="text-amber-700 font-bold">(Lựa chọn)</span></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-mono font-bold text-amber-700">nor</td>
                    <td class="p-2 font-semibold">cũng không</td>
                    <td class="p-2">You can't go there by train <strong>nor</strong> by airplane. <span class="text-amber-700 font-bold">(Lựa chọn phủ định)</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Liên từ tương quan -->
          <div class="p-3.5 bg-purple-50/70 rounded-2xl border border-purple-200 space-y-2">
            <h5 class="font-extrabold text-purple-950 flex items-center gap-1.5">
              <span>🤝</span> <span>2. Liên Từ Tương Quan (Đi theo cặp song song):</span>
            </h5>
            <div class="space-y-1.5 text-xs">
              <div class="p-2 bg-white rounded-xl border border-purple-100">
                <strong class="text-purple-800 font-mono">not only ... but also</strong> <em>(không chỉ ... mà còn)</em> — <span class="text-emerald-700 font-bold">Bổ sung</span><br>
                <em>I like playing <strong>not only</strong> soccer <strong>but also</strong> volleyball.</em>
              </div>
              <div class="p-2 bg-white rounded-xl border border-purple-100">
                <strong class="text-purple-800 font-mono">both ... and</strong> <em>(cả 2 ... và)</em> — <span class="text-emerald-700 font-bold">Bổ sung</span><br>
                <em><strong>Both</strong> me <strong>and</strong> my friends like trekking.</em>
              </div>
              <div class="p-2 bg-white rounded-xl border border-purple-100">
                <strong class="text-purple-800 font-mono">either ... or</strong> <em>(hoặc là ... hoặc là)</em> — <span class="text-amber-700 font-bold">Lựa chọn</span><br>
                <em>I want to <strong>either</strong> travel to the sea <strong>or</strong> the mountain.</em>
              </div>
              <div class="p-2 bg-white rounded-xl border border-purple-100">
                <strong class="text-purple-800 font-mono">neither ... nor</strong> <em>(không ... cũng không)</em> — <span class="text-amber-700 font-bold">Lựa chọn phủ định</span><br>
                <em>He likes <strong>neither</strong> pizza <strong>nor</strong> chicken.</em>
              </div>
              <div class="p-2 bg-white rounded-xl border border-purple-100">
                <strong class="text-purple-800 font-mono">whether ... or</strong> <em>(liệu ... hay)</em> — <span class="text-amber-700 font-bold">Lựa chọn</span><br>
                <em>I haven't decided <strong>whether</strong> to eat chicken <strong>or</strong> steak for dinner.</em>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_lien_tu_phu_thuoc_trang_tu_lien_ket",
      category: "gioi_lien_tu",
      categoryLabel: "📕 Giới từ & Liên từ",
      icon: "⚖️",
      title: "3. Liên Từ Phụ Thuộc, Trạng Từ Liên Kết & Bẫy Giới Từ vs Liên Từ",
      badge: "Unit 5.3 • Page 107",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <!-- Bẫy kinh điển Part 5 -->
          <div class="p-4 bg-gradient-to-r from-rose-600 to-orange-600 rounded-3xl text-white shadow-md space-y-2">
            <div class="flex items-center gap-2">
              <span class="text-xl">🔥</span>
              <h5 class="font-black text-sm sm:text-base text-white">BẪY PART 5 KINH ĐIỂN: GIỚI TỪ vs LIÊN TỪ vs TRẠNG TỪ LIÊN KẾT</h5>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div class="p-2.5 bg-white/15 rounded-2xl border border-white/20">
                <strong class="text-amber-200 block">1. Giới từ (+ NP / V-ing):</strong>
                Because of, Due to, On account of, Despite, In spite of, During, In case of
              </div>
              <div class="p-2.5 bg-white/15 rounded-2xl border border-white/20">
                <strong class="text-amber-200 block">2. Liên từ (+ Mệnh đề S+V):</strong>
                Because, Since, As, Now that, Although, Even though, While, Unless, Once
              </div>
              <div class="p-2.5 bg-white/15 rounded-2xl border border-white/20">
                <strong class="text-amber-200 block">3. Trạng từ liên kết (. Từ, S+V):</strong>
                Therefore, Thus, Hence, However, Nevertheless, Otherwise, Moreover, Besides
              </div>
            </div>
          </div>

          <!-- Bảng đầy đủ 22 mục từ Page 107 chia theo quan hệ -->
          <div class="space-y-2.5 text-xs">
            <h5 class="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>📚</span> <span>Toàn Bộ Liên Từ Phụ Thuộc & Trạng Từ Liên Kết (Trang 107):</span>
            </h5>

            <!-- Thời gian -->
            <div class="p-3 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1.5">
              <div class="font-extrabold text-blue-950">⏰ 1. Quan hệ Thời gian:</div>
              <ul class="space-y-1 text-slate-700">
                <li>• <strong>Once</strong> <em>(một khi)</em>: <em>Once mom finishes the housework, we can go to the zoo.</em></li>
                <li>• <strong>As soon as</strong> <em>(ngay khi)</em>: <em>As soon as she comes back, we will go right away.</em></li>
                <li>• <strong>Before / After / Until</strong>: <em>right before the train left; after he left; until the sun comes back.</em></li>
                <li>• <strong>While</strong> <em>(trong khi)</em>: <em>While I was in Korea, I ate a lot of kimchi.</em></li>
                <li>• <strong>By the time</strong> <em>(vào lúc)</em>: <em>By the time the party was over, a lot of people had left.</em></li>
                <li>• <strong>Since</strong> <em>(từ khi)</em>: <em>We've been friends since three.</em></li>
                <li>• <strong>As</strong> <em>(khi)</em>: <em>Someone rang the doorbell as I was in the kitchen.</em></li>
              </ul>
            </div>

            <!-- Nhân quả -->
            <div class="p-3 bg-indigo-50/70 rounded-2xl border border-indigo-200 space-y-1.5">
              <div class="font-extrabold text-indigo-950">💡 2. Quan hệ Nhân - Quả:</div>
              <ul class="space-y-1 text-slate-700">
                <li>• <strong>Now that</strong> <em>(bây giờ thì / bởi vì bây giờ)</em>: <em>Now that I am over 18 years old, I could donate blood.</em></li>
                <li>• <strong>Because / since / as</strong> <em>(bởi vì)</em>: <em>Because/since/as he is young, he is not allowed to go alone.</em></li>
                <li>• <strong>Therefore / thus / hence</strong> <em>(vì vậy)</em>: <em>I got up late, therefore/thus/hence I was late for school.</em></li>
              </ul>
            </div>

            <!-- Nhượng bộ & Tương phản -->
            <div class="p-3 bg-rose-50/70 rounded-2xl border border-rose-200 space-y-1.5">
              <div class="font-extrabold text-rose-950">⚖️ 3. Quan hệ Nhượng bộ & Tương phản:</div>
              <ul class="space-y-1 text-slate-700">
                <li>• <strong>Although / Even though / Though</strong> <em>(mặc dù)</em>: <em>Although he was sick, he didn't skip a lesson.</em></li>
                <li>• <strong>Nevertheless / However</strong> <em>(tuy nhiên)</em>: <em>He is not so tall. Nevertheless/However, he is still a great player.</em></li>
                <li>• <strong>While / whereas</strong> <em>(trong khi - tương phản)</em>: <em>Many people like the summer, while/whereas others do not.</em></li>
                <li>• <strong>On the other hand</strong> <em>(mặt khác)</em>: <em>I like summer. On the other hand, I love wearing big coats...</em></li>
              </ul>
            </div>

            <!-- Điều kiện -->
            <div class="p-3 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-1.5">
              <div class="font-extrabold text-amber-950">🛡️ 4. Quan hệ Điều kiện:</div>
              <ul class="space-y-1 text-slate-700">
                <li>• <strong>Otherwise</strong> <em>(nếu không thì)</em>: <em>You must find the ticket... Otherwise, you cannot enter.</em></li>
                <li>• <strong>Unless</strong> <em>(nếu không / trừ khi = If ... not)</em>: <em>You cannot go out unless you finish all the homework.</em></li>
                <li>• <strong>As long as / Providing that / Provided that / If</strong> <em>(miễn là / nếu)</em>: <em>As long as you go there on time...</em></li>
              </ul>
            </div>

            <!-- Bổ sung -->
            <div class="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-1.5">
              <div class="font-extrabold text-emerald-950">➕ 5. Quan hệ Bổ sung (Thêm ý):</div>
              <ul class="space-y-1 text-slate-700">
                <li>• <strong>Besides</strong> <em>(bên cạnh đó)</em>: <em>Besides, we must pay attention to physical exercises.</em></li>
                <li>• <strong>Moreover</strong> <em>(hơn thế nữa)</em>: <em>He stole two watches. Moreover, he broke the window.</em></li>
                <li>• <strong>Furthermore</strong> <em>(hơn thế nữa)</em>: <em>Furthermore, he had not even contacted her.</em></li>
              </ul>
            </div>
          </div>
        </div>
      `
    }
,
    {
      id: "topic_phrasal_verbs_collocations_5_3",
      category: "gioi_lien_tu",
      categoryLabel: "📕 Giới từ & Liên từ",
      icon: "🔥",
      title: "4. Phrasal Verbs vs Verb+Prep & Cụm Tuân Thủ Hay Thi (5.3)",
      badge: "Unit 5.3 • Page 104-105",
      contentHtml: `
        <div class="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1.5">
              <h5 class="font-extrabold text-blue-950">1. Phrasal Verb (Đổi nghĩa hoàn toàn):</h5>
              <ul class="space-y-1">
                <li>• <strong>look into</strong> the issue: <em>xem xét, điều tra</em></li>
                <li>• <strong>carry out</strong> the strategy: <em>thực hiện, tiến hành</em></li>
                <li>• <strong>put off</strong> the meeting: <em>trì hoãn</em></li>
                <li>• <strong>run into</strong> problems: <em>gặp phải (vấn đề)</em></li>
                <li>• <strong>turn down</strong> the offer: <em>từ chối</em></li>
                <li>• <strong>look over</strong> the proposal: <em>xem qua, kiểm tra sơ</em></li>
              </ul>
            </div>
            <div class="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-1.5">
              <h5 class="font-extrabold text-emerald-950">2. Verb + Preposition (Giữ nghĩa gốc):</h5>
              <ul class="space-y-1">
                <li>• <strong>look at</strong> the report: <em>nhìn vào, xem</em></li>
                <li>• <strong>contribute to</strong> the campaign: <em>đóng góp vào</em></li>
                <li>• <strong>apply for</strong> the position: <em>ứng tuyển vào</em></li>
                <li>• <strong>invest in</strong> new equipment: <em>đầu tư vào</em></li>
                <li>• <strong>agree with</strong> the proposal: <em>đồng ý với</em></li>
              </ul>
            </div>
          </div>

          <div class="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2 text-xs">
            <h5 class="font-extrabold text-amber-950">🏆 Cụm Từ Kinh Điển Hay Ra Trắc Nghiệm (Exercise 06 & 07):</h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>adhere to / abide by / comply with</strong> = <em>tuân theo</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>deal with</strong> = <em>xử lý, giải quyết</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>on behalf of</strong> = <em>thay mặt cho</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>prior to</strong> = <em>trước khi</em> (thời gian)</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>in light of</strong> = <em>xét đến, bởi vì</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>throughout</strong> = <em>trong suốt, trên khắp</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>ahead of schedule</strong> = <em>trước tiến độ</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100">• <strong>such as</strong> = <em>chẳng hạn như</em> | <strong>via</strong> = <em>thông qua</em></div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_5_4_dong_tu_hoa_hop",
      category: "dong_tu_thi",
      categoryLabel: "⏳ Động từ & Thì (5.4)",
      icon: "⚙️",
      title: "1. Nhận Biết Động Từ, V Chính vs V Phụ & Sự Hòa Hợp Chủ Ngữ - Động Từ",
      badge: "Unit 5.4 • Page 111-112",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-1.5">
              <h5 class="font-extrabold text-blue-950">1. Đuôi Động Từ & Phân biệt V chính / V phụ:</h5>
              <p><strong>5 đuôi V hay gặp:</strong> <code>-ize, -ise, -ate, -en, -ify</code> <em>(implement, consult, approve, distribute, negotiate...)</em>.</p>
              <div class="p-2 bg-white rounded-xl border border-blue-100">
                • <strong>V chính (chia thì / MV):</strong> <code>Vo, Vs/es, Ved/2, will/can/should + Vo, am/is/are + Ving...</code><br>
                • <strong>V phụ (KHÔNG làm V chính):</strong> <code>to Vo, V-ing (đứng 1 mình), V3/ed (rút gọn)</code>.
              </div>
            </div>
            <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 space-y-1.5">
              <h5 class="font-extrabold text-indigo-950">2. Cụm Danh Từ Dài Chia Động Từ Theo Từ Nào?</h5>
              <div class="p-2.5 bg-white rounded-xl border border-indigo-200 font-mono font-black text-indigo-900 text-center">
                A + giới từ + B ➔ CHIA THEO CHỦ NGỮ A
              </div>
              <p class="text-[11px] text-slate-600">VD: <em>The quality <strong>of</strong> these products <strong>is</strong> good.</em> (chia theo <em>quality</em>, không theo <em>products</em>).</p>
            </div>
          </div>

          <!-- 7 trường hợp chia Vs -->
          <div class="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2 text-xs">
            <h5 class="font-extrabold text-amber-950">⭐ 7 Trường Hợp Chủ Ngữ LUÔN Chia Động Từ SỐ ÍT (V<sub>s/es</sub>, is, was, has):</h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>1. Each / Every</strong> (+ N)</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>2. Đại từ bất định:</strong> <em>anyone, everything, someone...</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>3. Danh từ riêng:</strong> tên môn học (<em>mathematics</em>), bệnh, tổ chức, quốc gia, phim...</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>4. Khoảng cách, thời gian, tiền bạc</strong> <em>(5 dollars is...)</em></div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>5. Mệnh đề danh từ:</strong> <code>That + S + V</code> làm chủ ngữ</div>
              <div class="p-2 bg-white rounded-xl border border-amber-100"><strong>6. Danh động từ:</strong> <code>V-ing</code> làm chủ ngữ</div>
              <div class="p-2 bg-white rounded-xl border border-amber-200 sm:col-span-2 bg-emerald-50/50">
                <strong>7. Bẫy kinh điển:</strong> <code><strong>The</strong> number of + N<sub>s</sub> ➔ <strong>V<sub>ít</sub></strong></code> &nbsp;|&nbsp; Ngược lại: <code><strong>A</strong> number of + N<sub>s</sub> ➔ <strong>V<sub>nhiều</sub></strong></code>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_5_4_12_thi_bi_dong_gia_dinh",
      category: "dong_tu_thi",
      categoryLabel: "⏳ Động từ & Thì (5.4)",
      icon: "⏳",
      title: "2. Bảng 9 Thì Chủ Động / Bị Động, Mệnh Đề Thời Gian & Thể Giả Định",
      badge: "Unit 5.4 • Page 112-114",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <!-- Bảng 9 thì Chủ động vs Bị động -->
          <div class="p-3.5 bg-white rounded-2xl border border-slate-200 space-y-2">
            <h5 class="font-extrabold text-slate-900">📋 Bảng Tổng Hợp 9 Thì & Công Thức Bị Động (<code>Be + V3/ed</code>):</h5>
            <div class="overflow-x-auto rounded-xl border border-slate-200">
              <table class="w-full text-[11px] sm:text-xs text-left border-collapse">
                <thead class="bg-slate-100 text-slate-800 font-bold">
                  <tr>
                    <th class="p-2">Mốc thời gian</th>
                    <th class="p-2">Đơn (V)</th>
                    <th class="p-2">Tiếp diễn (be + Ving)</th>
                    <th class="p-2">Hoàn thành (have + V3/ed)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr>
                    <td class="p-2 font-bold text-blue-900 bg-blue-50/50">Hiện tại<br><span class="text-[10px] font-normal text-slate-500">every, always / now / since, recently</span></td>
                    <td class="p-2">• CĐ: <code>Vs/es / Vo</code><br>• BĐ: <strong class="text-rose-700">am/is/are + V3/ed</strong></td>
                    <td class="p-2">• CĐ: <code>am/is/are + Ving</code><br>• BĐ: <strong class="text-rose-700">am/is/are + being + V3/ed</strong></td>
                    <td class="p-2">• CĐ: <code>have/has + V3/ed</code><br>• BĐ: <strong class="text-rose-700">have/has + been + V3/ed</strong></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-bold text-amber-900 bg-amber-50/50">Quá khứ<br><span class="text-[10px] font-normal text-slate-500">last, ago / đang xảy ra chen vào / before, after, by</span></td>
                    <td class="p-2">• CĐ: <code>V2/ed</code><br>• BĐ: <strong class="text-rose-700">was/were + V3/ed</strong></td>
                    <td class="p-2">• CĐ: <code>was/were + Ving</code><br>• BĐ: <strong class="text-rose-700">was/were + being + V3/ed</strong></td>
                    <td class="p-2">• CĐ: <code>had + V3/ed</code><br>• BĐ: <strong class="text-rose-700">had + been + V3/ed</strong></td>
                  </tr>
                  <tr>
                    <td class="p-2 font-bold text-emerald-900 bg-emerald-50/50">Tương lai<br><span class="text-[10px] font-normal text-slate-500">next, tomorrow / before, after, by + mốc TL</span></td>
                    <td class="p-2">• CĐ: <code>will + Vo</code><br>• BĐ: <strong class="text-rose-700">will + be + V3/ed</strong><br><span class="text-[10px] text-slate-500">(MV + be + V3/ed)</span></td>
                    <td class="p-2">• CĐ: <code>will + be + Ving</code><br>• BĐ: <strong class="text-rose-700">will + be + being + V3/ed</strong></td>
                    <td class="p-2">• CĐ: <code>will + have + V3/ed</code><br>• BĐ: <strong class="text-rose-700">will + have + been + V3/ed</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 2 Bẫy lớn -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 space-y-1.5">
              <h5 class="font-extrabold text-indigo-950">⚠️ Lưu ý 1: Mệnh đề thời gian tương lai</h5>
              <p>Sau <code>when, while, before, after, as soon as, until</code> nói về tương lai: <strong>KHÔNG chia will</strong> mà chia <strong>Hiện tại đơn</strong>!</p>
              <p class="p-2 bg-white rounded-xl border border-indigo-100 italic">We will leave when he <strong>arrives</strong> (❌ will arrive).</p>
              <p class="text-[11px] text-slate-600">Ngoài ra, <em>Hiện tại tiếp diễn</em> có thể chỉ kế hoạch tương lai gần (<em>They are leaving tomorrow</em>).</p>
            </div>

            <div class="p-3.5 bg-rose-50/80 rounded-2xl border border-rose-200 space-y-1.5">
              <h5 class="font-extrabold text-rose-950">🔥 Lưu ý 2: Thể Giả Định (Khuyên / Yêu cầu)</h5>
              <p>Gặp các từ sau + <code>that</code> ➔ Động từ luôn ở dạng <strong>(should) + V<sub>o</sub> / be</strong> (Bỏ -s, bỏ is/will):</p>
              <div class="p-2 bg-white rounded-xl border border-rose-200 font-semibold text-rose-900">
                insist, advise, require, ask, request, recommend, suggest, important, necessary + that + S + <strong>V<sub>o</sub> / be</strong>
              </div>
              <p class="text-[11px] italic">VD: It is critical that your password <strong>be</strong> changed. / Doctors recommend that a person <strong>exercise</strong> regularly.</p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_5_5_menh_de_phan_tu",
      category: "menh_de_5_5",
      categoryLabel: "🔀 Quan hệ & Rút gọn (5.5)",
      icon: "✂️",
      title: "1. Rút Gọn Mệnh Đề Phân Từ (Participle Clauses)",
      badge: "Unit 5.5 • Page 115-116",
      contentHtml: `
        <div class="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-1.5 text-xs">
            <h5 class="font-extrabold text-blue-950">📌 Điều kiện để rút gọn chủ ngữ 2 mệnh đề:</h5>
            <p>1) Câu có từ <strong>2 mệnh đề trở lên</strong> &nbsp;|&nbsp; 2) Các mệnh đề phải <strong>CÙNG CHỦ NGỮ</strong> (Nếu khác chủ ngữ thì <strong>KHÔNG rút gọn được</strong>, VD: <em>After the package was delivered, the customer signed...</em> ❌ không rút gọn).</p>
          </div>

          <div class="overflow-x-auto rounded-2xl border border-slate-200">
            <table class="w-full text-xs text-left border-collapse bg-white">
              <thead class="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th class="p-2.5">Dạng mệnh đề</th>
                  <th class="p-2.5">Cách rút gọn (Bỏ S)</th>
                  <th class="p-2.5">Ví dụ chuẩn bài giảng</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr>
                  <td class="p-2.5 font-bold text-blue-800 bg-blue-50/30">Chủ động</td>
                  <td class="p-2.5 font-mono font-bold">V ➔ V<sub>ing</sub></td>
                  <td class="p-2.5">Since <s>he arrived</s> late, the employee missed...<br>➔ <em>Since <strong>arriving</strong> late, the employee missed...</em></td>
                </tr>
                <tr>
                  <td class="p-2.5 font-bold text-rose-800 bg-rose-50/30">Bị động</td>
                  <td class="p-2.5 font-mono font-bold">Be V<sub>3/ed</sub> ➔ V<sub>3/ed</sub></td>
                  <td class="p-2.5">Because <s>the IT technician was</s> frustrated...<br>➔ <em>Because <strong>frustrated</strong> by the software update...</em></td>
                </tr>
                <tr>
                  <td class="p-2.5 font-bold text-emerald-800 bg-emerald-50/30">Miêu tả (với 'be')</td>
                  <td class="p-2.5 font-mono font-bold">Be Adj ➔ Adj</td>
                  <td class="p-2.5">Although <s>the staff members were</s> tired...<br>➔ <em>Although <strong>tired</strong> from working overtime...</em></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      id: "topic_5_5_menh_de_quan_he",
      category: "menh_de_5_5",
      categoryLabel: "🔀 Quan hệ & Rút gọn (5.5)",
      icon: "🔗",
      title: "2. Mệnh Đề Quan Hệ, Bẫy Cấm 'That' & Rút Gọn MĐQH",
      badge: "Unit 5.5 • Page 117-121",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="overflow-x-auto rounded-2xl border border-slate-200">
            <table class="w-full text-xs text-left border-collapse bg-white">
              <thead class="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th class="p-2">Thay thế cho</th>
                  <th class="p-2">Làm Chủ ngữ (S)</th>
                  <th class="p-2">Làm Tân ngữ (O)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr>
                  <td class="p-2 font-bold">N<sub>vật</sub></td>
                  <td class="p-2"><code>Which / That + V</code></td>
                  <td class="p-2"><code>Which / That + S + V</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold">N<sub>người</sub></td>
                  <td class="p-2"><code>Who / That + V</code></td>
                  <td class="p-2"><code>Whom / That + S + V</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-purple-800">Sở hữu</td>
                  <td class="p-2" colspan="2"><code>Whose + N + V</code> hoặc <code>Whose + N + S + V</code> <em>(The restaurant whose door is red...)</em></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-indigo-800">Trạng từ QH</td>
                  <td class="p-2" colspan="2">• <code>When</code> (= on/in which) + S + V (thời gian)<br>• <code>Where</code> (= at/in which) + S + V (nơi chốn)<br>• <code>Why</code> (= for which) + S + V (lý do)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 bg-rose-50/80 rounded-2xl border border-rose-200 space-y-1.5">
              <h5 class="font-extrabold text-rose-950">🚫 2 Trường Hợp CẤM Dùng "THAT":</h5>
              <p><strong>1. Sau Giới từ:</strong> <em>The café at <strong>which</strong> we meet</em> ✅ (<s>at that</s> ❌)</p>
              <p><strong>2. Sau dấu phẩy ",":</strong> <em>The CEO, <strong>who</strong> has 20 years...</em> ✅ (<s>, that</s> ❌)</p>
            </div>
            <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 space-y-1.5">
              <h5 class="font-extrabold text-indigo-950">🧩 Đại Từ Quan Hệ Kép (Page 119):</h5>
              <p>• <code>Whatever / Whichever</code> = <em>Anything which</em></p>
              <p>• <code>What</code> = <em>The thing which</em> &nbsp;|&nbsp; <code>Whoever</code> = <em>Any person who</em></p>
              <p>• <code>Whenever</code> = <em>Any time when</em> &nbsp;|&nbsp; <code>Wherever</code> = <em>Any place where</em></p>
            </div>
          </div>

          <div class="p-3.5 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-1.5 text-xs">
            <h5 class="font-extrabold text-emerald-950">✂️ Rút Gọn Mệnh Đề Quan Hệ (Page 120):</h5>
            <p>• <strong>Chủ động</strong> (bỏ ĐTQH, đổi V): ➔ <strong>V<sub>ing</sub></strong> (<em>The restaurant serving Italian food...</em>)</p>
            <p>• <strong>Bị động</strong> (bỏ ĐTQH + be): ➔ <strong>V<sub>3/ed</sub></strong> (<em>The woman promoted to manager...</em>)</p>
            <p>• <strong>Miêu tả</strong> (bỏ ĐTQH + be): ➔ <strong>Adj</strong> (<em>The restaurant busy at the moment...</em>)</p>
            <p>• <strong>Tân ngữ</strong> (ĐTQH thay cho O): ➔ <strong>Bỏ ĐTQH luôn</strong> (<em>The feedback [which] the customers provided...</em>)</p>
          </div>
        </div>
      `
    },
    {
      id: "topic_5_6_so_sanh",
      category: "so_sanh_dk",
      categoryLabel: "⚖️ So sánh, ĐK & Mẹo (5.6)",
      icon: "📊",
      title: "1. Toàn Bộ So Sánh, Bẫy Nhấn Mạnh & 7 Cụm So Sánh Hay Thi (5.6)",
      badge: "Unit 5.6 • Page 122-125",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="overflow-x-auto rounded-2xl border border-slate-200">
            <table class="w-full text-xs text-left border-collapse bg-white">
              <thead class="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th class="p-2">Dạng</th>
                  <th class="p-2">Công thức chuẩn</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr>
                  <td class="p-2 font-bold text-blue-900">So sánh hơn</td>
                  <td class="p-2">• Ngắn: <code>(+ much/far/even) + Adj/Adv-er + than</code><br>• Dài: <code>(+ much/far/even) + more Adj/Adv + than</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-indigo-900">So sánh nhất</td>
                  <td class="p-2"><code>the Adj/Adv-est</code> hoặc <code>the most Adj/Adv (+ N)</code><br><em>*Mẹo nhấn mạnh nhất:</em> <code>the very best</code> (Rất hay bẫy!)</td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-emerald-900">So sánh bằng / kém</td>
                  <td class="p-2">• Bằng: <code>(+ twice/three times) + as Adj/Adv as</code><br>• Kém: <code>(+ much/far/even) + less Adj/Adv + than</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-purple-900">Đồng tiến / Lũy tiến</td>
                  <td class="p-2">• <strong>Càng... càng:</strong> <code>The + SS hơn + S+V, the + SS hơn + S+V</code><br>• <strong>Ngày càng:</strong> <code>harder and harder / more and more effectively</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-rose-50/80 rounded-2xl border border-rose-200 space-y-1">
              <h5 class="font-extrabold text-rose-950">⚠️ Bẫy Hay Sai Trong Trắc Nghiệm:</h5>
              <p>1. <strong>Nhấn mạnh so sánh hơn:</strong> Dùng <code>much / far / even</code> (❌ KHÔNG dùng <code>very</code> hay <code>more</code> trước từ đã chia hơn như <em>higher</em>).</p>
              <p>2. <strong>So sánh giữa 2 vật (Of the two...):</strong> Dùng <code>the + SS hơn</code> (VD: <em>the more exciting game</em>) chứ KHÔNG dùng <em>the most</em>.</p>
              <p>3. <strong>Bất quy tắc:</strong> <code>good/well → better/best</code>, <code>bad/badly → worse/worst</code>, <code>many/much → more/most</code>, <code>little → less/least</code>.</p>
            </div>
            <div class="p-3 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-1">
              <h5 class="font-extrabold text-amber-950">🏆 7 Cụm Từ So Sánh Bắt Buộc Thuộc (P.125):</h5>
              <p>• <strong>no longer</strong>: <em>không còn ... nữa</em></p>
              <p>• <strong>A rather than B</strong>: <em>A thay vì B</em></p>
              <p>• <strong>no later than</strong>: <em>không muộn hơn</em> | <strong>at the latest</strong>: <em>muộn nhất là</em></p>
              <p>• <strong>at least</strong>: <em>ít nhất là</em> | <strong>the same ... as</strong>: <em>giống như</em></p>
              <p>• <strong>as soon as possible</strong>: <em>càng sớm càng tốt</em></p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "topic_5_6_cau_dieu_kien",
      category: "so_sanh_dk",
      categoryLabel: "⚖️ So sánh, ĐK & Mẹo (5.6)",
      icon: "🔀",
      title: "2. Câu Điều Kiện (Loại 0, 1, 2, 3, Hỗn Hợp) & Đảo Ngữ (5.6)",
      badge: "Unit 5.6 • Page 126-127",
      contentHtml: `
        <div class="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="overflow-x-auto rounded-2xl border border-slate-200">
            <table class="w-full text-[11px] sm:text-xs text-left border-collapse bg-white">
              <thead class="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th class="p-2">Loại ĐK</th>
                  <th class="p-2">If-clause (Thường / <span class="text-indigo-700">Đảo ngữ</span>)</th>
                  <th class="p-2">Main clause</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr>
                  <td class="p-2 font-bold">Zero (Hiển nhiên)</td>
                  <td class="p-2">• <code>If S + Vs/es/0</code><br>• <strong class="text-indigo-700">Should S + Vo</strong></td>
                  <td class="p-2"><code>S + Vs/es/0</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-blue-900">Loại 1 (Có thật HT/TL)</td>
                  <td class="p-2">• <code>If S + Vs/es/0</code><br>• <strong class="text-indigo-700">Should S + Vo</strong> <em>(Should it rain...)</em></td>
                  <td class="p-2"><code>S + will + Vo</code><br><span class="text-[10px] text-slate-500">(hoặc câu mệnh lệnh: contact us...)</span></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-amber-900">Loại 2 (Trái HT)</td>
                  <td class="p-2">• <code>If S + V2 / were</code><br>• <strong class="text-indigo-700">Were S + to Vo</strong> / <strong class="text-indigo-700">Were S + miêu tả</strong></td>
                  <td class="p-2"><code>S + would + Vo</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-rose-900">Loại 3 (Trái QK)</td>
                  <td class="p-2">• <code>If S + had + V3</code><br>• <strong class="text-indigo-700">Had S + V3</strong></td>
                  <td class="p-2"><code>S + would have + V3</code></td>
                </tr>
                <tr>
                  <td class="p-2 font-bold text-purple-900">Hỗn hợp (QK ➔ HT)</td>
                  <td class="p-2">• <code>If S + had + V3</code> / <strong class="text-indigo-700">Had S + V3</strong></td>
                  <td class="p-2"><code>S + would + Vo (... now)</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-xs space-y-1">
            <h5 class="font-extrabold text-emerald-950">📌 Cụm Từ Điều Kiện Thay Thế (Page 127):</h5>
            <p>• <strong>Unless = If ... not</strong> <em>(nếu không / trừ khi)</em>: <em>Unless the budget is approved = If the budget is not approved...</em></p>
            <p>• <strong>Without = If there be no</strong> <em>(nếu không có)</em>: <em>Without water, life wouldn't exist = If there were no water...</em></p>
          </div>
        </div>
      `
    },
    {
      id: "topic_phu_luc_2_3_meo_trac_nghiem",
      category: "so_sanh_dk",
      categoryLabel: "⚖️ So sánh, ĐK & Mẹo (5.6)",
      icon: "🎯",
      title: "3. Phụ Lục 2 & 3: Quy Trình Giải Nhanh Trắc Nghiệm Từ Loại & Động Từ",
      badge: "Phụ lục 2 & 3 • Page 133, 139",
      contentHtml: `
        <div class="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-1.5 text-xs">
            <h5 class="font-extrabold text-blue-950">🔎 PHỤ LỤC 2: Bài Tập Từ Loại (4 đáp án cùng gốc khác đuôi)</h5>
            <p><strong>Bước 1:</strong> Khoanh vùng chứa <code>___</code> (nhìn ra trước & sau gặp giới từ, liên từ, dấu phẩy, V chia thì... thì dừng lại; gặp mạo từ/TTSH thì ôm vào trong cụm).</p>
            <p><strong>Bước 2:</strong> Xét cấu trúc cụm cần điền là N, Adj, hay Adv (nhớ: <code>be + Adv + Adj/Ving/V3ed</code>; <code>MT/TTSH + Adj + N</code>).</p>
            <p><strong>Bước 3:</strong> Dịch nhanh nếu có 2 đáp án cùng từ loại (vd: 2 danh từ chỉ người vs vật).</p>
          </div>

          <div class="p-3.5 bg-indigo-50/80 rounded-2xl border border-indigo-200 space-y-2 text-xs">
            <h5 class="font-extrabold text-indigo-950">⚡ PHỤ LỤC 3: Bài Tập Động Từ (4 đáp án chia Vo, to Vo, Ving, V2/ed, V3/ed)</h5>
            <div class="p-2 bg-white rounded-xl border border-indigo-200 font-bold text-center text-indigo-900">
              LUÔN HỎI: Mệnh đề chứa "___" ĐÃ CÓ V CHÍNH (V thì / MV) CHƯA?
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div class="p-2.5 bg-white rounded-xl border border-indigo-100 space-y-1">
                <strong class="text-rose-700 block">TH1: CHƯA có V chính</strong>
                <p>1. Loại đáp án là V phụ (<code>to V, Ving, V3/ed</code>).</p>
                <p>2. Xác định S là số ít hay số nhiều.</p>
                <p>3. Chia thì dựa theo dấu hiệu thời gian / điều kiện.</p>
                <p>4. Xét Chủ động (có NP / to V ngay sau) vs Bị động (không có NP sau & là V ngoại).</p>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-indigo-100 space-y-1">
                <strong class="text-emerald-700 block">TH2: ĐÃ CÓ V chính rồi</strong>
                <p>1. Loại ngay các đáp án V chia thì (<code>Vs/es, V2/ed, will...</code>).</p>
                <p>2. Xét xem cần Rút gọn MĐQH (<code>V-ing</code> chủ động / <code>V3/ed</code> bị động) hay áp dụng cấu trúc từ loại / <code>to V</code>.</p>
                <p>3. Dịch lại mối quan hệ S & V để chốt.</p>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ],

  // 2. BỘ CÂU HỎI LUYỆN GÕ PHẢN XẠ (20 CÂU CỐT LÕI)
  practiceQuestions: [
    {
      id: "gq_1",
      category: "dong_danh_tu",
      topic: "3 Mẫu câu đơn",
      question: "Nêu công thức của mẫu câu đơn số 1 (dùng để kể về hành động của bản thân chủ thể)?",
      correctAnswer: "S + V nội",
      acceptableAnswers: [
        "S + V nội", "S + V noi", "s + v noi", "s+v noi", "s + vnội", "s+vnoi", "S + V_nội", "s + v_noi", "S+Vnoi"
      ],
      hint: "Bắt đầu bằng S, tiếp theo là V dành cho hành động của chủ thể (không có tân ngữ O)",
      explanation: "Mẫu câu đơn số 1 là S + V_nội. Ví dụ: I sleep / An employee interprets."
    },
    {
      id: "gq_2",
      category: "dong_danh_tu",
      topic: "3 Mẫu câu đơn",
      question: "Nêu công thức của mẫu câu đơn số 2 (hành động tác động lên đối tượng khác)?",
      correctAnswer: "S + V ngoại + O",
      acceptableAnswers: [
        "S + V ngoại + O", "S + V ngoai + O", "s + v ngoai + o", "s+v ngoai+o", "s + vngoại + o", "s + v_ngoại + o", "S+Vngoai+O"
      ],
      hint: "Chủ ngữ (S) thực hiện hành động (V_ngoại) tác động lên Tân ngữ (O)",
      explanation: "Mẫu câu đơn số 2 là S + V_ngoại + O. Ví dụ: My mother made a cake / The staff evaluates the report."
    },
    {
      id: "gq_3",
      category: "dong_danh_tu",
      topic: "3 Mẫu câu đơn",
      question: "Nêu công thức của mẫu câu đơn số 3 (dùng để miêu tả đặc điểm hoặc danh tính)?",
      correctAnswer: "S + V linking + phần miêu tả",
      acceptableAnswers: [
        "S + V linking + phần miêu tả", "S + V linking + phan mieu ta", "s + v linking + phan mieu ta", "S + V_linking + phan mieu ta", "S + V linking + miêu tả", "S + V linking + mieu ta", "S + V linking + Adj", "S + V linking + N"
      ],
      hint: "Gồm Chủ ngữ (S) + Động từ nối (V_linking) + Thành phần miêu tả (Adj hoặc N)",
      explanation: "Mẫu câu đơn số 3 là S + V_linking + Phần miêu tả. Ví dụ: The girl is attractive / The document is a report."
    },
    {
      id: "gq_4",
      category: "dong_danh_tu",
      topic: "Nội/Ngoại động từ",
      question: "Submit (nộp) là nội động từ hay ngoại động từ?",
      correctAnswer: "ngoại động từ",
      acceptableAnswers: [
        "ngoại động từ", "ngoai dong tu", "V ngoại", "V ngoai", "ngoại", "ngoai", "transitive"
      ],
      hint: "Có thể nói 'được nộp' (submit a report)",
      explanation: "Submit là ngoại động từ vì luôn cần tân ngữ đi sau (submit a report, submit an application)."
    },
    {
      id: "gq_5",
      category: "dong_danh_tu",
      topic: "Nội/Ngoại động từ",
      question: "Happen (xảy ra) là nội động từ hay ngoại động từ?",
      correctAnswer: "nội động từ",
      acceptableAnswers: [
        "nội động từ", "noi dong tu", "V nội", "V noi", "nội", "noi", "intransitive"
      ],
      hint: "Hành động tự xảy ra, không có tân ngữ và không có dạng bị động",
      explanation: "Happen là nội động từ. Ví dụ: An accident happened."
    },
    {
      id: "gq_6",
      category: "dong_danh_tu",
      topic: "Cụm V + O",
      question: "Điền tân ngữ thương mại thích hợp: Submit a ... (nộp báo cáo)?",
      correctAnswer: "report",
      acceptableAnswers: [
        "report", "a report", "báo cáo", "bao cao"
      ],
      hint: "Từ tiếng Anh bắt đầu bằng chữ 'r' có nghĩa là bản báo cáo",
      explanation: "Cụm chuẩn TOEIC: Submit a report (nộp báo cáo)."
    },
    {
      id: "gq_7",
      category: "dong_danh_tu",
      topic: "Cụm V + O",
      question: "Điền tân ngữ thương mại thích hợp: Approve the ... (phê duyệt đề xuất)?",
      correctAnswer: "proposal",
      acceptableAnswers: [
        "proposal", "the proposal", "bản đề xuất", "de xuat"
      ],
      hint: "Danh từ đặc biệt đuôi -al có nghĩa là bản đề xuất",
      explanation: "Cụm chuẩn: Approve the proposal (phê duyệt bản đề xuất)."
    },
    {
      id: "gq_8",
      category: "dong_danh_tu",
      topic: "Cụm V + O",
      question: "Điền tân ngữ thương mại thích hợp: Launch a ... (tung ra chiến dịch)?",
      correctAnswer: "campaign",
      acceptableAnswers: [
        "campaign", "a campaign", "chiến dịch", "chien dich"
      ],
      hint: "Từ tiếng Anh bắt đầu bằng chữ 'c' nghĩa là chiến dịch quảng cáo",
      explanation: "Cụm chuẩn: Launch a campaign (khởi động chiến dịch) hoặc Launch a new product (ra mắt sản phẩm mới)."
    },
    {
      id: "gq_9",
      category: "dong_danh_tu",
      topic: "Đuôi danh từ",
      question: "Kể ít nhất 3 đuôi danh từ chỉ NGƯỜI thông dụng (ví dụ: -er, -or, ...)?",
      correctAnswer: "-er, -or, -ee",
      acceptableAnswers: [
        "-er, -or, -ee", "-er -or -ee", "er or ee", "-ee, -er, -or", "-ant, -ist, -ian", "er, or, ee", "-er, -ee, -or", "-or, -er, -ee"
      ],
      hint: "Ví dụ trong manager, instructor, employee...",
      explanation: "7 đuôi chỉ người gồm: -ee, -er, -or, -ant, -ist, -yst, -ian."
    },
    {
      id: "gq_10",
      category: "dong_danh_tu",
      topic: "Đuôi danh từ",
      question: "Kể ít nhất 3 đuôi danh từ chỉ VẬT/SỰ VIỆC thông dụng (ví dụ: -ion, -ment, ...)?",
      correctAnswer: "-ion, -ment, -ness",
      acceptableAnswers: [
        "-ion, -ment, -ness", "-ion -ment -ness", "ion ment ness", "-ion, -ment, -ity", "-ment, -ion, -ness", "ion, ment, ness"
      ],
      hint: "Ví dụ trong decision, equipment, business...",
      explanation: "7 đuôi chỉ vật gồm: -ion, -ment, -ness, -sis, -ce, -ity, -ism."
    },
    {
      id: "gq_11",
      category: "dong_danh_tu",
      topic: "Bẫy đuôi -al",
      question: "Kể 3 danh từ có đuôi -al đặc biệt (hay bị nhầm là tính từ)?",
      correctAnswer: "proposal, approval, renewal",
      acceptableAnswers: [
        "proposal, approval, renewal", "proposal approval renewal", "proposal, approval, arrival", "proposal, renewal, approval", "proposal, approval"
      ],
      hint: "Bản đề xuất (p...), sự phê duyệt (a...), sự gia hạn (r...)",
      explanation: "Các danh từ đuôi -al đặc biệt: proposal, approval, renewal, arrival, denial, disposal."
    },
    {
      id: "gq_12",
      category: "dong_danh_tu",
      topic: "Bẫy đuôi -ive",
      question: "Representative (đuôi -ive) là loại từ gì?",
      correctAnswer: "danh từ và tính từ",
      acceptableAnswers: [
        "danh từ và tính từ", "danh tu va tinh tu", "N và Adj", "N va Adj", "vừa N vừa Adj", "vua N vua Adj", "danh từ", "danh tu"
      ],
      hint: "Nghĩa là người đại diện (N) hoặc mang tính đại diện (Adj)",
      explanation: "Representative vừa là Danh từ (người đại diện), vừa là Tính từ (mang tính đại diện)."
    },
    {
      id: "gq_13",
      category: "dong_danh_tu",
      topic: "Cụm danh từ",
      question: "Nêu công thức đầy đủ của Cụm danh từ (Noun Phrase)?",
      correctAnswer: "MT/TTSH + ADV + ADJ + N",
      acceptableAnswers: [
        "MT/TTSH + ADV + ADJ + N", "MT + ADV + ADJ + N", "TTSH + ADV + ADJ + N", "ADV + ADJ + N", "MT/TTSH + Adv + Adj + N", "mạo từ + adv + adj + n", "mt + adv + adj + n"
      ],
      hint: "[Mạo từ/TTSH] + Trạng từ + Tính từ + Danh từ chính",
      explanation: "Công thức: [Mạo từ / TTSH / Hạn định từ] + ADV + ADJ + NOUN. Ví dụ: An extremely beautiful actress."
    },
    {
      id: "gq_14",
      category: "dong_danh_tu",
      topic: "Quy tắc dịch câu",
      question: "Khi gặp một Cụm danh từ trong câu, ta phải dịch theo thứ tự nào?",
      correctAnswer: "phải sang trái",
      acceptableAnswers: [
        "phải sang trái", "phai sang trai", "phải qua trái", "phai qua trai", "từ cuối lên đầu", "tu cuoi len dau", "từ phải sang trái", "tu phai sang trai"
      ],
      hint: "Dịch từ danh từ chính đứng ở cuối cụm ngược lên đầu",
      explanation: "Cụm danh từ luôn dịch từ Phải sang Trái (dịch danh từ cuối trước). Tổng thể câu dịch từ Trái sang Phải."
    },
    {
      id: "gq_15",
      category: "dong_danh_tu",
      topic: "Phân loại danh từ",
      question: "Danh từ chỉ NGƯỜI (employee, manager...) có đếm được không?",
      correctAnswer: "có",
      acceptableAnswers: [
        "có", "co", "đếm được", "dem duoc", "luôn luôn đếm được", "luon luon dem duoc", "yes"
      ],
      hint: "Tất cả danh từ chỉ người trong tiếng Anh đều có dạng số ít và số nhiều",
      explanation: "Quy tắc vàng: Danh từ chỉ người LUÔN LUÔN đếm được (an employee, two employees)."
    },
    {
      id: "gq_16",
      category: "dong_danh_tu",
      topic: "Phân loại danh từ",
      question: "Danh từ đếm được ở dạng số ít (ví dụ: book, table) có được đứng một mình không?",
      correctAnswer: "không",
      acceptableAnswers: [
        "không", "khong", "không bao giờ", "khong bao gio", "no"
      ],
      hint: "Bắt buộc phải có mạo từ (a/an/the) hoặc tính từ sở hữu đi kèm",
      explanation: "Danh từ đếm được số ít KHÔNG BAO GIỜ đứng trơ trọi một mình, phải có mạo từ (a/an/the) hoặc TTSH (my/your...)."
    },
    {
      id: "gq_17",
      category: "dong_danh_tu",
      topic: "Danh từ không đếm được",
      question: "Information (thông tin) là danh từ đếm được hay không đếm được?",
      correctAnswer: "không đếm được",
      acceptableAnswers: [
        "không đếm được", "khong dem duoc", "uncountable", "N không đếm được", "N khong dem duoc"
      ],
      hint: "Tuyệt đối không dùng 'an information' hay thêm '-s'",
      explanation: "Information là danh từ không đếm được. Muốn nói 'một mẩu thông tin', dùng 'a piece of information'."
    },
    {
      id: "gq_18",
      category: "dong_danh_tu",
      topic: "Danh từ không đếm được",
      question: "Kể 3 danh từ không đếm được tiêu biểu trong đề thi TOEIC?",
      correctAnswer: "information, equipment, knowledge",
      acceptableAnswers: [
        "information, equipment, knowledge", "information equipment knowledge", "information, equipment, progress", "equipment, information, knowledge", "information, equipment", "equipment, knowledge, information"
      ],
      hint: "Thông tin (i...), thiết bị (e...), kiến thức (k...)",
      explanation: "Các danh từ không đếm được kinh điển: information, equipment, knowledge, progress, luggage, furniture, money, water."
    },
    {
      id: "gq_19",
      category: "dong_danh_tu",
      topic: "Vị trí danh từ",
      question: "Kể ít nhất 3 vị trí vàng của Danh từ trong câu Part 5?",
      correctAnswer: "Chủ ngữ, sau V, sau giới từ",
      acceptableAnswers: [
        "Chủ ngữ, sau V, sau giới từ", "chu ngu, sau v, sau gioi tu", "S, O, sau prep", "làm chủ ngữ, làm tân ngữ, sau giới từ", "chủ ngữ, tân ngữ, sau giới từ", "S, O, sau giới từ"
      ],
      hint: "Đứng đầu câu làm S, đứng sau động từ làm O, đứng sau in/on/at...",
      explanation: "6 Vị trí vàng: Đầu câu làm S, sau V làm O, sau Giới từ, sau TTSH, sau Mạo từ, sau Tính từ."
    },
    {
      id: "gq_20",
      category: "dong_danh_tu",
      topic: "Danh từ không đếm được",
      question: "Động từ đi theo sau một Danh từ không đếm được (làm chủ ngữ) được chia ở số ít hay số nhiều?",
      correctAnswer: "số ít",
      acceptableAnswers: [
        "số ít", "so it", "dạng số ít", "dang so it", "singular"
      ],
      hint: "Ví dụ: Information is clear (dùng is, was, has, V_s/es)",
      explanation: "Danh từ không đếm được khi làm chủ ngữ luôn chia động từ ở dạng SỐ ÍT (is, was, has, V_s/es)."
    }
,
    {
      id: "gq_21",
      category: "tinh_trang_tu",
      topic: "Đuôi tính từ",
      question: "Kể ít nhất 4 đuôi tính từ phổ biến trong tiếng Anh (ví dụ: -ful, -able...)?",
      correctAnswer: "-ful, -al, -able, -ive, -ous, -ic",
      acceptableAnswers: [
        "-ful, -al, -able, -ive, -ous, -ic", "-ful, -al, -able, -ive", "-ful -al -able -ive", "ful, al, able, ive", "ful al able ive", "ful, al, able, ive, ous", "ful able al ive", "-ful, -able, -al, -ive, -ous"
      ],
      hint: "6 Đuôi vàng: -ful, -al, -able, -ic, -ive, -ous",
      explanation: "6 Đuôi tính từ kinh điển trong đề thi TOEIC: -ful, -al, -able, -ic, -ive, -ous."
    },
    {
      id: "gq_22",
      category: "tinh_trang_tu",
      topic: "Tính từ phân từ",
      question: "Tính từ đuôi -ing dùng để diễn tả điều gì của đối tượng?",
      correctAnswer: "bản chất",
      acceptableAnswers: [
        "bản chất", "ban chat", "tính chất", "tinh chat", "chủ động", "chu dong", "bản chất sự vật", "tính chất của người hoặc vật"
      ],
      hint: "Ví dụ: an interesting movie (bản chất bộ phim hay)",
      explanation: "Tính từ đuôi -ing diễn tả BẢN CHẤT, tính chất vốn có của sự vật, sự việc hoặc con người."
    },
    {
      id: "gq_23",
      category: "tinh_trang_tu",
      topic: "Tính từ phân từ",
      question: "Tính từ đuôi -ed dùng để diễn tả điều gì?",
      correctAnswer: "cảm xúc",
      acceptableAnswers: [
        "cảm xúc", "cam xuc", "bị động", "bi dong", "cảm nhận", "cam nhan", "cảm xúc con người", "cam xuc con nguoi"
      ],
      hint: "Ví dụ: I am interested (tôi cảm thấy thích thú - cảm xúc)",
      explanation: "Tính từ đuôi -ed diễn tả CẢM XÚC, cảm nhận của con người, hoặc trạng thái BỊ ĐỘNG."
    },
    {
      id: "gq_24",
      category: "tinh_trang_tu",
      topic: "Tính từ phân từ",
      question: "Chọn từ đúng: 'I am (interested / interesting) in reading books'?",
      correctAnswer: "interested",
      acceptableAnswers: [
        "interested"
      ],
      hint: "Diễn tả cảm xúc, sự quan tâm của bản thân người nói (I am...)",
      explanation: "Chọn 'interested' vì diễn tả cảm xúc của chủ ngữ người: be interested in sth (thích thú, quan tâm đến cái gì)."
    },
    {
      id: "gq_25",
      category: "tinh_trang_tu",
      topic: "Tính từ phân từ",
      question: "Chọn từ đúng: 'The movie we watched yesterday was very (interested / interesting)'?",
      correctAnswer: "interesting",
      acceptableAnswers: [
        "interesting"
      ],
      hint: "Diễn tả bản chất của bộ phim (the movie)",
      explanation: "Chọn 'interesting' vì miêu tả bản chất của sự vật (bộ phim hay, hấp dẫn)."
    },
    {
      id: "gq_26",
      category: "tinh_trang_tu",
      topic: "Linking Verbs",
      question: "Kể 4 động từ nối (Linking Verbs) chỉ giác quan đi kèm tính từ?",
      correctAnswer: "look, sound, smell, taste, feel",
      acceptableAnswers: [
        "look, sound, smell, taste, feel", "look sound smell taste feel", "look, taste, smell, sound", "look, sound, smell, taste", "look sound taste feel", "taste, smell, sound, feel"
      ],
      hint: "Trông (l...), nghe (s...), ngửi (sm...), nếm (t...), cảm giác (f...)",
      explanation: "Các Linking Verbs chỉ giác quan luôn đi cùng Tính từ: look, sound, smell, taste, feel."
    },
    {
      id: "gq_27",
      category: "tinh_trang_tu",
      topic: "Ngoại động từ đặc biệt",
      question: "Nêu công thức của câu với Ngoại động từ đặc biệt (find, deem, make, keep, leave)?",
      correctAnswer: "S + V + O + Adj",
      acceptableAnswers: [
        "S + V + O + Adj", "S+V+O+Adj", "S + V_ngoại đặc biệt + O + Adj", "S + V ngoại đặc biệt + O + Adj", "S + V dac biet + O + Adj"
      ],
      hint: "Chủ ngữ + Động từ đặc biệt + Tân ngữ + Tính từ",
      explanation: "Công thức vàng: S + V_đặc biệt + O + Adj (Tính từ đứng sau tân ngữ để bổ nghĩa cho tân ngữ)."
    },
    {
      id: "gq_28",
      category: "tinh_trang_tu",
      topic: "Ngoại động từ đặc biệt",
      question: "Kể 5 ngoại động từ đặc biệt đi theo cấu trúc S + V + O + Adj?",
      correctAnswer: "find, deem, make, keep, leave",
      acceptableAnswers: [
        "find, deem, make, keep, leave", "find deem make keep leave", "make, keep, find, deem, leave", "keep, make, find, deem, leave"
      ],
      hint: "Cảm thấy (f..., d...), làm cho (m...), giữ cho (k...), để cho (l...)",
      explanation: "5 Ngoại động từ đặc biệt bắt buộc học thuộc: Find, Deem, Make, Keep, Leave."
    },
    {
      id: "gq_29",
      category: "tinh_trang_tu",
      topic: "Ngoại động từ đặc biệt",
      question: "Trong câu 'The mother made the cake delicious', tính từ 'delicious' bổ nghĩa cho từ nào?",
      correctAnswer: "the cake",
      acceptableAnswers: [
        "the cake", "cake", "tân ngữ", "tan ngu", "tân ngữ the cake", "O"
      ],
      hint: "Bổ nghĩa cho danh từ đứng trước nó làm tân ngữ",
      explanation: "Tính từ 'delicious' đứng sau tân ngữ 'the cake' để bổ nghĩa trực tiếp cho tân ngữ 'the cake'."
    },
    {
      id: "gq_30",
      category: "tinh_trang_tu",
      topic: "Quy tắc tạo trạng từ",
      question: "Trạng từ thông thường được tạo thành từ công thức nào?",
      correctAnswer: "Adj + -ly",
      acceptableAnswers: [
        "Adj + -ly", "adj + ly", "tính từ + ly", "tinh tu + ly", "adj+ly", "Adj + ly"
      ],
      hint: "Tính từ thêm đuôi -ly (quick ➔ quickly)",
      explanation: "Trạng từ = Tính từ + đuôi '-ly' (quick ➔ quickly, careful ➔ carefully)."
    },
    {
      id: "gq_31",
      category: "tinh_trang_tu",
      topic: "Trạng từ bất quy tắc",
      question: "Trạng từ của tính từ 'good' là từ gì?",
      correctAnswer: "well",
      acceptableAnswers: [
        "well"
      ],
      hint: "Làm bài tốt: do the test ...",
      explanation: "Trạng từ của 'good' là 'well' (bất quy tắc, tuyệt đối không dùng goodly)."
    },
    {
      id: "gq_32",
      category: "tinh_trang_tu",
      topic: "Bẫy trạng từ",
      question: "Trạng từ 'hardly' có nghĩa là gì?",
      correctAnswer: "hiếm khi",
      acceptableAnswers: [
        "hiếm khi", "hiem khi", "hầu như không", "hau nhu khong"
      ],
      hint: "Mang nghĩa phủ định gần như không bao giờ...",
      explanation: "Hardly mang nghĩa 'hầu như không / hiếm khi' (khác hoàn toàn với 'hard' là chăm chỉ/vất vả)."
    },
    {
      id: "gq_33",
      category: "tinh_trang_tu",
      topic: "Vị trí vàng Part 5",
      question: "Trong cấu trúc S + be + [ ... ] + Adj hoặc V_ed, chỗ trống điền loại từ nào?",
      correctAnswer: "trạng từ",
      acceptableAnswers: [
        "trạng từ", "trang tu", "adv", "adverb"
      ],
      hint: "Từ loại có đuôi -ly bổ nghĩa cho tính từ hoặc động từ phía sau",
      explanation: "Vị trí vàng 1: S + be + [ Adv ] + Adj/V_ed (Ví dụ: The plan was successfully approved)."
    },
    {
      id: "gq_34",
      category: "tinh_trang_tu",
      topic: "Vị trí vàng Part 5",
      question: "Trong cấu trúc S + have/has + [ ... ] + V3/ed, chỗ trống điền loại từ nào?",
      correctAnswer: "trạng từ",
      acceptableAnswers: [
        "trạng từ", "trang tu", "adv", "adverb"
      ],
      hint: "Từ loại kẹp giữa trợ động từ have/has và động từ chính",
      explanation: "Vị trí vàng 2: S + have/has + [ Adv ] + V3/ed (Ví dụ: They have already finished the task)."
    },
    {
      id: "gq_35",
      category: "tinh_trang_tu",
      topic: "Vị trí vàng Part 5",
      question: "Trong cấu trúc S + Modal Verb (can, should, will...) + [ ... ] + V0, chỗ trống điền loại từ nào?",
      correctAnswer: "trạng từ",
      acceptableAnswers: [
        "trạng từ", "trang tu", "adv", "adverb"
      ],
      hint: "Từ loại kẹp giữa động từ khiếm khuyết và động từ nguyên mẫu",
      explanation: "Vị trí vàng 3: S + Modal Verb + [ Adv ] + V0 (Ví dụ: Employees must strictly follow safety rules)."
    },
    {
      id: "gq_36",
      category: "tinh_trang_tu",
      topic: "Phân biệt Adj vs Adv",
      question: "Tính từ bổ nghĩa cho loại từ nào, và trạng từ bổ nghĩa cho loại từ nào?",
      correctAnswer: "tính từ bổ nghĩa danh từ, trạng từ bổ nghĩa các thành phần khác",
      acceptableAnswers: [
        "tính từ bổ nghĩa danh từ, trạng từ bổ nghĩa các thành phần khác", "tính từ bổ nghĩa danh từ, trạng từ bổ nghĩa động từ", "tính từ bổ nghĩa danh từ", "tinh tu bo nghia danh tu", "adj cho N, adv cho khác", "tính từ cho danh từ, trạng từ cho động từ"
      ],
      hint: "Tính từ chỉ bổ nghĩa cho N; trạng từ bổ nghĩa cho V, Adj, Adv khác, cả câu...",
      explanation: "Tính từ duy nhất bổ nghĩa cho Danh từ. Trạng từ bổ nghĩa cho tất cả các thành phần khác TRỪ Danh từ."
    }
,
    {
      id: "gq_37",
      category: "dai_tu",
      topic: "Đại từ tân ngữ",
      question: "Đại từ tân ngữ của 'they' là từ gì?",
      correctAnswer: "them",
      acceptableAnswers: [
        "them"
      ],
      hint: "Chủ ngữ là they ➔ tân ngữ là ...",
      explanation: "Đại từ tân ngữ của 'they' là 'them' (Ví dụ: The manager called them)."
    },
    {
      id: "gq_38",
      category: "dai_tu",
      topic: "Tính từ sở hữu",
      question: "Tính từ sở hữu của 'he' là từ gì?",
      correctAnswer: "his",
      acceptableAnswers: [
        "his"
      ],
      hint: "Của anh ấy: ... car",
      explanation: "Tính từ sở hữu của 'he' là 'his' (Ví dụ: His presentation was great)."
    },
    {
      id: "gq_39",
      category: "dai_tu",
      topic: "Đại từ sở hữu",
      question: "Đại từ sở hữu của 'she' là từ gì?",
      correctAnswer: "hers",
      acceptableAnswers: [
        "hers"
      ],
      hint: "Thêm đuôi -s vào her: ...",
      explanation: "Đại từ sở hữu của 'she' là 'hers' (Ví dụ: My desk is clean, but hers is messy)."
    },
    {
      id: "gq_40",
      category: "dai_tu",
      topic: "Tính từ sở hữu",
      question: "Tính từ sở hữu (my, your, their...) bắt buộc phải có từ loại nào đi liền phía sau?",
      correctAnswer: "danh từ",
      acceptableAnswers: [
        "danh từ", "danh tu", "N", "noun", "một danh từ"
      ],
      hint: "my + [ ? ] (book, report, car...)",
      explanation: "Tính từ sở hữu LUÔN LUÔN phải có một Danh từ (N) đi liền phía sau (TTSH + N)."
    },
    {
      id: "gq_41",
      category: "dai_tu",
      topic: "Đại từ sở hữu",
      question: "Đại từ sở hữu (mine, yours, hers...) có danh từ đi kèm phía sau không?",
      correctAnswer: "không",
      acceptableAnswers: [
        "không", "khong", "no", "không có", "khong co"
      ],
      hint: "ĐTSH đã mang sẵn nghĩa của danh từ (mine = my + N)",
      explanation: "Đại từ sở hữu ĐỨNG ĐỘC LẬP một mình, tuyệt đối KHÔNG có danh từ đi liền phía sau."
    },
    {
      id: "gq_42",
      category: "dai_tu",
      topic: "Đại từ phản thân",
      question: "Cụm 'by himself' có ý nghĩa tương đương với cụm từ nào bắt đầu bằng 'on'?",
      correctAnswer: "on his own",
      acceptableAnswers: [
        "on his own", "on ones own", "on one's own"
      ],
      hint: "on + his + ... (tự bản thân anh ấy)",
      explanation: "by himself = on his own (tự mình, độc lập, không có ai giúp đỡ)."
    },
    {
      id: "gq_43",
      category: "dai_tu",
      topic: "Đại từ bất định",
      question: "Động từ theo sau các đại từ bất định (everyone, someone, nothing...) được chia ở số ít hay số nhiều?",
      correctAnswer: "số ít",
      acceptableAnswers: [
        "số ít", "so it", "singular", "dạng số ít", "dang so it", "V_s", "Vs"
      ],
      hint: "Ví dụ: Everyone is / was / has...",
      explanation: "Tất cả đại từ bất định tận cùng bằng -one, -body, -thing luôn đi với ĐỘNG TỪ SỐ ÍT (V_s/es)."
    },
    {
      id: "gq_44",
      category: "dai_tu",
      topic: "Đại từ chỉ định",
      question: "Cụm 'Those who' trong đề thi TOEIC có ý nghĩa tương đương với cụm từ nào?",
      correctAnswer: "People who",
      acceptableAnswers: [
        "People who", "people who", "những người mà", "nhung nguoi ma"
      ],
      hint: "Những người mà: People ...",
      explanation: "Those who (= People who): Những người mà... Đi với động từ nguyên mẫu V_o (Ví dụ: Those who use the parking area...)."
    },
    {
      id: "gq_45",
      category: "dai_tu",
      topic: "Đại từ bất định",
      question: "Các đại từ bất định số ít (one, each, either, another) đi với động từ chia ở dạng nào?",
      correctAnswer: "V_s",
      acceptableAnswers: [
        "V_s", "Vs", "số ít", "so it", "V số ít", "động từ số ít", "dong tu so it"
      ],
      hint: "Số ít (N_đ) ➔ V_...",
      explanation: "Số ít (one, each, either, another) luôn đi với động từ số ít (V_s/es)."
    },
    {
      id: "gq_46",
      category: "dai_tu",
      topic: "Đại từ bất định",
      question: "Các đại từ 'a little', 'much' đi kèm với danh từ đếm được hay không đếm được?",
      correctAnswer: "không đếm được",
      acceptableAnswers: [
        "không đếm được", "khong dem duoc", "N không đếm được", "N_kdd", "N_kđđ"
      ],
      hint: "a little water, much time... ➔ N...",
      explanation: "a little và much đi kèm với danh từ Không đếm được (N_kđđ) và động từ chia số ít (V_s)."
    },
    {
      id: "gq_47",
      category: "dai_tu",
      topic: "Đại từ bất định",
      question: "Kể ít nhất 3 đại từ bất định đi được với CẢ danh từ số nhiều HOẶC không đếm được?",
      correctAnswer: "all, most, some",
      acceptableAnswers: [
        "all, most, some", "all most some", "all, most, none", "all most none", "all", "some", "most", "none", "half", "any"
      ],
      hint: "all, most, none, half, some, any...",
      explanation: "Các đại từ đi được với cả danh từ số nhiều và không đếm được: all, most, none, half, some, any."
    },
    {
      id: "gq_48",
      category: "dai_tu",
      topic: "Đại từ phản thân",
      question: "Đại từ phản thân của 'they' là từ gì?",
      correctAnswer: "themselves",
      acceptableAnswers: [
        "themselves"
      ],
      hint: "them + selves (số nhiều)",
      explanation: "Đại từ phản thân của 'they' là 'themselves' (tuyệt đối không dùng theirselves)."
    },
    {
      id: "gq_49",
      category: "dai_tu",
      topic: "Đại từ phản thân",
      question: "Đại từ phản thân của 'we' là từ gì?",
      correctAnswer: "ourselves",
      acceptableAnswers: [
        "ourselves"
      ],
      hint: "our + selves (số nhiều)",
      explanation: "Đại từ phản thân của 'we' là 'ourselves'."
    },
    {
      id: "gq_50",
      category: "dai_tu",
      topic: "Đại từ bất định",
      question: "Động từ theo sau các đại từ số nhiều (a few, both, several, many) chia ở dạng nào?",
      correctAnswer: "V_o",
      acceptableAnswers: [
        "V_o", "Vo", "V nguyên mẫu", "nguyên mẫu", "nguyen mau", "số nhiều", "so nhieu"
      ],
      hint: "Số nhiều (N_s) ➔ V_...",
      explanation: "Các đại từ số nhiều (a few, both, several, many) luôn đi với động từ nguyên mẫu V_o."
    },
    {
      id: "gq_51",
      category: "dai_tu",
      topic: "Đại từ bất định",
      question: "Trong câu: '... need to renew their subscription', chọn 'All' hay 'Everyone' khi 'need' là động từ nguyên mẫu (V_o)?",
      correctAnswer: "All",
      acceptableAnswers: [
        "All", "all"
      ],
      hint: "All đi với V_o (số nhiều), Everyone chỉ đi với V_s (số ít)",
      explanation: "Động từ 'need' ở dạng nguyên mẫu V_o nên chọn 'All'. (Everyone chỉ đi với động từ số ít V_s/es)."
    },
    {
      id: "gq_52",
      category: "dai_tu",
      topic: "Đại từ phản thân",
      question: "Trong câu: 'She finished the report by ...' (cô ấy tự mình làm), điền đại từ phản thân thích hợp?",
      correctAnswer: "herself",
      acceptableAnswers: [
        "herself"
      ],
      hint: "Chủ ngữ là 'she' ➔ by ...",
      explanation: "Chủ ngữ 'she' tương ứng với đại từ phản thân 'herself' (by herself = tự cô ấy làm)."
    }
,
    {
      id: "gq_53",
      category: "dai_tu",
      topic: "6 Bước làm bài",
      question: "Khi chỗ trống đứng trước động từ (___ V), ta ưu tiên chọn loại đại từ nào?",
      correctAnswer: "S",
      acceptableAnswers: [
        "S", "Chủ ngữ", "chu ngu", "S hoặc ĐTSH", "đại từ chủ ngữ", "dai tu chu ngu", "chu ngu S"
      ],
      hint: "___ + V (ví dụ: He found, She called...)",
      explanation: "Vị trí '___ V' (trước động từ) thường chọn Chủ ngữ (S), hoặc chọn ĐTSH nếu mang tính đối chiếu so sánh."
    },
    {
      id: "gq_54",
      category: "dai_tu",
      topic: "6 Bước làm bài",
      question: "Khi chỗ trống đứng trước Cụm danh từ (___ NP), ta bắt buộc chọn loại từ nào?",
      correctAnswer: "TTSH",
      acceptableAnswers: [
        "TTSH", "Tính từ sở hữu", "tinh tu so huu", "tính từ sở hữu"
      ],
      hint: "___ + studio, ___ + report... (TTSH + N)",
      explanation: "Vị trí '___ NP' luôn chọn Tính từ sở hữu (TTSH) vì quy tắc TTSH + Noun (ví dụ: her studio)."
    },
    {
      id: "gq_55",
      category: "dai_tu",
      topic: "6 Bước làm bài",
      question: "Khi chỗ trống đứng sau 'by' (by ___), ta chọn loại đại từ nào?",
      correctAnswer: "ĐTPT",
      acceptableAnswers: [
        "ĐTPT", "DTPT", "Đại từ phản thân", "dai tu phan than", "phản thân", "phan than"
      ],
      hint: "by + oneself (tự mình làm)",
      explanation: "Cụm 'by + ĐTPT' mang ý nghĩa tự bản thân làm (ví dụ: by himself, by herself)."
    },
    {
      id: "gq_56",
      category: "dai_tu",
      topic: "6 Bước làm bài",
      question: "Sau các giới từ như at, for, with, to (trừ by) và không có danh từ theo sau, ta chọn loại đại từ nào?",
      correctAnswer: "O",
      acceptableAnswers: [
        "O", "Tân ngữ", "tan ngu", "Đại từ tân ngữ", "dai tu tan ngu"
      ],
      hint: "Giới từ + Tân ngữ (for him, with them...)",
      explanation: "Sau giới từ (ngoài cụm by + oneself) cần một Tân ngữ (O) làm bổ ngữ cho giới từ."
    },
    {
      id: "gq_57",
      category: "dai_tu",
      topic: "6 Bước làm bài",
      question: "Trong câu '... workshop at [ ? ] studio', ta chọn 'she', 'her' hay 'hers'?",
      correctAnswer: "her",
      acceptableAnswers: [
        "her", "Her"
      ],
      hint: "studio là Danh từ ➔ cần Tính từ sở hữu + N",
      explanation: "Phía sau là danh từ 'studio' nên cần Tính từ sở hữu 'her' (her studio). Không chọn she (S) hay hers (ĐTSH)."
    },
    {
      id: "gq_58",
      category: "dai_tu",
      topic: "6 Bước làm bài",
      question: "Khi câu đã đầy đủ thành phần S + V + O nhưng muốn nhấn mạnh chính chủ thể tự làm, ta chọn loại đại từ nào đặt ở cuối câu?",
      correctAnswer: "ĐTPT",
      acceptableAnswers: [
        "ĐTPT", "DTPT", "Đại từ phản thân", "dai tu phan than", "phản thân", "phan than"
      ],
      hint: "Ví dụ: The director signed the contract [ himself ]",
      explanation: "Đại từ phản thân (ĐTPT) có chức năng nhấn mạnh khi đặt sau S hoặc cuối câu (Ví dụ: The CEO called me himself)."
    }
,
    {
      id: "gq_59",
      category: "gioi_lien_tu",
      topic: "Giới từ (5.3)",
      question: "Theo công thức bài giảng, sau Giới từ thường đi kèm thành phần nào để tạo thành cụm giới từ?",
      correctAnswer: "NP hoặc V-ing",
      acceptableAnswers: [
        "NP hoặc V-ing", "NP / V-ing", "NP hoac V-ing", "cụm danh từ hoặc V-ing", "cum danh tu hoac V-ing", "NP", "cụm danh từ", "danh từ hoặc V-ing", "N hoặc V-ing"
      ],
      hint: "giới từ + NP / ... ➔ cụm GT",
      explanation: "Giới từ + Cụm danh từ (NP) / Danh động từ (V-ing) / N ➔ Cụm giới từ."
    },
    {
      id: "gq_60",
      category: "gioi_lien_tu",
      topic: "Giới từ thời gian",
      question: "Điền giới từ thích hợp cho ngày/thứ (ví dụ: ... Monday, ... January 1st)?",
      correctAnswer: "on",
      acceptableAnswers: ["on", "On"],
      hint: "At (giờ cụ thể), ... (ngày/thứ), In (tháng/năm/buổi)",
      explanation: "'On' dùng cho ngày hoặc thứ (On Monday, On January 1st)."
    },
    {
      id: "gq_61",
      category: "gioi_lien_tu",
      topic: "Giới từ thời gian",
      question: "Giới từ nào mang nghĩa 'trước một mốc thời gian' (ví dụ: ... 5 P.M. = trước 5h chiều)?",
      correctAnswer: "by",
      acceptableAnswers: ["by", "By", "before", "Before"],
      hint: "B... 5 P.M. (trước 5h chiều)",
      explanation: "'By 5 P.M.' mang nghĩa trước hoặc chậm nhất là 5 giờ chiều (deadline)."
    },
    {
      id: "gq_62",
      category: "gioi_lien_tu",
      topic: "Giới từ nơi chốn",
      question: "Phân biệt: Dùng 'between' cho mấy đối tượng và 'among' cho mấy đối tượng trở lên?",
      correctAnswer: "between 2, among 3 trở lên",
      acceptableAnswers: [
        "between 2, among 3 trở lên", "2 và 3", "between 2 among 3", "2 va 3 tro len", "between 2 cái, among từ 3 cái", "between 2, among nhiều", "2 và từ 3 trở lên", "between cho 2, among từ 3 trở lên"
      ],
      hint: "between (giữa 2) - among (giữa nhiều từ ... trở lên)",
      explanation: "Between dùng cho 2 đối tượng (between the bank and the bookstore); Among dùng cho từ 3 đối tượng trở lên (among the trees)."
    },
    {
      id: "gq_63",
      category: "gioi_lien_tu",
      topic: "Giới từ nơi chốn",
      question: "So với 'on' (trên có tiếp xúc), giới từ nào mang nghĩa 'bên trên nhưng KHÔNG tiếp xúc'?",
      correctAnswer: "over / above",
      acceptableAnswers: ["over / above", "over", "above", "over above", "above / over"],
      hint: "... / ... the head (bên trên không tiếp xúc)",
      explanation: "'Over / above' diễn tả vị trí ở bên trên nhưng không tiếp xúc bề mặt (Over/above the head)."
    },
    {
      id: "gq_64",
      category: "gioi_lien_tu",
      topic: "Giới từ nhân-quả",
      question: "Kể 3 cụm giới từ chỉ nguyên nhân (nghĩa là 'vì', theo sau là NP/V-ing)?",
      correctAnswer: "because of, due to, on account of",
      acceptableAnswers: [
        "because of, due to, on account of", "because of due to on account of", "due to, because of, on account of", "because of, due to"
      ],
      hint: "because ..., due ..., on account ...",
      explanation: "3 cụm giới từ chỉ nguyên nhân thường gặp trong TOEIC: Because of, Due to, On account of (+ NP/V-ing)."
    },
    {
      id: "gq_65",
      category: "gioi_lien_tu",
      topic: "Giới từ nhượng bộ",
      question: "Kể 2 giới từ / cụm giới từ mang nghĩa 'mặc dù' (theo sau là NP/V-ing)?",
      correctAnswer: "despite, in spite of",
      acceptableAnswers: [
        "despite, in spite of", "despite in spite of", "in spite of, despite", "in spite of despite"
      ],
      hint: "D... / In s... o... (+ NP/V-ing)",
      explanation: "Despite và In spite of là giới từ mang nghĩa 'mặc dù', theo sau là Cụm danh từ hoặc V-ing (không đi với S+V)."
    },
    {
      id: "gq_66",
      category: "gioi_lien_tu",
      topic: "Giới từ điều kiện",
      question: "Cụm giới từ 'In case of emergency' có nghĩa là gì?",
      correctAnswer: "trong trường hợp khẩn cấp",
      acceptableAnswers: [
        "trong trường hợp khẩn cấp", "trong truong hop khan cap", "trong trường hợp khẩn", "phòng trường hợp khẩn cấp"
      ],
      hint: "In case of = trong trường hợp...",
      explanation: "In case of emergency: Trong trường hợp khẩn cấp. (Except for: ngoại trừ)."
    },
    {
      id: "gq_67",
      category: "gioi_lien_tu",
      topic: "Giới từ mục đích",
      question: "Cụm 'For the sake of clarity' có nghĩa là gì?",
      correctAnswer: "để cho rõ ràng",
      acceptableAnswers: [
        "để cho rõ ràng", "de cho ro rang", "vì sự rõ ràng", "vi su ro rang", "cho rõ ràng"
      ],
      hint: "Bổ sung thông tin về mục đích: để cho...",
      explanation: "For the sake of clarity: để cho rõ ràng (nhóm giới từ chỉ mục đích, cùng với With the aim of, In order to)."
    },
    {
      id: "gq_68",
      category: "gioi_lien_tu",
      topic: "Liên từ kết hợp",
      question: "Trong câu 'She cannot join the party, for her schedule is tight', liên từ 'for' có nghĩa là gì?",
      correctAnswer: "vì",
      acceptableAnswers: ["vì", "vi", "bởi vì", "boi vi"],
      hint: "Chỉ quan hệ nhân quả (cô ấy không tham gia được ... lịch bận)",
      explanation: "Trong nhóm FANBOYS, liên từ 'for' (đứng sau dấu phẩy nối 2 mệnh đề) mang nghĩa 'vì / bởi vì'."
    },
    {
      id: "gq_69",
      category: "gioi_lien_tu",
      topic: "Liên từ kết hợp",
      question: "Trong câu 'He is poor yet kind-hearted', từ 'yet' mang nghĩa gì?",
      correctAnswer: "nhưng",
      acceptableAnswers: ["nhưng", "nhung", "tuy nhiên", "tuy nhien"],
      hint: "Tương đương với 'but' trong câu",
      explanation: "Liên từ kết hợp 'yet' mang nghĩa 'nhưng' (quan hệ tương phản/nhượng bộ), tương tự 'but'."
    },
    {
      id: "gq_70",
      category: "gioi_lien_tu",
      topic: "Liên từ tương quan",
      question: "Hoàn thành cặp liên từ tương quan: 'I haven't decided [ ? ] to eat chicken or steak for dinner'?",
      correctAnswer: "whether",
      acceptableAnswers: ["whether", "Whether"],
      hint: "... or (liệu ... hay)",
      explanation: "Cặp liên từ tương quan 'whether ... or' mang nghĩa 'liệu ... hay' (quan hệ lựa chọn)."
    },
    {
      id: "gq_71",
      category: "gioi_lien_tu",
      topic: "Liên từ phụ thuộc",
      question: "Liên từ 'Once' ở đầu câu ('Once mom finishes...') mang nghĩa là gì?",
      correctAnswer: "một khi",
      acceptableAnswers: ["một khi", "mot khi", "khi mà", "sau khi"],
      hint: "Quan hệ thời gian: m... k...",
      explanation: "'Once' khi làm liên từ chỉ thời gian mang nghĩa 'một khi' (Once mom finishes the housework...)."
    },
    {
      id: "gq_72",
      category: "gioi_lien_tu",
      topic: "Liên từ phụ thuộc",
      question: "Cụm liên từ 'By the time' trong 'By the time the party was over...' có nghĩa là gì?",
      correctAnswer: "vào lúc",
      acceptableAnswers: ["vào lúc", "vao luc", "trước lúc", "truoc luc", "vào thời điểm"],
      hint: "Chỉ thời gian: v... l...",
      explanation: "'By the time' mang nghĩa 'vào lúc / vào thời điểm mà' (thường đi kèm thì quá khứ hoàn thành ở vế còn lại)."
    },
    {
      id: "gq_73",
      category: "gioi_lien_tu",
      topic: "Liên từ nhân quả",
      question: "Cụm liên từ 'Now that' ('Now that I am over 18...') mang nghĩa gì?",
      correctAnswer: "bây giờ thì",
      acceptableAnswers: ["bây giờ thì", "bay gio thi", "bởi vì bây giờ", "boi vi bay gio", "vì giờ đây", "vì bây giờ"],
      hint: "Quan hệ nhân quả: b... g... t... / bởi vì bây giờ",
      explanation: "'Now that' (+ S + V) mang nghĩa 'bởi vì bây giờ / bây giờ thì' (chỉ nguyên nhân gắn với hiện tại)."
    },
    {
      id: "gq_74",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Kể 3 trạng từ liên kết mang nghĩa 'vì vậy' đứng trước mệnh đề kết quả (Ví dụ: I got up late, ... I was late)?",
      correctAnswer: "therefore, thus, hence",
      acceptableAnswers: [
        "therefore, thus, hence", "therefore thus hence", "therefore, thus", "thus, hence", "therefore"
      ],
      hint: "T..., T..., H...",
      explanation: "Therefore, Thus, Hence đều mang nghĩa 'vì vậy / do đó' (quan hệ nhân quả)."
    },
    {
      id: "gq_75",
      category: "gioi_lien_tu",
      topic: "Liên từ điều kiện",
      question: "Từ 'Otherwise' ('Find the ticket. Otherwise, you cannot enter') mang nghĩa là gì?",
      correctAnswer: "nếu không thì",
      acceptableAnswers: ["nếu không thì", "neu khong thi", "bằng không", "bang khong"],
      hint: "Nếu k°...",
      explanation: "'Otherwise' mang nghĩa 'nếu không thì / bằng không' (chỉ điều kiện trái ngược)."
    },
    {
      id: "gq_76",
      category: "gioi_lien_tu",
      topic: "Liên từ điều kiện",
      question: "Cụm 'As long as' / 'Providing that' / 'Provided that' mang nghĩa là gì?",
      correctAnswer: "miễn là",
      acceptableAnswers: ["miễn là", "mien la", "với điều kiện là", "nếu"],
      hint: "Quan hệ điều kiện: m... l...",
      explanation: "As long as = Providing that = Provided that = miễn là (chỉ điều kiện)."
    },
    {
      id: "gq_77",
      category: "gioi_lien_tu",
      topic: "Liên từ tương phản",
      question: "Từ 'whereas' trong 'Many people like summer, whereas others do not' mang nghĩa là gì?",
      correctAnswer: "trong khi",
      acceptableAnswers: ["trong khi", "trái lại", "trai lai", "trong khi đó"],
      hint: "Chỉ sự đối lập tương phản: t... k...",
      explanation: "While / whereas diễn tả sự tương phản đối lập giữa 2 vế câu, mang nghĩa 'trong khi (đó)'."
    },
    {
      id: "gq_78",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Hai từ 'Moreover' và 'Furthermore' mang nghĩa gì?",
      correctAnswer: "hơn thế nữa",
      acceptableAnswers: ["hơn thế nữa", "hon the nua", "thêm vào đó", "them vao do", "ngoài ra"],
      hint: "Quan hệ bổ sung: h... t... n...",
      explanation: "Moreover / Furthermore mang nghĩa 'hơn thế nữa' (dùng để bổ sung thêm ý)."
    }
  ],

  // 3. VĂN BẢN MẪU ĐỂ DÁN VÀO Ô NẠP DỮ LIỆU
  sampleImportText: `Câu đơn | Mẫu câu đơn 1 là gì? | S + V nội | S + V noi, S + Vnội, s + v noi, s+v noi | Kể về hành động của bản thân chủ thể (Ví dụ: I sleep)
Câu đơn | Mẫu câu đơn 2 là gì? | S + V ngoại + O | S + V ngoai + O, S + Vngoai + O, s+v ngoai+o | Hành động tác động lên đối tượng khác (Ví dụ: My mother made a cake)
Câu đơn | Mẫu câu đơn 3 là gì? | S + V linking + phần miêu tả | S + V linking + phan mieu ta, S + V linking + Adj, S + V linking + N | Dùng để miêu tả danh tính hoặc đặc điểm (Ví dụ: The girl is attractive)
Đuôi từ | Nêu 3 đuôi danh từ chỉ người thông dụng? | -er, -or, -ee | -er -or -ee, er or ee, -ee -er -or | manager, instructor, employee...
Bẫy đuôi | Nêu 3 danh từ có đuôi -al đặc biệt? | proposal, approval, renewal | proposal approval renewal, proposal, approval, renewal, arrival | Đây là các danh từ hay bị nhầm thành tính từ trong đề Part 5
Cụm Noun | Công thức chuẩn của Cụm danh từ là gì? | MT/TTSH + ADV + ADJ + N | MT + ADV + ADJ + N, TTSH + ADV + ADJ + N, ADV + ADJ + N | Ví dụ: An extremely beautiful actress
Cụm Noun | Thứ tự dịch cụm danh từ là gì? | phải sang trái | tu phai sang trai, phai qua trai, tu cuoi len dau, cuoi len dau | Dịch từ danh từ chính cuối cụm ngược lên đầu
Từ loại | Information là danh từ đếm được hay không đếm được? | không đếm được | khong dem duoc, uncountable, N khong dem duoc | Không bao giờ dùng an information hay thêm -s`,

  // 4. BỘ 48 CÂU TRẮC NGHIỆM A/B/C/D ÔN THI TOÀN CHƯƠNG 5 (CHUẨN SÁCH BÀI TẬP & ĐỀ THI)
  mcqQuestions: [
    // --- UNIT 5.0 & 5.1: CÂU ĐƠN, DANH - TÍNH - TRẠNG (8 câu) ---
    {
      id: "mcq_1",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "Present your _______ letter at the front desk to receive your room key and welcome packet.",
      options: ["confirmation", "designation", "notification", "decision"],
      correctIndex: 0,
      explanation: "Sau TTSH 'your' và trước N 'letter' tạo cụm danh từ 'confirmation letter' (thư xác nhận)."
    },
    {
      id: "mcq_2",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "If you choose to hire one of our lawyers to represent you, you will be asked to sign _______ forms.",
      options: ["several", "something", "a little", "much"],
      correctIndex: 0,
      explanation: "'forms' là danh từ đếm được số nhiều (Ns) ➔ chọn 'several + Ns'. ('something' không cộng N; 'a little/much' + Nkđđ)."
    },
    {
      id: "mcq_3",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "The supervisor monitored _______ closely throughout the first quarter.",
      options: ["progress", "progresses", "progressive", "progressively"],
      correctIndex: 0,
      explanation: "Sau ngoại động từ 'monitored' cần Tân ngữ (Danh từ). 'progress' (sự tiến triển) là danh từ không đếm được nên KHÔNG thêm -es."
    },
    {
      id: "mcq_4",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "Because the IT development education industry looks _______, there has been a lot of investment there.",
      options: ["promising", "missing", "detailed", "custom"],
      correctIndex: 0,
      explanation: "Sau Linking Verb 'looks' (trông có vẻ) cần Tính từ bổ nghĩa cho 'industry'. 'promising' = đầy hứa hẹn (bản chất ➔ dùng -ing)."
    },
    {
      id: "mcq_5",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "Feedback forms indicate that visitors are finding our product workshop very _______.",
      options: ["interested", "informative", "willing", "potential"],
      correctIndex: 1,
      explanation: "Cấu trúc ngoại động từ đặc biệt: find + O (workshop) + Adj. 'informative' (nhiều thông tin bổ ích) hợp nghĩa nhất cho buổi hội thảo."
    },
    {
      id: "mcq_6",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "The elevators in the north wing will be _______ closed for maintenance next week.",
      options: ["temporarily", "temporary", "temporariness", "tempting"],
      correctIndex: 0,
      explanation: "Cấu trúc vàng: be + Adv + V3/ed ('will be [temporarily] closed'). Cần Trạng từ bổ nghĩa cho động từ 'closed'."
    },
    {
      id: "mcq_7",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "All passengers' seat belts are _______ fastened prior to takeoff.",
      options: ["secure", "securely", "security", "securing"],
      correctIndex: 1,
      explanation: "Cấu trúc: be (are) + Adv + V3/ed (fastened) ➔ chọn Trạng từ 'securely' (được thắt chặt an toàn)."
    },
    {
      id: "mcq_8",
      category: "5_0_5_1",
      categoryLabel: "5.0-5.1 Danh-Tính-Trạng",
      question: "The municipal road repaving project is _______ on schedule.",
      options: ["current", "currently", "currency", "currents"],
      correctIndex: 1,
      explanation: "'on schedule' (đúng tiến độ) là cụm giới từ cố định không chen Adj vào, nên trước cụm giới từ cần Trạng từ 'currently' (hiện tại đang)."
    },

    // --- UNIT 5.2: ĐẠI TỪ & ĐẠI TỪ BẤT ĐỊNH (7 câu) ---
    {
      id: "mcq_9",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "_______ need to renew their subscription before it expires next month.",
      options: ["All", "Anyone", "Each", "Everyone"],
      correctIndex: 0,
      explanation: "Động từ 'need' chia số nhiều nguyên mẫu (Vo) và 'their' chỉ số nhiều ➔ chọn 'All'. (Anyone, Each, Everyone chỉ đi với Vs)."
    },
    {
      id: "mcq_10",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "_______ of the proposals met the client's expectations, so we need to revise them.",
      options: ["Much", "Little", "None", "Enough"],
      correctIndex: 2,
      explanation: "'proposals' là danh từ số nhiều ➔ loại Much, Little (dùng cho Nkđđ). Hợp nghĩa 'phải sửa lại chúng' ➔ chọn 'None' (Không đề xuất nào đạt)."
    },
    {
      id: "mcq_11",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "The sales figures for real vanilla extract are much higher than _______ of imitation vanilla.",
      options: ["that", "either", "those", "both"],
      correctIndex: 2,
      explanation: "Chỗ trống thay thế cho danh từ số nhiều đã nêu trước đó ('sales figures') trong cấu trúc so sánh ➔ dùng 'those'."
    },
    {
      id: "mcq_12",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "Granolin Café offers discount coupons to _______ who post about it on social media.",
      options: ["those", "them", "anyone", "another"],
      correctIndex: 0,
      explanation: "Cấu trúc kinh điển: 'those who' (= people who) + V số nhiều ('post'). Nếu dùng 'anyone who' thì V phải chia 'posts'."
    },
    {
      id: "mcq_13",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "The packages in this shipment should be handled with care, as _______ contain fragile goods.",
      options: ["each", "such", "everything", "many"],
      correctIndex: 3,
      explanation: "Động từ 'contain' chia nguyên mẫu Vo (số nhiều) ➔ chọn 'many'. (each và everything chỉ đi với Vs)."
    },
    {
      id: "mcq_14",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "Although high-end laptop computers attract a lot of attention, people actually buy affordable _______.",
      options: ["another", "other", "everything", "ones"],
      correctIndex: 3,
      explanation: "'ones' là đại từ thay thế cho danh từ đếm được số nhiều đã nhắc trước đó ('laptop computers')."
    },
    {
      id: "mcq_15",
      category: "5_2",
      categoryLabel: "5.2 Đại từ & Bất định",
      question: "The artist will conduct a three-week workshop at _______ studio.",
      options: ["she", "her", "hers", "herself"],
      correctIndex: 1,
      explanation: "Bước 2 (___ NP): Phía sau chỗ trống là danh từ 'studio' ➔ bắt buộc chọn Tính từ sở hữu (TTSH) là 'her' (TTSH + N)."
    },

    // --- UNIT 5.3: GIỚI TỪ, PHRASAL VERBS & LIÊN TỪ (8 câu) ---
    {
      id: "mcq_16",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "All timesheets for the month of June must be submitted _______ 5:00 p.m. this Friday.",
      options: ["within", "by", "until", "for"],
      correctIndex: 1,
      explanation: "'by + mốc thời gian' mang nghĩa 'trước / chậm nhất là...' (hạn nộp bài / deadline). 'within' + khoảng thời gian."
    },
    {
      id: "mcq_17",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "_______ the month of August, the Rochester Modern Art Gallery will be closed for renovations.",
      options: ["Between", "At", "Inside", "Throughout"],
      correctIndex: 3,
      explanation: "'Throughout + khoảng thời gian' = trong suốt (suốt cả tháng 8)."
    },
    {
      id: "mcq_18",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "_______ the extreme weather conditions, several roads in the national park will temporarily be closed.",
      options: ["Except", "According to", "In light of", "Prior to"],
      correctIndex: 2,
      explanation: "'In light of + NP' = xét đến, bởi vì (xét đến điều kiện thời tiết khắc nghiệt, nhiều con đường sẽ tạm đóng)."
    },
    {
      id: "mcq_19",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "_______ budget constraints, all full-time employees will receive a 3 percent salary increase.",
      options: ["Despite", "Because", "In", "Besides"],
      correctIndex: 0,
      explanation: "Sau chỗ trống là Cụm danh từ ('budget constraints') và 2 vế mang nghĩa tương phản nhượng bộ ➔ chọn giới từ 'Despite' (mặc dù)."
    },
    {
      id: "mcq_20",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "Annual bonuses will continue to be awarded to sales representatives _______ our sales volumes remain high.",
      options: ["as long as", "by means of", "in addition to", "with regard to"],
      correctIndex: 0,
      explanation: "Phía sau chỗ trống là một Mệnh đề (S 'our sales volumes' + V 'remain') ➔ phải chọn Liên từ 'as long as' (miễn là). 3 đáp án kia là Giới từ."
    },
    {
      id: "mcq_21",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "_______ the terms of the merger were agreed to at the meeting, they still must be formally approved.",
      options: ["Rather than", "In spite of", "Regarding", "Even though"],
      correctIndex: 3,
      explanation: "Phía sau là Mệnh đề (the terms ... were agreed) và ý nhượng bộ ➔ chọn Liên từ 'Even though' (mặc dù). 'In spite of' là giới từ (+ NP/Ving)."
    },
    {
      id: "mcq_22",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "Depending on _______ your room was occupied the previous night, early check-in may be available.",
      options: ["that", "where", "either", "whether"],
      correctIndex: 3,
      explanation: "Sau giới từ 'on' mang nghĩa 'tùy thuộc vào việc LIỆU RẰNG phòng có người ở tối trước hay không' ➔ chọn 'whether'."
    },
    {
      id: "mcq_23",
      category: "5_3",
      categoryLabel: "5.3 Giới từ & Liên từ",
      question: "All employees must _______ the new safety regulations to ensure a secure workplace.",
      options: ["comply with", "look into", "turn down", "put off"],
      correctIndex: 0,
      explanation: "'comply with' (= abide by / adhere to) = tuân theo quy định."
    },

    // --- UNIT 5.4: ĐỘNG TỪ, HÒA HỢP S-V, THÌ, BỊ ĐỘNG & GIẢ ĐỊNH (9 câu) ---
    {
      id: "mcq_24",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "The number of applicants for the marketing position _______ significantly this year.",
      options: ["have increased", "has increased", "are increasing", "were increased"],
      correctIndex: 1,
      explanation: "Quy tắc vàng: 'The number of + Ns' luôn chia động từ SỐ ÍT ➔ 'has increased'. (Ngược lại 'A number of + Ns' mới chia số nhiều)."
    },
    {
      id: "mcq_25",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "The quality of the raw materials used in these products _______ strictly inspected.",
      options: ["are", "were", "is", "have been"],
      correctIndex: 2,
      explanation: "Quy tắc 'A giới từ B': Chủ ngữ chính là 'The quality' (không đếm được/số ít), đứng trước giới từ 'of' ➔ chia động từ số ít 'is'."
    },
    {
      id: "mcq_26",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "We will leave for the airport as soon as the manager _______ at the office.",
      options: ["will arrive", "arrives", "arrived", "arriving"],
      correctIndex: 1,
      explanation: "Bẫy mệnh đề thời gian tương lai (after/before/when/as soon as): KHÔNG chia 'will', bắt buộc chia Hiện tại đơn ➔ 'arrives'."
    },
    {
      id: "mcq_27",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "Doctors recommend that a person over 60 _______ regularly to maintain good health.",
      options: ["exercises", "exercised", "exercise", "will exercise"],
      correctIndex: 2,
      explanation: "Thể giả định (recommend/suggest/require/insist + that + S + [should] + Vo) ➔ chọn động từ nguyên mẫu 'exercise' (không chia -s)."
    },
    {
      id: "mcq_28",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "It is critical that your password _______ changed every three months for security.",
      options: ["is", "will be", "be", "was"],
      correctIndex: 2,
      explanation: "Thể giả định (It is critical/important/necessary + that + S + [should] + be + V3/ed) ➔ chọn nguyên mẫu 'be'."
    },
    {
      id: "mcq_29",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "By the time the new branch opens next month, all equipment _______ installed.",
      options: ["will have been", "has been", "will be installing", "installed"],
      correctIndex: 0,
      explanation: "'By the time + Hiện tại đơn (opens next month)' ➔ Vế chính chia Tương lai hoàn thành. Equipment được lắp đặt (bị động) ➔ 'will have been'."
    },
    {
      id: "mcq_30",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "The monthly financial report _______ by the accounting team at the moment.",
      options: ["is preparing", "is being prepared", "has prepared", "prepares"],
      correctIndex: 1,
      explanation: "'at the moment' = Hiện tại tiếp diễn. Chủ ngữ 'report' chịu tác động (được chuẩn bị) ➔ Bị động HTTD: 'is being prepared'."
    },
    {
      id: "mcq_31",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "Implementing the new tracking software _______ among the company's top priorities this year.",
      options: ["are", "were", "is", "have been"],
      correctIndex: 2,
      explanation: "Chủ ngữ là Danh động từ V-ing ('Implementing the new tracking software') ➔ luôn chia động từ số ít 'is'."
    },
    {
      id: "mcq_32",
      category: "5_4",
      categoryLabel: "5.4 Động từ & Thì",
      question: "The Darlingstone Hotel _______ a complimentary breakfast to all of its guests.",
      options: ["offering", "to offer", "is offering", "offered to"],
      correctIndex: 2,
      explanation: "Phụ lục 3: Câu chưa có V chính ➔ loại ngay V phụ ('offering', 'to offer'). Phía sau có Cụm N ('a complimentary breakfast') ➔ Chủ động 'is offering'."
    },

    // --- UNIT 5.5: MỆNH ĐỀ PHÂN TỪ & MỆNH ĐỀ QUAN HỆ (8 câu) ---
    {
      id: "mcq_33",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "Because _______ by the recent software update, the IT technician contacted customer support.",
      options: ["frustrating", "frustrated", "frustrate", "frustration"],
      correctIndex: 1,
      explanation: "Rút gọn mệnh đề trạng ngữ bị động ('Because the IT technician was frustrated by...') ➔ Bỏ S và 'be', giữ lại V3/ed 'frustrated'."
    },
    {
      id: "mcq_34",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "Since _______ near the city center, the boutique hotel attracts many international tourists.",
      options: ["locating", "locate", "located", "is located"],
      correctIndex: 2,
      explanation: "Rút gọn mệnh đề bị động ('Since it is located near...') ➔ bỏ S & 'be', còn lại V3/ed 'located'."
    },
    {
      id: "mcq_35",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "The café _______ we usually meet for our weekly coffee is closed for renovations today.",
      options: ["which", "that", "at which", "at that"],
      correctIndex: 2,
      explanation: "Phía sau đủ S + V ('we usually meet') nên cần Trạng từ QH ('where' hoặc 'at which'). Cấm dùng 'that' sau giới từ ('at that' ❌)."
    },
    {
      id: "mcq_36",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "The CEO, _______ has over 20 years of management experience, will give the keynote speech.",
      options: ["that", "whom", "who", "whose"],
      correctIndex: 2,
      explanation: "CẤM dùng 'that' sau dấu phẩy! Chỗ trống thay cho người ('The CEO') làm chủ ngữ trước V ('has') ➔ chọn 'who'."
    },
    {
      id: "mcq_37",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "The employee _______ performance exceeded expectations received a generous year-end bonus.",
      options: ["who", "whom", "whose", "which"],
      correctIndex: 2,
      explanation: "Giữa 2 danh từ ('The employee' và 'performance' - hiệu suất của nhân viên) ➔ dùng Đại từ quan hệ sở hữu 'whose' (whose + N + V)."
    },
    {
      id: "mcq_38",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "The prize will go to _______ finishes the quarterly sales challenge first.",
      options: ["who", "whoever", "whomever", "whatever"],
      correctIndex: 1,
      explanation: "Cần Đại từ quan hệ kép (= any person who / bất kỳ ai mà) làm chủ ngữ cho 'finishes' ➔ chọn 'whoever'."
    },
    {
      id: "mcq_39",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "The documents _______ yesterday by the administrative assistant are on the manager's desk.",
      options: ["submitting", "submitted", "submit", "were submitted"],
      correctIndex: 1,
      explanation: "Câu đã có V chính ('are') ➔ loại 'submit', 'were submitted'. 'The documents' được nộp (bị động) ➔ rút gọn MĐQH bằng V3/ed 'submitted'."
    },
    {
      id: "mcq_40",
      category: "5_5",
      categoryLabel: "5.5 MĐQH & Rút gọn",
      question: "The employees _______ in the sales department attend team briefings daily.",
      options: ["work", "working", "worked", "are working"],
      correctIndex: 1,
      explanation: "Câu đã có V chính ('attend') ➔ loại 'work', 'are working'. Nhân viên tự làm việc (chủ động) ➔ rút gọn MĐQH bằng V-ing 'working'."
    },

    // --- UNIT 5.6: SO SÁNH & CÂU ĐIỀU KIỆN + ĐẢO NGỮ (8 câu) ---
    {
      id: "mcq_41",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "Of the two games, no one thought the previous one was _______ exciting game.",
      options: ["much", "most", "the most", "the more"],
      correctIndex: 3,
      explanation: "Bẫy kinh điển P.123: So sánh giữa ĐÚNG 2 đối tượng ('Of the two games') ➔ dùng 'the + so sánh hơn' = 'the more exciting game' (KHÔNG dùng the most)."
    },
    {
      id: "mcq_42",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "Experienced marketing specialists are expected to have _______ higher productivity than recent graduates.",
      options: ["much", "more", "so", "very"],
      correctIndex: 0,
      explanation: "'higher' đã là so sánh hơn ➔ không thêm 'more' hay 'very'. Dùng 'much / far / even' để nhấn mạnh cho so sánh hơn."
    },
    {
      id: "mcq_43",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "The Mays Family Creamery uses the _______ best ingredients to make its ice cream.",
      options: ["so", "such", "very", "much"],
      correctIndex: 2,
      explanation: "Để nhấn mạnh trước So sánh nhất ('the ... best') ➔ dùng cụm cố định 'the very best' (tốt nhất có thể)."
    },
    {
      id: "mcq_44",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "Ms. Lee decided to focus on improving customer service _______ launching new products.",
      options: ["rather than", "instead", "as well as", "more than"],
      correctIndex: 0,
      explanation: "Cấu trúc 'A rather than B' (tập trung vào A thay vì B). ('instead' muốn nối V-ing phải có 'of': instead of)."
    },
    {
      id: "mcq_45",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "Ms. Cathy should receive the revised proposal by e-mail this afternoon _______.",
      options: ["later", "lately", "the latest", "at the latest"],
      correctIndex: 3,
      explanation: "Cụm so sánh cố định: 'at the latest' (muộn nhất là, chậm nhất là)."
    },
    {
      id: "mcq_46",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "_______ the customer have any trouble accessing the portal, please contact technical support immediately.",
      options: ["If", "Should", "Were", "Had"],
      correctIndex: 1,
      explanation: "Đảo ngữ Câu điều kiện loại 1: 'Should + S + Vo'. Chủ ngữ 'the customer' là số ít nhưng động từ 'have' ở nguyên mẫu Vo nên không thể dùng 'If' (If cần 'has'), bắt buộc chọn đảo ngữ 'Should'!"
    },
    {
      id: "mcq_47",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "_______ Greenie asked her teacher earlier, he would have answered all of her questions.",
      options: ["If", "Should", "Were", "Had"],
      correctIndex: 3,
      explanation: "Vế sau là 'would have answered' (ĐK Loại 3). Vế trước có 'asked' (V3) mà không có 'had' bên trong ➔ Đảo ngữ ĐK Loại 3: 'Had + S + V3' ➔ chọn 'Had'."
    },
    {
      id: "mcq_48",
      category: "5_6",
      categoryLabel: "5.6 So sánh & ĐK",
      question: "_______ I you, I would accept the job offer immediately.",
      options: ["If", "Was", "Were", "Had"],
      correctIndex: 2,
      explanation: "Vế sau là 'would accept' (ĐK Loại 2). Đảo ngữ ĐK Loại 2 với 'be': 'Were + S + phần miêu tả' ('Were I you' = 'If I were you')."
    }
  ]
};

if (typeof window !== "undefined") {
  window.TOEIC_GRAMMAR_DATA = TOEIC_GRAMMAR_DATA;
}
