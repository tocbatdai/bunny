import { COLORS } from "../../pages.js";
import { $, store } from "../../shared/dom.js";
import { back } from "../../router.js";

const SAVE_KEY = "free-drawing";
const INKS = [0, 1, 2, 3, 5, 6, 7, 11];
const ERASER = 10;
const BRUSH_WIDTH = 18;

const screen = $("#free-draw");
const stage = $("#free-stage");
const canvas = $("#free-canvas");
const context = canvas.getContext("2d", { alpha: false });
const palette = $("#free-palette");
const undoButton = $("#free-undo");
const newButton = $("#free-new");

let paper = store.get(SAVE_KEY, null);
if (!(paper?.width > 0 && paper.height > 0 && Array.isArray(paper.strokes) && paper.strokes.length)) paper = null;
let clearedPaper = null;
let active = null;
let color = 5;

function savePaper() {
  if (paper) store.set(SAVE_KEY, paper);
  else store.del(SAVE_KEY);
}

function updateButtons() {
  undoButton.disabled = !paper && !clearedPaper;
  newButton.disabled = !paper;
}

function drawStroke({ ink, points }, first = 0) {
  const [hex] = COLORS[ink];
  const width = ink === ERASER ? BRUSH_WIDTH * 2 : BRUSH_WIDTH;
  context.beginPath();
  if (points.length === 2) {
    context.fillStyle = hex;
    context.arc(points[0], points[1], width / 2, 0, Math.PI * 2);
    context.fill();
    return;
  }
  context.strokeStyle = hex;
  context.lineWidth = width;
  context.moveTo(points[first], points[first + 1]);
  for (let i = first + 2; i < points.length; i += 2) context.lineTo(points[i], points[i + 1]);
  context.stroke();
}

function layout() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  finishStroke();

  // Fit the same paper when the screen rotates. An empty paper fills the space.
  const { width, height } = paper || { width: w, height: h };
  const scale = Math.min(w / width, h / height);
  const viewW = Math.round(width * scale), viewH = Math.round(height * scale);
  const resolution = Math.min(window.devicePixelRatio || 1, 2);
  canvas.style.width = viewW + "px";
  canvas.style.height = viewH + "px";
  const pixelsW = Math.round(viewW * resolution), pixelsH = Math.round(viewH * resolution);
  if (canvas.width !== pixelsW || canvas.height !== pixelsH) {
    canvas.width = pixelsW;
    canvas.height = pixelsH;
  }
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  context.fillStyle = "#fff";
  context.fillRect(0, 0, width, height);
  context.lineJoin = context.lineCap = "round";
  if (paper) for (const stroke of paper.strokes) drawStroke(stroke);
  updateButtons();
}

function pointAt(event, bounds) {
  const x = (event.clientX - bounds.left) * paper.width / bounds.width;
  const y = (event.clientY - bounds.top) * paper.height / bounds.height;
  return [
    Math.round(Math.max(0, Math.min(paper.width, x))),
    Math.round(Math.max(0, Math.min(paper.height, y))),
  ];
}

canvas.addEventListener("pointerdown", (event) => {
  if (active || !event.isPrimary || event.button !== 0) return;
  const bounds = canvas.getBoundingClientRect();
  paper ||= { width: canvas.clientWidth, height: canvas.clientHeight, strokes: [] };
  const stroke = { ink: color, points: pointAt(event, bounds) };
  paper.strokes.push(stroke);
  active = { id: event.pointerId, bounds, stroke };
  canvas.setPointerCapture(event.pointerId);
  drawStroke(stroke);
  updateButtons();
});

function extendStroke(event) {
  const { bounds, stroke } = active, { points } = stroke;
  const [x, y] = pointAt(event, bounds);
  if (x === points[points.length - 2] && y === points[points.length - 1]) return;
  points.push(x, y);
  drawStroke(stroke, points.length - 4);
}

canvas.addEventListener("pointermove", (event) => {
  if (event.pointerId !== active?.id) return;
  const samples = event.getCoalescedEvents?.();
  for (const sample of samples?.length ? samples : [event]) extendStroke(sample);
});

function finishStroke() {
  if (!active) return;
  const id = active.id;
  active = null;
  if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  savePaper();
}

canvas.addEventListener("pointerup", (event) => {
  if (event.pointerId !== active?.id) return;
  extendStroke(event);
  finishStroke();
});
for (const type of ["pointercancel", "lostpointercapture"]) {
  canvas.addEventListener(type, (event) => {
    if (event.pointerId === active?.id) finishStroke();
  });
}
window.addEventListener("pagehide", finishStroke);

palette.insertAdjacentHTML("afterbegin", INKS.map((ink) => {
  const [hex, name] = COLORS[ink];
  return `<button class="swatch" type="button" style="background:${hex}" data-ink="${ink}" aria-pressed="${ink === color}" aria-label="${name}"></button>`;
}).join(""));
$("#free-eraser").dataset.ink = ERASER;
palette.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ink]");
  if (!button) return;
  color = Number(button.dataset.ink);
  for (const choice of palette.querySelectorAll("[data-ink]")) {
    choice.setAttribute("aria-pressed", String(choice === button));
  }
});

undoButton.addEventListener("click", () => {
  finishStroke();
  if (paper) {
    paper.strokes.pop();
    if (!paper.strokes.length) paper = null;
  } else {
    paper = clearedPaper;
    clearedPaper = null;
  }
  savePaper();
  layout();
});

newButton.addEventListener("click", () => {
  finishStroke();
  clearedPaper = paper;
  paper = null;
  savePaper();
  layout();
});

$("#free-home").addEventListener("click", () => back(""));

// Some browsers omit a click on the first tap after a drag.
for (const bar of [screen.querySelector(".paint-bar"), palette]) {
  bar.addEventListener("touchend", (event) => {
    const button = event.target.closest("button");
    if (!button || button.disabled || event.touches.length || event.changedTouches.length !== 1) return;
    const { clientX, clientY } = event.changedTouches[0];
    if (!button.contains(document.elementFromPoint(clientX, clientY))) return;
    event.preventDefault();
    button.click();
  }, { passive: false });
}

new ResizeObserver(layout).observe(stage);

export function show() {
  screen.hidden = false;
  document.body.style.overflow = "hidden";
  layout();
}

export function leave() {
  finishStroke();
  screen.hidden = true;
  document.body.style.overflow = "";
}
