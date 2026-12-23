// Runs the .swf named in <div id="game" data-swf="..."> with the self-hosted Ruffle.
window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
  letterbox: "on",
  // 33MHz asks Flash not to scale it, which would crop it on small screens.
  scale: "showAll",
  forceScale: true,
  // Show the game straight away. Browsers block sound until the first click,
  // and Ruffle turns it on then, so no overlay is needed.
  autoplay: "on",
  unmuteOverlay: "hidden",
};

window.addEventListener("load", () => {
  const box = document.getElementById("game");
  if (!window.RufflePlayer.newest) {
    box.textContent = "The game player could not be loaded. Please refresh the page.";
    return;
  }
  const player = window.RufflePlayer.newest().createPlayer();
  box.replaceChildren(player);
  player.ruffle().load({ url: box.dataset.swf });
});
