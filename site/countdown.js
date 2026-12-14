const target = new Date(2027, 1, 1).getTime();
const workWeeks = [
  { start: new Date(2026, 11, 14), days: 4 },
  { start: new Date(2026, 11, 21), days: 3 },
  { start: new Date(2026, 11, 28), days: 0 },
  { start: new Date(2027, 0, 4), days: 5 },
  { start: new Date(2027, 0, 11), days: 4 },
  { start: new Date(2027, 0, 18), days: 3 },
  { start: new Date(2027, 0, 25), days: 0 },
];
const units = [
  { element: document.getElementById("days"), seconds: 86400 },
  { element: document.getElementById("hours"), seconds: 3600 },
  { element: document.getElementById("minutes"), seconds: 60 },
  { element: document.getElementById("seconds"), seconds: 1 },
];

function updateCountdown() {
  const now = Date.now();
  let remaining = Math.max(0, Math.ceil((target - now) / 1000));
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const todayIndex = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
  const workdaysRemaining = workWeeks.reduce((total, week) => {
    const weekIndex = Date.UTC(week.start.getFullYear(), week.start.getMonth(), week.start.getDate()) / 86400000;
    const elapsedDays = Math.max(0, todayIndex - weekIndex);
    return total + Math.max(0, week.days - elapsedDays);
  }, 0);

  document.getElementById("workdays").textContent = String(workdaysRemaining);

  for (const unit of units) {
    const value = Math.floor(remaining / unit.seconds);
    unit.element.textContent = String(value).padStart(2, "0");
    remaining %= unit.seconds;
  }

  if (now >= target) {
    document.getElementById("status").textContent = "The wait is over. 1 February 2027 is here.";
    clearInterval(interval);
  }
}

const interval = setInterval(updateCountdown, 1000);
updateCountdown();
document.addEventListener("visibilitychange", updateCountdown);
