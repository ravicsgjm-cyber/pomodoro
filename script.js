const STORAGE_KEY = 'pomodoro.minutes';
const DEFAULT_MINUTES = 25;

// 저장된 값이 없거나 범위를 벗어나면 기본값을 사용한다.
function loadDurationMs() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  const isValid = Number.isInteger(saved) && saved >= 1 && saved <= 60;
  return (isValid ? saved : DEFAULT_MINUTES) * 60 * 1000;
}

const timeDisplay = document.querySelector('.time-display');
const startButton = document.querySelector('#start-button');
const stopButton = document.querySelector('#stop-button');
const resetButton = document.querySelector('#reset-button');

let durationMs = loadDurationMs();
let remainingMs = durationMs;
let endTime = 0;
let timerId = null;

function render() {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  const text = `${minutes}:${seconds}`;

  timeDisplay.textContent = text;
  document.title = `${text} - Pomodoro`;
}

// 남은 시간은 종료 시각을 기준으로 계산한다.
// 백그라운드 탭에서 setInterval이 느려져도 시간이 밀리지 않는다.
function tick() {
  remainingMs = Math.max(0, endTime - Date.now());
  render();

  if (remainingMs === 0) {
    clearTimer();
  }
}

function clearTimer() {
  clearInterval(timerId);
  timerId = null;
}

function startTimer() {
  // 이미 실행 중이거나 시간이 다 끝났으면 무시한다.
  if (timerId !== null || remainingMs === 0) return;

  endTime = Date.now() + remainingMs;
  timerId = setInterval(tick, 200);
}

function stopTimer() {
  if (timerId === null) return;

  clearTimer();
  tick();
}

function resetTimer() {
  clearTimer();
  remainingMs = durationMs;
  render();
}

// 설정 시간이 바뀐 경우에만 타이머를 새 시간으로 초기화한다.
function applySavedDuration() {
  const nextDurationMs = loadDurationMs();
  if (nextDurationMs === durationMs) return;

  durationMs = nextDurationMs;
  resetTimer();
}

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);

// 다른 탭에서 저장한 경우
window.addEventListener('storage', applySavedDuration);
// 브라우저 뒤로 가기로 캐시된 페이지가 복원된 경우
window.addEventListener('pageshow', applySavedDuration);

render();
