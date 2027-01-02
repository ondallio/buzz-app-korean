const STORAGE_KEY = "voice-hub.selected.v1";
const ONBOARD_KEY = "voice-hub.onboarded.v1";

const BOTS = [
  {
    id: "pickle",
    name: "피클",
    maker: "Pickle Company",
    category: "life",
    mark: "피",
    color: "#7CDB6A",
    blurb: "전화, 예약, 주문을 말로 맡기는 생활 비서",
    voiceHow:
      "채팅방의 통화 버튼을 누르거나, 피클에게 직접 전화를 걸어 요청합니다. 음성으로 정한 내용은 같은 대화방에 남습니다.",
    openUrl: "pickle://call",
    webUrl: "https://pickle.com/ko",
    storeUrl: "https://apps.apple.com/kr/app/id6795790129",
    defaultOn: true,
  },
  {
    id: "grok",
    name: "그록",
    maker: "xAI",
    category: "talk",
    mark: "그",
    color: "#F2F4F8",
    blurb: "실시간 대화와 음성 모드를 지원하는 그록 앱",
    voiceHow:
      "그록 앱을 연 뒤 음성 모드를 시작합니다. 아이폰 단축어의 Talk to Grok으로도 바로 말할 수 있습니다.",
    openUrl: "com.grokapp://",
    webUrl: "https://grok.com",
    storeUrl: "https://apps.apple.com/kr/app/id6670324846",
    defaultOn: true,
  },
  {
    id: "duet",
    name: "듀엣",
    maker: "Anthropic",
    category: "work",
    mark: "듀",
    color: "#E08A5D",
    blurb: "메일과 일정을 먼저 챙기는 클로드 듀엣",
    voiceHow:
      "메시지 칸의 마이크로 음성 메시지를 보내거나, Talk를 눌러 소리 내어 대화합니다. 한국어 음성도 지원합니다.",
    openUrl: "https://claude.ai/duet",
    webUrl: "https://claude.ai/duet",
    storeUrl: "https://apps.apple.com/kr/app/id6803276000",
    defaultOn: true,
  },
  {
    id: "grok-bot",
    name: "그록 봇",
    maker: "xAI",
    category: "work",
    mark: "봇",
    color: "#9BE7FF",
    blurb: "일을 맡기고 음성 채팅으로 확인하는 업무 봇",
    voiceHow:
      "대화 입력칸이 비어 있을 때 Start voice chat을 누릅니다. 단축어 Start Voice Chat으로도 통화를 시작할 수 있습니다.",
    openUrl: "grokbot://",
    webUrl: "https://x.ai",
    storeUrl: "https://apps.apple.com/kr/app/id6794501026",
    defaultOn: false,
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    maker: "OpenAI",
    category: "talk",
    mark: "C",
    color: "#74E0C0",
    blurb: "말로 묻고 듣는 만능 음성 대화",
    voiceHow:
      "앱을 연 뒤 음성 대화 버튼을 누릅니다. 동작 버튼에 ChatGPT 음성을 올려 두면 더 빨리 시작할 수 있습니다.",
    openUrl: "chatgpt://",
    webUrl: "https://chatgpt.com",
    storeUrl: "https://apps.apple.com/kr/app/id6448311069",
    defaultOn: false,
  },
  {
    id: "claude",
    name: "Claude",
    maker: "Anthropic",
    category: "talk",
    mark: "Cl",
    color: "#F0B27A",
    blurb: "생각을 소리 내어 정리하는 클로드 음성 모드",
    voiceHow:
      "입력칸 옆 음파 아이콘을 눌러 음성 모드를 켭니다. Apple Watch에서도 대화를 시작할 수 있습니다.",
    openUrl: "https://claude.ai",
    webUrl: "https://claude.ai",
    storeUrl: "https://apps.apple.com/kr/app/id6473753684",
    defaultOn: false,
  },
  {
    id: "gemini",
    name: "Gemini",
    maker: "Google",
    category: "talk",
    mark: "G",
    color: "#8AB4FF",
    blurb: "카메라와 화면을 보며 말하는 Gemini Live",
    voiceHow:
      "앱에서 Gemini Live를 시작합니다. 아이폰에서는 단축어로 동작 버튼에 올려 둘 수 있습니다.",
    openUrl: "https://gemini.google.com",
    webUrl: "https://gemini.google.com",
    storeUrl: "https://apps.apple.com/kr/app/id6477489729",
    defaultOn: false,
  },
  {
    id: "muse",
    name: "뮤즈",
    maker: "Meta",
    category: "life",
    mark: "뮤",
    color: "#C9A7FF",
    blurb: "메타의 개인 에이전트. 음성 모드는 지역에 따라 다를 수 있음",
    voiceHow:
      "앱에서 음성 모드가 보이면 실시간으로 말할 수 있습니다. 한국에서는 일부 음성·전화 기능이 아직 제한될 수 있습니다.",
    openUrl: "https://muse.ai",
    webUrl: "https://muse.ai",
    storeUrl: "https://apps.apple.com/kr/app/id6760173601",
    defaultOn: false,
  },
];

