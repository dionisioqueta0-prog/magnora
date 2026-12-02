const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#quote-form");
form?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent("Pedido de cotação - MAGNORA");
  const body = encodeURIComponent(
    "PEDIDO DE COTAÇÃO - MAGNORA\n\n" +
    "Nome: " + data.get("name") + "\n" +
    "Empresa: " + (data.get("company") || "Não indicada") + "\n" +
    "E-mail: " + data.get("email") + "\n" +
    "Telefone: " + data.get("phone") + "\n\n" +
    "Necessidade:\n" + data.get("message")
  );
  const status = document.querySelector(".form-status");
  status.textContent = "O pedido está preenchido. Para activar o envio automático, falta configurar o e-mail oficial da MAGNORA.";
  // O destino não é inventado: será definido depois de confirmado pelo responsável.
  form.dataset.emailSubject = subject;
  form.dataset.emailBody = body;
});
