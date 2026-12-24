window.DIAGRAMS_BC = {
  "bc-01": {
    title: "해당과정 ATP 4형제(Kinase) & 혐기적 갈림길",
    focus: "🎯 여기 집중! 앞 2명(HK·PFK-1) ATP -2 소비 → Enolase 탈수(PEP) → 뒤 2명(PGK·PK) ATP +4 생성 = 알짜 +2 ATP! (가인산분해 X)",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc01-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="arr-bc01-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc01-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header -->
  <rect x="16" y="12" width="338" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="185" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">세포질 · 알짜 +2 ATP (소비 2 / 생성 4) · 2 NADH</text>

  <rect x="366" y="12" width="378" height="26" rx="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="555" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">🎯 집중: 가인산분해(phosphorolysis) X (글리코겐 분해!)</text>

  <!-- Row 1: Investment Phase (ATP -2) -->
  <rect x="16" y="48" width="728" height="84" rx="10" fill="#fff5f5" stroke="#fecaca" stroke-width="1.2"/>
  <rect x="26" y="55" width="176" height="20" rx="6" fill="#dc2626"/>
  <text x="114" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">투자 단계: 앞 2명 Kinase (-2 ATP)</text>

  <rect x="26" y="83" width="84" height="38" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="68" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Glucose</text>
  <text x="68" y="114" text-anchor="middle" font-size="10.5" fill="#64748b">6탄당</text>

  <line x1="110" y1="102" x2="136" y2="102" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-bc01-r)"/>

  <rect x="140" y="79" width="128" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="204" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">① HK / Glucokinase</text>
  <text x="204" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ATP -1 (비가역)</text>
  <text x="204" y="122" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Glucose → G6P</text>

  <line x1="268" y1="102" x2="294" y2="102" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc01-s)"/>

  <rect x="298" y="85" width="62" height="34" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="329" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">F6P</text>

  <line x1="360" y1="102" x2="386" y2="102" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-bc01-r)"/>

  <rect x="390" y="72" width="212" height="54" rx="9" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <text x="496" y="89" text-anchor="middle" font-size="12.5" font-weight="800" fill="#991b1b">② PFK-1 ★속도결정단계</text>
  <text x="496" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ATP -1 (비가역 · 사량체)</text>
  <text x="496" y="119" text-anchor="middle" font-size="10.5" fill="#1e293b">활성: F2,6BP·AMP / 억제: ATP·Citrate</text>

  <line x1="602" y1="102" x2="628" y2="102" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc01-s)"/>

  <rect x="632" y="82" width="100" height="40" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="682" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">F1,6BP</text>
  <text x="682" y="114" text-anchor="middle" font-size="10.5" fill="#2563eb" font-weight="700">→ 2×3탄당 분열</text>

  <!-- Connector down -->
  <path d="M 682 122 L 682 138 L 70 138 L 70 148" fill="none" stroke="#475569" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-bc01-s)"/>

  <!-- Row 2 Left: Payoff Phase (ATP +4) -->
  <rect x="16" y="150" width="514" height="122" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.2"/>
  <rect x="26" y="158" width="218" height="20" rx="6" fill="#16a34a"/>
  <text x="135" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">회수 단계: 뒤 2명 Kinase (+4 ATP)</text>

  <rect x="26" y="188" width="114" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="83" y="205" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">③ PGK</text>
  <text x="83" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">ATP +2 (×2)</text>
  <text x="83" y="234" text-anchor="middle" font-size="10" fill="#334155">기질수준 인산화</text>

  <line x1="140" y1="215" x2="162" y2="215" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc01-g)"/>

  <rect x="166" y="188" width="118" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="225" y="205" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Enolase</text>
  <text x="225" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">2-PG 탈수(-H₂O)</text>
  <text x="225" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">→ 고에너지 PEP</text>

  <line x1="284" y1="215" x2="306" y2="215" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc01-g)"/>

  <rect x="310" y="184" width="122" height="62" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
  <text x="371" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">④ PK (비가역)</text>
  <text x="371" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">ATP +2 (F1,6BP↑)</text>
  <text x="371" y="228" text-anchor="middle" font-size="9.5" fill="#dc2626" font-weight="700">결핍→적혈구 용혈!</text>
  <text x="371" y="240" text-anchor="middle" font-size="9.5" fill="#475569">억제: Acetyl-CoA·ATP</text>

  <line x1="432" y1="215" x2="452" y2="215" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc01-s)"/>

  <rect x="456" y="194" width="66" height="42" rx="8" fill="#1e293b"/>
  <text x="489" y="213" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">2 Pyr</text>
  <text x="489" y="227" text-anchor="middle" font-size="9.5" fill="#cbd5e1">피루브산</text>

  <text x="26" y="262" font-size="10.5" font-weight="600" fill="#475569">※ Maltose(α-1,4 소화O) · Cellobiose(β-1,4 X) · 적혈구 GLUT = 촉진확산</text>

  <!-- Row 2 Right: Anaerobic Fork -->
  <rect x="542" y="150" width="202" height="122" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.4"/>
  <rect x="552" y="158" width="128" height="20" rx="6" fill="#7c3aed"/>
  <text x="616" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">혐기적 갈림길 &amp; 암</text>

  <rect x="552" y="185" width="182" height="24" rx="6" fill="#ffffff" stroke="#a78bfa" stroke-width="1"/>
  <text x="643" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">근육: LDH → <tspan fill="#dc2626">젖산(Lactate)</tspan></text>

  <rect x="552" y="214" width="182" height="24" rx="6" fill="#ffffff" stroke="#a78bfa" stroke-width="1"/>
  <text x="643" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">효모: PDC(TPP) → <tspan fill="#2563eb">에탄올</tspan></text>

  <rect x="552" y="243" width="182" height="22" rx="6" fill="#ede9fe"/>
  <text x="643" y="258" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Warburg: 암세포 호기성 해당↑</text>