const FILTERS = [
  { id: "all", label: "전체" },
  { id: "life", label: "생활" },
  { id: "talk", label: "대화" },
  { id: "work", label: "업무" },
];

const state = {
  selected: loadSelected(),
  query: "",
  filter: "all",
};

const els = {
  search: document.getElementById("search"),
  filters: document.getElementById("filters"),
  myBots: document.getElementById("my-bots"),
  moreBots: document.getElementById("more-bots"),
  emptyMine: document.getElementById("empty-mine"),
  emptyMore: document.getElementById("empty-more"),
  sheet: document.getElementById("sheet"),
  sheetBody: document.getElementById("sheet-body"),
  sheetClose: document.getElementById("sheet-close"),
  onboarding: document.getElementById("onboarding"),
  onboardingList: document.getElementById("onboarding-list"),
  finishOnboarding: document.getElementById("finish-onboarding"),
  editBots: document.getElementById("edit-bots"),
  openSettings: document.getElementById("open-settings"),
};

function loadSelected() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return BOTS.filter((bot) => bot.defaultOn).map((bot) => bot.id);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id) => BOTS.some((bot) => bot.id === id))
      : [];
  } catch {
    return BOTS.filter((bot) => bot.defaultOn).map((bot) => bot.id);
  }
}

function saveSelected() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.selected));
}

function matches(bot) {
  const q = state.query.trim().toLowerCase();
  const hay = `${bot.name} ${bot.maker} ${bot.blurb}`.toLowerCase();
  const queryOk = !q || hay.includes(q);
  const filterOk = state.filter === "all" || bot.category === state.filter;
  return queryOk && filterOk;
}

function botById(id) {
  return BOTS.find((bot) => bot.id === id);
}

function renderFilters() {
  els.filters.innerHTML = FILTERS.map(
    (filter) =>
      `<button class="chip" type="button" role="tab" data-filter="${filter.id}" aria-selected="${
        state.filter === filter.id
      }">${filter.label}</button>`,
  ).join("");
}

function cardHtml(bot) {
  return `
    <button class="bot-card" type="button" data-open="${bot.id}">
      <div class="mark" style="background:${bot.color}">${bot.mark}</div>
      <div>
        <strong>${bot.name}</strong>
        <span class="blurb">${bot.blurb}</span>
        <div class="voice-pill">음성 지원</div>
      </div>
    </button>
  `;
}

function rowHtml(bot, actionLabel) {
  return `
    <button class="bot-row" type="button" data-open="${bot.id}">
      <div class="mark" style="background:${bot.color}">${bot.mark}</div>
      <div class="meta">
        <strong>${bot.name}</strong>
        <span>${bot.maker} · ${bot.blurb}</span>
      </div>
      <span class="action">${actionLabel}</span>
    </button>
  `;
}

function render() {
  const visible = BOTS.filter(matches);
  const mine = visible.filter((bot) => state.selected.includes(bot.id));
  const more = visible.filter((bot) => !state.selected.includes(bot.id));

  els.myBots.innerHTML = mine.map(cardHtml).join("");
  els.moreBots.innerHTML = more.map((bot) => rowHtml(bot, "보기")).join("");
  els.emptyMore.classList.toggle("hidden", more.length > 0);
  const searching = Boolean(state.query.trim()) || state.filter !== "all";
  if (mine.length === 0 && searching) {
    els.emptyMine.textContent = "조건에 맞는 내 봇이 없습니다.";
    els.emptyMine.classList.remove("hidden");
  } else if (mine.length === 0) {
    els.emptyMine.textContent =
      "아직 고른 봇이 없습니다. 아래에서 아이폰에 있는 봇을 추가하세요.";
    els.emptyMine.classList.remove("hidden");
  } else {
    els.emptyMine.classList.add("hidden");
  }
  renderFilters();
}

function openSheet(html) {
  els.sheetBody.innerHTML = html;
  els.sheet.classList.remove("hidden");
}

function closeSheet() {
  els.sheet.classList.add("hidden");
  els.sheetBody.innerHTML = "";
}

