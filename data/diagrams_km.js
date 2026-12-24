window.DIAGRAMS_KM = {
  "km-01": {
    title: "오행 상생·상극 & 오장·육부·기항지부 + 장기법시론 보사",
    focus: "🎯 여기 집중! 바깥 원=상생(성장), 안쪽 별=상극(억제) · 소장=化物 vs 대장=變化 · 장기법시론 보사 5줄 암기!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <defs>
    <marker id="km01-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#0d9488"/>
    </marker>
    <marker id="km01-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Panel 1: 오행 상생·상극 -->
  <rect x="14" y="14" width="256" height="252" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="142" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">오행 상생(○) · 상극(☆)</text>

  <!-- Outer pentagon (相生: 목->화->토->금->수->목) -->
  <line x1="86" y1="114" x2="122" y2="78" stroke="#0d9488" stroke-width="2" marker-end="url(#km01-arr-g)"/>
  <line x1="162" y1="78" x2="198" y2="114" stroke="#0d9488" stroke-width="2" marker-end="url(#km01-arr-g)"/>
  <line x1="210" y1="146" x2="196" y2="190" stroke="#0d9488" stroke-width="2" marker-end="url(#km01-arr-g)"/>
  <line x1="164" y1="212" x2="120" y2="212" stroke="#0d9488" stroke-width="2" marker-end="url(#km01-arr-g)"/>
  <line x1="88" y1="190" x2="74" y2="146" stroke="#0d9488" stroke-width="2" marker-end="url(#km01-arr-g)"/>

  <!-- Inner star (相克: 목->토->수->화->금->목) -->
  <line x1="92" y1="126" x2="188" y2="126" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#km01-arr-r)"/>
  <line x1="196" y1="140" x2="114" y2="198" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#km01-arr-r)"/>
  <line x1="104" y1="190" x2="136" y2="88" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#km01-arr-r)"/>
  <line x1="148" y1="88" x2="180" y2="190" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#km01-arr-r)"/>
  <line x1="170" y1="198" x2="88" y2="140" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#km01-arr-r)"/>

  <!-- 5 Element Nodes -->
  <circle cx="142" cy="68" r="22" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
  <text x="142" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">火</text>
  <text x="142" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">心·苦</text>

  <circle cx="214" cy="126" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="214" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">土</text>
  <text x="214" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">脾·甘</text>

  <circle cx="188" cy="212" r="22" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
  <text x="188" y="209" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">金</text>
  <text x="188" y="223" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">肺·辛</text>

  <circle cx="96" cy="212" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="96" y="209" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">水</text>
  <text x="96" y="223" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">腎·鹹</text>

  <circle cx="70" cy="126" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="70" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">木</text>
  <text x="70" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">肝·酸</text>

  <rect x="26" y="241" width="110" height="19" rx="5" fill="#ccfbf1"/>
  <text x="81" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">→ 바깥: 相生(성장)</text>
  <rect x="144" y="241" width="114" height="19" rx="5" fill="#fee2e2"/>
  <text x="201" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">⇢ 안쪽: 相克(억제)</text>

  <!-- Panel 2: 오장 / 육부 / 기항지부 -->
  <rect x="282" y="14" width="224" height="68" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="294" y="33" font-size="12.5" font-weight="800" fill="#1d4ed8">五臟 (간·심·비·폐·신)</text>
  <text x="294" y="51" font-size="11.5" font-weight="600" fill="#1e3a8a">藏精氣而不瀉 · 滿而不能實</text>
  <text x="294" y="69" font-size="11" fill="#475569">정기 화생·저장 (음양: 음양-양양-음음-양음-음음)</text>

  <rect x="282" y="90" width="224" height="68" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="294" y="109" font-size="12.5" font-weight="800" fill="#b45309">六腑 (담·소장·위·대장·방광·삼초)</text>
  <text x="294" y="127" font-size="11.5" font-weight="600" fill="#78350f">傳化物而不藏 · 實而不能滿</text>
  <text x="294" y="145" font-size="11" fill="#475569">수곡 수납·전화 · 天氣所生 · 瀉而不藏</text>

  <rect x="282" y="166" width="224" height="58" rx="9" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="294" y="185" font-size="12.5" font-weight="800" fill="#6d28d9">奇恒之腑 (腦·髓·骨·脈·膽·女子胞)</text>
  <text x="294" y="203" font-size="11.5" font-weight="600" fill="#4c1d95">형태=腑(空腔) · 기능=臟(藏精)</text>
  <text x="294" y="218" font-size="10.5" fill="#5b21b6">地氣所生 (膽은 육부이면서 기항지부!)</text>

  <rect x="282" y="232" width="224" height="34" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="394" y="253" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">🎯 집중: 소장=化物 / 대장=變化!</text>

  <!-- Panel 3: 장기법시론 보사 암기 -->
  <rect x="518" y="14" width="228" height="252" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <rect x="518" y="14" width="228" height="32" rx="10" fill="#0f172a"/>
  <text x="632" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">『장기법시론』 보사(補瀉) 암기</text>

  <rect x="528" y="54" width="208" height="32" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="536" y="74" font-size="12" font-weight="800" fill="#15803d">肝: 辛補 酸瀉</text>
  <text x="728" y="74" text-anchor="end" font-size="11" font-weight="700" fill="#166534">간신살려두기는</text>

  <rect x="528" y="92" width="208" height="32" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="536" y="112" font-size="12" font-weight="800" fill="#b91c1c">心: 鹹補 甘瀉</text>
  <text x="728" y="112" text-anchor="end" font-size="11" font-weight="700" fill="#991b1b">좀 심한가</text>

  <rect x="528" y="130" width="208" height="32" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="536" y="150" font-size="12" font-weight="800" fill="#b45309">脾: 甘補 苦瀉</text>
  <text x="728" y="150" text-anchor="end" font-size="11" font-weight="700" fill="#92400e">비호감으로 고</text>

  <rect x="528" y="168" width="208" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="536" y="188" font-size="12" font-weight="800" fill="#334155">肺: 酸補 辛瀉</text>
  <text x="728" y="188" text-anchor="end" font-size="11" font-weight="700" fill="#475569">폐산의 신이</text>

  <rect x="528" y="206" width="208" height="32" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="536" y="226" font-size="12" font-weight="800" fill="#1d4ed8">腎: 苦補 鹹瀉</text>
  <text x="728" y="226" text-anchor="end" font-size="11" font-weight="700" fill="#1e40af">신고함</text>

  <text x="632" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">五液: 淚(목)·汗(화)·涎(토)·涕(금)·唾(수)</text>
</svg>`
  },

  "km-02": {
    title: "간·담(肝膽) vs 심·소장(心小腸) 생리 & 심화이소장",
    focus: "🎯 여기 집중! 肝=장군·장혈·소설 / 膽=중정·결단 / 心=군주·주혈맥·주신명 / 소액(小腸主液)·진대(大腸主津)!",
    svg: `<svg viewBox="0 0 760 275" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <defs>
    <marker id="km02-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#16a34a"/>
    </marker>
    <marker id="km02-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="760" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left Side: 肝·膽 (木) -->
  <rect x="16" y="14" width="352" height="247" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <rect x="16" y="14" width="352" height="30" rx="12" fill="#15803d"/>
  <text x="192" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">木 : 肝 (간) ↔ 膽 (담)  [간담이 서늘하다]</text>

  <!-- 肝 Box -->
  <rect x="28" y="54" width="328" height="96" rx="9" fill="#ffffff" stroke="#22c55e" stroke-width="1.5"/>
  <text x="40" y="74" font-size="13.5" font-weight="800" fill="#15803d">肝 (간) — 將軍之官 · 謀慮出焉</text>
  <rect x="38" y="84" width="150" height="26" rx="6" fill="#dcfce7"/>
  <text x="113" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">藏血 (수면·안정 시 저장)</text>
  <rect x="196" y="84" width="150" height="26" rx="6" fill="#dcfce7"/>
  <text x="271" y="101" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">主疏泄 (기기·정지 조절)</text>
  <text x="40" y="128" font-size="11.5" font-weight="600" fill="#334155">• 在體=筋(其華在爪) · 在志=怒 · 在竅=目 · 오미=酸</text>
  <text x="40" y="144" font-size="11.5" font-weight="600" fill="#334155">• 在液=淚(눈물, 안구 자양)  |  장군이 누가 될지 몰라 간만 봄</text>

  <!-- 표리 connector -->
  <line x1="192" y1="150" x2="192" y2="173" stroke="#16a34a" stroke-width="2.5" marker-end="url(#km02-arr-g)"/>
  <rect x="148" y="153" width="88" height="17" rx="8" fill="#bbf7d0"/>
  <text x="192" y="165" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">표리 관계</text>

  <!-- 膽 Box -->
  <rect x="28" y="176" width="328" height="74" rx="9" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="40" y="196" font-size="13.5" font-weight="800" fill="#15803d">膽 (담) — 中正之官 · 決斷出焉</text>
  <text x="40" y="216" font-size="11.5" font-weight="600" fill="#334155">• 정신의식·사유 활동의 결정과 판단 주관</text>
  <text x="40" y="236" font-size="11.5" font-weight="700" fill="#166534">• 육부이자 기항지부! ("담도 크게 중정에 결단!")</text>

  <!-- Right Side: 心·小腸 (火) -->
  <rect x="392" y="14" width="352" height="247" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <rect x="392" y="14" width="352" height="30" rx="12" fill="#b91c1c"/>
  <text x="568" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">火 : 心 (심) ↔ 小腸 (소장)  [ㅅㅈㅅㅈ]</text>

  <!-- 心 Box -->
  <rect x="404" y="54" width="328" height="90" rx="9" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="416" y="74" font-size="13.5" font-weight="800" fill="#b91c1c">心 (심) — 君主之官 · 神明出焉 (陽中之陽)</text>
  <rect x="414" y="83" width="150" height="24" rx="6" fill="#fee2e2"/>
  <text x="489" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">主血脈 · 主神明(神志)</text>
  <rect x="572" y="83" width="150" height="24" rx="6" fill="#fee2e2"/>
  <text x="647" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">在志=喜 · 在液=汗(땀)</text>
  <text x="416" y="124" font-size="11.5" font-weight="600" fill="#334155">• 思慮過度 시 손상되는 두 장부 = 心 · 脾!</text>
  <text x="416" y="139" font-size="11" font-weight="700" fill="#b91c1c">• 오답주의: 藏血(간)·統血(비)·調節情志(간)은 心 기능 X!</text>

  <!-- 心火移小腸 Arrow -->
  <line x1="568" y1="144" x2="568" y2="173" stroke="#dc2626" stroke-width="3" marker-end="url(#km02-arr-r)"/>
  <rect x="466" y="148" width="204" height="20" rx="10" fill="#dc2626"/>
  <text x="568" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">🔥 心火移小腸 (심화항성 → 소장)</text>

  <!-- 小腸 Box -->
  <rect x="404" y="176" width="328" height="74" rx="9" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
  <text x="416" y="196" font-size="13.5" font-weight="800" fill="#b91c1c">小腸 (소장) — 受盛之官 · 化物出焉</text>
  <text x="416" y="214" font-size="11.5" font-weight="600" fill="#334155">• 泌別淸濁 (청탁 분리) · 심화 이동 → 尿少·尿赤·尿熱</text>
  <rect x="414" y="222" width="308" height="22" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="568" y="237" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🎯 집중: 소액(小腸主液) vs 진대(大腸主津)!</text>
</svg>`
  },

  "km-03": {
    title: "상·중·하초 수액대사 순환도 (폐·비위·신·방광·삼초)",
    focus: "🎯 여기 집중! 肺(선발숙강·통조수도) → 脾(후천지본·운화통혈·惡濕) → 腎(선천지본·증등기화) → 방광(주도지관), 삼초=물길!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <defs>
    <marker id="km03-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#0284c7"/>
    </marker>
    <marker id="km03-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left Vertical Water Channel: 三焦 -->
  <rect x="16" y="16" width="96" height="253" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="64" y="40" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0369a1">三焦</text>
  <text x="64" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">決瀆之官</text>
  <text x="64" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">水道出焉</text>
  <line x1="64" y1="88" x2="64" y2="224" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 4" marker-end="url(#km03-arr-b)"/>
  <rect x="24" y="128" width="80" height="44" rx="8" fill="#ffffff" stroke="#38bdf8"/>
  <text x="64" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">💧 물길</text>
  <text x="64" y="162" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0c4a6e">기혈·진액</text>
  <text x="64" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">상·중·하초</text>
  <text x="64" y="261" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">수분 통로</text>

  <!-- Tier 1: 上焦 (肺) -->
  <rect x="128" y="16" width="444" height="76" rx="10" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.5"/>
  <rect x="128" y="16" width="54" height="76" rx="10" fill="#0284c7"/>
  <text x="155" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">上焦</text>
  <text x="155" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#bae6fd">心·肺</text>
  <text x="194" y="36" font-size="13" font-weight="800" fill="#0369a1">肺 (폐) — 相傅之官 · 治節出焉</text>
  <text x="194" y="56" font-size="11.5" font-weight="700" fill="#0c4a6e">• 主宣發肅降 (체표 땀 산포 + 하초로 내림) · 主通調水道</text>
  <text x="194" y="75" font-size="11.5" font-weight="600" fill="#334155">• 主氣司呼吸 · 在體=皮毛 · 在志=憂 · 在液=涕(콧물)</text>

  <!-- Arrows between 上焦 and 中焦 -->
  <line x1="260" y1="106" x2="260" y2="94" stroke="#d97706" stroke-width="2.5" marker-end="url(#km03-arr-a)"/>
  <text x="270" y="103" font-size="10.5" font-weight="800" fill="#b45309">진액 상수(升淸)</text>
  <line x1="470" y1="92" x2="470" y2="104" stroke="#0284c7" stroke-width="2.5" marker-end="url(#km03-arr-b)"/>
  <text x="480" y="103" font-size="10.5" font-weight="800" fill="#0369a1">肅降(하행)</text>

  <!-- Tier 2: 中焦 (脾·胃) -->
  <rect x="128" y="106" width="444" height="78" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="128" y="106" width="54" height="78" rx="10" fill="#d97706"/>
  <text x="155" y="141" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">中焦</text>
  <text x="155" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fde68a">脾·胃</text>
  <text x="194" y="126" font-size="13" font-weight="800" fill="#b45309">脾 (後天之本 · 統血) + 胃 (受納腐熟 · 五臟六腑之海)</text>
  <text x="194" y="145" font-size="11.5" font-weight="700" fill="#78350f">• 脾: 主運化·主升淸·主統血(출혈 방지) · 喜燥惡濕(脾惡濕)</text>
  <text x="194" y="164" font-size="11.5" font-weight="600" fill="#334155">• 在液=涎(비염, 묽은침) · 오미=甘  |  🎯 비기허 ≠ 胃氣上逆!</text>

  <!-- Arrow between 中焦 and 下焦 -->
  <line x1="470" y1="184" x2="470" y2="196" stroke="#0284c7" stroke-width="2.5" marker-end="url(#km03-arr-b)"/>
  <text x="480" y="195" font-size="10.5" font-weight="800" fill="#0369a1">탁액 하행</text>

  <!-- Tier 3: 下焦 (腎·膀胱) -->
  <rect x="128" y="198" width="444" height="71" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <rect x="128" y="198" width="54" height="71" rx="10" fill="#4338ca"/>
  <text x="155" y="230" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">下焦</text>
  <text x="155" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c7d2fe">腎·방광</text>
  <text x="194" y="218" font-size="13" font-weight="800" fill="#3730a3">腎 (先天之本 · 藏精主水) → 膀胱 (州都之官 · 津液藏焉)</text>
  <text x="194" y="237" font-size="11.5" font-weight="700" fill="#312e81">• 腎: 증등기화·고섭(소변) · 主骨生髓(뇌·수) · 開竅=耳·二陰</text>
  <text x="194" y="256" font-size="11.5" font-weight="600" fill="#334155">• 陰中之陰 · 冬 · 오미=鹹 · 在志=恐 · 在液=唾(걸쭉한 침)</text>

  <!-- Right Side Summary Panel -->
  <rect x="586" y="16" width="158" height="114" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="586" y="16" width="158" height="26" rx="10" fill="#334155"/>
  <text x="665" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">五臟所惡 (싫어함)</text>
  <text x="598" y="60" font-size="11.5" font-weight="700" fill="#b91c1c">• 心惡熱  |  肺惡寒</text>
  <text x="598" y="80" font-size="11.5" font-weight="700" fill="#15803d">• 肝惡風  |  腎惡燥</text>
  <rect x="596" y="92" width="138" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="665" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">🎯 脾惡濕 (최빈출)</text>

  <rect x="586" y="140" width="158" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="665" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">大腸 (傳道之官)</text>
  <text x="665" y="177" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">變化出焉 · 主津(진대)</text>
  <text x="665" y="192" text-anchor="middle" font-size="10.5" fill="#64748b">수곡 전도·배설</text>

  <rect x="586" y="208" width="158" height="61" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="665" y="227" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">🎯 핵심 짝꿍</text>
  <text x="665" y="245" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">先天之本 = 腎</text>
  <text x="665" y="261" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">後天之本 = 脾胃</text>
</svg>`
  },

  "km-04": {
    title: "구기(九氣) 감정별 기기(氣機) 방향 도식 & 중기(中氣)",
    focus: "🎯 여기 집중! 怒↑(노상방뇨) · 恐↓(지림) · 悲↘(소비) · 思◎(결사) · 驚↻(어지러움) + 中氣=갑자기 쓰러져 인사불성!",
    svg: `<svg viewBox="0 0 760 275" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <defs>
    <marker id="km04-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#dc2626"/>
    </marker>
    <marker id="km04-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#2563eb"/>
    </marker>
    <marker id="km04-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="760" height="275" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="20" y="32" font-size="13.5" font-weight="800" fill="#0f172a">九氣(구기) 감정별 기기(氣機) 변화 — 5대 핵심 방향</text>

  <!-- Card 1: 怒則氣上 -->
  <rect x="16" y="42" width="102" height="148" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="67" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">怒 → 氣上</text>
  <line x1="67" y1="112" x2="67" y2="74" stroke="#dc2626" stroke-width="4" marker-end="url(#km04-arr-r)"/>
  <rect x="24" y="122" width="86" height="22" rx="5" fill="#fee2e2"/>
  <text x="67" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">노상방뇨!</text>
  <text x="67" y="160" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7f1d1d">혈수기역</text>
  <text x="67" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">→ 薄厥(박궐)</text>

  <!-- Card 2: 恐則氣下 -->
  <rect x="126" y="42" width="102" height="148" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="177" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">恐 → 氣下</text>
  <line x1="177" y1="74" x2="177" y2="112" stroke="#2563eb" stroke-width="4" marker-end="url(#km04-arr-b)"/>
  <rect x="134" y="122" width="86" height="22" rx="5" fill="#dbeafe"/>
  <text x="177" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">아래로 지림</text>
  <text x="177" y="160" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">신기 하함</text>
  <text x="177" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">대소변 실금</text>

  <!-- Card 3: 悲則氣消 -->
  <rect x="236" y="42" width="102" height="148" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="287" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">悲 → 氣消</text>
  <line x1="266" y1="78" x2="306" y2="110" stroke="#64748b" stroke-width="3.5" stroke-dasharray="4 3" marker-end="url(#km04-arr-s)"/>
  <rect x="244" y="122" width="86" height="22" rx="5" fill="#e2e8f0"/>
  <text x="287" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">소비(消悲)</text>
  <text x="287" y="160" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">肺 주관(憂 X)</text>
  <text x="287" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">상초불통·영위</text>

  <!-- Card 4: 思則氣結 -->
  <rect x="346" y="42" width="102" height="148" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="397" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">思 → 氣結</text>
  <circle cx="397" cy="94" r="18" fill="none" stroke="#d97706" stroke-width="3"/>
  <circle cx="397" cy="94" r="10" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="397" cy="94" r="3.5" fill="#b45309"/>
  <rect x="354" y="122" width="86" height="22" rx="5" fill="#fef3c7"/>
  <text x="397" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">결사(結思)</text>
  <text x="397" y="160" text-anchor="middle" font-size="10.5" font-weight="600" fill="#78350f">비 운화실조</text>
  <text x="397" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">기 뭉침·울결</text>

  <!-- Card 5: 驚則氣亂 -->
  <rect x="456" y="42" width="102" height="148" rx="10" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="507" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">驚 → 氣亂</text>
  <path d="M490 92 Q507 70 524 92 Q507 114 490 92" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
  <path d="M496 80 L518 106 M518 80 L496 106" stroke="#8b5cf6" stroke-width="2"/>
  <rect x="464" y="122" width="86" height="22" rx="5" fill="#ede9fe"/>
  <text x="507" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">놀래서 어지럼</text>
  <text x="507" y="160" text-anchor="middle" font-size="10.5" font-weight="600" fill="#4c1d95">심신 혼란</text>
  <text x="507" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">기기 흩어짐</text>

  <!-- Remaining 4 of 九氣 -->
  <rect x="16" y="200" width="542" height="60" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="28" y="219" font-size="11.5" font-weight="800" fill="#475569">나머지 九氣 4종 + 精·神 핵심</text>
  <rect x="26" y="227" width="124" height="24" rx="6" fill="#fef3c7"/>
  <text x="88" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">喜→氣緩 (기산)</text>
  <rect x="158" y="227" width="124" height="24" rx="6" fill="#e0f2fe"/>
  <text x="220" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">寒→氣收 (수축)</text>
  <rect x="290" y="227" width="124" height="24" rx="6" fill="#fee2e2"/>
  <text x="352" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">熱→氣泄 (발산)</text>
  <rect x="422" y="227" width="126" height="24" rx="6" fill="#f1f5f9"/>
  <text x="485" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">勞→氣耗 (소모)</text>

  <!-- Right Panel: 中氣(인사불성) -->
  <rect x="572" y="16" width="172" height="244" rx="12" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
  <rect x="572" y="16" width="172" height="32" rx="12" fill="#be123c"/>
  <text x="658" y="36" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">🎯 집중: 中氣 (중기)</text>
  <text x="658" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#881337">칠정 과도 · 분노</text>
  <text x="658" y="85" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">↓ 기 역상!</text>
  <rect x="584" y="96" width="148" height="62" rx="8" fill="#ffffff" stroke="#fda4af"/>
  <text x="658" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be123c">갑자기 쓰러져</text>
  <text x="658" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#881337">人事不省!</text>
  <text x="658" y="151" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748b">아관긴급 · 수족구급</text>
  <rect x="584" y="166" width="148" height="26" rx="6" fill="#ffe4e6"/>
  <text x="658" y="183" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">"인사불성 중국인"</text>
  <text x="658" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">※ 氣逆 (X) → 中氣 (O)!</text>
  <line x1="586" y1="222" x2="730" y2="222" stroke="#fda4af"/>
  <text x="658" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">神 = 兩精相搏 (생명 주재)</text>
  <text x="658" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">精 = 腎 봉장 · 精生腦髓</text>
</svg>`
  },

  "km-05": {
    title: "혈관(맥) 단면도: 營氣(맥내) vs 衛氣(맥외) & 宗氣·原氣",
    focus: "🎯 여기 집중! 脈內=營氣(영양·혈액화생) vs 脈外=衛氣(방어·땀구멍·수면) / 氣能行血(血從氣行 O, 氣從血行 X)!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <defs>
    <marker id="km05-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="20" y="30" font-size="13.5" font-weight="800" fill="#0f172a">혈관(脈) 단면도 — 脈外(衛氣) vs 脈內(營氣)</text>

  <!-- Outer Layer: 脈外 (衛氣) -->
  <rect x="16" y="40" width="468" height="82" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <!-- Sweat pores along top -->
  <circle cx="80" cy="40" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="150" cy="40" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="220" cy="40" r="4.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="28" y="63" font-size="13.5" font-weight="800" fill="#0369a1">🛡️ 衛氣 (위기) — 脈外 (피부 · 기육 · 땀구멍)</text>
  <text x="28" y="83" font-size="11.5" font-weight="700" fill="#0c4a6e">• 수곡정기 중 빠르고 날카로운 부분 (慓疾滑利)</text>
  <text x="28" y="102" font-size="11.5" font-weight="700" fill="#0369a1">• 체표 방어 · 온후 · 땀구멍 개합(한출) 조절 · 주리 고섭 · 수면 관여!</text>

  <!-- Vessel Wall -->
  <rect x="16" y="124" width="468" height="16" rx="4" fill="#b91c1c"/>
  <text x="250" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">━━━━━━━━  혈관 벽 (經脈 경계)  ━━━━━━━━</text>

  <!-- Inner Layer: 脈內 (營氣) -->
  <rect x="16" y="142" width="468" height="78" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
  <text x="28" y="164" font-size="13.5" font-weight="800" fill="#b91c1c">🩸 營氣 (영기) — 脈內 (경맥 안)</text>
  <text x="28" y="184" font-size="11.5" font-weight="700" fill="#7f1d1d">• 수곡정기 중 순수하고 부드러운 부분 → 혈액 화생 + 전신 영양</text>
  <!-- Blood flow visual -->
  <ellipse cx="42" cy="204" rx="10" ry="6" fill="#ef4444"/>
  <ellipse cx="68" cy="204" rx="10" ry="6" fill="#ef4444"/>
  <line x1="86" y1="204" x2="128" y2="204" stroke="#dc2626" stroke-width="2.5" marker-end="url(#km05-arr-r)"/>
  <text x="138" y="208" font-size="11.5" font-weight="800" fill="#991b1b">氣能生血 · 氣能行血 · 氣能攝血 · 血爲氣之母</text>

  <!-- Bottom Trap Bar -->
  <rect x="16" y="228" width="468" height="38" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="250" y="245" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🎯 집중 함정: 氣從血行 (X) → 血從氣行 (O)  |  腎受血而能聽 (X)!</text>
  <text x="250" y="260" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">津(맑음·피부기육 자윤) vs 液(걸쭉함·뇌수 윤택·골절 활리)</text>

  <!-- Right Panel: 宗氣 & 原氣 -->
  <rect x="498" y="16" width="246" height="118" rx="11" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
  <rect x="498" y="16" width="246" height="28" rx="11" fill="#d97706"/>
  <text x="621" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">胸中(膻中) — 宗氣 (종기)</text>
  <text x="510" y="64" font-size="12" font-weight="800" fill="#92400e">• 생성: 폐 淸氣 + 비 水穀精氣</text>
  <text x="510" y="84" font-size="11.5" font-weight="700" fill="#78350f">• 위치: 胸中 (膻中)에 모임</text>
  <text x="510" y="104" font-size="11.5" font-weight="600" fill="#334155">• 기능: 호흡 추진, 심맥 혈행 보조</text>
  <text x="510" y="123" font-size="10.5" font-weight="700" fill="#b45309">→ 말소리·호흡·심장 박동의 힘!</text>

  <rect x="498" y="144" width="246" height="122" rx="11" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
  <rect x="498" y="144" width="246" height="28" rx="11" fill="#4338ca"/>
  <text x="621" y="162" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">腎(신장) — 原氣 (원기)</text>
  <text x="510" y="191" font-size="12" font-weight="800" fill="#3730a3">• 생성: 선천정기(腎) + 후천 수곡정기</text>
  <text x="510" y="210" font-size="11.5" font-weight="700" fill="#312e81">• 통로: 三焦 통해 전신 분포</text>
  <text x="510" y="229" font-size="11.5" font-weight="600" fill="#334155">• 기능: 인체 생명활동 근본 원동력</text>
  <rect x="508" y="238" width="226" height="21" rx="5" fill="#e0e7ff"/>
  <text x="621" y="252" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3730a3">氣 5작용: 추동·온후·고섭·방어·기화</text>
</svg>`
  },

  "km-06": {
    title: "기경팔맥(奇經八脈) 인체 지도 & 12정경 표리 3쌍",
    focus: "🎯 여기 집중! 앞=任脈(음맥지해) · 뒤=督脈(양맥지해) · 허리=帶脈(가로띠) · 포중=一源三歧 · 대장=手陽明(수소양 X)!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left Panel: 기경팔맥 인체 지도 -->
  <rect x="16" y="14" width="424" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="228" y="34" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">기경팔맥(奇經八脈) 인체 위치 지도</text>

  <!-- Front Silhouette (cx=128) -->
  <text x="128" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">[ 앞면 (前) ]</text>
  <circle cx="128" cy="70" r="13" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="104" y="85" width="48" height="72" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="115" y1="157" x2="112" y2="210" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
  <line x1="141" y1="157" x2="144" y2="210" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>

  <!-- 任脈 (Blue center front) -->
  <line x1="128" y1="84" x2="128" y2="152" stroke="#2563eb" stroke-width="3.5"/>
  <!-- 衝脈 (Red inner core from 胞中) -->
  <circle cx="128" cy="144" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <!-- 帶脈 (Purple horizontal belt) -->
  <ellipse cx="128" cy="126" rx="28" ry="6" fill="none" stroke="#7c3aed" stroke-width="3"/>
  <!-- 蹻脈 (Orange dotted foot to eye) -->
  <line x1="144" y1="208" x2="136" y2="70" stroke="#ea580c" stroke-width="2" stroke-dasharray="3 3"/>

  <!-- Callouts for Front -->
  <rect x="24" y="64" width="76" height="32" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="62" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">任脈 (앞)</text>
  <text x="62" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">陰脈之海·포태</text>

  <rect x="24" y="106" width="76" height="32" rx="6" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="62" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#6d28d9">帶脈 (허리)</text>
  <text x="62" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">가로로 묶음!</text>

  <rect x="24" y="148" width="76" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="62" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">衝脈 (포중)</text>
  <text x="62" y="175" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">경락지해·월경</text>

  <rect x="162" y="176" width="84" height="34" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="204" y="191" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">蹻脈 (발→눈)</text>
  <text x="204" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">보행·눈감기/뜨기</text>

  <!-- Back Silhouette (cx=306) -->
  <text x="306" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">[ 뒷면 (後) ]</text>
  <circle cx="306" cy="70" r="13" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="282" y="85" width="48" height="72" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="293" y1="157" x2="290" y2="210" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
  <line x1="319" y1="157" x2="322" y2="210" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>

  <!-- 督脈 (Red spine up to brain) -->
  <line x1="306" y1="152" x2="306" y2="66" stroke="#dc2626" stroke-width="4"/>
  <circle cx="306" cy="66" r="4.5" fill="#dc2626"/>

  <rect x="338" y="64" width="94" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
  <text x="385" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">督脈 (뒤·척추)</text>
  <text x="385" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">陽脈之海 · 뇌</text>
  <text x="385" y="105" text-anchor="middle" font-size="9.5" fill="#7f1d1d">대추혈 삼양교회</text>

  <rect x="338" y="118" width="94" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="385" y="134" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">維脈 (유맥)</text>
  <text x="385" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">양경/음경 연결</text>

  <!-- Bottom note inside left panel -->
  <rect x="26" y="224" width="404" height="32" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="228" y="244" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🎯 一源三歧: 任·督·衝脈 모두 胞中 기원!  |  경락 작용 = 聯絡(연락)</text>

  <!-- Right Panel: 12정경 표리 3쌍 -->
  <rect x="454" y="14" width="290" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="454" y="14" width="290" height="32" rx="12" fill="#0f172a"/>
  <text x="599" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">12정경 표리 3쌍 (陰·裏 ↔ 陽·表)</text>

  <rect x="466" y="56" width="266" height="44" rx="8" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.5"/>
  <text x="599" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">太陰 ↔ 陽明</text>
  <text x="599" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">手: 폐—대장  |  足: 비—위</text>

  <rect x="466" y="108" width="266" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="599" y="127" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">少陰 ↔ 太陽</text>
  <text x="599" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">手: 심—소장  |  足: 신—방광</text>

  <rect x="466" y="160" width="266" height="44" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="599" y="179" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">厥陰 ↔ 少陽</text>
  <text x="599" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">手: 심포—삼초  |  足: 간—담</text>

  <rect x="466" y="212" width="266" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="599" y="230" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">🎯 집중: 手少陽大腸經 (X) → 手陽明 (O)!</text>
  <text x="599" y="247" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">帶脈 세로 순행 (X) → 허리 가로 묶음 (O)!</text>
</svg>`
  },

  "km-07": {
    title: "정사상쟁(正邪相爭) 줄다리기 5단계 & 여성·소아·노인 생리",
    focus: "🎯 여기 집중! 발병 결정=正氣 盛衰 / 여성 14세=天癸至(癸天 X)·49세=天癸竭 / 소아 五軟에 腰軟 X!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Top Half: 정사상쟁 줄다리기 5단계 -->
  <rect x="16" y="14" width="728" height="122" rx="11" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="28" y="22" width="132" height="24" rx="12" fill="#dcfce7" stroke="#16a34a"/>
  <text x="94" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">💪 正氣 (결정요소)</text>
  <line x1="166" y1="34" x2="594" y2="34" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="308" y="22" width="144" height="24" rx="12" fill="#0f172a"/>
  <text x="380" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">⚡ 正邪相爭 줄다리기</text>
  <rect x="600" y="22" width="132" height="24" rx="12" fill="#fee2e2" stroke="#ef4444"/>
  <text x="666" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">😈 邪氣 (발병 인자)</text>

  <!-- 5 Stage Boxes -->
  <rect x="26" y="56" width="134" height="70" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="93" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">① 正勝邪退</text>
  <text x="93" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">정기 승 → 치유</text>
  <text x="93" y="113" text-anchor="middle" font-size="10.5" fill="#475569">질병 회복</text>

  <rect x="169" y="56" width="134" height="70" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="236" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">② 邪勝正傷</text>
  <text x="236" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">사기 승 → 발병</text>
  <text x="236" y="113" text-anchor="middle" font-size="10.5" fill="#475569">음양실조 · 악화</text>

  <rect x="312" y="56" width="136" height="70" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="380" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">③ 正邪相持</text>
  <text x="380" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">비김 (相傾)</text>
  <text x="380" y="113" text-anchor="middle" font-size="10.5" fill="#475569">허실협잡 중간단계</text>

  <rect x="457" y="56" width="134" height="70" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="524" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">④ 正虛邪戀</text>
  <text x="524" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">정허 + 잔사</text>
  <text x="524" y="113" text-anchor="middle" font-size="10.5" fill="#475569">만성 쇠약 증상</text>

  <rect x="600" y="56" width="134" height="70" rx="8" fill="#fff1f2" stroke="#be123c" stroke-width="1.5"/>
  <text x="667" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">⑤ 正邪壅錮</text>
  <text x="667" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">땀·변·어혈 정체</text>
  <text x="667" y="113" text-anchor="middle" font-size="10.5" fill="#be123c">위급증 발생!</text>

  <!-- Bottom Left: 여성 생리 타임라인 -->
  <rect x="16" y="146" width="388" height="120" rx="11" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="30" y="167" font-size="12.5" font-weight="800" fill="#9d174d">여성 생리 타임라인 (『소문·상고천진론』)</text>

  <line x1="44" y1="196" x2="372" y2="196" stroke="#db2777" stroke-width="3"/>
  <circle cx="52" cy="196" r="6" fill="#ec4899"/>
  <text x="52" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">7세</text>
  <text x="52" y="214" text-anchor="middle" font-size="10" fill="#831843">치아갈이</text>

  <circle cx="192" cy="196" r="8" fill="#be185d" stroke="#ffffff" stroke-width="2"/>
  <text x="192" y="183" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be185d">14세 (二七) 天癸至</text>
  <text x="192" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">任脈通·太衝脈盛·초경</text>

  <circle cx="352" cy="196" r="6" fill="#ec4899"/>
  <text x="352" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">49세 (七七)</text>
  <text x="352" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">天癸竭·절경</text>

  <rect x="26" y="226" width="368" height="30" rx="7" fill="#ffffff" stroke="#fbcfe8"/>
  <text x="210" y="245" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">🎯 14세=天癸(癸天 X!)  |  求嗣(임신준비)=擇地+養種</text>

  <!-- Bottom Right: 소아 & 노인 -->
  <rect x="416" y="146" width="328" height="120" rx="11" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="430" y="167" font-size="12.5" font-weight="800" fill="#3730a3">소아 &amp; 노인 생리 핵심</text>
  <text x="430" y="187" font-size="11.5" font-weight="700" fill="#312e81">• 소아: 純陽之體 · 變蒸(생리적, 약 망투 금지!)</text>
  <rect x="428" y="194" width="304" height="25" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="580" y="211" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">🎯 五軟: 頭·項·手足(중주지기)·肌肉·口 (腰軟 X!)</text>
  <text x="430" y="238" font-size="11.5" font-weight="700" fill="#312e81">• 노인: 少氣少血 · 40세 음기 자반</text>
  <text x="430" y="255" font-size="11" font-weight="600" fill="#475569">• 50세: 몸 무겁고 耳目 불총명 / 80세: 폐기쇠(말실수)</text>
</svg>`
  },

  "km-08": {
    title: "육음(六淫) 6대 외감 사기 특성 & 內生五邪 (暑 제외!)",
    focus: "🎯 여기 집중! 暑(서)만 외감 전용(내생 X)! / 火·燥·暑 공통 = 傷津(진액 손상) / 습열증 ≠ 形寒肢冷!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="20" y="30" font-size="13.5" font-weight="800" fill="#0f172a">외감 六淫(육음) 6대 사기 인체 침범 특성</text>

  <!-- Row 1: 風, 寒, 暑 -->
  <rect x="16" y="40" width="234" height="84" rx="10" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.6"/>
  <text x="28" y="60" font-size="13" font-weight="800" fill="#0f766e">🌬️ 風邪 (풍) — 百病之長</text>
  <text x="28" y="79" font-size="11.5" font-weight="700" fill="#115e59">• 輕揚犯上 (상부·기표) · 善行數變</text>
  <text x="28" y="97" font-size="11" fill="#334155">• 다른 사기 동반 · 이동성·변화무상</text>
  <text x="28" y="114" font-size="10.5" font-weight="700" fill="#0d9488">• 內風: 경련·저림·구안와사·반신불수</text>

  <rect x="263" y="40" width="234" height="84" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="275" y="60" font-size="13" font-weight="800" fill="#1d4ed8">❄️ 寒邪 (한) — 陰邪·傷陽</text>
  <text x="275" y="79" font-size="11.5" font-weight="700" fill="#1e40af">• 凝滯爲痛 (통증) · 收引拘急 (수축)</text>
  <text x="275" y="97" font-size="11" fill="#334155">• 주리폐색(무한·맥부긴) · 포궁한(통경)</text>
  <text x="275" y="114" font-size="10.5" font-weight="700" fill="#2563eb">• 內寒: 사지궐랭·복랭통</text>

  <rect x="510" y="40" width="234" height="84" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="6 3"/>
  <text x="522" y="60" font-size="13" font-weight="800" fill="#c2410c">☀️ 暑邪 (서) — 여름 主氣</text>
  <text x="522" y="79" font-size="11.5" font-weight="700" fill="#9a3412">• 炎熱 · 升散耗氣傷津 · 濕과 相兼</text>
  <rect x="520" y="88" width="214" height="28" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="627" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c">🎯 외감만 존재 (內生 사기 X!)</text>

  <!-- Row 2: 濕, 燥, 火 -->
  <rect x="16" y="134" width="234" height="84" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="28" y="154" font-size="13" font-weight="800" fill="#b45309">💧 濕邪 (습) — 하초·끈적</text>
  <text x="28" y="173" font-size="11.5" font-weight="700" fill="#92400e">• 重着穢濁 · 粘滯彌漫 (병정 길다!)</text>
  <text x="28" y="191" font-size="11" fill="#334155">• 氣機阻滯 · 傷脾陽 (변당·두중여과)</text>
  <text x="28" y="208" font-size="10.5" font-weight="700" fill="#b91c1c">• 주의: 습열증 ≠ 形寒肢冷!</text>

  <rect x="263" y="134" width="234" height="84" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/>
  <text x="275" y="154" font-size="13" font-weight="800" fill="#334155">🍂 燥邪 (조) — 늦가을 건조</text>
  <text x="275" y="173" font-size="11.5" font-weight="700" fill="#1e293b">• 乾澁性質 → 津液虧損 (점막 건조)</text>
  <text x="275" y="191" font-size="11" fill="#334155">• 구순·인후 건조 · 폐/간 영향</text>
  <text x="275" y="208" font-size="10.5" font-weight="700" fill="#475569">• 內燥: 고열·대출혈·대한 후 진상</text>

  <rect x="510" y="134" width="234" height="84" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <text x="522" y="154" font-size="13" font-weight="800" fill="#b91c1c">🔥 火邪 (화) — 陽邪·炎上</text>
  <text x="522" y="173" font-size="11.5" font-weight="700" fill="#991b1b">• 炎上 (고열·면적목적·구갈)</text>
  <text x="522" y="191" font-size="11" fill="#334155">• 진액 소모 · 생풍·동혈 유발</text>
  <text x="522" y="208" font-size="10.5" font-weight="700" fill="#dc2626">• 內火: 陰虛火旺 (허열 내생)</text>

  <!-- Bottom Common Focus Bar -->
  <rect x="16" y="228" width="380" height="38" rx="9" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
  <text x="206" y="252" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">🎯 집중 1: 火 · 燥 · 暑 공통 치병특점 = 傷津 (진액 손상)!</text>

  <rect x="408" y="228" width="336" height="38" rx="9" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="576" y="252" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">🎯 집중 2: 內生五邪 = 풍·한·습·조·화 (暑 제외!)</text>
</svg>`
  },

  "km-09": {
    title: "4음(四飮) 인체 위치 지도 & 어혈(瘀血) 3박자",
    focus: "🎯 여기 집중! 支飮=폐 · 懸飮=흉협 · 痰飮=위장 · 溢飮=사지기표 / 痰(진하고 끈적) vs 飮(묽음) / 어혈 3박자(찌름+고정+밤)!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left Panel: 4음 위치 지도 -->
  <rect x="16" y="14" width="420" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="226" y="34" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">4음(四飮) 인체 위치 지도</text>

  <!-- Stylized Torso at cx=132 -->
  <circle cx="132" cy="64" r="14" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="98" y="82" width="68" height="98" rx="16" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Arms -->
  <line x1="94" y1="92" x2="72" y2="152" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
  <line x1="170" y1="92" x2="192" y2="152" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
  <!-- Legs -->
  <line x1="116" y1="180" x2="112" y2="220" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
  <line x1="148" y1="180" x2="152" y2="220" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>

  <!-- 4 Location Dots -->
  <circle cx="132" cy="102" r="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="106" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">支</text>

  <circle cx="154" cy="126" r="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="154" y="130" text-anchor="middle" font-size="9" font-weight="800" fill="#6d28d9">懸</text>

  <circle cx="132" cy="154" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="132" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="#b45309">痰</text>

  <circle cx="76" cy="144" r="9" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
  <text x="76" y="148" text-anchor="middle" font-size="9" font-weight="800" fill="#0f766e">溢</text>

  <!-- 4 Callout Cards -->
  <rect x="214" y="46" width="210" height="40" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="224" y="63" font-size="12" font-weight="800" fill="#1d4ed8">① 支飮 (지음) = 肺臟(흉격)</text>
  <text x="224" y="79" font-size="10.5" font-weight="600" fill="#1e3a8a">기관지(支) 천식 유사 · 폐수종</text>

  <rect x="214" y="92" width="210" height="40" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
  <text x="224" y="109" font-size="12" font-weight="800" fill="#6d28d9">② 懸飮 (현음) = 胸脇·脇下</text>
  <text x="224" y="125" font-size="10.5" font-weight="600" fill="#4c1d95">옆구리 매달림(懸) · 해수견인통</text>

  <rect x="214" y="138" width="210" height="40" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="224" y="155" font-size="12" font-weight="800" fill="#b45309">③ 痰飮 (담음) = 腸間(위장)</text>
  <text x="224" y="171" font-size="10.5" font-weight="600" fill="#78350f">위장 침입 · 腸鳴 · 복만소식</text>

  <rect x="214" y="184" width="210" height="40" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>
  <text x="224" y="201" font-size="12" font-weight="800" fill="#0f766e">④ 溢飮 (일음) = 四肢·肌表</text>
  <text x="224" y="217" font-size="10.5" font-weight="600" fill="#115e59">넘쳐흐름(溢) · 무한 · 사지부종</text>

  <rect x="26" y="232" width="398" height="24" rx="6" fill="#f1f5f9"/>
  <text x="225" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">脾爲生痰之源 · 肺爲貯痰之器  |  梅核氣=담기교조 인후 막힘</text>

  <!-- Right Panel: 痰 vs 飮 & 瘀血 3박자 -->
  <rect x="448" y="14" width="296" height="78" rx="11" fill="#ecfeff" stroke="#06b6d4" stroke-width="1.6"/>
  <text x="596" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0e7490">🎯 痰(담) vs 飮(음) 구별 기준</text>
  <text x="596" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">색(황/백)·한열 (X) → 농도와 점조도 (O)!</text>
  <text x="596" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#155e75">痰 = 진하고 끈적  |  飮 = 묽고 맑음</text>

  <rect x="448" y="102" width="296" height="164" rx="11" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8"/>
  <rect x="448" y="102" width="296" height="30" rx="11" fill="#be123c"/>
  <text x="596" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">🩸 瘀血 (어혈) 동통 3박자!</text>

  <rect x="460" y="142" width="84" height="44" rx="8" fill="#ffffff" stroke="#fda4af"/>
  <text x="502" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">① 찌름</text>
  <text x="502" y="177" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">刺痛·刀刲痛</text>

  <rect x="554" y="142" width="84" height="44" rx="8" fill="#ffffff" stroke="#fda4af"/>
  <text x="596" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">② 고정</text>
  <text x="596" y="177" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">안 움직임</text>

  <rect x="648" y="142" width="84" height="44" rx="8" fill="#ffffff" stroke="#fda4af"/>
  <text x="690" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">③ 밤 악화</text>
  <text x="690" y="177" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">야간·냉 시</text>

  <text x="596" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#881337">임상: 癥瘕(징가 덩어리) · 氣滯血瘀 → 活血祛瘀</text>
  <rect x="460" y="220" width="272" height="34" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="596" y="241" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">🎯 함정: 飮食停滯는 어혈 병인 아님!</text>
</svg>`
  },

  "km-10": {
    title: "팔강(八綱) 4대 축 & 진열가한(眞熱假寒) 직관 도해",
    focus: "🎯 여기 집중! 眞熱假寒 = 속은 불🔥(맥침삭유력·냉수·설홍태황) vs 겉은 얼음🧊(수족궐랭) / 實證 ≠ 五心煩熱!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left Panel: 팔강 4대 축 -->
  <rect x="16" y="14" width="410" height="252" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="221" y="34" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">팔강변증(八綱辨證) 4대 축</text>

  <!-- Axis 1: 陰 ↔ 陽 -->
  <rect x="28" y="46" width="176" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="116" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">陰 (裏·寒·虛·臟·血)</text>
  <text x="116" y="79" text-anchor="middle" font-size="10.5" fill="#1e40af">肢冷畏寒 · 亡陽=汗出如珠</text>
  <text x="221" y="71" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">↔</text>
  <rect x="238" y="46" width="176" height="40" rx="8" fill="#fee2e2" stroke="#ef4444"/>
  <text x="326" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">陽 (表·熱·實·腑·氣)</text>
  <text x="326" y="79" text-anchor="middle" font-size="10.5" fill="#991b1b">홍적·흥분·장열오열</text>

  <!-- Axis 2: 表 ↔ 裏 -->
  <rect x="28" y="94" width="176" height="40" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>
  <text x="116" y="111" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">表證 (외감 초기)</text>
  <text x="116" y="127" text-anchor="middle" font-size="10.5" fill="#115e59">惡寒發熱 (표리 구별핵심!)</text>
  <text x="221" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">↔</text>
  <rect x="238" y="94" width="176" height="40" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
  <text x="326" y="111" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">裏證 (장부·久病)</text>
  <text x="326" y="127" text-anchor="middle" font-size="10.5" fill="#5b21b6">반표반리=寒熱往來·흉협고만</text>

  <!-- Axis 3: 寒 ↔ 熱 -->
  <rect x="28" y="142" width="176" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="116" y="159" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">寒證 (태백·지랭)</text>
  <text x="116" y="175" text-anchor="middle" font-size="10.5" fill="#0c4a6e">上熱下寒: 흉번+복통희난</text>
  <text x="221" y="167" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">↔</text>
  <rect x="238" y="142" width="176" height="40" rx="8" fill="#fff7ed" stroke="#ea580c"/>
  <text x="326" y="159" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">熱證 (苔黃脈數)</text>
  <text x="326" y="175" text-anchor="middle" font-size="10.5" fill="#9a3412">虛熱(陰虛)=오심번열·조열도한</text>

  <!-- Axis 4: 虛 ↔ 實 -->
  <rect x="28" y="190" width="176" height="40" rx="8" fill="#f8fafc" stroke="#64748b"/>
  <text x="116" y="207" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">虛證 (정기부족·喜按)</text>
  <text x="116" y="223" text-anchor="middle" font-size="10.5" fill="#475569">기허+양허 공통=面色晄白</text>
  <text x="221" y="215" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">↔</text>
  <rect x="238" y="190" width="176" height="40" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="326" y="207" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">實證 (사기성·拒按)</text>
  <text x="326" y="223" text-anchor="middle" font-size="10.5" fill="#991b1b">복창거안 (五心煩熱 X!)</text>

  <text x="221" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">相兼(2강 동시) vs 挾雜(대립적 한열·허실 동시)</text>

  <!-- Right Panel: 진열가한 직관 그림 -->
  <rect x="440" y="14" width="304" height="252" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <rect x="440" y="14" width="304" height="32" rx="12" fill="#1e3a8a"/>
  <text x="592" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">🎯 집중: 眞熱假寒證 (陽盛格陰)</text>

  <!-- Outer Ice Ring -->
  <ellipse cx="592" cy="116" rx="122" ry="56" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="6 3"/>
  <text x="592" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">🧊 겉 = 假寒 (손발 차가움 · 四肢厥冷)</text>

  <!-- Inner Fire Core -->
  <ellipse cx="592" cy="124" rx="86" ry="34" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
  <text x="592" y="120" text-anchor="middle" font-size="13" font-weight="900" fill="#b91c1c">🔥 속 = 眞熱!</text>
  <text x="592" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">열기 내부 울폐 → 사말 못 닿음</text>

  <!-- Clues Box -->
  <rect x="454" y="182" width="276" height="74" rx="9" fill="#ffffff" stroke="#93c5fd"/>
  <text x="592" y="201" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">1초 판별 단서 (본질=熱!)</text>
  <text x="592" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">• 不惡寒 反惡熱 · 煩渴喜冷飮 (냉수 찾음)</text>
  <text x="592" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">• 脈沈數有力 · 便乾尿赤 · 舌紅苔黃乾</text>
  <text x="592" y="251" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">→ 겉만 보고 한증 오진 금지!</text>
</svg>`
  },

  "km-11": {
    title: "외감 침투 깊이 계단도: 육경변증(6단) & 위기영혈(4단)",
    focus: "🎯 여기 집중! 겉→속 깊이 계단! 태양(신산해표)→소양(화해소양)→양명(청설리열)→태음(온리) / 氣分=사기·종기 모두 盛!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <defs>
    <marker id="km11-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L9 5 L0 9 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Section 1: 육경변증 6단계 계단 -->
  <text x="20" y="28" font-size="13.5" font-weight="800" fill="#0f172a">① 육경변증 (三陰三陽) — 겉(表) → 속(裏) 침투 계단</text>
  <text x="742" y="28" text-anchor="end" font-size="11" font-weight="700" fill="#64748b">얕음(초기) ────────▶ 깊음(후기·위중)</text>

  <!-- Step 1: 太陽 -->
  <rect x="16" y="38" width="114" height="96" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="73" y="57" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">1. 太陽病</text>
  <text x="73" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">表 (풍한)</text>
  <text x="73" y="90" text-anchor="middle" font-size="10.5" fill="#334155">악한발열·맥부</text>
  <text x="73" y="104" text-anchor="middle" font-size="10.5" fill="#334155">두항강통</text>
  <rect x="24" y="111" width="98" height="18" rx="4" fill="#0284c7"/>
  <text x="73" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">辛散解表</text>

  <!-- Step 2: 陽明 -->
  <rect x="138" y="44" width="114" height="96" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="195" y="63" text-anchor="middle" font-size="12.5" font-weight="800" fill="#c2410c">2. 陽明病</text>
  <text x="195" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">裏實熱 (극기)</text>
  <text x="195" y="96" text-anchor="middle" font-size="10.5" fill="#334155">장열·번갈·대한</text>
  <text x="195" y="110" text-anchor="middle" font-size="10.5" fill="#334155">맥홍대·변조결</text>
  <rect x="146" y="117" width="98" height="18" rx="4" fill="#ea580c"/>
  <text x="195" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">淸泄裏熱·攻下</text>

  <!-- Step 3: 少陽 -->
  <rect x="260" y="50" width="114" height="96" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="317" y="69" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b45309">3. 少陽病</text>
  <text x="317" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">半表半裏</text>
  <text x="317" y="102" text-anchor="middle" font-size="10.5" fill="#334155">한열왕래·맥현</text>
  <text x="317" y="116" text-anchor="middle" font-size="10.5" fill="#334155">흉협고만·희구</text>
  <rect x="268" y="123" width="98" height="18" rx="4" fill="#d97706"/>
  <text x="317" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">和解少陽</text>

  <!-- Step 4: 太陰 -->
  <rect x="382" y="56" width="114" height="96" rx="9" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
  <text x="439" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">4. 太陰病</text>
  <text x="439" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">裏虛寒·한습</text>
  <text x="439" y="108" text-anchor="middle" font-size="10.5" fill="#334155">복만·복통</text>
  <text x="439" y="122" text-anchor="middle" font-size="10.5" fill="#334155">구토·설사</text>
  <rect x="390" y="129" width="98" height="18" rx="4" fill="#0d9488"/>
  <text x="439" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">溫裏法</text>

  <!-- Step 5: 少陰 -->
  <rect x="504" y="62" width="114" height="96" rx="9" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="561" y="81" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730a3">5. 少陰病</text>
  <text x="561" y="97" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">심신 허쇠</text>
  <text x="561" y="114" text-anchor="middle" font-size="10.5" fill="#334155">脈微細·但欲寐</text>
  <text x="561" y="128" text-anchor="middle" font-size="10.5" fill="#334155">(심번불매=소음)</text>
  <rect x="512" y="135" width="98" height="18" rx="4" fill="#4338ca"/>
  <text x="561" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">回陽·育陰</text>

  <!-- Step 6: 厥陰 -->
  <rect x="626" y="68" width="118" height="96" rx="9" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="685" y="87" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">6. 厥陰病</text>
  <text x="685" y="103" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">한열착잡 후기</text>
  <text x="685" y="120" text-anchor="middle" font-size="10.5" fill="#334155">소갈·심중동열</text>
  <text x="685" y="134" text-anchor="middle" font-size="10.5" fill="#334155">食則吐蛔</text>
  <rect x="634" y="141" width="102" height="18" rx="4" fill="#be123c"/>
  <text x="685" y="154" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">🎯 心煩不寐 X!</text>

  <!-- Divider -->
  <line x1="16" y1="176" x2="744" y2="176" stroke="#cbd5e1" stroke-dasharray="4 3"/>

  <!-- Section 2: 위기영혈변증 4단계 -->
  <text x="20" y="196" font-size="13.5" font-weight="800" fill="#0f172a">② 위기영혈변증 (溫熱病) — 깊이별 색 변화 4단계</text>

  <rect x="16" y="206" width="166" height="64" rx="9" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.6"/>
  <text x="99" y="225" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">① 衛分證 (表)</text>
  <text x="99" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">발열 · 오한 · 해수</text>
  <text x="99" y="260" text-anchor="middle" font-size="10" fill="#475569">온병 초기 표증</text>

  <line x1="184" y1="238" x2="200" y2="238" stroke="#475569" stroke-width="2" marker-end="url(#km11-arr)"/>

  <rect x="204" y="206" width="176" height="64" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
  <text x="292" y="225" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b45309">② 氣分證 (裏) 🎯</text>
  <text x="292" y="243" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">邪氣·宗氣 모두 盛!</text>
  <text x="292" y="259" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">肌熱·胸膈熱·肺熱·불오한</text>

  <line x1="382" y1="238" x2="398" y2="238" stroke="#475569" stroke-width="2" marker-end="url(#km11-arr)"/>

  <rect x="402" y="206" width="154" height="64" rx="9" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.6"/>
  <text x="479" y="225" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be123c">③ 營分證 (심·간)</text>
  <text x="479" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">신혼섬어 · 반진 은은</text>
  <text x="479" y="260" text-anchor="middle" font-size="10" fill="#475569">음액 손상 심화</text>

  <line x1="558" y1="238" x2="574" y2="238" stroke="#475569" stroke-width="2" marker-end="url(#km11-arr)"/>

  <rect x="578" y="206" width="166" height="64" rx="9" fill="#881337" stroke="#4c0519" stroke-width="1.8"/>
  <text x="661" y="225" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">④ 血分證 (최위중)</text>
  <text x="661" y="243" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fecdd3">발광 · 舌色深絳無苔</text>
  <text x="661" y="259" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fda4af">출혈 · 반진명현 · 추휵경궐</text>
</svg>`
  },

  "km-12": {
    title: "장부변증 인체 지도 & 『영추·사객편』 관절 사기 유처",
    focus: "🎯 여기 집중! 심화상염↑ / 간기울결↔ / 중기하함↓ / 신불납기=呼多吸少 / 사객편: 심폐=肘(팔꿈치)·간=腋·비=股·신=膝!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left Panel: 장부변증 상-중-하 인체 지도 -->
  <rect x="16" y="14" width="452" height="257" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="242" y="34" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">장부변증(臟腑辨證) 핵심 4방향 지도</text>

  <!-- Card 1: 心火上炎 ↑ -->
  <rect x="28" y="44" width="428" height="48" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="36" y="52" width="112" height="32" rx="6" fill="#dc2626"/>
  <text x="92" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🔥 心火上炎 ↑</text>
  <text x="158" y="64" font-size="11.5" font-weight="700" fill="#7f1d1d">두근거림 · 불안 · 불면 · 안면홍조 · 눈 충혈</text>
  <text x="158" y="82" font-size="11" font-weight="600" fill="#991b1b">• 心陰虛: 경계정충 · 실면다몽 · 건망 · 조열도한</text>

  <!-- Card 2: 肝氣鬱結 ↔ -->
  <rect x="28" y="100" width="428" height="52" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="36" y="110" width="112" height="32" rx="6" fill="#16a34a"/>
  <text x="92" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🌿 肝氣鬱結 ↔</text>
  <text x="158" y="119" font-size="11.5" font-weight="700" fill="#14532d">억울 · 易怒 · 협륵창통 · 한숨(선태식) · 월경부조</text>
  <text x="158" y="138" font-size="11" font-weight="600" fill="#166534">• +복통설사=肝脾不和  |  +황달·음낭습진=肝膽濕熱</text>

  <!-- Card 3: 中氣下陷 ↓ -->
  <rect x="28" y="160" width="428" height="48" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="36" y="168" width="112" height="32" rx="6" fill="#d97706"/>
  <text x="92" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">⬇️ 中氣下陷 ↓</text>
  <text x="158" y="180" font-size="11.5" font-weight="700" fill="#78350f">위하수 · 신하수 · 자궁탈수 · 탈항 · 완복중타</text>
  <text x="158" y="198" font-size="11" font-weight="800" fill="#b91c1c">🎯 성질 다른 오답: 言語低微 (단순 기허 증후!)</text>

  <!-- Card 4: 腎不納氣 -->
  <rect x="28" y="216" width="428" height="46" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <rect x="36" y="223" width="112" height="32" rx="6" fill="#4338ca"/>
  <text x="92" y="243" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🌬️ 腎不納氣</text>
  <text x="158" y="235" font-size="12" font-weight="800" fill="#312e81">주증상 = 呼多吸少 (내쉼 길고 들이쉼 짧음!)</text>
  <text x="158" y="253" font-size="11" font-weight="600" fill="#3730a3">• 肝腎陰虛: 요슬산연 · 양목건삽 · 이명 · 조열도한</text>

  <!-- Right Panel Top: 영추·사객편 관절 -->
  <rect x="480" y="14" width="264" height="162" rx="12" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.8"/>
  <rect x="480" y="14" width="264" height="30" rx="12" fill="#6d28d9"/>
  <text x="612" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🎯 『영추·사객편』 관절 사기 유처</text>

  <rect x="492" y="52" width="240" height="26" rx="6" fill="#ffffff" stroke="#c4b5fd"/>
  <text x="502" y="69" font-size="12" font-weight="800" fill="#b91c1c">心 · 肺  →  肘 (팔꿈치)</text>
  <text x="724" y="69" text-anchor="end" font-size="10.5" font-weight="800" fill="#dc2626">肺-腕 X!</text>

  <rect x="492" y="83" width="240" height="26" rx="6" fill="#ffffff" stroke="#c4b5fd"/>
  <text x="502" y="100" font-size="12" font-weight="800" fill="#15803d">肝       →  腋 (겨드랑이)</text>

  <rect x="492" y="114" width="240" height="26" rx="6" fill="#ffffff" stroke="#c4b5fd"/>
  <text x="502" y="131" font-size="12" font-weight="800" fill="#b45309">脾       →  股 (허벅지)</text>

  <rect x="492" y="145" width="240" height="26" rx="6" fill="#ffffff" stroke="#c4b5fd"/>
  <text x="502" y="162" font-size="12" font-weight="800" fill="#1d4ed8">腎       →  膝 (무릎)</text>

  <!-- Right Panel Bottom: 필수 치법 -->
  <rect x="480" y="186" width="264" height="85" rx="12" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.5"/>
  <text x="492" y="206" font-size="12" font-weight="800" fill="#0f766e">필수 한방 치법 &amp; 치미병</text>
  <text x="492" y="225" font-size="11" font-weight="700" fill="#115e59">• 活血祛瘀: 혈체경폐·산후어혈·골절</text>
  <text x="492" y="243" font-size="11" font-weight="700" fill="#115e59">• 淸熱利濕: 소변적삽·하리·백탁·부종</text>
  <text x="492" y="261" font-size="11" font-weight="700" fill="#0f766e">• 治未病(既病防變): 미침범 부위 선치</text>
</svg>`
  }
};