</svg>`
  },

  "bc-02": {
    title: "PDH(TPP) → 원형 TCA 8단계 시계 & 액셀 vs 브레이크",
    focus: "🎯 여기 집중! 시-아-이-알-석-석-푸-말-옥! 액셀(ADP·NAD⁺·Ca²⁺) vs 브레이크(ATP·NADH·Citrate·Malonate)",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc02-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc02-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left: PDH Complex -->
  <rect x="16" y="16" width="188" height="148" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
  <rect x="26" y="24" width="114" height="20" rx="6" fill="#d97706"/>
  <text x="83" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">피루브산 산화(PDH)</text>

  <rect x="52" y="51" width="116" height="24" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="110" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Pyruvate (3C)</text>

  <line x1="110" y1="75" x2="110" y2="118" stroke="#d97706" stroke-width="2.2" marker-end="url(#arr-bc02-o)"/>
  <text x="118" y="92" font-size="10.5" font-weight="700" fill="#b45309">TPP(B₁)·B₂·B₃</text>
  <text x="118" y="106" font-size="10.5" font-weight="700" fill="#b45309">B₅·Lipoate</text>
  <text x="26" y="96" font-size="10.5" font-weight="700" fill="#dc2626">CO₂↑</text>
  <text x="26" y="110" font-size="10.5" font-weight="700" fill="#16a34a">NADH↑</text>

  <rect x="44" y="124" width="132" height="28" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="110" y="142" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">Acetyl-CoA (2C)</text>

  <!-- Arrow from Acetyl-CoA to Citrate -->
  <path d="M 176 138 Q 230 138 250 56 L 312 56" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arr-bc02-o)"/>

  <!-- Bottom Left: Amino Acid Entry -->
  <rect x="16" y="176" width="188" height="94" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
  <text x="110" y="196" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">🎯 아미노산 TCA 진입 4종</text>
  <text x="28" y="216" font-size="11" font-weight="700" fill="#1e293b">• α-KG <tspan font-weight="400" fill="#475569">(Glu·Gln·Pro·Arg·His)</tspan></text>
  <text x="28" y="232" font-size="11" font-weight="700" fill="#1e293b">• Succinyl-CoA <tspan font-weight="400" fill="#475569">(Ile·Val·Met·Thr)</tspan></text>
  <text x="28" y="248" font-size="11" font-weight="700" fill="#dc2626">• Fumarate <tspan font-weight="400" fill="#475569">(Phe·Tyr·요소연결)</tspan></text>
  <text x="28" y="264" font-size="11" font-weight="700" fill="#1e293b">• OAA <tspan font-weight="400" fill="#475569">(Asp·Asn)</tspan></text>

  <!-- Center: TCA Clock -->
  <circle cx="386" cy="146" r="90" fill="none" stroke="#bfdbfe" stroke-width="10"/>
  <circle cx="386" cy="146" r="90" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>

  <!-- Clock Center Label -->
  <text x="386" y="132" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">TCA 회로</text>
  <text x="386" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">미토콘드리아 기질</text>
  <rect x="316" y="157" width="140" height="22" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="386" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">시-아-이-알-석-석-푸-말-옥</text>

  <!-- 8 Clock Nodes -->
  <!-- 12 o'clock: Citrate -->
  <rect x="336" y="34" width="100" height="28" rx="8" fill="#1e3a8a"/>
  <text x="386" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Citrate (시)</text>

  <!-- 2 o'clock: Isocitrate -->
  <rect x="438" y="68" width="96" height="32" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="486" y="83" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Isocitrate (이)</text>
  <text x="486" y="95" text-anchor="middle" font-size="9.5" fill="#2563eb">Aconitase(탈수·수화)</text>

  <!-- 3:30: α-KG -->
  <rect x="454" y="134" width="84" height="30" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="496" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">α-KG (알)</text>
  <text x="496" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#16a34a">CO₂ · NADH</text>

  <!-- 5 o'clock: Succinyl-CoA -->
  <rect x="424" y="196" width="106" height="30" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="477" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Succinyl-CoA</text>
  <text x="477" y="222" text-anchor="middle" font-size="9.5" font-weight="700" fill="#16a34a">CO₂·NADH (TPP)</text>

  <!-- 6:30: Succinate -->
  <rect x="330" y="232" width="102" height="30" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="381" y="247" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Succinate (석)</text>
  <text x="381" y="258" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">GTP 생성</text>

  <!-- 8 o'clock: Fumarate -->
  <rect x="234" y="196" width="106" height="34" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="287" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Fumarate (푸)</text>
  <text x="287" y="223" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">SDH(내막·FADH₂)</text>

  <!-- 9:30: Malate -->
  <rect x="228" y="134" width="84" height="28" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="270" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Malate (말)</text>

  <!-- 10:30: OAA -->
  <rect x="244" y="70" width="86" height="30" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="287" y="85" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">OAA (옥)</text>
  <text x="287" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#16a34a">NADH 생성</text>

  <!-- Right: Accelerator vs Brake -->
  <rect x="556" y="16" width="188" height="104" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.6"/>
  <rect x="566" y="24" width="128" height="22" rx="6" fill="#16a34a"/>
  <text x="630" y="39" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🟢 초록 액셀 (촉진)</text>
  <text x="570" y="66" font-size="12" font-weight="700" fill="#166534">• ADP ↑ (저에너지)</text>
  <text x="570" y="86" font-size="12" font-weight="700" fill="#166534">• NAD⁺ ↑ (NADH/NAD⁺↓)</text>
  <text x="570" y="106" font-size="12" font-weight="700" fill="#166534">• Ca²⁺ ↑ (근수축)</text>

  <rect x="556" y="130" width="188" height="106" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="566" y="138" width="144" height="22" rx="6" fill="#dc2626"/>
  <text x="638" y="153" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🔴 빨강 브레이크 (억제)</text>
  <text x="570" y="179" font-size="12" font-weight="700" fill="#991b1b">• ATP ↑ · NADH ↑</text>
  <text x="570" y="198" font-size="12" font-weight="700" fill="#991b1b">• Citrate 축적</text>
  <text x="570" y="218" font-size="11.5" font-weight="800" fill="#dc2626">• Malonate (SDH 경쟁✕)</text>

  <rect x="556" y="245" width="188" height="25" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="650" y="262" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">🎯 Acetoacetate = 케톤체!</text>
</svg>`
  },

  "bc-03": {
    title: "글리코겐 분지 나무(합성 vs 분해) & 당원병 4대장",
    focus: "🎯 여기 집중! 식후 인슐린=합성(UTP·Synthase) vs 금식 글루카곤=분해(cAMP·Phosphorylase)! Adenylate cyclase 차단 시 저혈당!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc03-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="arr-bc03-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left Top: Synthesis -->
  <rect x="16" y="14" width="434" height="66" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="26" y="21" width="182" height="20" rx="6" fill="#16a34a"/>
  <text x="117" y="35" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">⬆ 합성 (식후 · 인슐린 → 탈인산화)</text>
  <text x="218" y="35" font-size="10.5" font-weight="700" fill="#15803d">보조인자 Mg²⁺ · 간/골격근</text>
  <text x="28" y="57" font-size="11.5" font-weight="700" fill="#166534">G1P + <tspan fill="#dc2626">UTP</tspan> → UDP-Glc → <tspan fill="#1d4ed8">Glycogenin</tspan>(시발체)</text>
  <text x="28" y="72" font-size="11" font-weight="700" fill="#334155">연장(α-1,4): <tspan fill="#16a34a">Glycogen Synthase</tspan>  |  가지(α-1,6): <tspan fill="#16a34a">Branching</tspan></text>

  <!-- Left Center: Glycogen Branched Tree -->
  <rect x="16" y="88" width="434" height="96" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="28" y="106" font-size="11" font-weight="800" fill="#475569">글리코겐 분지 나무 구조</text>

  <!-- Main alpha-1,4 chain -->
  <line x1="68" y1="152" x2="388" y2="152" stroke="#3b82f6" stroke-width="3"/>
  <!-- Upper alpha-1,6 branch 1 -->
  <line x1="168" y1="152" x2="212" y2="118" stroke="#f59e0b" stroke-width="3"/>
  <line x1="212" y1="118" x2="340" y2="118" stroke="#3b82f6" stroke-width="3"/>
  <!-- Upper alpha-1,6 branch 2 -->
  <line x1="288" y1="152" x2="328" y2="168" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="328" y1="168" x2="416" y2="168" stroke="#3b82f6" stroke-width="2.5"/>

  <!-- Glycogenin Core -->
  <circle cx="56" cy="152" r="18" fill="#7c3aed"/>
  <text x="56" y="150" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">Glyco-</text>
  <text x="56" y="160" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">genin</text>

  <!-- Glucose nodes -->
  <circle cx="104" cy="152" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="136" cy="152" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="168" cy="152" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <circle cx="208" cy="152" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="248" cy="152" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="288" cy="152" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <circle cx="338" cy="152" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="384" cy="152" r="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>

  <circle cx="212" cy="118" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="254" cy="118" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="296" cy="118" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="338" cy="118" r="8" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>

  <circle cx="372" cy="168" r="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="412" cy="168" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>

  <!-- Tree annotations -->
  <text x="168" y="131" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">α-1,6 가지</text>
  <text x="248" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2563eb">α-1,4 직선 사슬</text>
  <text x="394" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">비환원말단(분해)</text>

  <!-- Left Bottom: Breakdown -->
  <rect x="16" y="192" width="434" height="80" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="26" y="199" width="218" height="20" rx="6" fill="#dc2626"/>
  <text x="135" y="213" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">⬇ 분해 (금식 · 글루카곤/에피 → 인산화)</text>
  <text x="252" y="213" font-size="10.5" font-weight="800" fill="#b91c1c">AC → cAMP → PKA</text>
  <text x="28" y="236" font-size="11.5" font-weight="700" fill="#991b1b">Phosphorylase(α-1,4 가인산분해) + Debranching(α-1,6) → G6P</text>
  <rect x="26" y="244" width="414" height="21" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="233" y="259" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">🎯 Adenylate cyclase 비활성화 → cAMP 차단 → 저혈당!</text>

  <!-- Right Panel: 4 Major GSDs -->
  <rect x="462" y="14" width="282" height="258" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="474" y="22" width="258" height="24" rx="7" fill="#6d28d9"/>
  <text x="603" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🏥 당원병 (GSD) 4대장 고장 위치</text>

  <rect x="474" y="54" width="258" height="46" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="484" y="71" font-size="12" font-weight="800" fill="#dc2626">1형 Von Gierke (폰 기르케)</text>
  <text x="484" y="88" font-size="11" font-weight="600" fill="#334155">G6Pase 결핍 → 간비대 · 심한 공복저혈당</text>

  <rect x="474" y="106" width="258" height="42" rx="8" fill="#ffffff" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="484" y="123" font-size="12" font-weight="800" fill="#b45309">2형 Pompe (폼페)</text>
  <text x="484" y="139" font-size="11" font-weight="600" fill="#334155">리소좀 α-1,4-glucosidase 결핍</text>

  <rect x="474" y="154" width="258" height="42" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="484" y="171" font-size="12" font-weight="800" fill="#1d4ed8">3형 Cori (코리)</text>
  <text x="484" y="187" font-size="11" font-weight="600" fill="#334155">Debranching enzyme 결핍 (가지 제거✕)</text>

  <rect x="474" y="202" width="258" height="40" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
  <text x="484" y="218" font-size="12" font-weight="800" fill="#15803d">5형 McArdle (맥카들)</text>
  <text x="484" y="234" font-size="11" font-weight="600" fill="#334155">근육(Muscle) phosphorylase 결핍</text>

  <text x="603" y="262" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">⚠ 고셰병(Gaucher) = 스핑고지질 축적질환!</text>
</svg>`
  },

  "bc-04": {
    title: "세포 3구획 양다리 대사 3형제 & HMP Shunt 2대 산물",
    focus: "🎯 여기 집중! 당신생합성(미토 Pyr→OAA / 세포질 / ER G6P→Glc) + HMP Shunt = NADPH 4대 용도 & Ribose-5-P(PRPP)!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc04-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left Half: 3-Compartment Double-Track Metabolism -->
  <rect x="16" y="14" width="406" height="258" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="26" y="22" width="386" height="24" rx="7" fill="#1e293b"/>
  <text x="219" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">세포 3구획 양다리 대사 3형제 (장소 구분!)</text>

  <!-- Column headers -->
  <rect x="26" y="54" width="122" height="22" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="87" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">미토콘드리아</text>

  <rect x="156" y="54" width="130" height="22" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="221" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">세포질 (Cytosol)</text>

  <rect x="294" y="54" width="118" height="22" rx="6" fill="#f3e8ff" stroke="#a855f7"/>
  <text x="353" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#7e22ce">소포체 (ER)</text>

  <!-- Row 1: Gluconeogenesis -->
  <text x="28" y="94" font-size="11" font-weight="800" fill="#0f172a">① 포도당 신생합성 (글루카곤↑)</text>
  <rect x="26" y="100" width="122" height="44" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="87" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Pyr → OAA</text>
  <text x="87" y="130" text-anchor="middle" font-size="9.5" fill="#78350f">PC(Biotin·Acetyl-CoA↑)</text>

  <line x1="148" y1="122" x2="155" y2="122" stroke="#475569" stroke-width="1.5"/>

  <rect x="156" y="100" width="130" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="221" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">PEPCK · FBPase-1</text>
  <text x="221" y="130" text-anchor="middle" font-size="9.5" fill="#334155">+ 가역 7효소(Enolase)</text>

  <line x1="286" y1="122" x2="293" y2="122" stroke="#475569" stroke-width="1.5"/>

  <rect x="294" y="100" width="118" height="44" rx="7" fill="#faf5ff" stroke="#a855f7"/>
  <text x="353" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6b21a8">G6P → Glucose</text>
  <text x="353" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7e22ce">G6Pase (ER!)</text>

  <!-- Row 2: Urea Cycle -->
  <text x="28" y="162" font-size="11" font-weight="800" fill="#0f172a">② 요소회로 (Urea cycle)</text>
  <rect x="26" y="168" width="122" height="30" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="87" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">앞 2단계(→Citrulline)</text>

  <rect x="156" y="168" width="130" height="30" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="221" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">뒤 3단계(→Urea)</text>

  <!-- Row 3: Heme Synthesis -->
  <text x="28" y="216" font-size="11" font-weight="800" fill="#0f172a">③ 헴 합성 (Heme synthesis)</text>
  <rect x="26" y="222" width="122" height="28" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="87" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">첫(ALA) &amp; 끝(Fe²⁺)</text>

  <rect x="156" y="222" width="130" height="28" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="221" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">중간 단계 전부</text>

  <text x="26" y="264" font-size="10.5" font-weight="800" fill="#dc2626">❌ 당신생 전구체 불가: Acetate(Acetyl-CoA), 짝수 지방산!</text>

  <!-- Right Half: HMP Shunt -->
  <rect x="434" y="14" width="310" height="258" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="444" y="22" width="290" height="24" rx="7" fill="#15803d"/>
  <text x="589" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">HMP Shunt (오탄당인산경로 · 세포질)</text>

  <!-- G6P -> G6PD -->
  <rect x="478" y="54" width="222" height="28" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="589" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">G6P → G6PD (속도결정 · NADP⁺)</text>

  <!-- Split arrows -->
  <line x1="530" y1="82" x2="514" y2="100" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc04-s)"/>
  <line x1="648" y1="82" x2="664" y2="100" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc04-s)"/>

  <!-- Product 1: NADPH -->
  <rect x="444" y="104" width="154" height="106" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="452" y="111" width="138" height="20" rx="5" fill="#dcfce7"/>
  <text x="521" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">① NADPH 4대 용도</text>
  <text x="454" y="146" font-size="10.5" font-weight="700" fill="#1e293b">1. 지방산 생합성</text>
  <text x="454" y="163" font-size="10.5" font-weight="700" fill="#1e293b">2. 스테로이드·콜레스테롤</text>
  <text x="454" y="180" font-size="10.5" font-weight="700" fill="#1e293b">3. 간 CYP450 약물대사</text>
  <text x="454" y="197" font-size="10.5" font-weight="800" fill="#dc2626">4. 적혈구 GSH 환원</text>

  <!-- Product 2: Ribose-5-P -->
  <rect x="606" y="104" width="128" height="106" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="614" y="111" width="112" height="20" rx="5" fill="#dbeafe"/>
  <text x="670" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">② Ribose-5-P</text>
  <text x="670" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">↓</text>
  <text x="670" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">PRPP</text>
  <text x="670" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">퓨린 · 피리미딘</text>
  <text x="670" y="203" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">핵산 합성 원료</text>

  <!-- Bottom Clinical Alerts -->
  <rect x="444" y="218" width="290" height="46" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.4"/>
  <text x="589" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">🎯 G6PD 결핍 + Primaquine → 용혈성 빈혈!</text>
  <text x="589" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">갈락토스혈증 = GALT 결핍 | 유당불내증 = Lactase↓</text>
</svg>`
  },

  "bc-05": {
    title: "전자전달계(내막) · Uncoupler 구멍 & ER Ca²⁺ 방출",
    focus: "🎯 여기 집중! Uncoupler(Valinomycin)는 내막에 구멍을 뚫어 H⁺ 기울기 소멸 → ATP 합성 억제! ER Ca²⁺ 방출 → 글리코겐 분해!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc05-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc05-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc05-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
    <marker id="arr-bc05-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left Section: Mitochondrial Inner Membrane ETC -->
  <rect x="16" y="14" width="490" height="258" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="26" y="22" width="272" height="22" rx="6" fill="#1e3a8a"/>
  <text x="162" y="37" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">미토콘드리아 내막 전자전달계 (ETC)</text>
  <text x="496" y="37" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">막간공간 (H⁺ 고농도 ↑)</text>

  <!-- Inner Membrane Band -->
  <rect x="24" y="100" width="474" height="62" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="34" y="156" font-size="9.5" font-weight="700" fill="#b45309">내막</text>

  <!-- Complex I -->
  <rect x="44" y="90" width="52" height="82" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="70" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">복합체</text>
  <text x="70" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">I</text>
  <line x1="70" y1="88" x2="70" y2="62" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-bc05-b)"/>
  <text x="70" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">H⁺</text>

  <!-- CoQ -->
  <circle cx="122" cy="131" r="18" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
  <text x="122" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">CoQ</text>

  <!-- Complex III -->
  <rect x="148" y="90" width="52" height="82" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="174" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">복합체</text>
  <text x="174" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">III</text>
  <line x1="174" y1="88" x2="174" y2="62" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-bc05-b)"/>
  <text x="174" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">H⁺</text>

  <!-- Cyt c -->
  <circle cx="222" cy="100" r="15" fill="#ec4899" stroke="#be185d" stroke-width="1.5"/>
  <text x="222" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Cyt c</text>

  <!-- Complex IV -->
  <rect x="244" y="90" width="52" height="82" rx="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="270" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">복합체</text>
  <text x="270" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">IV</text>
  <line x1="270" y1="88" x2="270" y2="62" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-bc05-b)"/>
  <text x="270" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">H⁺</text>

  <!-- Electron flow arrow -->
  <path d="M 96 131 L 104 131 M 140 131 L 148 131 M 200 110 L 207 104 M 237 104 L 244 112" stroke="#ea580c" stroke-width="2.2"/>
  <text x="174" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">NADH·FADH₂ → e⁻ 이동 (CoQ · Cyt · Fe-S) → O₂→H₂O</text>

  <!-- Uncoupler Breach -->
  <rect x="314" y="92" width="68" height="78" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="348" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">💥 구멍!</text>
  <text x="348" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Valinomycin</text>
  <text x="348" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Gramicidin A</text>
  <line x1="348" y1="62" x2="348" y2="180" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-bc05-r)"/>
  <text x="348" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">H⁺ 누출!</text>

  <!-- ATP Synthase -->
  <rect x="404" y="88" width="76" height="86" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="442" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">ATP</text>
  <text x="442" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">합성효소</text>
  <text x="442" y="155" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">(Complex V)</text>
  <line x1="442" y1="62" x2="442" y2="85" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc05-g)"/>
  <line x1="442" y1="175" x2="442" y2="196" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc05-g)"/>
  <text x="442" y="212" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">ADP → ATP</text>

  <!-- Bottom Matrix Note -->
  <rect x="26" y="224" width="470" height="38" rx="7" fill="#fef2f2" stroke="#fecaca"/>
  <text x="261" y="240" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">🎯 Uncoupler(이온운반체) = H⁺ 기울기 소멸 → 산화적 인산화(ATP) 억제!</text>
  <text x="261" y="256" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">글리코겐→G6P 호기성 ATP = 39 ATP (Malate-Asp 셔틀) | Hb O₂결합은 ATP/ADP 조절 X</text>

  <!-- Right Section: ER Ca2+ & Vitamins -->
  <rect x="518" y="14" width="226" height="128" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="528" y="22" width="206" height="22" rx="6" fill="#7c3aed"/>
  <text x="631" y="37" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">간세포 α₁ → ER Ca²⁺ 방출</text>
  <text x="631" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">에피네프린 → Gq → PLC → IP₃</text>
  <text x="631" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">↓</text>
  <rect x="542" y="83" width="178" height="26" rx="6" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="631" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">소포체(ER) → Ca²⁺ 방출!</text>
  <text x="631" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">→ Phosphorylase kinase↑ → 글리코겐 분해</text>

  <rect x="518" y="152" width="226" height="120" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="631" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">🎯 비타민 짝꿍 &amp; 2차전령자</text>
  <text x="530" y="194" font-size="11.5" font-weight="700" fill="#1e293b">• Vit B₂(Riboflavin) → <tspan fill="#d97706">FAD, FMN</tspan></text>
  <text x="530" y="213" font-size="11.5" font-weight="700" fill="#1e293b">• Vit B₃(Niacin) → <tspan fill="#2563eb">NAD⁺, NADP⁺</tspan></text>
  <text x="530" y="232" font-size="11" font-weight="700" fill="#1e293b">• Vit B₁→TPP · B₅→CoA · B₆→PLP</text>
  <rect x="528" y="241" width="206" height="23" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="631" y="257" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">2차전령자: cAMP·cGMP·Ca²⁺·IP₃ (cGTP X)</text>
