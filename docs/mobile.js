// Mobile mode: the game and its buttons fill the screen, turned sideways where the browser allows it.
window.addEventListener("load", () => {
  const stage = document.querySelector(".stage");
  const setMode = (on) => {
    stage.classList.toggle("mobile-mode", on);
    document.body.classList.toggle("no-scroll", on);
  };

  document.querySelector(".enter-mobile").addEventListener("click", async () => {
    setMode(true);
    // Without full screen or rotation support (e.g. iPhone), the game still fills the page.
    try {
      await stage.requestFullscreen({ navigationUI: "hide" });
      await screen.orientation.lock("landscape");
    } catch (e) {
      console.info("Full screen or rotation is not available:", e?.message);
    }
  });

  document.querySelector(".exit-mobile").addEventListener("click", () => {
    setMode(false);
    if (document.fullscreenElement) document.exitFullscreen(); // also releases the rotation
  });

  // Android's back gesture leaves full screen without pressing our button
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) setMode(false);
  });
});
