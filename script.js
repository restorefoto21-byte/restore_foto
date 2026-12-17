/* =====================================================
   EDITE AQUI SEUS DADOS DE CONTATO (só esta parte)
   ===================================================== */
const CONFIG = {
  whatsapp: "5579991447146",          // país + DDD + número, só números
  telefoneExibido: "(79) 99144-7146", // como aparece escrito no site
  email: "restorefoto21@gmail.com",
  instagram: "Restore_Foto",          // sem o @
  mensagemPadrao: "Olá! Vi seu site e quero solicitar uma amostra de restauração de foto."
};
/* ===================================================== */

const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

document.querySelectorAll("[data-contact]").forEach((el) => {
  const type = el.dataset.contact;
  if (type === "whatsapp") { el.href = waLink(CONFIG.mensagemPadrao); el.target = "_blank"; el.rel = "noopener"; }
  if (type === "email") el.href = `mailto:${CONFIG.email}`;
  if (type === "instagram") el.href = `https://instagram.com/${CONFIG.instagram}`;
});
document.querySelectorAll("[data-text]").forEach((el) => {
  const t = el.dataset.text;
  if (t === "phone") el.textContent = CONFIG.telefoneExibido;
  if (t === "email") el.textContent = CONFIG.email;
  if (t === "instagram") el.textContent = "@" + CONFIG.instagram;
});

const form = document.getElementById("quote-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  const err = form.querySelector(".form-error");
  if (!nome) { err.hidden = false; form.nome.focus(); return; }
  err.hidden = true;
  const texto = `Olá! Meu nome é ${nome}. Quero solicitar uma amostra de restauração. ${form.msg.value.trim()}`;
  window.open(waLink(texto), "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