</svg>`
  },

  "bc-06": {
    title: "Histidine pH별 전하 바(pI=7.6) & 단백질 접힘·샤페론 구조대",
    focus: "🎯 여기 집중! Histidine pI=(6.0+9.2)/2=7.6, pH 10이면 -1! 변성 = 활성↓+용해도↓(펩타이드 유지), 샤페론(HSP70) = 접힘 교정!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc06-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top: Histidine pH Charge Bar -->
  <rect x="16" y="14" width="728" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="30" y="36" font-size="12.5" font-weight="800" fill="#0f172a">Histidine pH별 알짜전하 변화 (염기성 아미노산: pK₁=1.82 / pK_R=6.0 / pK₂=9.2)</text>

  <!-- 4 Charge Segments -->
  <rect x="30" y="54" width="150" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="105" y="74" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">+2</text>
  <text x="105" y="90" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e40af">pH &lt; 1.82</text>

  <rect x="192" y="54" width="166" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="275" y="74" text-anchor="middle" font-size="16" font-weight="800" fill="#0369a1">+1</text>
  <text x="275" y="90" text-anchor="middle" font-size="10.5" font-weight="600" fill="#075985">1.82 ~ 6.0</text>

  <rect x="370" y="50" width="194" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
  <text x="467" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">0 (중성 · pI = 7.6)</text>
  <text x="467" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">6.0 ~ 9.2 → (6.0+9.2)/2</text>

  <rect x="576" y="54" width="154" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="653" y="74" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">-1</text>
  <text x="653" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">pH &gt; 9.2 (예: pH 10)</text>

  <!-- pK markers -->
  <text x="186" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">pK₁=1.82</text>
  <text x="364" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">pK_R=6.0</text>
  <text x="570" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">pK₂=9.2</text>
  <text x="30" y="122" font-size="10.5" font-weight="700" fill="#64748b">pH 7: Asp/Glu(-1) · Lys/Arg(+1)</text>

  <!-- Bottom Left: Folding & Denaturation -->
  <rect x="16" y="146" width="360" height="126" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <rect x="26" y="154" width="174" height="22" rx="6" fill="#d97706"/>
  <text x="113" y="169" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">단백질 접힘 · 구조 · 변성</text>

  <text x="28" y="194" font-size="11.5" font-weight="700" fill="#0f172a">• 최대 원동력 = <tspan fill="#d97706">소수성 상호작용</tspan></text>
  <text x="28" y="213" font-size="11.5" font-weight="700" fill="#0f172a">• 3차 이황화(-S-S-) = <tspan fill="#2563eb">Cystine</tspan> (Cysteine은 -SH!)</text>
  <text x="28" y="232" font-size="11.5" font-weight="700" fill="#0f172a">• <tspan fill="#dc2626">Proline(고리)</tspan> = α-helix 꺾임·파괴!</text>
  <text x="28" y="250" font-size="11" font-weight="800" fill="#dc2626">• 변성: 활성↓ + 용해도↓ (1차 펩타이드 결합 유지!)</text>
  <text x="28" y="265" font-size="10.5" font-weight="700" fill="#475569">• 괴혈병: Vit C↓ → Prolyl hydroxylase↓ → 콜라겐 약화</text>

  <!-- Bottom Right: Chaperone Rescue Team -->
  <rect x="388" y="146" width="356" height="126" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="398" y="154" width="194" height="22" rx="6" fill="#16a34a"/>
  <text x="495" y="169" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🚑 샤페론(HSP70) 접힘 구조대</text>

  <!-- Misfolded -> HSP70 -> Folded -->
  <rect x="400" y="184" width="90" height="44" rx="8" fill="#fee2e2" stroke="#ef4444"/>
  <path d="M 412 206 Q 422 192 432 208 T 452 204 T 476 206" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="445" y="222" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Misfolding 응집</text>

  <line x1="490" y1="206" x2="514" y2="206" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc06-g)"/>

  <rect x="518" y="184" width="96" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="566" y="203" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">HSP70</text>
  <text x="566" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">샤페론 교정</text>

  <line x1="614" y1="206" x2="638" y2="206" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc06-g)"/>

  <rect x="642" y="184" width="90" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <circle cx="687" cy="201" r="10" fill="#3b82f6"/>
  <text x="687" y="222" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">정상 접힘!</text>

  <text x="400" y="246" font-size="10.5" font-weight="700" fill="#334155">프리온(CJD)·알츠하이머(β-amyloid) 예방 | 파킨슨=α-synuclein</text>
  <text x="400" y="263" font-size="10.5" font-weight="800" fill="#1d4ed8">인산화: Ser·Thr·Tyr | UV: Trp·Tyr·Phe | Edman: N-말단</text>
</svg>`
  },

  "bc-07": {
    title: "산소해리곡선 (Mb 쌍곡선 vs Hb S자) & 우측(T)·좌측(R) 이동",
    focus: "🎯 여기 집중! 우측이동(T형·산소방출↑) = pH↓·CO₂↑·2,3-BPG↑·고산! 좌측이동(R형) = CO 중독·HbF·오래된 수혈!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc07-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc07-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc07-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left: O2 Dissociation Curve Graph -->
  <rect x="16" y="14" width="424" height="258" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="228" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">산소해리곡선 (Mb 쌍곡선 vs Hb 시그모이드 S자)</text>

  <!-- Grid lines -->
  <line x1="72" y1="54" x2="414" y2="54" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="72" y1="142" x2="414" y2="142" stroke="#cbd5e1" stroke-dasharray="4 3"/>

  <!-- Axes -->
  <line x1="72" y1="230" x2="418" y2="230" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc07-k)"/>
  <line x1="72" y1="230" x2="72" y2="44" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc07-k)"/>

  <!-- Axis Labels -->
  <text x="64" y="58" text-anchor="end" font-size="10.5" font-weight="700" fill="#475569">100%</text>
  <text x="64" y="146" text-anchor="end" font-size="10.5" font-weight="700" fill="#475569">50%</text>
  <text x="64" y="234" text-anchor="end" font-size="10.5" font-weight="700" fill="#475569">0</text>
  <text x="28" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#334155" transform="rotate(-90 28 142)">O₂ 포화도</text>
  <text x="245" y="262" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">산소 분압 pO₂ (mmHg)</text>
  <text x="140" y="245" text-anchor="middle" font-size="10" fill="#64748b">20</text>
  <text x="208" y="245" text-anchor="middle" font-size="10" fill="#64748b">40(말초)</text>
  <text x="344" y="245" text-anchor="middle" font-size="10" fill="#64748b">80</text>
  <text x="404" y="245" text-anchor="middle" font-size="10" fill="#64748b">100(폐)</text>

  <!-- Curve 1: Mb Hyperbola (Purple) -->
  <path d="M 72 230 Q 82 60 404 56" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
  <text x="114" y="72" font-size="11.5" font-weight="800" fill="#7c3aed">Mb (쌍곡선·단량체)</text>

  <!-- Curve 2: Left Shift R-state (Green dashed) -->
  <path d="M 72 230 C 115 224, 128 96, 198 66 C 250 56, 330 56, 404 56" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 3"/>

  <!-- Curve 3: Normal HbA Sigmoid (Blue solid) -->
  <path d="M 72 230 C 138 228, 162 124, 240 76 C 294 58, 350 56, 404 56" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <text x="216" y="114" font-size="11.5" font-weight="800" fill="#1d4ed8">HbA (S자)</text>

  <!-- Curve 4: Right Shift T-state (Red dashed) -->
  <path d="M 72 230 C 174 228, 212 152, 294 94 C 342 66, 375 60, 404 58" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>

  <!-- Shift Arrows -->
  <line x1="178" y1="158" x2="146" y2="158" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc07-g)"/>
  <text x="142" y="175" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">좌측(R형)</text>

  <line x1="210" y1="158" x2="246" y2="158" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-bc07-r)"/>
  <text x="276" y="175" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">우측(T형·방출↑)</text>

  <!-- Right Panels -->
  <rect x="452" y="14" width="292" height="96" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="462" y="22" width="218" height="22" rx="6" fill="#dc2626"/>
  <text x="571" y="37" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">➡ 우측이동 (T형 · 말초 산소방출↑)</text>
  <text x="464" y="64" font-size="11.5" font-weight="700" fill="#991b1b">• 보어 효과: <tspan fill="#dc2626">pH ↓ (H⁺ ↑)</tspan> · <tspan fill="#dc2626">CO₂ ↑</tspan></text>
  <text x="464" y="83" font-size="11.5" font-weight="700" fill="#991b1b">• <tspan fill="#dc2626">2,3-BPG ↑</tspan> · <tspan fill="#dc2626">고산지대 적응</tspan></text>
  <text x="464" y="101" font-size="10.5" font-weight="600" fill="#475569">(산소 친화도↓ → 조직에 산소 잘 놓아줌!)</text>

  <rect x="452" y="118" width="292" height="86" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.6"/>
  <rect x="462" y="126" width="210" height="22" rx="6" fill="#16a34a"/>
  <text x="567" y="141" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">⬅ 좌측이동 (R형 · 산소 꽉 쥠)</text>
  <text x="464" y="167" font-size="11.5" font-weight="700" fill="#166534">• <tspan fill="#dc2626">CO 중독</tspan> (R형 고정 → 방출 불가!)</text>
  <text x="464" y="185" font-size="11.5" font-weight="700" fill="#166534">• <tspan fill="#15803d">태아 HbF</tspan> (γ사슬, 2,3-BPG 결합↓)</text>
  <text x="464" y="199" font-size="10.5" font-weight="600" fill="#475569">• 오래 보관된 수혈 혈액 (2,3-BPG 고갈)</text>

  <rect x="452" y="212" width="292" height="60" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.4"/>
  <text x="464" y="232" font-size="11.5" font-weight="800" fill="#6d28d9">🎯 겸상적혈구(HbS) = β6 Glu → Val (베6 글발)</text>
  <text x="464" y="250" font-size="11" font-weight="700" fill="#334155">• Heme Fe²⁺ 배위결합 아미노산 = <tspan fill="#1d4ed8">Histidine</tspan></text>
  <text x="464" y="265" font-size="10.5" font-weight="600" fill="#475569">• 신생아 황달 = 간 UGT 효소 활성↓ (청색 광치료)</text>
