// The native source disclosure works without scripts. Decisions stay on this page.
for (const exhibit of document.querySelectorAll("[data-kf-source]")) {
  const review = exhibit.querySelector(".kf-review");
  const choices = review.querySelectorAll("[data-kf-choice]");
  const clear = review.querySelector(".kf-clear");
  const status = review.querySelector(".kf-status");
  const pending = status.textContent;
  function choose(value) {
    for (const button of choices) button.hidden = Boolean(value);
    clear.hidden = !value;
    status.textContent = value ? status.dataset[value] : pending;
    (value ? clear : choices[0]).focus({preventScroll:true});
  }
  for (const button of choices) button.addEventListener("click", () => choose(button.dataset.kfChoice));
  clear.addEventListener("click", () => choose(""));
  review.hidden = false;
}
