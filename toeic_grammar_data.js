/* =========================================================================
   TOEIC GRAMMAR DATASET - UNIT 5: CÂU ĐƠN & DANH TỪ
   Giáo trình AGENA English Center • Biên soạn chuẩn bài giảng
   ========================================================================= */

var TOEIC_GRAMMAR_DATA = {
  unitId: "unit_5_simple_sentences_and_nouns",
  unitTitle: "Chương 5: Tổng Ôn Ngữ Pháp TOEIC Toàn Diện",
  unitSubtitle: "Full Unit 5.0 → 5.6 + Bí Kíp Trắc Nghiệm Phụ Lục 2 & 3",
  description: "Phao ôn thi 1 trang, toàn bộ lý thuyết 5.0 → 5.6 (Câu đơn, Danh-Tính-Trạng, Đại từ, Giới/Liên từ, Động từ & Thì, MĐQH & Rút gọn, So sánh & ĐK) + 48 câu Trắc Nghiệm A/B/C/D.",

  // 1. NỘI DUNG LÝ THUYẾT TOÀN CHƯƠNG 5 (25 CHUYÊN ĐỀ)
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
      id: "topic_chien_luoc_cau_lien_ket",
      category: "gioi_lien_tu",
      categoryLabel: "📕 Giới từ & Liên từ",
      icon: "🔗",
      title: "5. Chiến Lược Câu Liên Kết: 21 Trạng Từ Liên Kết & Phân Biệt 3 Loại",
      badge: "Câu Liên Kết • Mục 3a & 3b",
      contentHtml: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div class="p-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white shadow-sm">
            <h5 class="font-black text-sm sm:text-base">3a. Bảng 21 Trạng Từ Liên Kết Thường Xuất Hiện (Học Thuộc)</h5>
            <p class="text-[11px] text-indigo-100 mt-0.5">Bấm vào tab Từ vựng &rarr; chọn bài <strong>"🔗 Trạng Từ Liên Kết Thường Xuất Hiện (21 Từ)"</strong> để ôn Flashcard, Nghe &amp; Gõ từ.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            <div class="p-3 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-1">
              <div class="font-black text-blue-900 pb-1 border-b border-blue-200">➡️ VÌ VẬY (Kết quả)</div>
              <ul class="space-y-0.5 font-semibold text-slate-800">
                <li>• <strong>Therefore</strong></li>
                <li>• <strong>Thus</strong></li>
                <li>• <strong>As a result</strong></li>
                <li>• <strong>Consequently</strong></li>
              </ul>
            </div>
            <div class="p-3 bg-rose-50/80 rounded-2xl border border-rose-200 space-y-1">
              <div class="font-black text-rose-900 pb-1 border-b border-rose-200">⚖️ TUY NHIÊN (Tương phản)</div>
              <ul class="space-y-0.5 font-semibold text-slate-800">
                <li>• <strong>However</strong></li>
                <li>• <strong>In contrast</strong></li>
                <li>• <strong>On the other hand</strong></li>
                <li>• <strong>Nevertheless</strong></li>
              </ul>
            </div>
            <div class="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-1">
              <div class="font-black text-emerald-900 pb-1 border-b border-emerald-200">➕ HƠN NỮA (Bổ sung)</div>
              <ul class="space-y-0.5 font-semibold text-slate-800">
                <li>• <strong>Besides</strong></li>
                <li>• <strong>Furthermore</strong></li>
                <li>• <strong>Moreover</strong></li>
                <li>• <strong>In addition</strong></li>
              </ul>
            </div>
            <div class="p-3 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-1">
              <div class="font-black text-amber-950 pb-1 border-b border-amber-200">🎯 9 TỪ ĐẶC BIỆT HAY GẶP</div>
              <ul class="space-y-0.5 text-slate-800">
                <li>• <strong>Likewise</strong>: <em>tương tự vậy</em></li>
                <li>• <strong>If so</strong>: <em>nếu đúng vậy</em></li>
                <li>• <strong>Otherwise</strong>: <em>nếu không thì</em></li>
                <li>• <strong>Instead</strong>: <em>thay vào đó</em></li>
                <li>• <strong>For instance</strong>: <em>ví dụ như</em></li>
                <li>• <strong>Then</strong>: <em>sau đó</em></li>
                <li>• <strong>Meanwhile</strong>: <em>trong khi đó</em></li>
                <li>• <strong>Namely</strong>: <em>cụ thể là</em></li>
                <li>• <strong>In short</strong>: <em>tóm lại</em></li>
              </ul>
            </div>
          </div>

          <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5 text-xs">
            <h5 class="font-extrabold text-slate-900">3b. Phân Biệt Trạng Từ Liên Kết — Liên Từ — Giới Từ (Rất Hay Bẫy!)</h5>
            <div class="space-y-2">
              <div class="p-2.5 bg-white rounded-xl border border-indigo-200">
                <div class="flex items-center justify-between mb-1">
                  <strong class="text-indigo-700">1. Trạng từ liên kết</strong>
                  <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-mono font-bold">Adv, + S + V</span>
                </div>
                <p class="italic text-slate-800">The weather conditions were poor. <strong>However,</strong> the construction was completed on schedule.</p>
                <p class="text-[11px] text-slate-500 mt-1">➔ Thường đứng một mình trước câu (sau dấu chấm <code>.</code> hoặc chấm phẩy <code>;</code> và có dấu phẩy <code>,</code> phía sau) để nối logic với câu trước.</p>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-emerald-200">
                <div class="flex items-center justify-between mb-1">
                  <strong class="text-emerald-700">2. Liên từ</strong>
                  <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-bold">Liên từ + S + V, S + V</span>
                </div>
                <p class="italic text-slate-800"><strong>Although</strong> the weather conditions were poor, the construction was completed on schedule.</p>
                <p class="text-[11px] text-slate-500 mt-1">➔ Nối hai mệnh đề lại trong cùng 1 câu; ngay sau liên từ là một mệnh đề (S + V).</p>
              </div>
              <div class="p-2.5 bg-white rounded-xl border border-amber-200">
                <div class="flex items-center justify-between mb-1">
                  <strong class="text-amber-700">3. Giới từ</strong>
                  <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-mono font-bold">Giới từ + NP / V-ing</span>
                </div>
                <p class="italic text-slate-800"><strong>Despite</strong> the poor weather conditions, the construction was completed on schedule.</p>
                <p class="text-[11px] text-slate-500 mt-1">➔ Sau giới từ là danh từ / cụm danh từ (NP) hoặc V-ing, không phải mệnh đề S+V.</p>
              </div>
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

  // 2. BỘ CÂU HỎI LUYỆN GÕ PHẢN XẠ (78 CÂU)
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
      acceptableAnswers: ["hơn thế nữa", "hon the nua", "hơn nữa", "hon nua", "thêm vào đó", "them vao do", "ngoài ra"],
      hint: "Quan hệ bổ sung: h... n...",
      explanation: "Moreover / Furthermore / Besides / In addition đều thuộc nhóm 'hơn nữa' (bổ sung thêm ý)."
    },
    {
      id: "gq_79",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Trạng từ liên kết 'Meanwhile' mang nghĩa là gì?",
      correctAnswer: "trong khi đó",
      acceptableAnswers: ["trong khi đó", "trong khi do", "trong lúc đó", "trong luc do"],
      hint: "t... k... đ...",
      explanation: "Meanwhile = trong khi đó (diễn tả hai việc xảy ra song song)."
    },
    {
      id: "gq_80",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Trạng từ liên kết 'Otherwise' mang nghĩa là gì?",
      correctAnswer: "nếu không thì",
      acceptableAnswers: ["nếu không thì", "neu khong thi", "không thì", "khong thi", "k0 thi", "ko thi"],
      hint: "n... k... t...",
      explanation: "Otherwise = nếu không thì (cảnh báo điều kiện ngược lại)."
    },
    {
      id: "gq_81",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Trạng từ liên kết 'Instead' mang nghĩa là gì?",
      correctAnswer: "thay vào đó",
      acceptableAnswers: ["thay vào đó", "thay vao do", "thay vì thế", "thay vi the"],
      hint: "t... v... đ...",
      explanation: "Instead = thay vào đó."
    },
    {
      id: "gq_82",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Cụm trạng từ liên kết 'For instance' mang nghĩa là gì?",
      correctAnswer: "ví dụ như",
      acceptableAnswers: ["ví dụ như", "vi du nhu", "ví dụ", "vi du", "chẳng hạn như", "chang han nhu"],
      hint: "v... d... n...",
      explanation: "For instance = For example = ví dụ như."
    },
    {
      id: "gq_83",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Trạng từ liên kết 'Namely' mang nghĩa là gì?",
      correctAnswer: "cụ thể là",
      acceptableAnswers: ["cụ thể là", "cu the la", "tức là", "tuc la"],
      hint: "c... t... l...",
      explanation: "Namely = cụ thể là (dùng để liệt kê chính xác đối tượng vừa nhắc)."
    },
    {
      id: "gq_84",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Trạng từ liên kết 'Likewise' mang nghĩa là gì?",
      correctAnswer: "tương tự vậy",
      acceptableAnswers: ["tương tự vậy", "tuong tu vay", "tương tự", "tuong tu", "tương tự như vậy"],
      hint: "t... t... v...",
      explanation: "Likewise = tương tự vậy."
    },
    {
      id: "gq_85",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Cụm 'If so' và 'In short' lần lượt mang nghĩa gì? (viết cách nhau bằng dấu phẩy)",
      correctAnswer: "nếu đúng vậy, tóm lại",
      acceptableAnswers: ["nếu đúng vậy, tóm lại", "neu dung vay, tom lai", "nếu vậy, tóm lại", "neu vay, tom lai"],
      hint: "nếu đ... v..., t... l...",
      explanation: "If so = nếu đúng vậy | In short = tóm lại."
    },
    {
      id: "gq_86",
      category: "gioi_lien_tu",
      topic: "Trạng từ liên kết",
      question: "Trong dạng câu 'The weather conditions were poor. ______, the construction was completed on schedule.' chọn loại từ gì (Trạng từ liên kết / Liên từ / Giới từ)?",
      correctAnswer: "trạng từ liên kết",
      acceptableAnswers: ["trạng từ liên kết", "trang tu lien ket", "adv"],
      hint: "Đứng đầu câu mới và ngay sau nó có dấu phẩy (,)",
      explanation: "Ô trống đứng một mình trước mệnh đề và theo sau bởi dấu phẩy (Adv,) để nối ý với câu trước ➔ chọn Trạng từ liên kết (However)."
    }
  ],

  // 3. BỘ 48 CÂU TRẮC NGHIỆM A/B/C/D ÔN THI TOÀN CHƯƠNG 5 (CHUẨN SÁCH BÀI TẬP & ĐỀ THI)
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
  ],

  // 4. BỘ 141 CÂU TRẮC NGHIỆM BÀI TẬP CÔ GIAO (Chuong5BaiTap)
  homeworkMcqQuestions: [
    {
      "id": "hw_1",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "All students in the business management class hold _______ college degrees.",
      "options": [
        "Late",
        "Developed",
        "Advanced",
        "Elated"
      ],
      "correctIndex": 2,
      "explanation": "'Advanced college degrees' = bằng cấp đại học trình độ cao (nâng cao). 'hold' + Adj + N."
    },
    {
      "id": "hw_2",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "In its _______ advertising campaign, Jaymor Tools demonstrates how reliable its products are.",
      "options": [
        "Current",
        "Relative",
        "Spacious",
        "Collected"
      ],
      "correctIndex": 0,
      "explanation": "'Current advertising campaign' = chiến dịch quảng cáo hiện tại."
    },
    {
      "id": "hw_3",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "ABC Truck Supplies has the _______ selection of mufflers in the state.",
      "options": [
        "Natural",
        "Wildest",
        "Overall",
        "Positive"
      ],
      "correctIndex": 1,
      "explanation": "Cụm 'the wildest selection' (tuyển chọn đa dạng/phong phú nhất)."
    },
    {
      "id": "hw_4",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The hotel's new Web site features an _______ collection of high-quality images.",
      "options": [
        "Absolute",
        "Efficient",
        "Impressive",
        "Undefeated"
      ],
      "correctIndex": 2,
      "explanation": "'an impressive collection' = bộ sưu tập ấn tượng."
    },
    {
      "id": "hw_5",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Rupert's Food Service uses _______ technology to track all of its shipments.",
      "options": [
        "Strict",
        "Numerous",
        "Advanced",
        "Crowded"
      ],
      "correctIndex": 2,
      "explanation": "'advanced technology' = công nghệ tiên tiến / trình độ cao."
    },
    {
      "id": "hw_6",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The hairstylists at Urbanite Salon have _______ experience working with a variety of hair products.",
      "options": [
        "Considering",
        "Considerable",
        "Considerate",
        "Considered"
      ],
      "correctIndex": 1,
      "explanation": "'considerable experience' = kinh nghiệm đáng kể. (Phân biệt: considerate = chu đáo)."
    },
    {
      "id": "hw_7",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "If you have already submitted your response, no _______ action is required.",
      "options": [
        "Bright",
        "Further",
        "Previous",
        "Average"
      ],
      "correctIndex": 1,
      "explanation": "'no further action' = không cần thêm hành động nào nữa."
    },
    {
      "id": "hw_8",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The Sun-Tech ceiling fan has received more than 15,000 five-star reviews from _______ customers.",
      "options": [
        "Satisfied",
        "Checked",
        "Adjusted",
        "Allowed"
      ],
      "correctIndex": 0,
      "explanation": "'satisfied customers' = những khách hàng hài lòng / thỏa mãn (tính từ -ed chỉ cảm xúc người)."
    },
    {
      "id": "hw_9",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Fresh and _______ apple-cider donuts are available at Oakcrest Orchard's retail shop for $6 per dozen.",
      "options": [
        "Eaten",
        "Open",
        "Tasty",
        "Free"
      ],
      "correctIndex": 2,
      "explanation": "'fresh and tasty' = tươi và ngon miệng (song song 2 tính từ miêu tả bánh)."
    },
    {
      "id": "hw_10",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The _______ information provided by Uniss Bank's brochure helps applicants understand the terms of their loans.",
      "options": [
        "Arbitrary",
        "Supplemental",
        "Superfluous",
        "Potential"
      ],
      "correctIndex": 1,
      "explanation": "'supplemental information' = thông tin bổ sung (giúp hiểu các điều khoản vay)."
    },
    {
      "id": "hw_11",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The clothing shop is _______ because it sells quality uniforms at competitive prices.",
      "options": [
        "successful",
        "successfully"
      ],
      "correctIndex": 0,
      "explanation": "Sau Linking Verb 'is' cần Tính từ 'successful' để bổ nghĩa cho chủ ngữ 'The clothing shop'."
    },
    {
      "id": "hw_12",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Ms. Simmons _______ conducted writing seminars while employed at the Norris Weekly Circular.",
      "options": [
        "frequent",
        "frequently"
      ],
      "correctIndex": 1,
      "explanation": "Trước động từ thường 'conducted' cần Trạng từ 'frequently' (thường xuyên)."
    },
    {
      "id": "hw_13",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The coordinators are asking the focus groups to provide _______ criticism.",
      "options": [
        "constructive",
        "constructively"
      ],
      "correctIndex": 0,
      "explanation": "Trước danh từ 'criticism' (sự phê bình/góp ý) cần Tính từ 'constructive' (mang tính xây dựng)."
    },
    {
      "id": "hw_14",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The aircraft is flying _______.",
      "options": [
        "high",
        "highly"
      ],
      "correctIndex": 0,
      "explanation": "Bẫy: 'high' vừa là Adj vừa là Adv chỉ độ cao vật lý (bay cao); còn 'highly' nghĩa là 'rất / đánh giá cao'."
    },
    {
      "id": "hw_15",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Monstad Construction, the company that will renovate our hotel lobby, comes _______ recommended.",
      "options": [
        "high",
        "highly"
      ],
      "correctIndex": 1,
      "explanation": "'highly recommended' = được gợi ý / đánh giá rất cao (trạng từ bổ nghĩa cho phân từ 'recommended')."
    },
    {
      "id": "hw_16",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The sofa sale at Seaview Furniture is _______ over, with just one day left to shop for discounted items.",
      "options": [
        "almost",
        "slightly",
        "only",
        "already"
      ],
      "correctIndex": 0,
      "explanation": "'almost over' = sắp kết thúc (vì chỉ còn 1 ngày nữa)."
    },
    {
      "id": "hw_17",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Rather than replace all machinery at once, engineers at the Hartford plant decided to replace it _______ over the next five years.",
      "options": [
        "slightly",
        "gradually",
        "familiarly",
        "previously"
      ],
      "correctIndex": 1,
      "explanation": "'gradually' = dần dần (thay thế dần trong 5 năm tới thay vì thay toàn bộ cùng lúc)."
    },
    {
      "id": "hw_18",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Although the job took _______ six hours to complete, the workers will be paid for a full eight-hour shift.",
      "options": [
        "during",
        "until",
        "right",
        "only"
      ],
      "correctIndex": 3,
      "explanation": "'only six hours' = chỉ mất 6 tiếng (nhưng vẫn được trả đủ lương ca 8 tiếng)."
    },
    {
      "id": "hw_19",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Geoff Flooring has been serving Pinellas County for _______ 100 years.",
      "options": [
        "proudly",
        "nearly",
        "normally",
        "finally"
      ],
      "correctIndex": 1,
      "explanation": "'nearly 100 years' = gần như 100 năm (Adv bổ nghĩa cho số lượng)."
    },
    {
      "id": "hw_20",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "The engineering team's productivity improved _______ once its members began using standing desks.",
      "options": [
        "slightly",
        "quite",
        "fairly",
        "closely"
      ],
      "correctIndex": 0,
      "explanation": "Sau động từ 'improved' chọn trạng từ 'slightly' (cải thiện nhẹ nhàng). 'quite/fairly' thường đứng trước Adj/Adv."
    },
    {
      "id": "hw_21",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "According to the assignment sheet, Ben Daigle is _______ working on an article about ocean pollution.",
      "options": [
        "recently",
        "currently",
        "eventually",
        "formerly"
      ],
      "correctIndex": 1,
      "explanation": "Thì Hiện tại tiếp diễn ('is ... working') đi với 'currently' (hiện tại đang)."
    },
    {
      "id": "hw_22",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Ms. Swan's résumé says that she was _______ the assistant director of operations for Wilhite, Inc.",
      "options": [
        "rarely",
        "shortly",
        "previously",
        "considerable"
      ],
      "correctIndex": 2,
      "explanation": "Thì Quá khứ đơn ('was') ➔ 'previously' (trước đây từng là)."
    },
    {
      "id": "hw_23",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Fargo Shopping Center will be closing _______ until the damage caused during the last storm has been repaired.",
      "options": [
        "equally",
        "energetically",
        "previously",
        "temporarily"
      ],
      "correctIndex": 3,
      "explanation": "'closing temporarily' = tạm thời đóng cửa (cho đến khi khắc phục xong thiệt hại)."
    },
    {
      "id": "hw_24",
      "category": "bt_5_1",
      "categoryLabel": "5.1 Adj & Adv",
      "question": "Debra Allen _______ transferred to the Berlin office to oversee the European subsidiaries.",
      "options": [
        "usually",
        "recently",
        "thoroughly",
        "approximately"
      ],
      "correctIndex": 1,
      "explanation": "Động từ quá khứ đơn 'transferred' ➔ 'recently' (gần đây mới chuyển công tác)."
    },
    {
      "id": "hw_25",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "He is a very _______ person.",
      "options": [
        "society",
        "sociable",
        "sociably",
        "socially"
      ],
      "correctIndex": 1,
      "explanation": "Cấu trúc cụm danh từ: MT (a) + Adv (very) + [Adj] + N (person) ➔ chọn Tính từ 'sociable' (hòa đồng)."
    },
    {
      "id": "hw_26",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Investors have to use financial information on major companies, which is _______ accessible and clearly presented online.",
      "options": [
        "readily",
        "ready",
        "readiness",
        "reading"
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc: be (is) + [Adv] + Adj (accessible) ➔ chọn Trạng từ 'readily' (sẵn sàng/dễ dàng)."
    },
    {
      "id": "hw_27",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "A new schedule has been proposed as an _______ to the existing one in order to meet the deadline.",
      "options": [
        "alternative",
        "alternatives",
        "alternatively",
        "alternativeness"
      ],
      "correctIndex": 0,
      "explanation": "Sau mạo từ 'an' và trước giới từ 'to' ➔ cần Danh từ đếm được số ít. Bẫy đuôi -ive làm N: 'alternative' (giải pháp thay thế)."
    },
    {
      "id": "hw_28",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Even if residents in the area have shown strong _______ to the project, the city government may not be hesitant to proceed with it.",
      "options": [
        "resisting",
        "resistant",
        "resisted",
        "resistance"
      ],
      "correctIndex": 3,
      "explanation": "Sau Tính từ 'strong' cần Danh từ: 'strong resistance' (sự phản đối mạnh mẽ)."
    },
    {
      "id": "hw_29",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Along with the beautiful forests and delicious food, Safari Island also offers _______ outdoor activities for travelers.",
      "options": [
        "numerous",
        "numbering",
        "numerously",
        "number"
      ],
      "correctIndex": 0,
      "explanation": "Trước cụm danh từ 'outdoor activities' cần Tính từ 'numerous' (nhiều, đa dạng)."
    },
    {
      "id": "hw_30",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "It has become increasingly evident that the role of universities is changing, so they should be more _______ to the needs and desires of students with disabilities.",
      "options": [
        "attentively",
        "attentive",
        "attention",
        "attend"
      ],
      "correctIndex": 1,
      "explanation": "Sau 'be more' cần Tính từ 'attentive' (chú tâm, quan tâm)."
    },
    {
      "id": "hw_31",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The greatest _______ of our bank is the personal relationship we build with each of our customers.",
      "options": [
        "strong",
        "strongly",
        "strength",
        "strengthen"
      ],
      "correctIndex": 2,
      "explanation": "Trong cụm [The greatest ___] đứng trước 'of' ➔ cần Danh từ 'strength' (điểm mạnh)."
    },
    {
      "id": "hw_32",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Parry Travel and XR Travel Services charge two very different _______ for similar vacation packages.",
      "options": [
        "price",
        "pricing",
        "prices",
        "to price"
      ],
      "correctIndex": 2,
      "explanation": "Sau 'two very different' cần Danh từ đếm được số nhiều ➔ 'prices' (mức giá)."
    },
    {
      "id": "hw_33",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "One reason that the economy of the country is doing so well is that people now have more discretionary funds at their _______.",
      "options": [
        "dispose",
        "disposing",
        "disposal",
        "disposes"
      ],
      "correctIndex": 2,
      "explanation": "Sau TTSH 'their' cần Danh từ. Bẫy đuôi -al chỉ là Danh từ: 'disposal' (cụm 'at one's disposal' = tùy ý sử dụng)."
    },
    {
      "id": "hw_34",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Shin Inc. acquired one of the biggest snack _______ in Malaysia to expand its presence into the South Asian market.",
      "options": [
        "manufacturers",
        "manufacture",
        "manufactured",
        "manufacturing"
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc 'one of the + so sánh nhất + N_số nhiều' ➔ 'manufacturers' (các nhà sản xuất)."
    },
    {
      "id": "hw_35",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The Baileyshire city government issued an _______ that the cold temperatures could cause ice to form on roadways.",
      "options": [
        "advice",
        "advised",
        "adviser",
        "advisory"
      ],
      "correctIndex": 3,
      "explanation": "Bẫy hay ra thi: 'an' chỉ đi với N đếm được số ít! 'advice' (lời khuyên) là N không đếm được nên loại; 'advisory' (bản thông báo/cảnh báo) hợp nghĩa hơn 'adviser' (người cố vấn)."
    },
    {
      "id": "hw_36",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The film At All Hours _______ depicts the inner workings of the banking world.",
      "options": [
        "brilliant",
        "brilliance",
        "brilliantly",
        "most brilliant"
      ],
      "correctIndex": 2,
      "explanation": "Đứng giữa Chủ ngữ ('The film...') và Động từ thường ('depicts') ➔ cần Trạng từ 'brilliantly' (một cách xuất sắc)."
    },
    {
      "id": "hw_37",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Since their materials are of exceedingly _______ quality, the mattresses will last at least ten years.",
      "options": [
        "high",
        "highly",
        "highs",
        "highest"
      ],
      "correctIndex": 0,
      "explanation": "Sau trạng từ 'exceedingly' và trước danh từ 'quality' ➔ cần Tính từ 'high' (chất lượng cực kỳ cao)."
    },
    {
      "id": "hw_38",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Ragan Digitech eyeglasses prevent eye strain caused by looking at digital screens for _______ periods of time.",
      "options": [
        "extended",
        "extent",
        "extension",
        "extending"
      ],
      "correctIndex": 0,
      "explanation": "Trước danh từ 'periods' cần Tính từ 'extended' (kéo dài: extended periods of time)."
    },
    {
      "id": "hw_39",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "International Consultants launched its new Web site sooner than _______ expected.",
      "options": [
        "originality",
        "original",
        "originally",
        "originals"
      ],
      "correctIndex": 2,
      "explanation": "Trước phân từ/động từ 'expected' cần Trạng từ 'originally' (ban đầu dự kiến)."
    },
    {
      "id": "hw_40",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The report shows that Malcom Telecom's new benefit packages have helped to increase employee _______.",
      "options": [
        "produce",
        "productivity",
        "productive",
        "productively"
      ],
      "correctIndex": 1,
      "explanation": "Sau ngoại động từ 'increase' và N phụ 'employee' ➔ cần Danh từ chính 'productivity' (năng suất làm việc)."
    },
    {
      "id": "hw_41",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Because the packaging machines have _______ broken down on the assembly line, factory officials have decided to replace them.",
      "options": [
        "repeat",
        "repeatedly",
        "repeated",
        "repetition"
      ],
      "correctIndex": 1,
      "explanation": "Cấu trúc vàng: have + [Adv] + V3/ed ('broken') ➔ chọn Trạng từ 'repeatedly' (liên tục / nhiều lần)."
    },
    {
      "id": "hw_42",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The analyst's commentary in the progress report was sharply _______ of the leadership team.",
      "options": [
        "critical",
        "critic",
        "critically",
        "criticism"
      ],
      "correctIndex": 0,
      "explanation": "Sau Linking Verb 'was' + Adv 'sharply' ➔ cần Tính từ 'critical' (chỉ trích, phê bình)."
    },
    {
      "id": "hw_43",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "A potential buyer will often get a strong first _______ about a house simply from viewing the entryway.",
      "options": [
        "impressive",
        "impressed",
        "impression",
        "impress"
      ],
      "correctIndex": 2,
      "explanation": "Cuối cụm danh từ [a strong first ___] ➔ cần Danh từ 'impression' (ấn tượng ban đầu)."
    },
    {
      "id": "hw_44",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "_______, Tinza Clothing's total sales have fallen very little despite its recent store closings.",
      "options": [
        "Interest",
        "Interesting",
        "Interestingly",
        "Interested"
      ],
      "correctIndex": 2,
      "explanation": "Đứng đầu câu, ngăn cách với mệnh đề bằng dấu phẩy ',' ➔ chọn Trạng từ bổ nghĩa cả câu 'Interestingly' (Thú vị thay)."
    },
    {
      "id": "hw_45",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Among the bidders for the town improvement initiative, Neuro Construction is the _______ winner.",
      "options": [
        "like",
        "liken",
        "likely",
        "likeness"
      ],
      "correctIndex": 2,
      "explanation": "Giữa mạo từ 'the' và Danh từ 'winner' cần Tính từ. 'likely' dù có đuôi -ly nhưng là Tính từ (có khả năng/triển vọng thắng)."
    },
    {
      "id": "hw_46",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Refreshments should be placed in the conference room _______ before the meeting begins.",
      "options": [
        "shortly",
        "short",
        "shortens",
        "shorter"
      ],
      "correctIndex": 0,
      "explanation": "Đứng cuối mệnh đề bổ nghĩa cho cụm thời gian 'before...' ➔ chọn Trạng từ 'shortly' (ngay trước khi)."
    },
    {
      "id": "hw_47",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The department head keeps a comprehensive file on each _______ that he is responsible for.",
      "options": [
        "individuality",
        "individual",
        "individualism",
        "individually"
      ],
      "correctIndex": 1,
      "explanation": "Sau 'each' cần Danh từ đếm được số ít chỉ người ➔ Bẫy đuôi -al: 'individual' (cá nhân)."
    },
    {
      "id": "hw_48",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The advertising budget is divided _______ among the three divisions in the marketing department.",
      "options": [
        "equal",
        "equals",
        "equality",
        "equally"
      ],
      "correctIndex": 3,
      "explanation": "Sau cụm động từ 'is divided' (được chia) cần Trạng từ 'equally' (một cách đồng đều)."
    },
    {
      "id": "hw_49",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "This year's conference tote bags were _______ donated by Etani Designs.",
      "options": [
        "generous",
        "generosity",
        "generously",
        "generosities"
      ],
      "correctIndex": 2,
      "explanation": "Cấu trúc vàng: be (were) + [Adv] + V3/ed (donated) ➔ chọn Trạng từ 'generously' (hào phóng)."
    },
    {
      "id": "hw_50",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The university library usually acquires _______ copies of best-selling books to meet students' demand.",
      "options": [
        "multiply",
        "multiple",
        "multiples",
        "multiplicity"
      ],
      "correctIndex": 1,
      "explanation": "Trước Danh từ 'copies' cần Tính từ 'multiple' (nhiều bản)."
    },
    {
      "id": "hw_51",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "We are planning a _______ for the Klemner Corporation's twentieth anniversary.",
      "options": [
        "celebration",
        "celebrated",
        "celebrity",
        "celebrate"
      ],
      "correctIndex": 0,
      "explanation": "Sau 'a' cần Danh từ số ít: 'celebration' (lễ kỷ niệm), hợp nghĩa hơn 'celebrity' (người nổi tiếng)."
    },
    {
      "id": "hw_52",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "The meeting notes were _______ deleted, but Mr. Hahm was able to recreate them from memory.",
      "options": [
        "accident",
        "accidental",
        "accidents",
        "accidentally"
      ],
      "correctIndex": 3,
      "explanation": "Cấu trúc vàng: be (were) + [Adv] + V3/ed (deleted) ➔ chọn Trạng từ 'accidentally' (vô tình bị xóa)."
    },
    {
      "id": "hw_53",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Corners Gym offers its members a free lesson in how to use _______ properly.",
      "options": [
        "weighs",
        "weights",
        "weighty",
        "weighed"
      ],
      "correctIndex": 1,
      "explanation": "Sau ngoại động từ 'use' cần Tân ngữ (Danh từ) ➔ 'weights' (tạ tập gym)."
    },
    {
      "id": "hw_54",
      "category": "bt_tu_loai",
      "categoryLabel": "Từ loại (Tr.70-74)",
      "question": "Next month, the Kneath House will host an exhibition of _______ furniture and clothing from the eighteenth century.",
      "options": [
        "authentic",
        "authentically",
        "authenticate",
        "authenticity"
      ],
      "correctIndex": 0,
      "explanation": "Trước cụm danh từ 'furniture and clothing' cần Tính từ 'authentic' (nguyên bản / xác thực)."
    },
    {
      "id": "hw_55",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Ms. Sieglak stated that the app design was based on _______ own research.",
      "options": [
        "she",
        "hers",
        "her",
        "herself"
      ],
      "correctIndex": 2,
      "explanation": "Bước 2 (___ NP): Phía sau là 'own research' (NP) và chủ thể là Ms. Sieglak ➔ chọn TTSH 'her'."
    },
    {
      "id": "hw_56",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "All employees should familiarize _______ with the company's policies and procedures.",
      "options": [
        "their",
        "them",
        "theirs",
        "themselves"
      ],
      "correctIndex": 3,
      "explanation": "Chủ ngữ 'All employees' thực hiện hành động tự làm quen lên chính mình (S = O) ➔ chọn ĐTPT 'themselves' (familiarize oneself with)."
    },
    {
      "id": "hw_57",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Former Sendai Company CEO Ken Nakata spoke about _______ career experiences.",
      "options": [
        "he",
        "his",
        "him",
        "himself"
      ],
      "correctIndex": 1,
      "explanation": "Bước 2 (___ NP): Trước cụm danh từ 'career experiences' ➔ chọn TTSH 'his'."
    },
    {
      "id": "hw_58",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Yong-Soo Cosmetics will not charge for items on back order until _______ have left our warehouse.",
      "options": [
        "them",
        "they",
        "themselves",
        "their"
      ],
      "correctIndex": 1,
      "explanation": "Bước 1 (___ V): Trước động từ 'have left' cần Chủ ngữ S thay cho 'items' ➔ chọn 'they'."
    },
    {
      "id": "hw_59",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Next month, Barder House Books will be holding _______ third author's hour in Cleveland.",
      "options": [
        "it",
        "itself",
        "its own",
        "its"
      ],
      "correctIndex": 3,
      "explanation": "Bước 2 (___ NP): Trước cụm danh từ 'third author's hour' ➔ chọn TTSH 'its'."
    },
    {
      "id": "hw_60",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Dr. Cho will visit the Teledarr Lab during the annual open house, since _______ may not have another chance to see it.",
      "options": [
        "hers",
        "she",
        "her",
        "herself"
      ],
      "correctIndex": 1,
      "explanation": "Bước 1 (___ V): Trước động từ 'may not have' cần Chủ ngữ S thay cho Dr. Cho ➔ chọn 'she'."
    },
    {
      "id": "hw_61",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Members of the Marvale marketing team claimed that _______ was the best design for the new corporate logo.",
      "options": [
        "they",
        "them",
        "theirs",
        "their"
      ],
      "correctIndex": 2,
      "explanation": "Bước 1 (___ V): Trước động từ số ít 'was' và thay cho 'their design' ➔ chọn Đại từ sở hữu 'theirs' (không chọn 'they' vì 'they' đi với 'were')."
    },
    {
      "id": "hw_62",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "The annual report will be ready after _______ make the necessary revisions.",
      "options": [
        "I",
        "me",
        "myself",
        "my"
      ],
      "correctIndex": 0,
      "explanation": "Bước 1 (___ V): Trước động từ 'make' cần Chủ ngữ S ➔ chọn 'I'."
    },
    {
      "id": "hw_63",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Ms. Cartwright told her team members that she wanted _______ to streamline the company's assembly process.",
      "options": [
        "theirs",
        "they",
        "them",
        "themselves"
      ],
      "correctIndex": 2,
      "explanation": "Bước 3 (V ___): Sau ngoại động từ 'wanted' (muốn AI làm gì: want + O + to Vo) ➔ chọn Tân ngữ 'them'."
    },
    {
      "id": "hw_64",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Hold the tomato seedling gently by the stem in order to avoid harming _______ roots.",
      "options": [
        "its",
        "at",
        "that",
        "in"
      ],
      "correctIndex": 0,
      "explanation": "Bước 2 (___ NP): Trước danh từ 'roots' (rễ của cây cà chua non) ➔ chọn TTSH 'its'."
    },
    {
      "id": "hw_65",
      "category": "bt_5_2",
      "categoryLabel": "5.2 Đại từ",
      "question": "Because _______ of the board members have scheduling conflicts, the board meeting will be moved to a date when all can attend.",
      "options": [
        "any",
        "everybody",
        "those",
        "some"
      ],
      "correctIndex": 3,
      "explanation": "Động từ 'have' chia số nhiều và câu khẳng định ('vì một vài thành viên bị trùng lịch') ➔ chọn 'some'."
    },
    {
      "id": "hw_66",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Lehua Vacation Club members will receive double points _______ the month of August at participating hotels.",
      "options": [
        "onto",
        "above",
        "during",
        "between"
      ],
      "correctIndex": 2,
      "explanation": "'during the month of August' = trong suốt tháng Tám."
    },
    {
      "id": "hw_67",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Airline representatives must handle a wide range of passenger issues, _______ missed connections to lost luggage.",
      "options": [
        "from",
        "under",
        "on",
        "against"
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc 'from A to B' (từ việc lỡ chuyến bay đến việc thất lạc hành lý)."
    },
    {
      "id": "hw_68",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "_______ the closure of Verdigold Transport Services, we are looking for a new shipping company.",
      "options": [
        "In spite of",
        "Just as",
        "In light of",
        "According to"
      ],
      "correctIndex": 2,
      "explanation": "'In light of + NP' = xét đến / bởi vì (xét đến việc công ty vận tải đóng cửa nên chúng tôi tìm công ty mới)."
    },
    {
      "id": "hw_69",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Mr. Peterson will travel _______ the Tokyo office for the annual meeting.",
      "options": [
        "to",
        "through",
        "in",
        "over"
      ],
      "correctIndex": 0,
      "explanation": "'travel to + địa điểm' = đi đến văn phòng Tokyo."
    },
    {
      "id": "hw_70",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Our premium day tour takes visitors to historic sites _______ the Aprico River.",
      "options": [
        "onto",
        "since",
        "inside",
        "along"
      ],
      "correctIndex": 3,
      "explanation": "'along the Aprico River' = dọc theo bờ sông Aprico."
    },
    {
      "id": "hw_71",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "_______ the rules, overnight parking is not permitted at the clubhouse facility.",
      "options": [
        "Prior to",
        "Except for",
        "Instead of",
        "According to"
      ],
      "correctIndex": 3,
      "explanation": "'According to the rules' = theo quy định."
    },
    {
      "id": "hw_72",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "The community picnic will be held _______ the park behind the Seltzer Public Library.",
      "options": [
        "in",
        "all",
        "for",
        "here"
      ],
      "correctIndex": 0,
      "explanation": "'in the park' = trong công viên (giới từ chỉ địa điểm)."
    },
    {
      "id": "hw_73",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "It is wise to check a company's dress code _______ visiting its head office.",
      "options": [
        "so",
        "how",
        "like",
        "before"
      ],
      "correctIndex": 3,
      "explanation": "'before + V-ing' = trước khi đến thăm trụ sở chính."
    },
    {
      "id": "hw_74",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Registration for the Marketing Coalition Conference is now open _______ September 30.",
      "options": [
        "until",
        "into",
        "yet",
        "while"
      ],
      "correctIndex": 0,
      "explanation": "'until + mốc thời gian' = mở đăng ký cho đến hết ngày 30 tháng 9."
    },
    {
      "id": "hw_75",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Two Australian companies are developing new smartphones, but it is unclear _______ phone will become available first.",
      "options": [
        "if",
        "which",
        "before",
        "because"
      ],
      "correctIndex": 1,
      "explanation": "Có 2 hãng được nêu ra ➔ 'which phone' = chiếc điện thoại nào sẽ ra mắt trước."
    },
    {
      "id": "hw_76",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "_______ your order is being processed, please call customer service with any questions.",
      "options": [
        "Still",
        "Either",
        "While",
        "Also"
      ],
      "correctIndex": 2,
      "explanation": "Phía sau là Mệnh đề tiếp diễn ('your order is being processed') ➔ dùng liên từ 'While' (Trong khi)."
    },
    {
      "id": "hw_77",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Ms. Sampson will not arrive at the convention _______ after our team's presentation.",
      "options": [
        "until",
        "lately",
        "from",
        "when"
      ],
      "correctIndex": 0,
      "explanation": "'not ... until after ...' = sẽ không đến cho đến tận sau khi bài thuyết trình kết thúc."
    },
    {
      "id": "hw_78",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "We hired Okafor Construction to do the renovation _______ it was not the lowest bidder on the project.",
      "options": [
        "if only",
        "alternatively",
        "whereas",
        "even though"
      ],
      "correctIndex": 3,
      "explanation": "Quan hệ nhượng bộ giữa 2 mệnh đề ('đã thuê ... mặc dù không phải nhà thầu giá thấp nhất') ➔ 'even though'."
    },
    {
      "id": "hw_79",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Our copy editors will review the manuscript _______ will not return it until the end of next week.",
      "options": [
        "or",
        "once",
        "either",
        "but"
      ],
      "correctIndex": 3,
      "explanation": "Hai vế đối lập ('sẽ duyệt bản thảo NHƯNG sẽ không trả lại cho đến cuối tuần tới') ➔ liên từ 'but'."
    },
    {
      "id": "hw_80",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "_______ she travels, Jacintha Flores collects samples of local fabrics and patterns.",
      "options": [
        "Wherever",
        "In addition to",
        "Either",
        "In contrast to"
      ],
      "correctIndex": 0,
      "explanation": "'Wherever she travels' = Bất cứ nơi đâu cô ấy đi du lịch (theo sau là S+V)."
    },
    {
      "id": "hw_81",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Ms. Charisse is taking on a new account _______ she finishes the Morrison project.",
      "options": [
        "with",
        "going",
        "after",
        "between"
      ],
      "correctIndex": 2,
      "explanation": "Phía sau là Mệnh đề ('she finishes...') ➔ cần Liên từ chỉ thời gian 'after' (sau khi)."
    },
    {
      "id": "hw_82",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "Remember to submit receipts for reimbursement _______ returning from a business trip.",
      "options": [
        "such as",
        "when",
        "then",
        "within"
      ],
      "correctIndex": 1,
      "explanation": "'when returning' (rút gọn của 'when you return') = khi quay về từ chuyến công tác."
    },
    {
      "id": "hw_83",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "_______ a recent surge in demand, Vanita's Catering is hiring four additional servers.",
      "options": [
        "Everywhere",
        "Possibly",
        "In total",
        "Owing to"
      ],
      "correctIndex": 3,
      "explanation": "Sau chỗ trống là Cụm danh từ ('a recent surge in demand') chỉ nguyên nhân ➔ giới từ 'Owing to' (nhờ vào / do)."
    },
    {
      "id": "hw_84",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "_______ you are a Doyon Art Museum member, you will have early access to special exhibitions.",
      "options": [
        "In that case",
        "Now that",
        "Throughout",
        "In order for"
      ],
      "correctIndex": 1,
      "explanation": "Phía sau là Mệnh đề ('you are...') ➔ Liên từ nhân quả 'Now that' (Vì giờ đây bạn đã là thành viên...)."
    },
    {
      "id": "hw_85",
      "category": "bt_5_3",
      "categoryLabel": "5.3 Giới & Liên từ",
      "question": "McGee Logistics will soon be able to purchase more trucks, _______ its loan application is approved.",
      "options": [
        "unless",
        "rather than",
        "regardless of",
        "assuming that"
      ],
      "correctIndex": 3,
      "explanation": "'assuming that + S+V' = giả sử rằng / miễn là (đơn vay được duyệt)."
    },
    {
      "id": "hw_86",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Members of the finance department _______ to Mr. Chua's lecture on risk avoidance.",
      "options": [
        "to be invited",
        "inviting",
        "invite",
        "are invited"
      ],
      "correctIndex": 3,
      "explanation": "Chưa có V chính ➔ loại (A), (B). Chủ ngữ 'Members' (số nhiều) được mời (bị động, không có O) ➔ 'are invited'."
    },
    {
      "id": "hw_87",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "We cannot send the store's coupon booklet to the printers until it _______ by Ms. Jeon.",
      "options": [
        "is approving",
        "approves",
        "has been approved",
        "will be approved"
      ],
      "correctIndex": 2,
      "explanation": "Mệnh đề thời gian sau 'until' KHÔNG chia 'will' (loại D). 'it' (booklet) được duyệt (bị động + 'by Ms. Jeon') ➔ 'has been approved'."
    },
    {
      "id": "hw_88",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Once everyone _______, we can begin the conference call.",
      "options": [
        "arrived",
        "is arriving",
        "to arrive",
        "has arrived"
      ],
      "correctIndex": 3,
      "explanation": "Sau 'Once' (một khi, mệnh đề thời gian hướng tới hiện tại/tương lai 'can begin') và 'everyone' số ít ➔ 'has arrived'."
    },
    {
      "id": "hw_89",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "We _______ that you bring a portfolio of work samples to the interview.",
      "options": [
        "was asking",
        "having asked",
        "ask",
        "asks"
      ],
      "correctIndex": 2,
      "explanation": "Chủ ngữ 'We' (số nhiều) và câu chưa có V chính ➔ chọn 'ask'."
    },
    {
      "id": "hw_90",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "The new hires _______ for an orientation on May 10 at 9:00 A.M.",
      "options": [
        "to be gathering",
        "will gather",
        "gathering",
        "to gather"
      ],
      "correctIndex": 1,
      "explanation": "Câu chưa có V chính ➔ loại tất cả V phụ (A), (C), (D) ➔ chọn 'will gather'."
    },
    {
      "id": "hw_91",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Kennedy Sports will _______ its end-of-season sale through the month of January.",
      "options": [
        "continuing",
        "continued",
        "continues",
        "continue"
      ],
      "correctIndex": 3,
      "explanation": "Sau động từ khiếm khuyết 'will' + Vo ➔ chọn 'continue'."
    },
    {
      "id": "hw_92",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Ms. Okada is _______ a new social media campaign at the request of our office manager.",
      "options": [
        "organize",
        "organized",
        "organizing",
        "organization"
      ],
      "correctIndex": 2,
      "explanation": "Phía sau có Tân ngữ ('a new social media campaign') ➔ Chủ động Hiện tại tiếp diễn: is + V-ing 'organizing'."
    },
    {
      "id": "hw_93",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Mr. Perez _______ as an industrial engineer at Gaberly Logistics for almost twenty years.",
      "options": [
        "employs",
        "to be employed",
        "is employing",
        "has been employed"
      ],
      "correctIndex": 3,
      "explanation": "Dấu hiệu 'for almost twenty years' ➔ Hiện tại hoàn thành; nghĩa bị động ('được tuyển dụng làm kỹ sư') ➔ 'has been employed'."
    },
    {
      "id": "hw_94",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "The financial review board has stated that no budget proposal may _______ ten pages.",
      "options": [
        "excessive",
        "excess",
        "exceeding",
        "exceed"
      ],
      "correctIndex": 3,
      "explanation": "Sau Modal Verb 'may' bắt buộc dùng động từ nguyên mẫu Vo ➔ 'exceed' (vượt quá)."
    },
    {
      "id": "hw_95",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "For the last fifteen years, Tatella, Inc. has _______ consistently among the nation's ten leading toy manufacturers.",
      "options": [
        "rank",
        "ranked",
        "ranking",
        "ranks"
      ],
      "correctIndex": 1,
      "explanation": "Sau 'has' trong thì Hiện tại hoàn thành ('For the last fifteen years') + V3/ed ➔ 'ranked'."
    },
    {
      "id": "hw_96",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Keymon restaurants can be _______ in a wide variety of locations, from urban centers to coastal towns.",
      "options": [
        "finding",
        "found",
        "having found",
        "find"
      ],
      "correctIndex": 1,
      "explanation": "Cấu trúc bị động với Modal Verb: 'can be + V3/ed' ➔ 'found'."
    },
    {
      "id": "hw_97",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Trains for Gruyville _______ at 9:00 A.M. Monday through Friday.",
      "options": [
        "depart",
        "is departed",
        "departs",
        "is departing"
      ],
      "correctIndex": 0,
      "explanation": "Lịch trình cố định hàng tuần dùng Hiện tại đơn; chủ ngữ 'Trains' số nhiều ➔ 'depart'."
    },
    {
      "id": "hw_98",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Royce Glass Company's free installation offer _______ from May 1 until August 31.",
      "options": [
        "extends",
        "extending",
        "extensive",
        "extensively"
      ],
      "correctIndex": 0,
      "explanation": "Câu chưa có V chính ➔ loại V-ing/Adj/Adv ➔ chọn 'extends' (chủ ngữ 'offer' số ít)."
    },
    {
      "id": "hw_99",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Maggie Williams, the purchasing manager, currently _______ requested supplies at the end of each week.",
      "options": [
        "ordered",
        "orders",
        "order",
        "ordering"
      ],
      "correctIndex": 1,
      "explanation": "'currently ... at the end of each week' (thói quen hiện tại) và chủ ngữ số ít 'Maggie Williams' ➔ 'orders'."
    },
    {
      "id": "hw_100",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Dr. Suzuki arrived for the awards ceremony on time even though her train _______ twenty minutes late.",
      "options": [
        "is leaving",
        "will leave",
        "to leave",
        "had left"
      ],
      "correctIndex": 3,
      "explanation": "Mệnh đề chính ở quá khứ ('arrived') ➔ hành động tàu rời đi dùng quá khứ ('had left')."
    },
    {
      "id": "hw_101",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "By the time the magazine article on home security devices _______ on the newsstands, the pricing information was already outdated.",
      "options": [
        "appears",
        "appeared",
        "will appear",
        "appearing"
      ],
      "correctIndex": 1,
      "explanation": "Vế chính ở Quá khứ ('was already outdated') ➔ sau 'By the time' chia Quá khứ đơn 'appeared'."
    },
    {
      "id": "hw_102",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Because of a sudden decrease in sales, Mikkelsen Clothing suspended its current advertising campaign and _______ it substantially.",
      "options": [
        "to modify",
        "will modifying",
        "having modified",
        "modifying"
      ],
      "correctIndex": 2,
      "explanation": "Theo đáp án chữa trên lớp trong sách (loại 'to modify', 'will modifying' sai cấu trúc will+Ving) ➔ chọn (C) 'having modified'."
    },
    {
      "id": "hw_103",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Dave Minsent, a lawyer from Alsager, was _______ to serve on the town council.",
      "options": [
        "election",
        "electoral",
        "elect",
        "elected"
      ],
      "correctIndex": 3,
      "explanation": "Thể bị động Quá khứ đơn: 'was + V3/ed' ➔ 'elected' (được bầu chọn)."
    },
    {
      "id": "hw_104",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "All passengers _______ to stay seated while the bus is in motion.",
      "options": [
        "can require",
        "are required",
        "are requiring",
        "have required"
      ],
      "correctIndex": 1,
      "explanation": "Hành khách 'được yêu cầu' (bị động, phía sau không có Tân ngữ N mà là to V) ➔ 'are required'."
    },
    {
      "id": "hw_105",
      "category": "bt_5_4",
      "categoryLabel": "5.4 Động từ & Thì",
      "question": "Jae Kwon's collection of photographs _______ the subtle changes of light across the mountain landscape.",
      "options": [
        "exposes",
        "expose",
        "is exposed",
        "are exposing"
      ],
      "correctIndex": 0,
      "explanation": "Quy tắc 'A giới từ B': Chủ ngữ chính là 'collection' (số ít) trước giới từ 'of' ➔ chia V số ít chủ động 'exposes' (vì sau đó có NP 'the subtle changes...')."
    },
    {
      "id": "hw_106",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Small businesses _______ participate in the Get Ahead program will receive marketing tools to help them attract customers.",
      "options": [
        "that",
        "they",
        "what",
        "whoever"
      ],
      "correctIndex": 0,
      "explanation": "Thay thế cho danh từ chỉ vật/tổ chức ('Small businesses') làm chủ ngữ trước V ('participate') ➔ dùng ĐTQH 'that'."
    },
    {
      "id": "hw_107",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "The business card template _______ you have chosen does not have space for a large image.",
      "options": [
        "which",
        "what",
        "when",
        "whom"
      ],
      "correctIndex": 0,
      "explanation": "Thay thế cho N vật ('template') làm tân ngữ trước 'you have chosen' ➔ chọn 'which'."
    },
    {
      "id": "hw_108",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Trendy Style Fashions features a line of colorful suits and dresses for those customers _______ prefer vibrant clothing.",
      "options": [
        "them",
        "who",
        "it",
        "they"
      ],
      "correctIndex": 1,
      "explanation": "Thay thế cho N người ('those customers') làm chủ ngữ cho động từ 'prefer' ➔ chọn 'who'."
    },
    {
      "id": "hw_109",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Mr. Yi was interviewed for an article _______ will appear in next month's issue of Smart Investor Magazine.",
      "options": [
        "who",
        "about",
        "its",
        "that"
      ],
      "correctIndex": 3,
      "explanation": "Thay thế cho N vật ('an article') làm chủ ngữ cho 'will appear' ➔ chọn 'that'."
    },
    {
      "id": "hw_110",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Esquivel University provides financial aid to all students _______ household income is below a certain amount.",
      "options": [
        "why",
        "whose",
        "which",
        "who"
      ],
      "correctIndex": 1,
      "explanation": "Giữa N người ('students') và Danh từ thuộc sở hữu ('household income' - thu nhập hộ gia đình của sinh viên) ➔ 'whose'."
    },
    {
      "id": "hw_111",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "The participants closely _______ the fitness instructor's movements tend to learn the proper technique more quickly.",
      "options": [
        "imitate",
        "imitations",
        "imitative",
        "imitating"
      ],
      "correctIndex": 3,
      "explanation": "Câu đã có V chính ('tend') ➔ rút gọn MĐQH chủ động (người tham gia chủ động bắt chước theo) ➔ V-ing 'imitating'."
    },
    {
      "id": "hw_112",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Anyone who still _______ to take the fire safety training should do so before the end of the month.",
      "options": [
        "needing",
        "needs",
        "has needed",
        "were needing"
      ],
      "correctIndex": 1,
      "explanation": "Sau đại từ quan hệ 'who' thay cho đại từ bất định 'Anyone' (luôn số ít) ➔ cần V chính số ít 'needs'."
    },
    {
      "id": "hw_113",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Most picture _______ at Glowing Photo Lab go on sale at 3:00 P.M. today.",
      "options": [
        "framer",
        "framing",
        "framed",
        "frames"
      ],
      "correctIndex": 3,
      "explanation": "Động từ chính 'go' đang chia số nhiều (Vo). 'picture' là danh từ số ít nên không thể làm chủ ngữ sau 'Most', mà phải ghép danh từ số nhiều 'picture frames' (các khung tranh) ➔ chọn (D) 'frames'."
    },
    {
      "id": "hw_114",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "We hired Noah Wan of Shengyao Accounting Ltd. _______ our company's financial assets.",
      "options": [
        "to evaluate",
        "to be evaluated",
        "will be evaluated",
        "evaluate"
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc 'hire someone + to Vo' (thuê ai đó ĐỂ làm gì) mang nghĩa chủ động ➔ 'to evaluate'."
    },
    {
      "id": "hw_115",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Funds have been added to the budget for expenses _______ with the new building.",
      "options": [
        "associated",
        "association",
        "associate",
        "associates"
      ],
      "correctIndex": 0,
      "explanation": "Rút gọn MĐQH bị động ('expenses which are associated with...') ➔ V3/ed 'associated'."
    },
    {
      "id": "hw_116",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Employees who wish to attend the retirement dinner _______ Ms. Howell's 30 years of service should contact Mr. Lee.",
      "options": [
        "honor",
        "to honor",
        "will honor",
        "will be honored"
      ],
      "correctIndex": 1,
      "explanation": "Câu đã có V chính ('should contact') và MĐQH ('who wish'). Cần V phụ chỉ mục đích ('ĐỂ vinh danh 30 năm cống hiến') ➔ 'to honor'."
    },
    {
      "id": "hw_117",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Sharswood Landscaping has received dozens of five-star _______ for its work.",
      "options": [
        "reviews",
        "reviewer",
        "reviewed",
        "reviewing"
      ],
      "correctIndex": 0,
      "explanation": "Sau 'dozens of five-star' (hàng tá ...) cần Danh từ đếm được số nhiều chỉ vật ➔ 'reviews' (những bài đánh giá 5 sao)."
    },
    {
      "id": "hw_118",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "The first _______ of the training will introduce staff to certain workplace responsibilities.",
      "options": [
        "part",
        "parted",
        "parting",
        "partial"
      ],
      "correctIndex": 0,
      "explanation": "Sau 'The first' và trước 'of' cần Danh từ ➔ 'part' (phần đầu tiên)."
    },
    {
      "id": "hw_119",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Mr. Telguld submitted the _______ surveys before the monthly board meeting.",
      "options": [
        "completely",
        "completed",
        "completing",
        "completes"
      ],
      "correctIndex": 1,
      "explanation": "Trước Danh từ 'surveys' (các bản khảo sát đã ĐƯỢC hoàn thành) ➔ dùng phân từ bị động 'completed'."
    },
    {
      "id": "hw_120",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Our app includes a _______ so that users can determine whether they are within their budget goals.",
      "options": [
        "calculator",
        "calculated",
        "calculating",
        "calculations"
      ],
      "correctIndex": 0,
      "explanation": "Sau mạo từ 'a' cần Danh từ số ít ➔ 'calculator' (công cụ tính toán)."
    },
    {
      "id": "hw_121",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Phone orders that are _______ to local stores by 11:00 A.M. are eligible for same-day pickup.",
      "options": [
        "submitted",
        "submission",
        "submitting",
        "submits"
      ],
      "correctIndex": 0,
      "explanation": "Trong MĐQH có 'that are ___' (bị động: đơn hàng được gửi tới) ➔ V3/ed 'submitted'."
    },
    {
      "id": "hw_122",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "Mia Daushvili performed with the Bayhead Orchestra on Monday evening, _______ her virtuosic skills on the piccolo.",
      "options": [
        "displays",
        "had displayed",
        "displaying",
        "was displayed"
      ],
      "correctIndex": 2,
      "explanation": "Câu đã có V chính ('performed'). Sau dấu phẩy rút gọn mệnh đề đồng thời mang nghĩa chủ động (phía sau có NP 'her skills') ➔ V-ing 'displaying'."
    },
    {
      "id": "hw_123",
      "category": "bt_5_5",
      "categoryLabel": "5.5 MĐQH & Rút gọn",
      "question": "When _______ in combination with a maintenance package, the Auto Tech Computer includes a three-year warranty.",
      "options": [
        "was purchasing",
        "purchased",
        "is purchased",
        "purchases"
      ],
      "correctIndex": 1,
      "explanation": "Rút gọn mệnh đề trạng ngữ sau 'When' ('When it is purchased...') ➔ bỏ S & 'be', giữ V3/ed 'purchased'."
    },
    {
      "id": "hw_124",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "Cormet Motors' profits are _______ this year than last year.",
      "options": [
        "higher",
        "high",
        "highly",
        "highest"
      ],
      "correctIndex": 0,
      "explanation": "Có từ khóa 'than' ➔ So sánh hơn: 'higher'."
    },
    {
      "id": "hw_125",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "Blaine botanical garden has the _______ selection of exotic plants in the Ledford region.",
      "options": [
        "widely",
        "widen",
        "wider",
        "widest"
      ],
      "correctIndex": 3,
      "explanation": "Cấu trúc 'the + Adj-est + N' (phạm vi 'in the Ledford region') ➔ So sánh nhất 'widest'."
    },
    {
      "id": "hw_126",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "The recent cut to our department's budget means that we must work _______ more efficiently than before.",
      "options": [
        "very",
        "hardly",
        "enough",
        "even"
      ],
      "correctIndex": 3,
      "explanation": "Nhấn mạnh trước So sánh hơn ('more efficiently') ➔ dùng 'much / far / even' (KHÔNG dùng 'very')."
    },
    {
      "id": "hw_127",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "To meet our publishing deadline, the translator must submit her first draft _______ April 3.",
      "options": [
        "otherwise",
        "no later than",
        "instead of",
        "by the end"
      ],
      "correctIndex": 1,
      "explanation": "Cụm từ so sánh cố định: 'no later than + mốc thời gian' (chậm nhất là / không muộn hơn ngày 3/4)."
    },
    {
      "id": "hw_128",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "Extensive media coverage of Mr. Vail's new paintings has helped make this his _______ exhibition to date.",
      "options": [
        "popularizes",
        "popularity",
        "must popularize",
        "most popular"
      ],
      "correctIndex": 3,
      "explanation": "Cấu trúc So sánh nhất sau TTSH (không có 'the'): 'his + most + Adj + N' ('his most popular exhibition to date')."
    },
    {
      "id": "hw_129",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "Architects' models of the proposed bridge are _______ easier to understand than their drawings alone.",
      "options": [
        "very",
        "much",
        "so",
        "too"
      ],
      "correctIndex": 1,
      "explanation": "Nhấn mạnh trước So sánh hơn ('easier') ➔ dùng 'much / far / even'."
    },
    {
      "id": "hw_130",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "Although no additional workers were scheduled, the inventory review was completed _______ than expected.",
      "options": [
        "most rapidly",
        "rapid",
        "rapidly",
        "more rapidly"
      ],
      "correctIndex": 3,
      "explanation": "Có 'than' và bổ nghĩa cho động từ 'was completed' ➔ So sánh hơn của trạng từ dài: 'more rapidly'."
    },
    {
      "id": "hw_131",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "Once the most recent update is installed, the phone's platform will _______ longer support this application.",
      "options": [
        "not",
        "none",
        "no",
        "nowhere"
      ],
      "correctIndex": 2,
      "explanation": "Cụm cố định: 'no longer' = không còn ... nữa."
    },
    {
      "id": "hw_132",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "According to annual employee surveys, morale at the Juntasa Toy factory has become _______ better over the last five years.",
      "options": [
        "progresses",
        "progressive",
        "progressing",
        "progressively"
      ],
      "correctIndex": 3,
      "explanation": "Trước tính từ so sánh hơn 'better' cần Trạng từ 'progressively' (ngày càng tiến bộ/tốt hơn)."
    },
    {
      "id": "hw_133",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "The newly released Nivido mobile phone is almost _______ as expensive as the company's other models.",
      "options": [
        "double",
        "two",
        "second",
        "twice"
      ],
      "correctIndex": 3,
      "explanation": "Cấu trúc so sánh bội số chuẩn: 'twice / three times + as Adj as' ➔ chọn 'twice'."
    },
    {
      "id": "hw_134",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "If the computer malfunction had not been reported so quickly, we _______ the necessary support.",
      "options": [
        "are not receiving",
        "will not receive",
        "would not have received",
        "cannot receive"
      ],
      "correctIndex": 2,
      "explanation": "Câu ĐK Loại 3: Vế If có 'had not been reported' (had V3) ➔ vế chính: 'would not have received'."
    },
    {
      "id": "hw_135",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "_______ you want to receive additional information regarding the services we offer, log onto our website today.",
      "options": [
        "Must",
        "Should",
        "Despite",
        "Whether"
      ],
      "correctIndex": 1,
      "explanation": "Đảo ngữ Câu ĐK Loại 1: 'Should + S + Vo, V_mệnh lệnh (log onto...)' ➔ chọn 'Should'."
    },
    {
      "id": "hw_136",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "_______ she to have the permit to travel to Canada, she would pack up and go right away.",
      "options": [
        "Had",
        "Should",
        "If",
        "Were"
      ],
      "correctIndex": 3,
      "explanation": "Đảo ngữ Câu ĐK Loại 2: 'Were + S + to Vo, S + would Vo' ➔ chọn 'Were'."
    },
    {
      "id": "hw_137",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "_______ he had free time, he'd have played volleyball.",
      "options": [
        "Had",
        "Should",
        "Could",
        "Were"
      ],
      "correctIndex": 0,
      "explanation": "Đảo ngữ Câu ĐK Loại 3: Vế sau có 'he'd have played' (= would have V3) ➔ vế trước dùng 'Had + S + V3 (had)'."
    },
    {
      "id": "hw_138",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "_______ he trained hard, he wouldn't have lost the final match.",
      "options": [
        "Had",
        "Would",
        "Should",
        "Could"
      ],
      "correctIndex": 0,
      "explanation": "Đảo ngữ Câu ĐK Loại 3: 'Had + S + V3 (trained), S + wouldn't have V3'."
    },
    {
      "id": "hw_139",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "All staff members are reminded that they should not use the executive restroom _______ they have written authorization to do so.",
      "options": [
        "for",
        "unless",
        "without",
        "although"
      ],
      "correctIndex": 1,
      "explanation": "Phía sau là Mệnh đề (S+V: 'they have written authorization') mang nghĩa 'trừ khi / nếu không' ➔ 'unless'."
    },
    {
      "id": "hw_140",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "If water is heated to 100°C, it _______ to steam.",
      "options": [
        "turn",
        "turns",
        "turned",
        "would turn"
      ],
      "correctIndex": 1,
      "explanation": "Câu ĐK Loại 0 (chân lý khoa học hiển nhiên): 'If S + Vs/es, S + Vs/es'. Chủ ngữ 'it' số ít ➔ 'turns'."
    },
    {
      "id": "hw_141",
      "category": "bt_5_6",
      "categoryLabel": "5.6 So sánh & ĐK",
      "question": "If I _______ harder, I wouldn't be so poor and miserable now.",
      "options": [
        "work",
        "working",
        "had worked",
        "will work"
      ],
      "correctIndex": 2,
      "explanation": "Câu ĐK Hỗn hợp (trái quá khứ dẫn tới kết quả hiện tại 'now'): Vế sau 'wouldn't be ... now' ➔ vế If dùng Quá khứ hoàn thành 'had worked'."
    }
  ]
};

if (typeof window !== "undefined") {
  window.TOEIC_GRAMMAR_DATA = TOEIC_GRAMMAR_DATA;
}