</svg>`
  },

  "bc-08": {
    title: "Lineweaver-Burk 이중역수 그래프 3종 완벽 비교",
    focus: "🎯 여기 집중! 경쟁적=y절편 고정(Vmax 불변·Km↑) / 비경쟁적=x절편 고정(Km 불변·Vmax↓) / 무경쟁적=평행선(둘 다↓)!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc08-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Formula Banner -->
  <rect x="16" y="12" width="728" height="28" rx="8" fill="#1e293b"/>
  <text x="380" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax   |   <tspan fill="#fbbf24">y절편 = 1/Vmax</tspan>   |   <tspan fill="#38bdf8">x절편 = -1/Km</tspan>   |   <tspan fill="#86efac">파랑: 정상 / 빨강: 저해제(+)</tspan></text>

  <!-- Card 1: Competitive -->
  <rect x="16" y="48" width="234" height="224" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="26" y="56" width="214" height="24" rx="6" fill="#fef2f2"/>
  <text x="133" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">① 경쟁적 (Competitive)</text>

  <!-- Graph 1 Axes -->
  <line x1="34" y1="168" x2="232" y2="168" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc08-k)"/>
  <line x1="126" y1="194" x2="126" y2="88" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc08-k)"/>
  <text x="228" y="182" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1/[S]</text>
  <text x="132" y="96" font-size="9.5" font-weight="700" fill="#64748b">1/V₀</text>

  <!-- Normal line (blue) -->
  <line x1="56" y1="178" x2="216" y2="112" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Competitive inhibitor line (red): same y-intercept at (126, 149) -->
  <line x1="94" y1="184" x2="196" y2="92" stroke="#dc2626" stroke-width="2.6"/>
  <!-- Highlight y-intercept dot -->
  <circle cx="126" cy="149" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
  <text x="166" y="156" font-size="10.5" font-weight="800" fill="#b45309">🎯 y절편 고정!</text>

  <rect x="26" y="200" width="214" height="62" rx="7" fill="#fff5f5" stroke="#fecaca"/>
  <text x="133" y="217" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">Km ↑  /  Vmax 불변(—)</text>
  <text x="133" y="235" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">기질 증량 극복 O (활성부위 경쟁)</text>
  <text x="133" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Statin · Spironolactone · Malonate</text>

  <!-- Card 2: Noncompetitive -->
  <rect x="263" y="48" width="234" height="224" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="273" y="56" width="214" height="24" rx="6" fill="#f5f3ff"/>
  <text x="380" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">② 비경쟁적 (Noncompetitive)</text>

  <!-- Graph 2 Axes -->
  <line x1="281" y1="168" x2="479" y2="168" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc08-k)"/>
  <line x1="373" y1="194" x2="373" y2="88" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc08-k)"/>
  <text x="475" y="182" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1/[S]</text>
  <text x="379" y="96" font-size="9.5" font-weight="700" fill="#64748b">1/V₀</text>

  <!-- Normal line (blue) -->
  <line x1="312" y1="174" x2="464" y2="132" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Noncompetitive line (red): same x-intercept at (334, 168) -->
  <line x1="322" y1="180" x2="444" y2="96" stroke="#dc2626" stroke-width="2.6"/>
  <!-- Highlight x-intercept dot -->
  <circle cx="334" cy="168" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
  <text x="322" y="191" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">🎯 x절편 고정!</text>

  <rect x="273" y="200" width="214" height="62" rx="7" fill="#f5f3ff" stroke="#ddd6fe"/>
  <text x="380" y="217" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">Km 불변(—)  /  Vmax ↓</text>
  <text x="380" y="235" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">기질 증량 극복 X (E, ES 모두 결합)</text>
  <text x="380" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">y절편(1/Vmax) 증가</text>

  <!-- Card 3: Uncompetitive -->
  <rect x="510" y="48" width="234" height="224" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="520" y="56" width="214" height="24" rx="6" fill="#eff6ff"/>
  <text x="627" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">③ 무경쟁적 (Uncompetitive)</text>

  <!-- Graph 3 Axes -->
  <line x1="528" y1="168" x2="726" y2="168" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc08-k)"/>
  <line x1="620" y1="194" x2="620" y2="88" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc08-k)"/>
  <text x="722" y="182" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1/[S]</text>
  <text x="626" y="96" font-size="9.5" font-weight="700" fill="#64748b">1/V₀</text>

  <!-- Normal line (blue) -->
  <line x1="566" y1="184" x2="710" y2="124" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Uncompetitive line (red): parallel shifted up-left -->
  <line x1="544" y1="166" x2="688" y2="106" stroke="#dc2626" stroke-width="2.6"/>
  <text x="632" y="114" font-size="10.5" font-weight="800" fill="#b45309">🎯 평행선 (기울기 동일!)</text>

  <rect x="520" y="200" width="214" height="62" rx="7" fill="#eff6ff" stroke="#bae6fd"/>
  <text x="627" y="217" text-anchor="middle" font-size="12" font-weight="800" fill="#075985">Km ↓  /  Vmax ↓</text>
  <text x="627" y="235" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">기질 증량 극복 X (ES에만 결합)</text>
  <text x="627" y="252" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Zymogen = 비가역 절단 활성화</text>
</svg>`
  },

  "bc-09": {
    title: "요소회로(미토+세포질)·TCA 연결 & Phe→Tyr 대사 사다리",
    focus: "🎯 여기 집중! 요소 질소 2개=NH₄⁺+Asp / Arginase 결핍 시 Arg 보충 금기! PKU=Phe 축적, 백색증=Tyrosinase, 알캅톤뇨=흑색뇨!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc09-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc09-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left Half: Urea Cycle + TCA Link -->
  <rect x="16" y="14" width="376" height="258" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="26" y="22" width="356" height="24" rx="7" fill="#1e3a8a"/>
  <text x="204" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">요소회로 (미토+세포질) &amp; TCA 연결</text>

  <!-- Mitochondria Zone -->
  <rect x="26" y="52" width="356" height="68" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="36" y="68" font-size="10.5" font-weight="800" fill="#b45309">미토콘드리아 (앞 2단계)</text>

  <rect x="36" y="76" width="94" height="34" rx="7" fill="#ffffff" stroke="#d97706"/>
  <text x="83" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">NH₄⁺ (질소#1)</text>
  <text x="83" y="105" text-anchor="middle" font-size="9.5" fill="#78350f">→ Carbamoyl-P</text>

  <line x1="130" y1="93" x2="152" y2="93" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc09-s)"/>

  <rect x="156" y="76" width="84" height="34" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="198" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Ornithine</text>
  <text x="198" y="105" text-anchor="middle" font-size="9.5" fill="#78350f">시작·재생</text>

  <line x1="240" y1="93" x2="274" y2="93" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc09-s)"/>
  <text x="257" y="87" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">OTC</text>

  <rect x="278" y="76" width="94" height="34" rx="7" fill="#ffffff" stroke="#d97706"/>
  <text x="325" y="97" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Citrulline</text>

  <!-- Cytosol Zone -->
  <rect x="26" y="128" width="356" height="106" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="36" y="144" font-size="10.5" font-weight="800" fill="#1d4ed8">세포질 (뒤 3단계)</text>

  <!-- Down arrow from Citrulline -->
  <line x1="325" y1="110" x2="325" y2="146" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc09-b)"/>

  <rect x="254" y="150" width="120" height="34" rx="7" fill="#ffffff" stroke="#2563eb"/>
  <text x="314" y="165" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">+ Aspartate (질소#2)</text>
  <text x="314" y="178" text-anchor="middle" font-size="9.5" fill="#334155">→ Argininosuccinate</text>

  <line x1="254" y1="167" x2="218" y2="167" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc09-b)"/>

  <!-- TCA Bridge -->
  <rect x="220" y="192" width="154" height="34" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="297" y="207" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">🔗 TCA 회로 연결!</text>
  <text x="297" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Fumarate ↔ Aspartate</text>

  <rect x="130" y="150" width="84" height="34" rx="7" fill="#ffffff" stroke="#2563eb"/>
  <text x="172" y="171" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Arginine</text>

  <line x1="130" y1="167" x2="108" y2="167" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc09-b)"/>

  <rect x="34" y="150" width="70" height="34" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="69" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Urea</text>
  <text x="69" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Arginase</text>

  <text x="36" y="205" font-size="10" font-weight="800" fill="#dc2626">🎯 Arginase 결핍 시</text>
  <text x="36" y="219" font-size="10" font-weight="800" fill="#dc2626">Arg 보충 = 악화(금기)!</text>

  <!-- Bottom Left Note -->
  <text x="26" y="252" font-size="10.5" font-weight="700" fill="#334155">암모니아 운반: <tspan fill="#1d4ed8">Glutamine(전신) · Alanine(근육)</tspan></text>
  <text x="26" y="266" font-size="10" font-weight="600" fill="#64748b">※ 요소 가수분해 세균 효소 = Urease (Arginase는 생성!)</text>

  <!-- Right Half: Phe -> Tyr Metabolic Ladder -->
  <rect x="404" y="14" width="340" height="258" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="414" y="22" width="320" height="24" rx="7" fill="#dc2626"/>
  <text x="574" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">Phe → Tyr 대사 사다리 (고장 위치!)</text>

  <!-- Phenylalanine -->
  <rect x="424" y="54" width="128" height="28" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="488" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Phenylalanine</text>

  <line x1="488" y1="82" x2="488" y2="112" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc09-s)"/>
  <rect x="562" y="78" width="172" height="34" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="648" y="93" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">✕ PKU (PAH 결핍)</text>
  <text x="648" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Phe 축적! (Tyr 축적 X)</text>

  <!-- Tyrosine -->
  <rect x="424" y="116" width="128" height="28" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="488" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Tyrosine</text>

  <!-- Branch right to Melanin -->
  <line x1="552" y1="130" x2="578" y2="130" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc09-s)"/>
  <rect x="582" y="116" width="152" height="36" rx="7" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="658" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#6b21a8">✕ 백색증 (Albinism)</text>
  <text x="658" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">Tyrosinase↓ → 멜라닌 X</text>

  <!-- Down to Homogentisate -->
  <line x1="488" y1="144" x2="488" y2="168" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc09-s)"/>

  <rect x="424" y="172" width="128" height="28" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
  <text x="488" y="190" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Homogentisate</text>

  <line x1="552" y1="186" x2="578" y2="186" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc09-s)"/>
  <rect x="582" y="168" width="152" height="40" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="658" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">✕ 알캅톤뇨증</text>
  <text x="658" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">HGD 결핍 → 흑색뇨·관절염</text>

  <!-- Bottom Other AA Disorders -->
  <rect x="414" y="218" width="320" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="424" y="236" font-size="11" font-weight="800" fill="#0f172a">• MSUD(단풍시럽뇨): <tspan fill="#dc2626">Vit B₁</tspan> | 포르피리아: Gly+Suc-CoA→Heme</text>
  <text x="424" y="254" font-size="11" font-weight="800" fill="#0f172a">• 호모시스틴뇨증(CBS↓): 저하 비타민 = <tspan fill="#2563eb">B₁₂·엽산(B₉)·B₆</tspan></text>
