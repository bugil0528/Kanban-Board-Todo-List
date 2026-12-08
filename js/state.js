function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(state.todos));
}
function loadTodos() {
  const savedTodos = localStorage.getItem("todos");

  if (savedTodos) {
    state.todos = JSON.parse(savedTodos);
  }
  state.sortBy = localStorage.getItem("sortBy") || "due";
  state.sortDirection = localStorage.getItem("sortDirection") || "asc";

  nextId =
    state.todos.length > 0
      ? Math.max(...state.todos.map((todo) => todo.id)) + 1
      : 1;
}

/*DOM 요소 선택*/
// 등록 DOM 요소
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const contentInput = document.querySelector("#task-content");
const categorySelect = document.querySelector("#task-category");
const prioritySelect = document.querySelector("#task-priority");
const progressSelect = document.querySelector("#task-progress");
// 등록 위치 DOM 요소
const upcomingList = document.querySelector("#upcoming-list");
const inProgressList = document.querySelector("#in-progress-list");
const completedList = document.querySelector("#completed-list");
/* 날짜 함수 */

// 날짜를 시간으로 변환
const toTime = (text) => new Date(text).getTime();

// 날짜를 YYYY-MM-DD 형식으로 변환
function getLocalDateText(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return year + "년 " + month + "월 " + day + "일";
}

const todayText = getLocalDateText(new Date());

function createActiveDateText(status) {
  if (status === "completed") {
    return "완료";
  } else {
    return "생성";
  }
}
/*스테이터 관리*/

const state = {
  todos: [
    {
      id: 1,
      title: "신규 프로젝트 기획",
      content: "신규 프로젝트 주제와 내용을 선정합니다.",
      priority: "medium",
      category: "project",
      createdAt: "2026년 12월 05일",
      activeDate: "수정 2026년 12월 05일",
      status: "upcoming",
    },
  ],

  filters: {
    priority: "all",
    category: "all",
    status: "all",
  },
  search: "",
  sortBy: "due",
  sortDirection: "asc",
};

let nextId = 2;

/*할일 생성 함수*/
function createTodo(title, content, priority, category, status) {
  const todo = {
    id: nextId,
    title,
    content,
    priority,
    category,
    createdAt: todayText,
    activeDate: createActiveDateText(status) + " " + todayText,
    status,
  };

  nextId += 1;

  return todo;
}
/*할일 추가*/
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();

    if (!title) return;

    const content = contentInput.value.trim();

    state.todos.push(
      createTodo(
        title,
        content,
        prioritySelect.value,
        categorySelect.value,
        progressSelect.value,
      ),
    );
    modal.classList.remove("task-popup-on");
    form.reset();

    saveTodos();
    render();
  });
}
// 상태별 목록 연결
const statusLists = {
  upcoming: upcomingList,
  "in-progress": inProgressList,
  completed: completedList,
};

loadTodos();
if (upcomingList && inProgressList && completedList) {
  render();
}
