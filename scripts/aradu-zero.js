// Keep both controls as ordinary links when scripts or dialogs are unavailable.
(() => {
  const player = document.querySelector("#gameplay video");
  const watch = document.querySelector('.az-watch[href="#gameplay"]');
  if (watch && player) {
    watch.addEventListener("click", event => {
      if (event.altKey || event.shiftKey || event.metaKey || event.ctrlKey || event.button !== 0) return;
      player.focus({ preventScroll: true });
      player.play().catch(() => player.focus());
    });
  }

  const trigger = document.querySelector("#aradu-zero .az-reel");
  const template = document.querySelector("#az-player");
  if (!trigger || !template || !window.HTMLDialogElement?.prototype.showModal) return;
  const dialog = document.importNode(template.content.querySelector("dialog"), true);
  const video = dialog.querySelector("video");
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", event => {
    if (event.altKey || event.shiftKey || event.metaKey || event.ctrlKey || event.button !== 0) return;
    event.preventDefault();
    if (!dialog.isConnected) {
      template.after(dialog);
      video.load();
    }
    dialog.showModal();
    video.play().catch(() => video.focus());
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    trigger.focus({ preventScroll: true });
  });
})();