</svg>`
  },

  "bc-10": {
    title: "아라키돈산 2갈래 분기(COX vs LOX) & 스핑고지질 4대장",
    focus: "🎯 여기 집중! COX→TXA₂(혈소판·아스피린 ✕) vs LOX→Leukotriene(백혈구·triene·천식) + 스핑고지질 4대장 1초 매칭!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc10-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc10-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left Half: Arachidonic Acid Fork -->
  <rect x="16" y="14" width="356" height="258" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="26" y="22" width="336" height="24" rx="7" fill="#0f172a"/>
  <text x="194" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">에이코사노이드: 아라키돈산 2갈래 분기</text>

  <!-- Arachidonic acid node -->
  <rect x="92" y="54" width="204" height="32" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="194" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Arachidonic acid (C20:4)</text>
  <text x="194" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">필수지방산 Linoleic acid(ω-6) 유래</text>

  <!-- Fork Arrows -->
  <path d="M 140 86 L 104 114" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-bc10-r)"/>
  <path d="M 248 86 L 284 114" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-bc10-b)"/>

  <!-- COX Branch -->
  <rect x="26" y="118" width="160" height="106" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <text x="106" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">COX-1 경로</text>
  <rect x="34" y="142" width="144" height="20" rx="5" fill="#dc2626"/>
  <text x="106" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">💊 Aspirin ✕ 억제!</text>
  <text x="106" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">Thromboxane (TXA₂)</text>
  <text x="106" y="195" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">혈소판 처음 분리</text>
  <text x="106" y="211" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">혈소판 응집 · 심장마비 예방</text>

  <!-- LOX Branch -->
  <rect x="198" y="118" width="164" height="106" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
  <text x="280" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">LOX 경로</text>
  <rect x="206" y="142" width="148" height="20" rx="5" fill="#2563eb"/>
  <text x="280" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">3개 이중결합 (triene)</text>
  <text x="280" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Leukotriene</text>
  <text x="280" y="195" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">백혈구(Leukocyte) 발견</text>
  <text x="280" y="211" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">기관지 수축 · 천식 유발</text>

  <!-- Bottom Lipid Notes -->
  <text x="28" y="244" font-size="10.5" font-weight="700" fill="#334155">• 불포화 이중결합↑ → <tspan fill="#2563eb">녹는점↓</tspan> | 피하 저장 = <tspan fill="#d97706">TG</tspan></text>
  <text x="28" y="261" font-size="10.5" font-weight="800" fill="#7c3aed">• 퍼옥시좀 ALD = 초장쇄(긴) 지방산 분해·수송 결핍!</text>

  <!-- Right Half: Sphingolipid 4 Majors -->
  <rect x="384" y="14" width="360" height="258" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="394" y="22" width="340" height="24" rx="7" fill="#6d28d9"/>
  <text x="564" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🎯 스핑고지질 축적질환 4대장 (리소좀)</text>

  <rect x="394" y="54" width="340" height="44" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="406" y="71" font-size="12" font-weight="800" fill="#dc2626">① 테이-삭스 (Tay-Sachs)</text>
  <text x="406" y="88" font-size="11" font-weight="700" fill="#334155">효소: β-Hexosaminidase A  →  축적: <tspan fill="#dc2626">GM₂ Ganglioside</tspan></text>

  <rect x="394" y="104" width="340" height="44" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="406" y="121" font-size="12" font-weight="800" fill="#1d4ed8">② 니만-픽 (Niemann-Pick)</text>
  <text x="406" y="138" font-size="11" font-weight="700" fill="#334155">효소: Sphingomyelinase  →  축적: <tspan fill="#1d4ed8">Sphingomyelin</tspan></text>

  <rect x="394" y="154" width="340" height="44" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="406" y="171" font-size="12" font-weight="800" fill="#15803d">③ 고셔 (Gaucher)</text>
  <text x="406" y="188" font-size="11" font-weight="700" fill="#334155">효소: Glucocerebrosidase  →  축적: <tspan fill="#15803d">Glucocerebroside</tspan></text>

  <rect x="394" y="204" width="340" height="42" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="406" y="220" font-size="12" font-weight="800" fill="#b45309">④ 크라베 (Krabbe)</text>
  <text x="406" y="237" font-size="11" font-weight="700" fill="#334155">효소: β-Galactosidase  →  축적: <tspan fill="#b45309">Galactocerebroside</tspan></text>

  <text x="564" y="263" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">⚠ Niemann-Pick은 콜레스테롤 X · 다발성경화증은 자가면역!</text>
</svg>`
  },

  "bc-11": {
    title: "세포질(활성화·합성) ↔ 카르니틴 문 ↔ 미토 기질(β-산화→케톤체→뇌)",
    focus: "🎯 여기 집중! β-산화 장소 = '미기(미토콘드리아 기질)' (활성화만 세포질!), 1단계 FADH₂! 합성 = 세포질(Malonyl-CoA·Biotin·NADPH)!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc11-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-bc11-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left: Cytosol -->
  <rect x="16" y="14" width="248" height="258" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="26" y="22" width="228" height="24" rx="7" fill="#1d4ed8"/>
  <text x="140" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">세포질 (Cytosol)</text>

  <!-- Activation -->
  <rect x="26" y="56" width="228" height="68" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="140" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">① 지방산 활성화</text>
  <text x="140" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">지방산 + CoA → <tspan fill="#dc2626">Acyl-CoA</tspan></text>
  <text x="140" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">(Thioester 결합은 세포질!)</text>

  <!-- Fatty Acid Synthesis -->
  <rect x="26" y="136" width="228" height="124" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
  <rect x="36" y="144" width="150" height="20" rx="5" fill="#16a34a"/>
  <text x="111" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">지방산 생합성 (세포질!)</text>
  <text x="36" y="182" font-size="11" font-weight="800" fill="#166534">Acetyl-CoA + CO₂ + ATP</text>
  <text x="36" y="198" font-size="11" font-weight="800" fill="#dc2626">↓ ACC (비타민 Biotin B₇)</text>
  <text x="36" y="216" font-size="12" font-weight="800" fill="#15803d">Malonyl-CoA (연장 공여체)</text>
  <text x="36" y="236" font-size="11" font-weight="700" fill="#334155">환원 조효소 = <tspan fill="#16a34a" font-weight="800">NADPH</tspan></text>
  <text x="36" y="252" font-size="10" font-weight="700" fill="#64748b">(β-산화와 절대 혼동 금지!)</text>

  <!-- Center: Carnitine Gate -->
  <rect x="276" y="42" width="96" height="196" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="324" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">🚪 카르니틴 문</text>
  <rect x="284" y="76" width="80" height="44" rx="7" fill="#d97706"/>
  <text x="324" y="95" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">CPT-1</text>
  <text x="324" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fef3c7">카르니틴 셔틀</text>
  <text x="324" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">긴사슬(C14+)</text>
  <text x="324" y="157" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">내막 운반!</text>

  <!-- Arrow across Carnitine Gate -->
  <line x1="254" y1="90" x2="282" y2="90" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-bc11-o)"/>
  <line x1="364" y1="90" x2="392" y2="90" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-bc11-o)"/>

  <text x="324" y="218" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">Malonyl-CoA</text>
  <text x="324" y="231" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">CPT-1 억제</text>

  <!-- Right: Mitochondrial Matrix -->
  <rect x="384" y="14" width="360" height="258" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
  <rect x="394" y="22" width="340" height="24" rx="7" fill="#b45309"/>
  <text x="564" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">미토콘드리아 기질 ("미기" = β-산화 본무대!)</text>

  <!-- Beta-Oxidation Box -->
  <rect x="394" y="54" width="340" height="92" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="406" y="73" font-size="12" font-weight="800" fill="#92400e">② β-산화 4단계 (반복 → Acetyl-CoA)</text>
  <text x="406" y="94" font-size="11" font-weight="800" fill="#dc2626">1단계: Acyl-CoA → Enoyl-CoA (🎯 FADH₂ 생성!)</text>
  <text x="406" y="112" font-size="11" font-weight="700" fill="#334155">2. 수화 → 3. <tspan fill="#2563eb" font-weight="800">NADH 생성</tspan> → 4. Thiolase (Acetyl-CoA)</text>
  <rect x="404" y="120" width="320" height="20" rx="5" fill="#fef3c7"/>
  <text x="564" y="134" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">ATP 크기: Palmitate(~106) &gt; Glucose(~32) &gt; 아미노산</text>

  <!-- Arrow down to Ketone Bodies -->
  <line x1="564" y1="146" x2="564" y2="164" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-bc11-p)"/>

  <!-- Ketone Bodies & Brain -->
  <rect x="394" y="168" width="340" height="94" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
  <rect x="404" y="175" width="212" height="20" rx="5" fill="#7c3aed"/>
  <text x="510" y="189" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">③ 케톤체 (기아 · 저탄고지 · 1형 당뇨)</text>
  <text x="406" y="212" font-size="11" font-weight="700" fill="#1e293b">OAA 고갈 → 과잉 Acetyl-CoA → 간에서 케톤체 합성</text>
  <text x="406" y="230" font-size="11.5" font-weight="800" fill="#6d28d9">🧠 뇌 대체 에너지원 = D-β-Hydroxybutyrate!</text>
  <text x="406" y="250" font-size="10.5" font-weight="700" fill="#475569">당뇨: 1형(β세포 파괴·케토산증) / 2형(인슐린저항·GLUT4↓)</text>
