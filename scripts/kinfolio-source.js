// Native details exposes the full source even when JavaScript or dialogs are unavailable.
function enableSourceReview(exhibit) {
  if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) return;

  const fallback = exhibit.querySelector(".kf-fallback");
  const summary = fallback.querySelector("summary");
  const sourceKey = summary.querySelector(".kf-key");
  const action = summary.querySelector(".kf-action");
  const label = action.querySelector(".kf-trigger-label");
  const originalLabel = label.textContent;
  const status = exhibit.querySelector(".kf-status");
  const pending = status.textContent;
  const description = exhibit.querySelector("#kf-art-desc");
  const originalDescription = description.textContent;
  const panel = fallback.querySelector(".kf-panel");
  const close = panel.querySelector(".kf-close");
  const clear = panel.querySelector(".kf-clear");
  const dialog = document.createElement("dialog");
  dialog.className = "kf-dialog";
  dialog.id = "kf-source-dialog";
  dialog.setAttribute("aria-labelledby", "kf-record-title");
  dialog.setAttribute("aria-describedby", "kf-description");
  dialog.append(panel);
  exhibit.append(dialog);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "kf-action";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-controls", dialog.id);
  button.append(...action.childNodes);
  const toolbar = document.createElement("div");
  toolbar.className = "kf-toolbar";
  toolbar.append(sourceKey, button);
  fallback.replaceWith(toolbar);
  close.hidden = false;
  panel.querySelector(".kf-review").hidden = false;

  button.addEventListener("click", () => {
    clear.hidden = !exhibit.dataset.review;
    dialog.showModal();
    close.focus();
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => button.focus());

  function choose(value) {
    exhibit.dataset.review = value;
    status.textContent = value ? status.dataset[value] : pending;
    description.textContent = value ? originalDescription + " " + status.textContent : originalDescription;
    label.textContent = value ? label.dataset.reopen : originalLabel;
    dialog.close();
  }
  panel.querySelectorAll("[data-kf-choice]").forEach(choice => {
    choice.addEventListener("click", () => choose(choice.dataset.kfChoice));
  });
  clear.addEventListener("click", () => choose(""));
}

document.querySelectorAll("[data-kf-source]").forEach(enableSourceReview);
