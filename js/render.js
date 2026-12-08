const todoLength = document.querySelectorAll(".todo-length");
const upcomingLength = document.querySelector(".upcoming-length");
const inProgressLength = document.querySelectorAll(".in-progress-length");
const completedLength = document.querySelectorAll(".completed-length");
const completedPercent = document.querySelectorAll(".completed-percent");

const editPopup = document.querySelector(".edit-popup-backdrop");
const editClose = document.querySelector(".edit-close");
const editCancel = document.querySelector(".edit-task-cancel");

// 오늘의 여정 하단 숫자
const footprintCountText = document.querySelector(".footprint-count");
const floorCompletedCount = document.querySelector(".floor-completed-count");
const floorTotalCount = document.querySelector(".floor-total-count");
// 발자국 영역 선택
const footprintTrack = document.querySelector(".footprint-track");
const journeyPercentText = document.querySelector(
  ".journey .completed-percent"
);

// 진행률에 따른 발자국 추가
// 별빛 발자국 위치 설정
const footprintPositions = [
  { left: 50, top: 80, rotate: 0 },
  { left: 47, top: 72, rotate: 0 },
  { left: 49, top: 65, rotate: 10 },
  { left: 52, top: 59, rotate: 8 },
  { left: 53, top: 52, rotate: -25 },
  { left: 49, top: 46, rotate: -50 },
  { left: 40, top: 43, rotate: -55 },
  { left: 37, top: 37, rotate: -20 },
  { left: 47, top: 36, rotate: 20 },
  { left: 52, top: 30, rotate: 0 },
];
// 햇살 배경 발자국 위치
const sunlitPositions = [
  { left: 20, top: 80, rotate: -25 },
  { left: 30, top: 73, rotate: 20 },
  { left: 39, top: 66, rotate: -20 },
  { left: 47, top: 59, rotate: 25 },
  { left: 41, top: 51, rotate: -25 },
  { left: 49, top: 43, rotate: 20 },
  { left: 57, top: 35, rotate: -20 },
  { left: 51, top: 27, rotate: 25 },
  { left: 59, top: 19, rotate: -20 },
  { left: 67, top: 11, rotate: 20 },
];
 // 발자국 추가 함수
 function renderFootprints(count, positions) {
  if (!footprintTrack) return;
  
  footprintTrack.replaceChildren();
  
  for (let i = 0; i < count; i++) {
    const footprint = document.createElement("img");
    footprint.classList.add("sole-img");
    footprint.src = "./image/sole.png";
    footprint.alt = `발자국 ${i + 1}`;

    const position = positions[i];

    footprint.style.left = `${position.left}%`;
    footprint.style.top = `${position.top}%`;
    footprint.style.transform = `rotate(${position.rotate}deg)`;

    footprintTrack.append(footprint);
  }
}

// 오늘의 여정 업데이트 함수
function renderJourney() {
  if (!footprintTrack) return;

  if (typeof state === "undefined" || !Array.isArray(state.todos)) {
    return;
  }

  const totalCount = state.todos.length;

  const completedCount = state.todos.filter(
    (todo) => todo.status === "completed"
  ).length;

  const completedPercent =
    totalCount === 0
      ? 0
      : Math.round((completedCount / totalCount) * 100);

  const footprintCount = Math.floor(completedPercent / 10);

const isDarkMode = document.body.classList.contains("dark-mode");

const positions = isDarkMode
  ? footprintPositions
  : sunlitPositions;

renderFootprints(footprintCount, positions);

  journeyPercentText.textContent = `${completedPercent}%`;
  footprintCountText.textContent = footprintCount;
  floorCompletedCount.textContent = completedCount;
  floorTotalCount.textContent = totalCount;
}
// 필터 요소
const filterButton = document.querySelector("#filter-button");
const filterPopup = document.querySelector("#taskboard-filter-popup");
const filterForm = document.querySelector(".taskboard-filter-popup");
const filterPriority = document.querySelector("#filter-priority");
const filterCategory = document.querySelector("#filter-category");
const filterStatus = document.querySelector("#filter-status");
const filterCount = document.querySelector(".taskboard-filter-popup-footer p");
// 필터 조건이 없을때 요소
const filterNone = document.querySelector(".taskboard-filter-none");

