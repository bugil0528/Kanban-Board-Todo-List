/*DOM 요소 선택*/
const list = document.querySelector("#todos");

/*스테이터 관리*/

const state = {
  todos: [
    {
      id: 1,
      title: "신규 프로젝트 기획",
      content: "신규 프로젝트 주제와 내용을 선정합니다.",
      priority: "medium",
      category: "프로젝트",
      createdAt: "2026-12-05",
      status: "upcoming",
    },
  ],
};

let nextId = 2;

/*todo 생성 함수*/
function createTodo(title, content, priority, category, createdAt, status) {
  const todo = {
    id: nextId,
    title,
    content,
    priority,
    category,
    createdAt,
    status,
  };

  nextId += 1;

  return todo;
}
