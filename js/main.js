document.documentElement.classList.add("js-enabled");
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#mainNavbar");
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}
const orderForm = document.querySelector("main form[data-validate]");
if (orderForm) {
  const id = new URLSearchParams(location.search).get("product");
  if (id && [...orderForm.elements.product.options].some((o) => o.value === id))
    orderForm.elements.product.value = id;
}
// Тема и корзина восстанавливаются между страницами и после перезагрузки.
const themeButton = document.querySelector(".theme-toggle");
function syncTheme() {
  document.documentElement.dataset.theme = ShopStore.theme;
  themeButton?.setAttribute("aria-pressed", String(ShopStore.theme === "dark"));
  if (themeButton)
    themeButton.textContent =
      ShopStore.theme === "dark" ? "Светлая тема" : "Тёмная тема";
}
themeButton?.addEventListener("click", () =>
  ShopStore.setTheme(ShopStore.theme === "dark" ? "light" : "dark"),
);
document.addEventListener("shop:change", syncTheme);
syncTheme();
if (orderForm && new URLSearchParams(location.search).get("cart") === "1") {
  if (ShopStore.cart.length) {
    const option = element("option", "", "Товары из корзины");
    option.value = "cart";
    orderForm.elements.product.append(option);
    orderForm.elements.product.value = "cart";
    const summary = element("section", "section");
    summary.append(element("h2", "", "Состав заявки"));
    for (const item of ShopStore.cart) {
      const product = products.find((p) => p.id === item.id);
      summary.append(
        element(
          "p",
          "",
          product.title +
            " × " +
            item.quantity +
            " — " +
            money(product.price * item.quantity),
        ),
      );
    }
    summary.append(
      element("p", "", "Скидка: " + money(ShopStore.discount())),
      element("p", "price", "Итого: " + money(ShopStore.total())),
    );
    orderForm.before(summary);
  } else {
    const message = element(
      "p",
      "muted",
      "Корзина пуста. Выберите товар в форме или вернитесь в каталог.",
    );
    orderForm.before(message);
  }
}
