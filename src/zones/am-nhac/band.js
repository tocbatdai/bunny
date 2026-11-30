import { $ } from "../../shared/dom.js";
import { audioContext, bindSoundButton, soundOn, unlockAudio } from "../../shared/sound.js";
import { back } from "../../router.js";
import { ANIMALS } from "../nhan-biet/animals.js";

const performers = [
  { id: "voi", name: "Voi", instrument: "Trống trầm", icon: "🥁", color: "#d8ccff", play: kick },
  { id: "khi", name: "Khỉ", instrument: "Trống nhỏ", icon: "🪘", color: "#ffdcad", play: handDrum },
  { id: "vit", name: "Vịt", instrument: "Maracas", icon: "🪇", color: "#fff0a9", play: shaker },
  { id: "vet", name: "Vẹt", instrument: "Chuông", icon: "🔔", color: "#c6f2dd", play: bell },
].map((performer) => ({ ...performer, art: ANIMALS.find((animal) => animal.id === performer.id).svg() }));

export const bandMenuArt = `<div class="band-menu-art" aria-hidden="true">${performers.map(({ art }) => art).join("")}</div>`;

const screen = $("#band"), stage = $("#band-stage"), beatButton = $("#band-beat"), soundButton = $("#band-sound");
stage.innerHTML = performers.map(({ art, name, instrument, icon, color }, i) => `
  <button class="band-pad" type="button" data-performer="${i}" style="--pad-color:${color}" aria-label="${name} – ${instrument}">
    <span class="band-pad-art" aria-hidden="true">${art}<span class="band-instrument">${icon}</span></span>
    <span class="band-pad-name">${name}</span>
  </button>`).join("");

let beatEnabled = false, beatOutput = null, hitOutput = null, beatTimer;

export function showBand() {
  screen.hidden = false;
  document.body.style.overflow = "hidden";
}

export function hideBand() {
  if (screen.hidden) return;
  setBeat(false);
  stopHits();
  screen.hidden = true;
  document.body.style.overflow = "";
}

$("#band-back").addEventListener("click", () => back("am-nhac"));
bindSoundButton(soundButton);
soundButton.addEventListener("click", () => {
  if (soundOn()) startBeat();
  else { stopBeat(); stopHits(); }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { stopBeat(); stopHits(); }
  else startBeat();
});

function playPad(button) {
  button.classList.remove("playing");
  void button.offsetWidth;
  button.classList.add("playing");
  if (!soundOn()) return;

  unlockAudio();
  const context = audioContext();
  if (!context) return;
  if (!hitOutput) hitOutput = createOutput(context, 0.8);
  performers[Number(button.dataset.performer)].play(context, hitOutput, context.currentTime);
}

stage.addEventListener("pointerdown", (event) => {
  const button = event.target.closest(".band-pad");
  if (button && event.button === 0) playPad(button);
});
stage.addEventListener("click", (event) => {
  const button = event.target.closest(".band-pad");
  if (button && event.detail === 0) playPad(button); // keyboard and assistive technology
});
stage.addEventListener("animationend", (event) => {
  if (event.animationName === "band-flash" || event.animationName === "band-jump") {
    event.target.closest(".band-pad").classList.remove("playing");
  }
});

function createOutput(context, level) {
  const output = context.createGain();
  output.gain.value = level;
  output.connect(context.destination);
  return output;
}

function stopHits() {
  if (hitOutput) hitOutput.disconnect();
  hitOutput = null;
}

function setBeat(enabled) {
  beatEnabled = enabled;
  beatButton.setAttribute("aria-pressed", String(enabled));
  if (enabled) startBeat();
  else stopBeat();
}

beatButton.addEventListener("click", () => {
  if (!beatEnabled) unlockAudio();
  setBeat(!beatEnabled);
});

function stopBeat() {
  clearTimeout(beatTimer);
  if (beatOutput) beatOutput.disconnect();
  beatOutput = null;
}

function startBeat() {
  if (screen.hidden || document.hidden || !beatEnabled || !soundOn() || beatOutput) return;
  const context = audioContext();
  if (!context) return;

  const output = beatOutput = createOutput(context, 0.32);
  const eighthNote = 60 / 108 / 2;
  let step = 0, next = context.currentTime + 0.02;
  // Schedule against the audio clock so that timer jitter stays out of the rhythm.
  function schedule() {
    const now = context.currentTime;
    if (next < now) next = now + 0.02;
    while (next < now + 0.09) {
      if (step === 0 || step === 4 || step === 7) kick(context, output, next, step === 7 ? 0.55 : 1);
      if (step === 2 || step === 6) handDrum(context, output, next);
      noiseHit(context, output, next, 5400, 0.05, step % 2 ? 0.13 : 0.065);
      step = (step + 1) % 8;
      next += eighthNote;
    }
    beatTimer = setTimeout(schedule, 40);
  }
  schedule();
}

/* The four instruments are synthesized locally, using the same audio context as the piano. */
function envelope(context, output, start, duration, volume) {
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  gain.connect(output);
  return gain;
}

function strike(context, output, start, from, to, duration, volume) {
  const oscillator = context.createOscillator();
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + Math.min(duration, 0.11));
  oscillator.connect(envelope(context, output, start, duration, volume));
  oscillator.start(start);
  oscillator.stop(start + duration);
}

let noise;
function noiseHit(context, output, start, frequency, duration, volume) {
  if (!noise) {
    noise = context.createBuffer(1, Math.ceil(context.sampleRate * 0.22), context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  source.buffer = noise;
  source.connect(filter);
  filter.connect(envelope(context, output, start, duration, volume));
  source.start(start, 0, duration);
}

function kick(context, output, start, strength = 1) {
  strike(context, output, start, 175, 63, 0.26, 0.42 * strength);
  strike(context, output, start, 290, 109, 0.10, 0.16 * strength);
}

function handDrum(context, output, start) {
  strike(context, output, start, 305, 172, 0.16, 0.25);
  noiseHit(context, output, start, 1550, 0.105, 0.28);
}

function shaker(context, output, start) {
  noiseHit(context, output, start, 4300, 0.075, 0.38);
  noiseHit(context, output, start + 0.065, 5700, 0.1, 0.32);
}

function bell(context, output, start) {
  strike(context, output, start, 784, 784, 0.5, 0.17);
  strike(context, output, start, 1572, 1572, 0.34, 0.085);
  strike(context, output, start, 2250, 2250, 0.19, 0.05);
}
