(() => {
  const target = document.querySelector("#product-detail");
  if (!target) return;
  const param = new URLSearchParams(location.search).get("id");
  const product = products.find(
    (p) => p.id === (param === null ? 1 : Number(param)),
  );
  target.replaceChildren();
  if (!product) {
    target.append(
      element("h1", "", "Товар не найден"),
      element("p", "", "Проверьте ссылку или выберите товар в каталоге."),
    );
    const link = element("a", "button", "Открыть каталог");
    link.href = "catalog.html";
    target.append(link);
    return;
  }
  document.title = product.title + " — ShopProject";
  const section = element("section", "product-detail"),
    image = element("img");
  image.src = product.image.replace("480", "960");
  image.alt = product.title;
  image.width = 960;
  image.height = 720;
  const info = element("div");
  info.append(
    element(
      "span",
      "badge",
      product.isAvailable ? "В наличии" : "Скоро в продаже",
    ),
    element("h1", "", product.title),
    element("p", "", product.description),
    element("p", "price", money(product.price)),
  );
  const actions = element("div", "actions");
  const add = element(
    "button",
    "button",
    product.isAvailable ? "В корзину" : "Нет в наличии",
  );
  add.type = "button";
  add.dataset.add = product.id;
  add.disabled = !product.isAvailable;
  const quick = element(
    "button",
    "order-button button--secondary",
    "Быстрый заказ",
  );
  quick.type = "button";
  quick.dataset.product = product.title;
  quick.disabled = !product.isAvailable;
  actions.append(add, quick);
  info.append(actions);
  section.append(image, info);
  target.append(section);
  const details = element("section", "section");
  details.append(element("h2", "", "Характеристики"));
  const table = element("table", "product-table");
  table.append(element("caption", "", "Сведения о " + product.title));
  const body = element("tbody");
  for (const [name, value] of [
    ["Категория", categoryNames[product.category]],
    ["Артикул", "SP-" + String(product.id).padStart(3, "0")],
    ["Оценка модели", product.rating + " / 5"],
    ["Наличие", product.isAvailable ? "В наличии" : "Ожидаем поступление"],
    ["Цена", money(product.price)],
  ]) {
    const row = element("tr");
    const th = element("th", "", name);
    th.scope = "row";
    row.append(th, element("td", "", value));
    body.append(row);
  }
  table.append(body);
  details.append(table);
  target.append(details);
})();
