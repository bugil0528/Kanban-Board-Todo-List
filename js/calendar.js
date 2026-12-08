
const calendarMonth = document.querySelector("#calendar-month");
const calendarYear = document.querySelector("#calendar-year");
const calendarDays = document.querySelector("#calendar-days");

const prevMonthBtn = document.querySelector("#prev-month");
const todayMonthBtn = document.querySelector("#today-month");
const nextMonthBtn = document.querySelector("#next-month");

// 현재 날짜
const today = new Date();

// 현재 캘린더가 보여줄 연도와 월
let currentYear = today.getFullYear();
let currentMonth = today.getMonth();

// 달력 렌더링 함수
function renderCalendar() {
  // 해당 월의 첫 번째 요일
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  // 해당 월의 마지막 날짜
  const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

  // 이전 달의 마지막 날짜
  const prevLastDate = new Date(currentYear, currentMonth, 0).getDate();

  // 연도와 월 표시
  calendarMonth.textContent = `${currentMonth + 1}월`;
  calendarYear.textContent = currentYear;

  // 날짜 영역 초기화
  calendarDays.innerHTML = "";

  // 6주(42칸) 날짜 생성
  for (let i = 0; i < 42; i++) {
    let date;
    let dateMonth;
    let dateYear;
    let className = "calendar-day";

    if (i < firstDay) {
      date = prevLastDate - firstDay + i + 1;
      dateMonth = currentMonth - 1;
      dateYear = currentYear;
      className += " other-month";

    } else if (i >= firstDay + lastDate) {
      date = i - (firstDay + lastDate) + 1;
      dateMonth = currentMonth + 1;
      dateYear = currentYear;
      className += " other-month";

    } else {
      date = i - firstDay + 1;
      dateMonth = currentMonth;
      dateYear = currentYear;
    }

    // 오늘 날짜 확인
    const isToday =
      date === today.getDate() &&
      dateMonth === today.getMonth() &&
      dateYear === today.getFullYear();

    if (isToday) {
      className += " today";
    }

    // 날짜 요소 생성
    const dayElement = document.createElement("div");
    dayElement.className = className;
    dayElement.textContent = date;

    calendarDays.appendChild(dayElement);
  }
}

// 이전 달 버튼
prevMonthBtn.addEventListener("click", () => {
  currentMonth--;

  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }

  renderCalendar();
});

// 다음 달 버튼
nextMonthBtn.addEventListener("click", () => {
  currentMonth++;

  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }

  renderCalendar();
});

// 오늘 버튼
todayMonthBtn.addEventListener("click", () => {
  currentYear = today.getFullYear();
  currentMonth = today.getMonth();

  renderCalendar();
});

// 처음 화면에 달력 표시
renderCalendar();
