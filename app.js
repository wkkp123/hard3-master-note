/* 약품분석학 · 생화학 · 한방생리병리학 완전정복 마스터 노트 Engine */
(function () {
  "use strict";

  const STORAGE_KEY = "hard3_master_note_v1";
  const DEFAULT_LABELS = { 1: "중요", 2: "헷갈림", 3: "직전암기" };

  const SECTION_META = {
    pharm_analysis:  { title: "🧪 약품분석학", short: "약품분석학", accent: "pa", pill: "pill-pa" },
    biochem:         { title: "🧬 생화학", short: "생화학", accent: "bc", pill: "pill-bc" },
    km_physio_patho: { title: "☯️ 한방생리·병리학", short: "한생병", accent: "km", pill: "pill-km" },
    checked:         { title: "🔖 체크 1·2·3 모아보기", short: "체크", accent: "pa", pill: "pill-pa" },
    highlighted:     { title: "🖍️ 형광펜 모아보기", short: "형광펜", accent: "pa", pill: "pill-pa" }
  };

  const SUBJECT_KEYS = ["pharm_analysis", "biochem", "km_physio_patho"];

  const DATA = {
    pharm_analysis:  window.DATA_PHARM_ANALYSIS  || [],
    biochem:         window.DATA_BIOCHEM         || [],
    km_physio_patho: window.DATA_KM_PHYSIO_PATHO || []
  };

  const QUESTIONS_BY_CARD = Object.assign(
    {},
    window.PA_QUESTIONS || {},
    window.BC_QUESTIONS || {},
    window.KM_QUESTIONS || {}
  );

  const DIAGRAMS_BY_CARD = Object.assign(
    {},
    window.DIAGRAMS_PA || {},
    window.DIAGRAMS_BC || {},
    window.DIAGRAMS_KM || {}
  );

  // Flatten and index all items
  const ALL_ITEMS = [];
  const ITEM_BY_ID = new Map();

  SUBJECT_KEYS.forEach((secKey) => {
    const arr = Array.isArray(DATA[secKey]) ? DATA[secKey] : [];
    arr.forEach((item, idx) => {
      const qs = QUESTIONS_BY_CARD[item.id] || [];
      const enriched = Object.assign({}, item, {
        _section: secKey,
        _order: idx,
        questions: qs
      });
      ALL_ITEMS.push(enriched);
      ITEM_BY_ID.set(enriched.id, enriched);
    });
  });

  // Persistent State
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          checks: {},
          memos: {},
          highlights: {},
          quizResults: {},
          questionChecks: {},
          questionMemos: {},
          labels: Object.assign({}, DEFAULT_LABELS)
        };
      }
      const parsed = JSON.parse(raw);
      return {
        checks: parsed.checks || {},
        memos: parsed.memos || {},
        highlights: parsed.highlights || {},
        quizResults: parsed.quizResults || {},
        questionChecks: parsed.questionChecks || {},
        questionMemos: parsed.questionMemos || {},
        labels: Object.assign({}, DEFAULT_LABELS, parsed.labels || {})
      };
    } catch (e) {
      return {
        checks: {},
        memos: {},
        highlights: {},
        quizResults: {},
        questionChecks: {},
        questionMemos: {},
        labels: Object.assign({}, DEFAULT_LABELS)
      };
    }
  }

  let userState = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (e) {
      showToast("저장 공간이 부족하여 일부 상태를 저장하지 못했습니다.");
    }
  }

  // UI View State
  const ui = {
    section: "pharm_analysis",
    category: "ALL",
    checkFilter: "all",
    hlOnly: false,
    search: "",
    sort: "default",
    hideSummary: false,
    hideMnemonics: false,
    hideNames: false,
    activeQuizCardId: null,
    quizFilter: "all",
    quizSearch: "",
    quizRevealAll: false
  };

  // DOM References
  const dom = {
    mainTabs: document.getElementById("mainTabs"),
    globalSearch: document.getElementById("globalSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryList: document.getElementById("categoryList"),
    sidebar: document.getElementById("sidebar"),
    collapseSidebarBtn: document.getElementById("collapseSidebarBtn"),
    breadcrumb: document.getElementById("breadcrumb"),
    sortSelect: document.getElementById("sortSelect"),
    cardsContainer: document.getElementById("cardsContainer"),
    labelModal: document.getElementById("labelModal"),
    editLabelsBtn: document.getElementById("editLabelsBtn"),
    closeLabelModal: document.getElementById("closeLabelModal"),
    inputLabel1: document.getElementById("inputLabel1"),
    inputLabel2: document.getElementById("inputLabel2"),
    inputLabel3: document.getElementById("inputLabel3"),
    resetLabelsBtn: document.getElementById("resetLabelsBtn"),
    saveLabelsBtn: document.getElementById("saveLabelsBtn"),
    toggleHideSummary: document.getElementById("toggleHideSummary"),
    toggleHideMnemonics: document.getElementById("toggleHideMnemonics"),
    toggleHideNames: document.getElementById("toggleHideNames"),
    toggleHlFilter: document.getElementById("toggleHlFilter"),
    fontDecBtn: document.getElementById("fontDecBtn"),
    fontResetBtn: document.getElementById("fontResetBtn"),
    fontIncBtn: document.getElementById("fontIncBtn"),
    exportDataBtn: document.getElementById("exportDataBtn"),
    importDataBtn: document.getElementById("importDataBtn"),
    importFileInput: document.getElementById("importFileInput"),
    hlToolbar: document.getElementById("hlToolbar"),
    hlEraseSelectionBtn: document.getElementById("hlEraseSelectionBtn"),
    quizModal: document.getElementById("quizModal"),
    quizModalBadge: document.getElementById("quizModalBadge"),
    quizModalTitle: document.getElementById("quizModalTitle"),
    quizModalStats: document.getElementById("quizModalStats"),
    quizModalBody: document.getElementById("quizModalBody"),
    closeQuizModal: document.getElementById("closeQuizModal"),
    quizFilterPills: document.getElementById("quizFilterPills"),
    quizSearchInput: document.getElementById("quizSearchInput"),
    quizRevealAllBtn: document.getElementById("quizRevealAllBtn"),
    quizResetCardBtn: document.getElementById("quizResetCardBtn"),
    lightboxModal: document.getElementById("lightboxModal"),
    lightboxTag: document.getElementById("lightboxTag"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxStage: document.getElementById("lightboxStage"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    lightboxCloseBtn: document.getElementById("lightboxCloseBtn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2200);
  }

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getChecks(id) {
    return Array.isArray(userState.checks[id]) ? userState.checks[id] : [];
  }

  function hasAnyHighlight(id) {
    const arr = userState.highlights[id];
    return Array.isArray(arr) && arr.length > 0;
  }

  function getItemSearchText(item) {
    if (item._searchText) return item._searchText;
    const parts = [
      item.name || "",
      item.category || "",
      item.summary || "",
      userState.memos[item.id] || ""
    ];
    if (Array.isArray(item.keyPoints)) parts.push(item.keyPoints.join(" "));
    if (Array.isArray(item.traps)) parts.push(item.traps.join(" "));
    if (Array.isArray(item.mnemonics)) {
      item.mnemonics.forEach((m) => parts.push(`${m.tag || ""} ${m.title || ""} ${m.text || ""}`));
    }
    if (Array.isArray(item.formulas)) {
      item.formulas.forEach((f) => parts.push(`${f.name || ""} ${f.eq || ""} ${f.note || ""}`));
    }
    if (Array.isArray(item.tables)) {
      item.tables.forEach((t) => {
        parts.push(t.title || "", (t.headers || []).join(" "));
        (t.rows || []).forEach((r) => parts.push(r.join(" ")));
      });
    }
    if (Array.isArray(item.questions)) {
      item.questions.forEach((q) => parts.push(`${q.q || ""} ${q.a || ""}`));
    }
    item._searchText = parts.join(" ").toLowerCase();
    return item._searchText;
  }

  function applySavedHighlightsToCard(cardBody, itemId) {
    const list = userState.highlights[itemId];
    if (!cardBody || !Array.isArray(list) || list.length === 0) return;
    const fullText = cardBody.textContent || "";

    // Resolve each highlight to exact [start, end] offsets
    const resolved = [];
    list.forEach((hl) => {
      if (!hl || !hl.text || hl.text.length < 1) return;
      let start = typeof hl.start === "number" ? hl.start : -1;
      let end = typeof hl.end === "number" ? hl.end : -1;
      if (start < 0 || end <= start || fullText.slice(start, end) !== hl.text) {
        const idx = fullText.indexOf(hl.text);
        if (idx === -1) return;
        start = idx;
        end = idx + hl.text.length;
      }
      resolved.push({ start, end, color: hl.color || "yellow", text: hl.text });
    });

    if (resolved.length === 0) return;

    // Sort descending by start so wrapping from end to start never invalidates earlier offsets
    resolved.sort((a, b) => b.start - a.start);

    resolved.forEach((hl) => {
      const walker = document.createTreeWalker(cardBody, NodeFilter.SHOW_TEXT, null);
      const segments = [];
      let pos = 0;
      let node;
      while ((node = walker.nextNode())) {
        const len = node.nodeValue.length;
        const nodeStart = pos;
        const nodeEnd = pos + len;
        pos = nodeEnd;
        if (nodeEnd <= hl.start) continue;
        if (nodeStart >= hl.end) break;
        const sliceStart = Math.max(0, hl.start - nodeStart);
        const sliceEnd = Math.min(len, hl.end - nodeStart);
        if (sliceEnd > sliceStart) {
          segments.push({ node, sliceStart, sliceEnd });
        }
      }

      // Wrap segments in reverse order
      for (let i = segments.length - 1; i >= 0; i--) {
        const { node: textNode, sliceStart, sliceEnd } = segments[i];
        const parent = textNode.parentNode;
        if (!parent) continue;
        const val = textNode.nodeValue;
        const before = val.slice(0, sliceStart);
        const mid = val.slice(sliceStart, sliceEnd);
        const after = val.slice(sliceEnd);
        const frag = document.createDocumentFragment();
        if (before) frag.appendChild(document.createTextNode(before));
        const mark = document.createElement("mark");
        mark.className = `user-hl hl-${hl.color}`;
        mark.dataset.hlStart = String(hl.start);
        mark.dataset.hlEnd = String(hl.end);
        mark.dataset.hlText = hl.text;
        mark.title = "클릭하면 형광펜 삭제";
        mark.textContent = mid;
        frag.appendChild(mark);
        if (after) frag.appendChild(document.createTextNode(after));
        parent.replaceChild(frag, textNode);
      }
    });
  }

  function applyHanjaReadingsToElement(el) {
    const dict = window.KM_HANJA_READINGS;
    if (!el || !dict) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/[一-龥]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("textarea, input, script, style, svg, .hanja-read")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);

    for (const node of textNodes) {
      const val = node.nodeValue;
      const re = /[一-龥]+/g;
      let match;
      let lastIdx = 0;
      let changed = false;
      const frag = document.createDocumentFragment();

      const parent = node.parentNode;
      const prevSibText = node.previousSibling ? (node.previousSibling.textContent || "") : "";
      const nextSibText = node.nextSibling ? (node.nextSibling.textContent || "") : "";

      while ((match = re.exec(val)) !== null) {
        const word = match[0];
        const start = match.index;
        const end = start + word.length;

        const beforeTxt = (start === 0 ? prevSibText : val.slice(0, start));
        const afterTxt = (end === val.length ? nextSibText : val.slice(end));

        // 이미 앞이나 뒤에 한글 음/풀이가 괄호로 붙어 있으면 중복 표기 생략
        const alreadyAfter = /^\s*\(\s*[가-힣]/.test(afterTxt);
        const alreadyBefore = /[가-힣][·\s]*\(\s*$/.test(beforeTxt) && /^\s*\)/.test(afterTxt);

        const reading = (!alreadyAfter && !alreadyBefore) ? dict[word] : null;
        if (reading) {
          changed = true;
          frag.appendChild(document.createTextNode(val.slice(lastIdx, end)));
          const span = document.createElement("span");
          span.className = "hanja-read";
          span.setAttribute("data-read", `(${reading})`);
          span.setAttribute("aria-hidden", "true");
          frag.appendChild(span);
          lastIdx = end;
        }
      }
      if (changed) {
        if (lastIdx < val.length) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx)));
        }
        if (parent) parent.replaceChild(frag, node);
      }
    }
  }

  function applyHanjaReadingsToKmCards(rootEl) {
    if (!rootEl || !window.KM_HANJA_READINGS) return;
    rootEl.querySelectorAll('.concept-card[data-id^="km-"]').forEach((el) => {
      applyHanjaReadingsToElement(el);
    });
  }

  function applySavedHighlightsToAllCards(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-hl-card]").forEach((cardBody) => {
      const itemId = cardBody.dataset.hlCard;
      if (itemId) applySavedHighlightsToCard(cardBody, itemId);
    });
  }

  function getCardQuizStats(item) {
    const qs = item.questions || [];
    let ok = 0, wrong = 0, qChecked = 0, qMemo = 0;
    qs.forEach((q) => {
      const r = userState.quizResults[q.id];
      if (r === "correct") ok++;
      else if (r === "wrong") wrong++;
      if (userState.questionChecks[q.id]) qChecked++;
      if ((userState.questionMemos[q.id] || "").trim().length > 0) qMemo++;
    });
    return { total: qs.length, ok, wrong, rem: qs.length - ok - wrong, qChecked, qMemo };
  }

  function updateCountsAndLabels() {
    document.querySelectorAll(".chk-label-text").forEach((el) => {
      const slot = el.dataset.slot;
      if (slot && userState.labels[slot]) {
        el.textContent = userState.labels[slot];
      }
    });

    SUBJECT_KEYS.forEach((sec) => {
      const el = document.getElementById(`count-${sec}`);
      if (el) el.textContent = (DATA[sec] || []).length;
    });

    let c1 = 0, c2 = 0, c3 = 0, cAny = 0, hlCnt = 0;
    ALL_ITEMS.forEach((item) => {
      const ch = getChecks(item.id);
      if (ch.includes(1)) c1++;
      if (ch.includes(2)) c2++;
      if (ch.includes(3)) c3++;
      if (ch.length > 0) cAny++;
      if (hasAnyHighlight(item.id)) hlCnt++;
    });

    document.getElementById("cntChk1").textContent = c1;
    document.getElementById("cntChk2").textContent = c2;
    document.getElementById("cntChk3").textContent = c3;
    document.getElementById("count-checked").textContent = cAny;
    document.getElementById("count-highlighted").textContent = hlCnt;
  }

  function getBaseItemsForSection() {
    if (ui.section === "checked") {
      return ALL_ITEMS.filter((it) => getChecks(it.id).length > 0);
    }
    if (ui.section === "highlighted") {
      return ALL_ITEMS.filter((it) => hasAnyHighlight(it.id));
    }
    return ALL_ITEMS.filter((it) => it._section === ui.section);
  }

  function getFilteredItems() {
    let list = getBaseItemsForSection();

    if (ui.category !== "ALL") {
      list = list.filter((it) => {
        if (ui.section === "checked" || ui.section === "highlighted") {
          return it._section === ui.category;
        }
        return it.category === ui.category;
      });
    }

    if (ui.checkFilter !== "all") {
      if (ui.checkFilter === "any") {
        list = list.filter((it) => getChecks(it.id).length > 0);
      } else {
        const num = Number(ui.checkFilter);
        list = list.filter((it) => getChecks(it.id).includes(num));
      }
    }

    if (ui.hlOnly) {
      list = list.filter((it) => hasAnyHighlight(it.id));
    }

    const q = ui.search.trim().toLowerCase();
    if (q) {
      const terms = q.split(/\s+/).filter(Boolean);
      list = list.filter((it) => {
        const hay = getItemSearchText(it);
        return terms.every((t) => hay.includes(t));
      });
    }

    const sorted = list.slice();
    if (ui.sort === "name") {
      sorted.sort((a, b) => (a.name || "").localeCompare(b.name || "", "ko"));
    } else if (ui.sort === "checked") {
      sorted.sort((a, b) => getChecks(b.id).length - getChecks(a.id).length || a._order - b._order);
    } else if (ui.sort === "questions") {
      sorted.sort((a, b) => (b.questions?.length || 0) - (a.questions?.length || 0) || a._order - b._order);
    } else {
      sorted.sort((a, b) => a._order - b._order);
    }

    return sorted;
  }

  function renderSidebar() {
    const base = getBaseItemsForSection();
    const isMetaSection = ui.section === "checked" || ui.section === "highlighted";
    const counts = new Map();

    base.forEach((it) => {
      const key = isMetaSection ? it._section : (it.category || "기타");
      counts.set(key, (counts.get(key) || 0) + 1);
    });

    let html = `
      <button class="cat-btn ${ui.category === "ALL" ? "active" : ""}" data-cat="ALL">
        <span class="cat-name">전체 보기</span>
        <span class="cat-count">${base.length}</span>
      </button>
    `;

    counts.forEach((cnt, catKey) => {
      const label = isMetaSection ? (SECTION_META[catKey]?.title || catKey) : catKey;
      html += `
        <button class="cat-btn ${ui.category === catKey ? "active" : ""}" data-cat="${escapeHtml(catKey)}">
          <span class="cat-name">${escapeHtml(label)}</span>
          <span class="cat-count">${cnt}</span>
        </button>
      `;
    });

    dom.categoryList.innerHTML = html;
  }

  function renderCardHtml(item) {
    const meta = SECTION_META[item._section] || SECTION_META.pharm_analysis;
    const ch = getChecks(item.id);
    const memoText = userState.memos[item.id] || "";
    const qStats = getCardQuizStats(item);

    // Key points
    let kpHtml = "";
    if (Array.isArray(item.keyPoints) && item.keyPoints.length > 0) {
      kpHtml = `
        <div class="card-block">
          <div class="block-title">📌 핵심 개념 정리 (기출 완벽 대비)</div>
          <ul class="bullet-list">
            ${item.keyPoints.map((kp) => `<li>${kp}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    // Formulas
    let formulasHtml = "";
    if (Array.isArray(item.formulas) && item.formulas.length > 0) {
      formulasHtml = `
        <div class="card-block">
          <div class="block-title">📐 필수 공식 · 계산 패턴</div>
          <div class="formula-grid">
            ${item.formulas.map((f) => `
              <div class="formula-box">
                <div class="formula-name">${escapeHtml(f.name)}</div>
                <div class="formula-eq">${f.eq}</div>
                ${f.note ? `<div class="formula-note">${escapeHtml(f.note)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    // Tables
    let tablesHtml = "";
    if (Array.isArray(item.tables) && item.tables.length > 0) {
      tablesHtml = item.tables.map((t) => `
        <div class="card-block">
          <div class="block-title">📊 ${escapeHtml(t.title || "핵심 비교표")}</div>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr>${(t.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${(t.rows || []).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `).join("");
    }

    // User Mnemonics (나의 암기법)
    let mnemonicsHtml = "";
    if (Array.isArray(item.mnemonics) && item.mnemonics.length > 0) {
      mnemonicsHtml = `
        <div class="user-mnemonic-box">
          <div class="user-mnemonic-title">💡 나의 암기법 & 핵심 연상</div>
          <div class="user-mnemonic-list">
            ${item.mnemonics.map((m) => `
              <div class="user-mnemonic-item">
                ${m.tag ? `<span class="mn-tag">${escapeHtml(m.tag)}</span>` : ""}
                ${m.title ? `<strong>${escapeHtml(m.title)}</strong>: ` : ""}${m.text}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    // Traps / Warnings
    let trapsHtml = "";
    if (Array.isArray(item.traps) && item.traps.length > 0) {
      trapsHtml = `
        <div class="warn-box">
          <div class="warn-title">⚠️ 국시 단골 함정 & 오답 주의</div>
          <ul class="bullet-list">
            ${item.traps.map((tr) => `<li class="trap-item">${tr}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    // Visual Intuitive Diagram (직관 도해 + 여기 집중!)
    const diag = DIAGRAMS_BY_CARD[item.id];
    let diagramHtml = "";
    if (diag && diag.svg) {
      diagramHtml = `
        <div class="visual-diagram-box">
          <div class="visual-diagram-header">
            <span class="visual-diagram-title">🎨 한눈에 보는 직관 도해 — ${escapeHtml(diag.title || item.name)}</span>
            <button class="visual-zoom-btn" data-zoom-diagram="${escapeHtml(item.id)}" title="크게 보기">🔍 확대</button>
          </div>
          <div class="visual-diagram-stage" data-zoom-diagram="${escapeHtml(item.id)}" title="클릭하면 크게 확대됩니다">
            ${diag.svg}
          </div>
          ${diag.focus ? `<div class="visual-focus-strip">${escapeHtml(diag.focus)}</div>` : ""}
        </div>
      `;
    }

    const bodyContent = `
      <div class="card-summary">${item.summary || ""}</div>
      ${diagramHtml}
      ${kpHtml}
      ${formulasHtml}
      ${tablesHtml}
      ${mnemonicsHtml}
      ${trapsHtml}
    `;

    const hlCount = (userState.highlights[item.id] || []).length;

    return `
      <article class="concept-card accent-${meta.accent}" data-id="${escapeHtml(item.id)}">
        <div class="card-header">
          <div class="card-title-area">
            <div class="card-badges">
              <span class="sec-pill ${meta.pill}">${escapeHtml(meta.short)}</span>
              <span class="cat-pill">${escapeHtml(item.category || "")}</span>
              ${hlCount > 0 ? `<span class="hl-badge">🖍️ ${hlCount}</span>` : ""}
            </div>
            <h2 class="card-name">${escapeHtml(item.name)}</h2>
          </div>
          <div class="check-btn-group">
            ${[1, 2, 3].map((slot) => `
              <button class="chk-btn chk-${slot} ${ch.includes(slot) ? "active" : ""}" data-id="${escapeHtml(item.id)}" data-slot="${slot}" title="${escapeHtml(userState.labels[slot])}">
                <span class="dot dot-${slot}">${slot}</span>
                <span class="chk-label-text" data-slot="${slot}">${escapeHtml(userState.labels[slot])}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="card-body" data-hl-card="${escapeHtml(item.id)}">
          ${bodyContent}
        </div>

        <div class="quiz-trigger-bar">
          <button class="open-quiz-btn" data-open-quiz="${escapeHtml(item.id)}">
            <span>📝 연관 기출 문제은행 열기</span>
            <span class="q-count-pill">${qStats.total}문제</span>
          </button>
          <div class="quiz-progress-mini">
            ${qStats.qChecked > 0 ? `<span class="qpm-chip qpm-chk">🔖 체크 ${qStats.qChecked}</span>` : ""}
            ${qStats.qMemo > 0 ? `<span class="qpm-chip qpm-memo">📝 메모 ${qStats.qMemo}</span>` : ""}
            ${qStats.ok > 0 ? `<span class="qpm-chip qpm-ok">정답 ${qStats.ok}</span>` : ""}
            ${qStats.wrong > 0 ? `<span class="qpm-chip qpm-wrong">오답 ${qStats.wrong}</span>` : ""}
            <span class="qpm-chip qpm-rem">미풀이 ${qStats.rem}</span>
          </div>
        </div>

        <div class="memo-section">
          <textarea class="memo-input" data-memo-id="${escapeHtml(item.id)}" rows="1" placeholder="✏️ 나만의 추가 암기법·오답 메모를 남겨보세요 (자동 저장)...">${escapeHtml(memoText)}</textarea>
        </div>
      </article>
    `;
  }

  function applySearchHighlights(rootEl, query) {
    if (!rootEl) return;
    rootEl.querySelectorAll("mark.search-hit").forEach((m) => {
      const parent = m.parentNode;
      if (!parent) return;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      parent.normalize();
    });

    const q = (query || "").trim();
    if (!q) return;

    const tokens = Array.from(new Set(q.split(/\s+/).filter(Boolean)))
      .sort((a, b) => b.length - a.length);
    if (!tokens.length) return;

    const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");

    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("script, style, textarea, input, select, option, button, svg, mark.search-hit, .card-checks, .card-check-group, .memo-section, .memo-row")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);

    for (const node of textNodes) {
      const val = node.nodeValue;
      regex.lastIndex = 0;
      if (!regex.test(val)) continue;
      regex.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = regex.exec(val)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
        }
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = match[0];
        frag.appendChild(mark);
        lastIdx = match.index + match[0].length;
        if (match[0].length === 0) break;
      }
      if (lastIdx < val.length) {
        frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      }
      if (node.parentNode) {
        node.parentNode.replaceChild(frag, node);
      }
    }
  }

  function renderCards() {
    const items = getFilteredItems();
    const meta = SECTION_META[ui.section] || SECTION_META.pharm_analysis;
    const catLabel = ui.category === "ALL" ? "전체 보기" : (SECTION_META[ui.category]?.title || ui.category);
    const totalQ = items.reduce((acc, it) => acc + (it.questions?.length || 0), 0);

    dom.breadcrumb.textContent = `${meta.title} · ${catLabel} (${items.length}개 개념 · 연관 기출 ${totalQ}제)`;

    dom.cardsContainer.classList.toggle("blind-summary", ui.hideSummary);
    dom.cardsContainer.classList.toggle("blind-mnemonics", ui.hideMnemonics);
    dom.cardsContainer.classList.toggle("blind-names", ui.hideNames);

    if (items.length === 0) {
      dom.cardsContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>조건에 맞는 개념 카드가 없습니다.</h3>
          <p>검색어나 체크/형광펜 필터를 조정해 보세요.</p>
        </div>
      `;
      return;
    }

    dom.cardsContainer.innerHTML = items.map(renderCardHtml).join("");
    applyHanjaReadingsToKmCards(dom.cardsContainer);
    applySavedHighlightsToAllCards(dom.cardsContainer);
    applySearchHighlights(dom.cardsContainer, ui.search);
  }

  // ===== Quiz Bank Popup Logic =====
  const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥", "⑦"];
  const CIRCLED_ALT = ["➀", "➁", "➂", "➃", "➄"];
  const ALPHA_CIRC = ["ⓐ", "ⓑ", "ⓒ", "ⓓ", "ⓔ"];

  function parseQuestionOptions(rawQ) {
    // Try to split into stem + options
    const markers = [
      { list: CIRCLED_NUMS, regex: /([①②③④⑤⑥⑦])/g },
      { list: CIRCLED_ALT, regex: /([➀➁➂➃➄])/g },
      { list: ALPHA_CIRC, regex: /([ⓐⓑⓒⓓⓔ])/g },
      { list: ["(1)", "(2)", "(3)", "(4)", "(5)"], regex: /(\([1-5]\))/g }
    ];

    for (const m of markers) {
      const hits = rawQ.match(m.regex);
      if (hits && hits.length >= 2) {
        const firstIdx = rawQ.search(m.regex);
        const stem = rawQ.slice(0, firstIdx).trim();
        const rest = rawQ.slice(firstIdx);
        const parts = rest.split(m.regex).filter((s) => s.trim() !== "");
        const options = [];
        for (let i = 0; i < parts.length; i++) {
          const idxInList = m.list.indexOf(parts[i]);
          if (idxInList !== -1) {
            const text = (parts[i + 1] || "").trim();
            options.push({ num: idxInList + 1, label: parts[i], text });
            i++;
          }
        }
        if (options.length >= 2) {
          return { stem, options };
        }
      }
    }
    return { stem: rawQ, options: [] };
  }

  function extractCorrectNum(ansRaw) {
    if (!ansRaw) return null;
    const s = ansRaw.trim();
    const firstLine = s.split("\n")[0].trim();
    // Match leading single digit 1..7
    const m1 = firstLine.match(/^([1-7])(?:\s|$|[^\d])/);
    if (m1) return Number(m1[1]);
    // Match circled digit
    for (let i = 0; i < CIRCLED_NUMS.length; i++) {
      if (firstLine.includes(CIRCLED_NUMS[i])) return i + 1;
    }
    for (let i = 0; i < ALPHA_CIRC.length; i++) {
      if (firstLine.includes(ALPHA_CIRC[i])) return i + 1;
    }
    const m2 = firstLine.match(/\(([1-5])\)/);
    if (m2) return Number(m2[1]);
    return null;
  }

  function openQuizModal(cardId) {
    const item = ITEM_BY_ID.get(cardId);
    if (!item) return;
    ui.activeQuizCardId = cardId;
    ui.quizFilter = "all";
    ui.quizSearch = "";
    ui.quizRevealAll = false;
    dom.quizSearchInput.value = "";
    dom.quizRevealAllBtn.textContent = "👁️ 정답 전체 보기";
    dom.quizFilterPills.querySelectorAll(".qf-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.qf === "all");
    });

    const meta = SECTION_META[item._section] || SECTION_META.pharm_analysis;
    dom.quizModalBadge.textContent = `${meta.title} · ${item.category}`;
    dom.quizModalTitle.textContent = item.name;
    renderQuizModalBody();
    dom.quizModal.hidden = false;
  }

  function closeQuizModal() {
    dom.quizModal.hidden = true;
    ui.activeQuizCardId = null;
    renderCards(); // refresh mini progress badges
  }

  function updateQuizModalHeaderStats(item) {
    if (!item) return;
    const stats = getCardQuizStats(item);
    dom.quizModalStats.innerHTML = `
      <span>총 <strong>${stats.total}</strong>문제</span>
      <span>·</span>
      <span style="color:#4ade80;">정답 <strong>${stats.ok}</strong></span>
      <span style="color:#f87171;">오답 <strong>${stats.wrong}</strong></span>
      <span style="color:#cbd5e1;">미풀이 <strong>${stats.rem}</strong></span>
      <span>·</span>
      <span style="color:#fbbf24;">🔖 체크 <strong>${stats.qChecked}</strong></span>
      <span style="color:#93c5fd;">📝 메모 <strong>${stats.qMemo}</strong></span>
    `;
  }

  function renderQuizModalBody() {
    const item = ITEM_BY_ID.get(ui.activeQuizCardId);
    if (!item) return;

    const allQs = item.questions || [];
    updateQuizModalHeaderStats(item);

    let list = allQs.slice();
    if (ui.quizFilter === "unsolved") {
      list = list.filter((q) => !userState.quizResults[q.id]);
    } else if (ui.quizFilter === "wrong") {
      list = list.filter((q) => userState.quizResults[q.id] === "wrong");
    } else if (ui.quizFilter === "qchecked") {
      list = list.filter((q) => !!userState.questionChecks[q.id]);
    } else if (ui.quizFilter === "qmemo") {
      list = list.filter((q) => (userState.questionMemos[q.id] || "").trim().length > 0);
    } else if (ui.quizFilter === "explained") {
      list = list.filter((q) => (q.a || "").trim().length > 4);
    }

    const qStr = ui.quizSearch.trim().toLowerCase();
    if (qStr) {
      list = list.filter((q) => `${q.q} ${q.a} ${userState.questionMemos[q.id] || ""}`.toLowerCase().includes(qStr));
    }

    if (list.length === 0) {
      dom.quizModalBody.innerHTML = `
        <div class="empty-state" style="padding:40px 20px;">
          <div class="empty-icon">📭</div>
          <h3>해당 조건의 문제가 없습니다.</h3>
          <p>필터나 검색어를 초기화해 보세요.</p>
        </div>
      `;
      return;
    }

    dom.quizModalBody.innerHTML = list.map((q, idx) => {
      const parsed = parseQuestionOptions(q.q);
      const correctNum = extractCorrectNum(q.a);
      const res = userState.quizResults[q.id]; // "correct" | "wrong" | undefined
      const isChecked = !!userState.questionChecks[q.id];
      const qMemoText = userState.questionMemos[q.id] || "";
      const stateCls = [
        res === "correct" ? "state-correct" : res === "wrong" ? "state-wrong" : "",
        isChecked ? "is-q-checked" : ""
      ].filter(Boolean).join(" ");
      const showAns = ui.quizRevealAll || !!res;

      const imgsHtml = (q.imgs && q.imgs.length > 0)
        ? `<div class="q-imgs">${q.imgs.map((fn) => `<img src="media/${escapeHtml(fn)}" alt="기출 이미지" loading="lazy" />`).join("")}</div>`
        : "";

      const choicesHtml = parsed.options.length > 0
        ? `<div class="q-choices">
            ${parsed.options.map((opt) => {
              let cls = "";
              if (showAns && correctNum === opt.num) cls = "is-correct";
              return `
                <button class="q-choice-btn ${cls}" data-qid="${escapeHtml(q.id)}" data-choice="${opt.num}" data-correct="${correctNum || ""}">
                  <span><strong>${escapeHtml(opt.label)}</strong></span>
                  <span>${escapeHtml(opt.text)}</span>
                </button>
              `;
            }).join("")}
          </div>`
        : "";

      const paCheckBtnHtml = `<button class="q-check-btn ${isChecked ? "active" : ""}" data-qcheck="${escapeHtml(q.id)}" title="나중에 다시 볼 문제로 체크">${isChecked ? "🔖 체크됨 (다시보기)" : "🔖 다시보기 체크"}</button>`;

      const paMemoHtml = `<div class="q-memo-wrap">
            <div class="q-memo-label">
              <span>📝 이 문제 나만의 풀이·메모</span>
              <span class="q-memo-saved-hint">입력 시 자동 저장 · 아래 모서리로 크기 조절 가능</span>
            </div>
            <textarea class="q-memo-textarea" rows="5" data-qmemo="${escapeHtml(q.id)}" placeholder="여기에 풀이 과정, 헷갈린 개념·공식, 다시 볼 포인트를 넉넉하게 적어두세요...">${escapeHtml(qMemoText)}</textarea>
          </div>`;

      return `
        <div class="q-item-card ${stateCls}" data-qcard="${escapeHtml(q.id)}">
          <div class="q-item-head">
            <div class="q-item-head-left">
              <span class="q-num-badge">Q${idx + 1}</span>
              ${res === "correct" ? `<span class="q-status-tag ok">✓ 정답</span>` : ""}
              ${res === "wrong" ? `<span class="q-status-tag no">✕ 오답</span>` : ""}
            </div>
            ${paCheckBtnHtml}
          </div>
          <div class="q-stem">${escapeHtml(parsed.stem)}</div>
          ${imgsHtml}
          ${choicesHtml}
          <div class="q-item-foot">
            <button class="q-toggle-ans-btn" data-toggle-ans="${escapeHtml(q.id)}">
              ${showAns ? "정답·해설 숨기기" : "정답·해설 보기"}
            </button>
          </div>
          <div class="q-answer-panel" data-ans-panel="${escapeHtml(q.id)}" ${showAns ? "" : "hidden"}>
            <div class="q-ans-head">정답 및 해설 / 암기법</div>
            <div>${escapeHtml(q.a || "정답 정보 없음")}</div>
          </div>
          ${paMemoHtml}
        </div>
      `;
    }).join("");

    if (ui.quizItemId && String(ui.quizItemId).startsWith("km-")) {
      applyHanjaReadingsToElement(dom.quizModalBody);
    }
  }

  // ===== Text Highlighter (Exact DOM Character Offsets + 1/2/3 Shortcuts) =====
  let pendingHighlight = null; // { cardId, start, end, text }

  function hideHlToolbar() {
    dom.hlToolbar.hidden = true;
    pendingHighlight = null;
  }

  function getSelectionOffsetsInCard(cardBody, range) {
    const preStart = document.createRange();
    preStart.selectNodeContents(cardBody);
    preStart.setEnd(range.startContainer, range.startOffset);
    const rawStart = preStart.toString().length;

    const preEnd = document.createRange();
    preEnd.selectNodeContents(cardBody);
    preEnd.setEnd(range.endContainer, range.endOffset);
    const rawEnd = preEnd.toString().length;

    const rawText = range.toString();
    const leadTrim = rawText.length - rawText.trimStart().length;
    const trailTrim = rawText.length - rawText.trimEnd().length;
    const start = rawStart + leadTrim;
    const end = rawEnd - trailTrim;
    const text = rawText.trim();
    return { start, end, text };
  }

  function rerenderPreservingScroll() {
    const contentEl = document.getElementById("contentArea");
    const savedTop = contentEl ? contentEl.scrollTop : 0;
    const savedWinY = window.scrollY || 0;
    updateCountsAndLabels();
    renderCards();
    if (contentEl) contentEl.scrollTop = savedTop;
    if (savedWinY > 0) window.scrollTo(0, savedWinY);
  }

  function applyPendingHighlight(color) {
    if (!pendingHighlight) return;
    const { cardId, start, end, text } = pendingHighlight;
    if (!userState.highlights[cardId]) userState.highlights[cardId] = [];
    // Remove any existing highlights overlapping [start, end]
    userState.highlights[cardId] = userState.highlights[cardId].filter((h) => {
      if (typeof h.start === "number" && typeof h.end === "number") {
        return h.end <= start || h.start >= end;
      }
      return h.text !== text;
    });
    userState.highlights[cardId].push({ start, end, text, color });
    saveState();
    rerenderPreservingScroll();
    window.getSelection()?.removeAllRanges();
    hideHlToolbar();
    const colorName = color === "yellow" ? "노란" : color === "green" ? "초록" : "분홍";
    showToast(`${colorName} 형광펜이 저장되었습니다.`);
  }

  function erasePendingHighlight() {
    if (!pendingHighlight) return;
    const { cardId, start, end, text } = pendingHighlight;
    if (userState.highlights[cardId]) {
      userState.highlights[cardId] = userState.highlights[cardId].filter((h) => {
        if (typeof h.start === "number" && typeof h.end === "number") {
          return h.end <= start || h.start >= end;
        }
        return !text.includes(h.text) && !h.text.includes(text);
      });
      saveState();
      rerenderPreservingScroll();
    }
    window.getSelection()?.removeAllRanges();
    hideHlToolbar();
    showToast("선택 영역의 형광펜을 지웠습니다.");
  }

  document.addEventListener("mouseup", (e) => {
    if (e.target && e.target.closest && e.target.closest("#hlToolbar")) return;
    setTimeout(() => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        hideHlToolbar();
        return;
      }
      const range = sel.getRangeAt(0);
      const startEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
      const endEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentElement;
      const startCard = startEl?.closest?.("[data-hl-card]");
      const endCard = endEl?.closest?.("[data-hl-card]");
      if (!startCard || !endCard || startCard !== endCard) {
        hideHlToolbar();
        return;
      }
      const { start, end, text } = getSelectionOffsetsInCard(startCard, range);
      if (text.length < 1 || text.length > 300 || end <= start) {
        hideHlToolbar();
        return;
      }
      const rect = range.getBoundingClientRect();
      pendingHighlight = { cardId: startCard.dataset.hlCard, start, end, text };
      dom.hlToolbar.style.top = `${Math.max(8, rect.top + window.scrollY - 46)}px`;
      dom.hlToolbar.style.left = `${Math.max(8, rect.left + window.scrollX + rect.width / 2 - 110)}px`;
      dom.hlToolbar.hidden = false;
    }, 10);
  });

  dom.hlToolbar.addEventListener("mousedown", (e) => {
    e.preventDefault();
  });

  dom.hlToolbar.addEventListener("click", (e) => {
    const swatch = e.target.closest("[data-color]");
    if (swatch && pendingHighlight) {
      applyPendingHighlight(swatch.dataset.color);
      return;
    }
    if (e.target.closest("#hlEraseSelectionBtn") && pendingHighlight) {
      erasePendingHighlight();
    }
  });

  // ===== Event Listeners =====
  dom.mainTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    ui.section = btn.dataset.section;
    ui.category = "ALL";
    dom.mainTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderSidebar();
    renderCards();
    dom.contentArea?.scrollTo?.({ top: 0, behavior: "smooth" });
  });

  dom.categoryList.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    ui.category = btn.dataset.cat;
    renderSidebar();
    renderCards();
  });

  document.querySelector(".check-filter-group").addEventListener("click", (e) => {
    const btn = e.target.closest(".chk-filter-btn");
    if (!btn) return;
    ui.checkFilter = btn.dataset.chk;
    document.querySelectorAll(".chk-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderCards();
  });

  dom.globalSearch.addEventListener("input", (e) => {
    ui.search = e.target.value;
    dom.clearSearchBtn.hidden = !ui.search;
    renderCards();
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    ui.search = "";
    dom.globalSearch.value = "";
    dom.clearSearchBtn.hidden = true;
    renderCards();
  });

  dom.sortSelect.addEventListener("change", (e) => {
    ui.sort = e.target.value;
    renderCards();
  });

  dom.collapseSidebarBtn.addEventListener("click", () => {
    dom.sidebar.classList.toggle("collapsed");
    dom.collapseSidebarBtn.textContent = dom.sidebar.classList.contains("collapsed") ? "▶" : "◀";
  });

  dom.toggleHideSummary.addEventListener("click", () => {
    ui.hideSummary = !ui.hideSummary;
    dom.toggleHideSummary.classList.toggle("active", ui.hideSummary);
    renderCards();
  });

  dom.toggleHideMnemonics.addEventListener("click", () => {
    ui.hideMnemonics = !ui.hideMnemonics;
    dom.toggleHideMnemonics.classList.toggle("active", ui.hideMnemonics);
    renderCards();
  });

  dom.toggleHideNames.addEventListener("click", () => {
    ui.hideNames = !ui.hideNames;
    dom.toggleHideNames.classList.toggle("active", ui.hideNames);
    renderCards();
  });

  dom.toggleHlFilter.addEventListener("click", () => {
    ui.hlOnly = !ui.hlOnly;
    dom.toggleHlFilter.classList.toggle("active", ui.hlOnly);
    renderCards();
  });

  // Card Container Delegated Events
  dom.cardsContainer.addEventListener("click", (e) => {
    // Check 1/2/3 toggle
    const chkBtn = e.target.closest(".chk-btn");
    if (chkBtn) {
      const id = chkBtn.dataset.id;
      const slot = Number(chkBtn.dataset.slot);
      const arr = getChecks(id).slice();
      const idx = arr.indexOf(slot);
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(slot);
      arr.sort();
      userState.checks[id] = arr;
      saveState();
      updateCountsAndLabels();
      renderSidebar();
      renderCards();
      return;
    }

    // Open Lightbox Zoom for Visual Diagram
    const zoomTrigger = e.target.closest("[data-zoom-diagram]");
    if (zoomTrigger) {
      const cid = zoomTrigger.dataset.zoomDiagram;
      const item = ITEM_BY_ID.get(cid);
      const diag = DIAGRAMS_BY_CARD[cid];
      if (item && diag && dom.lightboxModal) {
        const meta = SECTION_META[item._section] || SECTION_META.pharm_analysis;
        dom.lightboxTag.textContent = `${meta.title} · ${item.category}`;
        dom.lightboxTitle.textContent = diag.title || item.name;
        dom.lightboxStage.innerHTML = diag.svg;
        dom.lightboxCaption.textContent = diag.focus || "";
        dom.lightboxModal.hidden = false;
      }
      return;
    }

    // Open Quiz Bank Popup
    const openQuizBtn = e.target.closest("[data-open-quiz]");
    if (openQuizBtn) {
      openQuizModal(openQuizBtn.dataset.openQuiz);
      return;
    }

    // Delete single highlight on click (match exact start/end so same word elsewhere is untouched)
    const mark = e.target.closest("mark.user-hl");
    if (mark) {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
      const cardEl = mark.closest("[data-hl-card]");
      const cardId = cardEl?.dataset.hlCard;
      const hlStart = Number(mark.dataset.hlStart);
      const hlEnd = Number(mark.dataset.hlEnd);
      const hlText = mark.dataset.hlText;
      if (cardId && userState.highlights[cardId]) {
        userState.highlights[cardId] = userState.highlights[cardId].filter((h) => {
          if (!Number.isNaN(hlStart) && !Number.isNaN(hlEnd) && typeof h.start === "number" && typeof h.end === "number") {
            return !(h.start === hlStart && h.end === hlEnd);
          }
          return h.text !== hlText;
        });
        saveState();
        rerenderPreservingScroll();
        showToast("형광펜을 삭제했습니다.");
      }
      return;
    }

    // Reveal blurred mnemonic/trap on click
    const mnItem = e.target.closest(".user-mnemonic-item, .trap-item");
    if (mnItem && ui.hideMnemonics) {
      mnItem.classList.toggle("revealed");
    }
  });

  dom.cardsContainer.addEventListener("input", (e) => {
    const ta = e.target.closest(".memo-input");
    if (!ta) return;
    const id = ta.dataset.memoId;
    userState.memos[id] = ta.value;
    const item = ITEM_BY_ID.get(id);
    if (item) delete item._searchText;
    saveState();
  });

  // Quiz Modal Events
  dom.closeQuizModal.addEventListener("click", closeQuizModal);
  dom.quizModal.addEventListener("click", (e) => {
    if (e.target === dom.quizModal) closeQuizModal();
  });

  dom.quizFilterPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".qf-btn");
    if (!btn) return;
    ui.quizFilter = btn.dataset.qf;
    dom.quizFilterPills.querySelectorAll(".qf-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderQuizModalBody();
  });

  dom.quizSearchInput.addEventListener("input", (e) => {
    ui.quizSearch = e.target.value;
    renderQuizModalBody();
  });

  dom.quizRevealAllBtn.addEventListener("click", () => {
    ui.quizRevealAll = !ui.quizRevealAll;
    dom.quizRevealAllBtn.textContent = ui.quizRevealAll ? "🙈 정답 전체 숨기기" : "👁️ 정답 전체 보기";
    renderQuizModalBody();
  });

  dom.quizResetCardBtn.addEventListener("click", () => {
    const item = ITEM_BY_ID.get(ui.activeQuizCardId);
    if (!item) return;
    (item.questions || []).forEach((q) => {
      delete userState.quizResults[q.id];
    });
    saveState();
    renderQuizModalBody();
    showToast("이 단원의 풀이 기록을 초기화했습니다.");
  });

  dom.quizModalBody.addEventListener("click", (e) => {
    // Per-question check toggle (약품분석학 전용)
    const qCheckBtn = e.target.closest("[data-qcheck]");
    if (qCheckBtn) {
      const qid = qCheckBtn.dataset.qcheck;
      const nowChecked = !userState.questionChecks[qid];
      if (nowChecked) userState.questionChecks[qid] = true;
      else delete userState.questionChecks[qid];
      saveState();

      qCheckBtn.classList.toggle("active", nowChecked);
      qCheckBtn.textContent = nowChecked ? "🔖 체크됨 (다시보기)" : "🔖 다시보기 체크";
      const card = qCheckBtn.closest(".q-item-card");
      if (card) card.classList.toggle("is-q-checked", nowChecked);

      const item = ITEM_BY_ID.get(ui.activeQuizCardId);
      updateQuizModalHeaderStats(item);
      showToast(nowChecked ? "다시 볼 문제로 체크했습니다." : "문제 체크를 해제했습니다.");
      return;
    }

    const choiceBtn = e.target.closest(".q-choice-btn");
    if (choiceBtn) {
      const qid = choiceBtn.dataset.qid;
      const chosen = Number(choiceBtn.dataset.choice);
      const correct = Number(choiceBtn.dataset.correct);
      const card = choiceBtn.closest(".q-item-card");
      if (!card) return;

      card.querySelectorAll(".q-choice-btn").forEach((b) => {
        b.classList.remove("is-correct", "is-wrong");
        const n = Number(b.dataset.choice);
        if (correct && n === correct) b.classList.add("is-correct");
      });

      if (correct) {
        if (chosen === correct) {
          userState.quizResults[qid] = "correct";
          card.classList.remove("state-wrong");
          card.classList.add("state-correct");
        } else {
          choiceBtn.classList.add("is-wrong");
          userState.quizResults[qid] = "wrong";
          card.classList.remove("state-correct");
          card.classList.add("state-wrong");
        }
        saveState();
      }

      const panel = card.querySelector(`[data-ans-panel="${qid}"]`);
      if (panel) panel.hidden = false;
      const toggleBtn = card.querySelector(`[data-toggle-ans="${qid}"]`);
      if (toggleBtn) toggleBtn.textContent = "정답·해설 숨기기";

      // Update header stats
      const item = ITEM_BY_ID.get(ui.activeQuizCardId);
      updateQuizModalHeaderStats(item);
      return;
    }

    const toggleAnsBtn = e.target.closest("[data-toggle-ans]");
    if (toggleAnsBtn) {
      const qid = toggleAnsBtn.dataset.toggleAns;
      const panel = dom.quizModalBody.querySelector(`[data-ans-panel="${qid}"]`);
      if (panel) {
        panel.hidden = !panel.hidden;
        toggleAnsBtn.textContent = panel.hidden ? "정답·해설 보기" : "정답·해설 숨기기";
      }
    }
  });

  // Per-question memo auto-save (전 과목 공통)
  dom.quizModalBody.addEventListener("input", (e) => {
    const ta = e.target.closest("[data-qmemo]");
    if (!ta) return;
    const qid = ta.dataset.qmemo;
    const val = ta.value;
    if (val.trim().length > 0) userState.questionMemos[qid] = val;
    else delete userState.questionMemos[qid];
    saveState();
    const item = ITEM_BY_ID.get(ui.activeQuizCardId);
    updateQuizModalHeaderStats(item);
  });

  // Label Custom Modal
  dom.editLabelsBtn.addEventListener("click", () => {
    dom.inputLabel1.value = userState.labels[1] || DEFAULT_LABELS[1];
    dom.inputLabel2.value = userState.labels[2] || DEFAULT_LABELS[2];
    dom.inputLabel3.value = userState.labels[3] || DEFAULT_LABELS[3];
    dom.labelModal.hidden = false;
  });
  dom.closeLabelModal.addEventListener("click", () => (dom.labelModal.hidden = true));
  dom.resetLabelsBtn.addEventListener("click", () => {
    dom.inputLabel1.value = DEFAULT_LABELS[1];
    dom.inputLabel2.value = DEFAULT_LABELS[2];
    dom.inputLabel3.value = DEFAULT_LABELS[3];
  });
  dom.saveLabelsBtn.addEventListener("click", () => {
    userState.labels[1] = dom.inputLabel1.value.trim() || DEFAULT_LABELS[1];
    userState.labels[2] = dom.inputLabel2.value.trim() || DEFAULT_LABELS[2];
    userState.labels[3] = dom.inputLabel3.value.trim() || DEFAULT_LABELS[3];
    saveState();
    updateCountsAndLabels();
    renderCards();
    dom.labelModal.hidden = true;
    showToast("체크 라벨을 저장했습니다.");
  });

  // Export / Import JSON Backup
  dom.exportDataBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(userState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hard3-master-note-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("학습 백업 파일을 다운로드했습니다.");
  });

  dom.importDataBtn.addEventListener("click", () => dom.importFileInput.click());
  dom.importFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        userState = {
          checks: parsed.checks || {},
          memos: parsed.memos || {},
          highlights: parsed.highlights || {},
          quizResults: parsed.quizResults || {},
          questionChecks: parsed.questionChecks || {},
          questionMemos: parsed.questionMemos || {},
          labels: Object.assign({}, DEFAULT_LABELS, parsed.labels || {})
        };
        saveState();
        updateCountsAndLabels();
        renderSidebar();
        renderCards();
        showToast("백업 데이터를 성공적으로 복원했습니다.");
      } catch (err) {
        showToast("올바른 JSON 백업 파일이 아닙니다.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  if (dom.lightboxCloseBtn) {
    dom.lightboxCloseBtn.addEventListener("click", () => {
      dom.lightboxModal.hidden = true;
    });
  }
  if (dom.lightboxModal) {
    dom.lightboxModal.addEventListener("click", (e) => {
      if (e.target === dom.lightboxModal) dom.lightboxModal.hidden = true;
    });
  }

  // Keyboard shortcuts (⌘K / Ctrl+K for search, 1/2/3 for highlighter, ESC for modals)
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dom.globalSearch.focus();
      dom.globalSearch.select();
      return;
    }
    if (e.key === "Escape") {
      if (dom.lightboxModal && !dom.lightboxModal.hidden) dom.lightboxModal.hidden = true;
      if (!dom.quizModal.hidden) closeQuizModal();
      if (!dom.labelModal.hidden) dom.labelModal.hidden = true;
      hideHlToolbar();
      return;
    }
    // Highlighter quick keys: 1 (yellow), 2 (green), 3 (pink), 0/Backspace/Delete (erase)
    if (!dom.hlToolbar.hidden && pendingHighlight && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "1") {
        e.preventDefault();
        applyPendingHighlight("yellow");
      } else if (e.key === "2") {
        e.preventDefault();
        applyPendingHighlight("green");
      } else if (e.key === "3") {
        e.preventDefault();
        applyPendingHighlight("pink");
      } else if (e.key === "0" || e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        erasePendingHighlight();
      }
    }
  });

  // ===== Content-Only Font Scale Persistence =====
  const FONT_SCALE_KEY = "hard3_master_note_font_scale_v1";
  let contentFontScale = 1.0;

  function applyContentFontScale(scale, showMsg) {
    contentFontScale = Math.round(Math.min(1.5, Math.max(0.8, scale)) * 100) / 100;
    document.documentElement.style.setProperty("--content-scale", String(contentFontScale));
    if (dom.fontResetBtn) {
      dom.fontResetBtn.textContent = `${Math.round(contentFontScale * 100)}%`;
    }
    try {
      localStorage.setItem(FONT_SCALE_KEY, String(contentFontScale));
    } catch (e) {}
    if (showMsg) {
      showToast(`본문 글자 크기: ${Math.round(contentFontScale * 100)}%`);
    }
  }

  (function initContentFontScale() {
    let saved = 1.0;
    try {
      const raw = parseFloat(localStorage.getItem(FONT_SCALE_KEY));
      if (!Number.isNaN(raw) && raw >= 0.8 && raw <= 1.5) saved = raw;
    } catch (e) {}
    applyContentFontScale(saved, false);
    if (dom.fontDecBtn) dom.fontDecBtn.addEventListener("click", () => applyContentFontScale(contentFontScale - 0.1, true));
    if (dom.fontIncBtn) dom.fontIncBtn.addEventListener("click", () => applyContentFontScale(contentFontScale + 0.1, true));
    if (dom.fontResetBtn) dom.fontResetBtn.addEventListener("click", () => applyContentFontScale(1.0, true));
  })();

  // ===== View & Scroll Persistence (separate key so userState is untouched) =====
  const VIEW_STORAGE_KEY = "hard3_master_note_view_v1";
  let viewSaveTimer = null;

  function saveViewState() {
    try {
      const contentEl = document.getElementById("contentArea");
      const sidebarEl = document.querySelector(".sidebar, #sidebar");
      const payload = {
        section: ui.section,
        category: ui.category,
        checkFilter: ui.checkFilter,
        hlOnly: ui.hlOnly,
        search: ui.search,
        sort: ui.sort,
        hideSummary: ui.hideSummary,
        hideMnemonics: ui.hideMnemonics,
        hideNames: ui.hideNames,
        contentScroll: contentEl ? contentEl.scrollTop : 0,
        winScroll: window.scrollY || 0,
        sidebarScroll: sidebarEl ? sidebarEl.scrollTop : 0
      };
      localStorage.setItem(VIEW_STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function scheduleSaveViewState() {
    clearTimeout(viewSaveTimer);
    viewSaveTimer = setTimeout(saveViewState, 150);
  }

  function restoreViewState() {
    try {
      const raw = localStorage.getItem(VIEW_STORAGE_KEY);
      if (!raw) return null;
      const savedView = JSON.parse(raw);
      if (savedView.section && SECTION_META[savedView.section]) ui.section = savedView.section;
      if (typeof savedView.category === "string") ui.category = savedView.category;
      if (typeof savedView.checkFilter === "string") ui.checkFilter = savedView.checkFilter;
      if (typeof savedView.hlOnly === "boolean") ui.hlOnly = savedView.hlOnly;
      if (typeof savedView.search === "string") ui.search = savedView.search;
      if (typeof savedView.sort === "string") ui.sort = savedView.sort;
      if (typeof savedView.hideSummary === "boolean") ui.hideSummary = savedView.hideSummary;
      if (typeof savedView.hideMnemonics === "boolean") ui.hideMnemonics = savedView.hideMnemonics;
      if (typeof savedView.hideNames === "boolean") ui.hideNames = savedView.hideNames;

      if (dom.mainTabs) {
        dom.mainTabs.querySelectorAll(".tab-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.section === ui.section)
        );
      }
      document.querySelectorAll(".chk-filter-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.chk === ui.checkFilter)
      );
      if (dom.globalSearch) dom.globalSearch.value = ui.search || "";
      if (dom.sortSelect) dom.sortSelect.value = ui.sort || "default";
      if (dom.hlOnlyToggle) dom.hlOnlyToggle.checked = !!ui.hlOnly;
      if (dom.toggleHideSummary) dom.toggleHideSummary.checked = !!ui.hideSummary;
      if (dom.toggleHideMnemonics) dom.toggleHideMnemonics.checked = !!ui.hideMnemonics;
      if (dom.toggleHideNames) dom.toggleHideNames.checked = !!ui.hideNames;
      return savedView;
    } catch (e) {
      return null;
    }
  }

  // Card-Only Font Scale Control (leaves topbar/subtoolbar slim)
  const FONT_SCALE_KEY = "hard3_card_scale_v1";
  let cardScale = 1.15;
  try {
    const savedScale = parseFloat(localStorage.getItem(FONT_SCALE_KEY));
    if (!isNaN(savedScale) && savedScale >= 0.85 && savedScale <= 1.65) {
      cardScale = savedScale;
    }
  } catch (e) {}

  function applyCardScale(next) {
    cardScale = Math.round(Math.max(0.85, Math.min(1.6, next)) * 100) / 100;
    document.documentElement.style.setProperty("--card-scale", String(cardScale));
    const valBtn = document.getElementById("fontResetBtn");
    if (valBtn) valBtn.textContent = `${Math.round(cardScale * 100)}%`;
    try { localStorage.setItem(FONT_SCALE_KEY, String(cardScale)); } catch (e) {}
  }

  applyCardScale(cardScale);
  const fontDecBtn = document.getElementById("fontDecBtn");
  const fontIncBtn = document.getElementById("fontIncBtn");
  const fontResetBtn = document.getElementById("fontResetBtn");
  if (fontDecBtn) fontDecBtn.addEventListener("click", () => applyCardScale(cardScale - 0.1));
  if (fontIncBtn) fontIncBtn.addEventListener("click", () => applyCardScale(cardScale + 0.1));
  if (fontResetBtn) fontResetBtn.addEventListener("click", () => applyCardScale(1.15));

  // Initial Boot
  const restoredView = restoreViewState();
  updateCountsAndLabels();
  renderSidebar();
  renderCards();

  if (restoredView) {
    const applySavedScroll = () => {
      const contentEl = document.getElementById("contentArea");
      const sidebarEl = document.querySelector(".sidebar, #sidebar");
      if (contentEl && typeof restoredView.contentScroll === "number") {
        contentEl.scrollTop = restoredView.contentScroll;
      }
      if (sidebarEl && typeof restoredView.sidebarScroll === "number") {
        sidebarEl.scrollTop = restoredView.sidebarScroll;
      }
      if (typeof restoredView.winScroll === "number" && restoredView.winScroll > 0) {
        window.scrollTo(0, restoredView.winScroll);
      }
    };
    requestAnimationFrame(() => {
      applySavedScroll();
      setTimeout(applySavedScroll, 100);
    });
  }

  const contentAreaForPersist = document.getElementById("contentArea");
  if (contentAreaForPersist) contentAreaForPersist.addEventListener("scroll", scheduleSaveViewState, { passive: true });
  const sidebarForPersist = document.querySelector(".sidebar, #sidebar");
  if (sidebarForPersist) sidebarForPersist.addEventListener("scroll", scheduleSaveViewState, { passive: true });
  window.addEventListener("scroll", scheduleSaveViewState, { passive: true });
  document.addEventListener("click", scheduleSaveViewState, { passive: true });
  document.addEventListener("input", scheduleSaveViewState, { passive: true });
  document.addEventListener("change", scheduleSaveViewState, { passive: true });
  window.addEventListener("beforeunload", saveViewState);
  window.addEventListener("pagehide", saveViewState);
})();
