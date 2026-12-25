window.DATA_BIOCHEM = [
  {
    id: "bc-01",
    category: "1. 탄수화물 대사",
    name: "해당과정(Glycolysis)·발효·이당류·Warburg 효과",
    summary: "세포질에서 포도당이 피루브산으로 분해되는 <strong>해당과정 10단계(Embden-Meyerhof 경로)</strong>, 3대 비가역 효소와 <strong>ATP 소모/생성 키나제 4형제</strong>, PK 결핍 용혈성 빈혈, 혐기적 발효, 이당류 소화를 완벽 정리합니다.",
    keyPoints: [
      "<strong>해당과정(Embden-Meyerhof pathway) 기본</strong>: 세포질에서 진행. 포도당 1분자 → 2 피루브산 + <strong>알짜 2 ATP</strong>(2 소비, 4 생성) + 2 NADH. 갈락토스·만노스·과당도 진입 가능. <strong>일어나지 않는 반응 = 가인산분해(phosphorolysis)</strong> (글리코겐 분해 반응!).",
      "<strong>3대 비가역(조절) 효소</strong>: ① <strong>Hexokinase(HK) / Glucokinase</strong> (Glucose → G6P, ATP 소비) ② <strong>Phosphofructokinase-1 (PFK-1)</strong> (F6P → F1,6BP, ATP 소비, <u>속도 결정 단계</u>, 사량체 알로스테릭 효소) ③ <strong>Pyruvate kinase (PK)</strong> (PEP → Pyruvate, ATP 2개 생성).",
      "<strong>효소 조절 핵심</strong>: ① <strong>PFK-1</strong>: <strong>Fructose 2,6-bisphosphate(F2,6BP)</strong>·AMP·ADP가 강력 활성화 / ATP·Citrate가 억제 ② <strong>Pyruvate kinase</strong>: F1,6BP가 피드포워드 활성화 / <strong>Acetyl-CoA</strong>·ATP·Alanine·긴사슬지방산이 억제.",
      "<strong>특수 단계 효소</strong>: <strong>Enolase</strong> = 2-PG에서 물 1분자 빠져나가는 <strong>탈수반응</strong> → 고에너지 물질인 <strong>PEP(Phosphoenolpyruvate)</strong> 생성! <code>Gluconokinase</code>는 해당과정 효소가 아님!",
      "<strong>Pyruvate kinase(PK) 결핍</strong>: 미토콘드리아가 없는 성숙 적혈구에서 <strong>기질수준 인산화 ATP 생산 급감</strong> → Na⁺/K⁺-ATPase 정지 → <strong>만성 용혈성 빈혈</strong> (무기질 Mg²⁺/K⁺ 요구).",
      "<strong>혐기적 발효 & Warburg 효과</strong>: ① 인체 근육 혐기적 최종산물 = <strong>젖산(Lactate)</strong> (효소: Lactate dehydrogenase) ② 효모 에탄올 발효 첫 효소 = <strong>Pyruvate decarboxylase</strong>(TPP 필요) ③ <strong>Warburg effect</strong> = 암세포가 산소가 충분해도 미토콘드리아 호흡 대신 해당과정(호기성 해당)을 폭증시키는 현상.",
      "<strong>이당류 & 당 수송</strong>: ① <strong>Maltose(엿당)</strong> = D-glucose 2분자 α-1,4 결합(포유류 소화 O; 녹말 α-1,4 분해 = <strong>amylase</strong>) ② Cellobiose = β-1,4(소화 X), Sucrose = α,β-1,2, Lactose = Gal+Glc β-1,4 ③ 적혈구 포도당 투과효소(GLUT) 수송 = <strong>촉진확산</strong>."
    ],
    mnemonics: [
      { tag: "나의 안키 암기법", title: "해당과정 ATP 4형제 (Kinase 4명)", text: "이름 끝에 <strong>kinase</strong>가 붙은 4형제!<br>• 앞부분 2명 (<strong>Hexokinase, Phosphofructokinase-1</strong>) = <strong>ATP 씀 (-2 ATP)</strong><br>• 뒷부분 2명 (<strong>Phosphoglycerate kinase, Pyruvate kinase</strong>) = <strong>ATP 범 (+4 ATP, 기질수준 인산화)</strong>!" },
      { tag: "나의 안키 해설", title: "가인산분해(phosphorolysis) 함정", text: "물 대신 Pi로 결합 끊는 <strong>가인산분해</strong>는 해당과정이 아니라 <strong>글리코겐 분해(glycogen phosphorylase)</strong> 반응!" }
    ],
    traps: [
      "<code>glucose 1분자 분해 시 알짜 4 ATP 형성</code> → <strong>오답!</strong> 총 4 생성 - 2 소비 = <strong>알짜 2 ATP</strong>.",
      "<code>혐기적 조건에서 pyruvate → 에탄올 효소</code>: 젖산은 lactate dehydrogenase, 에탄올은 <strong>pyruvate decarboxylase</strong>!"
    ]
  },
  {
    id: "bc-02",
    category: "1. 탄수화물 대사",
    name: "피루브산 산화(PDH)와 TCA 회로(Citric Acid Cycle)",
    summary: "피루브산이 Acetyl-CoA로 전환되는 <strong>PDH 복합체</strong>와 미토콘드리아 기질의 <strong>TCA 회로 8단계 중간체·효소·조절인자·아미노산 진입점</strong>을 총정리합니다.",
    keyPoints: [
      "<strong>피루브산 산화 (PDH complex)</strong>: Pyruvate → <strong>Acetyl-CoA</strong> + CO₂ + NADH (산화적 탈탄산)<br>• <strong>장소 &amp; 가역성</strong>: <strong>미토콘드리아 기질(matrix)</strong>에서 일어나는 <strong>비가역 반응</strong> (지방산 → Acetyl-CoA가 피루브산을 거쳐 포도당으로 역류할 수 없는 핵심 이유)<br>• <strong>3가지 효소 (E1 · E2 · E3)</strong>:<br>&nbsp;&nbsp;- <code>E1</code> (피루브산 탈수소효소): <strong>TPP(Vit B₁)</strong> 사용 → 탈탄산(<strong>CO₂ 방출</strong>)<br>&nbsp;&nbsp;- <code>E2</code> (디하이드로리포일 트랜스아세틸레이스): <strong>Lipoate, CoA(B₅)</strong> 사용 → <strong>Acetyl-CoA 생성</strong><br>&nbsp;&nbsp;- <code>E3</code> (디하이드로리포일 탈수소효소): <strong>FAD(B₂), NAD⁺(B₃)</strong> 사용 → <strong>NADH 생성</strong><br>• <strong>조절 (알로스테릭 &amp; 인산화)</strong>:<br>&nbsp;&nbsp;- <strong>알로스테릭 억제</strong>: 고농도 <strong>ATP · NADH · Acetyl-CoA</strong> ↔ <strong>알로스테릭 활성</strong>: 고농도 <strong>AMP(ADP) · NAD⁺ · CoA · Pyruvate · Ca²⁺(근육)</strong><br>&nbsp;&nbsp;- <strong>인산화 조절</strong>: <code>PDH kinase</code>(ATP·NADH·Acetyl-CoA 활성) → 인산화 → <strong>비활성</strong> ↔ <code>PDH phosphatase</code>(Ca²⁺·인슐린 활성) → 탈인산화 → <strong>활성</strong><br>• <strong>단골 연계 함정</strong>:<br>&nbsp;&nbsp;- <strong>α-케토글루타르산 탈수소효소(TCA)</strong>: PDH와 필수 조효소 5종 완전 동일 (TPP, Lipoate, CoA, FAD, NAD⁺)<br>&nbsp;&nbsp;- <strong>비소(As) · 수은(Hg) 독성</strong>: <strong>Lipoate의 -SH기</strong>에 결합해 PDH complex 억제<br>&nbsp;&nbsp;- <strong>비타민 B₁(티아민) 결핍</strong>: TPP 부족 → 피루브산이 Acetyl-CoA로 못 가고 <strong>젖산 축적</strong> (각기병, 베르니케-코르사코프 증후군)<br>• <strong>조효소 5종 암기 팁</strong>: 비타민 번호 순서대로 <strong>B₁(TPP) · B₂(FAD) · B₃(NAD⁺) · B₅(CoA) + Lipoate</strong> → <strong>\"1·2·3·5에 리포산\"</strong>",
      "<strong>TCA 회로 중간체 순서</strong>: <strong>Citrate</strong> → cis-Aconitate → <strong>Isocitrate</strong> → (CO₂, NADH) → <strong>α-Ketoglutarate</strong> → (CO₂, NADH) → <strong>Succinyl-CoA</strong> → (GTP) → <strong>Succinate</strong> → (FADH₂) → <strong>Fumarate</strong> → <strong>Malate</strong> → (NADH) → <strong>Oxaloacetate</strong>. (<code>Acetoacetate</code>는 케톤체이지 TCA 중간체 X!).",
      "<strong>TCA 핵심 반응 구별</strong>: ① Citrate ↔ cis-Aconitate(탈수) ↔ Isocitrate(수화): <strong>Aconitase</strong> (탈카복실화 아님! Citrate → oxalosuccinate 탈카복실화는 오답!) ② α-KG → Succinyl-CoA: 산화적 탈카복실화(TPP 필요) ③ Succinate → Fumarate: <strong>Succinate dehydrogenase</strong>(유일한 내막 효소, <strong>Malonate</strong>가 경쟁적 저해) ④ Fumarate → Malate: Fumarase(수화).",
      "<strong>TCA 회로 촉진 vs 억제 조건</strong>: ① <strong>촉진(액셀)</strong> = <strong>ADP, NAD⁺(NADH/NAD⁺ 비율 감소), Ca²⁺ 증가</strong> ② <strong>억제(브레이크)</strong> = <strong>ATP, NADH(고에너지 상태), Citrate, Malonate</strong>.",
      "<strong>아미노산 탄소골격 → TCA 진입 중간체 4종</strong>: ① <strong>α-Ketoglutarate</strong> (Glu, Gln, Pro, Arg, His) ② <strong>Succinyl-CoA</strong> (Ile, Val, Met, Thr — Vit B₁₂ 관여) ③ <strong>Fumarate</strong> (Phe, Tyr, 및 요소회로 연결!) ④ <strong>Oxaloacetate</strong> (Asp, Asn)."
    ],
    mnemonics: [
      { tag: "암기팁", title: "PDH · α-KGDH 조효소 5종", text: "비타민 번호 순서대로 <strong>B₁(TPP) · B₂(FAD) · B₃(NAD⁺) · B₅(CoA) + Lipoate</strong> → <strong>\"1·2·3·5에 리포산\"</strong>!" },
      { tag: "나의 안키 해설", title: "TCA 브레이크 vs 액셀", text: "<strong>브레이크(억제)</strong>: NADH, ATP, Citrate, Malonate ↔ <strong>액셀(촉진)</strong>: <strong>NAD⁺(NADH/NAD⁺↓), ADP, Ca²⁺↑, Succinate</strong>!" },
      { tag: "암기팁", title: "TCA 중간체 8종 순서", text: "<strong>시-아-이-알-석-석-푸-말-옥</strong> (Citrate - Aconitate - Isocitrate - α-KG - Succinyl-CoA - Succinate - Fumarate - Malate - OAA)!" }
    ],
    traps: [
      "<code>PDH 단골 함정</code>: <strong>α-KGDH</strong>와 조효소 5종 완전 동일! <strong>비소(As)·수은(Hg)</strong>은 <strong>Lipoate의 -SH기</strong> 결합으로 억제, <strong>Vit B₁ 결핍</strong>은 TPP 부족 → <strong>젖산 축적</strong>(각기병·베르니케-코르사코프)!",
      "<code>Citrate의 oxalosuccinate로 탈카복실화</code> → <strong>오답!</strong> Citrate → Isocitrate는 탈수·수화 이성질화이고, oxalosuccinate는 Isocitrate 산화 시 일시적 중간체!",
      "<code>아미노산 분해로 생성되는 TCA 중간체</code>: Citrate/Isocitrate/Malate/Succinate가 아니라 <strong>Fumarate</strong> (α-KG, Succinyl-CoA, Fumarate, OAA 4개뿐)!"
    ]
  },
  {
    id: "bc-03",
    category: "1. 탄수화물 대사",
    name: "글리코겐 대사(합성·분해)·호르몬 조절·당원병",
    summary: "간과 골격근에 저장되는 글리코겐의 <strong>합성(Glycogenesis)</strong>과 <strong>분해(Glycogenolysis)</strong> 핵심 효소, 금식/식후 호르몬 조절, 그리고 <strong>제1형(Von Gierke)·제3형(Cori) 등 당원병</strong>을 정리합니다.",
    keyPoints: [
      "<strong>주요 저장 부위</strong>: <strong>간</strong>(혈당 유지용)과 <strong>골격근</strong>(자체 수축 에너지용).",
      "<strong>글리코겐 합성 (Glycogenesis)</strong>: ① Glucose → G6P → G1P (HK, Phosphoglucomutase — 보조인자 <strong>Mg²⁺</strong>) ② G1P + <strong>UTP</strong> → <strong>UDP-glucose</strong> + PPi (효소: <strong>UDP-glucose pyrophosphorylase</strong>) ③ 시발체(primer) 단백질 = <strong>Glycogenin</strong> ④ 사슬 연장(α-1,4) = <strong>Glycogen synthase</strong> ⑤ 가지 형성(α-1,6) = <strong>Branching enzyme (4:6 transferase)</strong>.",
      "<strong>글리코겐 분해 (Glycogenolysis)</strong>: ① <strong>Glycogen phosphorylase</strong>(α-1,4 가인산분해 → G1P) ② <strong>Debranching enzyme</strong>(α-1,6 가지 제거) ③ Phosphoglucomutase(G1P → G6P) ④ 간·신장만 <strong>Glucose-6-phosphatase</strong>로 유리 포도당 방출.",
      "<strong>호르몬 조절</strong>: ① <strong>식후 (인슐린)</strong>: 탈인산화 → <strong>Glycogen synthase 활성화</strong>(합성 촉진) ② <strong>금식 초기 / 스트레스 (글루카곤, 에피네프린)</strong>: 수용체 → <strong>Adenylate cyclase</strong> → cAMP → PKA → <strong>Glycogen phosphorylase 인산화 활성화</strong>(분해 촉진, 혈당 상승). <code>Adenylate cyclase</code>가 비활성화되면 글리코겐 분해 불가 → <strong>저혈당</strong> 유발!",
      "<strong>당원병 (Glycogen Storage Disease)</strong>: ① <strong>제1형 Von Gierke병</strong> = <strong>Glucose-6-phosphatase 결핍</strong> → 간·신장 글리코겐 축적, 간종대, 복부팽만, 심한 공복 저혈당, 고요산혈증 ② <strong>제2형 Pompe병</strong> = 리소좀 α-1,4-glucosidase 결핍 ③ <strong>제3형 Cori병</strong> = <strong>Debranching enzyme 결핍</strong> ④ <strong>제5형 McArdle병</strong> = 근육 glycogen phosphorylase 결핍. (※ <strong>고셰병 Gaucher</strong>은 스핑고지질 축적질환!)"
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "합성 전용 vs 분해 전용 효소", text: "<strong>합성</strong> = <strong>UTP + UDP-glucose pyrophosphorylase + Glycogenin + Glycogen synthase + Branching</strong> (보조인자 Mg²⁺)<br><strong>분해</strong> = <strong>Glycogen phosphorylase + Debranching</strong>! (Phosphoglucomutase는 양쪽 공통!)" },
      { tag: "암기팁", title: "당원병 4대장 1초 매칭", text: "<strong>폰 기르케(1형)</strong> = G6Pase(저혈당·간비대) / <strong>코리(3형)</strong> = Debranching / <strong>맥카들(5형)</strong> = 근육(Muscle) phosphorylase / <strong>폼페(2형)</strong> = 리소좀!" }
    ],
    traps: [
      "<code>비활성화되면 저혈당을 일으키는 것</code> → glucokinase나 glycogen synthase 결핍은 고혈당! <strong>Adenylate cyclase</strong> 비활성화가 cAMP 신호 차단으로 <strong>저혈당</strong> 유발!",
      "<code>고셰병(Gaucher)</code>은 글리코겐 질환이 아니라 <strong>스핑고지질(glucocerebroside)</strong> 축적질환!"
    ]
  },
  {
    id: "bc-04",
    category: "1. 탄수화물 대사",
    name: "포도당 신생합성(Gluconeogenesis)·오탄당인산경로(HMP Shunt)·당대사 질환",
    summary: "해당과정의 3대 우회효소와 <strong>양다리 대사(미토콘드리아+세포질+ER)</strong>, <strong>HMP shunt의 2대 산물(NADPH, Ribose-5-P)과 G6PD 결핍 용혈성 빈혈</strong>, 그리고 <strong>갈락토스혈증·유당불내증</strong>을 완벽 정리합니다.",
    keyPoints: [
      "<strong>포도당 신생합성 (Gluconeogenesis)</strong>: 공복 시 <strong>글루카곤</strong>에 의해 활성화. 전구체 = Lactate, Glycerol, 아미노산(Alanine 등), TCA 중간체(OAA, α-KG). <strong>전구체가 아닌 것 = Acetate(Acetyl-CoA), 짝수 지방산!</strong>",
      "<strong>3대 비가역 우회 효소 & 장소</strong>: ① Pyruvate → OAA: <strong>Pyruvate carboxylase</strong> (<strong>미토콘드리아 기질</strong>, 조효소 <strong>Biotin(B₇)</strong>, <strong>Acetyl-CoA</strong>가 알로스테릭 활성화!) ② OAA → PEP: PEPCK (세포질) ③ F1,6BP → F6P: FBPase-1 (세포질) ④ G6P → Glucose: <strong>Glucose-6-phosphatase</strong> (<strong>소포체 ER</strong>). 나머지 7개 가역 효소(<strong>Enolase</strong> 등)는 해당과정과 공통!",
      "<strong>오탄당 인산 경로 (Pentose Phosphate Pathway, HMP Shunt)</strong>: 세포질에서 G6P로 시작. 핵심 산물 2가지 = <strong>NADPH</strong> + <strong>Ribose-5-phosphate</strong>(→ <strong>PRPP</strong>로 전환되어 퓨린/피리미딘 합성!). 속도 결정 효소 = <strong>G6PD</strong>(조효소 <strong>NADP⁺</strong>).",
      "<strong>NADPH의 4대 용도</strong>: ① <strong>지방산 생합성</strong> ② <strong>스테로이드·콜레스테롤 합성</strong> ③ 간 CYP450 <strong>약물 대사</strong> ④ 적혈구 <strong>글루타티온(GSH) 환원</strong>. (참고: Malate → Pyruvate 전환 시에도 NADPH 생성!).",
      "<strong>G6PD 결핍증</strong>: 항말라리아제(<strong>primaquine</strong>), 항균제(<strong>chloramphenicol</strong>) 등 산화 스트레스 약물 복용 시 NADPH 부족 → GSH 재생 불가 → <strong>적혈구 파괴(용혈성 빈혈)</strong>!",
      "<strong>갈락토스혈증 vs 유당불내증</strong>: ① <strong>갈락토스혈증(Galactosemia)</strong> = 상염색체 열성, <strong>Galactose-1-phosphate uridyltransferase (GALT) 결핍</strong> → 수유 장애, 구토, 설사, 간 비대, 황달, 백내장, 신경장애 ② <strong>유당불내증(Lactose intolerance)</strong> = <strong>Lactase(β-galactosidase) 결핍</strong> → 아시아·아프리카계 흔함, 유제품 섭취 시 가스·복부팽만·설사."
    ],
    mnemonics: [
      { tag: "나의 안키 암기법", title: "미토콘드리아 + 세포질 양다리 대사 3형제", text: "1. <strong>당신생합성(Gluconeogenesis)</strong>: Pyruvate→OAA만 <strong>미토콘드리아</strong> / 중간은 세포질 / G6P→Glc만 <strong>소포체(ER)</strong>!<br>2. <strong>요소회로(Urea cycle)</strong>: 앞 2단계(Citrulline까지) 미토콘드리아 / 뒤 3단계 세포질!<br>3. <strong>헴 합성(Heme synthesis)</strong>: 첫 단계(ALA) & 마지막(Fe²⁺ 결합) 미토콘드리아 / 중간 전부 세포질!" },
      { tag: "나의 안키 해설", title: "HMP shunt = NADPH & Ribose-5-P", text: "조효소는 <strong>NADP⁺</strong> → <strong>NADPH</strong> 생성 → 지방산·스테로이드 합성, CYP450 약물대사, 글루타티온 환원(적혈구 보호)!" }
    ],
    traps: [
      "<code>당신생합성에서 장소가 다른 하나</code>: <strong>Pyruvate → Oxaloacetate</strong>만 미토콘드리아! (최종 G6P → Glucose는 <strong>소포체 ER</strong>).",
      "<code>항말라리아제(primaquine) 복용 후 용혈성 빈혈</code> = <strong>G6PD 결핍</strong> vs <code>기질수준 인산화 ATP 감소 용혈성 빈혈</code> = <strong>Pyruvate kinase 결핍</strong>! 둘을 정확히 구분!"
    ]
  },
  {
    id: "bc-05",
    category: "1. 탄수화물 대사",
    name: "산화적 인산화·전자전달계·비타민 조효소·세포 신호전달",
    summary: "미토콘드리아 전자전달계와 양성자 기울기(이온운반체 저해), <strong>Malate-Aspartate 셔틀 ATP 계산</strong>, <strong>비타민-조효소 매칭</strong>, <strong>2차 전령자와 호르몬 신호전달</strong>을 정리합니다.",
    keyPoints: [
      "<strong>전자전달계(ETC) 전자운반체</strong>: <strong>Coenzyme Q (Ubiquinone)</strong>, <strong>Cytochrome</strong>(b, c₁, c, a, a₃), Fe-S 단백질. (Acetyl-CoA, NADPH는 전자전달계 운반체 X!).",
      "<strong>이온 운반체(짝풀림제, Uncoupler)</strong>: <strong>Valinomycin, Gramicidin A</strong> 등은 미토콘드리아 내막에 통로를 형성해 양성자 기울기(H⁺ gradient)를 소멸 → <strong>산화적 인산화(ATP 합성)</strong> 억제!",
      "<strong>ATP/ADP 비율에 의해 조절되는 반응</strong>: 당분해(PFK-1, PK), 피루브산 산화(PDH), TCA 회로(IDH), 산화적 인산화(호흡 조절). (<strong>Hemoglobin O₂ 결합</strong>은 ATP/ADP가 아니라 pO₂, pH, CO₂, 2,3-BPG로 조절!).",
      "<strong>글리코겐 → G6P의 호기성 ATP 생산량 (Malate-Aspartate 셔틀)</strong>: 글리코겐 분해로 얻은 G6P는 HK 단계(-1 ATP)를 건너뛰므로 해당과정에서 알짜 3 ATP 생성! (구 기준 39 ATP / 신 기준 33 ATP — 기출 보기 기준 <strong>39 ATP</strong> 확인).",
      "<strong>필수 비타민-조효소 매칭</strong>: <strong>Vit B₁(Thiamine)</strong> → TPP / <strong>Vit B₂(Riboflavin)</strong> → <strong>FAD, FMN</strong> / <strong>Vit B₃(Niacin)</strong> → <strong>NAD⁺, NADP⁺</strong> / Vit B₅(Pantothenic acid) → CoA / Vit B₆ → PLP / Vit B₇(Biotin) → Carboxylase / Vit B₁₂(Cobalamin) → 메틸기 전이.",
      "<strong>세포 신호전달 & 2차 전령자</strong>: ① 2차 전령자 = <strong>cAMP, cGMP, Ca²⁺, IP₃, DAG</strong> (PIP₂ 포함 출제; <strong>cGTP는 아님!</strong>) ② 간세포 α₁-수용체(에피네프린) → Gq → PLC → IP₃ → <strong>소포체(ER)에서 Ca²⁺ 방출</strong> → Phosphorylase kinase 활성화 → 글리코겐 분해! ③ <strong>스테로이드 호르몬</strong> = CYP450으로 합성, 세포막 통과 후 <strong>세포내 수용체</strong>와 결합해 유전자 전사 조절."
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "NAD⁺ / FAD 비타민 짝꿍", text: "<strong>NAD⁺ = Niacin (B₃, N-N)</strong> / <strong>FAD = Riboflavin (B₂, Flavin-F)</strong>! 순서 헷갈리지 말기!" },
      { tag: "나의 안키 해설", title: "ER에서 나오는 혈당상승 신호 = Ca²⁺", text: "간세포 <strong>소포체(ER)</strong>에서 분비되어 글리코겐 분해를 유도하는 이온 = <strong>칼슘(Ca²⁺)</strong>!" }
    ],
    traps: [
      "<code>Second messenger가 아닌 것</code> → <strong>cGTP</strong>! (cAMP, cGMP, Ca²⁺는 맞음).",
      "<code>NAD⁺와 FAD 유지에 필요한 비타민</code> → <strong>Riboflavin(B₂), Niacin(B₃)</strong>! Thiamine(B₁)으로 낚이지 말 것."
    ]
  },
  {
    id: "bc-06",
    category: "2. 아미노산·단백질·효소",
    name: "아미노산의 성질·등전점(pI)·단백질 구조·변성·샤페론",
    summary: "20종 아미노산의 분류·작용기·전구체·등전점(pI)·알짜전하 계산, <strong>단백질 고차구조·변성·콜라겐(괴혈병)·샤페론(HSP70)</strong>, 당단백질·프로테오글리칸·렉틴 및 단백질 분석법을 총정리합니다.",
    keyPoints: [
      "<strong>아미노산 핵심 분류</strong>: ① <strong>극성·비전하(중성)</strong>: <strong>Ser, Thr, Cys, Tyr, Asn, Gln</strong> ② <strong>산성(-COOH)</strong>: Asp, Glu ③ <strong>염기성</strong>: Lys, Arg, His ④ <strong>인산화 아미노산(-OH)</strong>: <strong>Ser, Thr, Tyr</strong> ⑤ <strong>UV 흡광 정량(방향족)</strong>: <strong>Trp, Tyr, Phe</strong> ⑥ <strong>황(S) 함유</strong>: Cys(해독작용), Met(모든 단백질 합성 <strong>개시 아미노산</strong>) ⑦ <strong>필수아미노산</strong>: Val, Leu, Ile, Thr, Met, Lys, Phe, Trp, His (+Arg 조건부) — <strong>Ala, Gly는 비필수!</strong>",
      "<strong>Cysteine vs Cystine</strong>: <strong>Cysteine</strong>은 자유 티올기(-SH), <strong>Cystine</strong>은 시스테인 2분자가 산화되어 <strong>이황화결합(-S-S-)</strong>을 이미 가진 이량체! (3차 구조 이황화결합 = Cys-Cys).",
      "<strong>Tyrosine 유래 생체물질</strong>: <strong>DOPA → Dopamine → Norepinephrine → Epinephrine</strong>, <strong>Melanin</strong>, <strong>갑상선 호르몬(T₃/T₄)</strong>.",
      "<strong>등전점(pI) & 알짜전하</strong>: pH 7에서 Asp/Glu = -1, Lys/Arg = +1, N-말단 = +1, C-말단 = -1 (서로 상쇄) → 예: <code>Tyr-Asp(-1)-Phe-Gly-Lys(+1)-Gln-Arg(+1)</code> = <strong>+1</strong>! Histidine(pK₁=1.82, pK_R=6.0, pK₂=9.2): <code>pI = (6.0+9.2)/2 = 7.6</code>, pH 10에서는 모든 기 탈양성자화 → <strong>-1</strong>!",
      "<strong>단백질 구조·콜라겐·변성</strong>: ① <strong>Proline</strong> = imino기(고리구조) 때문에 <strong>α-helix 형성을 방해(파괴)</strong> ② <strong>접힘의 최대 원동력</strong> = <strong>소수성 상호작용</strong> ③ <strong>변성(Denaturation)</strong> = 2·3·4차 비공유결합 파괴 → <strong>생리활성 감소, 용해도 감소</strong> (1차 펩타이드 결합은 유지!) ④ <strong>콜라겐 & 괴혈병</strong> = <strong>Vit C(Ascorbic acid)</strong> 결핍 → <strong>Prolyl hydroxylase</strong> 활성 저하 → 콜라겐 3중나선·수소결합 약화 → 팔다리 멍·출혈(괴혈병).",
      "<strong>샤페론 & 단백질 접힘 질환</strong>: ① <strong>Chaperone (HSP70 등)</strong> = 잘못 접힌 단백질(misfolding) 교정 및 응집 방지 (CJD 프리온, 알츠하이머 β-amyloid·Tau 예방) ② <strong>파킨슨병</strong> = Ubiquitin-proteasome 시스템 이상 → <strong>α-synuclein</strong> 응집(루이소체).",
      "<strong>당복합체 & 단백질 분석</strong>: ① <strong>당단백질</strong> 당 결합 아미노산 = <strong>Asn(N-결합), Ser·Thr(O-결합)</strong> ② <strong>Proteoglycan</strong> = 중심단백질 + <strong>Glycosaminoglycan(GAG)</strong> ③ <strong>Lectin</strong> = 세포 표면 <strong>탄수화물(당사슬)</strong>에 특이 결합해 세포 인지·부착 ④ <strong>이온교환 크로마토그래피</strong> = 전하 차이 분리 ⑤ <strong>Edman degradation</strong> = <strong>N-말단</strong>부터 아미노산 서열 분석."
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "Cysteine vs Cystine 함정", text: "<strong>이황화결합(-S-S-)</strong>을 이미 가진 아미노산은 Cysteine이 아니라 <strong>Cystine(시스틴)</strong>!" },
      { tag: "나의 안키 암기법", title: "Histidine 등전점(pI) 감각", text: "염기성 아미노산(Lys, Arg, His)은 pH가 높아야 0이 되므로 1.82~6.0 사이일 수 없음! <code>(6.0 + 9.2)/2 = 7.6</code>, pH 10이면 <code>-1</code>!" },
      { tag: "나의 안키 해설", title: "변성의 결과 2가지", text: "단백질 변성 = <strong>생리활성 감소 + 용해도 감소</strong>! (펩타이드 결합 붕괴 X, 수소결합 증가 X)" }
    ],
    traps: [
      "<code>단백질 변성 시 펩타이드 결합이 붕괴된다</code> → <strong>오답!</strong> 1차 구조(공유결합)는 그대로 유지.",
      "<code>괴혈병 = Vit C 결핍 → Prolyl hydroxylase 저하 → Collagen 약화</code>: 알도스 산화로 생성되는 아스코르브산 관련 함정 선지 주의!"
    ]
  },
  {
    id: "bc-07",
    category: "2. 아미노산·단백질·효소",
    name: "헤모글로빈(Hb)·마이오글로빈(Mb)·겸상적혈구빈혈·황달",
    summary: "산소 저장(Mb)과 운반(Hb)의 구조·곡선 차이, <strong>보어 효과(Bohr effect)·2,3-BPG·고산지대·CO 중독·태아 HbF</strong>, <strong>겸상적혈구빈혈증(β6 Glu→Val)</strong>, 그리고 <strong>신생아 황달</strong>을 완벽 정리합니다.",
    keyPoints: [
      "<strong>Myoglobin(Mb) vs Hemoglobin(Hb)</strong>: ① <strong>Mb</strong> = 단량체(3차 구조), <strong>쌍곡선형</strong> 산소결합곡선, 근육 내 산소 저장 ② <strong>Hb</strong> = 4량체(α₂β₂, 4차 구조), 협동적 결합(알로스테릭 단백질) → <strong>시그모이드형(S자형)</strong> 곡선 ③ Heme의 철(Fe²⁺)과 배위결합하는 아미노산 = <strong>Histidine</strong>.",
      "<strong>R형(산소 친화도↑) vs T형(산소 방출↑)</strong>: ① <strong>R형 유도</strong> = α/β 사슬에 <strong>O₂ 결합</strong>, 높은 pH, 낮은 CO₂, 낮은 2,3-BPG, <strong>CO 중독</strong>(R형 고정 → 산소 방출 못함!), 오래 보관된 수혈 혈액(2,3-BPG 고갈) ② <strong>T형 유도 (말초 산소 방출 증대)</strong> = <strong>보어 효과(낮은 pH / H⁺ 증가, CO₂ 증가)</strong>, <strong>2,3-BPG 증가</strong>, <strong>고산지대 적응</strong>(2,3-BPG 증가로 조직 산소 방출 증가!).",
      "<strong>태아 헤모글로빈 (HbF, α₂γ₂)</strong>: 성인 β사슬 대신 γ사슬을 가져 <strong>2,3-BPG와의 결합력이 낮음</strong> → 산소 친화도가 산모(HbA)보다 높아 태반에서 산소를 효율적으로 받아옴!",
      "<strong>겸상적혈구빈혈증 (Sickle cell anemia, HbS)</strong>: Hb <strong>β-사슬 6번째 아미노산</strong>인 친수성 <strong>Glutamic acid(Glu)</strong>가 소수성 <strong>Valine(Val)</strong>으로 치환(미스센스 돌연변이) → 탈산소 시 중합·낫모양 변형!",
      "<strong>빌리루빈 & 신생아 황달</strong>: 수명 다한 적혈구가 비장(spleen)에서 분해 → <strong>Bilirubin</strong>(담즙 색소). 간에서 <strong>UDP-glucuronosyltransferase</strong>가 글루쿠론산 포합시켜 수용성으로 배출하는데, 조산아/신생아는 이 효소 활성이 낮아 황달 발생 → 청색 광치료(광이성질화)."
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "말초조직 산소 방출 증대 조건", text: "<strong>pH↓ (H⁺↑, 보어효과) + CO₂↑ + 2,3-BPG↑ + 고산지대 적응</strong> = 산소 잘 놓아줌!<br>반대로 <strong>수혈(2,3-BPG 고갈) · CO 중독(R형 고정) · pH↑</strong> = 산소 안 놓아줌!" },
      { tag: "암기팁", title: "겸상적혈구 = 베6 글발", text: "<strong>β-사슬 6번 Glu → Val</strong> (베타 6번이 글루에서 발린으로!)" }
    ],
    traps: [
      "<code>H⁺ 증가로 Hb의 산소 결합력이 높아지는 것을 보어 효과라 한다</code> → <strong>오답!</strong> 산소 결합력이 <strong>낮아져(방출 촉진)</strong> 조직에 산소를 주는 것!",
      "<code>Hb은 쌍곡선형 곡선이다</code> → <strong>오답!</strong> Mb = 쌍곡선, Hb = <strong>시그모이드(S자)형</strong>!"
    ]
  },
  {
    id: "bc-08",
    category: "2. 아미노산·단백질·효소",
    name: "효소 반응속도론(Michaelis-Menten)·저해제·Zymogen",
    summary: "효소 촉매의 기본 원리, <strong>Michaelis-Menten 식과 Km의 의미</strong>, <strong>경쟁적·비경쟁적·무경쟁적 저해제(Lineweaver-Burk 그래프 포함)</strong>, 알로스테릭 조절 및 <strong>Zymogen</strong>을 완벽 정리합니다.",
    keyPoints: [
      "<strong>효소 활성 기본</strong>: ① 효소는 반응의 <strong>활성화 에너지(ΔG‡)</strong>를 낮춤(기질/생성물 ΔG 불변) ② <strong>pH</strong>는 활성자리 아미노산의 <strong>이온화 상태</strong>를 변화시켜 활성 조절(최적 pH는 효소마다 다름) ③ 온도 너무 높으면 변성으로 활성 급감 ④ <code>Apoenzyme(주효소, 단백질만, 불활성) + Cofactor = Holoenzyme(전효소, 활성)</code>.",
      "<strong>Michaelis-Menten 식 & Km</strong>: <code>V₀ = Vmax[S] / (Km + [S])</code>. ① <code>[S] = Km</code>일 때 <strong>V₀ = ½ Vmax</strong> ② <strong>Km</strong> = 최대반응속도의 절반(½Vmax)에 도달하는 기질 농도 = <strong>효소-기질 친화성의 지표</strong>(Km이 작을수록 친화성 높음!).",
      "<strong>알로스테릭 조절</strong>: 비공유결합으로 효소의 입체구조를 변화시켜 기질 친화도나 촉매효율 조절 (시그모이드 곡선).",
      "<strong>Zymogen (효소원, 불활성 전구체)</strong>: 펩타이드 공유결합이 절단되어 <u>비가역적으로</u> 활성화! 예: <strong>Trypsinogen</strong>(→ Trypsin), Pepsinogen, Chymotrypsinogen, Procarboxypeptidase. (<strong>Renin</strong>은 zymogen 형태가 아니라 Prorenin/활성 분비 구분 출제; Fibrin·Caspase는 이미 절단된 형태!)."
    ],
    formulas: [
      { name: "Michaelis-Menten 식", eq: "V₀ = (Vmax · [S]) / (Km + [S])", note: "[S] = Km 대입 시 V₀ = Vmax / 2" },
      { name: "Lineweaver-Burk 이중역수 식", eq: "1/V₀ = (Km / Vmax)·(1/[S]) + 1/Vmax", note: "y절편 = 1/Vmax, x절편 = -1/Km, 기울기 = Km/Vmax" }
    ],
    tables: [
      {
        title: "가역적 효소 저해제 3종 완벽 비교 (국시 100% 출제)",
        headers: ["저해 유형", "결합 부위", "Km 변화", "Vmax 변화", "기질 증량 극복", "대표 약물·특징"],
        rows: [
          ["<strong>경쟁적 저해</strong><br>(Competitive)", "활성부위<br>(유리 효소 E)", "<strong>증가 (↑)</strong>", "<strong>불변 (—)</strong>", "<strong>가능 (O)</strong>", "<strong>Statin</strong>(HMG-CoA 환원효소), <strong>Spironolactone</strong>, Malonate / y절편 동일"],
          ["<strong>비경쟁적 저해</strong><br>(Noncompetitive)", "활성부위 외<br>(E와 ES 모두)", "<strong>불변 (—)</strong>", "<strong>감소 (↓)</strong>", "<strong>불가 (X)</strong>", "x절편(-1/Km) 동일, y절편(1/Vmax) 증가"],
          ["<strong>무경쟁적 저해</strong><br>(Uncompetitive)", "ES 복합체에만 결합", "<strong>감소 (↓)</strong>", "<strong>감소 (↓)</strong>", "<strong>불가 (X)</strong>", "Lineweaver-Burk 평행선 (기울기 불변)"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "경쟁적 vs 비경쟁적 1초 컷", text: "<strong>경쟁적</strong> = 기질 많이 넣으면 이김 → <strong>Vmax 불변, Km↑</strong> (스타틴, 스피로노락톤)!<br><strong>비경쟁적(Noncompetitive)</strong> = 딴 데 붙어서 방해 → 기질 늘려도 못 이김 → <strong>Vmax↓, Km 불변</strong>!" }
    ],
    traps: [
      "<code>비경쟁적 저해(uncompetitive)</code>처럼 한글-영어 짝을 틀리게 섞어놓은 함정 선지 주의! (비경쟁적 = noncompetitive, 무경쟁적 = uncompetitive).",
      "<code>nonprotein 부분을 포함하여 활성을 가지는 효소는 apoenzyme이다</code> → <strong>오답!</strong> <strong>Holoenzyme</strong>!"
    ]
  },
  {
    id: "bc-09",
    category: "2. 아미노산·단백질·효소",
    name: "요소회로(Urea Cycle)와 아미노산 대사질환·포르피리아",
    summary: "암모니아 운반체(글루타민·알라닌), <strong>요소회로 단계·질소공급원·TCA 연결(Asp/Fumarate)</strong>, 그리고 <strong>PKU·백색증·알캅톤뇨증·MSUD·호모시스틴뇨증·포르피리아</strong>를 총정리합니다.",
    keyPoints: [
      "<strong>아미노기 전이 & 암모니아 운반</strong>: Glutamate ↔ α-KG + NH₄⁺ (산화적 탈아미노화/아미노기전이). 말초 조직 → 간으로의 무독성 암모니아 운반 형태 = <strong>Glutamine</strong>(전신)과 <strong>Alanine</strong>(골격근, 포도당-알라닌 회로). (NH₄⁺ + α-KG + NADPH → Glutamate/Glutamine 합성).",
      "<strong>요소회로 (Urea Cycle) 핵심</strong>: ① <strong>질소 원자 2개의 공급원</strong> = <strong>NH₄⁺</strong>(Carbamoyl-P 통해) + <strong>Aspartate</strong> ② <strong>시작이자 재생 물질</strong> = <strong>Ornithine</strong> ③ Ornithine + Carbamoyl-P → <strong>Citrulline</strong> (효소: <strong>Ornithine transcarbamoylase</strong>, 미토콘드리아) ④ <strong>Arginase</strong>가 Arginine을 분해해 <strong>Urea + Ornithine</strong> 생성(세포질). ※ <strong>Urea를 가수분해</strong>하는 세균 효소는 Arginase가 아니라 <strong>Urease</strong>! ⑤ <strong>TCA 회로와 연결</strong> = <strong>Fumarate & Aspartate</strong> ⑥ <strong>Arginase 결핍</strong> 환자는 혈중 Arginine이 이미 과다하므로 <strong>Arginine 보충요법 시 악화(금기)</strong>!",
      "<strong>방향족 아미노산(Phe/Tyr) 3대 질환</strong>: ① <strong>페닐케톤뇨증(PKU)</strong> = <strong>Phenylalanine 4-hydroxylase</strong> 결핍 → 혈중 <u>페닐알라닌 축적</u>(타이로신 축적 X!), 저페닐알라닌 식이 ② <strong>백색증(Albinism)</strong> = <strong>Tyrosinase</strong> 결핍 → 멜라닌 결핍, 백반·광선공포증·피부암↑ ③ <strong>알캅톤뇨증(Alkaptonuria)</strong> = <strong>Homogentisate 1,2-dioxygenase</strong> 결핍 → <strong>흑색뇨증</strong>, 관절·심장판막 축적 관절염.",
      "<strong>기타 아미노산 & 헴 질환</strong>: ① <strong>단풍시럽뇨병(MSUD)</strong> = <strong>Branched-chain α-keto acid dehydrogenase</strong> 결핍 → 분지아미노산 α-케토산 축적, <strong>Vit B₁(Thiamine)</strong> 보충 완화 ② <strong>호모시스틴뇨증</strong> = <strong>Cystathionine β-synthase</strong> 결핍 → 혈중 Met·Homocystine↑. 혈중 호모시스테인 저하 비타민 = <strong>Vit B₁₂(Cobalamin)</strong>, 엽산(B₉), B₆ ③ <strong>고글리신혈증(Hyperglycinemia)</strong> = Glycine synthase 결핍 ④ <strong>포르피리아(Porphyria)</strong> = <strong>Glycine + Succinyl-CoA → Heme 합성</strong> 효소 결핍."
    ],
    tables: [
      {
        title: "아미노산·헴 선천성 대사질환 7종 원큐 정리표",
        headers: ["질환명", "결핍 효소", "축적 물질 / 주요 증상", "비타민 / 치료 포인트"],
        rows: [
          ["<strong>페닐케톤뇨증 (PKU)</strong>", "Phenylalanine hydroxylase", "Phenylalanine 축적 (Tyr↓), 지적장애", "저페닐알라닌 식이"],
          ["<strong>백색증 (Albinism)</strong>", "Tyrosinase", "멜라닌 결핍, 백반·광선공포·피부암↑", "자외선 차단"],
          ["<strong>알캅톤뇨증</strong>", "Homogentisate 1,2-dioxygenase", "호모젠티스산 → <strong>흑색뇨</strong>, 관절염", "—"],
          ["<strong>단풍시럽뇨병 (MSUD)</strong>", "Branched-chain α-keto acid DH", "분지 α-케토산 축적, 대사성산증", "<strong>Vit B₁ (Thiamine)</strong>"],
          ["<strong>호모시스틴뇨증</strong>", "Cystathionine β-synthase", "Met, Homocystine 축적", "<strong>Vit B₁₂</strong>, 엽산(B₉), B₆"],
          ["<strong>고글리신혈증</strong>", "Glycine synthase", "Glycine 축적", "—"],
          ["<strong>포르피리아 (Porphyria)</strong>", "Heme 합성 경로 효소", "Glycine + Succinyl-CoA → Heme 장애", "광과민·복통"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "Arginase vs Urease 구별", text: "<strong>Arginase</strong> = 요소를 <strong>만드는</strong> 효소(Arg → Urea) / <strong>Urease</strong> = 요소를 <strong>가수분해</strong>하는 효소(Urea → NH₃+CO₂)!" },
      { tag: "나의 안키 해설", title: "호모시스테인 비타민 3대장", text: "재메틸화(<strong>B₁₂ + 엽산 B₉</strong>) / 황전환(<strong>B₆</strong>)! 국시 정답은 주로 <strong>B₁₂(Cobalamin)</strong>!" }
    ],
    traps: [
      "<code>PKU에서 혈류에 타이로신이 축적된다</code> → <strong>오답!</strong> 페닐알라닌이 타이로신으로 못 넘어가서 <strong>페닐알라닌</strong>이 축적!",
      "<code>요소회로 질환 중 아르지닌 보충 시 악화</code> → 마지막 효소인 <strong>Arginase 결핍</strong>!"
    ]
  },
  {
    id: "bc-10",
    category: "3. 지질 대사",
    name: "지질의 구조·스핑고지질 축적질환(6종)·에이코사노이드·ALD",
    summary: "지방산의 녹는점·트랜스지방·필수지방산·저장지질(TG), <strong>스핑고지질 축적질환 6종</strong>, <strong>에이코사노이드(아라키돈산·TXA₂·아스피린·Leukotriene)</strong>, 그리고 퍼옥시좀 <strong>ALD</strong>를 총정리합니다.",
    keyPoints: [
      "<strong>지방산 & 저장지질</strong>: ① <strong>불포화지방산</strong>은 이중결합이 많을수록(예: C20 이중결합 5개) 꺾임 구조 때문에 <strong>녹는점이 낮아짐</strong> ② <strong>트랜스지방</strong> = 식물성 기름 수소첨가(hydrogenation) 시 생성, LDL↑ HDL↓ ③ <strong>필수지방산</strong>(체내 합성 불가) = <strong>Linoleic acid(ω-6)</strong>, α-Linolenic acid(ω-3) ④ <strong>포유류 피하 저장 지방</strong> = <strong>Triglyceride (TAG)</strong> ⑤ 동일 탄소수 완전 산화 시 ATP 생성 최대 = <strong>포화지방산</strong>(가장 환원됨!).",
      "<strong>에이코사노이드 (Eicosanoid, C20 지방산 유도체)</strong>: ① 공통 전구체 = <strong>Arachidonic acid (C20:4)</strong> (필수지방산 리놀레산 유래 → 지방 섭취 완전 제한 시 <strong>Prostaglandin</strong> 합성 부족!) ② <strong>Thromboxane (TXA₂)</strong> = <strong>혈소판</strong>에서 처음 분리, 혈소판 응집·혈관 수축 → <strong>Aspirin</strong>이 COX-1 억제해 <strong>Thromboxane 합성 저해</strong>(심장마비 예방!) ③ <strong>Leukotriene</strong> = <strong>백혈구</strong>에서 발견, <strong>3개의 징검다리식 이중결합(triene)</strong>, 기관지 평활근 수축 → <strong>천식·류마티스 관절염</strong> 유발.",
      "<strong>퍼옥시좀 질환 — 부신백질이영양증 (Adrenoleukodystrophy, ALD)</strong>: 퍼옥시좀의 <strong>초장쇄 지방산(긴 지방산) 분해/수송 효소 결핍</strong> → 뇌 백질·부신 피질 파괴."
    ],
    tables: [
      {
        title: "스핑고지질(Sphingolipid) 리소좀 축적질환 6종 암기표 (국시 초빈출)",
        headers: ["질환명", "결핍 효소", "축적 지질", "특징 증상"],
        rows: [
          ["<strong>테이-삭스병 (Tay-Sachs)</strong>", "<strong>β-Hexosaminidase A</strong>", "<strong>GM₂ Ganglioside</strong>", "지적장애·시력상실·근육위축"],
          ["<strong>니만-픽병 (Niemann-Pick)</strong>", "<strong>Sphingomyelinase</strong>", "<strong>Sphingomyelin</strong>", "간·비장 비대, 신경변성, 영아사망"],
          ["<strong>고셔병 (Gaucher)</strong>", "<strong>β-Glucosidase (Glucocerebrosidase)</strong>", "<strong>Glucocerebroside</strong>", "간·비장 비대, 뼈 통증"],
          ["<strong>크라베병 (Krabbe)</strong>", "<strong>β-Galactosidase (Galactocerebrosidase)</strong>", "<strong>Galactocerebroside</strong>", "탈수초화, 정신발달지연"],
          ["<strong>샌드호프병 (Sandhoff)</strong>", "Hexosaminidase A & B", "Globoside + GM₂", "Tay-Sachs 유사"],
          ["<strong>파브리병 (Fabry)</strong>", "α-Galactosidase A", "Ceramide trihexoside (Gb₃)", "신부전·피부혈관각화종"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "스핑고지질 4대장 1초 매칭", text: "<strong>테이-삭스</strong> = Hexosaminidase A / <strong>Ganglioside(GM₂)</strong><br><strong>니만-픽</strong> = Sphingomyelinase / <strong>Sphingomyelin</strong><br><strong>고셔</strong> = Glucocerebrosidase / <strong>Glucocerebroside</strong><br><strong>크라베</strong> = β-Galactosidase / <strong>Galactocerebroside</strong>!" },
      { tag: "나의 안키 해설", title: "트롬복산 vs 류코트리엔", text: "<strong>Thromboxane</strong> = <strong>혈소판</strong>(Thrombocyte) 처음 분리, 아스피린 타겟!<br><strong>Leukotriene</strong> = <strong>백혈구</strong>(Leukocyte) + <strong>3개 이중결합(triene)</strong> + 천식!" }
    ],
    traps: [
      "<code>Niemann-Pick = cholesterol 축적</code> → <strong>오답!</strong> <strong>Sphingomyelin</strong> 축적!",
      "<code>Multiple sclerosis = Sphingomyelinase 결핍</code> → <strong>오답!</strong> 다발성 경화증은 자가면역 탈수초 질환!"
    ]
  },
  {
    id: "bc-11",
    category: "3. 지질 대사",
    name: "지방산 β-산화·케톤체·지방산 생합성·당뇨병",
    summary: "지방산의 <strong>미토콘드리아 기질 β-산화</strong>와 카르니틴 셔틀, <strong>기아/저탄고지 시 케톤체 생성</strong>, <strong>세포질 지방산 생합성(Malonyl-CoA, Biotin, NADPH)</strong>, 그리고 <strong>당뇨병(1형/2형·GLUT4)</strong>을 완벽 정리합니다.",
    keyPoints: [
      "<strong>지방산 β-산화 (β-oxidation)</strong>: ① <strong>활성화(Acyl-CoA 형성, thioester bond)</strong> = <strong>세포질(cytosol)</strong> ② 긴사슬(C14 이상) 미토콘드리아 내막 운반 = <strong>Carnitine 셔틀</strong> (효소: <strong>Carnitine acyltransferase I, CPT-1</strong>) ③ <strong>β-산화 본 반응 장소</strong> = <strong>미토콘드리아 기질</strong> ④ 4단계 사이클: <code>Acyl-CoA → trans-Enoyl-CoA (<strong>FADH₂ 생성</strong>, Acyl-CoA DH) → β-Hydroxyacyl-CoA (Enoyl-CoA hydratase) → β-Ketoacyl-CoA (<strong>NADH 생성</strong>) → 짧은 Acyl-CoA + Acetyl-CoA (Thiolase)</code>. (<code>Aconitase</code>는 TCA 효소!).",
      "<strong>1분자당 호기성 ATP 생성 크기 순서</strong>: <strong>Palmitate (16:0, ~106 ATP) > Glucose (~30~32 ATP) > Alanine/Glutamate (아미노산)</strong>!",
      "<strong>케톤체 (Ketone bodies)</strong>: <strong>Acetoacetate, D-β-Hydroxybutyrate, Acetone</strong>. <strong>저탄고지 식단·장기 단식(5주)·미치료 당뇨병</strong> 시 OAA 고갈로 과잉 Acetyl-CoA가 간에서 케톤체로 전환 → 혈중·뇨 30배↑(<strong>케토산증</strong>). <strong>뇌조직</strong>의 기아 시 대체 에너지원 = <strong>D-β-Hydroxybutyrate</strong>!",
      "<strong>지방산 생합성 (세포질)</strong>: ① 속도결정단계: <code>Acetyl-CoA + CO₂(HCO₃⁻) + ATP → <strong>Malonyl-CoA</strong></code> (효소: <strong>Acetyl-CoA carboxylase, ACC</strong> / 필수 비타민 = <strong>Biotin(B₇)</strong> → 결핍 시 지방산 생합성 결함!) ② 탄소 사슬 연장 반복 공여체 = <strong>Malonyl-CoA</strong> ③ 환원 조효소 = <strong>NADPH</strong>.",
      "<strong>당뇨병 & 인슐린</strong>: ① <strong>제1형 당뇨</strong> = 췌장 랑게르한스섬 β세포 자가면역 파괴 → 인슐린 절대 결핍, 케토산증 빈발 ② <strong>제2형 당뇨</strong> = 인슐린 저항성(수용체 반응 체계 문제, <strong>GLUT4</strong>의 세포막 이동 감소), 케토산증은 드뭄."
    ],
    mnemonics: [
      { tag: "나의 안키 암기법", title: "지방산 β-산화 장소 = 미기!", text: "<strong>미기 - 지방산 베타 산화</strong> = <strong>'미친 기집애야 지방 뱉어 이제 살빼!'</strong> → 무조건 <strong>미토콘드리아 기질</strong>! (단, 활성화 thioester 결합만 세포질!)" },
      { tag: "나의 안키 해설", title: "β-산화 1단계 산물 = FADH₂", text: "Acyl-CoA → Enoyl-CoA (이중결합 생성) = <strong>FADH₂</strong>! (TCA의 Succinate→Fumarate와 똑같은 원리!)" }
    ],
    traps: [
      "<code>β-산화 과정에서 NADPH 생성 / Malonyl-CoA 생성 / 세포질 대사</code> → 전부 <strong>지방산 생합성</strong> 설명! β-산화는 미토콘드리아 기질에서 FADH₂·NADH·Acetyl-CoA·Acyl-CoA 생성!",
      "<code>지방산 활성화(CoA 결합) 장소</code>는 미토콘드리아 기질이 아니라 <strong>세포질(cytosol)</strong>!"
    ]
  },
  {
    id: "bc-12",
    category: "3. 지질 대사",
    name: "콜레스테롤 생합성과 지단백질(Lipoprotein) 대사",
    summary: "스테로이드 골격, 콜레스테롤 생합성의 속도결정효소 <strong>HMG-CoA reductase와 스타틴</strong>, 그리고 <strong>지단백질 밀도 순서(HDL > LDL > VLDL > CM)</strong> 및 <strong>가족성 고콜레스테롤혈증(LDL 수용체 결핍)</strong>을 정리합니다.",
    keyPoints: [
      "<strong>스테로이드 & 콜레스테롤 합성</strong>: ① <strong>스테로이드</strong> = 6탄소 고리 3개 + 5탄소 고리 1개 ② 콜레스테롤의 27개 탄소는 모두 <strong>Acetate(Acetyl-CoA)</strong> 유래 ③ 속도 결정 효소 = <strong>HMG-CoA reductase</strong> (<code>HMG-CoA + 2 NADPH → Mevalonate</code>, 소포체) ④ <strong>스타틴(Lovastatin, Simvastatin)</strong> = HMG-CoA reductase의 <strong>경쟁적 저해제</strong> → 고콜레스테롤혈증 치료.",
      "<strong>지단백질(Lipoprotein) 밀도 & 크기 순서</strong>: 단백질 비율이 높을수록 밀도↑! <strong>밀도 높은 순: HDL > LDL > (IDL) > VLDL > Chylomicron</strong>. (크기는 정반대: CM > VLDL > LDL > HDL).",
      "<strong>지단백질별 기능</strong>: ① <strong>Chylomicron</strong> = 소장 합성, 외인성 TG 운반 ② <strong>VLDL</strong> = 간 합성, 내인성 TG 운반 ③ <strong>LDL</strong> = 간 → 말초로 콜레스테롤 운반 (과다·산화 시 대식세포가 먹어 <strong>거품세포(foam cell)</strong> 형성 → <strong>죽상동맥경화증</strong>!) ④ <strong>HDL</strong> = 말초 → 간으로 콜레스테롤 역수송(동맥경화 예방).",
      "<strong>가족성 고콜레스테롤혈증 (FH, 제2형 고지혈증)</strong>: <strong>LDL 수용체(LDL receptor) 결핍</strong> → 혈중 LDL 제거 불가 → 고콜레스테롤혈증 & 조기 죽상동맥경화증."
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "지단백질 밀도 순서", text: "<strong>HDL > LDL > VLDL > Chylomicron</strong>! (H = High, L = Low, VL = Very Low, CM = 기름 덩어리라 제일 가벼움!)" },
      { tag: "암기팁", title: "스타틴 타겟 & FH 원인", text: "<strong>스타틴 = HMG-CoA reductase 억제</strong> / <strong>제2형 고지혈증(FH) = LDL 수용체 결핍</strong>!" }
    ],
    traps: [
      "<code>밀도 순서에서 VLDL > LDL</code>로 바꿔놓은 보기 주의! 반드시 <strong>HDL > LDL > VLDL > CM</strong>!",
      "<code>FH 환자의 유전적 이상 = HDL 수용체 결핍 / ApoE 과생성</code> → <strong>오답!</strong> <strong>LDL 수용체 결핍</strong>!"
    ]
  },
  {
    id: "bc-13",
    category: "4. 핵산 대사와 분자생물학",
    name: "뉴클레오타이드(퓨린·피리미딘) 대사와 관련 질환·항암제",
    summary: "뉴클레오사이드 vs 뉴클레오타이드, <strong>PRPP 공통 중간체</strong>, <strong>피리미딘(OMP) vs 퓨린(IMP→AMP/GMP)</strong> 합성, 그리고 <strong>ADA 결핍 SCID·통풍·Lesch-Nyhan·항암제(5-FU, MTX)</strong>를 완벽 정리합니다.",
    keyPoints: [
      "<strong>핵산 기초</strong>: ① <strong>Nucleoside</strong> = 염기 + 오탄당 / <strong>Nucleotide</strong> = 염기 + 오탄당 + <strong>인산기</strong> (차이점 = 인산기 유무!) ② RNA에만 있고 DNA에 없는 염기 = <strong>Uracil(U)</strong> (RNA에서 A와 U가 수소결합) ③ 핵산 완전 가수분해 산물 = 인산, 오탄당, 염기(Purine/Pyrimidine) — <code>Adenosine</code>(뉴클레오사이드)은 부분 가수분해 산물!",
      "<strong>공통 핵심 중간체 = PRPP (5-phosphoribosyl-1-pyrophosphate)</strong>: 퓨린·피리미딘 신생합성 및 회수경로 모두에 필수!",
      "<strong>피리미딘 신생합성 (고리 먼저 → PRPP 결합)</strong>: ① 고리 원료: <strong>Carbamoyl phosphate</strong>(질소 N3·C2 제공) + Aspartate ② 경로: Carbamoyl-P → Orotate → (+PRPP) → <strong>OMP</strong> → UMP → CTP / dTMP.",
      "<strong>퓨린 신생합성 (PRPP 위에 고리 조립)</strong>: ① 최초 완성 퓨린 뉴클레오타이드 = <strong>IMP</strong> ② IMP 갈림길: <code>IMP → AMP</code> (아미노기 공여 = <strong>Aspartate</strong>, 에너지 = <strong>GTP</strong>) / <code>IMP → XMP → GMP</code> (아미노기 공여 = <strong>Glutamine</strong>, 에너지 = <strong>ATP</strong>).",
      "<strong>퓨린 분해 & 관련 질환</strong>: ① <strong>ADA (Adenosine deaminase) 결핍</strong> → dATP 축적 → 리보뉴클레오타이드 환원효소 억제 → T/B 림프구 사멸 → <strong>중증복합면역결핍증(SCID)</strong> ② <strong>통풍(Gout)</strong> = 퓨린 분해 최종산물 <strong>요산(Uric acid, sodium urate 결정)</strong> 관절 침착. 치료 약물(Allopurinol 등) 기전 = <strong>Xanthine oxidase 억제</strong>! ③ <strong>Lesch-Nyhan 증후군</strong> = X-연관 열성, 회수경로 효소 <strong>HGPRT 결핍</strong> → 요산 과다(통풍 증상) + 자해 행동.",
      "<strong>뉴클레오타이드 합성 표적 항암제</strong>: ① <strong>Methotrexate (MTX)</strong> = <strong>Dihydrofolate reductase (DHFR)</strong> 억제 ② <strong>5-FU</strong> = <strong>Thymidylate synthase</strong> 억제(dUMP→dTMP 차단)."
    ],
    mnemonics: [
      { tag: "나의 안키 암기법", title: "IMP → AMP / GMP 아미노산 & 에너지 (서로 반대!)", text: "• <strong>A</strong>MP ← <strong>A</strong>spartate (아미노기) + <strong>G</strong>TP 소모<br>• <strong>G</strong>MP ← <strong>G</strong>lutamine (아미노기) + <strong>A</strong>TP 소모<br>(알파벳 짝꿍 A-A / G-G, 소모 에너지는 서로 반대!)" },
      { tag: "나의 안키 해설", title: "피리미딘(OMP) vs 퓨린(IMP)", text: "<strong>피리미딘</strong> = 고리(Orotate) 먼저 만들고 PRPP 붙여 <strong>OMP</strong>!<br><strong>퓨린</strong> = PRPP 위에 조립해서 첫 완성품 <strong>IMP</strong>!" }
    ],
    traps: [
      "<code>통풍 치료제 기전 = HGPRT 활성 / ADA 억제</code> → <strong>오답!</strong> <strong>Xanthine oxidase 억제</strong>!",
      "<code>SCID 결핍 효소 = Xanthine oxidase</code> → <strong>오답!</strong> <strong>Adenosine deaminase (ADA)</strong>!"
    ]
  },
  {
    id: "bc-14",
    category: "4. 핵산 대사와 분자생물학",
    name: "DNA 복제·수복·전사·번역·오페론·돌연변이·분자생물학 기술",
    summary: "DNA 이중나선과 복제 5대 효소·텔로머라제, NER 결함 <strong>색소성건피증</strong>, <strong>오페론(lac/trp)</strong>·스플라이싱·비암호화 RNA(snRNA/miRNA/siRNA), <strong>번역·돌연변이·항생제</strong> 및 <strong>PCR·제한효소·클로닝·CFTR</strong>까지 한 번에 마스터합니다.",
    keyPoints: [
      "<strong>DNA 구조 & 복제 효소</strong>: ① B-DNA: 내부 소수성 염기, 외부 음전하 인산골격, 1회전 <strong>3.4 nm</strong>(10bp), 역평행·상보적 ② <strong>Helicase</strong>(이중나선 풀기) ③ <strong>Topoisomerase / DNA gyrase</strong>(초나선 supercoiling 완화; <strong>Etoposide</strong>가 Topoisomerase II 억제 → DNA 복제 억제!) ④ <strong>Primase</strong>(RNA 프라이머 합성; 복제 전용, 전사는 프라이머 불필요!) ⑤ <strong>DNA polymerase</strong>(5'→3' 신장, <strong>3'→5' exonuclease 교정(proofreading)</strong>으로 복제 정확도 유지) ⑥ <strong>DNA ligase</strong>(오카자키 절편 연결) ⑦ <strong>Telomerase</strong>(진핵 염색체 말단 반복서열 연장).",
      "<strong>DNA 수복 결함</strong>: 자외선 피리미딘 이합체 제거하는 <strong>뉴클레오타이드 절제 복구(NER)</strong> 결함 → <strong>색소성 건피증 (Xeroderma pigmentosum)</strong>.",
      "<strong>전사(Transcription) & 유전자 조절</strong>: ① 장소 = 진핵 <strong>핵(Nucleus)</strong> ② <strong>Promoter</strong> = RNA polymerase 결합 부위 (원핵 <strong>Pribnow box</strong>, 진핵 <strong>TATA box</strong>) ③ 원핵 전사 종결 = <strong>Rho(ρ) 단백질</strong> ④ <strong>Rifampicin</strong> = 세균 RNA polymerase β-subunit 억제 ⑤ <strong>Histone</strong> = 염기성 단백질, 아세틸화/메틸화로 전사 조절 ⑥ <strong>Operon (원핵생물 전용!)</strong>: 프로모터+작동유전자+구조유전자. <strong>lac operon 활성화 조건</strong> = <strong>Glucose 고갈(cAMP↑ → CAP-cAMP 결합 → RNA pol 결합 촉진) + Lactose 존재</strong>! <strong>trp operon</strong> = 트립토판 고갈 시 억제인자가 작동유전자에 결합 X → 전사 진행.",
      "<strong>RNA 가공 & 비암호화 RNA</strong>: ① <strong>Splicing</strong> = Intron 제거, <strong>Exon</strong> 연결 (핵 내 <strong>snRNA</strong>·스플라이소좀 수행, 진핵생물 전용!) ② mRNA 특이 분리 = 3' poly-A tail 이용 <strong>oligo-dT column</strong> ③ <strong>miRNA</strong>(Drosha·Dicer 가공, 불완전 상보 → <strong>번역 억제</strong>) vs <strong>siRNA</strong>(완전 상보 → Ago slicer가 <strong>mRNA 직접 절단</strong>).",
      "<strong>번역(Translation)·돌연변이·항생제</strong>: ① 장소 = <strong>리보솜</strong>, 진핵 개시 = <strong>Met-tRNA</strong>, 아미노산 활성화·정확도 = <strong>aminoacyl-tRNA synthetase</strong> ② <strong>점돌연변이</strong>: <strong>Silent</strong>(UCA→UCU, 같은 아미노산) / <strong>Missense</strong>(CCU→ACU, 다른 아미노산) / <strong>Nonsense</strong>(UCA→UAA, UGG→UGA, 종결코돈으로 조기종결) / <strong>Nonstop</strong>(UAA→CAA, 종결코돈 소실 → 단백질 길어짐!) ③ <strong>단백질 합성 저해제</strong>: <strong>Tetracycline</strong>(30S A-site 차단), <strong>Puromycin·Ricin·Diphtheria toxin</strong>(번역 저해), Chloramphenicol(50S peptidyl transferase 저해).",
      "<strong>분자생물학 기술 & 기타 질환</strong>: ① <strong>Restriction enzyme(제한효소)</strong> = 특정 회문서열 DNA 절단 ② <strong>PCR</strong> = 변성-결합-신장으로 DNA 증폭 ③ <strong>클로닝</strong> = plasmid(박테리아 환형 DNA 전달체) + target DNA + 제한효소 + ligase ④ <strong>역전사효소(Reverse transcriptase)</strong> = HIV 등 RNA → DNA 합성 ⑤ <strong>낭포성 섬유증(Cystic fibrosis)</strong> = 백인 1/2500, <strong>CFTR 염소이온(Cl⁻) 채널</strong> 돌연변이 → 짠 땀 + 끈적한 점액 기도·소화관 폐쇄."
    ],
    mnemonics: [
      { tag: "나의 안키 암기법", title: "mRNA 번역 아미노산 개수 3단계 공식", text: "1. 5'쪽부터 스캔해 <strong>첫 AUG 앞부분은 전부 버림</strong><br>2. 첫 AUG부터 <strong>3글자씩 끊어 읽기</strong><br>3. <strong>종결코돈(UAA, UAG, UGA)</strong> 나오면 스톱! (종결코돈은 개수 미포함!)" },
      { tag: "나의 안키 암기법", title: "원핵 Operon / miRNA vs siRNA", text: "• <strong>원핵 O peron</strong> (진핵엔 없음!)<br>• <strong>mi</strong>RNA = 번역 억제(불완전 일치) / <strong>si</strong>RNA = mRNA 직접 절단(완전 일치)!" }
    ],
    traps: [
      "<code>Replication과 Transcription의 공통점 = primer가 필요하다</code> → <strong>오답!</strong> 프라이머는 <strong>복제</strong>만 필요! 공통점은 template(주형) 필요, 5'→3' 합성.",
      "<code>Exon은 제거되는 서열이다</code> → <strong>오답!</strong> <strong>Intron</strong>이 제거되고, <strong>Exon</strong>이 연결되어 mature mRNA에 남음!"
    ]
  }
];
