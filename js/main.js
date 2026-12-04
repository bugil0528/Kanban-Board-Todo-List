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
