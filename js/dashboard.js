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

renderStats();
/* ==================================================
   대시보드 상단 영역 끝
   ================================================== */