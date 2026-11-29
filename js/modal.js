// Нативный dialog: фокус удерживается браузером, Escape закрывает окно.
(() => {
  const dialog = document.querySelector("#orderDialog");
  if (!dialog) return;
  let trigger = null;
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".order-button");
    if (!button) return;
    trigger = button;
    const form = dialog.querySelector("form");
    form.reset();
    const select = form.elements.product;
    const option = [...select.options].find(
      (o) => o.textContent === button.dataset.product,
    );
    if (option) select.value = option.value;
    dialog.showModal();
  });
  document
    .querySelector("#closeDialog")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const r = dialog.getBoundingClientRect();
    if (
      event.target === dialog &&
      (event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom)
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => trigger?.focus());
})();
