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

// Local Storage에 저장할 때 쓰는 이름(키)
const WIDGET_STORAGE_KEY = "groveboard-widgets";

// 위젯 클래스 목록
// (오늘의 인사 > 할 일 통계 > 오늘의 여정 > 월간 캘린더 > 지금 할 일)
const widgetSelectors = [
  ".cheer-card",
  ".stats-card",
  ".journey",
  ".calendar",
  ".today-todo",
];

// 모달 안의 체크박스 5개, 초기화 버튼
const widgetChecks = document.querySelectorAll(".widget-chip-check");
const widgetResetBtn = document.querySelector("#widget-reset-btn");

// 기본 구성: 5개 모두 보이기
const defaultWidgets = [true, true, true, true, true];

// 저장된 설정 불러오기
function loadWidgets() {
  const saved = localStorage.getItem(WIDGET_STORAGE_KEY);

  if (saved) {
    return JSON.parse(saved);
  }
  return [...defaultWidgets]; // 원본이 바뀌지 않게 복사해서 사용
}

// 설정 저장하기
function saveWidgets(widgets) {
  localStorage.setItem(WIDGET_STORAGE_KEY, JSON.stringify(widgets));
}

//체크박스 체크 상태 맞추기
function renderWidgets(widgets) {
  widgetSelectors.forEach((selector, index) => {
    const widget = document.querySelector(selector);
    const isVisible = widgets[index];

    // "" = CSS에 적힌 원래 display로 되돌리기, "none" = 숨기기
    widget.style.display = isVisible ? "" : "none";
    widgetChecks[index].checked = isVisible;
  });
}

// 현재 위젯 설정
let widgetSettings = loadWidgets();
renderWidgets(widgetSettings);

// 체크박스를 누르면 설정 바꿈 저장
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
    // 칩이 이동하면서 포커스가 풀리니까 다시 잡아주기 (키보드 사용자용)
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
// 전체 할 일 기준으로 통계 4칸과 프로그레스바 표시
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
// 오늘의 여정 
const footprintPositions = [
  { left: 14, top: 78, rotate: -25 },
  { left: 24, top: 70, rotate: 25 },
  { left: 17, top: 62, rotate: -25 },
  // 나머지 위치도 같은 방식으로 설정
];