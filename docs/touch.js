// On-screen controller. Each <button data-key="..."> in .pad acts as a keyboard key.
// Supports several fingers at once, and sliding from one button to another.
window.addEventListener("load", () => {
  const pad = document.querySelector(".pad");
  const MIN_HOLD = 80; // ms; the games check keys once per frame, so very short taps could be missed
  const KEY_CODES = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Space: 32 };
  const fingers = new Map(); // pointerId -> { button, since }

  function send(type, code) {
    const player = document.querySelector("#game ruffle-player");
    if (!player) return;
    if (type === "keydown") player.focus({ preventScroll: true });
    player.dispatchEvent(new KeyboardEvent(type, {
      code,
      key: code === "Space" ? " " : code,
      keyCode: KEY_CODES[code],
      which: KEY_CODES[code],
      bubbles: true,
      composed: true,
      cancelable: true,
    }));
  }

  const isHeld = (button) => [...fingers.values()].some((f) => f.button === button);

  function press(id, button) {
    const alreadyHeld = isHeld(button);
    fingers.set(id, { button, since: performance.now() });
    button.classList.add("pressed");
    if (!alreadyHeld) send("keydown", button.dataset.key);
  }

  function release(id) {
    const finger = fingers.get(id);
    if (!finger) return;
    fingers.delete(id);
    const { button, since } = finger;
    setTimeout(() => {
      if (isHeld(button)) return;
      button.classList.remove("pressed");
      send("keyup", button.dataset.key);
    }, Math.max(0, MIN_HOLD - (performance.now() - since)));
  }

  pad.addEventListener("pointerdown", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    e.preventDefault(); // keep keyboard focus on the game
    press(e.pointerId, button);
  });

  window.addEventListener("pointermove", (e) => {
    const finger = fingers.get(e.pointerId);
    if (!finger) return;
    const button = document.elementFromPoint(e.clientX, e.clientY)?.closest(".pad button");
    if (button && button !== finger.button) {
      release(e.pointerId);
      press(e.pointerId, button);
    }
  });

  window.addEventListener("pointerup", (e) => release(e.pointerId));
  window.addEventListener("pointercancel", (e) => release(e.pointerId));
  const releaseAll = () => [...fingers.keys()].forEach(release);
  window.addEventListener("blur", releaseAll);
  document.addEventListener("visibilitychange", releaseAll);
  pad.addEventListener("mousedown", (e) => e.preventDefault());
  pad.addEventListener("contextmenu", (e) => e.preventDefault());
});
