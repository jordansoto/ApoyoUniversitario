const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const form = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const year = document.querySelector("#year");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("is-open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("is-open"));
  });
}

if (form && formMessage) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const nombre = String(formData.get("nombre") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const mensaje = String(formData.get("mensaje") || "").trim();

    if (!nombre || !email || !mensaje) {
      formMessage.textContent = "Completa todos los campos.";
      formMessage.classList.add("is-error");
      return;
    }

    formMessage.textContent = "¡Mensaje enviado! Te responderemos pronto.";
    formMessage.classList.remove("is-error");
    form.reset();
  });
}

if (year) {
  year.textContent = String(new Date().getFullYear());
}
