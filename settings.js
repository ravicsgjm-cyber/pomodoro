const STORAGE_KEY = 'pomodoro.minutes';
const DEFAULT_MINUTES = 25;

const minutesInput = document.querySelector('#timer-minutes');
const saveButton = document.querySelector('#save-button');

// 1~60 사이의 정수만 허용한다. 빈 값은 Number('') === 0 이라 함께 걸러진다.
function isValidMinutes(value) {
  const minutes = Number(value);
  return Number.isInteger(minutes) && minutes >= 1 && minutes <= 60;
}

function updateSaveButton() {
  saveButton.disabled = !isValidMinutes(minutesInput.value);
}

function saveMinutes() {
  if (!isValidMinutes(minutesInput.value)) return;

  localStorage.setItem(STORAGE_KEY, String(Number(minutesInput.value)));
}

const savedMinutes = localStorage.getItem(STORAGE_KEY);
minutesInput.value = isValidMinutes(savedMinutes) ? savedMinutes : DEFAULT_MINUTES;
updateSaveButton();

minutesInput.addEventListener('input', updateSaveButton);
saveButton.addEventListener('click', saveMinutes);
