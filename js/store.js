// Состояние хранит только известные id и количество. Цены берутся из data.js.
const ShopStore = (() => {
  const key = "shopproject-kr4-v1";
  let state = { cart: [], favorites: [], theme: "light", promo: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && typeof saved === "object") {
      const seen = new Set();
      state.cart = (Array.isArray(saved.cart) ? saved.cart : [])
        .filter((item) => {
          if (
            !item ||
            !Number.isInteger(item.id) ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1 ||
            item.quantity > 99 ||
            seen.has(item.id) ||
            !products.some((p) => p.id === item.id && p.isAvailable)
          )
            return false;
          seen.add(item.id);
          return true;
        })
        .map(({ id, quantity }) => ({ id, quantity }));
      state.favorites = [
        ...new Set(Array.isArray(saved.favorites) ? saved.favorites : []),
      ].filter((id) => products.some((p) => p.id === id));
      state.theme = saved.theme === "dark" ? "dark" : "light";
      state.promo = saved.promo === "START10" ? "START10" : "";
    }
  } catch {
    /* Повреждённое или недоступное хранилище не ломает магазин. */
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      document.querySelector("#notification").textContent =
        "Хранилище недоступно. Изменения сохраняются только до закрытия страницы.";
    }
    document.dispatchEvent(new CustomEvent("shop:change"));
  }
  return {
    get cart() {
      return state.cart.map((item) => ({ ...item }));
    },
    get favorites() {
      return [...state.favorites];
    },
    get theme() {
      return state.theme;
    },
    get promo() {
      return state.promo;
    },
    add(id) {
      const product = products.find((p) => p.id === id && p.isAvailable);
      if (!product) return false;
      const item = state.cart.find((p) => p.id === id);
      if (item && item.quantity >= 99) return false;
      if (item) item.quantity++;
      else state.cart.push({ id, quantity: 1 });
      save();
      return true;
    },
    change(id, delta) {
      const item = state.cart.find((p) => p.id === id);
      if (!item) return;
      item.quantity = Math.min(99, item.quantity + delta);
      state.cart = state.cart.filter((p) => p.quantity > 0);
      save();
    },
    remove(id) {
      state.cart = state.cart.filter((p) => p.id !== id);
      save();
    },
    favorite(id) {
      if (!products.some((p) => p.id === id)) return;
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter((i) => i !== id)
        : [...state.favorites, id];
      save();
    },
    setTheme(theme) {
      state.theme = theme === "dark" ? "dark" : "light";
      save();
    },
    setPromo(code) {
      state.promo = code === "START10" ? code : "";
      save();
    },
    subtotal() {
      return state.cart.reduce(
        (sum, item) =>
          sum + products.find((p) => p.id === item.id).price * item.quantity,
        0,
      );
    },
    discount() {
      return state.promo === "START10" ? Math.round(this.subtotal() * 0.1) : 0;
    },
    total() {
      return this.subtotal() - this.discount();
    },
  };
})();
