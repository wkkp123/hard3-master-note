window.DATA_PHARM_ANALYSIS = [
  {
    id: "pa-01",
    category: "1. 기초·오차·유효숫자",
    name: "유효숫자 계산과 실험오차·시험법 (계통오차 vs 우연오차)",
    summary: "약품분석학 계산의 기본인 <strong>유효자릿수 규칙</strong>과, 실험오차를 <strong>계통오차(정확도)</strong>와 <strong>우연오차(정밀도)</strong>로 나누고 각각을 줄이는 4대 시험법(공시험/맹시험·조절시험·회수시험·평행시험)을 완벽히 구분합니다.",
    keyPoints: [
      "<strong>유효숫자 판정</strong>: ① 0이 아닌 숫자는 모두 유효 ② 숫자 사이의 0은 유효(예: <code>2.001×10³</code> → 4자리) ③ 소수점 앞의 0은 무효(예: <code>0.024</code> → 2자리) ④ 소수점이 명시된 끝자리 0은 유효(예: <code>240.</code> → 3자리, <code>25,000</code>은 모호하지만 보통 2자리로 취급).",
      "<strong>사칙연산 유효숫자</strong>: <strong>곱셈·나눗셈</strong>은 유효숫자 개수가 <u>가장 적은 쪽</u>에 맞춤(예: <code>34.37 × 2.3756</code> → 4자리, <code>34.3 × 0.002233 × 2.3751</code> → 3자리). <strong>덧셈·뺄셈</strong>은 소수점 이하 자릿수가 가장 적은 쪽에 맞춤.",
      "<strong>계통오차(정오차, Systematic error)</strong>: 원인 규명 및 보정 가능. <strong>정확도(Accuracy)</strong>·편향(bias)·개인습성·계기오차·방법오차와 관련.",
      "<strong>우연오차(부정오차, Random error)</strong>: 원인 불명으로 <strong>완전히 제거할 수 없음</strong>. <strong>정밀도(Precision)</strong>·표준편차(SD)·평균편차와 관련.",
      "<strong>정확도 vs 정밀도</strong>: <strong>정확도</strong>는 실험치가 참값(true value)에 얼마나 가까운가(절대오차·상대오차와 관련). <strong>정밀도</strong>는 동일 조건 반복 측정치 상호간의 차(표준편차)가 얼마나 작은가. 표준편차는 정확도와 무관!"
    ],
    tables: [
      {
        title: "오차 감소 시험법 4종 비교 (국시 최빈출)",
        headers: ["시험법", "줄이는 오차", "내용 및 목적"],
        rows: [
          ["<strong>공시험 = 맹시험</strong> (Blank test)", "<strong>계통오차</strong> 보정", "검체 없이 시약·용매만으로 본시험과 동일 조작 → 시약·기구 불순물 오차 보정"],
          ["<strong>조절시험</strong> (Control test)", "<strong>계통오차</strong> 보정", "검체와 조성 비슷한 표준시료(대조시료)를 동시 시험 → 조작법·기기 오차 보정"],
          ["<strong>회수시험</strong> (Recovery test)", "<strong>계통오차</strong> 보정", "검체에 일정량 표준품 첨가 후 회수율 확인 → 손실·방해물질 오차 보정"],
          ["<strong>평행시험</strong> (Parallel test)", "<strong>우연오차</strong> 감소", "동일 시료·시약으로 동시 2회 이상 반복 측정해 평균 → 정밀도 향상"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "평행시험 vs 공·조·회", text: "<strong>평행시험</strong>만 유일하게 <strong>우연오차 감소</strong>(반복측정 평균 → 정밀도↑)! 나머지 <strong>공(=맹)·조절·회수시험</strong>은 모두 <strong>계통오차 보정</strong>!" },
      { tag: "암기팁", title: "정확도 vs 정밀도", text: "<strong>정확(참값)</strong> = 계통오차·절대/상대오차 / <strong>정밀(모임)</strong> = 우연오차·표준편차·평균편차·평행시험." }
    ],
    traps: [
      "<code>표준편차가 작을수록 정확도가 높다</code> → <strong>오답!</strong> 표준편차는 <strong>정밀도(precision)</strong> 지표이며 정확도와 무관.",
      "<code>공시험은 우연오차를 제거한다</code> → <strong>오답!</strong> 공시험(=맹시험)은 계통오차 보정. 우연오차는 완전히 제거 불가하며 평행시험으로만 감소."
    ]
  },
  {
    id: "pa-02",
    category: "1. 기초·오차·유효숫자",
    name: "용액의 농도·희석·조제·용해도·과포화 방지",
    summary: "몰농도(M)·몰랄농도(m)·노르말농도(N)·퍼센트(%)·ppm/ppb의 정확한 정의와 <strong>희석 공식</strong>, <strong>비중·순도를 이용한 진한 산 조제</strong>, <strong>혼합비 십자법</strong>, <strong>과포화 방지</strong>를 정리합니다.",
    keyPoints: [
      "<strong>농도 정의 핵심 구별 (용매 vs 용액)</strong>: <strong>용해도</strong> = 포화용액에서 <u>용매 100g</u>에 녹은 용질 g수. <strong>몰랄농도(m)</strong> = <u>용매 1kg</u> 중 용질 mol수. <strong>퍼센트(w/w%)</strong> = <u>용액 100g</u> 중 용질 g수. <strong>w/v%</strong> = <u>용액 100mL</u> 중 용질 g수. <strong>몰농도(M)</strong> = <u>용액 1L</u> 중 용질 mol수. <strong>노르말농도(N)</strong> = <u>용액 1L</u> 중 용질 g당량수.",
      "<strong>ppm / ppb</strong>: <code>ppm</code> = 시료 1kg(1000g, 1L) 중 목적성분의 <strong>mg</strong>수 (10⁻⁶). <code>ppb</code> = 시료 1kg(1000g) 중 목적성분의 <strong>μg</strong>수 (10⁻⁹).",
      "<strong>과포화 방지법</strong>: 용액에 <strong>용질의 작은 결정(종결정, seed crystal)을 첨가</strong>하여 석출 유도 (흔들지 않고 두면 과포화 유지).",
      "<strong>pH와 약산(Aspirin, pKa 3.49) 용해도</strong>: 약산은 <strong>pH가 높을수록(염기성일수록)</strong> 이온화형(A⁻)이 많아져 수용액 용해도 급증 (pH 6.0 > 4.0 > 3.0 > 1.0)."
    ],
    formulas: [
      { name: "희석 공식", eq: "M₁V₁ = M₂V₂  (추가 물의 양 = V₂ - V₁)", note: "예: 0.3M 120mL → 0.2M: V₂=180mL → 물 60mL 추가" },
      { name: "진한 시약(%·비중 d)의 몰농도", eq: "M = (10 × % × d) / M.W.", note: "예: 98% 황산(d=2.0, MW=98) = 20M / 37% HCl(d=1.188, MW=36.5) = 12.1M" },
      { name: "농도 혼합 십자법", eq: "고농도(C₁) : 저농도(C₂) = (C목표 - C₂) : (C₁ - C목표)", note: "예: 80%와 15%로 40% 제조 → (40-15):(80-40) = 25:40 = 5:8" },
      { name: "ppm → 몰농도(M)", eq: "M = (ppm × 10⁻³) / M.W.", note: "예: FeCl₃ 50ppm(MW 162.2) → 0.05/162.2 = 3.1×10⁻⁴ M (부피 무관!)" }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "희석 핵심", text: "희석 문제는 무조건 <strong>M₁V₁ = M₂V₂</strong>! 단, '물의 양'을 물으면 <strong>V₂ - V₁</strong>를 빼는 것 잊지 말기!" },
      { tag: "암기팁", title: "용매 기준 딱 2개", text: "농도 표시 중 <strong>용매</strong> 기준은 오직 <strong>용해도(용매 100g)</strong>와 <strong>몰랄농도 m(용매 1kg)</strong> 2개뿐! 나머지는 전부 <strong>용액</strong> 기준!" }
    ],
    traps: [
      "<code>노르말농도: 용매 1L 중 용질의 몰수</code> → <strong>오답!</strong> 용액 1L 중 용질의 <strong>g당량수</strong>.",
      "<code>FeCl₃ 50 ppm 용액 500 mL의 몰농도</code> → 농도는 세기 성질이므로 500mL에 속지 말고 <code>50 mg/L ÷ 162.2</code>로 바로 계산!"
    ]
  },
  {
    id: "pa-03",
    category: "2. 화학평형·전해질·산염기",
    name: "화학평형·전해질·전리도·이온세기·활동도계수",
    summary: "질량작용의 법칙·르샤틀리에 원리·평준화효과, 온도에 따른 반응속도, <strong>강/약전해질과 전리도(α)</strong>, <strong>이온세기(I)</strong> 및 <strong>Debye-Hückel 활동도계수(γ)</strong>를 완벽히 정리합니다.",
    keyPoints: [
      "<strong>화학평형 & 르샤틀리에</strong>: 평형상수 K는 <u>온도에만 의존</u>(농도·압력·촉매 무관). <strong>촉매</strong>와 <strong>반응속도</strong>는 평형 위치를 이동시키지 않음. <strong>질량작용의 법칙</strong> = 일정 온도에서 평형 시 반응물과 생성물 농도곱의 비가 일정.",
      "<strong>평준화효과(수평화효과)</strong>: 물 속에서 HClO₄, HCl 같은 강산들은 모두 H₃O⁺로 완전 해리되어 산의 세기가 같아 보이는 현상.",
      "<strong>온도와 반응속도</strong>: 온도가 10℃ 오를 때마다 반응속도는 약 <strong>2배</strong> 증가 → 10℃에서 40℃(ΔT=30℃)면 2³ = <strong>8배</strong>.",
      "<strong>강전해질 vs 약전해질</strong>: 강산(HCl, H₂SO₄, HClO₄, HNO₃), 강염기(NaOH, KOH, LiOH, (Me)₄NOH), 대부분의 가용성 염(<strong>NaNO₃</strong> 등) = 강전해질. 반면 <strong>HF, H₃BO₃, HCN, HAc, CdS, Cd(CN)₂, Fe(OH)₃, Al(OH)₃</strong> = 약전해질.",
      "<strong>전리도(α) 성질</strong>: 약전해질의 전리도는 강전해질보다 작고, <u>묽힐수록(농도↓) 증가</u>하며 온도에 의존. 전리도가 클수록 같은 몰농도 비전해질보다 어는점 내림이 커짐.",
      "<strong>Debye-Hückel 활동도계수(γ)</strong>: 활동도 <code>a = γ·C</code>. ① 무한히 묽은 용액에서 γ → 1 (보통 γ < 1) ② 중성분자·순수 용매·고체는 γ = 1 ③ <strong>이온세기(I) 증가 → γ 감소</strong> ④ <strong>이온 전하(z) 증가 → γ 감소</strong>(부호 무관) ⑤ 같은 전하일 때 <strong>수화반경이 클수록 γ 증가</strong>!"
    ],
    formulas: [
      { name: "전리도(α)와 산해리상수(Ka)", eq: "α = [H⁺]/C = √(Ka / C)   |   Ka = C·α²", note: "예: 0.1M HA, Ka=1.6×10⁻⁴ → α = √(1.6×10⁻³) = 4×10⁻²" },
      { name: "이온세기 (Ionic strength, I)", eq: "I = ½ Σ (Cᵢ · zᵢ²)", note: "1:1염=1C, 1:2염(K₂SO₄)=3C, 2:2염(CuSO₄)=4C! 혼합 시 각 염의 I를 더함" },
      { name: "활동도와 pH 정의", eq: "a = γ · C   |   pH = -log(a_H⁺) = -log([H⁺]·γ_H⁺)", note: "0.1M NaOH에서 [H⁺]=10⁻¹³, γ=0.83 → a_H⁺ = 0.83 × 10⁻¹³" },
      { name: "짝산-짝염기 관계", eq: "Ka · Kb = Kw = 1.0 × 10⁻¹⁴  (1이 아님!)", note: "평형식 조합 시 반응식을 빼면 K는 나눈다(K = K₁ / K₂)" }
    ],
    mnemonics: [
      { tag: "암기팁", title: "이온세기 치트키 (1-3-4)", text: "<strong>1:1염(NaCl) = 1C</strong> / <strong>1:2염(K₂SO₄, Na₂SO₄) = 3C</strong> / <strong>2:2염(CuSO₄, PbSO₄) = 4C</strong>! 시험장 3초 컷!" },
      { tag: "암기팁", title: "활동도계수(γ) 방향", text: "<strong>이온세기↑·전하↑ → γ 감소</strong> (방해꾼 많아짐) / <strong>수화반경↑ → γ 증가</strong> (물옷 두꺼워 방해 덜 받음)!" }
    ],
    traps: [
      "<code>이온세기가 증가하면 활동도계수가 증가한다</code> → <strong>최빈출 오답!</strong> 반드시 <strong>감소</strong>.",
      "<code>수화반경이 클수록 활동도계수는 감소한다 / 상관없다</code> → <strong>오답!</strong> 수화반경이 클수록 활동도계수는 <strong>커진다</strong>.",
      "<code>Ka·Kb = 1</code> → <strong>오답!</strong> <code>Ka·Kb = Kw (10⁻¹⁴)</code>."
    ]
  },
  {
    id: "pa-04",
    category: "2. 화학평형·전해질·산염기",
    name: "산·염기·염·다양성자성 산의 pH와 등전점(pI)",
    summary: "극희박 강산의 pH 함정, 약산/약염기 pH, <strong>염의 가수분해(산성염/염기성염)</strong>, <strong>양쪽성염(NaHCO₃, Na₂HA)</strong>, <strong>H₂S의 [S²⁻]</strong>, <strong>전하균형식</strong> 및 <strong>아미노산 등전점(pI)</strong> 계산을 총정리합니다.",
    keyPoints: [
      "<strong>극희박 강산(10⁻⁸ ~ 10⁻⁹ M HCl, HClO₄)</strong>: 물의 자체이온화(10⁻⁷ M)를 무시할 수 없으므로 pH 8이나 9가 아니라 <strong>pH ≈ 7</strong> (약 6.98)!",
      "<strong>산의 세기</strong>: 수용액에서 <strong>HCl</strong>은 강산(H₂S, HIO, HCN, HClO, HF는 약산). 단, 물의 평준화효과 때문에 '수용액에서 가장 센 산은 HClO₄다'는 틀린 표현(강산들은 물에서 세기 동일).",
      "<strong>염 수용액의 액성</strong>: 강염기+약산 염(CH₃COONa, KCN) = <strong>염기성(pH>7)</strong> > 중성염(NaCl, NaNO₃, K₂SO₄, pH=7) > 약염기+강산 염(NH₄Cl, (NH₄)₂SO₄) = <strong>산성(pH<7)</strong>.",
      "<strong>0.1M H₂S 단독 포화용액의 [S²⁻]</strong>: 1차 해리에서 [H⁺]≈[HS⁻]이므로 <code>[S²⁻] ≈ K₂</code> (예: K₂=10⁻¹⁵이면 [S²⁻]=10⁻¹⁵ M). 단, <strong>pH가 고정(예: pH 6)</strong>되어 있으면 <code>[S²⁻] = K₁K₂·[H₂S] / [H⁺]²</code>로 계산!",
      "<strong>전하균형식</strong>: 양이온 총전하 = 음이온 총전하 (다가 이온은 <strong>전하수만큼 계수 곱하기</strong>! 예: Na₂SO₃ → <code>[Na⁺]+[H⁺] = [OH⁻]+[HSO₃⁻]+<strong>2</strong>[SO₃²⁻]</code>).",
      "<strong>등전점(pI)</strong>: 양쪽성 물질(아미노산 등)에서 분자 내 평균 순전하가 0이 되는 pH. 전기장 내 이동 X, 용해도 최소. 중성 아미노산은 <code>(pK₁+pK₂)/2</code>, 산성 아미노산(Glu)은 두 산성 pK의 평균 <code>(pK₁+pK₂)/2</code>."
    ],
    formulas: [
      { name: "약산 / 약염기 pH", eq: "약산: [H⁺] = √(Ka·C)  |  약염기: [OH⁻] = √(Kb·C), [H⁺] = Kw / √(Kb·C)", note: "예: 0.1M HCN(Ka=10⁻⁹) → [H⁺]=10⁻⁵ → pH 5" },
      { name: "염의 가수분해", eq: "산성염(NH₄Cl): [H⁺] = √(Kw·C / Kb)  |  염기성염(NaAc, KCN): [OH⁻] = √(Kw·C / Ka), [H⁺] = √(Kw·Ka / C)", note: "주의: 0.25M NaAc의 [H⁺] = √(10⁻¹⁴ × 1.8×10⁻⁵ / (1/4))" },
      { name: "양쪽성염 (NaHCO₃, NaHA, Na₂HA)", eq: "[H⁺] = √(K₁·K₂)  →  pH = (pK₁ + pK₂) / 2", note: "Na₂HA(3가산의 2번째 염)는 K₂와 K₃ 사용: pH = (pK₂+pK₃)/2" },
      { name: "약산 해리 분율 (α₁)", eq: "[A⁻]/([HA]+[A⁻]) = Ka / ([H⁺] + Ka)", note: "예: pH 9, phenol(Ka=10⁻¹⁰) → 10⁻¹⁰ / (10⁻⁹ + 10⁻¹⁰) = 1/11" }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "등전점(pI) vs 등이온점", text: "<strong>등전점(pI)</strong> = 평균 전하가 0이 되는 pH(전기장 이동 X, 용해도 최소) / <strong>등이온점</strong> = 순수한 물에 녹였을 때 H⁺ 해리·결합만으로 순전하 0인 pH." },
      { tag: "나의 안키 해설", title: "염기성염 CH₃COONa pH", text: "<code>Kb = Kw ÷ Ka</code> → <code>[OH⁻] = √(C × Kb)</code>! (0.18M NaAc, Ka=1.8×10⁻⁵ → Kb=10⁻⁹/1.8 → [OH⁻]=10⁻⁵ → pOH 5 → <strong>pH 9</strong>)" },
      { tag: "암기팁", title: "H₂S [S²⁻] 2초 구분", text: "pH 조건 <strong>없으면</strong> <code>[S²⁻] = K₂</code> 그대로! pH 조건 <strong>있으면</strong> <code>[S²⁻] = K₁K₂[H₂S] / [H⁺]²</code>!" }
    ],
    traps: [
      "<code>10⁻⁸ M 또는 10⁻⁹ M HCl/HClO₄</code>의 pH를 8이나 9로 찍지 말 것 → 산성 용액이 염기성이 될 수 없으므로 무조건 <strong>pH 7</strong>!",
      "<code>0.1M Na₂HA</code>는 H₃A의 두 번째 양쪽성염이므로 K₁·K₂가 아니라 <strong>K₂·K₃</strong>의 평균을 써야 함!"
    ]
  },
  {
    id: "pa-05",
    category: "2. 화학평형·전해질·산염기",
    name: "완충용액(Buffer)과 완충용량(Buffer Capacity)",
    summary: "<strong>Henderson-Hasselbalch 식</strong>을 이용한 완충용액 pH 계산, 희석 시 pH 불변 원리, 그리고 <strong>완충용량이 최대가 되는 조건</strong>(pH = pKa, 높은 농도)을 완벽히 마스터합니다.",
    keyPoints: [
      "<strong>유효 완충 범위</strong>: <code>pH = pKa ± 1</code> (즉, 짝염기/약산 비율이 1:10 ~ 10:1 사이). 목표 pH와 가장 가까운 pKa를 가진 약산-짝염기 쌍을 선택!",
      "<strong>인산 완충액 선택</strong>: H₃PO₄(pK₁≈2.2, pK₂≈7.2~7.4, pK₃≈12.2). 생체 pH 7.2~7.4는 <strong>NaH₂PO₄ + Na₂HPO₄ (1:1)</strong>, pH 12.2는 <strong>Na₂HPO₄ + Na₃PO₄ (1:1)</strong>.",
      "<strong>희석 시 pH 변화</strong>: 완충용액에 소량의 물(또는 동량의 물)을 넣어도 <code>[A⁻]/[HA]</code> 비율이 변하지 않으므로 <strong>pH는 거의 변하지 않는다</strong>.",
      "<strong>완충용량(β) 최대 조건</strong>: ① <strong>pH = pKa</strong>일 때 (짝산과 짝염기 농도비가 <strong>1:1</strong>일 때) ② <strong>총 농도가 높을수록</strong> 완충용량이 크다! (예: 0.6M+0.6M > 0.5M+0.5M; 0.5M pH=pKa > 0.5M pH=pKa±1).",
      "<strong>중화 후 완충액 계산</strong>: 예) 0.2mol H₃PO₄ + 0.1mol KOH → H₃PO₄ 0.1mol + H₂PO₄⁻ 0.1mol (1:1) → <code>pH = pK₁</code>! 0.1mol H₃PO₄ + 0.15mol KOH → H₂PO₄⁻ 0.05mol + HPO₄²⁻ 0.05mol → <code>pH = pK₂</code>!"
    ],
    formulas: [
      { name: "Henderson-Hasselbalch 식 (약산)", eq: "pH = pKa + log([짝염기 A⁻] / [약산 HA])", note: "비율 10:1 → pKa+1 / 비율 1:10 → pKa-1 / 비율 100:1 → pKa+2" },
      { name: "약염기 완충액 (NH₃/NH₄⁺)", eq: "pOH = pKb + log([NH₄⁺]/[NH₃])   |   [OH⁻] = Kb × ([NH₃]/[NH₄⁺])", note: "pH = 14 - pOH = pKa(NH₄⁺) + log([NH₃]/[NH₄⁺])" }
    ],
    mnemonics: [
      { tag: "암기팁", title: "완충용량 최대 = 1:1 & 진한놈", text: "보기 중에 ① <strong>pH = pKa (1:1 비율)</strong>인 것 먼저 고르고, 그중 ② <strong>몰농도(mol수)가 가장 큰 것</strong>이 정답!" },
      { tag: "암기팁", title: "인산+KOH 당량별 pH", text: "H₃PO₄ 1mol 기준 KOH: <strong>0.5mol → pK₁</strong> / <strong>1.5mol → pK₂</strong> / <strong>2.5mol → pK₃</strong>!" }
    ],
    traps: [
      "<code>0.05 M 인산완충용액 중의 [H₃PO₄]의 농도는 0.05M이다</code> → <strong>오답!</strong> 0.05M은 인산 화학종 전체(H₃PO₄+H₂PO₄⁻+HPO₄²⁻+PO₄³⁻)의 합 농도!",
      "트리스(Tris, 0.4mol) + HCl로 pH=pKa(8.08) 만들려면 1:1 비율이 되어야 하므로 HCl은 절반인 <strong>0.2 mol</strong>!"
    ]
  },
  {
    id: "pa-06",
    category: "3. 용해도곱·침전·콜로이드",
    name: "용해도곱(Ksp)·공통이온효과·분별침전·양쪽성 수산화물",
    summary: "난용성 염의 <strong>Ksp와 몰용해도(S)</strong> 환산, <strong>공통이온효과</strong>, <strong>H₂S 황화물 분별침전</strong>, <strong>침전의 용해 조건</strong>(왕수·Na₂S₂), <strong>양쪽성 수산화물(Pb, Sn, Zn, Al)</strong> 계산을 총정리합니다.",
    keyPoints: [
      "<strong>침전 생성 조건</strong>: 이온곱 <code>Q > Ksp</code>일 때 침전 생성! (B₂A 염: <code>[B⁺]²[A²⁻] > Ksp</code>, 계수를 대괄호 안에 넣지 않도록 주의!).",
      "<strong>공통이온효과</strong>: 공통이온이 존재하면 르샤틀리에 원리로 용해도 감소. <code>Ag₂CrO₄</code>(Ksp = [Ag⁺]²[CrO₄²⁻])는 Ag⁺가 제곱으로 작용하므로 같은 농도일 때 <strong>AgNO₃가 K₂CrO₄보다 용해도를 더 크게 낮춤</strong>! (반대로 <strong>HNO₃</strong> 같은 강산에서는 CrO₄²⁻가 양성자화되어 용해도 <u>최대 증가</u>).",
      "<strong>분별침전 원리</strong>: 두 물질의 <strong>용해도곱(Ksp) 차이</strong>! Cl⁻, Br⁻, I⁻ 혼합액에 AgNO₃ 가하면 Ksp가 가장 작은 <strong>AgI(I⁻)가 가장 먼저 침전</strong>, Ksp가 가장 큰 <strong>Cl⁻가 가장 높은 농도 유지</strong>.",
      "<strong>침전의 용해 4원칙</strong>: ① 약산의 난용성염(Ag₃PO₄ 등)은 그 약산보다 강한 산에 용해 ② 난용성 염기는 강산에 용해 ③ 난용성 산은 강염기에 용해 ④ Mg(OH)₂ + NH₄Cl → 약염기 NH₄OH 형성으로 용해 ⑤ <strong>HgS</strong>는 질산/염산에 안 녹고 오직 <strong>왕수(HCl+HNO₃)</strong>에만 용해 ⑥ <strong>SnS</strong>는 <strong>Na₂S + Na₂S₂ 공존</strong> 시에만 용해.",
      "<strong>양쪽성 원소 & 수산화물</strong>: <strong>Al, Zn, Pb, Sn, Cr(III), As</strong> 등(Pt, Mg, Fe, Cu, Ni, Co, Mn, Cd는 X)은 과량의 강염기(NaOH/KOH)에 착이온을 형성하며 용해! (<code>Sn(OH)₂ + OH⁻ ⇄ HSnO₂⁻ + H₂O</code>)."
    ],
    formulas: [
      { name: "순수한 물에서의 Ksp ↔ 몰용해도(S)", eq: "1:1염(AgCl): Ksp = S²  |  2:1염(Ag₂CrO₄, Mg(OH)₂, B₂A): Ksp = 4S³  |  3:1염(Ag₃PO₄): Ksp = 27S⁴", note: "B₂A에서 [A²⁻]=S, [B⁺]=2S 주의!" },
      { name: "공통이온(0.1M AgNO₃) 중 Ag₂CrO₄", eq: "Ksp = (0.1)² × S   →   S = Ksp / (0.1)²", note: "예: Ksp=1.6×10⁻¹² → S = 1.6×10⁻¹⁰ M" },
      { name: "H₂S 산성 용액 중 금속이온 잔존농도", eq: "[S²⁻] = (K_H₂S) / [H⁺]²   →   [M²⁺] = Ksp(MS) / [S²⁻]", note: "[H⁺]²[S²⁻] = 10⁻²³ 활용! Q > Ksp인 이온만 침전 (CuS, PbS 침전 / ZnS, FeS 불침전)" },
      { name: "양쪽성 수산화물(Sn(OH)₂, Pb(OH)₂) 용해 필요 KOH", eq: "필요 OH⁻ = C(초기몰수) + [OH⁻]평형  =  C + (Kw × C) / K산", note: "예: Sn(OH)₂ 0.1mol, K=4×10⁻¹⁵ → 0.1 + (10⁻¹⁴×0.1)/(4×10⁻¹⁵) = 0.1 + 0.25 = 0.35 mol!" }
    ],
    mnemonics: [
      { tag: "암기팁", title: "양쪽성 수산화물 필요 KOH 공식", text: "<code>필요 mol = 녹일 양(C) + (10⁻¹⁴ × C) / K</code>! 숫자만 대입하면 5초 만에 정답!" },
      { tag: "암기팁", title: "Ag₂CrO₄ 용해도 최강 억제자", text: "Ag가 <strong>2개(제곱)</strong>이므로 <strong>1.0M AgNO₃</strong>가 용해도 최소! <strong>1.0M HNO₃</strong>가 용해도 최대!" },
      { tag: "암기팁", title: "HgS & SnS 특이 용해", text: "<strong>HgS = 왕수</strong> (황화수은은 왕만 녹인다) / <strong>SnS = Na₂S + Na₂S₂ 공존</strong>!" }
    ],
    traps: [
      "<code>As₂S₅의 Ksp = [2As⁵⁺]²[5S²⁻]⁵</code> → <strong>오답!</strong> 대괄호 안에는 계수를 쓰지 않음 → <code>[As⁵⁺]²[S²⁻]⁵</code>.",
      "<code>B₂A 포화용액에서 [B⁺] vs [A²⁻]</code>: 문제에서 <strong>[B⁺]</strong>를 물으면 <strong>2S</strong>, <strong>[A²⁻]</strong>를 물으면 <strong>S</strong>! (2배 차이 주의)."
    ]
  },
  {
    id: "pa-07",
    category: "3. 용해도곱·침전·콜로이드",
    name: "콜로이드(Colloid)와 중량분석법(침전형·칭량형·해교방지)",
    summary: "콜로이드의 입자 크기(1~100nm)와 4대 특성, 친수/소액/회합/양성 콜로이드 구분, 그리고 <strong>중량분석법의 침전형·칭량형·환산계수</strong> 및 <strong>전해질 세척(해교 방지)</strong>을 정리합니다.",
    keyPoints: [
      "<strong>분산계 입자 크기</strong>: 진용액(참용액) < 1nm (거름종이·투석막 모두 통과) / <strong>콜로이드 1~100nm</strong> (거름종이 통과, 반투막/투석막·한외여과막 불통과) / 거친 분산계 > 100nm.",
      "<strong>콜로이드 일반 특성</strong>: ① <strong>브라운 운동</strong> ② <strong>틴들(Tyndall) 현상</strong>(빛 산란) ③ 전기영동 ④ 단위중량당 표면적이 매우 큼 ⑤ 투석막·한외여과막 통과 불가.",
      "<strong>콜로이드 분류</strong>: ① <strong>친수 콜로이드</strong>: 알부민, 젤라틴, 전분, 아교, 한천 (용매화로 안정, 다량 전해질에 염석) ② <strong>소액 콜로이드</strong>: 소량의 전해질로 쉽게 엉김. <strong>양성 콜로이드</strong> = 금속수산화물(<strong>Al(OH)₃, Fe(OH)₃, Cr(OH)₃</strong>), 음성 콜로이드 = Au, CuS, PbS, AgCl ③ <strong>회합 콜로이드</strong>: 임계농도 이상에서 <strong>미셸(micelle)</strong> 형성.",
      "<strong>중량분석법 분리방법</strong>: 침전법, 휘발법, 전해법, 추출법 (<strong>중화법은 용량분석법!</strong>).",
      "<strong>전해질 세척 이유</strong>: 콜로이드상 침전을 순수한 물로 씻으면 엉겨있던 입자가 다시 콜로이드로 풀리는 <strong>해교(peptization)</strong>가 일어나므로 <strong>해교 방지</strong>를 위해 휘발성 전해질 용액으로 세척!",
      "<strong>칭량형 구비조건</strong>: ① 조성이 일정할 것 ② 건조·강열 시 변질·휘발되지 않고 안정할 것 ③ 흡습·풍화하지 않을 것 ④ <strong>목적성분의 함량비가 작을 것</strong>(큰 것이 아님! 작아야 칭량 오차 감소).",
      "<strong>유발침전 방지</strong>: 생성된 침전을 오래 방치하지 말고 <strong>신속히 여과</strong>."
    ],
    tables: [
      {
        title: "중량분석 핵심 이온 — 침전형 — 칭량형 — 환산계수",
        headers: ["목적성분", "침전제", "침전형", "칭량형", "환산계수"],
        rows: [
          ["<strong>PO₄³⁻ / Na₂HPO₄</strong>", "Mg-mixture", "Mg(NH₄)PO₄·6H₂O", "<strong>Mg₂P₂O₇</strong>", "2PO₄³⁻ / Mg₂P₂O₇"],
          ["<strong>SO₄²⁻</strong>", "BaCl₂", "BaSO₄", "<strong>BaSO₄</strong> (동일)", "SO₄²⁻ / BaSO₄"],
          ["<strong>Pb²⁺</strong>", "H₂SO₄", "PbSO₄", "<strong>PbSO₄</strong> (동일)", "Pb / PbSO₄"],
          ["<strong>Cl⁻ / Ag⁺</strong>", "AgNO₃ / HCl", "AgCl", "<strong>AgCl</strong> (동일)", "Cl⁻ / AgCl"],
          ["<strong>Ba²⁺</strong>", "(NH₄)₂CO₃", "BaCO₃", "<strong>BaCO₃</strong> (동일)", "Ba / BaCO₃"],
          ["<strong>Al³⁺</strong>", "NH₄OH", "Al(OH)₃", "<strong>Al₂O₃</strong> (강열)", "2Al / Al₂O₃"],
          ["<strong>Fe³⁺</strong>", "NH₄OH", "Fe(OH)₃", "<strong>Fe₂O₃</strong> (강열)", "2Fe / Fe₂O₃"],
          ["<strong>Ca²⁺</strong>", "(NH₄)₂C₂O₄", "CaC₂O₄·H₂O", "<strong>CaCO₃ 또는 CaO</strong>", "Ca / CaO"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "분산계 크기 & 해교", text: "<strong>콜로이드 = 1~100 nm</strong> (거름종이 O, 투석막 X). 전해질 세척 = <strong>해교 방지</strong>!" },
      { tag: "암기팁", title: "양성 콜로이드 = 수산화물 3형제", text: "<strong>Fe(OH)₃, Al(OH)₃, Cr(OH)₃</strong>만 양성(+) 콜로이드! 나머지(금속 Au, 황화물 CuS·PbS, AgCl)는 음성(-)!" }
    ],
    traps: [
      "<code>칭량형은 가능하면 목적성분의 함량비가 클 것</code> → <strong>오답!</strong> 목적성분 함량비가 <strong>작아야</strong>(분자량이 커야) 저울 칭량 시 상대오차가 줄어듦!",
      "<code>Na₂HPO₄ 침전제·칭량형</code>: <strong>Mg-mixture — Mg₂P₂O₇</strong> (Mg₂As₂O₇로 바꾼 기출 주의, 비소 As가 아니라 인 P!)."
    ]
  },
  {
    id: "pa-08",
    category: "4. 용량분석·중화적정",
    name: "표준액·표정·Factor(f)·일차표준물질·역가·역적정",
    summary: "용량분석의 핵심인 <strong>표정과 Factor(f) 계산</strong>, <strong>1차 표준물질의 조건과 표정대상 매칭</strong>, <strong>역가(Titer)</strong> 및 <strong>아스피린·초산 역적정(공시험)</strong> 공식을 완벽히 정리합니다.",
    keyPoints: [
      "<strong>표정과 Factor(f)</strong>: <code>f = 실제농도 / 소정농도</code>. ① <code>f > 1</code>이면 소정농도보다 진함 ② 유효숫자는 소수점 이하 <strong>3자리</strong>(예: 1.000) ③ <strong>0.970 ~ 1.030</strong> (1±0.03) 범위로 조제 ④ f를 아는 표준액을 희석해도 비율에 맞게 계산되므로 <u>재표정 불필요</u> ⑤ 표정한 표준액으로 다른 표준액 표정 가능(2차 표정) ⑥ 차광보존 필수 표준액: <strong>AgNO₃, KMnO₄</strong>.",
      "<strong>1차 표준물질 구비조건</strong>: ① 고순도·정제 용이 ② <strong>장기간 보관해도 변질 X</strong>(흡습·풍화·CO₂ 흡수 X) ③ <strong>용해도가 클 것</strong> ④ <strong>당량 중량(분자량)이 클 것</strong>(칭량 오차 감소) ⑤ 반응이 정량적·신속할 것.",
      "<strong>역가(Titer)</strong>: 표준액 <strong>1 mL</strong>에 대응하는 검체의 질량(g 또는 mg). <code>역가(mg) = M(표준액) × (M.W. / n)</code> (단, 1M 1mL = 1 mmol).",
      "<strong>아스피린(C₉H₈O₄, MW=180) 역적정 핵심</strong>: 아스피린은 카복실기 1개 + 에스터기 1개 가수분해(검화)로 <strong>NaOH 2분자와 반응(n = 2)</strong>! 따라서 <code>1M NaOH 1mL = 90 mg</code>, <code>0.5M NaOH 1mL = 45 mg(0.045g)</code>, <code>0.1M NaOH 1mL = 9 mg(0.009g)</code>!"
    ],
    formulas: [
      { name: "Factor(f) 계산 및 희석", eq: "f = (칭량 g) / (이론 g)   |   f₁·M₁·V₁ = f₂·M₂·V₂   |   추가 물 = V(f - 1)", note: "예: f=1.150 용액 500mL → 물 500×0.15 = 75mL 추가 / f=1.100 500mL → 물 50mL 추가" },
      { name: "역적정 함량(%) 공식 (공시험 b, 본시험 a)", eq: "함량(%) = [ (b - a) × f₂ × 역가(g/mL) / 검체(g) ] × 100", note: "초산(MW 60, n=1): 1M 1mL = 0.06g / 아스피린(MW 180, n=2): 1M 1mL = 0.09g" }
    ],
    tables: [
      {
        title: "표준액별 1차 표준물질 총정리 (국시 필수 암기)",
        headers: ["표준액 (표정 대상)", "1차 표준물질 (표정용 시약)"],
        rows: [
          ["<strong>산 표준액</strong> (HCl, H₂SO₄)", "<strong>Na₂CO₃</strong> (탄산나트륨), <strong>KHCO₃</strong> (탄산수소칼륨)"],
          ["<strong>염기(알칼리) 표준액</strong> (NaOH, KOH)", "<strong>C₆H₄(COOK)COOH</strong> (프탈산수소칼륨, KHP), <strong>HOSO₂NH₂</strong> (설파민산), <strong>H₂C₂O₄·2H₂O</strong> (옥살산)"],
          ["<strong>AgNO₃ 표준액</strong> (은적정)", "<strong>NaCl</strong> (염화나트륨)"],
          ["<strong>EDTA 표준액</strong> (킬레이트)", "<strong>금속 아연(Zn)</strong>, <strong>ZnCl₂</strong>, CaCO₃"],
          ["<strong>KMnO₄ 표준액</strong> (과망간산)", "<strong>Na₂C₂O₄</strong> (옥살산나트륨), <strong>As₂O₃</strong> (삼산화비소)"],
          ["<strong>Na₂S₂O₃ 표준액</strong> (요오드)", "<strong>I₂</strong>, KIO₃, K₂Cr₂O₇"]
        ]
      }
    ],
    mnemonics: [
      { tag: "암기팁", title: "표준물질 반대로 짝짓기!", text: "<strong>산(HCl)</strong> 표정은 염기성 <strong>Na₂CO₃·KHCO₃</strong>! <strong>염기(NaOH)</strong> 표정은 산성 <strong>KHP·설파민산·옥살산</strong>! (KHCO₃는 염기 표정용이 아님!)" },
      { tag: "암기팁", title: "아스피린 역적정 = n=2!", text: "아스피린(MW 180)은 무조건 <strong>÷2 → 90</strong>! <code>0.1M → 0.009×(b-a)</code> / <code>0.5M → 0.045×(b-a)</code> / <code>1M → 0.09×(b-a)</code>!" }
    ],
    traps: [
      "<code>factor는 1±0.3 범위</code> → <strong>오답!</strong> <strong>1±0.03 (0.970~1.030)</strong>!",
      "<code>소수점 이하 2자리까지 유효숫자</code> → <strong>오답!</strong> 소수점 이하 <strong>3자리</strong>!",
      "<code>KHCO₃는 알칼리(NaOH) 표준액 표정용이다</code> → <strong>오답!</strong> KHCO₃는 <strong>산(HCl)</strong> 표준액 표정용!"
    ]
  },
  {
    id: "pa-09",
    category: "4. 용량분석·중화적정",
    name: "중화적정 지시약·인산(H₃PO₄)·붕산·Warder/Winkler법",
    summary: "산염기 지시약(HIn) 원리, <strong>인산(H₃PO₄)과 황산 혼합액 적정</strong>, <strong>붕산+다가알코올 적정</strong>, 그리고 <strong>NaOH+Na₂CO₃ 혼합 알칼리 정량(Warder법 vs Winkler법)</strong>을 완벽히 정리합니다.",
    keyPoints: [
      "<strong>pH 지시약(HIn)</strong>: 지시약 자신은 <strong>약산(또는 약염기)</strong>. <code>[H⁺] = Ka</code>일 때 <code>[HIn] = [In⁻]</code>(변색 중간점). 산성색은 비해리형(HIn, [H⁺]>Ka), 알칼리성색은 해리형(In⁻, [H⁺]<Ka). 변색범위 <code>pKa ± 1</code>.",
      "<strong>적정별 지시약 선택</strong>: ① 강산+약염기(NH₃ + HCl, Na₂CO₃ 제2당량점, KHCO₃ + HCl) → 산성 변색 <strong>M.O. 또는 M.R.</strong> ② 약산+강염기(CH₃COOH + NaOH, 붕산+다가알코올, Na₂CO₃ 제1당량점) → 염기성 변색 <strong>P.P.</strong>",
      "<strong>인산(H₃PO₄, MW=98) 적정</strong>: ① <strong>M.O.</strong> 지시약 = <strong>제1당량점(n=1)</strong>, 생성염 <code>NaH₂PO₄</code>, 1M NaOH 1mL = <strong>98mg(0.098g)</strong> ② <strong>P.P.</strong> 지시약 = <strong>제2당량점(n=2)</strong>, 생성염 <code>Na₂HPO₄</code>, 1M NaOH 1mL = <strong>49mg(0.049g)</strong>. P.P. 적정 시 오차 줄이려고 <strong>NaCl</strong> 첨가(염은 여전히 Na₂HPO₄!).",
      "<strong>H₂SO₄ + H₃PO₄ 혼액 적정</strong>: M.O.(t₁) = <code>H₂SO₄ 전량 + H₃PO₄ 1/3량</code> (염: Na₂SO₄, NaH₂PO₄). P.P.(t₂) = <code>H₂SO₄ 전량 + H₃PO₄ 2/3량</code> (염: Na₂SO₄, Na₂HPO₄). 따라서 <strong>H₃PO₄ 1/3량 = t₂ - t₁</strong>, <strong>H₂SO₄ 전량 = 2t₁ - t₂</strong>!",
      "<strong>붕산(H₃BO₃, MW≈60~62)</strong>: 매우 약한 산이라 <strong>다가알코올(글리세린, 소르비톨, 만니톨)</strong>을 가해 착산을 만들어 <strong>P.P.</strong> 지시약으로 적정. 수소가 3개여도 <strong>1가산(n=1)</strong>으로 반응!",
      "<strong>Na₂CO₃(MW=106) 단독 적정</strong>: P.P.(제1당량점, n=1, 알칼리성 NaHCO₃, 1M HCl 1L = 106g) / M.O.(제2당량점, n=2, 산성, 1M HCl 1L = 53g)."
    ],
    tables: [
      {
        title: "Warder법 vs Winkler법 (NaOH + Na₂CO₃ 혼합 알칼리 정량) — 국시 100% 출제",
        headers: ["구분", "적정 방식", "소비량 의미", "NaOH 소비량", "Na₂CO₃ 전량 소비량"],
        rows: [
          ["<strong>Warder법</strong> (연속적정)", "① P.P.로 적정(t₁) 후<br>② 계속 M.O.로 적정(t₂)", "t₁ = NaOH + ½Na₂CO₃<br>t₂ = ½Na₂CO₃<br>(최종: 둘 다 전량 중화)", "<strong>t₁ - t₂</strong><br>(P.P. - M.O.)", "<strong>2 × t₂</strong><br>(2 × M.O.)"],
          ["<strong>Winkler법</strong> (개별적정)", "① M.O.로 총알칼리 적정(M)<br>② 따로 <strong>BaCl₂</strong>+P.P. 적정(P)", "M = NaOH + Na₂CO₃ 전량<br>P = <strong>NaOH 전량만</strong><br>(BaCO₃ 침전 제거)", "<strong>P</strong><br>(P.P. 소비량 그대로)", "<strong>M - P</strong><br>(M.O. - P.P.)"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "인산(H₃PO₄) 지시약 = M.O. 1당량 / P.P. 2당량", text: "<strong>M.O. = 제1당량점(n=1, 98mg)</strong>, <strong>P.P. = 제2당량점(n=2, 49mg)</strong>! NaCl을 넣어도 종말점 염은 무조건 <strong>Na₂HPO₄</strong>!" },
      { tag: "나의 안키 해설", title: "붕산(H₃BO₃) = 다가알코올 + 1가산(n=1)", text: "H가 3개라 3가산처럼 보이지만 <strong>실제로는 1가산(n=1)</strong>! 다가알코올(소르비톨·글리세린) 넣고 P.P.로 1:1 적정!" },
      { tag: "암기팁", title: "Warder vs Winkler 1초 구분", text: "<strong>Warder(연속)</strong>: P.P.가 더 큼 → <code>NaOH = P - M</code>, <code>Na₂CO₃ = 2M</code>!<br><strong>Winkler(BaCl₂)</strong>: M.O.가 더 큼 → <code>NaOH = P</code>, <code>Na₂CO₃ = M - P</code>!" }
    ],
    traps: [
      "<code>Winkler법</code>에서 Na₂CO₃ 함량(w/v%) 구할 때: 1M HCl 1mL당 Na₂CO₃(n=2)는 106mg이 아니라 <strong>53mg (0.053g)</strong>! (NaOH는 40mg = 0.04g).",
      "<code>H₂SO₄ + H₃PO₄</code> 혼액 M.O.(t₁), P.P.(t₂)에서 H₂SO₄ 전량은 <code>t₁ - t₂</code>가 아니라 <strong>2t₁ - t₂</strong>!"
    ]
  },
  {
    id: "pa-10",
    category: "5. 킬레이트·침전적정",
    name: "착화합물과 EDTA 킬레이트 적정법·물의 경도(ppm)",
    summary: "배위자(리간드)의 정의, <strong>EDTA의 6좌배위·1:1 몰비</strong> 특성, <strong>조건생성상수(K'f ≥ 10⁸)</strong>, 금속지시약(EBT/NN), 4대 킬레이트 적정법 및 <strong>물의 경도(CaCO₃ ppm)</strong> 계산을 정리합니다.",
    keyPoints: [
      "<strong>착화합물 & 배위자(리간드)</strong>: 중심금속이온 = 루이스 산(전자쌍 받게, 빈 오비탈). <strong>배위자(리간드) = 루이스 염기(전자쌍 주게, 비공유 전자쌍 보유)</strong>. 배위수는 금속이온에 따라 일정. 시아노 착이온: <code>[Ag(CN)₂]⁻</code>, <code>[Cu(CN)₄]²⁻</code>(Cu²⁺+4CN⁻), <code>[Cd(CN)₄]²⁻</code>.",
      "<strong>EDTA 핵심 성질</strong>: ① 다좌배위자(N 2개 + O 4개 = <strong>6좌배위자</strong>) ② 유리산(H₄Y)은 <u>물에 거의 안 녹음</u> → 수용성 이나트륨염(<code>Na₂H₂Y·2H₂O</code>) 사용 ③ 금속의 전하와 무관하게 <strong>1:1 몰비(분자비)</strong> 결합(1:1 당량비 X!) ④ 5원환 킬레이트가 6원환보다 안정, 배위기 염기성이 강할수록 안정.",
      "<strong>조건생성상수(겉보기안정도상수, K'f)</strong>: 정량분석에 쓰려면 최소 <strong>10⁸ 이상</strong>! <strong>pH</strong>(pH↑ → 높아지나 가수분해/수산화물 침전 시 저하)와 <strong>보조리간드</strong>(저하)의 영향을 받으나, <strong>지시약의 영향은 받지 않음</strong>!",
      "<strong>금속지시약 (EBT, NN)</strong>: 그 자체가 <strong>킬레이트 시약</strong>(금속이온 포함 X). pH 10 Mg²⁺/총경도 = <strong>EBT</strong>(적색 Mg-EBT → 청색 유리 EBT). Ca 경도 = <strong>NN</strong>. Ca에 과량 EDTA + EBT + MgCl₂ 역적정 시 종말점에서 유리 EBT가 <strong>Mg-EBT</strong>로 변함.",
      "<strong>킬레이트 적정 4법</strong>: ① 직접적정(완충액+지시약+EDTA) ② 역적정(반응 느리거나 지시약 없을 때; <code>MaY > MbY</code>여야 함) ③ 치환적정(<code>Ma + EDTA-Mb → EDTA-Ma + Mb</code>, 유리된 Mb 적정; EDTA-Mg/Zn 사용) ④ 간접적정(SO₄²⁻ 등 음이온).",
      "<strong>선택적정 방법</strong>: pH 조절, 은폐반응(마스킹), 침전생성법, 추출법. (<strong>혼합지시약, 휘발법은 아님!</strong>)"
    ],
    formulas: [
      { name: "물의 경도 (CaCO₃ ppm = mg/L)", eq: "경도(ppm) = (M_EDTA × V_EDTA(mL) × 100 × 1000) / V_시료(mL)", note: "0.01M EDTA 1mL = CaCO₃ 1 mg! 시료 100mL에 20mL 소비 → 20mg/0.1L = 200 ppm" },
      { name: "MgCl₂·6H₂O (MW=203) 함량(%)", eq: "함량(%) = (M_EDTA × V_mL × 203 × 10⁻³ / 시료 g) × 100", note: "1:1 몰비! 시료 2.03g, 0.01M EDTA 20mL → (0.01×20×0.203 / 2.03)×100 = 2%" }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "생성상수 = 커플의 애정도", text: "<strong>조건생성상수(겉보기안정도상수)</strong> = 커플(M-Y)의 결합력! <strong>pH(O), 보조리간드(O), 지시약(X)</strong>! 최소 <strong>10⁸</strong> 이상!" },
      { tag: "나의 안키 해설", title: "EDTA 국시 2대 함정", text: "① 유리산(H₄Y)은 물에 <strong>안 녹음</strong>(Na₂H₂Y 사용) ② 1:1 <strong>몰비</strong>이지 1:1 당량비가 아님!" }
    ],
    traps: [
      "<code>금속지시약은 금속이온을 포함하고 있다 / 직접적정 종말점에서 금속킬레이트를 형성한다</code> → <strong>둘 다 오답!</strong> 지시약 자체에 금속 없고, 종말점에서는 유리 지시약이 됨.",
      "<code>조건생성상수는 지시약의 영향을 받는다</code> → <strong>오답!</strong> pH와 보조리간드만 영향."
    ]
  },
  {
    id: "pa-11",
    category: "5. 킬레이트·침전적정",
    name: "침전적정법 (은적정 5대법: Mohr·Volhard·Fajans·Liebig·Gay-Lussac)",
    summary: "은적정(침전적정) 5대 분석법의 <strong>표준액·액성·지시약·종말점 침전(색)·피적정 이온</strong>과 <strong>KCN 시안착염법(1:2 몰비)</strong> 계산을 한눈에 완벽히 비교합니다.",
    keyPoints: [
      "<strong>Mohr법</strong>: 중성~약염기성(pH 6.5~10), <code>AgNO₃</code> 표준액, <strong>K₂CrO₄</strong> 지시약, 종말점에 <strong>적갈색 Ag₂CrO₄</strong> 침전. <strong>Cl⁻, Br⁻</strong> 정량(I⁻, SCN⁻은 흡착 때문에 부적합; 산성·강염기성 불가).",
      "<strong>Volhard법</strong>: <strong>HNO₃ 강산성</strong>, <strong>NH₄SCN 표준액</strong>(유일하게 AgNO₃가 아닌 표준액!), <strong>Fe³⁺(NH₄Fe(SO₄)₂)</strong> 지시약, 종말점에 <strong>엷은 적색 수용성 Fe(SCN)₆³⁻</strong>(또는 Fe[Fe(SCN)₆]) 생성. Ag⁺ 직접적정 / Cl⁻, Br⁻ 역적정.",
      "<strong>Fajans법</strong>: <strong>흡착지시약</strong>(중성 Cl⁻ = <strong>fluorescein</strong>, 약산성 Br⁻/I⁻ = eosin), AgNO₃ 표준액.",
      "<strong>Liebig법 (지시약 없음)</strong>: CN⁻(KCN)을 AgNO₃로 적정. <code>Ag⁺ + 2CN⁻ → [Ag(CN)₂]⁻</code> (<strong>1:2 몰비!</strong>). 종말점에 <strong>백색 침전 Ag[Ag(CN)₂]</strong> 생성.",
      "<strong>Liebig-Dénigès법</strong>: Liebig법 개량! <strong>NH₃ 알칼리성 + KI 지시약</strong> → 종말점에 <strong>황색 침전 AgI</strong> 생성. 역시 <strong>AgNO₃ 1 mol = KCN 2 mol</strong> (0.1M AgNO₃ 1mL = KCN <strong>13.02 mg</strong>, 1L = <strong>13.02 g</strong>!).",
      "<strong>Gay-Lussac법 (등탁법)</strong>: 지시약 없이 침전이 더 이상 안 생기는 등탁점으로 종말점 판단."
    ],
    tables: [
      {
        title: "침전적정법(은적정) 6종 총정리표",
        headers: ["분석법", "표준액", "지시약", "액성", "종말점 생성물 (색)", "주요 대상"],
        rows: [
          ["<strong>Mohr법</strong>", "AgNO₃", "K₂CrO₄", "중성~약염기", "<strong>Ag₂CrO₄ (적갈색 침전)</strong>", "Cl⁻, Br⁻ (I⁻ 불가)"],
          ["<strong>Volhard법</strong>", "<strong>NH₄SCN</strong>", "NH₄Fe(SO₄)₂ (Fe³⁺)", "<strong>HNO₃ 산성</strong>", "<strong>Fe(SCN)₆³⁻ (적색 수용성)</strong>", "Ag⁺(직접), Cl⁻/Br⁻(역)"],
          ["<strong>Fajans법</strong>", "AgNO₃", "Fluorescein / Eosin", "중성 / 약산", "침전 표면 흡착 변색", "Cl⁻(fluorescein), Br⁻/I⁻"],
          ["<strong>Liebig법</strong>", "AgNO₃", "<strong>없음</strong>", "중성~약염기", "<strong>Ag[Ag(CN)₂] (백색 침전)</strong>", "CN⁻ (1:2 몰비)"],
          ["<strong>Liebig-Dénigès법</strong>", "AgNO₃", "<strong>KI + NH₃</strong>", "NH₃ 알칼리", "<strong>AgI (황색 침전)</strong>", "CN⁻ (1:2 몰비)"],
          ["<strong>Gay-Lussac법</strong>", "AgNO₃", "<strong>없음 (등탁법)</strong>", "산성", "침전 미생성 등탁점", "Ag⁺, Cl⁻"]
        ]
      }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "Mohr vs Volhard vs Liebig", text: "<strong>Mohr</strong> = 크롬산(K₂CrO₄) → <strong>적갈색 Ag₂CrO₄</strong> / <strong>Volhard</strong> = <strong>NH₄SCN</strong> + Fe³⁺ → <strong>적색 Fe(SCN)₆³⁻</strong> / <strong>Liebig</strong> = 지시약 X, 백색 <strong>Ag[Ag(CN)₂]</strong> / <strong>Dénigès</strong> = NH₃+KI, <strong>황색 AgI</strong>!" },
      { tag: "암기팁", title: "KCN 대응량 = 2배(×2) 공식!", text: "<code>Ag⁺ : CN⁻ = 1 : 2</code>! KCN(MW=65.1) × 2 = <strong>130.2</strong> → 0.1M AgNO₃ 1mL = <strong>13.02 mg</strong>, 0.01M 1mL = <strong>1.3 mg</strong>!" }
    ],
    traps: [
      "<code>Mohr법으로 적정하기 적당치 않은 것</code> → <strong>KI (I⁻)</strong>! (AgI 침전 표면 흡착으로 오차).",
      "<code>AgNO₃를 표준액으로 쓰지 않는 것</code> → 오직 <strong>Volhard법 (NH₄SCN)</strong>!"
    ]
  },
  {
    id: "pa-12",
    category: "6. 산화환원적정",
    name: "산화환원 평형·과망간산적정(KMnO₄)·요오드적정(I₂/Na₂S₂O₃)",
    summary: "산화제 vs 환원제 구분, 표준환원전위(E⁰)와 갈바니전지, <strong>KMnO₄ 5전자 반응(FeSO₄ 1:5, Na₂C₂O₄ 표정, 80℃ 분해, R-Z시약)</strong>, <strong>요오드-전분 반응 및 아스코르빈산·H₂O₂·유효염소 정량</strong>을 정리합니다.",
    keyPoints: [
      "<strong>산화·환원 & 전지</strong>: 산화 = 산화수 증가(전자 잃음), 환원 = 산화수 감소(전자 얻음). <code>E > 0</code>이면 정반응 자발적. <strong>표준환원전위(E⁰)가 가장 작을수록(음수일수록) 환원력이 강함</strong>(예: Al -1.68V > Zn -0.76V > Fe -0.44V > Cu +0.34V). 기전력 E=0이면 평형(Q=K, 정반응=역반응, <code>E⁰=(0.0592/n)logK</code>).",
      "<strong>산화성 시약 vs 환원성 시약</strong>: <strong>산화제</strong> = KMnO₄, K₂Cr₂O₇, KIO₃, KBrO₃, I₂. <strong>환원제</strong> = <strong>Na₂C₂O₄, As₂O₃, Na₂S₂O₃, TiCl₃, H₂O₂(KMnO₄ 환원)</strong>.",
      "<strong>과망간산적정법(KMnO₄)</strong>: ① <strong>H₂SO₄ 산성</strong> 사용(HCl은 Cl⁻가 산화되어 불가 → Cl⁻ 방해 제거엔 <strong>Reinhardt-Zimmermann 시약</strong> 사용!) ② 자체지시약(당량점 후 과잉 MnO₄⁻의 <strong>연한 홍색/담홍색</strong>이 종말점) ③ 갈색병 암소 보관 ④ <strong>80℃ 넘으면 MnO₄⁻ 분해</strong>(60℃ 아님! 표정 적정온도는 <strong>55~60℃</strong>) ⑤ 1차 표준물질: <strong>Na₂C₂O₄, As₂O₃</strong>.",
      "<strong>요오드적정 (Iodimetry / Iodometry)</strong>: ① <strong>I₂-전분 반응 필요충분조건</strong> = <strong>I₂ + I⁻ + amylose</strong> 공존 ② 아스코르빈산(MW=176, 2전자) + I₂(2전자) = <strong>1:1 몰비</strong> → 0.05M I₂ 1mL 역가 = <code>0.05×176 = 8.8 mg</code> ③ <strong>H₂O₂ + H₂SO₄ + KI</strong> → 유리된 I₂를 <strong>0.1M Na₂S₂O₃</strong>로 <strong>청남색 소실</strong>까지 적정 ④ <strong>유효염소(Cl, a.w.=35)</strong>: 0.1M Na₂S₂O₃ 1mL = <code>0.1×35/1000 = 0.0035 g</code>."
    ],
    formulas: [
      { name: "KMnO₄ (5e⁻) vs FeSO₄ (1e⁻) 반응비", eq: "KMnO₄ : FeSO₄ = 1 : 5", note: "같은 몰농도면 FeSO₄ 부피 = KMnO₄ 부피 × 5! (예: 100mL → 500mL, 15mL → 75mL)" },
      { name: "KMnO₄ (5e⁻) vs Na₂C₂O₄ (2e⁻) 반응비", eq: "2 KMnO₄ : 5 Na₂C₂O₄  (1 : 2.5)", note: "0.1M KMnO₄ 1mL = 0.25 mmol Na₂C₂O₄(MW 134) = 33.5 mg!" },
      { name: "아스코르빈산 함량(%) 계산", eq: "함량(%) = (역가 8.8mg × 소비 mL) / (시료 g × 1000) × 100", note: "예: 8.8mg × 20mL = 176mg = 0.176g / 17.6g × 100 = 1.0%" }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "환원성 시약 대표 2인방", text: "<strong>Na₂C₂O₄ (옥살산나트륨)</strong>, <strong>As₂O₃</strong>, <strong>Na₂S₂O₃</strong>, <strong>TiCl₃</strong> = 환원제! KMnO₄·K₂Cr₂O₇·KIO₃·KBrO₃ = 산화제!" },
      { tag: "암기팁", title: "KMnO₄ 숫자 3종 세트", text: "<strong>FeSO₄는 ×5배</strong> / <strong>Na₂C₂O₄는 ×2.5배(33.5mg)</strong> / <strong>표정온도 55~60℃, 80℃ 이상 분해</strong>!" }
    ],
    traps: [
      "<code>과망간산적정에서 온도가 60℃를 넘으면 분해한다</code> → <strong>오답!</strong> <strong>80℃</strong>를 넘어야 분해! (55~60℃가 적정 온도).",
      "<code>과망간산적정에서 HCl로 산성화 / 무색이 종말점</code> → <strong>오답!</strong> <strong>H₂SO₄</strong> 산성화, <strong>연한 홍색(담홍색)</strong>이 종말점!",
      "<code>요오드-전분 반응</code>에 amylopectin이 아니라 <strong>amylose</strong> + I₂ + I⁻ 공존!"
    ]
  },
  {
    id: "pa-13",
    category: "7. 기기분석",
    name: "분광광도법 (전자파 전이·Beer-Lambert 법칙·UV-Vis·IR)",
    summary: "전자기파 영역별 전이 종류(X선·UV/형광·IR·NMR·선광도), <strong>Beer-Lambert 법칙(A = εbc)</strong>의 정확한 조건, 그리고 <strong>IR 관능기 확인</strong>과 UV-Vis 발색단·조색단을 정리합니다.",
    keyPoints: [
      "<strong>전자파 분광법별 검출 대상</strong>: ① <strong>X-선</strong> = 원자 내부전자(내각전자) 전이 ② <strong>UV-Vis / 형광광도법</strong> = 최외각(가전자) 전이 ③ <strong>적외선(IR)</strong> = 분자의 <strong>진동운동 전이</strong> → <strong>관능기(작용기) 확인</strong> + 정량 가능! ④ <strong>마이크로파</strong> = 분자 회전 전이 ⑤ <strong>NMR</strong> = 자기장 내 <strong>핵스핀 전이</strong> ⑥ <strong>발광분석법</strong> = 열·전기에너지로 들뜨게 해 복사하는 휘선/띠 스펙트럼 측정.",
      "<strong>선광도 측정법</strong>: 광학활성(키랄) 물질이 직선 편광의 편광면을 회전시키는 각도 측정 (전기장 내 전자 회전 전이 X!).",
      "<strong>Beer-Lambert 법칙</strong>: <code>A = -log T = ε · b · c</code>. ① 흡광도(A)는 농도(c)와 빛의 진로 길이(b)에 비례 ② 농도가 높을수록 검출기 도달 빛(투과광) 강도 감소 ③ 물질·파장마다 고유한 몰흡광계수(ε) 존재(농도 무관) ④ <strong>농도가 너무 높으면 직선성(비례관계) 이탈</strong> ⑤ <strong>입사광 세기(광원 세기)와 흡광도는 무관!</strong>",
      "<strong>UV-Vis 핵심</strong>: 미세 파장 변화 오차 줄이려 <strong>흡광극대파장(λ_max)</strong>에서 측정, 용매의 cut-off 파장 <strong>이상</strong>에서 측정. <strong>조색단(auxochrome)</strong>은 발색단의 흡광계수·파장을 변화시킬 수 있음."
    ],
    formulas: [
      { name: "Beer-Lambert 법칙", eq: "A = log(I₀ / I) = -log T = ε · b · c", note: "A=0 → T=100% / A=1 → T=10% / A=2 → T=1% (100% 아님!)" }
    ],
    mnemonics: [
      { tag: "나의 안키 해설", title: "기기분석 용도 1초 매칭", text: "<strong>IR(적외선)</strong> = 작용기(관능기) 확인 / <strong>UV-Vis</strong> = 발색단 정량 / <strong>MS(질량)</strong> = 분자량·구조 / <strong>NMR</strong> = 핵스핀·분자구조 / <strong>HPLC</strong> = 혼합물 분리·정량!" },
      { tag: "암기팁", title: "Beer 법칙 단골 함정", text: "흡광도(A)는 <strong>광원(입사광) 세기와 무관</strong>! 비율(I₀/I)이기 때문!" }
    ],
    traps: [
      "<code>입사광의 세기에 비례하여 흡광도가 증가한다</code> → <strong>최빈출 오답!</strong> 흡광도는 광원 세기와 무관.",
      "<code>선광도는 전기장에서 전자의 회전 전이를 검출한다</code> → <strong>오답!</strong> 편광면 회전각 측정."
    ]
  },
  {
    id: "pa-14",
    category: "7. 기기분석",
    name: "크로마토그래피 (HPLC·순상/역상·GC·크기배제·검출기)",
    summary: "크로마토그램 피크 해석, <strong>순상 vs 역상 HPLC</strong>, 머무름 시간(tR) 영향인자, 기울기용리, 분리 기전별 종류 및 <strong>GC(정유)·HPLC(바이칼린)·검출기</strong>를 정리합니다.",
    keyPoints: [
      "<strong>크로마토그램 피크 정보</strong>: ① <strong>피크 위치(머무름 시간 tR)</strong> = 정성(성분 확인) ② <strong>피크 면적·높이</strong> = 정량(농도 계산) ③ <strong>피크 위치 및 폭</strong> = 칼럼 성능(이론단수) 검사 ④ 피크 대칭성 = 테일링/프론팅 평가 (성분 개수는 피크의 수로 판단!).",
      "<strong>순상 vs 역상 크로마토그래피</strong>: <strong>순상(Normal phase)</strong> = 극성 고정상(<strong>Silica gel</strong>) + <strong>비극성 이동상</strong>(헥산 등; 물·에탄올 같은 극성 이동상 불가!), 극성 시료 분리에 유리. <strong>역상(Reversed phase, C18)</strong> = 비극성 고정상 + 극성 이동상(물/MeOH/ACN).",
      "<strong>역상 HPLC 머무름 시간(tR) 영향인자</strong>: <strong>칼럼 온도</strong>, 이동상 조성/유속, 고정상 종류. (광원 밝기·파장 범위·내부표준물질·분광기 종류는 tR에 영향 없음!).",
      "<strong>기울기 용리(Gradient elution)</strong>: <strong>극성도 범위가 넓은 혼합물</strong>을 분리할 때 이동상 조성을 시간에 따라 변화시켜 분리 효율을 높임.",
      "<strong>분리 기전별 분류</strong>: <strong>크기배제(SEC/겔여과)</strong> = 분자 크기 차이 / 이온교환 = 전하 차이 / 분배 = 용해도(분배계수) 차이 / 흡착 = 표면 흡착력 차이 / 친화 = 특이적 생물학적 결합.",
      "<strong>응용 매칭</strong>: ① 식물 <strong>정유 성분</strong>(휘발성) = <strong>가스 크로마토그래프법(GC)</strong> ② 황금 추출물 <strong>baicalin</strong> 정량 = <strong>액체 크로마토그래프법(HPLC)</strong> ③ 산화·환원 성질 이용 LC 검출기 = <strong>전기화학검출기(ECD)</strong>."
    ],
    mnemonics: [
      { tag: "암기팁", title: "순상 = 극고비이", text: "<strong>순상 = 극성 고정상(Silica) + 비극성 이동상</strong>! 물·에탄올은 극성이라 순상 이동상으로 못 씀!" },
      { tag: "암기팁", title: "GC vs HPLC 선택", text: "휘발성 <strong>정유</strong> = <strong>GC</strong> / 비휘발성 한약 지표성분(<strong>baicalin</strong> 등) = <strong>HPLC</strong>!" }
    ],
    traps: [
      "<code>피크의 대칭성 - 시료 중 성분의 개수</code> → <strong>오답!</strong> 성분 개수는 피크의 <strong>개수</strong>!",
      "<code>순상 크로마토그래피에서 이동상으로 물과 에탄올 혼액을 사용할 수 있다</code> → <strong>오답!</strong> 극성 이동상은 역상용!"
    ]
  }
];
