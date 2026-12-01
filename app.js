// Thế Giới Của Bé — app shell: shared buttons, the router and offline support.
// Each zone (ngôi nhà) lives in src/zones/<name>/ and is loaded the first time it is visited.
import { $, bindFullscreenButton } from "./src/shared/dom.js";
import { bindSoundButton } from "./src/shared/sound.js";
import { praiseOpen, hidePraise } from "./src/shared/praise.js";
import { registerZone, startRouter, onRoute, currentPath, back } from "./src/router.js";

registerZone("", () => import("./src/zones/hub/hub.js"));
registerZone("ve", () => import("./src/zones/ve/ve.js"));
registerZone("ve-tu-do", () => import("./src/zones/ve-tu-do/ve-tu-do.js"));
registerZone("ghep-hinh", () => import("./src/zones/ghep-hinh/ghep-hinh.js"));
registerZone("nhan-biet", () => import("./src/zones/nhan-biet/nhan-biet.js"));
registerZone("am-nhac", () => import("./src/zones/am-nhac/am-nhac.js"));
registerZone("hoc-tap", () => import("./src/zones/hoc-tap/hoc-tap.js"));

for (const id of ["#world-sound", "#home-sound", "#sound-btn"]) bindSoundButton($(id));
for (const id of ["#world-fullscreen", "#fullscreen-btn"]) bindFullscreenButton($(id));

// Esc closes the praise card, otherwise goes up one screen (like the Home button).
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const path = currentPath();
  if (praiseOpen()) hidePraise();
  else if (path.length) back(path.slice(0, -1).join("/"));
});

startRouter("");

// Offline + install support. Skipped on localhost so development always sees fresh files.
if ("serviceWorker" in navigator && (location.hostname !== "localhost" || location.search.includes("sw=1"))) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  // A new version took over: reload to use it, but never in the middle of a game
  // Wait at a picker or the home screen so a reload doesn't interrupt an activity.
  const resting = (path) => path.length <= 1 && !["ve-tu-do", "hoc-tap"].includes(path[0]);
  let reloadPending = false;
  onRoute((path) => { if (reloadPending && resting(path)) location.reload(); });
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return;
    if (resting(currentPath())) location.reload(); else reloadPending = true;
  });
}