function render() {
  // 전체 Todo 데이터 가져오기
  let todos = state.todos;
  // 검색어나 필터가 있을때 Todo 데이터 가져오기
  todos = todos.filter((todo) => {
    // 검색어 조건
    const searchCondition =
      !state.search ||
      todo.title.toLowerCase().includes(state.search.toLowerCase()) ||
      todo.content.toLowerCase().includes(state.search.toLowerCase());

    // 우선순위 조건
    const priorityCondition =
      state.filters.priority === "all" ||
      todo.priority === state.filters.priority;

    // 카테고리 조건
    const categoryCondition =
      state.filters.category === "all" ||
      todo.category === state.filters.category;

    // 상태 조건
    const statusCondition =
      state.filters.status === "all" || todo.status === state.filters.status;

    // 모든 조건을 만족하는 Todo만 반환
    return (
      searchCondition &&
      priorityCondition &&
      categoryCondition &&
      statusCondition
    );
  });

  // Todo 목록이 없는 페이지에서는 오늘의 여정만 업데이트
  if (!upcomingList || !inProgressList || !completedList) {
    renderJourney();
    return;
  }
  // 할일 목록 비우기
  upcomingList.replaceChildren();
  inProgressList.replaceChildren();
  completedList.replaceChildren();
  // 검색 및 필터 결과가 없을 때
  const hasCondition =
    state.search ||
    state.filters.priority !== "all" ||
    state.filters.category !== "all" ||
    state.filters.status !== "all";

  filterNone.style.display =
    todos.length === 0 && hasCondition ? "flex" : "none";

  // 필터 팝업에 검색 결과 개수 표시
  filterCount.textContent = `${todos.length}개의 할 일`;
  // Todo 배열을 HTML 요소 배열로 변환
  const items = todos.map((todo) => {
    // li 생성
    const li = document.createElement("li");
    li.classList.add("task-item");
    li.dataset.id = todo.id;

    // 아티클 생성
    const article = document.createElement("article");
    article.classList.add("task-card");

    /*카드 헤더 부분 생성*/
    // 카드 헤더 생성
    const cardHeader = document.createElement("div");
    cardHeader.classList.add("task-card-header");

    /* =카드 헤더 선택부분 생성= */
    const select = document.createElement("label");
    select.classList.add("task-select");
    // 체크박스 부분 생성
    const checkbox = document.createElement("input");
    checkbox.classList.add("task-checkbox");
    checkbox.type = "checkbox";
    // 중요도 부분 생성
    const priorityBadge = document.createElement("span");
    priorityBadge.classList.add(
      "priority-badge",
      `priority-badge--${todo.priority}`,
    );

    const priorityText = {
      high: "높음",
      medium: "보통",
      low: "낮음",
    };

    priorityBadge.textContent = priorityText[todo.priority] || todo.priority;

    select.append(checkbox, priorityBadge);

    /*=카드 헤더 버튼부분 생성=*/
    const actions = document.createElement("div");
    actions.classList.add("task-actions");
    // 생성 버튼
    const btnEdit = document.createElement("button");
    btnEdit.classList.add("action-btn", "action-btn--edit");
    btnEdit.type = "button";
    btnEdit.innerHTML = `<svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8 13.3334H14"
                          stroke-width="1.2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke="#6E776F"
                        />
                        <path
                          d="M11.0001 2.33337L13.6667 5.00004L6.00008 12.6667L2.66675 13.3334L3.33341 10L11.0001 2.33337Z"
                          stroke-width="1.2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke="#6E776F"
                        />
                      </svg>`;

    //수정 버튼 클릭
    btnEdit.addEventListener("click", function () {
      openEditPopup(todo.id);
    });

    // 삭제 버튼
    const btnDelete = document.createElement("button");
    btnDelete.classList.add("action-btn", "action-btn--delete");
    btnDelete.type = "button";
    btnDelete.innerHTML = `<svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2.66675 4.66663H13.3334M6.00008 4.66663V2.66663H10.0001V4.66663M12.0001 4.66663L11.3334 13.3333H4.66675L4.00008 4.66663"
                          stroke-width="1.2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke="#6E776F"
                        />
                        <path
                          d="M6.66675 7.33337V10.6667M9.33341 7.33337V10.6667"
                          stroke-width="1.2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke="#6E776F"
                        />
                      </svg>`;
    btnDelete.dataset.action = "delete";
    btnDelete.addEventListener("click", () => {
      if (btnDelete.dataset.action === "delete") {
        const isDelete = confirm("정말 삭제하시겠습니까?");

        if (!isDelete) return;
        deleteTodo(todo.id);
      }
    });

    actions.append(btnEdit, btnDelete);
    cardHeader.append(select, actions);

    /*카드 바디 부분 생성*/
    const cardBody = document.createElement("div");
    cardBody.classList.add("task-card-body");
    // 제목
    const cardTitle = document.createElement("h5");
    cardTitle.classList.add("task-title");
    cardTitle.textContent = todo.title;
    // 상세 내용
    const cardDesc = document.createElement("p");
    cardDesc.classList.add("task-desc");
    cardDesc.textContent = todo.content;

    cardBody.append(cardTitle, cardDesc);

    /*카드 푸터 부분 생성*/
    const cardFooter = document.createElement("footer");
    cardFooter.classList.add("task-card-footer");
    /*=푸터 meta=*/
    const meta = document.createElement("div");
    meta.classList.add("task-meta");
    // 카테고리
    const categoryBadge = document.createElement("span");
    categoryBadge.classList.add("category-badge");
    categoryBadge.textContent = todo.category;

    const categoryText = {
      personal: "개인",
      design: "디자인",
      project: "프로젝트",
    };

    categoryBadge.textContent = categoryText[todo.category] || todo.category;

    /*==푸터 meta 생성일==*/
    const dateContainar = document.createElement("div");
    dateContainar.classList.add("due-date-container");
    dateContainar.innerHTML = `<svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2.91667 2.91663H11.0833C11.7277 2.91663 12.25 3.43896 12.25 4.08329V11.0833C12.25 11.7276 11.7277 12.25 11.0833 12.25H2.91667C2.27233 12.25 1.75 11.7276 1.75 11.0833V4.08329C1.75 3.43896 2.27233 2.91663 2.91667 2.91663Z"
                          stroke-width="1.05"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke="#8A918B"
                        />
                        <path
                          d="M9.33333 1.75V4.08333M4.66667 1.75V4.08333M1.75 5.83333H12.25"
                          stroke-width="1.05"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke="#8A918B"
                        />
                      </svg>`;
    // 생성 날짜
    const dueDate = document.createElement("time");
    dueDate.classList.add("due-date");
    dueDate.textContent = todo.createdAt;

    dateContainar.append(dueDate);
    meta.append(categoryBadge, dateContainar);

    /*=생성,수정,완료 날짜=*/
    const activeDate = document.createElement("p");
    activeDate.classList.add("active-date");
    activeDate.textContent = todo.activeDate;

    /*=푸터 셀렉트=*/
    const footerSelect = document.createElement("select");
    footerSelect.classList.add("status-select");
    footerSelect.ariaLabel = "진행 상태 변경";

    // 셀렉트 옵션
    const optionUpcoming = document.createElement("option");
    optionUpcoming.textContent = "진행 예정";
    optionUpcoming.value = "upcoming";
    const optionProgress = document.createElement("option");
    optionProgress.textContent = "진행중";
    optionProgress.value = "in-progress";
    const optionCompleted = document.createElement("option");
    optionCompleted.textContent = "완료";
    optionCompleted.value = "completed";

    footerSelect.append(optionUpcoming, optionProgress, optionCompleted);
    cardFooter.append(meta, activeDate, footerSelect);

    footerSelect.value = todo.status;

    article.append(cardHeader, cardBody, cardFooter);
    li.append(article);

    footerSelect.addEventListener("change", () => {
      todo.status = footerSelect.value;
      todo.activeDate = getActiveDateText(todo.status) + " " + todayText;
      saveTodos();
      render();
    });

    return li;
  });

  // Todo를 상태에 맞는 목록에 추가
  items.forEach((item, index) => {
    const todo = todos[index];
    statusLists[todo.status].append(item);
  });
  // li 갯수에 따른 ui 변경
  const totalLength = todos.length;
  const completedLeng = completedList.querySelectorAll("li").length;

  upcomingLength.textContent = upcomingList.querySelectorAll("li").length;

  todoLength.forEach((element) => {
    element.textContent = totalLength;
  });

  inProgressLength.forEach((element) => {
    element.textContent = inProgressList.querySelectorAll("li").length;
  });

  completedLength.forEach((element) => {
    element.textContent = completedLeng;
  });

  const completedPercen =
    totalLength === 0 ? 0 : (completedLeng / totalLength) * 100;

  completedPercent.forEach((element) => {
    element.textContent = `${Math.round(completedPercen)}%`;
  });
  renderJourney();
  
}
// 페이지 로드 후 오늘의 여정 업데이트
document.addEventListener("DOMContentLoaded", () => {
  renderJourney();
});