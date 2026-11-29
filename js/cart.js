(() => {
  function counter() {
    const count = ShopStore.cart.reduce((sum, item) => sum + item.quantity, 0);
    document
      .querySelectorAll("[data-cart-count]")
      .forEach((node) => (node.textContent = count));
  }
  counter();
  document.addEventListener("shop:change", counter);
  const list = document.querySelector("#cart-items");
  if (!list) return;
  function render() {
    list.replaceChildren();
    for (const item of ShopStore.cart) {
      const product = products.find((p) => p.id === item.id);
      const row = element("article", "cart-row");
      const img = element("img");
      img.src = product.image;
      img.alt = product.title;
      img.width = 100;
      img.height = 75;
      const info = element("div", "cart-row__info");
      info.append(
        element("h2", "h5", product.title),
        element("p", "", money(product.price) + " за штуку"),
      );
      const quantity = element("div", "cart-row__quantity");
      for (const [text, action, label] of [
        ["−", "minus", "Уменьшить количество"],
        [String(item.quantity), "", "Количество"],
        ["+", "plus", "Увеличить количество"],
      ]) {
        const control = element(
          action ? "button" : "span",
          action ? "button button--secondary" : "",
          text,
        );
        if (action) {
          control.type = "button";
          control.dataset.action = action;
          control.dataset.id = item.id;
          control.setAttribute("aria-label", label + ": " + product.title);
          if (action === "plus") control.disabled = item.quantity >= 99;
        }
        quantity.append(control);
      }
      const remove = element("button", "button button--secondary", "Удалить");
      remove.type = "button";
      remove.dataset.action = "remove";
      remove.dataset.id = item.id;
      remove.setAttribute("aria-label", "Удалить: " + product.title);
      row.append(
        img,
        info,
        quantity,
        element("strong", "", money(product.price * item.quantity)),
        remove,
      );
      list.append(row);
    }
    document.querySelector("#cart-empty").hidden = ShopStore.cart.length > 0;
    document.querySelector("#cart-summary").hidden =
      ShopStore.cart.length === 0;
    document.querySelector("#cart-subtotal").textContent =
      "Товары: " + money(ShopStore.subtotal());
    document.querySelector("#cart-discount").textContent =
      "Скидка: " + money(ShopStore.discount());
    document.querySelector("#cart-total").textContent = money(
      ShopStore.total(),
    );
  }
  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id),
      action = button.dataset.action;
    if (action === "remove") ShopStore.remove(id);
    else ShopStore.change(id, action === "plus" ? 1 : -1);
    const next =
      list.querySelector(
        `[data-id="${id}"][data-action="${action}"]:not(:disabled)`,
      ) || list.querySelector("button");
    next?.focus();
  });
  document.querySelector("#promo").value = ShopStore.promo;
  document.querySelector("#promo-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const code = document.querySelector("#promo").value.trim().toUpperCase();
    ShopStore.setPromo(code);
    document.querySelector("#promo-message").textContent =
      code === "START10"
        ? "Скидка 10% применена."
        : code
          ? "Промокод не найден. Скидка снята."
          : "Промокод удалён.";
  });
  document.addEventListener("shop:change", render);
  render();
})();
