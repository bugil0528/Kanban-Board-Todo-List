document.addEventListener("DOMContentLoaded", () => {
  /* 시계 업데이트 */
  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const month = now.getMonth() + 1;
    const date = now.getDate();
    const days = ["(일)", "(월)", "(화)", "(수)", "(목)", "(금)", "(토)"];
    const dayName = days[now.getDay()];

    const timeEl = document.getElementById("clock-time");
    const dateEl = document.getElementById("clock-date");

    if (timeEl && dateEl) {
      timeEl.textContent = `${hours} : ${minutes} : ${seconds}`;
      dateEl.textContent = `${month}월 ${date}일 ${dayName}`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  /* 캘린더 버튼 */
  const calendarInput = document.getElementById("calendar");
  const calendarBtn = document.getElementById("calendar-btn");

  if (calendarBtn && calendarInput) {
    calendarBtn.addEventListener("click", () => {
      if (typeof calendarInput.showPicker === "function") {
        calendarInput.showPicker();
      } else {
        calendarInput.focus();
        calendarInput.click();
      }
    });
  }
});

/*모드 토글*/
document.addEventListener("DOMContentLoaded", () => {
  const sunBtn = document.querySelector(".sun");
  const moonBtn = document.querySelector(".moon");
  const body = document.body;

  // 테마 적용 함수
  function applyHeaderTheme(theme) {
    if (theme === "dark") {
      body.classList.add("dark-mode");
      body.style.backgroundColor = "#141e19";
    } else {
      body.classList.remove("dark-mode");
      body.style.backgroundColor = "#fbfaf6";
    }
    localStorage.setItem("theme", theme);
    if (typeof renderJourney === "function") {
  renderJourney();
}
  }

  // 버튼 클릭 이벤트
  if (sunBtn) {
    sunBtn.addEventListener("click", () => applyHeaderTheme("light"));
  }
  if (moonBtn) {
    moonBtn.addEventListener("click", () => applyHeaderTheme("dark"));
  }

  // 새로고침 시 이전 선택 유지
  const savedTheme = localStorage.getItem("theme") || "light";
  applyHeaderTheme(savedTheme);
});

const menuOverview = document.querySelector(".header-menu");
const menuTask = document.querySelector(".header-menu-task");

if (menuOverview && menuTask) {
  // '모아 보기' 클릭 시
  menuOverview.addEventListener("click", () => {
    document.body.classList.remove("task-view");
  });

  // '할 일 목록' 클릭 시
  menuTask.addEventListener("click", () => {
    document.body.classList.add("task-view");
  });
}

/* 새 할 일 팝업창 열기/닫기 */
const modal = document.querySelector(".add-task-popup-backdrop");
const modalOpen = document.querySelector(".new-task");
const modalClose = document.querySelector(".new-task-close");
const cancelButton = document.querySelector(".new-task-cancel");

// 1. index.html에서 넘어왔을 때(?modal=open) 페이지 이동과 동시에 팝업 띄우기
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("modal") === "open" && modal) {
  modal.classList.add("task-popup-on");
  // 새로고침 시 팝업이 다시 뜨지 않도록 URL에서 '?modal=open' 정리
  window.history.replaceState({}, document.title, window.location.pathname);
}
// 2. 이미 taskboard.html 안에 있을 때 버튼을 누르면 이동 없이 바로 팝업 열기
if (modalOpen && modal) {
  modalOpen.addEventListener("click", function (e) {
    e.preventDefault();
    modal.classList.add("task-popup-on");
  });
}
// 3. 닫기 버튼 클릭 시 팝업 닫기
if (modalClose && modal) {
  modalClose.addEventListener("click", function () {
    modal.classList.remove("task-popup-on");
    form.reset();
  });
}
// 4. 팝업창 바깥 클릭 시 닫기
if (modal) {
  modal.addEventListener("click", function (e) {
    // 클릭한 위치가 팝업 바깥 영역인지 확인
    if (e.target === modal) {
      modal.classList.remove("task-popup-on");
      form.reset();
    }
  });
}
// 5. 취소 버튼 클릭 시 닫기
if (cancelButton) {
  cancelButton.addEventListener("click", function () {
    modal.classList.remove("task-popup-on");
    form.reset();
  });
}
/* todo 삭제 버튼 */
function deleteTodo(todoId) {
  console.log("삭제할 Todo ID:", todoId);
  state.todos = state.todos.filter((todo) => todo.id !== todoId);

  saveTodos();
  render();
}
// 닫기 버튼 클릭 시 팝업 닫기
function closeEditPopup() {
  editPopup.classList.remove("on");
  editForm.reset();
  editTodoId = null;
}
// 닫기 버튼
if (editClose && editPopup) {
  editClose.addEventListener("click", closeEditPopup);
}

