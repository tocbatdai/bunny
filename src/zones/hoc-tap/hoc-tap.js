import { $ } from "../../shared/dom.js";
import { back, navigate } from "../../router.js";
import { bindSoundButton, unlockAudio } from "../../shared/sound.js";
import { sayVietnamese, stopSpeaking } from "../../shared/voice.js";

const numbers = ["một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
const letters = [
  ["a", "a"], ["ă", "á"], ["â", "ớ"], ["b", "bê"], ["c", "xê"], ["d", "dê"], ["đ", "đê"],
  ["e", "e"], ["ê", "ê"], ["g", "giê"], ["h", "hát"], ["i", "i"], ["k", "ca"], ["l", "e-lờ"],
  ["m", "em-mờ"], ["n", "en-nờ"], ["o", "o"], ["ô", "ô"], ["ơ", "ơ"], ["p", "pê"], ["q", "quy"],
  ["r", "e-rờ"], ["s", "ét-sì"], ["t", "tê"], ["u", "u"], ["ư", "ư"], ["v", "vê"], ["x", "ích-xì"], ["y", "i dài"],
];

const screen = $("#learning"), modes = $("#learn-modes"), apples = $("#learn-apples");
const numberKeys = $("#learn-number-keys"), letterKeys = $("#learn-letter-keys");
const numberPanel = $("#learn-numbers"), letterPanel = $("#learn-letters");
const progress = $("#learn-progress"), recount = $("#learn-recount");
let quantity = 1, counted = 0, letterIndex = 0;

numberKeys.innerHTML = numbers.map((_, index) => {
  const digit = index + 1;
  return `<button type="button" class="learn-key" data-key="${digit}" aria-label="Số ${digit}">${digit}</button>`;
}).join("");
letterKeys.innerHTML = letters.map(([letter, name], index) => `
  <button type="button" class="learn-key" data-key="${index}" aria-label="Chữ ${letter.toLocaleUpperCase("vi")}, ${name}">
    <strong>${letter.toLocaleUpperCase("vi")}</strong><span>${letter}</span>
  </button>`).join("");

export function show([mode]) {
  if (!screen.hidden) stopSpeaking();
  const showLetters = mode === "chu-cai";
  screen.hidden = false;
  numberPanel.hidden = showLetters;
  letterPanel.hidden = !showLetters;
  for (const tab of modes.children) tab.setAttribute("aria-pressed", String(tab.dataset.mode === (showLetters ? "chu-cai" : "dem-so")));
}

export function leave() {
  stopSpeaking();
  screen.hidden = true;
}

$("#learn-home").addEventListener("click", () => back(""));
bindSoundButton($("#learn-sound"));
modes.addEventListener("click", (event) => {
  const mode = event.target.closest("[data-mode]")?.dataset.mode;
  if (mode) navigate(mode === "chu-cai" ? "hoc-tap/chu-cai" : "hoc-tap", { replace: true });
});

function speak(text) {
  unlockAudio();
  sayVietnamese(text);
}

function selectKey(group, selected) {
  for (const button of group.children) button.setAttribute("aria-pressed", String(Number(button.dataset.key) === selected));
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
  selectKey(numberKeys, quantity);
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
  speak(numbers[quantity - 1]);
});
$("#learn-listen-number").addEventListener("click", () => speak(numbers[quantity - 1]));
recount.addEventListener("click", () => {
  stopSpeaking();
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
  speak(numbers[counted - 1]);
});

function renderLetter() {
  const [letter, name] = letters[letterIndex];
  $("#learn-uppercase").textContent = letter.toLocaleUpperCase("vi");
  $("#learn-lowercase").textContent = letter;
  $("#learn-letter-name").textContent = `Tên chữ: ${name}`;
  selectKey(letterKeys, letterIndex);
}

letterKeys.addEventListener("click", (event) => {
  const button = event.target.closest("[data-key]");
  if (!button) return;
  letterIndex = Number(button.dataset.key);
  renderLetter();
  speak(letters[letterIndex][1]);
});
$("#learn-listen-letter").addEventListener("click", () => speak(letters[letterIndex][1]));

renderNumber();
renderLetter();
