/* ==================================================
   대시보드 상단 영역 시작
   ================================================== */

/* ---------- 할 일 상태 값 ---------- */
const STATUS_UPCOMING = "upcoming";
const STATUS_IN_PROGRESS = "in-progress";
const STATUS_DONE = "completed";

/* ---------- 요소 찾기 ---------- */
const widgetEditBtn = document.querySelector("#widget-edit-btn");
const widgetModal = document.querySelector("#widget-modal");
const widgetCloseBtn = document.querySelector("#widget-close-btn");

const cheerRefreshBtn = document.querySelector("#cheer-refresh-btn");
const cheerQuoteText = document.querySelector("#cheer-quote-text");
const cheerQuoteAuthor = document.querySelector("#cheer-quote-author");

const statTotal = document.querySelector("#stat-total");
const statProgress = document.querySelector("#stat-progress");
const statDone = document.querySelector("#stat-done");
const statRate = document.querySelector("#stat-rate");
const progressFill = document.querySelector("#progress-fill");

/* ---------- 위젯 편집 모달 ---------- */
// 위젯 편집 버튼 
widgetEditBtn.addEventListener("click", () => {
  widgetModal.showModal();
});

// 모달 닫기
widgetCloseBtn.addEventListener("click", () => {
  widgetModal.close();
});

/* ---------- 위젯 숨기기 / 보이기 ---------- */
// Local Storage에 저장할 때 쓰는 키
const WIDGET_STORAGE_KEY = "groveboard-widgets";

// 위젯 클래스 목록
const widgetSelectors = [
  ".cheer-card",
  ".stats-card",
  ".journey",
  ".calendar",
  ".today-todo",
];

// 모달 체크박스 5개와 초기화 버튼
const widgetChecks = document.querySelectorAll(".widget-chip-check");
const widgetResetBtn = document.querySelector("#widget-reset-btn");

// 기본 구성
const defaultWidgets = [true, true, true, true, true];

// 저장된 설정 불러오기
function loadWidgets() {
  const saved = localStorage.getItem(WIDGET_STORAGE_KEY);

  if (saved) {
    return JSON.parse(saved);
  }
  return [...defaultWidgets];
}

function saveWidgets(widgets) {
  localStorage.setItem(WIDGET_STORAGE_KEY, JSON.stringify(widgets));
}

//체크박스와 위젯 표시 맞추기
function renderWidgets(widgets) {
  widgetSelectors.forEach((selector, index) => {
    const widget = document.querySelector(selector);
    const isVisible = widgets[index];

    widget.style.display = isVisible ? "" : "none";
    widgetChecks[index].checked = isVisible;
  });
}

// 현재 위젯 설정
let widgetSettings = loadWidgets();
renderWidgets(widgetSettings);

// 체크박스를 누르면 설정 바꿈
widgetChecks.forEach((check, index) => {
  check.addEventListener("change", () => {
    widgetSettings[index] = check.checked;
    saveWidgets(widgetSettings);
    renderWidgets(widgetSettings);
  });
});

/* ---------- 위젯 순서 바꾸기 ---------- */
const ORDER_STORAGE_KEY = "groveboard-widget-order";

// 기본 순서
const defaultOrder = [0, 1, 2, 3, 4];

const widgetChipList = document.querySelector(".widget-chip-list");
const widgetChips = document.querySelectorAll(".widget-chip");

// 저장된 순서 불러오기
function loadOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY));
    if (Array.isArray(saved) && saved.length === defaultOrder.length) {
      return saved;
    }
  } catch (error) {
    console.warn("위젯 순서를 불러오지 못했어요.", error);
  }
  return [...defaultOrder];
}

// 순서 저장하기
function saveOrder(order) {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
}

// 순서대로 화면과 모달 칩 정리하기
function renderOrder(order) {
  order.forEach((widgetIndex, position) => {
    // 위젯 순서
    const widget = document.querySelector(widgetSelectors[widgetIndex]);
    widget.style.order = position;

    // 모달 안의 칩 순서 
    const chip = widgetChips[widgetIndex];
    widgetChipList.append(chip);

    // 줄 경계에서는 화살표 막기
    const moveBtns = chip.querySelectorAll(".widget-chip-move");
    moveBtns[0].disabled = position === 0 || position === 2; // ↑
    moveBtns[1].disabled = position === 1 || position === 4; // ↓
  });
}

// 위젯 한 칸 옮기기 direction: 위 -1, 아래 +1
function moveWidget(widgetIndex, direction) {
  const position = widgetOrder.indexOf(widgetIndex);
  const target = position + direction;

  const temp = widgetOrder[position];
  widgetOrder[position] = widgetOrder[target];
  widgetOrder[target] = temp;

  saveOrder(widgetOrder);
  renderOrder(widgetOrder);
}

let widgetOrder = loadOrder();
renderOrder(widgetOrder);

// 화살표 버튼 연결
widgetChips.forEach((chip, widgetIndex) => {
  const moveBtns = chip.querySelectorAll(".widget-chip-move");
  const upBtn = moveBtns[0];
  const downBtn = moveBtns[1];

  upBtn.addEventListener("click", () => {
    moveWidget(widgetIndex, -1);
    upBtn.disabled ? downBtn.focus() : upBtn.focus();
  });

  downBtn.addEventListener("click", () => {
    moveWidget(widgetIndex, 1);
    downBtn.disabled ? upBtn.focus() : downBtn.focus();
  });
});

// 기본 구성으로 초기화 버튼 
widgetResetBtn.addEventListener("click", () => {
  widgetSettings = [...defaultWidgets];
  saveWidgets(widgetSettings);
  renderWidgets(widgetSettings);

  widgetOrder = [...defaultOrder];
  saveOrder(widgetOrder);
  renderOrder(widgetOrder);
});

