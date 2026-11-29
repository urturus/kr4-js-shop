(() => {
  const featured = document.querySelector("[data-featured]");
  if (featured) featured.append(...products.slice(0, 3).map(productCard));
  const list = document.querySelector("#product-list");
  if (!list) return;
  const filters = document.querySelector("#filters");
  const search = document.querySelector("#search"),
    category = document.querySelector("#category"),
    sort = document.querySelector("#sort");
  const available = document.querySelector("#available"),
    favorites = document.querySelector("#favorites");
  const pagination = document.querySelector("#pagination");
  let page = 1;
  const pageSize = 6;
  function render() {
    const query = search.value.trim().toLocaleLowerCase("ru-RU");
    let result = products.filter(
      (p) =>
        p.title.toLocaleLowerCase("ru-RU").includes(query) &&
        (!category.value || p.category === category.value) &&
        (!available.checked || p.isAvailable) &&
        (!favorites.checked || ShopStore.favorites.includes(p.id)),
    );
    result = [...result];
    if (sort.value === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sort.value === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sort.value === "title")
      result.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    const pages = Math.ceil(result.length / pageSize);
    page = Math.min(page, Math.max(pages, 1));
    list.replaceChildren(
      ...result.slice((page - 1) * pageSize, page * pageSize).map(productCard),
    );
    document.querySelector("#result-count").textContent =
      "Найдено товаров: " + result.length;
    document.querySelector("#empty-state").hidden = result.length !== 0;
    pagination.replaceChildren();
    for (let i = 1; i <= pages; i++) {
      const button = element("button", "button button--secondary", String(i));
      button.type = "button";
      button.dataset.page = i;
      button.setAttribute("aria-label", "Страница " + i);
      if (i === page) button.setAttribute("aria-current", "page");
      pagination.append(button);
    }
  }
  filters.addEventListener("submit", (event) => event.preventDefault());
  filters.addEventListener("input", () => {
    page = 1;
    render();
  });
  filters.addEventListener("change", () => {
    page = 1;
    render();
  });
  // reset срабатывает до сброса браузером значений контролов.
  filters.addEventListener("reset", () => {
    setTimeout(() => {
      page = 1;
      render();
    }, 0);
  });
  document
    .querySelector("#reset-empty")
    .addEventListener("click", () => filters.reset());
  pagination.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (button) {
      page = Number(button.dataset.page);
      render();
      pagination.querySelector("[aria-current]")?.focus();
    }
  });
  document.addEventListener("shop:favorites", () => {
    if (favorites.checked) render();
  });
  render();
})();
