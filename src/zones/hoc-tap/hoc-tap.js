import { $ } from "../../shared/dom.js";
import { back, navigate } from "../../router.js";
import { bindSoundButton, onSoundOff, soundOn, unlockAudio } from "../../shared/sound.js";
import { sayVietnamese, stopSpeaking } from "../../shared/voice.js";

const numbers = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
const COUNT_GAP_MS = 360;
const screen = $("#learning");
const apples = $("#learn-apples");
const numberKeys = $("#learn-number-keys");
const listen = $("#learn-listen-number");
const progress = $("#learn-progress");
const recount = $("#learn-recount");
let quantity = 1, counted = 0;

const queue = [];
let playing = false, speechTimer = 0, speechRun = 0;

numberKeys.innerHTML = numbers.map((_, index) => {
  const digit = index + 1;
  return `<button type="button" class="learn-key" data-key="${digit}" data-tone="${index % 5}" aria-label="Số ${digit}">${digit}</button>`;
}).join("");

export function show([mode]) {
  if (mode) { navigate("hoc-tap", { replace: true }); return; }
  screen.hidden = false;
}

export function leave() {
  stopCounting();
  screen.hidden = true;
}

$("#learn-home").addEventListener("click", () => back(""));
bindSoundButton($("#learn-sound"));

function clearSpeechQueue() {
  speechRun++;
  clearTimeout(speechTimer);
  queue.length = 0;
  playing = false;
}
onSoundOff(clearSpeechQueue);

function stopCounting() {
  clearSpeechQueue();
  stopSpeaking();
}

async function speakNext(run) {
  if (!queue.length) { playing = false; return; }
  playing = true;
  await sayVietnamese(numbers[queue.shift() - 1]);
  if (run === speechRun) speechTimer = setTimeout(() => speakNext(run), COUNT_GAP_MS);
}

// A quick series of taps still reads every number in order with room to repeat it.
function queueNumber(number) {
  if (!soundOn()) return;
  unlockAudio();
  queue.push(number);
  if (!playing) speakNext(speechRun);
}

function updateProgress() {
  progress.textContent = `Đã đếm ${counted} / ${quantity}`;
  progress.classList.toggle("done", counted === quantity);
  recount.disabled = counted === 0;
}

function resetApples() {
  counted = 0;
  apples.innerHTML = Array.from({ length: quantity }, (_, index) => `
    <button type="button" class="learn-apple" aria-label="Quả táo thứ ${index + 1}" aria-pressed="false">
      <span aria-hidden="true">🍎</span><span class="learn-order" aria-hidden="true"></span>
    </button>`).join("");
  updateProgress();
}

function renderNumber() {
  $("#learn-number").textContent = quantity;
  listen.setAttribute("aria-label", `Nghe số ${quantity}`);
  listen.dataset.tone = (quantity - 1) % 5;
  for (const button of numberKeys.children) button.setAttribute("aria-pressed", String(Number(button.dataset.key) === quantity));
  resetApples();
}

numberKeys.addEventListener("click", (event) => {
  const button = event.target.closest("[data-key]");
  if (!button) return;
  const next = Number(button.dataset.key);
  if (next !== quantity) {
    quantity = next;
    renderNumber();
  }
  stopCounting();
  queueNumber(quantity);
});
listen.addEventListener("click", () => {
  stopCounting();
  queueNumber(quantity);
});
recount.addEventListener("click", () => {
  stopCounting();
  resetApples();
  apples.firstElementChild.focus({ preventScroll: true });
});
apples.addEventListener("click", (event) => {
  const apple = event.target.closest(".learn-apple");
  if (!apple || apple.getAttribute("aria-pressed") === "true") return;
  counted++;
  apple.setAttribute("aria-pressed", "true");
  apple.setAttribute("aria-label", `Quả táo đã đếm: ${counted}`);
  apple.querySelector(".learn-order").textContent = counted;
  updateProgress();
  queueNumber(counted);
});

renderNumber();
