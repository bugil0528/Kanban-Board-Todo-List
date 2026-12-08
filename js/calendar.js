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

function renderCalendar() {

}