/* ---------- 응원 메시지 ---------- */
// 명언과 출처
const cheerMessages = [
  { text: "오늘의 작은 한 걸음이 내일의 큰 변화를 만들어요.", author: "greenroom" },
  { text: "천 리 길도 한 걸음부터.", author: "노자" },
  { text: "오늘도 여기까지 온 당신을 응원해요.", author: "greenroom" },
];

let currentCheerIndex = 0;

// 랜덤으로 메시지 뽑기
function showRandomCheer() {
  let newIndex = currentCheerIndex;

  while (newIndex === currentCheerIndex) {
    newIndex = Math.floor(Math.random() * cheerMessages.length);
  }

  currentCheerIndex = newIndex;

  const message = cheerMessages[newIndex];
  cheerQuoteText.textContent = `“${message.text}”`;
  cheerQuoteAuthor.textContent = `— ${message.author}`;
}

// 새로고침 버튼 누르면 메시지 바꾸기
cheerRefreshBtn.addEventListener("click", showRandomCheer);

/* ---------- 할 일 통계 ---------- */
// 통계와 프로그레스바 표시
function renderStats() {
  const todos = state.todos;

  const total = todos.length;
  const progressCount = todos.filter((todo) => todo.status === STATUS_IN_PROGRESS).length;
  const doneCount = todos.filter((todo) => todo.status === STATUS_DONE).length;

  const rate = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  statTotal.textContent = total;
  statProgress.textContent = progressCount;
  statDone.textContent = doneCount;
  statRate.textContent = `${rate}%`;
  progressFill.style.width = `${rate}%`;
}
loadTodos();
renderStats();
/* ==================================================
   대시보드 상단 영역 끝
   ================================================== */
/* 대시보드 하단영역 시작 */
/* ---------- 지금 할 일 ---------- */
// 목록에 넣을ul 
const todayTodoList = document.querySelector(".today-todo .todo-list");

const todayStatusText = {
  "in-progress": "진행 중",
  upcoming: "진행 예정",
};
const todayPriorityText = {
  high: "높음",
  medium: "보통",
  low: "낮음",
};
const todayCategoryText = {
  personal: "개인",
  design: "디자인",
  project: "프로젝트",
};

// 진행 중 → 진행 예정 순서로 3개 고르기
function getTodayTodos() {
  const inProgress = state.todos.filter((todo) => todo.status === STATUS_IN_PROGRESS);
  const upcoming = state.todos.filter((todo) => todo.status === STATUS_UPCOMING);

  return [...inProgress, ...upcoming].slice(0, 3);
}

// 할 일 하나로 li 한 줄 만들기
function createTodayItem(todo) {
  const li = document.createElement("li");
  li.classList.add("todo-item");

  // 누르면 할 일 목록 페이지로 이동
  const link = document.createElement("a");
  link.href = "taskboard.html";

  // 상태 점 (진행 중 = 갈색, 진행 예정 = 연두)
  const dot = document.createElement("span");
  dot.classList.add("todo-dot");
  dot.classList.add(
    todo.status === STATUS_IN_PROGRESS ? "todo-dot--progress" : "todo-dot--todo",
  );
  dot.ariaHidden = "true"; // 꾸밈용이라 스크린리더는 건너뜀

  // 제목 + 보조 정보
  const text = document.createElement("div");
  text.classList.add("todo-text");

  const title = document.createElement("p");
  title.classList.add("todo-title");
  title.textContent = todo.title;

  const meta = document.createElement("p");
  meta.classList.add("todo-meta");
  const status = todayStatusText[todo.status];
  const category = todayCategoryText[todo.category] || todo.category;
  const priority = todayPriorityText[todo.priority] || todo.priority;
  meta.textContent = `${status} · ${category} · ${priority}`;

  text.append(title, meta);

  // 오른쪽 화살표 아이콘
  const arrow = document.createElement("span");
  arrow.classList.add("todo-arrow");
  arrow.ariaHidden = "true";
  arrow.innerHTML = `<svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M5.625 11.25L9.375 7.5L5.625 3.75" stroke-width="1.125"
        stroke-linecap="round" stroke-linejoin="round" stroke="#6E776F" />
    </svg>`;

  link.append(dot, text, arrow);
  li.append(link);

  return li;
}

// 지금 할 일 목록 렌더링
function renderTodayTodo() {
  // HTML에 있던 예시 li까지 전부 비우기
  todayTodoList.replaceChildren();

  const todos = getTodayTodos();

  // 보여줄 할 일이 없을 때
  if (todos.length === 0) {
    const empty = document.createElement("li");
    empty.classList.add("todo-empty");
    empty.textContent = "지금 할 일이 없어요. 새 할 일을 추가해 보세요!";
    todayTodoList.append(empty);
    return;
  }

  todos.forEach((todo) => {
    todayTodoList.append(createTodayItem(todo));
  });
}

renderTodayTodo();

/* ---------- 지금 할 일: 현재 시각 ---------- */
const todayNowTime = document.querySelector(".today-now-time");
const todayNowDate = document.querySelector(".today-now-date");

// 지금 시각과 날짜
function updateTodayNow() {
  const now = new Date();

  // 시:분 (한 자리면 앞에 0 붙이기 )
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  // 월 일 (요일)
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  const month = now.getMonth() + 1; // getMonth()는 0부터 시작해서 +1
  const date = now.getDate();
  const day = days[now.getDay()]; // getDay()는 0(일)~6(토)

  todayNowTime.textContent = `${hours}:${minutes}`;
  todayNowDate.textContent = `${month}월 ${date}일 (${day})`;
}

// 1초마다 다시 표시
updateTodayNow();
setInterval(updateTodayNow, 1000);