</svg>`
  },

  "bc-12": {
    title: "지단백질 크기 vs 밀도 시소 & 스타틴·FH(LDL 수용체)",
    focus: "🎯 여기 집중! 밀도 순서 = HDL > LDL > VLDL > CM (크기는 정반대!) · 스타틴 = HMG-CoA 환원효소 경쟁억제 · FH = LDL 수용체 결핍!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc12-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-bc12-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="arr-bc12-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top: Lipoprotein Size vs Density Seesaw -->
  <rect x="16" y="14" width="728" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="380" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">지단백질 크기 vs 밀도 시소 (단백질 비율↑ → 밀도↑)</text>

  <!-- CM (Huge, Lightest) -->
  <circle cx="112" cy="86" r="34" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
  <text x="112" y="83" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">CM</text>
  <text x="112" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">가장 큼·가벼움</text>
  <text x="112" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">소장·외인성 TG</text>

  <!-- VLDL -->
  <circle cx="290" cy="86" r="26" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text x="290" y="90" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">VLDL</text>
  <text x="290" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">간·내인성 TG</text>

  <!-- LDL -->
  <circle cx="470" cy="86" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="470" y="90" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">LDL</text>
  <text x="470" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">간→말초 Chol (거품세포)</text>

  <!-- HDL (Tiny, Densest) -->
  <circle cx="650" cy="86" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
  <text x="650" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">HDL</text>
  <text x="650" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">가장 작음·밀도 최고!</text>
  <text x="650" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">말초→간 역수송(예방)</text>

  <!-- Opposing Scale Arrows -->
  <line x1="360" y1="154" x2="54" y2="154" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-bc12-o)"/>
  <text x="206" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">크기 커짐 (CM &gt; VLDL &gt; LDL &gt; HDL)</text>

  <line x1="400" y1="154" x2="706" y2="154" stroke="#16a34a" stroke-width="2.4" marker-end="url(#arr-bc12-g)"/>
  <text x="554" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">🎯 밀도 높아짐 (HDL &gt; LDL &gt; VLDL &gt; CM)</text>

  <!-- Bottom Left: Cholesterol Synthesis & Statin -->
  <rect x="16" y="178" width="430" height="94" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="26" y="186" width="224" height="20" rx="5" fill="#1d4ed8"/>
  <text x="138" y="200" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">콜레스테롤 합성 (27C = 전부 Acetyl-CoA)</text>

  <rect x="26" y="218" width="84" height="32" rx="6" fill="#ffffff" stroke="#2563eb"/>
  <text x="68" y="238" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">HMG-CoA</text>

  <line x1="110" y1="234" x2="294" y2="234" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc12-s)"/>
  <rect x="122" y="213" width="160" height="20" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="202" y="227" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">💊 Statin ✕ 경쟁적 억제!</text>
  <text x="202" y="249" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">HMG-CoA 환원효소 (2 NADPH · ER)</text>

  <rect x="298" y="218" width="136" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="366" y="238" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Mevalonate → Chol</text>

  <text x="26" y="266" font-size="10" font-weight="700" fill="#475569">스테로이드 골격 = 6탄소 고리 3개 + 5탄소 고리 1개</text>

  <!-- Bottom Right: FH -->
  <rect x="458" y="178" width="286" height="94" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="468" y="186" width="222" height="20" rx="5" fill="#dc2626"/>
  <text x="579" y="200" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">🎯 가족성 고콜레스테롤혈증 (FH · 2형)</text>
  <text x="470" y="226" font-size="12.5" font-weight="800" fill="#991b1b">원인 = LDL 수용체 (LDLR) 결핍!</text>
  <text x="470" y="246" font-size="11" font-weight="700" fill="#334155">혈중 LDL 제거 불가 → 조기 죽상동맥경화</text>
  <text x="470" y="263" font-size="10.5" font-weight="700" fill="#dc2626">(HDL 수용체 결핍·ApoE 과생성 X!)</text>
</svg>`
  },

  "bc-13": {
    title: "PRPP → 퓨린(IMP→AMP/GMP) vs 피리미딘(OMP) & 분해 질환 3대장",
    focus: "🎯 여기 집중! IMP→AMP(Asp+GTP) / GMP(Gln+ATP) 서로 반대! ADA→SCID, XO→통풍(Allopurinol), HGPRT→Lesch-Nyhan!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc13-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc13-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Left/Center: Synthesis from PRPP -->
  <rect x="16" y="14" width="464" height="258" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="26" y="22" width="444" height="24" rx="7" fill="#1e293b"/>
  <text x="248" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">뉴클레오타이드 신생합성 (공통 중간체 = PRPP)</text>

  <!-- PRPP Hub -->
  <rect x="26" y="114" width="74" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="63" y="138" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400e">PRPP</text>
  <text x="63" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">공통 출발점</text>

  <!-- Upper Branch: Purine -->
  <path d="M 100 128 L 130 96" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-bc13-b)"/>
  <rect x="134" y="54" width="336" height="92" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="146" y="72" font-size="11.5" font-weight="800" fill="#1d4ed8">① 퓨린 합성 (PRPP 위에 고리 조립 → IMP)</text>

  <rect x="146" y="84" width="56" height="44" rx="8" fill="#1d4ed8"/>
  <text x="174" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">IMP</text>

  <line x1="202" y1="96" x2="230" y2="88" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc13-b)"/>
  <line x1="202" y1="116" x2="230" y2="124" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc13-b)"/>

  <rect x="234" y="76" width="224" height="28" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="346" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">AMP ← <tspan fill="#dc2626">Aspartate</tspan> + <tspan fill="#16a34a">GTP</tspan> (A-A!)</text>

  <rect x="234" y="110" width="224" height="28" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="346" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">GMP ← <tspan fill="#dc2626">Glutamine</tspan> + <tspan fill="#16a34a">ATP</tspan> (G-G!)</text>

  <!-- Lower Branch: Pyrimidine -->
  <path d="M 100 154 L 130 184" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc13-g)"/>
  <rect x="134" y="156" width="336" height="66" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="146" y="174" font-size="11.5" font-weight="800" fill="#15803d">② 피리미딘 합성 (고리 먼저 → PRPP 결합!)</text>
  <text x="146" y="195" font-size="11.5" font-weight="700" fill="#1e293b">Carbamoyl-P + Asp → <tspan fill="#16a34a" font-weight="800">Orotate</tspan> (+PRPP) → <tspan fill="#dc2626" font-weight="800">OMP</tspan></text>
  <text x="146" y="213" font-size="11" font-weight="700" fill="#475569">→ UMP → CTP / dTMP (RNA만 Uracil!)</text>

  <!-- Bottom Anticancer Chips -->
  <rect x="26" y="230" width="214" height="32" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="133" y="250" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">💊 MTX = DHFR 억제</text>

  <rect x="250" y="230" width="220" height="32" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="360" y="250" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">💊 5-FU = Thymidylate synthase ✕</text>

  <!-- Right Panel: Degradation & Salvage Diseases -->
  <rect x="492" y="14" width="252" height="258" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="502" y="22" width="232" height="24" rx="7" fill="#dc2626"/>
  <text x="618" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🎯 퓨린 분해 · 회수 질환 3대장</text>

  <rect x="502" y="56" width="232" height="60" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="514" y="74" font-size="12" font-weight="800" fill="#6d28d9">① ADA 결핍 → SCID</text>
  <text x="514" y="91" font-size="10.5" font-weight="700" fill="#334155">dATP 축적 → T/B 림프구 사멸</text>
  <text x="514" y="107" font-size="10.5" font-weight="700" fill="#7c3aed">(중증복합면역결핍증)</text>

  <rect x="502" y="124" width="232" height="64" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>
  <text x="514" y="142" font-size="12" font-weight="800" fill="#dc2626">② Xanthine Oxidase → 통풍</text>
  <text x="514" y="159" font-size="10.5" font-weight="700" fill="#334155">요산(Uric acid) 결정 관절 침착</text>
  <text x="514" y="177" font-size="11" font-weight="800" fill="#15803d">💊 치료: Allopurinol (XO 억제!)</text>

  <rect x="502" y="196" width="232" height="64" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="514" y="214" font-size="12" font-weight="800" fill="#b45309">③ HGPRT 결핍 → Lesch-Nyhan</text>
  <text x="514" y="231" font-size="10.5" font-weight="700" fill="#334155">X-연관 열성 (회수경로 고장)</text>
  <text x="514" y="248" font-size="10.5" font-weight="700" fill="#dc2626">요산 과다 + 자해 행동!</text>
