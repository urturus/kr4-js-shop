// Данные всегда выводятся как текст, без HTML-интерполяции.
const money = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
function element(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.classList.add(...className.split(" "));
  if (text !== "") node.textContent = text;
  return node;
}
let notificationTimer;
function notify(text) {
  clearTimeout(notificationTimer);
  document.querySelector("#notification").textContent = text;
  notificationTimer = setTimeout(() => {
    document.querySelector("#notification").textContent = "";
  }, 4000);
}
function productCard(product) {
  const card = element("article", "product-card");
  card.dataset.id = product.id;
  const image = element("img");
  image.src = product.image;
  image.alt = product.title;
  image.width = 480;
  image.height = 360;
  image.loading = "lazy";
  const body = element("div", "product-card__body");
  body.append(
    element("span", "eyebrow", categoryNames[product.category]),
    element("h3", "", product.title),
    element("p", "", product.description),
    element(
      "span",
      "badge",
      product.isAvailable ? "В наличии" : "Скоро в продаже",
    ),
    element("p", "small", "Оценка модели: " + product.rating + " / 5"),
    element("p", "price", money(product.price)),
  );
  const actions = element("div", "actions");
  const details = element("a", "button button--secondary", "Подробнее");
  details.href = "product.html?id=" + product.id;
  details.setAttribute("aria-label", "Подробнее о " + product.title);
  const add = element(
    "button",
    "button",
    product.isAvailable ? "В корзину" : "Нет в наличии",
  );
  add.type = "button";
  add.dataset.add = product.id;
  add.disabled = !product.isAvailable;
  add.setAttribute("aria-label", "В корзину: " + product.title);
  const favorite = element(
    "button",
    "button button--secondary favorite",
    ShopStore.favorites.includes(product.id) ? "В избранном" : "В избранное",
  );
  favorite.type = "button";
  favorite.dataset.favorite = product.id;
  favorite.setAttribute("aria-label", "Избранное: " + product.title);
  favorite.setAttribute(
    "aria-pressed",
    String(ShopStore.favorites.includes(product.id)),
  );
  actions.append(details, add, favorite);
  body.append(actions);
  card.append(image, body);
  return card;
}
document.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  if (add)
    notify(
      ShopStore.add(Number(add.dataset.add))
        ? "Товар добавлен в корзину."
        : "Достигнут предел: 99 единиц товара.",
    );
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    ShopStore.favorite(Number(favorite.dataset.favorite));
    const active = ShopStore.favorites.includes(
      Number(favorite.dataset.favorite),
    );
    favorite.setAttribute("aria-pressed", String(active));
    favorite.textContent = active ? "В избранном" : "В избранное";
    document.dispatchEvent(new CustomEvent("shop:favorites"));
  }
});
