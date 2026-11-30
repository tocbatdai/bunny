// Nhà âm nhạc opens directly into the meadow, including from old activity links.
import { $ } from "../../shared/dom.js";
import { audioContext, bindSoundButton, onSoundOff, soundOn, unlockAudio } from "../../shared/sound.js";
import { stopSpeaking } from "../../shared/voice.js";
import { back } from "../../router.js";
import { ANIMALS } from "../nhan-biet/animals.js";

const layout = [
  // Animal ID, landscape center, portrait center, and size relative to the other animals.
  ["cu",  [84, 24], [79, 21], 0.64],
  ["bo",  [20, 42], [26, 37], 1.06],
  ["cuu", [43, 39], [62, 40], 0.87],
  ["ga",  [65, 51], [77, 57], 0.72],
  ["cho", [14, 70], [20, 57], 0.94],
  ["meo", [39, 73], [45, 62], 0.76],
  ["vit", [84, 77], [81, 77], 0.81],
  ["ech", [62, 84], [58, 88], 0.69],
];
const screen = $("#music");
const meadow = $("#nature-animals");
meadow.innerHTML = layout.map(([id, [x, y], [px, py], size]) => {
  const animal = ANIMALS.find((item) => item.id === id);
  const name = animal.name.replace(/^Con /, "");
  const label = name.charAt(0).toLocaleUpperCase("vi") + name.slice(1);
  return `<button type="button" class="nature-animal" data-animal="${id}" aria-label="Nghe tiếng ${name}"
      style="--x:${x}%;--y:${y}%;--portrait-x:${px}%;--portrait-y:${py}%;--scale:${size}">
      <span class="nature-creature" aria-hidden="true">${animal.svg()}</span>
      <span class="nature-name">${label}</span>
    </button>`;
}).join("");

const buffers = new Map();
let playback = null;

export function show() {
  screen.hidden = false;
  document.body.style.overflow = "hidden";
}

export function leave() {
  stopCall();
  screen.hidden = true;
  document.body.style.overflow = "";
}

$("#music-home-btn").addEventListener("click", () => back(""));
bindSoundButton($("#music-sound"));
onSoundOff(stopCall);
document.addEventListener("visibilitychange", () => { if (document.hidden) stopCall(); });

function loadCall(context, id) {
  if (!buffers.has(id)) {
    const promise = fetch(`assets/nature/${id}.mp3`).then((response) => {
      if (!response.ok) throw new Error(`Animal sound: ${response.status}`);
      return response.arrayBuffer();
    }).then((bytes) => context.decodeAudioData(bytes)).catch((error) => {
      buffers.delete(id);
      throw error;
    });
    buffers.set(id, promise);
  }
  return buffers.get(id);
}

function stopCall() {
  if (!playback) return;
  const { button, source } = playback;
  playback = null;
  button.classList.remove("calling");
  if (source) source.stop();
}

async function playCall(button) {
  stopCall();
  button.classList.remove("reacting");
  void button.offsetWidth;
  button.classList.add("reacting");
  if (!soundOn()) return;
  unlockAudio();
  stopSpeaking();
  const context = audioContext();
  if (!context) return;

  const request = { button, source: null };
  playback = request;
  try {
    const buffer = await loadCall(context, button.dataset.animal);
    if (playback !== request) return;

    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    gain.gain.value = 0.75;
    source.connect(gain);
    gain.connect(context.destination);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (playback === request) {
        playback = null;
        button.classList.remove("calling");
      }
    };
    source.start();
    request.source = source;
    button.classList.add("calling");
  } catch {
    if (playback === request) playback = null;
  }
}

meadow.addEventListener("click", (event) => {
  const button = event.target.closest("[data-animal]");
  if (button) playCall(button);
});
meadow.addEventListener("animationend", (event) => {
  if (event.animationName === "nature-hop") event.target.closest("[data-animal]").classList.remove("reacting");
});