// 바깥 영역 클릭
if (editPopup) {
  editPopup.addEventListener("click", (event) => {
    if (event.target === editPopup) {
      closeEditPopup();
    }
  });
}

// 취소 버튼
if (editCancel && editPopup) {
  editCancel.addEventListener("click", closeEditPopup);
}
// 수정 폼 요소 선택
const editForm = document.querySelector("#edit-form");
const editTitle = document.querySelector("#edit-title");
const editContent = document.querySelector("#edit-content");
const editCategory = document.querySelector("#edit-category");
const editPriority = document.querySelector("#edit-priority");
const editProgress = document.querySelector("#edit-progress");

let editTodoId = null;

// 수정 팝업 열기
function openEditPopup(todoId) {
  const todo = state.todos.find((todo) => todo.id === todoId);

  if (!todo) return;

  editTodoId = todoId;

  editTitle.value = todo.title;
  editContent.value = todo.content;
  editCategory.value = todo.category;
  editPriority.value = todo.priority;
  editProgress.value = todo.status;

  editPopup.classList.add("on");
}
if (editForm) {
  editForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = editTitle.value.trim();

    if (!title) return;

    const index = state.todos.findIndex((todo) => todo.id === editTodoId);

    if (index === -1) return;

    // map으로 Todo 수정
    state.todos = state.todos.map((todo) => {
      if (todo.id === editTodoId) {
        return {
          ...todo,
          title: title,
          content: editContent.value.trim(),
          category: editCategory.value,
          priority: editPriority.value,
          updatedAt: todayText,
          activeDate: getActiveDateText(editProgress.value) + " " + todayText,
          status: editProgress.value,
        };
      }

      return todo;
    });

    saveTodos();
    render();

    // 팝업 닫기
    editPopup.classList.remove("on");
    editTodoId = null;
  });
}
function getActiveDateText(status) {
  if (status === "completed") {
    return "완료";
  } else {
    return "수정";
  }
}
/* 검색 */
const searchForm = document.querySelector(".taskboard-toolbar-search");
const searchInput = document.querySelector(".taskboard-toolbar-search-input");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  state.search = searchInput.value.trim();

  render();
});
// 검색 조건 초기화
const filterReset = document.querySelector(".filter-none-reset-brt");

filterReset.addEventListener("click", () => {
  state.filters = {
    priority: "all",
    category: "all",
    status: "all",
  };

  state.search = "";
  searchInput.value = "";

  filterPriority.value = "all";
  filterCategory.value = "all";
  filterStatus.value = "all";

  render();
});
// 필터 팝업창 띄우기
filterButton.addEventListener("click", () => {
  filterPopup.hidden = !filterPopup.hidden;

  filterButton.classList.toggle("active", !filterPopup.hidden);
});
// 필터 적용 버튼
filterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  state.filters.priority = filterPriority.value;
  state.filters.category = filterCategory.value;
  state.filters.status = filterStatus.value;

  render();

  // 필터 적용 후 팝업 닫기
  filterPopup.hidden = true;
  filterButton.classList.remove("active");
});
/* 정렬 */
//정렬 요소
const sortSelect = document.querySelector("#todo-sort");
const sortDirectionButton = document.querySelector(".sort-direction-button");
// 날짜 변환 함수
function getDateValue(dateText) {
  const [year, month, day] = dateText.match(/\d+/g).map(Number);

  return new Date(year, month - 1, day).getTime();
}
function sortTodos() {
  const direction = state.sortDirection === "asc" ? 1 : -1;
  // 등록일순 정렬
  if (state.sortBy === "due") {
    state.todos.sort((a, b) => {
      return (
        (getDateValue(a.createdAt) - getDateValue(b.createdAt)) * direction
      );
    });
  }
  // 제목순 정렬
  if (state.sortBy === "title") {
    state.todos.sort((a, b) => {
      return a.title.localeCompare(b.title, "ko") * direction;
    });
  }
  // 우선순위순 정렬
  if (state.sortBy === "priority") {
    const priorityOrder = {
      high: 1,
      medium: 2,
      low: 3,
    };

    state.todos.sort((a, b) => {
      return (
        (priorityOrder[a.priority] - priorityOrder[b.priority]) * direction
      );
    });
  }
  // 정렬 결과 저장
  saveTodos();

  // 화면 갱신
  render();

  // 아이콘 방향 변경
  sortDirectionButton?.classList.toggle("desc", state.sortDirection === "desc");
}
// 정렬 기준 변경 이벤트
if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;

    sortTodos();
  });
}

// 정렬 방향 변경 이벤트
if (sortDirectionButton) {
  sortDirectionButton.addEventListener("click", () => {
    state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";

    sortTodos();
  });
}

// 초기 정렬 상태 적용
if (sortSelect) {
  sortSelect.value = state.sortBy;
}

