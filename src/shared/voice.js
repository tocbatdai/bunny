// Use bundled speech for the lines whose pronunciation differs across system voices.
import { audioContext, onSoundOff, soundOn } from "./sound.js";
import { speechClips } from "./voice-clips.js";
import { learningClips } from "./learning-clips.js";

const VIETNAMESE_LOCALE = "vi-VN";
const recordings = [
  { url: "assets/voice/be.m4a", clips: speechClips },
  { url: "assets/voice/dem-so-vi.wav", clips: learningClips },
];
const clipBuffers = new Map();
let viVoice = null, speaking = null;
let clipSource, speechRequest = 0;
function findVietnameseVoice() {
  if (!("speechSynthesis" in window)) return null;
  const locale = (v) => (v.lang || "").replace(/_/g, "-").toLowerCase();
  const score = (v) =>
    (v.localService ? 8 : 0) + (locale(v) === "vi-vn" ? 4 : 0) +
    (/premium|enhanced|natural/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
  const vi = speechSynthesis.getVoices().filter((v) => /^vi(-|$)/.test(locale(v)));
  viVoice = vi.sort((a, b) => score(b) - score(a))[0] || null;
  return viVoice;
}
if ("speechSynthesis" in window) {
  findVietnameseVoice();   // voices load asynchronously in Chrome/Edge
  try { speechSynthesis.addEventListener("voiceschanged", findVietnameseVoice); } catch { speechSynthesis.onvoiceschanged = findVietnameseVoice; }
}

async function playClip(url, [offset, duration], request) {
  try {
    const context = audioContext();
    if (!context) return;
    if (!clipBuffers.has(url)) {
      const promise = fetch(url).then((response) => {
        if (!response.ok) throw new Error(`Speech audio: ${response.status}`);
        return response.arrayBuffer();
      }).then((bytes) => context.decodeAudioData(bytes)).catch((error) => {
        clipBuffers.delete(url);
        throw error;
      });
      clipBuffers.set(url, promise);
    }
    const buffer = await clipBuffers.get(url);
    if (request !== speechRequest || !soundOn()) return;

    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    await new Promise((resolve) => {
      source.onended = () => {
        source.disconnect();
        if (clipSource === source) clipSource = null;
        resolve();
      };
      source.start(0, offset, duration);
      clipSource = source;
    });
  } catch {}
}

export function sayVietnamese(text) {
  if (!soundOn()) return;
  stopSpeaking();
  for (const { url, clips } of recordings) {
    const clip = clips.get(text);
    if (clip) return playClip(url, clip, speechRequest);
  }

  const voice = viVoice || findVietnameseVoice();
  if (!voice) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = VIETNAMESE_LOCALE;
    u.rate = 0.9;
    u.pitch = 1;
    speaking = u;   // keep a reference: Chrome can drop an utterance that gets garbage-collected
    u.onend = u.onerror = () => { if (speaking === u) speaking = null; };
    // Chrome sometimes ignores speak() called right after cancel(), so give it a moment.
    setTimeout(() => { if (speaking === u) speechSynthesis.speak(u); }, 60);
  } catch {}
}

export function stopSpeaking() {
  speechRequest++;
  if (clipSource) {
    clipSource.stop();
    clipSource = null;
  }
  speaking = null;
  try { speechSynthesis.cancel(); } catch {}
}

onSoundOff(stopSpeaking);
