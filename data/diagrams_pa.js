window.DIAGRAMS_PA = {
  "pa-01": {
    title: "정확도(계통오차) vs 정밀도(우연오차) & 4대 시험법",
    focus: "🎯 여기 집중! 평행시험만 유일하게 우연오차(정밀도) 감소! 표준편차(SD)는 정밀도 지표이며 정확도와 무관!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <defs>
    <marker id="pa01-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: Two Bullseyes -->
  <rect x="16" y="16" width="366" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="199" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">오차의 2가지 유형 (과녁 비유)</text>

  <!-- Bullseye 1: Accuracy / Systematic Error -->
  <g transform="translate(106, 118)">
    <circle cx="0" cy="0" r="56" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="37" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="18" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="4" fill="#1d4ed8"/>
    <!-- Systematic bias cluster (tight but shifted) -->
    <circle cx="28" cy="-24" r="4" fill="#dc2626"/>
    <circle cx="34" cy="-17" r="4" fill="#dc2626"/>
    <circle cx="23" cy="-15" r="4" fill="#dc2626"/>
    <circle cx="30" cy="-10" r="4" fill="#dc2626"/>
    <line x1="4" y1="-3" x2="21" y2="-16" stroke="#dc2626" stroke-width="2" marker-end="url(#pa01-arr)"/>
  </g>
  <text x="106" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">정확도 (계통오차)</text>
  <text x="106" y="214" text-anchor="middle" font-size="11.5" fill="#475569">참값과의 차이(편향)</text>
  <rect x="44" y="223" width="124" height="22" rx="11" fill="#dbeafe"/>
  <text x="106" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">원인 규명·보정 가능</text>

  <!-- Divider -->
  <line x1="199" y1="54" x2="199" y2="244" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Bullseye 2: Precision / Random Error -->
  <g transform="translate(292, 118)">
    <circle cx="0" cy="0" r="56" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="37" fill="#ffedd5" stroke="#fb923c" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="18" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="4" fill="#c2410c"/>
    <!-- Random scatter around center -->
    <circle cx="-30" cy="-18" r="4" fill="#ea580c"/>
    <circle cx="26" cy="-26" r="4" fill="#ea580c"/>
    <circle cx="-22" cy="28" r="4" fill="#ea580c"/>
    <circle cx="32" cy="18" r="4" fill="#ea580c"/>
    <circle cx="4" cy="-34" r="4" fill="#ea580c"/>
  </g>
  <text x="292" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="#c2410c">정밀도 (우연오차)</text>
  <text x="292" y="214" text-anchor="middle" font-size="11.5" fill="#475569">반복값 모임(표준편차 SD)</text>
  <rect x="225" y="223" width="134" height="22" rx="11" fill="#ffedd5"/>
  <text x="292" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">완전 제거 불가 (감소만)</text>

  <!-- Right Panel: 4 Tests Split -->
  <rect x="396" y="16" width="348" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="570" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">오차 감소 4대 시험법 비교</text>

  <!-- Systematic Error 3 Tests -->
  <rect x="412" y="52" width="316" height="96" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="424" y="61" width="132" height="22" rx="6" fill="#2563eb"/>
  <text x="490" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">계통오차 보정 (3종)</text>
  <text x="424" y="102" font-size="12.5" font-weight="700" fill="#1e3a8a">① 공시험 (=맹시험)</text>
  <text x="546" y="102" font-size="12" fill="#334155">: 검체 없이 시약 불순물 보정</text>
  <text x="424" y="121" font-size="12.5" font-weight="700" fill="#1e3a8a">② 조절시험</text>
  <text x="502" y="121" font-size="12" fill="#334155">: 표준시료 동시시험 (조작·기기)</text>
  <text x="424" y="140" font-size="12.5" font-weight="700" fill="#1e3a8a">③ 회수시험</text>
  <text x="502" y="140" font-size="12" fill="#334155">: 표준품 첨가 회수율 (손실·방해)</text>

  <!-- Random Error 1 Test (Focus) -->
  <rect x="412" y="158" width="316" height="84" rx="10" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <rect x="424" y="167" width="84" height="22" rx="6" fill="#dc2626"/>
  <text x="466" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 집중!</text>
  <text x="518" y="182" font-size="13" font-weight="700" fill="#991b1b">우연오차 감소 (유일 1종)</text>
  <text x="424" y="208" font-size="13.5" font-weight="700" fill="#b91c1c">④ 평행시험 (Parallel test)</text>
  <text x="424" y="229" font-size="12" fill="#7f1d1d">동일 시료 2회 이상 반복 측정·평균 → 정밀도(SD)↑</text>
</svg>`
  },

  "pa-02": {
    title: "농도 기준 (용매 2개 vs 용액 4개) & 혼합비 십자법",
    focus: "🎯 여기 집중! 용매 기준은 오직 용해도(용매 100g)와 몰랄농도 m(용매 1kg) 2개뿐! 나머지는 모두 용액 기준!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: Solvent vs Solution -->
  <rect x="16" y="16" width="424" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="228" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">농도 정의 분모 비교: 용매 vs 용액</text>

  <!-- Solvent Box (2 items - Red Focus) -->
  <rect x="30" y="50" width="396" height="68" rx="10" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <rect x="40" y="58" width="160" height="22" rx="6" fill="#dc2626"/>
  <text x="120" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 집중: 용매 기준 (딱 2개!)</text>
  <rect x="40" y="86" width="182" height="25" rx="6" fill="#ffffff" stroke="#fca5a5"/>
  <text x="131" y="103" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">① 용해도 : 용매 100g</text>
  <rect x="232" y="86" width="184" height="25" rx="6" fill="#ffffff" stroke="#fca5a5"/>
  <text x="324" y="103" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">② 몰랄농도(m) : 용매 1kg</text>

  <!-- Solution Box (4 items - Blue) -->
  <rect x="30" y="126" width="396" height="82" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="40" y="134" width="144" height="20" rx="6" fill="#2563eb"/>
  <text x="112" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">용액 기준 (나머지 4개)</text>
  <rect x="40" y="159" width="182" height="20" rx="5" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="131" y="173" text-anchor="middle" font-size="12" fill="#1e3a8a">w/w% : 용액 100g 중 g</text>
  <rect x="232" y="159" width="184" height="20" rx="5" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="324" y="173" text-anchor="middle" font-size="12" fill="#1e3a8a">w/v% : 용액 100mL 중 g</text>
  <rect x="40" y="183" width="182" height="20" rx="5" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="131" y="197" text-anchor="middle" font-size="12" fill="#1e3a8a">몰농도(M) : 용액 1L 중 mol</text>
  <rect x="232" y="183" width="184" height="20" rx="5" fill="#ffffff" stroke="#bfdbfe"/>
  <text x="324" y="197" text-anchor="middle" font-size="12" fill="#1e3a8a">노르말(N) : 용액 1L 중 g당량</text>

  <!-- Bottom Formula Strip -->
  <rect x="30" y="216" width="396" height="28" rx="7" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="228" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">희석 M₁V₁=M₂V₂ (물=V₂−V₁) | 진한산 M = (10×%×d)/MW</text>

  <!-- Right Panel: Cross Mixing X-Diagram -->
  <rect x="454" y="16" width="290" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="599" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">농도 혼합비 십자법 (X-도식)</text>

  <!-- X Lines -->
  <line x1="528" y1="86" x2="664" y2="162" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5 3"/>
  <line x1="528" y1="162" x2="664" y2="86" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5 3"/>

  <!-- Left Nodes -->
  <rect x="470" y="64" width="76" height="36" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="508" y="80" text-anchor="middle" font-size="11" fill="#1e40af">고농도 C₁</text>
  <text x="508" y="95" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d4ed8">80%</text>

  <rect x="470" y="148" width="76" height="36" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5"/>
  <text x="508" y="164" text-anchor="middle" font-size="11" fill="#166534">저농도 C₂</text>
  <text x="508" y="179" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">15%</text>

  <!-- Center Target -->
  <circle cx="596" cy="124" r="28" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="596" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">목표</text>
  <text x="596" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">40%</text>

  <!-- Right Result Nodes -->
  <rect x="646" y="64" width="84" height="36" rx="8" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="688" y="80" text-anchor="middle" font-size="11" fill="#475569">40 − 15 =</text>
  <text x="688" y="95" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d4ed8">25 (비 5)</text>

  <rect x="646" y="148" width="84" height="36" rx="8" fill="#f0fdf4" stroke="#4ade80" stroke-width="1.5"/>
  <text x="688" y="164" text-anchor="middle" font-size="11" fill="#475569">80 − 40 =</text>
  <text x="688" y="179" text-anchor="middle" font-size="13.5" font-weight="700" fill="#15803d">40 (비 8)</text>

  <!-- Ratio & Supersaturation note -->
  <rect x="470" y="196" width="260" height="22" rx="6" fill="#fef9c3" stroke="#eab308"/>
  <text x="600" y="211" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">80% : 15% = 25 : 40 = 5 : 8 혼합!</text>
  <text x="600" y="239" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">과포화 방지 = 종결정 첨가 | ppm = mg/L</text>
</svg>`
  },

  "pa-03": {
    title: "이온세기(I) 1-3-4 치트키 & 활동도계수(γ) 방향",
    focus: "🎯 여기 집중! 이온세기↑·전하↑ → γ 감소(↓) / 수화반경↑ → γ 증가(↑)! 이온세기 1-3-4 치트키로 3초 컷!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: Ionic Strength 1-3-4 Cheat -->
  <rect x="16" y="16" width="352" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="192" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">이온세기 (I = ½ Σ Cᵢzᵢ²) 1-3-4 치트키</text>

  <!-- Bar 1: 1:1 Salt -->
  <text x="32" y="76" font-size="12.5" font-weight="700" fill="#334155">1:1 염 (NaCl)</text>
  <rect x="148" y="59" width="52" height="24" rx="6" fill="#60a5fa"/>
  <text x="210" y="76" font-size="13.5" font-weight="700" fill="#1d4ed8">= 1 C</text>

  <!-- Bar 2: 1:2 Salt -->
  <text x="32" y="116" font-size="12.5" font-weight="700" fill="#334155">1:2 염 (K₂SO₄)</text>
  <rect x="148" y="99" width="144" height="24" rx="6" fill="#3b82f6"/>
  <text x="302" y="116" font-size="13.5" font-weight="700" fill="#1d4ed8">= 3 C</text>

  <!-- Bar 3: 2:2 Salt -->
  <text x="32" y="156" font-size="12.5" font-weight="700" fill="#334155">2:2 염 (CuSO₄)</text>
  <rect x="148" y="139" width="190" height="24" rx="6" fill="#1d4ed8"/>
  <text x="243" y="156" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">= 4 C (최대!)</text>

  <!-- Bottom Formulas -->
  <rect x="28" y="178" width="328" height="64" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="192" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">혼합액: 각 염의 I를 단순 합산 (I₁ + I₂)</text>
  <text x="192" y="217" text-anchor="middle" font-size="12" fill="#475569">전리도 α = √(Ka/C) → 묽힐수록 α 증가(↑)</text>
  <text x="192" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">Ka · Kb = Kw = 10⁻¹⁴ (1이 아님!)</text>

  <!-- Right Panel: Activity Coefficient γ -->
  <rect x="382" y="16" width="362" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="398" y="24" width="76" height="22" rx="6" fill="#dc2626"/>
  <text x="436" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 집중!</text>
  <text x="582" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">활동도계수(γ) 변화 방향</text>

  <!-- Decrease Box -->
  <rect x="398" y="56" width="330" height="68" rx="10" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <text x="414" y="80" font-size="13" font-weight="700" fill="#991b1b">① 이온세기(I) ↑</text>
  <text x="414" y="104" font-size="13" font-weight="700" fill="#991b1b">② 이온 전하(z) ↑</text>
  <text x="546" y="96" font-size="22" font-weight="700" fill="#dc2626">→</text>
  <rect x="578" y="68" width="136" height="44" rx="8" fill="#dc2626"/>
  <text x="646" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">γ 감소 (↓)</text>
  <text x="646" y="104" text-anchor="middle" font-size="11" fill="#fee2e2">방해 이온 증가</text>

  <!-- Increase Box -->
  <rect x="398" y="134" width="330" height="60" rx="10" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>
  <text x="414" y="160" font-size="13" font-weight="700" fill="#166534">③ 수화반경 ↑</text>
  <text x="414" y="180" font-size="11.5" fill="#15803d">(물옷이 두꺼움)</text>
  <text x="546" y="170" font-size="22" font-weight="700" fill="#16a34a">→</text>
  <rect x="578" y="144" width="136" height="40" rx="8" fill="#16a34a"/>
  <text x="646" y="164" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">γ 증가 (↑)</text>
  <text x="646" y="178" text-anchor="middle" font-size="11" fill="#dcfce7">인력 방해 덜 받음</text>

  <!-- Bottom Note -->
  <rect x="398" y="204" width="330" height="38" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="563" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">a = γ·C  |  무한희석·중성분자·고체 → γ = 1</text>
  <text x="563" y="236" text-anchor="middle" font-size="11.5" fill="#475569">반응속도: 온도 +10℃마다 2배 (+30℃ → 2³ = 8배)</text>
</svg>`
  },

  "pa-04": {
    title: "pH 수직선: 극희박 강산 · 염의 가수분해 · 양쪽성염",
    focus: "🎯 여기 집중! 10⁻⁸~10⁻⁹M 극희박 강산은 pH 8·9가 아니라 무조건 pH ≈ 7! Na₂HA는 K₂·K₃ 평균!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <defs>
    <linearGradient id="pa04-ph" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="50%" stop-color="#22c55e"/>
      <stop offset="100%" stop-color="#2563eb"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="756" height="276" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Top Focus Callout pointing to pH 7 -->
  <rect x="218" y="12" width="324" height="40" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="380" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">🎯 집중! 극희박 강산 (10⁻⁸~10⁻⁹M HCl)</text>
  <text x="380" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">물 자체이온화(10⁻⁷M) → pH 8·9 (X) ⇒ pH ≈ 7!</text>
  <polygon points="373,52 387,52 380,64" fill="#dc2626"/>

  <!-- pH Scale Bar -->
  <rect x="40" y="68" width="680" height="16" rx="8" fill="url(#pa04-ph)"/>
  <circle cx="380" cy="76" r="10" fill="#ffffff" stroke="#16a34a" stroke-width="3"/>
  <text x="40" y="102" font-size="12" font-weight="700" fill="#dc2626">pH 0 (산성)</text>
  <text x="380" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">pH 7 (중성)</text>
  <text x="720" y="102" text-anchor="end" font-size="12" font-weight="700" fill="#1d4ed8">pH 14 (염기성)</text>

  <!-- 3 Salt Boxes -->
  <!-- Acidic Salt -->
  <rect x="20" y="112" width="226" height="72" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.5"/>
  <text x="133" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="#be123c">산성염 (pH &lt; 7)</text>
  <text x="133" y="150" text-anchor="middle" font-size="12" fill="#334155">약염기 + 강산 : NH₄Cl, (NH₄)₂SO₄</text>
  <text x="133" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">[H⁺] = √(Kw · C / Kb)</text>

  <!-- Neutral Salt -->
  <rect x="260" y="112" width="240" height="72" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <text x="380" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">중성염 (pH = 7)</text>
  <text x="380" y="150" text-anchor="middle" font-size="12" fill="#334155">강산 + 강염기 : NaCl, NaNO₃, K₂SO₄</text>
  <text x="380" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">가수분해 안 함</text>

  <!-- Basic Salt -->
  <rect x="514" y="112" width="226" height="72" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="627" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">염기성염 (pH &gt; 7)</text>
  <text x="627" y="150" text-anchor="middle" font-size="12" fill="#334155">강염기 + 약산 : CH₃COONa, KCN</text>
  <text x="627" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">[OH⁻] = √(Kw · C / Ka)</text>

  <!-- Bottom 2 Special Cards -->
  <rect x="20" y="196" width="352" height="68" rx="10" fill="#fefce8" stroke="#facc15" stroke-width="1.5"/>
  <text x="196" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#854d0e">양쪽성염 &amp; 아미노산 등전점(pI)</text>
  <text x="196" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">NaHCO₃ : pH = (pK₁ + pK₂) / 2</text>
  <text x="196" y="254" text-anchor="middle" font-size="12" fill="#854d0e">Na₂HA(2번째 염) = (pK₂ + pK₃)/2 | pI = 순전하 0</text>

  <rect x="388" y="196" width="352" height="68" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="564" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">H₂S의 [S²⁻] 2초 구분 &amp; 전하균형</text>
  <text x="564" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">pH 조건 X → [S²⁻] = K₂  |  pH 고정 → K₁K₂[H₂S]/[H⁺]²</text>
  <text x="564" y="254" text-anchor="middle" font-size="11.5" fill="#475569">전하균형: 다가이온은 전하수 곱하기 (예: 2[SO₃²⁻])</text>
</svg>`
  },

  "pa-05": {
    title: "완충곡선(pH = pKa 평탄구간) & 인산 3단(0.5 / 1.5 / 2.5)",
    focus: "🎯 여기 집중! 완충용량(β) 최대 조건 = ① pH = pKa (1:1 비율) ② 총 농도 최대! 희석해도 pH 불변!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: Buffer Titration Curve -->
  <rect x="16" y="16" width="376" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="204" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">완충곡선 &amp; 완충용량(β) 최대 구간</text>

  <!-- Buffer Zone Highlight Band -->
  <rect x="64" y="104" width="290" height="52" fill="#fef3c7" opacity="0.85"/>
  <text x="348" y="119" text-anchor="end" font-size="11" font-weight="700" fill="#b45309">유효 완충범위</text>
  <text x="348" y="135" text-anchor="end" font-size="11.5" font-weight="700" fill="#92400e">pKa ± 1</text>

  <!-- Axes -->
  <line x1="64" y1="204" x2="360" y2="204" stroke="#64748b" stroke-width="2"/>
  <line x1="64" y1="54" x2="64" y2="204" stroke="#64748b" stroke-width="2"/>
  <text x="48" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">pH</text>
  <text x="336" y="220" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">첨가 OH⁻ →</text>

  <!-- S-Curve -->
  <path d="M 66 196 C 84 152, 118 142, 186 130 C 254 118, 286 112, 304 62" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>

  <!-- Midpoint pH = pKa -->
  <line x1="64" y1="130" x2="186" y2="130" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="186" cy="130" r="6.5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>
  <text x="58" y="134" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">pKa</text>

  <!-- Focus Callout inside Graph -->
  <rect x="86" y="54" width="194" height="44" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.5"/>
  <text x="183" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">🎯 집중: β 최대 (평탄구간)</text>
  <text x="183" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">① pH=pKa (1:1)  ② 고농도!</text>
  <line x1="186" y1="98" x2="186" y2="122" stroke="#dc2626" stroke-width="1.5"/>

  <!-- Bottom note -->
  <rect x="30" y="226" width="348" height="22" rx="6" fill="#eff6ff"/>
  <text x="204" y="241" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">희석해도 [A⁻]/[HA] 비율 불변 → pH 거의 불변!</text>

  <!-- Right Panel: Phosphoric Acid 3 Steps -->
  <rect x="406" y="16" width="338" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="575" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">인산(H₃PO₄ 1mol) + KOH 3단 치트키</text>

  <!-- Step 1 -->
  <rect x="422" y="52" width="306" height="46" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="432" y="61" width="90" height="28" rx="6" fill="#3b82f6"/>
  <text x="477" y="79" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">KOH 0.5mol</text>
  <text x="536" y="72" font-size="13" font-weight="700" fill="#1e3a8a">pH = pK₁ (≈ 2.2)</text>
  <text x="536" y="89" font-size="11.5" fill="#475569">H₃PO₄ : H₂PO₄⁻ = 1 : 1</text>

  <!-- Step 2 (Physiological pH) -->
  <rect x="422" y="106" width="306" height="46" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
  <rect x="432" y="115" width="90" height="28" rx="6" fill="#d97706"/>
  <text x="477" y="133" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">KOH 1.5mol</text>
  <text x="536" y="126" font-size="13" font-weight="700" fill="#92400e">pH = pK₂ (≈ 7.2) ★생체</text>
  <text x="536" y="143" font-size="11.5" fill="#78350f">NaH₂PO₄ : Na₂HPO₄ = 1 : 1</text>

  <!-- Step 3 -->
  <rect x="422" y="160" width="306" height="46" rx="9" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <rect x="432" y="169" width="90" height="28" rx="6" fill="#16a34a"/>
  <text x="477" y="187" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">KOH 2.5mol</text>
  <text x="536" y="180" font-size="13" font-weight="700" fill="#166534">pH = pK₃ (≈ 12.2)</text>
  <text x="536" y="197" font-size="11.5" fill="#475569">Na₂HPO₄ : Na₃PO₄ = 1 : 1</text>

  <!-- H-H Formula -->
  <rect x="422" y="216" width="306" height="28" rx="7" fill="#1e293b"/>
  <text x="575" y="234" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">pH = pKa + log([짝염기 A⁻] / [약산 HA])</text>
</svg>`
  },

  "pa-06": {
    title: "Ksp 저울(Q > Ksp) · Ag₂CrO₄ 공통이온 · 분별침전",
    focus: "🎯 여기 집중! Ag₂CrO₄는 Ag⁺가 제곱이므로 1M AgNO₃에서 용해도 최소, 강산(1M HNO₃)에서 용해도 최대!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="276" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Top Left: Ksp Scale -->
  <rect x="16" y="14" width="236" height="174" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="134" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">Ksp 침전 저울</text>

  <!-- Tilted Balance Beam -->
  <polygon points="134,94 120,118 148,118" fill="#64748b"/>
  <line x1="50" y1="104" x2="218" y2="82" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
  <!-- Left Pan (Heavier: Q) -->
  <rect x="34" y="66" width="66" height="32" rx="8" fill="#dc2626"/>
  <text x="67" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">이온곱 Q</text>
  <!-- Right Pan (Lighter: Ksp) -->
  <rect x="176" y="48" width="62" height="28" rx="8" fill="#3b82f6"/>
  <text x="207" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">Ksp</text>

  <rect x="32" y="124" width="204" height="24" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="134" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">Q &gt; Ksp ⇒ 침전 생성!</text>
  <text x="134" y="162" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">1:1=S² | 2:1=4S³ | 3:1=27S⁴</text>
  <text x="134" y="179" text-anchor="middle" font-size="11" fill="#64748b">(B₂A에서 [B⁺]=2S, [A²⁻]=S)</text>

  <!-- Top Right: Ag2CrO4 Solubility Bar Chart -->
  <rect x="266" y="14" width="478" height="174" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="280" y="23" width="76" height="22" rx="6" fill="#dc2626"/>
  <text x="318" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 집중!</text>
  <text x="540" y="39" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">Ag₂CrO₄ 용해도 비교 (Ksp = [Ag⁺]²[CrO₄²⁻])</text>

  <!-- 4 Horizontal Bars -->
  <text x="282" y="72" font-size="12" font-weight="700" fill="#b91c1c">1M AgNO₃</text>
  <rect x="378" y="57" width="38" height="20" rx="5" fill="#dc2626"/>
  <text x="424" y="72" font-size="12" font-weight="700" fill="#b91c1c">용해도 최소! (Ag⁺ 제곱 억제)</text>

  <text x="282" y="102" font-size="12" font-weight="600" fill="#c2410c">1M K₂CrO₄</text>
  <rect x="378" y="87" width="96" height="20" rx="5" fill="#f97316"/>
  <text x="482" y="102" font-size="12" fill="#9a3412">감소 (CrO₄²⁻ 1제곱 억제)</text>

  <text x="282" y="132" font-size="12" font-weight="600" fill="#475569">순수한 물</text>
  <rect x="378" y="117" width="160" height="20" rx="5" fill="#94a3b8"/>
  <text x="546" y="132" font-size="12" fill="#475569">기준 용해도</text>

  <text x="282" y="162" font-size="12" font-weight="700" fill="#1d4ed8">1M HNO₃</text>
  <rect x="378" y="147" width="236" height="20" rx="5" fill="#2563eb"/>
  <text x="622" y="162" font-size="12" font-weight="700" fill="#1d4ed8">최대! (산 용해)</text>

  <!-- Bottom 3 Compact Cards -->
  <rect x="16" y="198" width="242" height="66" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="137" y="217" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">H₂S &amp; 할로겐 분별침전</text>
  <text x="137" y="236" text-anchor="middle" font-size="11.5" fill="#334155">Ksp 최소부터 먼저 침전 (AgI→Br→Cl)</text>
  <text x="137" y="253" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">산성 H₂S: CuS·PbS↓ / ZnS·FeS X</text>

  <rect x="270" y="198" width="224" height="66" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="382" y="217" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">특이 난용성 황화물 용해</text>
  <text x="382" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">HgS → 오직 왕수(HCl+HNO₃)</text>
  <text x="382" y="253" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">SnS → Na₂S + Na₂S₂ 공존</text>

  <rect x="506" y="198" width="238" height="66" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <text x="625" y="217" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">양쪽성 수산화물 (Al·Zn·Pb·Sn)</text>
  <text x="625" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">필요 KOH = C + (10⁻¹⁴×C)/K</text>
  <text x="625" y="253" text-anchor="middle" font-size="11.5" fill="#475569">과량 강염기에 착이온으로 용해</text>
</svg>`
  },

  "pa-07": {
    title: "분산계 입자 크기 3단 체 & 전해질 세척(해교 방지)",
    focus: "🎯 여기 집중! 콜로이드(1~100nm)는 거름종이 통과 O·투석막 불통과 X! 전해질 세척 = 해교 방지!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: 3-Stage Particle Size Sieve -->
  <rect x="16" y="16" width="466" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="249" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">분산계 입자 크기 3단 체 비교</text>

  <!-- Col 1: True Solution (< 1nm) -->
  <rect x="28" y="50" width="136" height="190" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="96" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">진용액</text>
  <text x="96" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">&lt; 1 nm</text>
  <!-- Tiny dots -->
  <circle cx="74" cy="112" r="2.5" fill="#2563eb"/>
  <circle cx="96" cy="108" r="2.5" fill="#2563eb"/>
  <circle cx="116" cy="116" r="2.5" fill="#2563eb"/>
  <circle cx="84" cy="126" r="2.5" fill="#2563eb"/>
  <circle cx="106" cy="126" r="2.5" fill="#2563eb"/>
  <!-- Sieve lines -->
  <line x1="40" y1="146" x2="152" y2="146" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="96" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">거름종이 : 통과 O</text>
  <line x1="40" y1="180" x2="152" y2="180" stroke="#64748b" stroke-width="2" stroke-dasharray="2 2"/>
  <text x="96" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">투석막 : 통과 O</text>
  <text x="96" y="226" text-anchor="middle" font-size="11" fill="#475569">소금물·설탕물</text>

  <!-- Col 2: Colloid (1~100nm) FOCUS -->
  <rect x="174" y="50" width="150" height="190" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
  <rect x="209" y="56" width="80" height="20" rx="5" fill="#dc2626"/>
  <text x="249" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">🎯 집중!</text>
  <text x="249" y="90" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e">콜로이드 1~100nm</text>
  <!-- Medium particles -->
  <circle cx="216" cy="116" r="7" fill="#f59e0b" stroke="#b45309"/>
  <circle cx="249" cy="112" r="7" fill="#f59e0b" stroke="#b45309"/>
  <circle cx="282" cy="118" r="7" fill="#f59e0b" stroke="#b45309"/>
  <!-- Sieve lines -->
  <line x1="186" y1="146" x2="312" y2="146" stroke="#b45309" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="249" y="166" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">거름종이 : 통과 O</text>
  <line x1="186" y1="180" x2="312" y2="180" stroke="#dc2626" stroke-width="2.5"/>
  <text x="249" y="200" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">투석막 : 불통과 X</text>
  <text x="249" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">브라운운동 · 틴들현상</text>

  <!-- Col 3: Coarse (> 100nm) -->
  <rect x="334" y="50" width="136" height="190" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="402" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">거친 분산계</text>
  <text x="402" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">&gt; 100 nm</text>
  <!-- Large particles -->
  <circle cx="378" cy="116" r="12" fill="#94a3b8"/>
  <circle cx="424" cy="116" r="12" fill="#94a3b8"/>
  <line x1="346" y1="146" x2="458" y2="146" stroke="#dc2626" stroke-width="2.5"/>
  <text x="402" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">거름종이 : X</text>
  <line x1="346" y1="180" x2="458" y2="180" stroke="#dc2626" stroke-width="2.5"/>
  <text x="402" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">투석막 : X</text>
  <text x="402" y="226" text-anchor="middle" font-size="11" fill="#475569">현탁액·침전물</text>

  <!-- Right Panel: Peptization & Gravimetric Analysis -->
  <rect x="496" y="16" width="248" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="620" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">중량분석 &amp; 해교 방지</text>

  <!-- Peptization Box -->
  <rect x="510" y="50" width="220" height="62" rx="9" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <text x="620" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">전해질 용액 세척 이유</text>
  <text x="620" y="89" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7f1d1d">= 해교(재분산) 방지!</text>
  <text x="620" y="105" text-anchor="middle" font-size="11" fill="#991b1b">(순수한 물로 씻으면 다시 풀림)</text>

  <!-- Positive Colloids -->
  <rect x="510" y="120" width="220" height="54" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="620" y="139" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">양성(+) 콜로이드 = 수산화물 3형제</text>
  <text x="620" y="159" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">Fe(OH)₃ · Al(OH)₃ · Cr(OH)₃</text>

  <!-- Weighing Form -->
  <rect x="510" y="182" width="220" height="60" rx="9" fill="#f0fdf4" stroke="#86efac"/>
  <text x="620" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">칭량형 구비조건 &amp; 대표 예</text>
  <text x="620" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">목적성분 함량비가 작을 것!</text>
  <text x="620" y="236" text-anchor="middle" font-size="11.5" fill="#334155">PO₄³⁻(Mg-mix) → Mg₂P₂O₇</text>
</svg>`
  },

  "pa-08": {
    title: "Factor(f) 게이지 · 1차 표준물질 크로스 · 아스피린(n=2)",
    focus: "🎯 여기 집중! f = 0.970~1.030 (소수점 3자리), 산↔염기 표준물질 반대로 매칭, 아스피린 역적정은 n=2!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <defs>
    <marker id="pa08-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="pa08-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="756" height="276" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Top Left: Factor Gauge -->
  <rect x="16" y="14" width="352" height="170" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="192" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">표준액 Factor (f) 허용 게이지</text>

  <!-- Gauge Bar -->
  <rect x="34" y="66" width="316" height="22" rx="11" fill="#fee2e2" stroke="#fca5a5"/>
  <rect x="106" y="66" width="172" height="22" rx="6" fill="#22c55e"/>
  <line x1="192" y1="58" x2="192" y2="96" stroke="#1e293b" stroke-width="2.5"/>
  <text x="192" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1.000</text>
  <text x="106" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">0.970</text>
  <text x="278" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">1.030</text>
  <text x="58" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">묽음</text>
  <text x="326" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">진함</text>
  <text x="192" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">허용: 1 ± 0.03</text>

  <!-- Gauge Notes -->
  <rect x="34" y="118" width="316" height="54" rx="8" fill="#fefce8" stroke="#facc15"/>
  <text x="192" y="137" text-anchor="middle" font-size="12.5" font-weight="700" fill="#854d0e">🎯 소수점 이하 3자리! (1±0.3 아님!)</text>
  <text x="192" y="158" text-anchor="middle" font-size="12" fill="#475569">추가 물 = V(f−1) | 차광보존: AgNO₃, KMnO₄</text>

  <!-- Top Right: Cross Arrow Primary Standards -->
  <rect x="382" y="14" width="362" height="170" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="563" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">1차 표준물질 크로스 매칭 (반대짝!)</text>

  <!-- Left Column: Titrants -->
  <rect x="396" y="48" width="112" height="36" rx="8" fill="#fee2e2" stroke="#f87171" stroke-width="1.5"/>
  <text x="452" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">산 표준액</text>
  <text x="452" y="79" text-anchor="middle" font-size="11.5" fill="#991b1b">HCl, H₂SO₄</text>

  <rect x="396" y="96" width="112" height="36" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="452" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">염기 표준액</text>
  <text x="452" y="127" text-anchor="middle" font-size="11.5" fill="#1e40af">NaOH, KOH</text>

  <!-- Cross Arrows -->
  <line x1="510" y1="66" x2="554" y2="112" stroke="#dc2626" stroke-width="2.5" marker-end="url(#pa08-r)"/>
  <line x1="510" y1="114" x2="554" y2="68" stroke="#2563eb" stroke-width="2.5" marker-end="url(#pa08-b)"/>

  <!-- Right Column: Primary Standards -->
  <rect x="560" y="48" width="170" height="36" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="645" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">산성 표준물질 (염기표정)</text>
  <text x="645" y="79" text-anchor="middle" font-size="11.5" fill="#1e3a8a">KHP · 설파민산 · 옥살산</text>

  <rect x="560" y="96" width="170" height="36" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="645" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">염기성 표준물질 (산표정)</text>
  <text x="645" y="127" text-anchor="middle" font-size="11.5" fill="#991b1b">Na₂CO₃ · KHCO₃</text>

  <!-- Other 3 Standards -->
  <rect x="396" y="142" width="334" height="30" rx="7" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="563" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">AgNO₃←NaCl | EDTA←Zn | KMnO₄←Na₂C₂O₄</text>

  <!-- Bottom Banner: Aspirin Back Titration -->
  <rect x="16" y="194" width="728" height="70" rx="12" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <rect x="30" y="206" width="84" height="24" rx="6" fill="#dc2626"/>
  <text x="72" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 집중!</text>
  <text x="128" y="223" font-size="14" font-weight="700" fill="#991b1b">아스피린(MW=180) 역적정 = NaOH 2분자 반응 (n = 2 ⇒ 180 ÷ 2 = 90!)</text>
  <text x="380" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7f1d1d">1M 1mL = 90mg  |  0.5M 1mL = 45mg  |  0.1M 1mL = 9mg  |  함량(%) = [(b−a)·f₂·역가 / 검체] × 100</text>
</svg>`
  },

  "pa-09": {
    title: "Warder법(연속) vs Winkler법(개별+BaCl₂) 막대 비교도",
    focus: "🎯 여기 집중! Warder(연속)는 NaOH=t₁−t₂, Na₂CO₃=2t₂ / Winkler(BaCl₂)는 NaOH=P, Na₂CO₃=M−P!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="276" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: Warder Method -->
  <rect x="16" y="14" width="356" height="202" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="30" y="24" width="328" height="28" rx="7" fill="#2563eb"/>
  <text x="194" y="43" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">Warder법 (연속적정: P.P. → M.O.)</text>

  <!-- Stacked Bar -->
  <rect x="34" y="72" width="132" height="36" rx="6" fill="#3b82f6"/>
  <text x="100" y="95" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">NaOH 전량</text>

  <rect x="168" y="72" width="90" height="36" rx="4" fill="#f59e0b"/>
  <text x="213" y="95" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">½ Na₂CO₃</text>

  <rect x="260" y="72" width="90" height="36" rx="6" fill="#fbbf24"/>
  <text x="305" y="95" text-anchor="middle" font-size="12.5" font-weight="700" fill="#78350f">½ Na₂CO₃</text>

  <!-- Brackets for t1 and t2 -->
  <path d="M 34 114 L 34 124 L 258 124 L 258 114" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="146" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">① P.P. (t₁) = NaOH + ½Na₂CO₃</text>

  <path d="M 260 114 L 260 124 L 350 124 L 350 114" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="305" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">② M.O. (t₂)</text>

  <!-- Warder Result Box -->
  <rect x="30" y="156" width="328" height="48" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
  <text x="194" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">🎯 NaOH = t₁ − t₂   (P.P. − M.O.)</text>
  <text x="194" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">🎯 Na₂CO₃ 전량 = 2 × t₂   (2 × M.O.)</text>

  <!-- Right Panel: Winkler Method -->
  <rect x="388" y="14" width="356" height="202" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="402" y="24" width="328" height="28" rx="7" fill="#0f766e"/>
  <text x="566" y="43" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">Winkler법 (개별적정: M.O. vs BaCl₂+P.P.)</text>

  <!-- Bar 1: M.O. Total -->
  <text x="404" y="72" font-size="12" font-weight="700" fill="#0f766e">① M.O. (M):</text>
  <rect x="480" y="57" width="110" height="26" rx="5" fill="#3b82f6"/>
  <text x="535" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NaOH</text>
  <rect x="592" y="57" width="136" height="26" rx="5" fill="#f59e0b"/>
  <text x="660" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Na₂CO₃ 전량</text>

  <!-- Bar 2: BaCl2 + P.P. -->
  <text x="404" y="112" font-size="12" font-weight="700" fill="#dc2626">② P.P. (P):</text>
  <rect x="480" y="97" width="110" height="26" rx="5" fill="#3b82f6"/>
  <text x="535" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NaOH만!</text>
  <rect x="592" y="97" width="136" height="26" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="660" y="115" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748b">BaCO₃↓ 침전제거</text>

  <text x="566" y="143" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">1M HCl 1mL = NaOH 40mg / Na₂CO₃ 53mg(n=2!)</text>

  <!-- Winkler Result Box -->
  <rect x="402" y="156" width="328" height="48" rx="9" fill="#f0fdfa" stroke="#14b8a6" stroke-width="2"/>
  <text x="566" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#115e59">🎯 NaOH = P   (P.P. 소비량 그대로)</text>
  <text x="566" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">🎯 Na₂CO₃ 전량 = M − P   (M.O. − P.P.)</text>

  <!-- Bottom Strip: H3PO4 & Boric Acid -->
  <rect x="16" y="226" width="728" height="38" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="380" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">인산(H₃PO₄): M.O.=제1당량(98mg, NaH₂PO₄) / P.P.=제2당량(49mg, Na₂HPO₄)  |  붕산+다가알코올: 1가산(n=1, P.P.)</text>
</svg>`
  },

  "pa-10": {
    title: "EDTA 6발 집게(1:1 몰비) & 조건생성상수(K'f ≥ 10⁸)",
    focus: "🎯 여기 집중! EDTA는 전하 무관 1:1 몰비(당량비 X)! 조건생성상수 K'f ≥ 10⁸은 pH·보조리간드 O, 지시약 X!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: EDTA 6-Claw Chelate -->
  <rect x="16" y="16" width="340" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="186" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">EDTA 6좌배위 집게 (6발 킬레이트)</text>

  <!-- 6 Claws pointing to Central Metal M -->
  <g transform="translate(186, 128)">
    <!-- Outer Ring -->
    <circle cx="0" cy="0" r="68" fill="#eff6ff" stroke="#93c5fd" stroke-width="2" stroke-dasharray="6 4"/>
    <!-- 6 Arms -->
    <line x1="-58" y1="-34" x2="-24" y2="-14" stroke="#2563eb" stroke-width="3"/>
    <line x1="58" y1="-34" x2="24" y2="-14" stroke="#2563eb" stroke-width="3"/>
    <line x1="-66" y1="0" x2="-28" y2="0" stroke="#0f766e" stroke-width="3"/>
    <line x1="66" y1="0" x2="28" y2="0" stroke="#0f766e" stroke-width="3"/>
    <line x1="-58" y1="34" x2="-24" y2="14" stroke="#2563eb" stroke-width="3"/>
    <line x1="58" y1="34" x2="24" y2="14" stroke="#2563eb" stroke-width="3"/>

    <!-- 4 Oxygen Nodes -->
    <circle cx="-58" cy="-34" r="14" fill="#3b82f6"/>
    <text x="-58" y="-30" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O⁻</text>
    <circle cx="58" cy="-34" r="14" fill="#3b82f6"/>
    <text x="58" y="-30" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O⁻</text>
    <circle cx="-58" cy="34" r="14" fill="#3b82f6"/>
    <text x="-58" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O⁻</text>
    <circle cx="58" cy="34" r="14" fill="#3b82f6"/>
    <text x="58" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O⁻</text>

    <!-- 2 Nitrogen Nodes -->
    <circle cx="-66" cy="0" r="14" fill="#0d9488"/>
    <text x="-66" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">N:</text>
    <circle cx="66" cy="0" r="14" fill="#0d9488"/>
    <text x="66" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">N:</text>

    <!-- Central Metal Ion -->
    <circle cx="0" cy="0" r="28" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
    <text x="0" y="-2" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">Mⁿ⁺</text>
    <text x="0" y="13" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fef3c7">루이스산</text>
  </g>

  <!-- 1:1 Molar Ratio Badge -->
  <rect x="34" y="204" width="304" height="40" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.5"/>
  <text x="186" y="221" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">전하 무관 무조건 1:1 몰비! (당량비 X)</text>
  <text x="186" y="237" text-anchor="middle" font-size="11.5" fill="#7f1d1d">유리산 H₄Y(불용) → Na₂H₂Y·2H₂O 사용</text>

  <!-- Right Panel: K'f & Hardness -->
  <rect x="370" y="16" width="374" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="386" y="24" width="76" height="22" rx="6" fill="#dc2626"/>
  <text x="424" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 집중!</text>
  <text x="588" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">조건생성상수 (K'f) 영향인자</text>

  <!-- K'f Threshold Box -->
  <rect x="386" y="56" width="342" height="70" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
  <text x="557" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="#854d0e">정량분석 최소조건 : K'f ≥ 10⁸</text>
  <!-- 3 Factor Pills -->
  <rect x="398" y="88" width="96" height="28" rx="14" fill="#16a34a"/>
  <text x="446" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">pH 영향 O</text>

  <rect x="502" y="88" width="112" height="28" rx="14" fill="#16a34a"/>
  <text x="558" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">보조리간드 O</text>

  <rect x="622" y="88" width="96" height="28" rx="14" fill="#dc2626"/>
  <text x="670" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">지시약 X!</text>

  <!-- Metal Indicator Box -->
  <rect x="386" y="136" width="342" height="54" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="557" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">금속지시약 (EBT=Mg·총경도 / NN=Ca)</text>
  <text x="557" y="176" text-anchor="middle" font-size="11.5" fill="#334155">자체가 킬레이트(금속 X) | 종말점: 적색 → 청색(유리 EBT)</text>

  <!-- Water Hardness Formula -->
  <rect x="386" y="198" width="342" height="44" rx="9" fill="#1e293b"/>
  <text x="557" y="217" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fef08a">물의 경도 (CaCO₃ ppm = mg/L)</text>
  <text x="557" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">0.01M EDTA 1mL = CaCO₃ 1mg (시료 100mL면 ×10)</text>
</svg>`
  },

  "pa-11": {
    title: "은적정 5대법 색깔 비커 비교 (Mohr · Volhard · Liebig · Dénigès · Fajans)",
    focus: "🎯 여기 집중! Volhard법만 유일하게 NH₄SCN 표준액(HNO₃ 산성, 적색)! Liebig·Dénigès는 KCN 1:2 몰비!",
    svg: `<svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="276" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
  <text x="380" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="#1e293b">침전적정(은적정) 5대 분석법 색깔 비커 한눈에 비교</text>

  <!-- 1. Mohr -->
  <rect x="14" y="44" width="138" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="83" y="64" text-anchor="middle" font-size="13.5" font-weight="700" fill="#9a3412">1. Mohr법</text>
  <!-- Beaker -->
  <path d="M 55 76 L 55 128 Q 55 136 63 136 L 103 136 Q 111 136 111 128 L 111 76" fill="#fef3c7" stroke="#64748b" stroke-width="2"/>
  <rect x="57" y="114" width="52" height="20" rx="4" fill="#b45309"/>
  <text x="83" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">적갈색↓</text>
  <text x="83" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">Ag₂CrO₄</text>
  <text x="83" y="173" text-anchor="middle" font-size="11.5" fill="#334155">AgNO₃ / K₂CrO₄</text>
  <text x="83" y="191" text-anchor="middle" font-size="11.5" fill="#475569">중성~약염기</text>
  <text x="83" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">Cl⁻·Br⁻ (I⁻ 불가)</text>

  <!-- 2. Volhard (FOCUS) -->
  <rect x="162" y="44" width="142" height="182" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>
  <text x="233" y="64" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b91c1c">2. Volhard 🎯</text>
  <!-- Beaker -->
  <path d="M 205 76 L 205 128 Q 205 136 213 136 L 253 136 Q 261 136 261 128 L 261 76" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
  <rect x="207" y="96" width="52" height="38" rx="4" fill="#ef4444"/>
  <text x="233" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">적색 용액</text>
  <text x="233" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">Fe(SCN)₆³⁻</text>
  <text x="233" y="173" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">NH₄SCN (유일!)</text>
  <text x="233" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">HNO₃ 강산성</text>
  <text x="233" y="211" text-anchor="middle" font-size="11.5" fill="#475569">지시약: Fe³⁺</text>

  <!-- 3. Liebig -->
  <rect x="314" y="44" width="136" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="382" y="64" text-anchor="middle" font-size="13.5" font-weight="700" fill="#334155">3. Liebig법</text>
  <!-- Beaker -->
  <path d="M 354 76 L 354 128 Q 354 136 362 136 L 402 136 Q 410 136 410 128 L 410 76" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
  <rect x="356" y="114" width="52" height="20" rx="4" fill="#ffffff" stroke="#94a3b8"/>
  <text x="382" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">백색↓</text>
  <text x="382" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Ag[Ag(CN)₂]</text>
  <text x="382" y="173" text-anchor="middle" font-size="11.5" fill="#334155">AgNO₃</text>
  <text x="382" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">지시약 없음</text>
  <text x="382" y="211" text-anchor="middle" font-size="11.5" fill="#475569">CN⁻ (1:2 몰비)</text>

  <!-- 4. Deniges -->
  <rect x="460" y="44" width="138" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="529" y="64" text-anchor="middle" font-size="13.5" font-weight="700" fill="#a16207">4. Dénigès법</text>
  <!-- Beaker -->
  <path d="M 501 76 L 501 128 Q 501 136 509 136 L 549 136 Q 557 136 557 128 L 557 76" fill="#fefce8" stroke="#64748b" stroke-width="2"/>
  <rect x="503" y="114" width="52" height="20" rx="4" fill="#facc15"/>
  <text x="529" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">황색↓</text>
  <text x="529" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">AgI 침전</text>
  <text x="529" y="173" text-anchor="middle" font-size="11.5" fill="#334155">AgNO₃ / KI</text>
  <text x="529" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">NH₃ 알칼리성</text>
  <text x="529" y="211" text-anchor="middle" font-size="11.5" fill="#475569">CN⁻ (1:2 몰비)</text>

  <!-- 5. Fajans -->
  <rect x="608" y="44" width="138" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="677" y="64" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f766e">5. Fajans법</text>
  <!-- Beaker -->
  <path d="M 649 76 L 649 128 Q 649 136 657 136 L 697 136 Q 705 136 705 128 L 705 76" fill="#ecfdf5" stroke="#64748b" stroke-width="2"/>
  <circle cx="668" cy="118" r="7" fill="#f472b6" stroke="#10b981" stroke-width="2"/>
  <circle cx="686" cy="122" r="7" fill="#f472b6" stroke="#10b981" stroke-width="2"/>
  <text x="677" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">표면 흡착 변색</text>
  <text x="677" y="173" text-anchor="middle" font-size="11.5" fill="#334155">AgNO₃ / 흡착</text>
  <text x="677" y="191" text-anchor="middle" font-size="11.5" fill="#475569">Cl⁻: Fluorescein</text>
  <text x="677" y="211" text-anchor="middle" font-size="11.5" fill="#475569">Br⁻·I⁻: Eosin</text>

  <!-- Bottom Banner -->
  <rect x="14" y="234" width="732" height="32" rx="8" fill="#1e293b"/>
  <text x="380" y="255" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fef08a">KCN 1:2 몰비 치트키: Ag⁺ 1mol = CN⁻ 2mol → 0.1M AgNO₃ 1mL = KCN 13.02 mg (1L = 13.02g)!</text>
</svg>`
  },

  "pa-12": {
    title: "KMnO₄ 5e⁻ 반응비 · 온도계(55~60℃ vs 80℃↑) · I₂-전분",
    focus: "🎯 여기 집중! KMnO₄는 55~60℃ 적정, 80℃ 이상에서 분해(60℃ 아님)! I₂-전분 청남색 = I₂ + I⁻ + amylose!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: KMnO4 5e- -->
  <rect x="16" y="16" width="256" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="30" y="26" width="228" height="30" rx="8" fill="#7e22ce"/>
  <text x="144" y="46" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">KMnO₄ (5e⁻, 보라→담홍색)</text>

  <rect x="30" y="66" width="228" height="44" rx="8" fill="#faf5ff" stroke="#d8b4fe"/>
  <text x="144" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#6b21a8">FeSO₄ (1e⁻) ⇒ × 5배!</text>
  <text x="144" y="102" text-anchor="middle" font-size="11.5" fill="#581c87">KMnO₄ : FeSO₄ = 1 : 5</text>

  <rect x="30" y="118" width="228" height="44" rx="8" fill="#faf5ff" stroke="#d8b4fe"/>
  <text x="144" y="136" text-anchor="middle" font-size="13" font-weight="700" fill="#6b21a8">Na₂C₂O₄ (2e⁻) ⇒ × 2.5배!</text>
  <text x="144" y="154" text-anchor="middle" font-size="11.5" fill="#581c87">0.1M KMnO₄ 1mL = 33.5 mg</text>

  <rect x="30" y="172" width="228" height="70" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="144" y="191" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">산성화: 반드시 H₂SO₄!</text>
  <text x="144" y="210" text-anchor="middle" font-size="11.5" fill="#475569">HCl 불가 (Cl⁻ 방해 → R-Z시약)</text>
  <text x="144" y="229" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7e22ce">자체지시약 · 갈색병 암소 보관</text>

  <!-- Middle Panel: Thermometer (FOCUS) -->
  <rect x="286" y="16" width="206" height="238" rx="12" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <text x="389" y="38" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b91c1c">🎯 집중: KMnO₄ 온도계</text>

  <!-- Thermometer Stem -->
  <rect x="314" y="54" width="22" height="148" rx="11" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
  <circle cx="325" cy="212" r="18" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
  <!-- Red danger zone (top) -->
  <rect x="318" y="64" width="14" height="44" rx="4" fill="#ef4444"/>
  <!-- Green optimal zone (mid) -->
  <rect x="318" y="114" width="14" height="40" rx="4" fill="#22c55e"/>
  <!-- Lower stem -->
  <rect x="318" y="156" width="14" height="48" fill="#dc2626"/>

  <!-- 80C Callout -->
  <line x1="338" y1="84" x2="356" y2="84" stroke="#dc2626" stroke-width="2"/>
  <rect x="356" y="60" width="124" height="48" rx="8" fill="#dc2626"/>
  <text x="418" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">80℃ 이상 ↑</text>
  <text x="418" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fee2e2">MnO₄⁻ 분해!</text>

  <!-- 55-60C Callout -->
  <line x1="338" y1="134" x2="356" y2="134" stroke="#16a34a" stroke-width="2"/>
  <rect x="356" y="114" width="124" height="48" rx="8" fill="#16a34a"/>
  <text x="418" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">55 ~ 60℃</text>
  <text x="418" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dcfce7">표정 적정온도</text>

  <text x="418" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">"60℃↑ 분해"</text>
  <text x="418" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">= 기출 함정 X!</text>

  <!-- Right Panel: Iodine Titration -->
  <rect x="506" y="16" width="238" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="520" y="26" width="210" height="30" rx="8" fill="#1e3a8a"/>
  <text x="625" y="46" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">요오드적정 (I₂ / Na₂S₂O₃)</text>

  <!-- Blue-Black Starch Box -->
  <rect x="520" y="66" width="210" height="58" rx="9" fill="#1e40af"/>
  <text x="625" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#fef08a">청남색 발색 3대 조건</text>
  <text x="625" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">I₂ + I⁻ + amylose</text>

  <!-- Calculations -->
  <rect x="520" y="132" width="210" height="58" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="625" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">아스코르빈산 (1:1 몰비)</text>
  <text x="625" y="169" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">0.05M I₂ 1mL = 8.8 mg</text>
  <text x="625" y="185" text-anchor="middle" font-size="11.5" fill="#475569">유효염소: 0.1M 1mL = 3.5mg</text>

  <!-- Reducing power note -->
  <rect x="520" y="198" width="210" height="44" rx="9" fill="#fefce8" stroke="#facc15"/>
  <text x="625" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">E⁰ 작을수록(음수) 환원력↑</text>
  <text x="625" y="233" text-anchor="middle" font-size="11.5" fill="#713f12">환원제: Na₂C₂O₄·As₂O₃·Na₂S₂O₃</text>
</svg>`
  },

  "pa-13": {
    title: "전자기파 스펙트럼 띠 & Beer-Lambert 법칙 투과 도식",
    focus: "🎯 여기 집중! 흡광도(A)는 입사광(광원) 세기와 무관! IR(적외선) = 진동전이 · 관능기(작용기) 확인!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <defs>
    <marker id="pa13-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Top Panel: EM Spectrum Band -->
  <rect x="16" y="14" width="728" height="114" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="380" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">전자기파 스펙트럼 영역별 전이 (에너지 고 → 저 / 파장 단 → 장)</text>

  <!-- 5 Connected Spectrum Blocks -->
  <rect x="28" y="46" width="128" height="68" rx="8" fill="#6366f1"/>
  <text x="92" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">X-선</text>
  <text x="92" y="88" text-anchor="middle" font-size="11.5" fill="#e0e7ff">원자 내각전자</text>
  <text x="92" y="104" text-anchor="middle" font-size="11.5" fill="#e0e7ff">(내부전자) 전이</text>

  <rect x="164" y="46" width="144" height="68" rx="8" fill="#3b82f6"/>
  <text x="236" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">UV-Vis · 형광</text>
  <text x="236" y="88" text-anchor="middle" font-size="11.5" fill="#dbeafe">최외각(가전자) 전이</text>
  <text x="236" y="104" text-anchor="middle" font-size="11.5" fill="#dbeafe">발색단 정량 (λmax)</text>

  <rect x="316" y="46" width="152" height="68" rx="8" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
  <text x="392" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">IR (적외선) 🎯</text>
  <text x="392" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fef08a">분자 진동운동 전이</text>
  <text x="392" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">관능기(작용기) 확인</text>

  <rect x="476" y="46" width="124" height="68" rx="8" fill="#f97316"/>
  <text x="538" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">마이크로파</text>
  <text x="538" y="88" text-anchor="middle" font-size="11.5" fill="#ffedd5">분자 회전 전이</text>
  <text x="538" y="104" text-anchor="middle" font-size="11" fill="#ffedd5">(선광도=편광회전)</text>

  <rect x="608" y="46" width="124" height="68" rx="8" fill="#0d9488"/>
  <text x="670" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">NMR (라디오파)</text>
  <text x="670" y="88" text-anchor="middle" font-size="11.5" fill="#ccfbf1">자기장 내</text>
  <text x="670" y="104" text-anchor="middle" font-size="11.5" fill="#ccfbf1">핵스핀 전이</text>

  <!-- Bottom Panel: Beer-Lambert Law -->
  <rect x="16" y="138" width="728" height="118" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="206" y="160" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">Beer-Lambert 법칙 투과 도식</text>

  <!-- Light Source -->
  <circle cx="58" cy="204" r="22" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
  <text x="58" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">광원</text>
  <text x="58" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">I₀</text>

  <!-- Incident Beam -->
  <line x1="82" y1="204" x2="148" y2="204" stroke="#f59e0b" stroke-width="5" marker-end="url(#pa13-arr)"/>

  <!-- Cuvette -->
  <rect x="156" y="172" width="96" height="64" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
  <text x="204" y="196" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">시료 셀</text>
  <text x="204" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">농도 c · ε</text>
  <text x="204" y="230" text-anchor="middle" font-size="11" fill="#3b82f6">← 진로길이 b →</text>

  <!-- Transmitted Beam (thinner) -->
  <line x1="254" y1="204" x2="314" y2="204" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#pa13-arr)"/>
  <text x="284" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">I</text>

  <!-- Detector -->
  <rect x="322" y="182" width="58" height="44" rx="8" fill="#1e293b"/>
  <text x="351" y="209" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">검출기</text>

  <!-- Right Side: Formula & Focus Trap -->
  <rect x="398" y="150" width="332" height="94" rx="10" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <text x="564" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">A = log(I₀/I) = −log T = ε · b · c</text>
  <rect x="412" y="182" width="304" height="26" rx="6" fill="#dc2626"/>
  <text x="564" y="199" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">🎯 집중! 흡광도(A)는 광원(입사광) 세기와 무관!</text>
  <text x="564" y="230" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">A=1 → T=10% | A=2 → T=1% | 고농도: 직선성 이탈</text>
</svg>`
  },

  "pa-14": {
    title: "순상(극고비이) vs 역상(C18) & 크로마토그램 피크 해석",
    focus: "🎯 여기 집중! 순상 = 극성 고정상(Silica) + 비극성 이동상(물·에탄올 불가)! 성분 개수는 피크 수(대칭성 X)!",
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system, BlinkMacSystemFont, sans-serif">
  <rect x="2" y="2" width="756" height="266" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>

  <!-- Left Panel: Normal vs Reversed Phase -->
  <rect x="16" y="16" width="360" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="196" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">순상(NP) vs 역상(RP) HPLC 비교</text>

  <!-- Normal Phase (FOCUS) -->
  <rect x="30" y="50" width="332" height="90" rx="10" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
  <rect x="40" y="58" width="150" height="22" rx="6" fill="#dc2626"/>
  <text x="115" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">🎯 순상 = 극고·비이</text>
  <text x="200" y="74" font-size="12" font-weight="700" fill="#991b1b">(극성 시료 분리)</text>
  <text x="42" y="100" font-size="12.5" font-weight="700" fill="#1e293b">고정상: 극성 (Silica gel)  |  이동상: 비극성</text>
  <rect x="40" y="110" width="312" height="22" rx="6" fill="#fee2e2"/>
  <text x="196" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">물·에탄올(극성) 이동상 사용 불가! (단골 함정)</text>

  <!-- Reversed Phase -->
  <rect x="30" y="150" width="332" height="92" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>
  <rect x="40" y="158" width="144" height="22" rx="6" fill="#2563eb"/>
  <text x="112" y="173" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">역상 = 비고·극이</text>
  <text x="194" y="174" font-size="12" font-weight="700" fill="#1e40af">(가장 널리 사용)</text>
  <text x="42" y="200" font-size="12.5" font-weight="700" fill="#1e293b">고정상: 비극성 (C18)  |  이동상: 극성(물·MeOH)</text>
  <text x="42" y="224" font-size="11.5" font-weight="600" fill="#334155">tR 영향: 칼럼온도·조성·유속 (광원·파장·내표 X)</text>

  <!-- Right Panel: Chromatogram Peak Analysis -->
  <rect x="390" y="16" width="354" height="238" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <text x="567" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">크로마토그램 피크 해석 &amp; 응용</text>

  <!-- Baseline & Axes -->
  <line x1="414" y1="166" x2="726" y2="166" stroke="#64748b" stroke-width="2"/>
  <line x1="414" y1="54" x2="414" y2="166" stroke="#64748b" stroke-width="2"/>

  <!-- Peak 1 (Small) -->
  <path d="M 454 166 Q 478 166 490 118 Q 502 166 526 166" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Peak 2 (Large) -->
  <path d="M 556 166 Q 590 166 610 74 Q 630 166 664 166" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>

  <!-- Annotations on Peaks -->
  <!-- tR arrow -->
  <line x1="416" y1="68" x2="610" y2="68" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="513" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">위치 (tR) = 정성(성분 확인)</text>
  <line x1="610" y1="68" x2="610" y2="166" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 3"/>

  <!-- Area label -->
  <text x="610" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">면적·높이</text>
  <text x="610" y="151" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">= 정량</text>

  <!-- Width label -->
  <line x1="564" y1="176" x2="656" y2="176" stroke="#0f766e" stroke-width="2"/>
  <text x="610" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">폭 = 칼럼성능(이론단수)</text>

  <!-- Peak count label -->
  <text x="488" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">피크 수</text>
  <text x="488" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">= 성분 개수</text>

  <!-- Bottom Application Pills -->
  <rect x="404" y="204" width="326" height="40" rx="8" fill="#1e293b"/>
  <text x="567" y="221" text-anchor="middle" font-size="12" font-weight="700" fill="#fef08a">정유(휘발) = GC  |  바이칼린(한약) = HPLC</text>
  <text x="567" y="237" text-anchor="middle" font-size="11.5" fill="#e2e8f0">크기배제=분자크기 | 기울기용리=극성범위 넓음 | ECD=산화환원</text>
</svg>`
  }
};