function showBot(bot) {
  const mine = state.selected.includes(bot.id);
  openSheet(`
    <div class="mark" style="background:${bot.color}">${bot.mark}</div>
    <h2 id="sheet-title" style="margin-top:12px">${bot.name}</h2>
    <p class="help">${bot.maker}<br>${bot.blurb}</p>
    <p class="help"><strong style="color:var(--text)">음성으로 쓰는 법</strong><br>${bot.voiceHow}</p>
    <div class="sheet-actions">
      <a class="primary" href="${bot.openUrl}">앱 열고 말하기</a>
      <a class="store-link" href="${bot.storeUrl}" target="_blank" rel="noopener">앱스토어에서 받기</a>
      <a class="store-link" href="${bot.webUrl}" target="_blank" rel="noopener">웹에서 열기</a>
      <button class="secondary" type="button" data-toggle="${bot.id}">
        ${mine ? "내 봇에서 빼기" : "내 봇에 추가"}
      </button>
      <button class="ghost" type="button" data-close-sheet>닫기</button>
    </div>
  `);
}

function showPicker() {
  openSheet(`
    <h2 id="sheet-title">내 봇 고르기</h2>
    <p class="help">아이폰에 설치해 둔 음성 봇만 켜 두세요.</p>
    <div class="pick-list">
      ${BOTS.map(
        (bot) => `
        <label class="pick-item">
          <input type="checkbox" data-pick="${bot.id}" ${
            state.selected.includes(bot.id) ? "checked" : ""
          } />
          <div class="mark" style="background:${bot.color}">${bot.mark}</div>
          <div class="meta">
            <strong>${bot.name}</strong>
            <span>${bot.blurb}</span>
          </div>
        </label>
      `,
      ).join("")}
    </div>
    <div class="sheet-actions" style="margin-top:14px">
      <button class="primary" type="button" data-close-sheet>완료</button>
    </div>
  `);
}

function showSettings() {
  openSheet(`
    <h2 id="sheet-title">설정</h2>
    <p class="help">
      아이폰 Safari에서 공유 버튼을 누른 뒤 <strong style="color:var(--text)">홈 화면에 추가</strong>를
      선택하면 앱처럼 바로 열 수 있습니다.
    </p>
    <p class="help">
      이 허브는 봇 목록과 여는 방법만 기억합니다. 대화 내용이나 계정 정보는 저장하지 않습니다.
    </p>
    <div class="sheet-actions">
      <button class="primary" type="button" data-open-picker>내 봇 다시 고르기</button>
      <button class="secondary" type="button" data-reset>처음 상태로 되돌리기</button>
      <button class="ghost" type="button" data-close-sheet>닫기</button>
    </div>
  `);
}

function renderOnboarding() {
  els.onboardingList.innerHTML = BOTS.map(
    (bot) => `
      <label class="pick-item">
        <input type="checkbox" data-onboard="${bot.id}" ${bot.defaultOn ? "checked" : ""} />
        <div class="mark" style="background:${bot.color}">${bot.mark}</div>
        <div class="meta">
          <strong>${bot.name}</strong>
          <span>${bot.blurb}</span>
        </div>
      </label>
    `,
  ).join("");
}

function maybeOnboard() {
  if (localStorage.getItem(ONBOARD_KEY) === "1") return;
  renderOnboarding();
  els.onboarding.classList.remove("hidden");
}

els.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

els.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  render();
});

document.body.addEventListener("click", (event) => {
  const open = event.target.closest("[data-open]");
  if (open) {
    showBot(botById(open.dataset.open));
    return;
  }

  const toggle = event.target.closest("[data-toggle]");
  if (toggle) {
    const id = toggle.dataset.toggle;
    state.selected = state.selected.includes(id)
      ? state.selected.filter((item) => item !== id)
      : [...state.selected, id];
    saveSelected();
    render();
    showBot(botById(id));
    return;
  }

  if (event.target.closest("[data-close-sheet]")) {
    closeSheet();
    return;
  }

  if (event.target.closest("[data-open-picker]")) {
    showPicker();
    return;
  }

  if (event.target.closest("[data-reset]")) {
    state.selected = BOTS.filter((bot) => bot.defaultOn).map((bot) => bot.id);
    saveSelected();
    localStorage.removeItem(ONBOARD_KEY);
    closeSheet();
    render();
    maybeOnboard();
  }
});

els.sheetBody.addEventListener("change", (event) => {
  const input = event.target.closest("[data-pick]");
  if (!input) return;
  const id = input.dataset.pick;
  state.selected = input.checked
    ? [...new Set([...state.selected, id])]
    : state.selected.filter((item) => item !== id);
  saveSelected();
  render();
});

els.sheetClose.addEventListener("click", closeSheet);
els.editBots.addEventListener("click", showPicker);
els.openSettings.addEventListener("click", showSettings);

els.finishOnboarding.addEventListener("click", () => {
  const picked = [
    ...els.onboardingList.querySelectorAll("[data-onboard]:checked"),
  ].map((input) => input.dataset.onboard);
  state.selected = picked;
  saveSelected();
  localStorage.setItem(ONBOARD_KEY, "1");
  els.onboarding.classList.add("hidden");
  render();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

render();
maybeOnboard();
