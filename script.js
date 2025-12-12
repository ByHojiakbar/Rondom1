
const startBtn = document.querySelector(".start-btn");
const stopBtn = document.querySelector(".stop-btn");
const randomDisplay = document.querySelector(".random-display");
const displayName = document.querySelector(".random-display .display-name");
const chosenNameEl = document.querySelector(".chosen-name");
const spinner = document.querySelector(".spinner");


const inputName = document.querySelector(".js-input-name");
const addBtn = document.querySelector(".add-btn");
const textarea = document.querySelector(".textarea-names");
const pasteBtn = document.querySelector(".paste-btn");
const clearBtn = document.querySelector(".clear-btn");
const namesListEl = document.querySelector(".js-names-list");
const countEl = document.querySelector(".count");

const MAX_NAMES = 500;

// ichki ro'yxat
let names = [];

// interval id
let ticker = null;
let speed = 60; // ms per change, tezlik
let isRunning = false;

// yordamchi: ro'yxatni render qilish
function renderNames() {
  namesListEl.innerHTML = "";
  names.forEach((n, idx) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.className = "name-text";
    span.textContent = n;
    const btn = document.createElement("button");
    btn.className = "remove-btn";
    btn.textContent = "O'chirish";
    btn.addEventListener("click", () => {
      names.splice(idx, 1);
      renderNames();
      updateCount();
      checkStartState();
    });
    li.appendChild(span);
    li.appendChild(btn);
    namesListEl.appendChild(li);
  });
}

// yordamchi: count update
function updateCount() {
  countEl.textContent = names.length;
}

// check start enable
function checkStartState() {
  if (names.length === 0) {
    startBtn.disabled = true;
  } else {
    startBtn.disabled = false;
  }
}

// tasodifiy olish
function pickRandom(arr) {
  if (!arr || arr.length === 0) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}

// start funksiyasi
function startRandom() {
  if (isRunning) return;
  if (names.length === 0) {
    alert("Iltimos, avval ismlar ro'yxatini to'ldiring.");
    return;
  }
  isRunning = true;
  randomDisplay.classList.add("active");
  stopBtn.disabled = false;
  startBtn.disabled = true;
  // spinner ko'rsatish handled by CSS .active
  ticker = setInterval(() => {
    const n = pickRandom(names);
    displayName.textContent = n;
  }, speed);
}

// stop funksiyasi
function stopRandom() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(ticker);
  ticker = null;
  randomDisplay.classList.remove("active");
  stopBtn.disabled = true;
  startBtn.disabled = false;
  const finalName = displayName.textContent || pickRandom(names);
  chosenNameEl.textContent = finalName || "—";
}

// add single name
function addSingleName(name) {
  const trimmed = name.trim();
  if (!trimmed) return;
  if (names.length >= MAX_NAMES) {
    alert(`Maksimal ${MAX_NAMES} ism qabul qilinadi.`);
    return;
  }
  names.push(trimmed);
  renderNames();
  updateCount();
  checkStartState();
}

// bulk add from textarea (one per line)
function bulkAdd(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  for (let ln of lines) {
    if (names.length >= MAX_NAMES) break;
    names.push(ln);
  }
  renderNames();
  updateCount();
  checkStartState();
}

// events
addBtn.addEventListener("click", () => {
  addSingleName(inputName.value);
  inputName.value = "";
  inputName.focus();
});

inputName.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addSingleName(inputName.value);
    inputName.value = "";
  }
});

pasteBtn.addEventListener("click", () => {
  const text = textarea.value;
  bulkAdd(text);
  textarea.value = "";
});

clearBtn.addEventListener("click", () => {
  if (!confirm("Ro'yxatni tozalaysizmi?")) return;
  names = [];
  renderNames();
  updateCount();
  checkStartState();
  chosenNameEl.textContent = "—";
  displayName.textContent = "Hech qanday ism yo'q";
});

startBtn.addEventListener("click", startRandom);
stopBtn.addEventListener("click", stopRandom);

// initial state
renderNames();
updateCount();
checkStartState();

// Accessibility: show one at load (optional)
document.addEventListener("DOMContentLoaded", () => {
  displayName.textContent = "Hech qanday ism yo'q";
});
