window.DIAGRAMS_BC = {
  "bc-01": {
    title: "해당과정(Glycolysis) 10단계 효소·입출력 & 혐기적 갈림길",
    focus: "🎯 여기 집중! 앞 2명(HK·PFK-1) -2 ATP 소비 → GAPDH(+2 Pi, +2 NADH) → Enolase(-2 H₂O) → 뒤 2명(PGK·PK) +4 ATP 생성 = 알짜 +2 ATP!",
    svg: `<svg viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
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
    <marker id="arr-bc01-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="370" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="10" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">세포질 · 알짜 +2 ATP (소비 2 / 생성 4) · +2 NADH · 가인산분해 X</text>

  <rect x="472" y="10" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="14" width="66" height="18" rx="9" fill="#4f46e5"/>
  <text x="513" y="26.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ 효소</text>
  <rect x="554" y="14" width="108" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="608" y="26.5" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">🔴 소모 / 투입</text>
  <rect x="670" y="14" width="108" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="724" y="26.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🟢 생성 / 방출</text>

  <!-- ROW 1: Investment Phase (-2 ATP) -->
  <rect x="14" y="44" width="772" height="104" rx="10" fill="#fff5f5" stroke="#fecaca" stroke-width="1.3"/>
  <rect x="22" y="50" width="182" height="19" rx="5" fill="#dc2626"/>
  <text x="113" y="63" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">투자 단계: 앞 2명 Kinase (-2 ATP)</text>

  <!-- Glucose -->
  <rect x="22" y="84" width="66" height="34" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
  <text x="55" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Glucose</text>
  <text x="55" y="113" text-anchor="middle" font-size="9.5" fill="#64748b">6탄당</text>

  <!-- Arrow 1: HK/GK -->
  <line x1="88" y1="101" x2="188" y2="101" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-bc01-r)"/>
  <rect x="94" y="75" width="88" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="138" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ HK / GK</text>
  <rect x="94" y="107" width="88" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="138" y="119.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">-1 ATP (비가역)</text>

  <!-- G6P -->
  <rect x="192" y="86" width="44" height="30" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="214" y="105" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">G6P</text>

  <!-- Arrow 2: Isomerase -->
  <line x1="236" y1="101" x2="268" y2="101" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc01-s)"/>

  <!-- F6P -->
  <rect x="272" y="86" width="44" height="30" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="294" y="105" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">F6P</text>

  <!-- Arrow 3: PFK-1 -->
  <line x1="316" y1="101" x2="482" y2="101" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-bc01-r)"/>
  <rect x="326" y="71" width="146" height="22" rx="11" fill="#4338ca" stroke="#f59e0b" stroke-width="2"/>
  <text x="399" y="85.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fef08a">⚡ PFK-1 ★속도결정</text>
  <rect x="344" y="107" width="110" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="399" y="119.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">-1 ATP (비가역·사량체)</text>
  <text x="399" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">활성: F2,6BP·AMP / 억제: ATP·Citrate</text>

  <!-- F1,6BP -->
  <rect x="486" y="84" width="62" height="34" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
  <text x="517" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">F1,6BP</text>
  <text x="517" y="113" text-anchor="middle" font-size="9.5" fill="#64748b">6탄당</text>

  <!-- Arrow 4: Aldolase -->
  <line x1="548" y1="101" x2="674" y2="101" stroke="#475569" stroke-width="1.8" marker-end="url(#arr-bc01-s)"/>
  <rect x="560" y="75" width="102" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="611" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ Aldolase</text>
  <rect x="562" y="107" width="98" height="18" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <text x="611" y="119.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">분열 ×2 (3탄당)</text>

  <!-- 2x G3P -->
  <rect x="678" y="84" width="96" height="34" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="726" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">2× G3P</text>
  <text x="726" y="113" text-anchor="middle" font-size="9.5" fill="#3b82f6">(DHAP↔G3P)</text>

  <!-- Connector down from 2x G3P to Row 2 -->
  <path d="M 726 118 L 726 154 L 54 154 L 54 162" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-bc01-s)"/>

  <!-- ROW 2: Payoff Phase (+4 ATP, +2 NADH) -->
  <rect x="14" y="162" width="772" height="112" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
  <rect x="22" y="168" width="234" height="19" rx="5" fill="#16a34a"/>
  <text x="139" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">회수 단계: 뒤 2명 Kinase (+4 ATP, +2 NADH)</text>

  <!-- 2x G3P start -->
  <rect x="22" y="204" width="60" height="34" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="52" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">2× G3P</text>
  <text x="52" y="232" text-anchor="middle" font-size="9" fill="#3b82f6">×2 진행</text>

  <!-- Arrow 5: GAPDH -->
  <line x1="82" y1="221" x2="188" y2="221" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc01-g)"/>
  <rect x="93" y="195" width="84" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="135" y="208" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ GAPDH</text>
  <rect x="85" y="227" width="44" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="107" y="239.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">+2 Pi</text>
  <rect x="132" y="227" width="54" height="18" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.1"/>
  <text x="159" y="239.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">+2 NADH</text>

  <!-- 1,3-BPG -->
  <rect x="192" y="204" width="62" height="34" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="223" y="225" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">1,3-BPG</text>

  <!-- Arrow 6: PGK -->
  <line x1="254" y1="221" x2="338" y2="221" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc01-g)"/>
  <rect x="262" y="195" width="68" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="296" y="208" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ PGK</text>
  <rect x="264" y="227" width="64" height="18" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="296" y="239.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">+2 ATP</text>
  <text x="296" y="259" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">기질수준 인산화</text>

  <!-- 3-PG -> 2-PG -->
  <rect x="342" y="204" width="68" height="34" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="376" y="219" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">3-PG</text>
  <text x="376" y="232" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">→ 2-PG</text>

  <!-- Arrow 7: Enolase -->
  <line x1="410" y1="221" x2="504" y2="221" stroke="#d97706" stroke-width="2" marker-end="url(#arr-bc01-s)"/>
  <rect x="417" y="195" width="80" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="457" y="208" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ Enolase</text>
  <rect x="415" y="227" width="84" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="457" y="239.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">-2 H₂O (탈수)</text>
  <text x="457" y="259" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">고에너지 PEP 생성</text>

  <!-- PEP -->
  <rect x="508" y="204" width="44" height="34" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="530" y="225" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">PEP</text>

  <!-- Arrow 8: PK -->
  <line x1="552" y1="221" x2="682" y2="221" stroke="#16a34a" stroke-width="2.4" marker-end="url(#arr-bc01-g)"/>
  <rect x="566" y="194" width="102" height="20" rx="10" fill="#4338ca" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="617" y="207.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ PK (비가역)</text>
  <rect x="564" y="227" width="106" height="18" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="617" y="239.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">+2 ATP (기질수준)</text>
  <text x="617" y="261" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">결핍→적혈구 용혈! (F1,6BP↑ / Acetyl-CoA✕)</text>

  <!-- 2 Pyruvate -->
  <rect x="686" y="202" width="90" height="38" rx="8" fill="#1e293b"/>
  <text x="731" y="219" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">2 Pyruvate</text>
  <text x="731" y="233" text-anchor="middle" font-size="9.5" fill="#cbd5e1">피루브산 (3C)</text>

  <!-- ROW 3 Left: Anaerobic Fork -->
  <rect x="14" y="282" width="530" height="78" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.4"/>
  <rect x="22" y="288" width="196" height="18" rx="5" fill="#7c3aed"/>
  <text x="120" y="300.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">혐기적 갈림길 (Pyruvate → NAD⁺ 재생)</text>

  <!-- Muscle Lactate -->
  <text x="26" y="324" font-size="10.5" font-weight="800" fill="#334155">근육:</text>
  <rect x="60" y="311" width="60" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="90" y="324" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ LDH</text>
  <rect x="125" y="311" width="106" height="19" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="178" y="324" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">-NADH → +NAD⁺</text>
  <line x1="234" y1="320.5" x2="256" y2="320.5" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#arr-bc01-p)"/>
  <rect x="260" y="310" width="96" height="21" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
  <text x="308" y="324" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">젖산 (Lactate)</text>

  <!-- Yeast Ethanol -->
  <text x="26" y="348" font-size="10.5" font-weight="800" fill="#334155">효모:</text>
  <rect x="60" y="335" width="88" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="104" y="348" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ PDC (TPP)</text>
  <rect x="152" y="335" width="64" height="19" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="184" y="348" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">+CO₂ 방출</text>
  <line x1="219" y1="344.5" x2="236" y2="344.5" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-bc01-p)"/>
  <rect x="240" y="335" width="62" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="271" y="348" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ ADH</text>
  <rect x="306" y="335" width="96" height="19" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="354" y="348" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">-NADH → +NAD⁺</text>
  <line x1="405" y1="344.5" x2="424" y2="344.5" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#arr-bc01-p)"/>
  <rect x="428" y="334" width="106" height="21" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="481" y="348" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">에탄올 (Ethanol)</text>

  <!-- ROW 3 Right: Warburg & Disaccharides -->
  <rect x="554" y="282" width="232" height="78" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="564" y="301" font-size="10.5" font-weight="800" fill="#b45309">🎯 Warburg: 암세포 호기성 해당↑</text>
  <text x="564" y="320" font-size="10" font-weight="700" fill="#334155">• Maltose(α-1,4 O) vs Cellobiose(β-1,4 X)</text>
  <text x="564" y="337" font-size="10" font-weight="700" fill="#334155">• 적혈구 GLUT = 촉진확산</text>
  <text x="564" y="352" font-size="9.5" font-weight="800" fill="#dc2626">• Gluconokinase ✕ / 가인산분해 ✕</text>
</svg>`
  },
  "bc-02": {
    title: "PDH 복합체(E1·E2·E3) & TCA 8단계 효소·입출력 시계",
    focus: "🎯 여기 집중! PDH(1·2·3·5에 리포산) → TCA 8효소(IDH ★속도결정, SDH 내막·Malonate✕) → 1회전당 +3 NADH, +1 FADH₂, +1 GTP, +2 CO₂!",
    svg: `<svg viewBox="0 0 800 375" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc02-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-bc02-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="375" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="8" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">미토콘드리아 기질 · 1 Acetyl-CoA → +3 NADH, +1 FADH₂, +1 GTP, +2 CO₂</text>

  <rect x="472" y="8" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="12" width="66" height="18" rx="9" fill="#4f46e5"/>
  <text x="513" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ 효소</text>
  <rect x="554" y="12" width="108" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="608" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">🔴 소모 / 투입</text>
  <rect x="670" y="12" width="108" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="724" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🟢 생성 / 방출</text>

  <!-- LEFT TOP: PDH Complex -->
  <rect x="14" y="42" width="198" height="232" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="22" y="49" width="182" height="20" rx="6" fill="#d97706"/>
  <text x="113" y="62.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">PDH 복합체 (비가역 · 미토 기질)</text>

  <!-- Pyruvate + Inputs -->
  <rect x="24" y="75" width="90" height="24" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="69" y="91" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Pyruvate (3C)</text>
  <rect x="118" y="75" width="86" height="24" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="161" y="90.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">+CoA · +NAD⁺</text>

  <!-- Arrow + Enzyme E1 E2 E3 -->
  <line x1="69" y1="99" x2="69" y2="162" stroke="#d97706" stroke-width="2.2" marker-end="url(#arr-bc02-o)"/>
  <rect x="22" y="106" width="182" height="50" rx="8" fill="#4f46e5"/>
  <text x="113" y="120" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">⚡ PDH: "1·2·3·5에 리포산"</text>
  <text x="113" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">E1(TPP·B₁) · E2(Lipoate, CoA·B₅)</text>
  <text x="113" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="#e0e7ff">E3(FAD·B₂, NAD⁺·B₃)</text>

  <!-- Acetyl-CoA + Outputs -->
  <rect x="22" y="164" width="96" height="26" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="70" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Acetyl-CoA(2C)</text>
  <rect x="122" y="162" width="82" height="14" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="163" y="172" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">💨 +CO₂ 방출</text>
  <rect x="122" y="178" width="82" height="14" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="163" y="188" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ +1 NADH</text>

  <!-- PDH Regulation & Traps -->
  <rect x="22" y="198" width="182" height="68" rx="7" fill="#ffffff" stroke="#fcd34d" stroke-width="1.1"/>
  <text x="28" y="213" font-size="9.5" font-weight="800" fill="#dc2626">• As/Hg → Lipoate(-SH) 억제!</text>
  <text x="28" y="227" font-size="9.5" font-weight="700" fill="#b45309">• Vit B₁ 결핍(TPP↓) → 젖산 축적</text>
  <text x="28" y="242" font-size="9" font-weight="700" fill="#334155">• Kinase(인산화·✕) vs</text>
  <text x="35" y="255" font-size="9" font-weight="700" fill="#15803d">Phosphatase(탈인산화·활성○)</text>

  <!-- LEFT BOTTOM: Amino Acid Entry -->
  <rect x="14" y="280" width="198" height="86" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
  <text x="113" y="297" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">🎯 아미노산 TCA 진입 4종</text>
  <text x="22" y="314" font-size="9.5" font-weight="700" fill="#0f172a">• α-KG <tspan font-weight="500" fill="#475569">(Glu·Gln·Pro·Arg·His)</tspan></text>
  <text x="22" y="329" font-size="9.5" font-weight="700" fill="#0f172a">• Succinyl-CoA <tspan font-weight="500" fill="#475569">(Ile·Val·Met·Thr)</tspan></text>
  <text x="22" y="344" font-size="9.5" font-weight="800" fill="#dc2626">• Fumarate <tspan font-weight="500" fill="#475569">(Phe·Tyr·요소연결)</tspan></text>
  <text x="22" y="359" font-size="9.5" font-weight="700" fill="#0f172a">• OAA <tspan font-weight="500" fill="#475569">(Asp·Asn)</tspan></text>

  <!-- CENTER: TCA 8-Step Clock -->
  <rect x="220" y="42" width="406" height="324" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>

  <!-- Acetyl-CoA Entry Arrow into TCA Step 1 -->
  <path d="M 212 177 L 228 177 L 228 60 L 368 60" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arr-bc02-o)"/>

  <!-- Clock Ring -->
  <circle cx="423" cy="204" r="98" fill="none" stroke="#dbeafe" stroke-width="12"/>
  <circle cx="423" cy="204" r="98" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>

  <!-- Clock Center Summary -->
  <text x="423" y="180" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">TCA 8단계 회로</text>
  <rect x="355" y="187" width="136" height="19" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="423" y="200" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">시-아-이-알-석-석-푸-말-옥</text>
  <rect x="351" y="212" width="144" height="32" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="423" y="225" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">1회전 알짜 산출:</text>
  <text x="423" y="238" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">3 NADH · 1 FADH₂ · 1 GTP · 2 CO₂</text>

  <!-- 12:00 Citrate -->
  <rect x="375" y="48" width="96" height="24" rx="7" fill="#1e3a8a"/>
  <text x="423" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Citrate (6C)</text>

  <!-- Step 1 (11:00): Citrate synthase -->
  <rect x="234" y="64" width="118" height="30" rx="6" fill="#4f46e5"/>
  <text x="293" y="76.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">① Citrate synthase</text>
  <text x="293" y="89" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fecaca">🔴 -CoA 방출</text>

  <!-- Step 2 (1:00): Aconitase -->
  <rect x="488" y="54" width="126" height="30" rx="6" fill="#4f46e5"/>
  <text x="551" y="66.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">② Aconitase</text>
  <text x="551" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fde68a">-H₂O / +H₂O (이성질화)</text>

  <!-- 2:00 Isocitrate -->
  <rect x="492" y="92" width="84" height="23" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="534" y="107" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Isocitrate</text>

  <!-- Step 3 (2:45): IDH ★ -->
  <rect x="506" y="122" width="114" height="38" rx="6" fill="#4338ca" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="563" y="135" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fef08a">③ IDH ★속도결정</text>
  <rect x="513" y="140" width="100" height="15" rx="4" fill="#dcfce7"/>
  <text x="563" y="150.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">🟢 +CO₂ · +NADH</text>

  <!-- 3:30 α-KG -->
  <rect x="508" y="168" width="76" height="23" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="546" y="183" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">α-KG (5C)</text>

  <!-- Step 4 (4:30): α-KGDH -->
  <rect x="494" y="199" width="126" height="44" rx="6" fill="#4f46e5"/>
  <text x="557" y="211.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">④ α-KGDH</text>
  <text x="557" y="222.5" text-anchor="middle" font-size="8" font-weight="700" fill="#fde68a">(1·2·3·5+리포산)</text>
  <rect x="502" y="225.5" width="110" height="14.5" rx="4" fill="#dcfce7"/>
  <text x="557" y="235.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">🟢 +CO₂ · +NADH</text>

  <!-- 5:00 Succinyl-CoA -->
  <rect x="478" y="250" width="96" height="23" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="526" y="265" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Succinyl-CoA</text>

  <!-- Step 5 (5:30): Succinyl-CoA synthetase -->
  <rect x="472" y="281" width="144" height="36" rx="6" fill="#4f46e5"/>
  <text x="544" y="293.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⑤ Succinyl-CoA syn.</text>
  <rect x="478" y="298" width="64" height="15" rx="4" fill="#dcfce7"/>
  <text x="510" y="308.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">🟢 +GTP</text>
  <rect x="546" y="298" width="64" height="15" rx="4" fill="#fee2e2"/>
  <text x="578" y="308.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔴 -CoA</text>

  <!-- 6:00 Succinate -->
  <rect x="377" y="330" width="92" height="24" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="423" y="346" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Succinate (4C)</text>

  <!-- Step 6 (7:00): SDH -->
  <rect x="228" y="292" width="136" height="44" rx="6" fill="#991b1b" stroke="#dc2626" stroke-width="1.4"/>
  <text x="296" y="305" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⑥ SDH (유일 내막효소)</text>
  <text x="296" y="316" text-anchor="middle" font-size="8" font-weight="700" fill="#fecaca">Malonate 경쟁적 저해✕</text>
  <rect x="248" y="319" width="96" height="14.5" rx="4" fill="#dcfce7"/>
  <text x="296" y="329" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">🟢 +FADH₂ 생성</text>

  <!-- 8:00 Fumarate -->
  <rect x="268" y="256" width="84" height="23" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="310" y="271" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">Fumarate</text>

  <!-- Step 7 (8:45): Fumarase -->
  <rect x="228" y="210" width="110" height="34" rx="6" fill="#4f46e5"/>
  <text x="283" y="222.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⑦ Fumarase</text>
  <rect x="236" y="226.5" width="94" height="14.5" rx="4" fill="#fee2e2"/>
  <text x="283" y="236.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔴 +H₂O 투입(수화)</text>

  <!-- 9:30 Malate -->
  <rect x="266" y="176" width="76" height="23" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="304" y="191" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Malate</text>

  <!-- Step 8 (10:15): MDH -->
  <rect x="228" y="132" width="104" height="34" rx="6" fill="#4f46e5"/>
  <text x="280" y="144.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⑧ MDH</text>
  <rect x="238" y="148.5" width="84" height="14.5" rx="4" fill="#dcfce7"/>
  <text x="280" y="158.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">🟢 +NADH 생성</text>

  <!-- 10:45 OAA -->
  <rect x="278" y="102" width="76" height="23" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="316" y="117" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">OAA (4C)</text>

  <!-- RIGHT: Accelerator vs Brake -->
  <rect x="634" y="42" width="152" height="132" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="642" y="49" width="136" height="20" rx="6" fill="#16a34a"/>
  <text x="710" y="62.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🟢 초록 액셀 (촉진)</text>
  <text x="644" y="88" font-size="11" font-weight="800" fill="#166534">• ADP ↑ (저에너지)</text>
  <text x="644" y="108" font-size="11" font-weight="800" fill="#166534">• NAD⁺ ↑</text>
  <text x="652" y="122" font-size="9.5" font-weight="600" fill="#15803d">(NADH/NAD⁺ 비율↓)</text>
  <text x="644" y="142" font-size="11" font-weight="800" fill="#166534">• Ca²⁺ ↑ (근수축)</text>
  <text x="644" y="162" font-size="10.5" font-weight="700" fill="#15803d">• Succinate</text>

  <rect x="634" y="182" width="152" height="136" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="642" y="189" width="136" height="20" rx="6" fill="#dc2626"/>
  <text x="710" y="202.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🔴 빨강 브레이크 (억제)</text>
  <text x="644" y="228" font-size="11" font-weight="800" fill="#991b1b">• ATP ↑ · NADH ↑</text>
  <text x="652" y="242" font-size="9.5" font-weight="600" fill="#b91c1c">(고에너지 상태)</text>
  <text x="644" y="262" font-size="11" font-weight="800" fill="#991b1b">• Citrate 축적</text>
  <text x="644" y="284" font-size="10.5" font-weight="800" fill="#dc2626">• Malonate</text>
  <text x="652" y="298" font-size="9.5" font-weight="700" fill="#991b1b">(SDH 경쟁적 저해✕)</text>

  <rect x="634" y="326" width="152" height="40" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="710" y="343" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">🎯 함정 주의!</text>
  <text x="710" y="358" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Acetoacetate = 케톤체!</text>
</svg>`
  },
  "bc-03": {
    title: "글리코겐 합성·분해 효소·입출력 & 당원병 4대장",
    focus: "🎯 여기 집중! 합성(-UTP, +PPi, Glycogen synthase) vs 분해(+Pi 가인산분해, Glycogen phosphorylase, G6Pase +Pi 방출)! AC 차단→저혈당!",
    svg: `<svg viewBox="0 0 800 365" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc03-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="arr-bc03-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="365" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="8" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">간(혈당 유지) · 골격근(자체 에너지) | 인슐린(합성) vs 글루카곤(분해)</text>

  <rect x="472" y="8" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="12" width="66" height="18" rx="9" fill="#4f46e5"/>
  <text x="513" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ 효소</text>
  <rect x="554" y="12" width="108" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="608" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">🔴 소모 / 투입</text>
  <rect x="670" y="12" width="108" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="724" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🟢 생성 / 방출</text>

  <!-- LEFT TOP: Synthesis (Glycogenesis) -->
  <rect x="14" y="42" width="504" height="114" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="22" y="48" width="218" height="19" rx="5" fill="#16a34a"/>
  <text x="131" y="61" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">⬆ 합성 (식후 · 인슐린 → 탈인산화 활성)</text>
  <text x="248" y="61" font-size="9.5" font-weight="700" fill="#15803d">보조인자 Mg²⁺</text>

  <!-- Synth Row 1: G6P -> G1P -> UDP-Glc -->
  <rect x="22" y="79" width="44" height="24" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="44" y="95" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">G6P</text>

  <line x1="66" y1="91" x2="200" y2="91" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc03-g)"/>
  <rect x="70" y="72" width="126" height="17" rx="8.5" fill="#4f46e5"/>
  <text x="133" y="83.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Phosphoglucomutase(Mg²⁺)</text>

  <rect x="204" y="79" width="42" height="24" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="225" y="95" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">G1P</text>

  <line x1="246" y1="91" x2="432" y2="91" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc03-g)"/>
  <rect x="258" y="71" width="162" height="17" rx="8.5" fill="#4f46e5"/>
  <text x="339" y="82.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ UDP-Glc pyrophosphorylase</text>
  <rect x="266" y="95" width="58" height="16" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="295" y="106" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -UTP</text>
  <rect x="330" y="95" width="76" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="368" y="106" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">+PPi 방출</text>

  <rect x="436" y="79" width="74" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="473" y="95" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">UDP-Glc</text>

  <!-- Synth Row 2: UDP-Glc -> Glycogenin -> Synthase -> Branching -> Glycogen -->
  <rect x="22" y="122" width="106" height="22" rx="11" fill="#7c3aed"/>
  <text x="75" y="136.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Glycogenin(시발체)</text>

  <line x1="128" y1="133" x2="146" y2="133" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc03-g)"/>

  <rect x="150" y="118" width="154" height="31" rx="7" fill="#4f46e5"/>
  <text x="227" y="131" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Glycogen synthase (α-1,4)</text>
  <text x="227" y="144" text-anchor="middle" font-size="8.5" font-weight="800" fill="#bbf7d0">🟢 -UDP 방출 (사슬 연장)</text>

  <line x1="304" y1="133" x2="322" y2="133" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc03-g)"/>

  <rect x="326" y="122" width="108" height="22" rx="11" fill="#4f46e5"/>
  <text x="380" y="136.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Branching(α-1,6)</text>

  <line x1="434" y1="133" x2="450" y2="133" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc03-g)"/>

  <rect x="454" y="121" width="56" height="24" rx="6" fill="#166534"/>
  <text x="482" y="137" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">글리코겐</text>

  <!-- LEFT MIDDLE: Compact Branched Tree -->
  <rect x="14" y="162" width="504" height="66" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="24" y="178" font-size="10" font-weight="800" fill="#475569">글리코겐 분지 나무 구조</text>

  <!-- Main chain -->
  <line x1="68" y1="205" x2="440" y2="205" stroke="#3b82f6" stroke-width="3"/>
  <!-- Branch -->
  <line x1="184" y1="205" x2="224" y2="180" stroke="#f59e0b" stroke-width="2.8"/>
  <line x1="224" y1="180" x2="364" y2="180" stroke="#3b82f6" stroke-width="2.8"/>
  <!-- Glycogenin -->
  <circle cx="56" cy="205" r="15" fill="#7c3aed"/>
  <text x="56" y="208" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ffffff">Primer</text>
  <!-- Glucose circles -->
  <circle cx="104" cy="205" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="144" cy="205" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="184" cy="205" r="7.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <circle cx="244" cy="205" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="304" cy="205" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="364" cy="205" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="436" cy="205" r="7" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>
  <circle cx="224" cy="180" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="294" cy="180" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="364" cy="180" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>

  <text x="172" y="186" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">α-1,6 가지</text>
  <text x="304" y="222" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">α-1,4 직선 사슬</text>
  <text x="442" y="184" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">비환원말단(분해·합성)</text>

  <!-- LEFT BOTTOM: Breakdown (Glycogenolysis) -->
  <rect x="14" y="234" width="504" height="122" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="22" y="240" width="234" height="19" rx="5" fill="#dc2626"/>
  <text x="139" y="253" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">⬇ 분해 (금식 · 글루카곤/에피 → 인산화 활성)</text>
  <text x="264" y="253" font-size="10" font-weight="800" fill="#b91c1c">AC → cAMP → PKA</text>

  <!-- Breakdown Row 1: Glycogen -> G1P -->
  <rect x="22" y="268" width="56" height="24" rx="6" fill="#991b1b"/>
  <text x="50" y="284" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">글리코겐</text>

  <line x1="78" y1="280" x2="452" y2="280" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc03-r)"/>
  <rect x="88" y="262" width="212" height="17" rx="8.5" fill="#4f46e5"/>
  <text x="194" y="273.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Glycogen phosphorylase (α-1,4)</text>
  <rect x="306" y="262" width="136" height="17" rx="8.5" fill="#7c3aed"/>
  <text x="374" y="273.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Debranching (α-1,6)</text>
  <rect x="168" y="284" width="130" height="16" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="233" y="295" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 +Pi 투입 (가인산분해!)</text>

  <rect x="456" y="268" width="54" height="24" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>
  <text x="483" y="284" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">G1P</text>

  <!-- Breakdown Row 2: G1P -> G6P -> Free Glucose -->
  <rect x="22" y="306" width="40" height="22" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="42" y="320.5" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">G1P</text>

  <line x1="62" y1="317" x2="178" y2="317" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc03-r)"/>
  <rect x="66" y="302" width="108" height="16" rx="8" fill="#4f46e5"/>
  <text x="120" y="313" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff">⚡ Phosphoglucomutase</text>

  <rect x="182" y="306" width="42" height="22" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="203" y="320.5" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">G6P</text>

  <line x1="224" y1="317" x2="424" y2="317" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc03-r)"/>
  <rect x="234" y="301" width="124" height="17" rx="8.5" fill="#4f46e5"/>
  <text x="296" y="312.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ G6Pase (간·신장만)</text>
  <rect x="362" y="302" width="56" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="390" y="313" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">+Pi 방출</text>

  <rect x="428" y="305" width="82" height="24" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="469" y="321" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">유리 Glucose</text>

  <!-- Alert bar -->
  <rect x="22" y="333" width="488" height="18" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="266" y="345.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">🎯 Adenylate cyclase 비활성화 → cAMP 차단 → 글리코겐 분해 불가 → 저혈당!</text>

  <!-- RIGHT PANEL: 4 Major GSDs -->
  <rect x="528" y="42" width="258" height="314" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="538" y="50" width="238" height="24" rx="7" fill="#6d28d9"/>
  <text x="657" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🏥 당원병 (GSD) 4대장 고장 효소</text>

  <rect x="538" y="84" width="238" height="58" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="548" y="101" font-size="11.5" font-weight="800" fill="#dc2626">1형 Von Gierke (폰 기르케)</text>
  <rect x="548" y="106" width="114" height="15" rx="7.5" fill="#4f46e5"/>
  <text x="605" y="116.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ G6Pase 결핍</text>
  <text x="548" y="135" font-size="10" font-weight="600" fill="#334155">간비대 · 심한 공복저혈당 · 고요산혈증</text>

  <rect x="538" y="150" width="238" height="54" rx="8" fill="#ffffff" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="548" y="167" font-size="11.5" font-weight="800" fill="#b45309">2형 Pompe (폼페)</text>
  <rect x="548" y="172" width="166" height="15" rx="7.5" fill="#4f46e5"/>
  <text x="631" y="182.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ 리소좀 α-1,4-glucosidase 결핍</text>
  <text x="548" y="198" font-size="10" font-weight="600" fill="#334155">심비대 · 근력저하 (리소좀 축적)</text>

  <rect x="538" y="212" width="238" height="54" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="548" y="229" font-size="11.5" font-weight="800" fill="#1d4ed8">3형 Cori (코리)</text>
  <rect x="548" y="234" width="152" height="15" rx="7.5" fill="#4f46e5"/>
  <text x="624" y="244.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Debranching enzyme 결핍</text>
  <text x="548" y="260" font-size="10" font-weight="600" fill="#334155">α-1,6 가지 제거 불가 → 한계덱스트린</text>

  <rect x="538" y="274" width="238" height="52" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
  <text x="548" y="291" font-size="11.5" font-weight="800" fill="#15803d">5형 McArdle (맥카들)</text>
  <rect x="548" y="296" width="174" height="15" rx="7.5" fill="#4f46e5"/>
  <text x="635" y="306.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ 근육(Muscle) phosphorylase 결핍</text>
  <text x="548" y="321" font-size="10" font-weight="600" fill="#334155">운동 시 근육 경련 · 젖산 상승✕</text>

  <text x="657" y="346" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">⚠ 고셰병(Gaucher) = 스핑고지질 축적질환!</text>
</svg>`
  },
  "bc-04": {
    title: "포도당신생합성 4대 우회효소·양다리 대사 & HMP Shunt",
    focus: "🎯 여기 집중! 당신생합성 4효소(PC·PEPCK·F1,6BPase·G6Pase, -4 ATP/-2 GTP/-2 NADH) & HMP Shunt(G6PD·6PGD → +2 NADPH, +CO₂, Ribose-5-P)!",
    svg: `<svg viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc04-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="arr-bc04-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="370" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="8" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">포도당신생합성 (총 소모: -4 ATP, -2 GTP, -2 NADH) &amp; HMP Shunt</text>

  <rect x="472" y="8" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="12" width="66" height="18" rx="9" fill="#4f46e5"/>
  <text x="513" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ 효소</text>
  <rect x="554" y="12" width="108" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="608" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">🔴 소모 / 투입</text>
  <rect x="670" y="12" width="108" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="724" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🟢 생성 / 방출</text>

  <!-- LEFT TOP: Gluconeogenesis 4 Bypass Enzymes -->
  <rect x="14" y="42" width="434" height="192" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="22" y="49" width="418" height="20" rx="6" fill="#1e293b"/>
  <text x="231" y="62.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">포도당신생합성 4대 우회 효소 (글루카곤↑ · 총 -4 ATP, -2 GTP, -2 NADH)</text>

  <!-- Step 1: Pyruvate -> OAA (Mito) -->
  <rect x="22" y="77" width="66" height="24" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="55" y="93" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Pyruvate</text>
  <line x1="88" y1="89" x2="366" y2="89" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc04-s)"/>
  <rect x="96" y="75" width="160" height="18" rx="9" fill="#4f46e5"/>
  <text x="176" y="87" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ PC (미토·Biotin·Acetyl-CoA↑)</text>
  <rect x="262" y="75" width="96" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="310" y="87" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">-ATP · +CO₂</text>
  <rect x="370" y="77" width="70" height="24" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="405" y="93" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">OAA(미토)</text>

  <!-- Step 2: OAA -> PEP (Cytosol) -->
  <rect x="22" y="109" width="66" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="55" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">OAA</text>
  <line x1="88" y1="121" x2="366" y2="121" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc04-s)"/>
  <rect x="96" y="107" width="108" height="18" rx="9" fill="#4f46e5"/>
  <text x="150" y="119" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ PEPCK (세포질)</text>
  <rect x="208" y="107" width="52" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="234" y="119" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">-GTP</text>
  <rect x="264" y="107" width="94" height="18" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="311" y="119" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">+CO₂ 방출</text>
  <rect x="370" y="109" width="70" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="405" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">PEP → …</text>

  <!-- Step 3: F1,6BP -> F6P (Cytosol) -->
  <rect x="22" y="141" width="66" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="55" y="157" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">F1,6BP</text>
  <line x1="88" y1="153" x2="366" y2="153" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc04-s)"/>
  <rect x="96" y="139" width="128" height="18" rx="9" fill="#4f46e5"/>
  <text x="160" y="151" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ F1,6BPase (세포질)</text>
  <rect x="228" y="139" width="52" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="254" y="151" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">-H₂O</text>
  <rect x="284" y="139" width="74" height="18" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="321" y="151" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">+Pi 방출</text>
  <rect x="370" y="141" width="70" height="24" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="405" y="157" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">F6P→G6P</text>

  <!-- Step 4: G6P -> Glucose (ER) -->
  <rect x="22" y="173" width="66" height="24" rx="6" fill="#faf5ff" stroke="#a855f7" stroke-width="1.3"/>
  <text x="55" y="189" text-anchor="middle" font-size="10" font-weight="800" fill="#6b21a8">G6P</text>
  <line x1="88" y1="185" x2="366" y2="185" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc04-s)"/>
  <rect x="96" y="171" width="142" height="18" rx="9" fill="#7c3aed"/>
  <text x="167" y="183" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ G6Pase (소포체 ER!)</text>
  <rect x="246" y="171" width="90" height="18" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="291" y="183" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">+Pi 방출</text>
  <rect x="370" y="173" width="70" height="24" rx="6" fill="#166534"/>
  <text x="405" y="189" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Glucose</text>

  <text x="231" y="213" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">※ 나머지 7개 가역 효소(Enolase 등)는 해당과정과 공통</text>
  <text x="231" y="227" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">❌ 전구체 불가: Acetate(Acetyl-CoA), 짝수 지방산!</text>

  <!-- LEFT BOTTOM: 3-Compartment Double-Track Metabolism -->
  <rect x="14" y="242" width="434" height="118" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="231" y="259" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">🏠 세포 3구획 양다리 대사 3형제 (장소 암기!)</text>

  <!-- Headers -->
  <rect x="96" y="265" width="110" height="17" rx="4" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="151" y="277" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e">미토콘드리아</text>
  <rect x="212" y="265" width="124" height="17" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="274" y="277" text-anchor="middle" font-size="9" font-weight="800" fill="#1d4ed8">세포질 (Cytosol)</text>
  <rect x="342" y="265" width="98" height="17" rx="4" fill="#f3e8ff" stroke="#a855f7"/>
  <text x="391" y="277" text-anchor="middle" font-size="9" font-weight="800" fill="#7e22ce">소포체 (ER)</text>

  <!-- Row 1 -->
  <text x="22" y="299" font-size="9.5" font-weight="800" fill="#0f172a">① 당신생</text>
  <rect x="96" y="286" width="110" height="19" rx="4" fill="#ffffff" stroke="#fcd34d"/>
  <text x="151" y="299" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">PC (Pyr→OAA)</text>
  <rect x="212" y="286" width="124" height="19" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <text x="274" y="299" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">PEPCK · F1,6BPase</text>
  <rect x="342" y="286" width="98" height="19" rx="4" fill="#ffffff" stroke="#d8b4fe"/>
  <text x="391" y="299" text-anchor="middle" font-size="8.8" font-weight="800" fill="#7e22ce">G6Pase(→Glc)</text>

  <!-- Row 2 -->
  <text x="22" y="323" font-size="9.5" font-weight="800" fill="#0f172a">② 요소회로</text>
  <rect x="96" y="310" width="110" height="19" rx="4" fill="#ffffff" stroke="#fcd34d"/>
  <text x="151" y="323" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">앞 2단계(→Citrulline)</text>
  <rect x="212" y="310" width="124" height="19" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <text x="274" y="323" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">뒤 3단계(→Urea)</text>
  <text x="391" y="323" text-anchor="middle" font-size="9" fill="#94a3b8">—</text>

  <!-- Row 3 -->
  <text x="22" y="347" font-size="9.5" font-weight="800" fill="#0f172a">③ 헴 합성</text>
  <rect x="96" y="334" width="110" height="19" rx="4" fill="#ffffff" stroke="#fcd34d"/>
  <text x="151" y="347" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">첫(ALA) &amp; 끝(Fe²⁺)</text>
  <rect x="212" y="334" width="124" height="19" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <text x="274" y="347" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">중간 단계 전부</text>
  <text x="391" y="347" text-anchor="middle" font-size="9" fill="#94a3b8">—</text>

  <!-- RIGHT PANEL: HMP Shunt -->
  <rect x="458" y="42" width="328" height="318" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="466" y="49" width="312" height="22" rx="6" fill="#15803d"/>
  <text x="622" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">HMP Shunt (오탄당인산경로 · 세포질)</text>

  <!-- HMP Step 1: G6P -> 6-P-gluconolactone -->
  <rect x="466" y="79" width="44" height="24" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.3"/>
  <text x="488" y="95" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">G6P</text>
  <line x1="510" y1="91" x2="670" y2="91" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc04-g)"/>
  <rect x="520" y="75" width="142" height="18" rx="9" fill="#4338ca" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="591" y="87" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fef08a">⚡ G6PD ★속도결정</text>
  <rect x="542" y="96" width="96" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="590" y="107" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ +NADPH 생성</text>
  <rect x="674" y="79" width="104" height="24" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
  <text x="726" y="94.5" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">6-P-gluconolactone</text>

  <!-- HMP Step 2: -> 6PGD -> Ribulose-5-P -->
  <path d="M 726 103 L 726 117 L 488 117 L 488 124" fill="none" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-bc04-s)"/>
  <rect x="466" y="126" width="76" height="22" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>
  <text x="504" y="140.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#334155">6-P-gluconate</text>
  <line x1="542" y1="137" x2="684" y2="137" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc04-g)"/>
  <rect x="568" y="121" width="88" height="17" rx="8.5" fill="#4f46e5"/>
  <text x="612" y="132.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ 6PGD</text>
  <rect x="548" y="141" width="130" height="16" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="613" y="152" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ +NADPH · 💨 +CO₂</text>
  <rect x="688" y="126" width="90" height="22" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="733" y="140.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Ribulose-5-P</text>

  <!-- Fork to Ribose-5-P & Transketolase -->
  <line x1="710" y1="148" x2="680" y2="164" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc04-s)"/>
  <line x1="744" y1="148" x2="744" y2="164" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc04-s)"/>

  <!-- Two boxes: NADPH 4 uses + Ribose-5-P / Transketolase -->
  <rect x="466" y="168" width="160" height="128" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>
  <rect x="474" y="174" width="144" height="19" rx="5" fill="#dcfce7"/>
  <text x="546" y="187" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">① NADPH 4대 용도</text>
  <text x="474" y="210" font-size="10" font-weight="700" fill="#1e293b">1. 지방산 생합성</text>
  <text x="474" y="229" font-size="10" font-weight="700" fill="#1e293b">2. 스테로이드·콜레스테롤</text>
  <text x="474" y="248" font-size="10" font-weight="700" fill="#1e293b">3. 간 CYP450 약물대사</text>
  <text x="474" y="267" font-size="10" font-weight="800" fill="#dc2626">4. 적혈구 GSH 환원</text>
  <text x="474" y="286" font-size="9" font-weight="700" fill="#475569">(조효소: NADP⁺)</text>

  <rect x="634" y="168" width="144" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="706" y="185" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">② Ribose-5-P → PRPP</text>
  <text x="706" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">퓨린 · 피리미딘</text>
  <text x="706" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">핵산 합성 원료</text>

  <rect x="634" y="236" width="144" height="60" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <rect x="642" y="243" width="128" height="18" rx="9" fill="#4f46e5"/>
  <text x="706" y="255" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Transketolase (TPP)</text>
  <text x="706" y="275" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">비산화적 경로</text>
  <text x="706" y="289" text-anchor="middle" font-size="9" font-weight="700" fill="#5b21b6">→ 해당과정(F6P·G3P) 연결</text>

  <!-- Clinical Alerts -->
  <rect x="466" y="304" width="312" height="46" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.4"/>
  <text x="622" y="322" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">🎯 G6PD 결핍 + Primaquine → 용혈성 빈혈!</text>
  <text x="622" y="340" text-anchor="middle" font-size="9.8" font-weight="700" fill="#334155">갈락토스혈증 = GALT 결핍 | 유당불내증 = Lactase↓</text>
</svg>`
  },
  "bc-05": {
    title: "전자전달계(Complex I~V) 입출력·억제제 & ER Ca²⁺ 신호",
    focus: "🎯 여기 집중! Complex I(4H⁺)·II(0H⁺)·III(4H⁺)·IV(2H⁺, ½O₂→H₂O) → Complex V(ADP+Pi→ATP)! Uncoupler(DNP·UCP·Valinomycin) = 열↑, ATP↓, O₂소비↑!",
    svg: `<svg viewBox="0 0 800 365" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc05-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc05-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc05-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="365" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="8" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">미토콘드리아 내막 전자전달계(ETC) · 산화적 인산화 · 억제제</text>

  <rect x="472" y="8" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="12" width="70" height="18" rx="9" fill="#4f46e5"/>
  <text x="515" y="24.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 복합체</text>
  <rect x="556" y="12" width="106" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="609" y="24.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔴 소모 / 억제</text>
  <rect x="668" y="12" width="110" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="723" y="24.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">🟢 생성 / 펌핑</text>

  <!-- LEFT MAIN: ETC Inner Membrane -->
  <rect x="14" y="42" width="554" height="314" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="26" y="60" font-size="10.5" font-weight="800" fill="#1d4ed8">막간공간 (Intermembrane space · H⁺ 고농도 ↑)</text>

  <!-- Inner Membrane Band -->
  <rect x="22" y="130" width="538" height="66" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="26" y="191" font-size="9" font-weight="800" fill="#b45309">내막</text>

  <!-- Complex I -->
  <rect x="30" y="118" width="66" height="90" rx="10" fill="#4f46e5" stroke="#312e81" stroke-width="1.5"/>
  <text x="63" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Complex</text>
  <text x="63" y="167" text-anchor="middle" font-size="13" font-weight="800" fill="#fef08a">I</text>
  <text x="63" y="185" text-anchor="middle" font-size="8" font-weight="700" fill="#e0e7ff">NADH DH</text>
  <line x1="63" y1="116" x2="63" y2="86" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc05-g)"/>
  <rect x="30" y="66" width="66" height="17" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="63" y="77.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">4H⁺ 펌핑</text>
  <text x="63" y="222" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">NADH→NAD⁺</text>
  <text x="63" y="234" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">+ 2e⁻</text>
  <rect x="24" y="242" width="78" height="24" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="63" y="253" text-anchor="middle" font-size="8" font-weight="800" fill="#b91c1c">✕ Rotenone</text>
  <text x="63" y="263" text-anchor="middle" font-size="8" font-weight="800" fill="#b91c1c">Amytal</text>

  <!-- Complex II (SDH) -->
  <rect x="108" y="154" width="66" height="54" rx="8" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.5"/>
  <text x="141" y="175" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Complex II</text>
  <text x="141" y="190" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ede9fe">(SDH · 0H⁺)</text>
  <text x="141" y="222" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">FADH₂→FAD</text>
  <text x="141" y="234" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">+ 2e⁻ → Q</text>
  <rect x="108" y="242" width="66" height="16" rx="4" fill="#f3e8ff" stroke="#a855f7"/>
  <text x="141" y="253" text-anchor="middle" font-size="8" font-weight="800" fill="#6b21a8">0H⁺ (펌핑X)</text>

  <!-- CoQ -->
  <circle cx="192" cy="144" r="14" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
  <text x="192" y="148" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">CoQ</text>

  <!-- Complex III -->
  <rect x="212" y="118" width="66" height="90" rx="10" fill="#4f46e5" stroke="#312e81" stroke-width="1.5"/>
  <text x="245" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Complex</text>
  <text x="245" y="167" text-anchor="middle" font-size="13" font-weight="800" fill="#fef08a">III</text>
  <text x="245" y="185" text-anchor="middle" font-size="8" font-weight="700" fill="#e0e7ff">QH₂→Cyt c</text>
  <line x1="245" y1="116" x2="245" y2="86" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc05-g)"/>
  <rect x="212" y="66" width="66" height="17" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="245" y="77.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">4H⁺ 펌핑</text>
  <rect x="208" y="242" width="74" height="18" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="245" y="254" text-anchor="middle" font-size="8" font-weight="800" fill="#b91c1c">✕ Antimycin A</text>

  <!-- Cyt c -->
  <circle cx="294" cy="126" r="13" fill="#ec4899" stroke="#be185d" stroke-width="1.5"/>
  <text x="294" y="129.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">Cyt c</text>

  <!-- Complex IV -->
  <rect x="312" y="118" width="74" height="90" rx="10" fill="#4f46e5" stroke="#312e81" stroke-width="1.5"/>
  <text x="349" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Complex</text>
  <text x="349" y="165" text-anchor="middle" font-size="13" font-weight="800" fill="#fef08a">IV</text>
  <text x="349" y="183" text-anchor="middle" font-size="8" font-weight="700" fill="#e0e7ff">Cyt c oxidase</text>
  <line x1="349" y1="116" x2="349" y2="86" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc05-g)"/>
  <rect x="316" y="66" width="66" height="17" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="349" y="77.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">2H⁺ 펌핑</text>
  <text x="349" y="222" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">½O₂+2H⁺+2e⁻</text>
  <rect x="314" y="226" width="70" height="16" rx="4" fill="#dcfce7" stroke="#16a34a"/>
  <text x="349" y="237" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ H₂O 생성</text>
  <rect x="314" y="246" width="70" height="16" rx="4" fill="#fee2e2" stroke="#dc2626"/>
  <text x="349" y="257" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">✕ CN⁻ · CO</text>

  <!-- Electron flow connectors -->
  <path d="M 96 144 L 178 144 M 174 166 L 185 156 M 206 144 L 212 144 M 278 128 L 281 128 M 307 128 L 312 128" stroke="#ea580c" stroke-width="2.2"/>

  <!-- Uncoupler Breach -->
  <rect x="398" y="120" width="68" height="86" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="432" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">💥 짝풀림제</text>
  <text x="432" y="158" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">DNP · UCP</text>
  <text x="432" y="172" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b91c1c">Valinomycin</text>
  <text x="432" y="185" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b91c1c">Gramicidin A</text>
  <line x1="432" y1="86" x2="432" y2="218" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-bc05-r)"/>
  <text x="432" y="79" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">H⁺ 누출!</text>
  <text x="432" y="232" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ea580c">🔥 열 방출↑</text>
  <text x="432" y="245" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">ATP↓ · O₂소비↑</text>

  <!-- Complex V (ATP Synthase) -->
  <rect x="478" y="116" width="76" height="94" rx="12" fill="#15803d" stroke="#14532d" stroke-width="1.8"/>
  <text x="516" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Complex V</text>
  <text x="516" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#bbf7d0">ATP</text>
  <text x="516" y="179" text-anchor="middle" font-size="10.5" font-weight="800" fill="#bbf7d0">synthase</text>
  <line x1="516" y1="86" x2="516" y2="112" stroke="#16a34a" stroke-width="2.4" marker-end="url(#arr-bc05-g)"/>
  <text x="516" y="79" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">H⁺ 역류</text>
  <line x1="516" y1="210" x2="516" y2="225" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc05-g)"/>
  <text x="516" y="237" text-anchor="middle" font-size="8.5" font-weight="800" fill="#334155">ADP + Pi →</text>
  <rect x="480" y="241" width="72" height="17" rx="4" fill="#dcfce7" stroke="#16a34a"/>
  <text x="516" y="252.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">✨ ATP 생성</text>
  <rect x="478" y="262" width="76" height="16" rx="4" fill="#fee2e2" stroke="#dc2626"/>
  <text x="516" y="273" text-anchor="middle" font-size="8.2" font-weight="800" fill="#b91c1c">✕ Oligomycin</text>

  <!-- Matrix Footer -->
  <rect x="22" y="286" width="538" height="60" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="291" y="304" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">미토콘드리아 기질 (Matrix) · 전자운반체: CoQ, Cytochrome(b,c₁,c,a,a₃), Fe-S</text>
  <text x="291" y="321" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">🎯 Uncoupler(이온운반체) = H⁺ 기울기 소멸 → ATP 합성 억제 (열 발생↑, 산소 소비↑)</text>
  <text x="291" y="338" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">글리코겐→G6P 호기성 ATP = 39 ATP (Malate-Asp 셔틀) | Hb O₂ 결합은 ATP/ADP 조절 X</text>

  <!-- RIGHT TOP: ER Ca2+ Signal -->
  <rect x="576" y="42" width="210" height="156" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="584" y="49" width="194" height="22" rx="6" fill="#7c3aed"/>
  <text x="681" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">간세포 α₁ → ER Ca²⁺ 방출</text>
  <text x="681" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">에피네프린 → Gq →</text>
  <rect x="614" y="94" width="134" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="681" y="106.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ PLC (PIP₂ → IP₃)</text>
  <text x="681" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">↓</text>
  <rect x="594" y="131" width="174" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="681" y="147" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">🟢 소포체(ER) → Ca²⁺ 방출!</text>
  <text x="681" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">→ Phosphorylase kinase↑</text>
  <text x="681" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">→ 글리코겐 분해 (혈당↑)</text>

  <!-- RIGHT BOTTOM: Vitamins & 2nd Messengers -->
  <rect x="576" y="206" width="210" height="150" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="681" y="226" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">🎯 비타민 조효소 &amp; 2차전령자</text>
  <text x="586" y="248" font-size="10.5" font-weight="700" fill="#1e293b">• Vit B₂(Riboflavin) → <tspan fill="#d97706">FAD, FMN</tspan></text>
  <text x="586" y="268" font-size="10.5" font-weight="700" fill="#1e293b">• Vit B₃(Niacin) → <tspan fill="#2563eb">NAD⁺, NADP⁺</tspan></text>
  <text x="586" y="288" font-size="10" font-weight="700" fill="#1e293b">• B₁→TPP · B₅→CoA · B₆→PLP</text>
  <text x="586" y="306" font-size="10" font-weight="700" fill="#1e293b">• B₇(Biotin)→Carboxylase</text>
  <rect x="584" y="316" width="194" height="30" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="681" y="330" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">2차전령자: cAMP·cGMP·Ca²⁺·IP₃</text>
  <text x="681" y="342" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">(cGTP는 2차전령자 X!)</text>
</svg>`
  },
  "bc-06": {
    title: "Histidine pH 전하(H⁺ 방출) · 콜라겐 수산화 효소 · 샤페론(ATP)",
    focus: "🎯 여기 집중! Histidine pI=(6.0+9.2)/2=7.6 (단계별 -H⁺ 방출)! 콜라겐=Prolyl/Lysyl hydroxylase(+Vit C) · 샤페론=HSP70/GroEL(-ATP 소모)!",
    svg: `<svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc06-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc06-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="360" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="8" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">Histidine H⁺ 탈양성자화 · 콜라겐 효소 수산화 · 샤페론(-ATP)</text>

  <rect x="472" y="8" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="12" width="66" height="18" rx="9" fill="#4f46e5"/>
  <text x="513" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ 효소</text>
  <rect x="554" y="12" width="108" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="608" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">🔴 소모 / 방출</text>
  <rect x="670" y="12" width="108" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="724" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🟢 생성 / 교정</text>

  <!-- TOP: Histidine pH Charge Bar with -H+ transitions -->
  <rect x="14" y="42" width="772" height="130" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="26" y="62" font-size="12" font-weight="800" fill="#0f172a">Histidine pH별 알짜전하 &amp; H⁺ 방출 단계 (pK₁=1.82 / pK_R=6.0 / pK₂=9.2)</text>

  <!-- +2 -->
  <rect x="26" y="76" width="114" height="52" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="83" y="99" text-anchor="middle" font-size="17" font-weight="800" fill="#1d4ed8">+2</text>
  <text x="83" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">pH &lt; 1.82</text>

  <!-- Arrow -H+ (pK1) -->
  <line x1="142" y1="102" x2="210" y2="102" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc06-r)"/>
  <rect x="145" y="76" width="60" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="175" y="88.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">-H⁺ 방출</text>
  <text x="175" y="117" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">pK₁=1.82</text>
  <text x="175" y="129" text-anchor="middle" font-size="8.5" fill="#64748b">(-COOH)</text>

  <!-- +1 -->
  <rect x="214" y="76" width="118" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="273" y="99" text-anchor="middle" font-size="17" font-weight="800" fill="#0369a1">+1</text>
  <text x="273" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="#075985">1.82 ~ 6.0</text>

  <!-- Arrow -H+ (pK_R = 6.0) -->
  <line x1="334" y1="102" x2="404" y2="102" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-bc06-r)"/>
  <rect x="338" y="76" width="60" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="368" y="88.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">-H⁺ 방출</text>
  <text x="368" y="117" text-anchor="middle" font-size="9" font-weight="800" fill="#16a34a">pK_R=6.0</text>
  <text x="368" y="129" text-anchor="middle" font-size="8.5" fill="#15803d">(이미다졸)</text>

  <!-- 0 (pI = 7.6) -->
  <rect x="408" y="72" width="168" height="60" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
  <text x="492" y="96" text-anchor="middle" font-size="15.5" font-weight="800" fill="#15803d">0 (pI = 7.6)</text>
  <text x="492" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">6.0 ~ 9.2 → (6.0+9.2)/2</text>

  <!-- Arrow -H+ (pK2) -->
  <line x1="578" y1="102" x2="646" y2="102" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc06-r)"/>
  <rect x="582" y="76" width="60" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="612" y="88.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">-H⁺ 방출</text>
  <text x="612" y="117" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">pK₂=9.2</text>
  <text x="612" y="129" text-anchor="middle" font-size="8.5" fill="#991b1b">(-NH₃⁺)</text>

  <!-- -1 -->
  <rect x="650" y="76" width="124" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="712" y="99" text-anchor="middle" font-size="17" font-weight="800" fill="#dc2626">-1</text>
  <text x="712" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">pH &gt; 9.2 (pH 10)</text>

  <!-- Bottom note inside Histidine panel -->
  <text x="26" y="158" font-size="10" font-weight="700" fill="#334155">pH 7: Asp/Glu(-1) · Lys/Arg(+1)  |  인산화(-OH): <tspan fill="#1d4ed8">Ser·Thr·Tyr</tspan>  |  UV 흡광: <tspan fill="#7c3aed">Trp·Tyr·Phe</tspan>  |  Edman: N-말단</text>

  <!-- BOTTOM LEFT: Collagen Hydroxylation & Protein Folding/Denaturation -->
  <rect x="14" y="182" width="396" height="168" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="22" y="189" width="218" height="20" rx="6" fill="#d97706"/>
  <text x="131" y="202.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">콜라겐 효소 수산화(괴혈병) &amp; 변성</text>

  <!-- Collagen Hydroxylase reaction box -->
  <rect x="22" y="216" width="380" height="56" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.2"/>
  <rect x="28" y="232" width="60" height="24" rx="5" fill="#f8fafc" stroke="#64748b"/>
  <text x="58" y="248" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Pro / Lys</text>

  <line x1="88" y1="244" x2="296" y2="244" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc06-g)"/>
  <rect x="96" y="221" width="186" height="18" rx="9" fill="#4f46e5"/>
  <text x="189" y="233" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ Prolyl / Lysyl hydroxylase</text>
  <rect x="116" y="249" width="146" height="17" rx="4" fill="#fee2e2" stroke="#dc2626"/>
  <text x="189" y="260.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔴 +O₂ · Vit C(보조인자)</text>

  <rect x="300" y="229" width="96" height="30" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="348" y="242" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">OH-Pro / Lys</text>
  <text x="348" y="254" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">3중나선 안정↑</text>

  <!-- Folding & Denaturation bullets -->
  <text x="24" y="289" font-size="10" font-weight="800" fill="#dc2626">• 괴혈병: Vit C 결핍 → 효소 저하 → 콜라겐 약화(멍·출혈)</text>
  <text x="24" y="306" font-size="10" font-weight="700" fill="#0f172a">• 산화(-2H⁺): <tspan fill="#2563eb">2 Cysteine(-SH) → Cystine(-S-S-)</tspan> (3차결합)</text>
  <text x="24" y="323" font-size="10" font-weight="700" fill="#0f172a">• 원동력 = <tspan fill="#d97706">소수성 상호작용</tspan> | <tspan fill="#dc2626">Proline</tspan> = α-helix 파괴</text>
  <text x="24" y="340" font-size="10" font-weight="800" fill="#dc2626">• 변성: 활성↓ + 용해도↓ (1차 펩타이드 공유결합 유지!)</text>

  <!-- BOTTOM RIGHT: Chaperone Rescue Team (-ATP) -->
  <rect x="420" y="182" width="366" height="168" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="428" y="189" width="218" height="20" rx="6" fill="#16a34a"/>
  <text x="537" y="202.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🚑 샤페론 (HSP70 · GroEL) 접힘 구조대</text>

  <!-- Misfolded -> HSP70/GroEL (-ATP) -> Folded -->
  <rect x="430" y="222" width="84" height="54" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1.3"/>
  <path d="M 442 244 Q 452 230 462 246 T 482 242 T 502 244" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="472" y="266" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">Misfolding 응집</text>

  <line x1="514" y1="249" x2="682" y2="249" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc06-g)"/>
  <rect x="528" y="223" width="138" height="21" rx="10.5" fill="#4f46e5"/>
  <text x="597" y="237" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ HSP70 / GroEL</text>
  <rect x="526" y="255" width="142" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="597" y="267" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">🔴 -ATP 소모 → +ADP+Pi</text>

  <rect x="686" y="222" width="88" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="730" cy="242" r="11" fill="#3b82f6"/>
  <text x="730" y="267" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">🟢 정상 접힘!</text>

  <!-- Disease & Glycoprotein notes -->
  <rect x="430" y="286" width="344" height="54" rx="7" fill="#ffffff" stroke="#86efac"/>
  <text x="440" y="302" font-size="9.8" font-weight="700" fill="#1e293b">• 예방 질환: 프리온(CJD) · 알츠하이머(β-amyloid·Tau)</text>
  <text x="440" y="318" font-size="9.8" font-weight="700" fill="#dc2626">• 파킨슨병: Ubiquitin-proteasome 이상 → α-synuclein</text>
  <text x="440" y="334" font-size="9.5" font-weight="700" fill="#1d4ed8">• 당단백질: Asn(N-결합), Ser·Thr(O-결합) | Lectin = 당사슬</text>
</svg>`
  },
  "bc-07": {
    title: "산소해리곡선(Mb vs Hb) · 보어효과(CA 효소) & 황달(UGT)",
    focus: "🎯 여기 집중! 적혈구 Carbonic anhydrase(CO₂+H₂O↔H⁺+HCO₃⁻) → H⁺·CO₂·2,3-BPG 결합 = 우측이동(T형·O₂ 방출↑)! 신생아 황달 = 간 UGT 효소↓!",
    svg: `<svg viewBox="0 0 800 365" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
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

  <rect x="0" y="0" width="800" height="365" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="8" width="448" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="238" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">산소해리곡선 (Mb 쌍곡선 vs Hb S자) · 보어효과(CA) &amp; 황달(UGT)</text>

  <rect x="472" y="8" width="314" height="26" rx="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <rect x="480" y="12" width="66" height="18" rx="9" fill="#4f46e5"/>
  <text x="513" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ 효소</text>
  <rect x="554" y="12" width="108" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="608" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">🔴 결합 / 투입</text>
  <rect x="670" y="12" width="108" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="724" y="24.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🟢 방출 / 생성</text>

  <!-- LEFT TOP: O2 Dissociation Curve -->
  <rect x="14" y="42" width="414" height="226" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="221" y="61" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">산소해리곡선 (Mb 단량체 vs Hb 4량체 협동결합)</text>

  <!-- Grid lines -->
  <line x1="68" y1="78" x2="404" y2="78" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="68" y1="154" x2="404" y2="154" stroke="#cbd5e1" stroke-dasharray="4 3"/>

  <!-- Axes -->
  <line x1="68" y1="230" x2="408" y2="230" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc07-k)"/>
  <line x1="68" y1="230" x2="68" y2="70" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc07-k)"/>

  <!-- Axis Labels -->
  <text x="60" y="82" text-anchor="end" font-size="10" font-weight="700" fill="#475569">100%</text>
  <text x="60" y="158" text-anchor="end" font-size="10" font-weight="700" fill="#475569">50%</text>
  <text x="60" y="234" text-anchor="end" font-size="10" font-weight="700" fill="#475569">0</text>
  <text x="26" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155" transform="rotate(-90 26 154)">O₂ 포화도</text>
  <text x="238" y="260" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">산소 분압 pO₂ (mmHg)</text>
  <text x="134" y="244" text-anchor="middle" font-size="9.5" fill="#64748b">20</text>
  <text x="200" y="244" text-anchor="middle" font-size="9.5" fill="#64748b">40(말초)</text>
  <text x="332" y="244" text-anchor="middle" font-size="9.5" fill="#64748b">80</text>
  <text x="394" y="244" text-anchor="middle" font-size="9.5" fill="#64748b">100(폐)</text>

  <!-- Curve 1: Mb Hyperbola -->
  <path d="M 68 230 Q 78 84 394 80" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
  <text x="108" y="96" font-size="11" font-weight="800" fill="#7c3aed">Mb (쌍곡선)</text>

  <!-- Curve 2: Left Shift R-state -->
  <path d="M 68 230 C 110 225, 122 114, 190 88 C 242 80, 320 80, 394 80" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 3"/>

  <!-- Curve 3: Normal HbA -->
  <path d="M 68 230 C 132 228, 156 138, 232 96 C 286 82, 340 80, 394 80" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <text x="212" y="130" font-size="11" font-weight="800" fill="#1d4ed8">HbA (S자)</text>

  <!-- Curve 4: Right Shift T-state -->
  <path d="M 68 230 C 168 228, 206 164, 286 112 C 334 88, 366 84, 394 82" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>

  <!-- Shift Arrows -->
  <line x1="170" y1="168" x2="140" y2="168" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc07-g)"/>
  <text x="136" y="184" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">좌측(R형)</text>

  <line x1="202" y1="168" x2="238" y2="168" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-bc07-r)"/>
  <text x="272" y="184" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">우측(T형·방출↑)</text>

  <!-- LEFT BOTTOM: Bohr Effect & Carbonic Anhydrase Reaction -->
  <rect x="14" y="274" width="414" height="82" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <rect x="22" y="280" width="218" height="18" rx="5" fill="#1d4ed8"/>
  <text x="131" y="292.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">말초 적혈구 보어 효과 (Carbonic anhydrase)</text>

  <!-- Reaction line 1 -->
  <rect x="22" y="304" width="66" height="20" rx="5" fill="#ffffff" stroke="#64748b"/>
  <text x="55" y="317.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">CO₂ + H₂O</text>
  <line x1="88" y1="314" x2="294" y2="314" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-bc07-k)"/>
  <rect x="98" y="303" width="184" height="19" rx="9.5" fill="#4f46e5"/>
  <text x="190" y="315.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ Carbonic anhydrase (적혈구)</text>
  <rect x="298" y="304" width="122" height="20" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="359" y="317.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">🟢 H⁺ + HCO₃⁻ 생성</text>

  <!-- Reaction line 2 -->
  <rect x="22" y="330" width="186" height="19" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="115" y="343" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">🔴 H⁺ · CO₂ · 2,3-BPG → Hb 결합</text>
  <line x1="210" y1="339.5" x2="232" y2="339.5" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc07-g)"/>
  <rect x="236" y="330" width="184" height="19" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="328" y="343" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">🟢 T형 전환 → 말초 +O₂ 방출↑!</text>

  <!-- RIGHT TOP: Right Shift (T-state) -->
  <rect x="438" y="42" width="348" height="96" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="448" y="49" width="234" height="20" rx="6" fill="#dc2626"/>
  <text x="565" y="62.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">➡ 우측이동 (T형 · 말초 O₂ 방출↑)</text>
  <text x="450" y="86" font-size="11" font-weight="800" fill="#991b1b">• 보어 효과: <tspan fill="#dc2626">pH ↓ (H⁺ ↑)</tspan> · <tspan fill="#dc2626">CO₂ ↑</tspan></text>
  <text x="450" y="105" font-size="11" font-weight="800" fill="#991b1b">• <tspan fill="#dc2626">2,3-BPG ↑</tspan> · <tspan fill="#dc2626">고산지대 적응</tspan></text>
  <text x="450" y="125" font-size="10" font-weight="700" fill="#475569">(T형 안정화 → 산소 친화도↓ → 조직에 O₂ 잘 놓아줌!)</text>

  <!-- RIGHT MIDDLE: Left Shift (R-state) -->
  <rect x="438" y="146" width="348" height="96" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="448" y="153" width="224" height="20" rx="6" fill="#16a34a"/>
  <text x="560" y="166.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">⬅ 좌측이동 (R형 · 산소 꽉 쥠)</text>
  <text x="450" y="190" font-size="11" font-weight="800" fill="#166534">• <tspan fill="#dc2626">CO 중독</tspan> (CO 결합 → R형 고정, O₂ 방출 불가!)</text>
  <text x="450" y="209" font-size="11" font-weight="800" fill="#166534">• <tspan fill="#15803d">태아 HbF (α₂γ₂)</tspan> (2,3-BPG 결합↓ → 산모서 수령)</text>
  <text x="450" y="228" font-size="10" font-weight="700" fill="#475569">• 오래 보관된 수혈 혈액 (2,3-BPG 고갈)</text>

  <!-- RIGHT BOTTOM: HbS, Histidine & Jaundice UGT -->
  <rect x="438" y="250" width="348" height="106" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="450" y="270" font-size="11" font-weight="800" fill="#6d28d9">🎯 겸상적혈구(HbS) = β6 Glu → Val (베6 글발)</text>
  <text x="450" y="288" font-size="10.5" font-weight="700" fill="#334155">• Heme Fe²⁺ 배위결합 아미노산 = <tspan fill="#1d4ed8">Histidine</tspan></text>

  <!-- Jaundice UGT Enzyme box -->
  <rect x="448" y="296" width="328" height="50" rx="7" fill="#ffffff" stroke="#c4b5fd"/>
  <text x="456" y="311" font-size="9.5" font-weight="800" fill="#0f172a">신생아 황달: Bilirubin</text>
  <rect x="556" y="299" width="122" height="17" rx="8.5" fill="#4f46e5"/>
  <text x="617" y="310.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ 간 UGT (포합 효소)</text>
  <rect x="682" y="299" width="88" height="17" rx="4" fill="#dcfce7" stroke="#16a34a"/>
  <text x="726" y="310.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">🟢 수용성 배설</text>
  <text x="456" y="335" font-size="9" font-weight="700" fill="#dc2626">🔴 +UDP-글루쿠론산 투입 | 신생아 UGT 활성↓ → 황달(청색 광치료)</text>
</svg>`
  },
  "bc-08": {
    title: "효소 동역학 Lineweaver-Burk 3종 & 저해제 결합 도식",
    focus: "🎯 여기 집중! 경쟁적(E+I: y절편 고정, Km↑·Vmax—) / 비경쟁적(E+I & ES+I: x절편 고정, Km—·Vmax↓) / 무경쟁적(ES+I: 평행선, 둘 다↓)!",
    svg: `<svg viewBox="0 0 800 355" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc08-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="arr-bc08-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="355" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Formula Banner -->
  <rect x="14" y="10" width="772" height="28" rx="8" fill="#1e293b"/>
  <text x="400" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax   |   <tspan fill="#fbbf24">y절편 = 1/Vmax</tspan>   |   <tspan fill="#38bdf8">x절편 = -1/Km</tspan>   |   <tspan fill="#93c5fd">파랑: 정상</tspan> / <tspan fill="#fca5a5">빨강: 저해제(+)</tspan></text>

  <!-- ==================== CARD 1: COMPETITIVE ==================== -->
  <rect x="14" y="46" width="248" height="274" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="22" y="53" width="232" height="24" rx="6" fill="#dc2626"/>
  <text x="138" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">① 경쟁적 저해 (Competitive)</text>

  <!-- Reaction Scheme Strip 1 -->
  <rect x="22" y="82" width="232" height="52" rx="7" fill="#fff5f5" stroke="#fecaca" stroke-width="1.1"/>
  <text x="138" y="97" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">E + S  ⇌  ES  →  E + P</text>
  <text x="72" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">↓ +I (활성부위 경쟁)</text>
  <rect x="44" y="116" width="56" height="15" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="72" y="127" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">EI (불활성)</text>
  <text x="182" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">ES엔 결합 X</text>

  <!-- Graph 1 -->
  <line x1="30" y1="216" x2="246" y2="216" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-bc08-k)"/>
  <line x1="130" y1="240" x2="130" y2="142" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-bc08-k)"/>
  <text x="244" y="230" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1/[S]</text>
  <text x="136" y="150" font-size="9.5" font-weight="700" fill="#64748b">1/V₀</text>
  <!-- Normal (blue) -->
  <line x1="54" y1="226" x2="226" y2="162" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Competitive (red) same y-intercept at (130, 198) -->
  <line x1="98" y1="230" x2="200" y2="146" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="130" cy="198" r="4.8" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
  <text x="172" y="205" font-size="10" font-weight="800" fill="#b45309">🎯 1/Vmax 고정</text>
  <!-- x-intercept shift -->
  <line x1="80" y1="210" x2="110" y2="210" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arr-bc08-r)"/>
  <text x="80" y="204" font-size="9" font-weight="800" fill="#dc2626">-1/Km→0</text>

  <!-- Summary 1 -->
  <rect x="22" y="246" width="232" height="66" rx="7" fill="#fff5f5" stroke="#fecaca"/>
  <rect x="30" y="252" width="104" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="82" y="264.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Km ↑ (-1/Km ↑)</text>
  <rect x="142" y="252" width="104" height="18" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="194" y="264.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Vmax 불변 (—)</text>
  <text x="138" y="287" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">기질 증량 극복 O (y절편 동일)</text>
  <text x="138" y="303" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">💊 Statin · Spironolactone · Malonate</text>

  <!-- ==================== CARD 2: NONCOMPETITIVE ==================== -->
  <rect x="276" y="46" width="248" height="274" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
  <rect x="284" y="53" width="232" height="24" rx="6" fill="#6d28d9"/>
  <text x="400" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">② 비경쟁적 저해 (Noncompetitive)</text>

  <!-- Reaction Scheme Strip 2 -->
  <rect x="284" y="82" width="232" height="52" rx="7" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="1.1"/>
  <text x="400" y="97" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">E + S  ⇌  ES  →  E + P</text>
  <text x="342" y="111" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6d28d9">↓ +I</text>
  <text x="424" y="111" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6d28d9">↓ +I (다른자리)</text>
  <rect x="318" y="115" width="48" height="15" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="342" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">EI</text>
  <text x="380" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">+S ⇌</text>
  <rect x="398" y="115" width="60" height="15" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="428" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">ESI (불활성)</text>

  <!-- Graph 2 -->
  <line x1="292" y1="216" x2="508" y2="216" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-bc08-k)"/>
  <line x1="392" y1="240" x2="392" y2="142" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-bc08-k)"/>
  <text x="506" y="230" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1/[S]</text>
  <text x="398" y="150" font-size="9.5" font-weight="700" fill="#64748b">1/V₀</text>
  <!-- Normal (blue) -->
  <line x1="324" y1="224" x2="492" y2="178" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Noncompetitive (red) same x-intercept at (352, 216) -->
  <line x1="336" y1="228" x2="472" y2="146" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="352" cy="216" r="4.8" fill="#fbbf24" stroke="#b45309" stroke-width="1.8"/>
  <text x="344" y="238" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">🎯 -1/Km 고정</text>
  <!-- y-intercept shift up -->
  <line x1="400" y1="204" x2="400" y2="188" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arr-bc08-r)"/>
  <text x="406" y="196" font-size="9" font-weight="800" fill="#dc2626">1/Vmax ↑</text>

  <!-- Summary 2 -->
  <rect x="284" y="246" width="232" height="66" rx="7" fill="#f5f3ff" stroke="#ddd6fe"/>
  <rect x="292" y="252" width="104" height="18" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="344" y="264.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Km 불변 (—)</text>
  <rect x="404" y="252" width="104" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="456" y="264.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Vmax ↓ (1/V↑)</text>
  <text x="400" y="287" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">기질 증량 극복 X (x절편 동일)</text>
  <text x="400" y="303" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">E와 ES 모두 결합 · 기울기 증가</text>

  <!-- ==================== CARD 3: UNCOMPETITIVE ==================== -->
  <rect x="538" y="46" width="248" height="274" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
  <rect x="546" y="53" width="232" height="24" rx="6" fill="#0369a1"/>
  <text x="662" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">③ 무경쟁적 저해 (Uncompetitive)</text>

  <!-- Reaction Scheme Strip 3 -->
  <rect x="546" y="82" width="232" height="52" rx="7" fill="#eff6ff" stroke="#bae6fd" stroke-width="1.1"/>
  <text x="662" y="97" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">E + S  ⇌  ES  →  E + P</text>
  <text x="598" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">E엔 결합 X</text>
  <text x="684" y="111" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">↓ +I (ES에만 결합!)</text>
  <rect x="652" y="115" width="66" height="15" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="685" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">ESI (불활성)</text>

  <!-- Graph 3 -->
  <line x1="554" y1="216" x2="770" y2="216" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-bc08-k)"/>
  <line x1="654" y1="240" x2="654" y2="142" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-bc08-k)"/>
  <text x="768" y="230" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">1/[S]</text>
  <text x="660" y="150" font-size="9.5" font-weight="700" fill="#64748b">1/V₀</text>
  <!-- Normal (blue) -->
  <line x1="596" y1="230" x2="752" y2="170" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Uncompetitive (red) parallel shifted up-left -->
  <line x1="572" y1="212" x2="728" y2="152" stroke="#dc2626" stroke-width="2.6"/>
  <text x="664" y="160" font-size="10" font-weight="800" fill="#b45309">🎯 평행선 (기울기 불변!)</text>
  <text x="580" y="232" font-size="9" font-weight="800" fill="#dc2626">-1/Km ←좌</text>

  <!-- Summary 3 -->
  <rect x="546" y="246" width="232" height="66" rx="7" fill="#eff6ff" stroke="#bae6fd"/>
  <rect x="554" y="252" width="104" height="18" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="606" y="264.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">Km ↓ (-1/Km ↓)</text>
  <rect x="666" y="252" width="104" height="18" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="718" y="264.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Vmax ↓ (1/V↑)</text>
  <text x="662" y="287" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">기질 증량 극복 X (기울기 동일)</text>
  <text x="662" y="303" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">ES 복합체 포획 → 친화도 겉보기↑</text>

  <!-- Bottom Footer Strip -->
  <rect x="14" y="326" width="772" height="22" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <text x="400" y="341" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">⚡ 효소 핵심: Apoenzyme(불활성) + Cofactor = Holoenzyme(활성)  |  Zymogen(Trypsinogen 등) = 펩타이드 절단으로 비가역 활성화!</text>
</svg>`
  },
  "bc-09": {
    title: "요소회로(미토+세포질 효소·ATP 입출력) & Phe→Tyr 대사 사다리",
    focus: "🎯 여기 집중! CPS-I(-2 ATP, ★속도결정)→OTC→ASS(+Asp, -1 ATP)→ASL(+Fumarate)→Arginase(+H₂O→+Urea)! 총 3 ATP(결합 4개), PKU=PAH↓!",
    svg: `<svg viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc09-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc09-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc09-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="arr-bc09-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="370" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Title + Legend -->
  <rect x="14" y="10" width="474" height="24" rx="8" fill="#1e3a8a"/>
  <text x="251" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">요소회로 (미토콘드리아 + 세포질) &amp; Phe→Tyr 대사 사다리</text>
  <!-- Legend Bar -->
  <g transform="translate(504, 10)">
    <rect x="0" y="0" width="282" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <rect x="8" y="4" width="66" height="16" rx="8" fill="#4f46e5"/>
    <text x="41" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 효소</text>
    <rect x="82" y="4" width="92" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="128" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔻 소모/투입</text>
    <rect x="182" y="4" width="92" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="228" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ 생성/방출</text>
  </g>

  <!-- ==================== LEFT HALF: UREA CYCLE ==================== -->
  <rect x="14" y="42" width="466" height="316" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>

  <!-- Mitochondria Zone -->
  <rect x="22" y="50" width="450" height="106" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="30" y="56" width="146" height="18" rx="5" fill="#d97706"/>
  <text x="103" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">미토콘드리아 (앞 2단계)</text>

  <!-- Step 1: NH4+ + HCO3- -> Carbamoyl-P -->
  <rect x="30" y="80" width="86" height="36" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.2"/>
  <text x="73" y="95" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">NH₄⁺ (질소#1)</text>
  <text x="73" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">+ HCO₃⁻(CO₂)</text>

  <!-- -2 ATP badge -->
  <rect x="122" y="58" width="66" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="155" y="69.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">🔻 -2 ATP</text>

  <!-- Arrow 1 -->
  <line x1="116" y1="98" x2="212" y2="98" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc09-s)"/>
  <!-- CPS-I pill -->
  <rect x="120" y="78" width="88" height="32" rx="8" fill="#312e81" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="164" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ CPS-I ★</text>
  <text x="164" y="104" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fde68a">속도결정 (NAG↑)</text>

  <!-- Carbamoyl-P -->
  <rect x="216" y="82" width="84" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="258" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Carbamoyl-P</text>

  <!-- Arrow 2: +Ornithine -> OTC -> Citrulline -->
  <line x1="300" y1="98" x2="378" y2="98" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc09-s)"/>
  <rect x="312" y="78" width="52" height="18" rx="9" fill="#4f46e5"/>
  <text x="338" y="90.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ OTC</text>

  <!-- Ornithine entering OTC -->
  <rect x="216" y="124" width="84" height="24" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>
  <text x="258" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Ornithine</text>
  <path d="M 300 136 L 338 136 L 338 100" fill="none" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr-bc09-o)"/>
  <text x="319" y="149" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">시작·재생</text>

  <!-- Citrulline -->
  <rect x="382" y="82" width="82" height="32" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="423" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Citrulline</text>

  <!-- Cytosol Zone -->
  <rect x="22" y="164" width="450" height="146" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="30" y="170" width="122" height="18" rx="5" fill="#1d4ed8"/>
  <text x="91" y="183" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">세포질 (뒤 3단계)</text>

  <!-- Arrow Citrulline down to Cytosol -->
  <line x1="423" y1="114" x2="423" y2="176" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-bc09-b)"/>

  <!-- Input badges: +Asp, -1 ATP -->
  <rect x="318" y="170" width="98" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="367" y="181.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +Asp (질소#2)</text>
  <rect x="302" y="189" width="114" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="359" y="200.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -1 ATP (→AMP+PPi)</text>

  <!-- Step 3: ASS -> Argininosuccinate -->
  <rect x="356" y="210" width="108" height="22" rx="9" fill="#4f46e5"/>
  <text x="410" y="224.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ ASS (Synthetase)</text>
  <line x1="423" y1="176" x2="423" y2="208" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="410" y1="232" x2="410" y2="248" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc09-b)"/>

  <rect x="342" y="252" width="122" height="28" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="403" y="270" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">Argininosuccinate</text>

  <!-- Step 4: ASL -> Arginine + Fumarate -->
  <line x1="342" y1="266" x2="236" y2="266" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc09-b)"/>
  <rect x="244" y="246" width="90" height="18" rx="9" fill="#4f46e5"/>
  <text x="289" y="258.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ ASL (Lyase)</text>

  <!-- Fumarate output badge -->
  <rect x="234" y="276" width="122" height="24" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="295" y="291.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ +Fumarate (→TCA)</text>

  <!-- Arginine -->
  <rect x="158" y="252" width="74" height="28" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="195" y="270" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Arginine</text>

  <!-- Step 5: Arginase + H2O -> Ornithine (up) + Urea (left) -->
  <line x1="158" y1="266" x2="108" y2="266" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc09-g)"/>
  <rect x="116" y="218" width="78" height="20" rx="9" fill="#4f46e5"/>
  <text x="155" y="231.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ Arginase</text>
  <rect x="122" y="240" width="54" height="15" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="149" y="250.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 +H₂O</text>

  <!-- Return loop to Mitochondria Ornithine -->
  <path d="M 195 252 L 195 136 L 214 136" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#arr-bc09-o)"/>
  <text x="200" y="206" font-size="8.8" font-weight="800" fill="#b45309">Ornithine 재생</text>

  <!-- Urea Output -->
  <rect x="28" y="248" width="76" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="66" y="264" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">✨ +Urea</text>
  <text x="66" y="278" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">요소 배출!</text>

  <!-- Arginase alert -->
  <text x="30" y="301" font-size="9.2" font-weight="800" fill="#dc2626">⚠ Arginase 결핍 시 Arg 보충 금기!</text>

  <!-- Bottom Total Summary inside Left Panel -->
  <rect x="22" y="316" width="450" height="34" rx="7" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
  <text x="247" y="331" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">총 소모: <tspan fill="#dc2626">3 ATP (고에너지 결합 4개)</tspan> · 질소 2개(<tspan fill="#dc2626">NH₃ + Asp</tspan>)</text>
  <text x="247" y="345" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">운반: Glutamine(전신)·Alanine(근육) | 요소 가수분해 세균 효소 = Urease</text>

  <!-- ==================== RIGHT HALF: PHE -> TYR LADDER ==================== -->
  <rect x="490" y="42" width="296" height="316" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="498" y="50" width="280" height="22" rx="6" fill="#dc2626"/>
  <text x="638" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Phe → Tyr 대사 사다리 (효소 &amp; 결핍 질환)</text>

  <!-- Phenylalanine -->
  <rect x="506" y="80" width="112" height="28" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="562" y="98" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Phenylalanine</text>

  <!-- Arrow Phe -> Tyr -->
  <line x1="562" y1="108" x2="562" y2="156" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc09-s)"/>
  <rect x="514" y="114" width="96" height="18" rx="9" fill="#4f46e5"/>
  <text x="562" y="126.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ PAH</text>
  <rect x="514" y="134" width="96" height="15" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="562" y="144.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -BH₄ · -O₂</text>

  <!-- PKU box -->
  <rect x="626" y="96" width="150" height="44" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="701" y="113" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">❌ 결핍 = PKU</text>
  <text x="701" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Phe 축적! (Tyr 축적 X)</text>

  <!-- Tyrosine -->
  <rect x="506" y="160" width="112" height="28" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="562" y="178" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">Tyrosine</text>

  <!-- Branch right: Tyrosinase -> DOPA -> Melanin -->
  <line x1="618" y1="174" x2="640" y2="174" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc09-s)"/>
  <rect x="644" y="150" width="132" height="54" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/>
  <rect x="658" y="155" width="104" height="16" rx="8" fill="#4f46e5"/>
  <text x="710" y="166.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Tyrosinase</text>
  <text x="710" y="182" text-anchor="middle" font-size="9.8" font-weight="800" fill="#1e293b">→ DOPA → Melanin</text>
  <text x="710" y="197" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7c3aed">❌ 결핍 = 백색증</text>

  <!-- Down to Homogentisate -->
  <line x1="562" y1="188" x2="562" y2="212" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc09-s)"/>
  <rect x="506" y="216" width="112" height="26" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
  <text x="562" y="233" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Homogentisate</text>

  <!-- HGD enzyme & Alkaptonuria -->
  <line x1="562" y1="242" x2="562" y2="278" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc09-s)"/>
  <rect x="500" y="248" width="124" height="18" rx="9" fill="#4f46e5"/>
  <text x="562" y="260.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Homogentisate oxidase</text>
  <rect x="506" y="280" width="112" height="20" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="562" y="293.5" text-anchor="middle" font-size="9" font-weight="800" fill="#15803d">✨ Fumarate + AcAc</text>

  <rect x="634" y="220" width="142" height="54" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="705" y="238" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">❌ 결핍 = 알캅톤뇨증</text>
  <text x="705" y="253" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">호모젠티스산 축적</text>
  <text x="705" y="267" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">→ 흑색뇨 · 관절염!</text>

  <!-- Bottom Other AA Disorders -->
  <rect x="498" y="308" width="280" height="42" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="506" y="324" font-size="9.5" font-weight="800" fill="#0f172a">• MSUD(분지 α-keto DH↓): <tspan fill="#dc2626">Vit B₁</tspan> | 포르피리아: Heme↓</text>
  <text x="506" y="341" font-size="9.5" font-weight="800" fill="#0f172a">• 호모시스틴뇨증(CBS↓): 저하 비타민 = <tspan fill="#2563eb">B₁₂·엽산·B₆</tspan></text>
</svg>`
  },
  "bc-10": {
    title: "아라키돈산 COX/LOX 분기(효소·O₂·억제제) & 스핑고지질 4대장",
    focus: "🎯 여기 집중! PLA₂(스테로이드✕)→COX-1/2(-2 O₂, 아스피린✕)→TXA₂/PGI₂ vs 5-LOX(-O₂, Zileuton✕)→LT! 스핑고지질 4대장 결핍 효소 직관 매칭!",
    svg: `<svg viewBox="0 0 800 365" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc10-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc10-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-bc10-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="365" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="10" width="474" height="24" rx="8" fill="#0f172a"/>
  <text x="251" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">아라키돈산 COX / LOX 분기 &amp; 스핑고지질 4대장 (결핍 효소)</text>
  <!-- Legend Bar -->
  <g transform="translate(504, 10)">
    <rect x="0" y="0" width="282" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <rect x="8" y="4" width="66" height="16" rx="8" fill="#4f46e5"/>
    <text x="41" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 효소</text>
    <rect x="82" y="4" width="92" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="128" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔻 소모/투입</text>
    <rect x="182" y="4" width="92" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="228" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ 생성/방출</text>
  </g>

  <!-- ==================== LEFT HALF: ARACHIDONIC ACID ==================== -->
  <rect x="14" y="42" width="398" height="312" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>

  <!-- Membrane Phospholipid -->
  <rect x="130" y="50" width="166" height="24" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
  <text x="213" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">막 인지질 (Phospholipid)</text>

  <!-- PLA2 Arrow -->
  <line x1="213" y1="74" x2="213" y2="112" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc10-s)"/>
  <rect x="146" y="80" width="134" height="19" rx="9" fill="#4f46e5"/>
  <text x="213" y="93" text-anchor="middle" font-size="9.8" font-weight="800" fill="#ffffff">⚡ Phospholipase A₂</text>
  <rect x="288" y="81" width="108" height="18" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="342" y="93.5" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">💊 스테로이드 ✕ 억제</text>

  <!-- Arachidonic Acid -->
  <rect x="108" y="116" width="210" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="213" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">아라키돈산 (Arachidonic acid, 20:4)</text>

  <!-- Fork Arrows -->
  <path d="M 162 144 L 116 170" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-bc10-r)"/>
  <path d="M 264 144 L 310 170" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-bc10-b)"/>

  <!-- Branch 1: COX-1/2 -->
  <rect x="22" y="174" width="192" height="142" rx="8" fill="#fff5f5" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="36" y="180" width="88" height="18" rx="9" fill="#4f46e5"/>
  <text x="80" y="192.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ COX-1/2</text>
  <rect x="130" y="180" width="76" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="168" y="192.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">🔻 -2 O₂</text>

  <rect x="30" y="202" width="176" height="17" rx="4" fill="#dc2626"/>
  <text x="118" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">💊 NSAIDs · 아스피린 ✕ 억제!</text>

  <!-- PGH2 -->
  <rect x="86" y="224" width="64" height="20" rx="5" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <text x="118" y="238" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">PGH₂</text>

  <!-- Sub-branches from PGH2 -->
  <line x1="94" y1="244" x2="70" y2="258" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="142" y1="244" x2="164" y2="258" stroke="#16a34a" stroke-width="1.5"/>

  <rect x="28" y="258" width="88" height="16" rx="7" fill="#4f46e5"/>
  <text x="72" y="269.5" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">⚡ TXA₂ synthase</text>
  <rect x="28" y="277" width="88" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="72" y="291" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">✨ TXA₂</text>
  <text x="72" y="304" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">혈소판 응집·수축</text>

  <rect x="122" y="258" width="86" height="16" rx="7" fill="#4f46e5"/>
  <text x="165" y="269.5" text-anchor="middle" font-size="8.2" font-weight="800" fill="#ffffff">⚡ PGI₂ synthase</text>
  <rect x="122" y="277" width="86" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="165" y="291" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">✨ PGI₂ / PGE₂</text>
  <text x="165" y="304" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">혈관 확장·염증</text>

  <!-- Branch 2: 5-LOX -->
  <rect x="222" y="174" width="182" height="142" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="234" y="180" width="84" height="18" rx="9" fill="#4f46e5"/>
  <text x="276" y="192.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 5-LOX</text>
  <rect x="324" y="180" width="70" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="359" y="192.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">🔻 -O₂</text>

  <rect x="232" y="202" width="162" height="17" rx="4" fill="#2563eb"/>
  <text x="313" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">💊 Zileuton ✕ 억제!</text>

  <line x1="313" y1="220" x2="313" y2="238" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc10-b)"/>

  <rect x="232" y="242" width="162" height="66" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="313" y="259" text-anchor="middle" font-size="10.8" font-weight="800" fill="#15803d">✨ Leukotrienes</text>
  <text x="313" y="274" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">(LTC₄ / LTD₄ / LTE₄)</text>
  <text x="313" y="289" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">백혈구 · 3개 이중결합(triene)</text>
  <text x="313" y="302" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">기관지 수축 · 천식 유발!</text>

  <!-- Bottom Lipid Notes -->
  <text x="24" y="333" font-size="9.5" font-weight="700" fill="#334155">• 불포화 이중결합↑ → <tspan fill="#2563eb">녹는점↓</tspan> | 피하 저장 = <tspan fill="#d97706">TG</tspan> | 필수: Linoleic(ω-6)</text>
  <text x="24" y="347" font-size="9.5" font-weight="800" fill="#7c3aed">• 퍼옥시좀 ALD = 초장쇄 지방산 분해·수송 효소 결핍</text>

  <!-- ==================== RIGHT HALF: SPHINGOLIPIDOSES ==================== -->
  <rect x="422" y="42" width="364" height="312" rx="10" fill="#f5f3ff" stroke="#a78bfa" stroke-width="1.5"/>
  <rect x="430" y="50" width="348" height="22" rx="6" fill="#6d28d9"/>
  <text x="604" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">스핑고지질 4대장: 기질 → [❌ 결핍 효소] → 분해 불가(축적!)</text>

  <!-- 1. Tay-Sachs -->
  <rect x="430" y="80" width="348" height="58" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
  <text x="440" y="96" font-size="11" font-weight="800" fill="#dc2626">① 테이-삭스병 (Tay-Sachs)</text>
  <text x="770" y="96" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">지적장애·시력상실</text>
  <rect x="440" y="104" width="98" height="26" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="489" y="120.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">GM₂ Ganglioside</text>
  <line x1="538" y1="117" x2="554" y2="117" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="554" y="104" width="134" height="26" rx="13" fill="#dc2626"/>
  <text x="621" y="120.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">❌ Hexosaminidase A</text>
  <line x1="688" y1="117" x2="704" y2="117" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc10-r)"/>
  <rect x="708" y="104" width="62" height="26" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="739" y="120.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🚨 축적!</text>

  <!-- 2. Gaucher -->
  <rect x="430" y="144" width="348" height="58" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="440" y="160" font-size="11" font-weight="800" fill="#15803d">② 고셔병 (Gaucher)</text>
  <text x="770" y="160" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">간·비장 비대, 뼈 통증</text>
  <rect x="440" y="168" width="98" height="26" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="489" y="184.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">Glucocerebroside</text>
  <line x1="538" y1="181" x2="554" y2="181" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="554" y="168" width="134" height="26" rx="13" fill="#dc2626"/>
  <text x="621" y="184.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">❌ Glucocerebrosidase</text>
  <line x1="688" y1="181" x2="704" y2="181" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc10-r)"/>
  <rect x="708" y="168" width="62" height="26" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="739" y="184.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🚨 축적!</text>

  <!-- 3. Niemann-Pick -->
  <rect x="430" y="208" width="348" height="58" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="440" y="224" font-size="11" font-weight="800" fill="#1d4ed8">③ 니만-픽병 (Niemann-Pick)</text>
  <text x="770" y="224" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">간·비장 비대, 신경변성</text>
  <rect x="440" y="232" width="98" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="489" y="248.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">Sphingomyelin</text>
  <line x1="538" y1="245" x2="554" y2="245" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="554" y="232" width="134" height="26" rx="13" fill="#dc2626"/>
  <text x="621" y="248.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">❌ Sphingomyelinase</text>
  <line x1="688" y1="245" x2="704" y2="245" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc10-r)"/>
  <rect x="708" y="232" width="62" height="26" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="739" y="248.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🚨 축적!</text>

  <!-- 4. Fabry -->
  <rect x="430" y="272" width="348" height="58" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="440" y="288" font-size="11" font-weight="800" fill="#b45309">④ 파브리병 (Fabry)</text>
  <text x="770" y="288" text-anchor="end" font-size="9" font-weight="700" fill="#64748b">신부전·혈관각화종</text>
  <rect x="440" y="296" width="98" height="26" rx="6" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="489" y="312.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Gb₃ (Cer-trihex)</text>
  <line x1="538" y1="309" x2="554" y2="309" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="554" y="296" width="134" height="26" rx="13" fill="#dc2626"/>
  <text x="621" y="312.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">❌ α-Galactosidase A</text>
  <line x1="688" y1="309" x2="704" y2="309" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-bc10-r)"/>
  <rect x="708" y="296" width="62" height="26" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="739" y="312.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🚨 축적!</text>

  <text x="604" y="346" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">※ 크라베(Krabbe)=β-Galactosidase↓ | Niemann-Pick은 콜레스테롤 X!</text>
</svg>`
  },
  "bc-11": {
    title: "지방산 활성화·카르니틴 셔틀·β-산화(4효소)·합성(ACC/FAS)·케톤체",
    focus: "🎯 여기 집중! 활성화(-ATP, 세포질)→CPT-I(Malonyl-CoA✕)→β-산화 4효소(+FADH₂·+NADH·+Acetyl-CoA)! 합성=ACC(-ATP,+CO₂)→FAS(-NADPH)!",
    svg: `<svg viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc11-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-bc11-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc11-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="arr-bc11-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="370" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="10" width="474" height="24" rx="8" fill="#1e293b"/>
  <text x="251" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">지방산 활성화 · 카르니틴 셔틀 · β-산화 · 지방산 합성 · 케톤체</text>
  <!-- Legend Bar -->
  <g transform="translate(504, 10)">
    <rect x="0" y="0" width="282" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <rect x="8" y="4" width="66" height="16" rx="8" fill="#4f46e5"/>
    <text x="41" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 효소</text>
    <rect x="82" y="4" width="92" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="128" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔻 소모/투입</text>
    <rect x="182" y="4" width="92" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="228" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ 생성/방출</text>
  </g>

  <!-- ==================== LEFT: CYTOSOL ==================== -->
  <rect x="14" y="42" width="248" height="316" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="22" y="49" width="232" height="21" rx="6" fill="#1d4ed8"/>
  <text x="138" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">세포질 (Cytosol)</text>

  <!-- 1. Activation -->
  <rect x="22" y="76" width="232" height="106" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="32" y="92" font-size="10.8" font-weight="800" fill="#1e3a8a">① 지방산 활성화 (Thioester)</text>
  <text x="138" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">지방산 + CoA</text>
  <rect x="34" y="115" width="208" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="138" y="126.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 -ATP (→AMP+PPi, 2 ATP 상당)</text>
  <rect x="52" y="135" width="172" height="18" rx="9" fill="#4f46e5"/>
  <text x="138" y="147.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ Acyl-CoA synthetase</text>
  <rect x="70" y="157" width="136" height="20" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="138" y="171" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Fatty Acyl-CoA</text>

  <!-- 4. Fatty Acid Synthesis -->
  <rect x="22" y="190" width="232" height="160" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="30" y="196" width="154" height="18" rx="5" fill="#16a34a"/>
  <text x="107" y="209" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">④ 지방산 합성 (세포질!)</text>

  <text x="64" y="229" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Acetyl-CoA</text>
  <rect x="108" y="217" width="138" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="177" y="228.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +CO₂ · -ATP</text>

  <rect x="30" y="238" width="216" height="24" rx="9" fill="#312e81" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="138" y="249.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">⚡ ACC ★속도결정</text>
  <text x="138" y="259.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fde68a">(Biotin B₇ · Citrate 활성)</text>

  <rect x="74" y="267" width="128" height="20" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
  <text x="138" y="281" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Malonyl-CoA (3C)</text>

  <rect x="30" y="292" width="60" height="18" rx="9" fill="#4f46e5"/>
  <text x="60" y="304.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ FAS</text>
  <rect x="94" y="292" width="76" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="132" y="304.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b91c1c">🔻 -NADPH</text>
  <rect x="174" y="292" width="72" height="18" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="210" y="304.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#15803d">💨 +CO₂</text>

  <rect x="52" y="316" width="172" height="26" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="138" y="333" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">✨ Palmitate (16:0)</text>

  <!-- ==================== CENTER: CARNITINE SHUTTLE ==================== -->
  <rect x="272" y="64" width="108" height="222" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="326" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">🚪 카르니틴 셔틀</text>

  <rect x="280" y="96" width="92" height="36" rx="9" fill="#312e81" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="326" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ CPT-I ★</text>
  <text x="326" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fde68a">속도결정 (내막)</text>

  <!-- Arrow from Activation across CPT-I to Matrix -->
  <line x1="254" y1="167" x2="286" y2="146" stroke="#d97706" stroke-width="2.2" marker-end="url(#arr-bc11-o)"/>
  <line x1="366" y1="146" x2="394" y2="114" stroke="#d97706" stroke-width="2.2" marker-end="url(#arr-bc11-o)"/>

  <text x="326" y="160" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">긴사슬(C14+)</text>
  <text x="326" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">미토 기질 이동</text>

  <!-- Malonyl-CoA inhibition -->
  <rect x="278" y="218" width="96" height="36" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="326" y="233" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">❌ Malonyl-CoA</text>
  <text x="326" y="247" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">CPT-I 강력 억제!</text>
  <path d="M 202 277 L 326 277 L 326 256" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>

  <!-- ==================== RIGHT: MITOCHONDRIAL MATRIX ==================== -->
  <rect x="390" y="42" width="396" height="316" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
  <rect x="398" y="49" width="380" height="21" rx="6" fill="#b45309"/>
  <text x="588" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">미토콘드리아 기질 ("미기" = β-산화 &amp; 케톤체)</text>

  <!-- 2. Beta-Oxidation 4 Steps -->
  <rect x="398" y="76" width="380" height="148" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.4"/>
  <text x="408" y="92" font-size="10.8" font-weight="800" fill="#92400e">② β-산화 1회전 (4단계 효소 순환)</text>

  <!-- Step 1 -->
  <rect x="406" y="100" width="76" height="22" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="444" y="114.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Acyl-CoA</text>
  <line x1="482" y1="111" x2="496" y2="111" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc11-s)"/>
  <rect x="498" y="100" width="114" height="22" rx="11" fill="#4f46e5"/>
  <text x="555" y="114.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ 1. Acyl-CoA DH</text>
  <rect x="618" y="101" width="76" height="20" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="656" y="114.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">✨ +1 FADH₂</text>
  <text x="738" y="114.5" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">→ Enoyl-CoA</text>

  <!-- Step 2 -->
  <rect x="498" y="127" width="136" height="20" rx="10" fill="#4f46e5"/>
  <text x="566" y="140.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ 2. Enoyl-CoA hydratase</text>
  <rect x="640" y="128" width="56" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="668" y="140" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +H₂O</text>
  <text x="738" y="140" text-anchor="middle" font-size="8.8" font-weight="700" fill="#64748b">→ β-OH-Acyl</text>

  <!-- Step 3 -->
  <rect x="498" y="152" width="136" height="20" rx="10" fill="#4f46e5"/>
  <text x="566" y="165.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#ffffff">⚡ 3. β-OH-Acyl-CoA DH</text>
  <rect x="640" y="152" width="72" height="20" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="676" y="165.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">✨ +1 NADH</text>
  <text x="744" y="165" text-anchor="middle" font-size="8.8" font-weight="700" fill="#64748b">→ β-Keto</text>

  <!-- Step 4 -->
  <rect x="406" y="178" width="90" height="20" rx="10" fill="#4f46e5"/>
  <text x="451" y="191.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ 4. Thiolase</text>
  <rect x="500" y="179" width="54" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="527" y="191" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +CoA</text>
  <line x1="556" y1="188" x2="570" y2="188" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc11-g)"/>
  <rect x="574" y="177" width="114" height="22" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="631" y="191.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ +1 Acetyl-CoA(2C)</text>
  <rect x="692" y="178" width="80" height="20" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="732" y="191" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400e">Acyl-CoA(n-2)</text>

  <text x="588" y="216" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">ATP 크기: Palmitate(~106 ATP) &gt; Glucose(~32) &gt; 아미노산</text>

  <!-- Arrow down to Ketone Bodies -->
  <line x1="588" y1="224" x2="588" y2="238" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-bc11-p)"/>

  <!-- 3. Ketone Bodies -->
  <rect x="398" y="242" width="380" height="108" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="406" y="248" width="224" height="18" rx="5" fill="#7c3aed"/>
  <text x="518" y="261" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">③ 케톤체 (간 미토 · 기아/저탄고지/1형 당뇨)</text>

  <rect x="406" y="272" width="76" height="24" rx="6" fill="#ffffff" stroke="#7c3aed"/>
  <text x="444" y="287.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">2 Acetyl-CoA</text>
  <line x1="482" y1="284" x2="494" y2="284" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#arr-bc11-p)"/>
  <rect x="496" y="272" width="132" height="24" rx="11" fill="#4f46e5"/>
  <text x="562" y="287.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ HMG-CoA synthase/lyase</text>
  <line x1="628" y1="284" x2="640" y2="284" stroke="#16a34a" stroke-width="1.6" marker-end="url(#arr-bc11-g)"/>
  <rect x="642" y="270" width="128" height="28" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="706" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">✨ Acetoacetate</text>
  <text x="706" y="294.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#15803d">/ β-Hydroxybutyrate</text>

  <text x="588" y="316" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">→ 혈액 → 🧠 뇌 · 근육 이용 (기아 시 뇌 대체 에너지 = β-HB!)</text>
  <rect x="406" y="324" width="364" height="20" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="588" y="337.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">⚠ 간은 Succinyl-CoA transferase 없어 케톤체 사용 불가!</text>
</svg>`
  },
  "bc-12": {
    title: "콜레스테롤 합성(HMG-CoA 환원효소)·지단백질 효소(LPL/LCAT)·FH",
    focus: "🎯 여기 집중! HMG-CoA reductase(-2 NADPH, Statin✕) · LPL(ApoC-II, TG→FFA) · LCAT(ApoA-I, Chol→CE) · 밀도 HDL>LDL>VLDL>CM · FH=LDLR↓!",
    svg: `<svg viewBox="0 0 800 365" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc12-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc12-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-bc12-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="365" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="10" width="474" height="24" rx="8" fill="#1d4ed8"/>
  <text x="251" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">콜레스테롤 생합성(스타틴) &amp; 지단백질 대사 핵심 효소(LPL·LCAT·LDLR)</text>
  <!-- Legend Bar -->
  <g transform="translate(504, 10)">
    <rect x="0" y="0" width="282" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <rect x="8" y="4" width="66" height="16" rx="8" fill="#4f46e5"/>
    <text x="41" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 효소</text>
    <rect x="82" y="4" width="92" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="128" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔻 소모/투입</text>
    <rect x="182" y="4" width="92" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="228" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ 생성/방출</text>
  </g>

  <!-- ==================== TOP: CHOLESTEROL SYNTHESIS ==================== -->
  <rect x="14" y="42" width="772" height="114" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="24" y="50" width="290" height="20" rx="5" fill="#1e3a8a"/>
  <text x="169" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">① 콜레스테롤 생합성 (ER · 27C 전부 Acetyl-CoA 유래)</text>
  <text x="774" y="64" text-anchor="end" font-size="10" font-weight="700" fill="#475569">스테로이드 골격 = 6탄소 고리 3개 + 5탄소 고리 1개</text>

  <!-- Pathway nodes -->
  <rect x="24" y="92" width="86" height="32" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="67" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Acetyl-CoA</text>

  <line x1="110" y1="108" x2="136" y2="108" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc12-s)"/>

  <rect x="140" y="92" width="84" height="32" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="182" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">HMG-CoA</text>

  <!-- Rate-limiting step arrow -->
  <line x1="224" y1="108" x2="462" y2="108" stroke="#334155" stroke-width="2.2" marker-end="url(#arr-bc12-s)"/>

  <!-- Statin inhibition badge above -->
  <rect x="234" y="75" width="136" height="18" rx="5" fill="#dc2626"/>
  <text x="302" y="87.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">💊 Statin ✕ 경쟁적 억제!</text>
  <!-- -2 NADPH badge above right -->
  <rect x="376" y="75" width="80" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="416" y="87.5" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">🔻 -2 NADPH</text>

  <!-- HMG-CoA reductase pill below arrow -->
  <rect x="244" y="116" width="198" height="24" rx="12" fill="#312e81" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="343" y="131.5" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">⚡ HMG-CoA reductase ★속도결정</text>

  <!-- Mevalonate -->
  <rect x="466" y="92" width="88" height="32" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>
  <text x="510" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Mevalonate</text>

  <line x1="554" y1="108" x2="578" y2="108" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc12-s)"/>

  <!-- Squalene -->
  <rect x="582" y="92" width="76" height="32" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
  <text x="620" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Squalene</text>

  <line x1="658" y1="108" x2="680" y2="108" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc12-g)"/>

  <!-- Cholesterol -->
  <rect x="684" y="88" width="92" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="730" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">✨ Cholesterol</text>
  <text x="730" y="121" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">(27탄소)</text>

  <!-- ==================== BOTTOM: LIPOPROTEINS & ENZYMES ==================== -->
  <rect x="14" y="166" width="538" height="188" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
  <rect x="24" y="173" width="320" height="20" rx="5" fill="#0f172a"/>
  <text x="184" y="187" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">② 지단백질 대사 핵심 효소 &amp; 크기·밀도 시소</text>

  <!-- CM / VLDL -->
  <circle cx="62" cy="236" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="62" y="232" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">CM / VLDL</text>
  <text x="62" y="246" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">TG 풍부</text>

  <!-- Arrow with LPL -->
  <line x1="90" y1="236" x2="226" y2="236" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc12-s)"/>
  <rect x="100" y="206" width="116" height="22" rx="11" fill="#4f46e5"/>
  <text x="158" y="220.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">⚡ LPL (ApoC-II 활성)</text>
  <rect x="96" y="244" width="124" height="24" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="158" y="255.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ TG 분해 →</text>
  <text x="158" y="265" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">유리지방산(FFA) 방출</text>

  <!-- Remnant / IDL -->
  <circle cx="254" cy="236" r="22" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="254" y="234" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">Remnant</text>
  <text x="254" y="246" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9a3412">/ IDL</text>

  <line x1="276" y1="236" x2="300" y2="236" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc12-s)"/>

  <!-- LDL -->
  <circle cx="324" cy="236" r="19" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="324" y="240" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">LDL</text>
  <text x="324" y="268" text-anchor="middle" font-size="8.8" font-weight="800" fill="#dc2626">간→말초 Chol</text>
  <rect x="278" y="274" width="92" height="18" rx="9" fill="#4f46e5"/>
  <text x="324" y="286.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ LDL 수용체</text>

  <!-- HDL + LCAT -->
  <rect x="386" y="198" width="156" height="96" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <circle cx="412" cy="224" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="412" y="228" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">HDL</text>
  <text x="482" y="220" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">말초→간 역수송</text>
  <text x="482" y="233" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">(동맥경화 예방)</text>
  <rect x="394" y="242" width="140" height="18" rx="9" fill="#4f46e5"/>
  <text x="464" y="254.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ LCAT (ApoA-I 활성)</text>
  <rect x="394" y="264" width="140" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.1"/>
  <text x="464" y="275.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ 유리 Chol →</text>
  <text x="464" y="285" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">콜레스테롤 에스터(CE)</text>

  <!-- Seesaw Scale Bar -->
  <rect x="24" y="302" width="518" height="42" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="258" y1="316" x2="36" y2="316" stroke="#d97706" stroke-width="2.2" marker-end="url(#arr-bc12-o)"/>
  <text x="150" y="334" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">크기↑: CM &gt; VLDL &gt; LDL &gt; HDL</text>
  <line x1="306" y1="316" x2="530" y2="316" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arr-bc12-g)"/>
  <text x="418" y="334" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">🎯 밀도↑: HDL &gt; LDL &gt; VLDL &gt; CM</text>

  <!-- ==================== BOTTOM RIGHT: FH ==================== -->
  <rect x="562" y="166" width="224" height="188" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
  <rect x="572" y="174" width="204" height="22" rx="6" fill="#dc2626"/>
  <text x="674" y="189" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🎯 가족성 고콜레스테롤혈증 (FH)</text>

  <rect x="574" y="204" width="200" height="32" rx="7" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
  <text x="674" y="224" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">❌ LDL 수용체(LDLR) 결핍!</text>

  <text x="576" y="254" font-size="10.2" font-weight="700" fill="#1e293b">• 혈중 LDL 제거 불가 → 고LDL혈증</text>
  <text x="576" y="274" font-size="10.2" font-weight="700" fill="#1e293b">• 산화 LDL → 대식세포 탐식</text>
  <text x="576" y="294" font-size="10.2" font-weight="800" fill="#dc2626">→ 거품세포(Foam cell) · 동맥경화</text>
  <rect x="574" y="310" width="200" height="32" rx="6" fill="#fee2e2" stroke="#fca5a5"/>
  <text x="674" y="324" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">⚠ 함정 주의: HDL 수용체 결핍 X</text>
  <text x="674" y="337" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">ApoE 과생성 X (제2형 고지혈증)</text>
</svg>`
  },
  "bc-13": {
    title: "퓨린·피리미딘 합성(PRPP·CPS-II·RNR·TS) & 분해·구제 질환 3대장",
    focus: "🎯 여기 집중! PRPP(-ATP)→퓨린(PRPP amidotransferase★, IMP→AMP/GMP) vs 피리미딘(CPS-II★, -2 ATP, TS→5-FU✕)! 분해 XO(-O₂→요산·통풍)!",
    svg: `<svg viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc13-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc13-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc13-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="370" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="10" width="474" height="24" rx="8" fill="#1e293b"/>
  <text x="251" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">퓨린 · 피리미딘 신생합성 (PRPP) &amp; 분해 · 구제 효소</text>
  <!-- Legend Bar -->
  <g transform="translate(504, 10)">
    <rect x="0" y="0" width="282" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <rect x="8" y="4" width="66" height="16" rx="8" fill="#4f46e5"/>
    <text x="41" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 효소</text>
    <rect x="82" y="4" width="92" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="128" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔻 소모/투입</text>
    <rect x="182" y="4" width="92" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="228" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ 생성/방출</text>
  </g>

  <!-- ==================== LEFT: SYNTHESIS ==================== -->
  <rect x="14" y="42" width="504" height="316" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>

  <!-- Common PRPP Synthesis Strip -->
  <rect x="22" y="50" width="488" height="46" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <rect x="30" y="60" width="80" height="26" rx="6" fill="#ffffff" stroke="#d97706"/>
  <text x="70" y="77" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Ribose-5-P</text>
  <line x1="110" y1="73" x2="292" y2="73" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-bc13-s)"/>
  <rect x="120" y="54" width="56" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="148" y="65.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 -ATP</text>
  <rect x="180" y="54" width="106" height="18" rx="9" fill="#4f46e5"/>
  <text x="233" y="66.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ PRPP synthetase</text>
  <rect x="296" y="58" width="66" height="30" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="329" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">PRPP</text>
  <text x="434" y="76" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">퓨린·피리미딘 공통 중간체</text>

  <!-- 1. Purine Synthesis -->
  <rect x="22" y="104" width="488" height="118" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="32" y="120" font-size="10.8" font-weight="800" fill="#1d4ed8">① 퓨린 합성 (PRPP 위에 고리 조립 → IMP → AMP / GMP)</text>

  <rect x="30" y="138" width="48" height="24" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="54" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">PRPP</text>

  <line x1="78" y1="150" x2="236" y2="150" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc13-b)"/>
  <rect x="86" y="128" width="142" height="20" rx="10" fill="#312e81" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="157" y="141.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ PRPP amidotransferase ★</text>
  <rect x="122" y="154" width="70" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="157" y="165.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +Gln</text>

  <rect x="240" y="132" width="48" height="36" rx="7" fill="#1d4ed8"/>
  <text x="264" y="155" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">IMP</text>

  <!-- IMP -> AMP / GMP -->
  <line x1="288" y1="142" x2="312" y2="136" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc13-b)"/>
  <line x1="288" y1="158" x2="312" y2="164" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bc13-b)"/>

  <rect x="316" y="124" width="186" height="24" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="342" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">AMP</text>
  <rect x="368" y="128" width="128" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="432" y="139.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +Asp · -GTP (A-A)</text>

  <rect x="316" y="154" width="186" height="24" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="342" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">GMP</text>
  <rect x="368" y="158" width="128" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="432" y="169.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 +Gln · -ATP (G-G)</text>

  <!-- DNA용 Ribonucleotide reductase strip -->
  <rect x="30" y="186" width="472" height="28" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="72" y="204" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">DNA용: NDP</text>
  <line x1="112" y1="200" x2="128" y2="200" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc13-s)"/>
  <rect x="132" y="191" width="152" height="18" rx="9" fill="#4f46e5"/>
  <text x="208" y="203.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ Ribonucleotide reductase</text>
  <rect x="290" y="192" width="76" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="328" y="203.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 -NADPH</text>
  <line x1="370" y1="200" x2="388" y2="200" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc13-g)"/>
  <rect x="392" y="191" width="98" height="18" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="441" y="203.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ dNDP (DNA)</text>

  <!-- 2. Pyrimidine Synthesis -->
  <rect x="22" y="230" width="488" height="120" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="32" y="246" font-size="10.8" font-weight="800" fill="#15803d">② 피리미딘 합성 (고리 먼저 조립 → PRPP 결합 → OMP)</text>

  <!-- Row 1 of Pyrimidine -->
  <rect x="30" y="256" width="66" height="24" rx="6" fill="#ffffff" stroke="#16a34a"/>
  <text x="63" y="272" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Gln + CO₂</text>
  <rect x="102" y="252" width="60" height="15" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="132" y="262.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -2 ATP</text>
  <rect x="100" y="270" width="76" height="18" rx="9" fill="#312e81" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="138" y="282.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ CPS-II ★</text>

  <line x1="176" y1="268" x2="190" y2="268" stroke="#16a34a" stroke-width="1.6" marker-end="url(#arr-bc13-g)"/>
  <rect x="194" y="256" width="84" height="24" rx="6" fill="#ffffff" stroke="#16a34a"/>
  <text x="236" y="272" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0f172a">Carbamoyl-P</text>

  <line x1="278" y1="268" x2="294" y2="268" stroke="#16a34a" stroke-width="1.6" marker-end="url(#arr-bc13-g)"/>
  <rect x="298" y="256" width="110" height="24" rx="6" fill="#ffffff" stroke="#16a34a"/>
  <text x="353" y="272" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">Orotate (+PRPP)</text>

  <line x1="408" y1="268" x2="424" y2="268" stroke="#16a34a" stroke-width="1.6" marker-end="url(#arr-bc13-g)"/>
  <rect x="428" y="256" width="72" height="24" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="464" y="272" text-anchor="middle" font-size="9.8" font-weight="800" fill="#15803d">OMP→UMP</text>

  <!-- Row 2 of Pyrimidine: dUMP -> dTMP -->
  <rect x="30" y="302" width="54" height="24" rx="6" fill="#ffffff" stroke="#16a34a"/>
  <text x="57" y="318" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">dUMP</text>
  <line x1="84" y1="314" x2="104" y2="314" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc13-g)"/>
  <rect x="108" y="296" width="136" height="20" rx="10" fill="#4f46e5"/>
  <text x="176" y="309.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ Thymidylate synthase</text>
  <rect x="108" y="319" width="136" height="16" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="176" y="330.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">💊 5-FU ✕ | 엽산(MTX→DHFR✕)</text>
  <line x1="244" y1="314" x2="266" y2="314" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arr-bc13-g)"/>
  <rect x="270" y="300" width="84" height="28" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="312" y="318" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">✨ dTMP</text>
  <text x="430" y="318" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">RNA만 Uracil(U)!</text>

  <!-- ==================== RIGHT: DEGRADATION & SALVAGE ==================== -->
  <rect x="528" y="42" width="258" height="316" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="536" y="50" width="242" height="22" rx="6" fill="#dc2626"/>
  <text x="657" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">퓨린 분해 &amp; 구제 효소 질환 3대장</text>

  <!-- 1. Xanthine Oxidase -> Uric Acid -->
  <rect x="536" y="80" width="242" height="114" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>
  <text x="546" y="96" font-size="10.8" font-weight="800" fill="#dc2626">① 퓨린 분해 → 통풍 (Gout)</text>
  <text x="657" y="112" text-anchor="middle" font-size="9.8" font-weight="800" fill="#334155">Hypoxanthine / Xanthine</text>
  <rect x="546" y="118" width="126" height="18" rx="9" fill="#4f46e5"/>
  <text x="609" y="130.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Xanthine oxidase</text>
  <rect x="678" y="118" width="54" height="18" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="705" y="130.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 -O₂</text>
  <rect x="546" y="140" width="222" height="18" rx="5" fill="#dc2626"/>
  <text x="657" y="152.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">💊 Allopurinol ✕ XO 억제 치료!</text>
  <rect x="546" y="162" width="222" height="24" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="657" y="178" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">✨ +요산(Uric acid) → 관절 침착</text>

  <!-- 2. HGPRT -> Lesch-Nyhan -->
  <rect x="536" y="202" width="242" height="70" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="546" y="218" font-size="10.8" font-weight="800" fill="#b45309">② 구제효소 HGPRT 결핍</text>
  <rect x="546" y="224" width="100" height="18" rx="9" fill="#dc2626"/>
  <text x="596" y="236.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">❌ HGPRT 결핍</text>
  <text x="654" y="236.5" font-size="10" font-weight="800" fill="#92400e">→ Lesch-Nyhan</text>
  <text x="546" y="259" font-size="9.5" font-weight="700" fill="#334155">X-연관 열성 · 요산 과다 + <tspan fill="#dc2626" font-weight="800">자해 행동!</tspan></text>

  <!-- 3. ADA -> SCID -->
  <rect x="536" y="280" width="242" height="70" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="546" y="296" font-size="10.8" font-weight="800" fill="#6d28d9">③ 분해효소 ADA 결핍</text>
  <rect x="546" y="302" width="94" height="18" rx="9" fill="#dc2626"/>
  <text x="593" y="314.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">❌ ADA 결핍</text>
  <text x="648" y="314.5" font-size="10" font-weight="800" fill="#5b21b6">→ SCID (면역결핍)</text>
  <text x="546" y="337" font-size="9.5" font-weight="700" fill="#334155">dATP 축적 → RNR 억제 → T/B 림프구 사멸</text>
</svg>`
  },
  "bc-14": {
    title: "DNA 복제(6효소)·전사(RNA Pol II/Spliceosome)·번역(리보솜) 입출력",
    focus: "🎯 여기 집중! 복제: Helicase(-ATP)·Primase·DNA Pol III(-dNTP,+PPi)·Pol I·Ligase(-ATP)! 전사: RNA Pol II(-NTP,+PPi)! 번역: aa-tRNA(-ATP)·리보솜(-GTP)!",
    svg: `<svg viewBox="0 0 800 370" xmlns="http://www.w3.org/2000/svg" font-family="'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif">
  <defs>
    <marker id="arr-bc14-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arr-bc14-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-bc14-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="800" height="370" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Top Header + Legend -->
  <rect x="14" y="10" width="474" height="24" rx="8" fill="#1d4ed8"/>
  <text x="251" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">센트럴 도그마: DNA 복제 · 전사 · 번역 (핵심 효소 &amp; 소모/생성)</text>
  <!-- Legend Bar -->
  <g transform="translate(504, 10)">
    <rect x="0" y="0" width="282" height="24" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <rect x="8" y="4" width="66" height="16" rx="8" fill="#4f46e5"/>
    <text x="41" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">⚡ 효소</text>
    <rect x="82" y="4" width="92" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="128" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">🔻 소모/투입</text>
    <rect x="182" y="4" width="92" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
    <text x="228" y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">✨ 생성/방출</text>
  </g>

  <!-- ==================== ROW 1: DNA REPLICATION ==================== -->
  <rect x="14" y="42" width="772" height="128" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="22" y="49" width="276" height="20" rx="5" fill="#1e3a8a"/>
  <text x="160" y="63" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">① DNA 복제 (Replication · 5'→3' 신장 · 프라이머 필수!)</text>
  <rect x="526" y="49" width="252" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="652" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">🎯 NER 결함 → 색소성건피증 | Telomerase 말단연장</text>

  <!-- 6 Enzymes pipeline in 2 clean rows inside Replication box -->
  <!-- Step 1: Topoisomerase -->
  <rect x="22" y="76" width="120" height="84" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
  <rect x="28" y="82" width="108" height="18" rx="9" fill="#4f46e5"/>
  <text x="82" y="94.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">⚡ Topoisomerase</text>
  <text x="82" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">초나선 해소</text>
  <text x="82" y="129" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">(DNA gyrase)</text>
  <rect x="30" y="137" width="104" height="16" rx="4" fill="#fee2e2" stroke="#dc2626"/>
  <text x="82" y="148.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">💊 Etoposide ✕</text>

  <line x1="142" y1="118" x2="152" y2="118" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc14-s)"/>

  <!-- Step 2: Helicase -->
  <rect x="154" y="76" width="110" height="84" rx="7" fill="#fffbeb" stroke="#fcd34d"/>
  <rect x="162" y="82" width="94" height="18" rx="9" fill="#4f46e5"/>
  <text x="209" y="94.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Helicase</text>
  <rect x="174" y="104" width="70" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="209" y="115.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 -ATP</text>
  <text x="209" y="135" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">이중나선 풀기</text>
  <text x="209" y="149" text-anchor="middle" font-size="8.5" font-weight="700" fill="#64748b">(수소결합 절단)</text>

  <line x1="264" y1="118" x2="274" y2="118" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc14-s)"/>

  <!-- Step 3: Primase -->
  <rect x="276" y="76" width="106" height="84" rx="7" fill="#f0fdf4" stroke="#86efac"/>
  <rect x="284" y="82" width="90" height="18" rx="9" fill="#4f46e5"/>
  <text x="329" y="94.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Primase</text>
  <rect x="286" y="104" width="86" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="329" y="115.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ RNA primer</text>
  <text x="329" y="135" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534">프라이머 합성</text>
  <text x="329" y="149" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">(복제 전용! 전사X)</text>

  <line x1="382" y1="118" x2="392" y2="118" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc14-s)"/>

  <!-- Step 4: DNA Pol III -->
  <rect x="394" y="76" width="144" height="84" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="412" y="82" width="108" height="18" rx="9" fill="#312e81" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="466" y="94.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">⚡ DNA Pol III ★</text>
  <rect x="402" y="104" width="62" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="433" y="115.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -dNTP</text>
  <rect x="468" y="104" width="62" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="499" y="115.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#15803d">✨ +PPi</text>
  <text x="466" y="135" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">5'→3' 주 신장</text>
  <text x="466" y="149" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2563eb">(3'→5' 교정 proofreading)</text>

  <line x1="538" y1="118" x2="548" y2="118" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc14-s)"/>

  <!-- Step 5: DNA Pol I -->
  <rect x="550" y="76" width="108" height="84" rx="7" fill="#eff6ff" stroke="#93c5fd"/>
  <rect x="560" y="82" width="88" height="18" rx="9" fill="#4f46e5"/>
  <text x="604" y="94.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ DNA Pol I</text>
  <text x="604" y="118" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">RNA primer 제거</text>
  <text x="604" y="133" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">&amp; DNA 메우기</text>
  <text x="604" y="149" text-anchor="middle" font-size="8.2" font-weight="700" fill="#64748b">(5'→3' exo 활성)</text>

  <line x1="658" y1="118" x2="668" y2="118" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-bc14-s)"/>

  <!-- Step 6: DNA Ligase -->
  <rect x="670" y="76" width="108" height="84" rx="7" fill="#f5f3ff" stroke="#a78bfa"/>
  <rect x="678" y="82" width="92" height="18" rx="9" fill="#4f46e5"/>
  <text x="724" y="94.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ DNA Ligase</text>
  <rect x="688" y="104" width="72" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="724" y="115.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#b91c1c">🔻 -ATP</text>
  <text x="724" y="135" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">오카자키 절편</text>
  <text x="724" y="149" text-anchor="middle" font-size="9.2" font-weight="800" fill="#5b21b6">인산디에스터 연결</text>

  <!-- ==================== ROW 2: TRANSCRIPTION & SPLICING ==================== -->
  <rect x="14" y="178" width="772" height="86" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="22" y="185" width="234" height="19" rx="5" fill="#15803d"/>
  <text x="139" y="198" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">② 전사 &amp; RNA 가공 (진핵 핵 · 프라이머 X)</text>

  <rect x="24" y="216" width="60" height="32" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
  <text x="54" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">DNA</text>

  <line x1="84" y1="232" x2="230" y2="232" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc14-g)"/>
  <rect x="92" y="210" width="128" height="18" rx="9" fill="#4f46e5"/>
  <text x="156" y="222.5" text-anchor="middle" font-size="9.2" font-weight="800" fill="#ffffff">⚡ RNA Pol II (TATA)</text>
  <rect x="92" y="236" width="60" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="122" y="247.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b91c1c">🔻 -NTP</text>
  <rect x="156" y="236" width="62" height="16" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="187" y="247.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#15803d">✨ +PPi</text>

  <rect x="234" y="216" width="76" height="32" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
  <text x="272" y="236" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">pre-mRNA</text>

  <line x1="310" y1="232" x2="484" y2="232" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc14-g)"/>
  <rect x="320" y="210" width="154" height="18" rx="9" fill="#4f46e5"/>
  <text x="397" y="222.5" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">⚡ Spliceosome (snRNA)</text>
  <rect x="316" y="236" width="162" height="18" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
  <text x="397" y="248.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#15803d">✨ Intron 제거 · 5'-Cap/3'-PolyA</text>

  <rect x="488" y="216" width="70" height="32" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="523" y="236" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">mRNA</text>

  <!-- Right callout in Row 2 -->
  <rect x="570" y="186" width="208" height="70" rx="7" fill="#ffffff" stroke="#86efac"/>
  <text x="580" y="203" font-size="9.5" font-weight="800" fill="#1e3a8a">• 원핵 Operon: lac = Glc↓+Lac↑</text>
  <text x="580" y="220" font-size="9.5" font-weight="700" fill="#dc2626">• 💊 Rifampicin ✕ 세균 RNA pol</text>
  <text x="580" y="237" font-size="9.5" font-weight="700" fill="#334155">• Exon 연결! (oligo-dT로 mRNA 분리)</text>
  <text x="580" y="251" font-size="9" font-weight="700" fill="#64748b">• miRNA(번역억제) vs siRNA(절단)</text>

  <!-- ==================== ROW 3: TRANSLATION ==================== -->
  <rect x="14" y="272" width="772" height="86" rx="10" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <rect x="22" y="279" width="234" height="19" rx="5" fill="#6d28d9"/>
  <text x="139" y="292" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">③ 번역 (Translation · 리보솜 · 첫 AUG→종결)</text>

  <rect x="24" y="308" width="82" height="34" rx="6" fill="#ffffff" stroke="#7c3aed"/>
  <text x="65" y="323" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">아미노산</text>
  <text x="65" y="336" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">+ tRNA</text>

  <line x1="106" y1="325" x2="262" y2="325" stroke="#334155" stroke-width="2" marker-end="url(#arr-bc14-s)"/>
  <rect x="112" y="303" width="144" height="18" rx="9" fill="#4f46e5"/>
  <text x="184" y="315.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Aminoacyl-tRNA synthetase</text>
  <rect x="116" y="329" width="136" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="184" y="340.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -ATP (→AMP+PPi)</text>

  <rect x="266" y="308" width="66" height="34" rx="6" fill="#ffffff" stroke="#7c3aed"/>
  <text x="299" y="323" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">aa-tRNA</text>
  <text x="299" y="336" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">+ mRNA</text>

  <line x1="332" y1="325" x2="494" y2="325" stroke="#16a34a" stroke-width="2" marker-end="url(#arr-bc14-g)"/>
  <rect x="338" y="303" width="150" height="18" rx="9" fill="#312e81" stroke="#f59e0b" stroke-width="1.3"/>
  <text x="413" y="315.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">⚡ Ribosome (Peptidyl transf.)</text>
  <rect x="342" y="329" width="142" height="16" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="413" y="340.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b91c1c">🔻 -GTP (개시·신장·종결)</text>

  <rect x="498" y="308" width="64" height="34" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="530" y="324" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">✨ 단백질</text>
  <text x="530" y="337" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">폴리펩타이드</text>

  <!-- Right callout in Row 3 -->
  <rect x="570" y="280" width="208" height="70" rx="7" fill="#ffffff" stroke="#c4b5fd"/>
  <text x="580" y="297" font-size="9.5" font-weight="800" fill="#5b21b6">• 개시: Met-tRNA (첫 AUG 앞 버림)</text>
  <text x="580" y="314" font-size="9.5" font-weight="700" fill="#dc2626">• 💊 Tetracycline(30S)·Chloram(50S)</text>
  <text x="580" y="331" font-size="9.5" font-weight="700" fill="#334155">• Nonsense=조기종결 / Nonstop=길어짐</text>
  <text x="580" y="345" font-size="9" font-weight="700" fill="#64748b">• CFTR Cl⁻ 채널 돌연변이 → 낭포성섬유증</text>
</svg>`
  }
};