</svg>`
  },

  "bc-14": {
    title: "복제분기점 5대 효소 & 센트럴 도그마(Operon·Splicing·번역)",
    focus: "🎯 여기 집중! 프라이머는 복제 전용(전사 X)! 원핵 Operon, 진핵 Splicing(Intron 제거·Exon 연결), 번역 첫 AUG~종결코돈!",
    svg: `<svg viewBox="0 0 760 285" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc14-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc14-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top: DNA Replication Fork -->
  <rect x="16" y="14" width="728" height="128" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="26" y="21" width="268" height="21" rx="6" fill="#1d4ed8"/>
  <text x="160" y="35" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">DNA 복제분기점 5대 효소 (5'→3' 합성)</text>

  <rect x="520" y="21" width="214" height="21" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="627" y="35" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">🎯 NER 결함 → 색소성건피증!</text>

  <!-- Double helix left stem -->
  <line x1="36" y1="86" x2="210" y2="86" stroke="#1e3a8a" stroke-width="3.2"/>
  <line x1="36" y1="96" x2="210" y2="96" stroke="#1e3a8a" stroke-width="3.2"/>

  <!-- Fork branches -->
  <line x1="210" y1="86" x2="540" y2="62" stroke="#1e3a8a" stroke-width="2.6"/>
  <line x1="210" y1="96" x2="540" y2="122" stroke="#1e3a8a" stroke-width="2.6"/>

  <!-- 1. Topoisomerase -->
  <rect x="44" y="54" width="132" height="26" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="110" y="71" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">① Topoisomerase</text>
  <text x="110" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">초나선 완화 (Etoposide ✕)</text>

  <!-- 2. Helicase -->
  <polygon points="196,91 224,74 224,108" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
  <text x="214" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">② Helicase(풀기)</text>

  <!-- 3. Primase & 4. DNA Pol (Leading) -->
  <line x1="510" y1="74" x2="270" y2="86" stroke="#2563eb" stroke-width="3" marker-end="url(#arr-bc14-b)"/>
  <rect x="488" y="69" width="32" height="10" rx="3" fill="#16a34a"/>
  <text x="336" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">④ DNA Pol (5'→3' 신장 · 3'→5' 교정)</text>
  <text x="504" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">③ Primase(RNA)</text>

  <!-- 5. Okazaki & Ligase (Lagging) -->
  <line x1="286" y1="100" x2="352" y2="105" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-bc14-b)"/>
  <line x1="378" y1="107" x2="452" y2="113" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-bc14-b)"/>
  <circle cx="365" cy="106" r="8" fill="#7c3aed"/>
  <text x="415" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6d28d9">⑤ DNA Ligase (오카자키 절편 연결)</text>

  <!-- Right mini box inside Top -->
  <rect x="554" y="52" width="180" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="644" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">복제 vs 전사 핵심</text>
  <text x="564" y="88" font-size="10.5" font-weight="800" fill="#dc2626">• 프라이머 = 복제만 필요!</text>
  <text x="564" y="105" font-size="10.5" font-weight="700" fill="#334155">• 공통: 주형 + 5'→3' 합성</text>
  <text x="564" y="122" font-size="10.5" font-weight="700" fill="#2563eb">• Telomerase: 말단 연장</text>

  <!-- Bottom: Central Dogma 3 Stages -->
  <!-- Stage 1: Transcription & Operon -->
  <rect x="16" y="152" width="228" height="120" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <rect x="26" y="160" width="154" height="20" rx="5" fill="#1d4ed8"/>
  <text x="103" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">① 전사 &amp; 원핵 Operon</text>
  <text x="26" y="198" font-size="11" font-weight="800" fill="#1e3a8a">• Operon = 원핵 전용!</text>
  <text x="26" y="215" font-size="10.5" font-weight="700" fill="#334155">lac 활성: <tspan fill="#16a34a">Glc↓(cAMP↑) + Lac↑</tspan></text>
  <text x="26" y="232" font-size="10.5" font-weight="700" fill="#334155">Promoter: TATA(진핵)/Pribnow</text>
  <text x="26" y="249" font-size="10.5" font-weight="800" fill="#dc2626">💊 Rifampicin: 세균 RNA pol ✕</text>
  <text x="26" y="264" font-size="10" font-weight="600" fill="#64748b">종결: Rho(ρ) | 조절: Histone</text>

  <line x1="244" y1="212" x2="262" y2="212" stroke="#475569" stroke-width="2" marker-end="url(#arr-bc14-s)"/>

  <!-- Stage 2: Splicing & ncRNA -->
  <rect x="266" y="152" width="228" height="120" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/>
  <rect x="276" y="160" width="160" height="20" rx="5" fill="#7c3aed"/>
  <text x="356" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">② 진핵 Splicing &amp; ncRNA</text>

  <!-- Exon/Intron mini visual -->
  <rect x="276" y="188" width="44" height="18" rx="4" fill="#2563eb"/>
  <text x="298" y="201" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Exon</text>
  <rect x="322" y="188" width="52" height="18" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-dasharray="2 2"/>
  <text x="348" y="201" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">Intron ✕</text>
  <rect x="376" y="188" width="44" height="18" rx="4" fill="#2563eb"/>
  <text x="398" y="201" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">Exon</text>
  <text x="426" y="201" font-size="10" font-weight="800" fill="#6d28d9">(snRNA)</text>

  <text x="276" y="226" font-size="10.5" font-weight="800" fill="#1e293b">• <tspan fill="#7c3aed">miRNA</tspan>: 불완전 → 번역 억제</text>
  <text x="276" y="243" font-size="10.5" font-weight="800" fill="#1e293b">• <tspan fill="#dc2626">siRNA</tspan>: 완전 일치 → mRNA 절단</text>
  <text x="276" y="261" font-size="10" font-weight="700" fill="#475569">mRNA 분리 = oligo-dT (poly-A)</text>

  <line x1="494" y1="212" x2="512" y2="212" stroke="#475569" stroke-width="2" marker-end="url(#arr-bc14-s)"/>

  <!-- Stage 3: Translation & Antibiotics -->
  <rect x="516" y="152" width="228" height="120" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="526" y="160" width="164" height="20" rx="5" fill="#15803d"/>
  <text x="608" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">③ 번역(리보솜) &amp; 항생제</text>
  <text x="526" y="198" font-size="10.5" font-weight="800" fill="#166534">🎯 첫 AUG → 3글자씩 → 종결 스톱!</text>
  <text x="526" y="214" font-size="10" font-weight="700" fill="#334155">(종결 UAA·UAG·UGA는 미포함)</text>
  <text x="526" y="232" font-size="10.5" font-weight="800" fill="#dc2626">💊 Tetracycline: 30S A-site 차단</text>
  <text x="526" y="248" font-size="10" font-weight="700" fill="#334155">Chloramphenicol(50S) · Puromycin</text>
  <text x="526" y="264" font-size="10" font-weight="700" fill="#1d4ed8">낭포성섬유증 = CFTR Cl⁻ 채널!</text>
</svg>`
  }
};
