// Select a Vietnamese voice explicitly and prefer the device's voice, including on iPad.
// If there is no Vietnamese voice, leave the text and sound effects available without speech.
import { soundOn } from "./sound.js";

const VIETNAMESE_LOCALE = "vi-VN";
let viVoice = null, speaking = null;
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

export function sayVietnamese(text) {
  if (!soundOn() || !("speechSynthesis" in window)) return;
  const voice = viVoice || findVietnameseVoice(); if (!voice) return;
  try {
    speechSynthesis.cancel();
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
  speaking = null;
  try { speechSynthesis.cancel(); } catch {}
}
