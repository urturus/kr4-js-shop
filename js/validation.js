// Клиентская проверка. Учебная заявка не отправляется по сети.
document.querySelectorAll("[data-validate]").forEach((form) => {
  const message = form.querySelector(".form-message");
  const fields = ["name", "email", "phone", "product", "agreement"];
  function clearErrors() {
    fields.forEach((name) => {
      const el = form.elements[name];
      el.removeAttribute("aria-invalid");
      document.getElementById(el.id + "-error").textContent = "";
    });
    message.textContent = "";
    message.classList.remove("error");
  }
  form.addEventListener("reset", clearErrors);
  form.addEventListener("input", () => {
    message.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();
    let first = null;
    for (const name of fields) {
      const el = form.elements[name];
      const value = el.value.trim();
      let error = "";
      if (name === "agreement" && !el.checked) error = "Подтвердите согласие.";
      else if (name !== "agreement" && !value) error = "Заполните это поле.";
      else if (name === "name" && value.length < 2)
        error = "Введите не менее двух символов.";
      else if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        error = "Введите адрес вида name@example.com.";
      else if (name === "phone" && !/^\+?[\d\s()\-]+$/.test(value))
        error = "Используйте цифры, пробелы, скобки и знак + в начале.";
      else if (
        name === "phone" &&
        (value.replace(/\D/g, "").length < 10 ||
          value.replace(/\D/g, "").length > 15)
      )
        error = "Телефон должен содержать от 10 до 15 цифр.";
      if (error) {
        el.setAttribute("aria-invalid", "true");
        document.getElementById(el.id + "-error").textContent = error;
        first ??= el;
      }
    }
    if (first) {
      message.textContent = "Проверьте отмеченные поля.";
      message.classList.add("error");
      first.focus();
      return;
    }
    const customer = form.elements.name.value.trim();
    form.reset();
    message.textContent =
      customer +
      ", заявка подготовлена. Это учебная демонстрация: данные не отправлены.";
  });
});
