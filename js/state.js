/*DOM 요소 선택*/
// 등록 DOM 요소
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const contentInput = document.querySelector("#task-content");
const categorySelect = document.querySelector("#task-category");
const prioritySelect = document.querySelector("#task-priority");
const progressSelect = document.querySelector("#task-progress");
// 등록 위치 DOM 요소
const list = document.querySelector("#todos");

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

/*스테이터 관리*/

const state = {
  todos: [
    {
      id: 1,
      title: "신규 프로젝트 기획",
      content: "신규 프로젝트 주제와 내용을 선정합니다.",
      priority: "medium",
      category: "프로젝트",
      createdAt: "2026년 12월 05일",
      status: "upcoming",
    },
  ],

  filter: "all",
  search: "",
  sortBy: "due",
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
    status,
  };

  nextId += 1;

  return todo;
}
/*할일 추가*/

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

  form.reset();

  render();
});

function render() {
  // 전체 Todo 데이터 가져오기
  const todos = state.todos;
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
    cardHeader.classList.add("task-card");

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
    categoryBadge.textContent = todo.categorySelect.value;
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
    dueDate.textContent = todayText;

    dateContainar.append(dueDate);
    meta.append(categoryBadge, dateContainar);
    /*=푸터 버튼=*/

    return li;
  });

  // 기존 목록을 새로운 목록으로 교체
  list.replaceChildren(...items);
}