sortTodos();
/* 상세보기 팝업 요소 선택 */
const viewDetailsPopup = document.querySelector(".view-details-popup-backdrop");
const viewDetailsClose = document.querySelector(".view-details-close");
const detailPriority = document.querySelector(
  ".view-details-popup-status p:nth-child(1)",
);
const detailCategory = document.querySelector(
  ".view-details-popup-status p:nth-child(2)",
);
const detailStatus = document.querySelector(
  ".view-details-popup-status p:nth-child(3)",
);
const detailTitle = document.querySelector(".view-details-popup-title p");
const detailContent = document.querySelector(".view-details-popup-content p");
// 현재 상세보기 중인 Todo ID
let selectedDetailTodoId = null;
/* 상세보기 팝업 열기 */
function openViewDetails(todoId) {
  const todo = state.todos.find((todo) => todo.id === todoId);

  if (!todo) return;

  selectedDetailTodoId = todoId;

  // 중요도 표시 연결
  const priorityText = {
    high: "높음",
    medium: "보통",
    low: "낮음",
  };

  detailPriority.classList.add(`priority-badge--${todo.priority}`);
  detailPriority.textContent = priorityText[todo.priority] || todo.priority;

  // 카테고리 표시 연결
  const categoryText = {
    personal: "개인",
    design: "디자인",
    project: "프로젝트",
  };

  detailCategory.textContent = categoryText[todo.category] || todo.category;

  // 진행 상태 표시 연결
  const statusText = {
    upcoming: "진행 예정",
    "in-progress": "진행중",
    completed: "완료",
  };

  detailStatus.textContent = statusText[todo.status] || todo.status;

  // 제목과 상세 내용 연결
  detailTitle.textContent = todo.title;
  detailContent.textContent = todo.content;

  // 팝업 열기 클래스 부여
  viewDetailsPopup.classList.add("on");
}
/* Todo 카드 클릭 시 상세보기 */
const todoBoard = document.querySelector(".taskboard-todolists");

if (todoBoard) {
  todoBoard.addEventListener("click", (event) => {
    // 수정, 삭제, 체크박스, 셀렉트 클릭은 제외하고 선택 되게
    if (event.target.closest(".task-actions, .task-select, .status-select")) {
      return;
    }

    // 클릭한 카드 찾기
    const card = event.target.closest(".task-card");

    if (!card) return;

    // 카드가 속한 li 찾기
    const item = card.closest(".task-item");

    if (!item) return;

    // li의 데이터 id 가져오기
    const todoId = Number(item.dataset.id);

    // 상세보기 팝업 열기
    openViewDetails(todoId);
  });
}
/* 상세보기 팝업 닫기 */
function closeViewDetails() {
  viewDetailsPopup.classList.remove("on");
  selectedDetailTodoId = null;
}

// 닫기 버튼
viewDetailsClose.addEventListener("click", closeViewDetails);

// 팝업 바깥 클릭
viewDetailsPopup.addEventListener("click", (event) => {
  if (event.target === viewDetailsPopup) {
    closeViewDetails();
  }
});
// 상세보기 팝업 버튼
const detailDeleteBtn = document.querySelector(".view-details-btn-delete");
const detailEditBtn = document.querySelector(".view-details-btn-edit");
const detailCompletedBtn = document.querySelector(
  ".view-details-btn-completed",
);
/* 상세보기에서 Todo 삭제 */
if (detailDeleteBtn) {
  detailDeleteBtn.addEventListener("click", () => {
    if (selectedDetailTodoId === null) return;

    const isDelete = confirm("정말 삭제하시겠습니까?");

    if (!isDelete) return;

    // 기존 삭제 함수 실행
    deleteTodo(selectedDetailTodoId);

    // 상세보기 팝업 닫기
    closeViewDetails();
  });
}
/* 상세보기에서 Todo 수정 */
if (detailEditBtn) {
  detailEditBtn.addEventListener("click", () => {
    if (selectedDetailTodoId === null) return;

    // 현재 Todo ID 임시 저장
    const todoId = selectedDetailTodoId;

    // 상세보기 팝업 닫기
    closeViewDetails();

    // 기존 수정 팝업 열기
    openEditPopup(todoId);
  });
}
/* 상세보기에서 Todo 완료 */
if (detailCompletedBtn) {
  detailCompletedBtn.addEventListener("click", () => {
    if (selectedDetailTodoId === null) return;

    // 해당 Todo 찾기
    const todo = state.todos.find((todo) => todo.id === selectedDetailTodoId);

    if (!todo) return;

    // 이미 완료된 Todo인지 확인
    if (todo.status === "completed") {
      alert("이미 완료된 할 일입니다.");
      return;
    }

    // 상태 변경
    todo.status = "completed";

    // 완료 날짜 업데이트
    todo.activeDate = getActiveDateText(todo.status) + " " + todayText;

    // 저장 및 화면 갱신
    saveTodos();
    render();

    // 상세보기 팝업 닫기
    closeViewDetails();
  });
}
