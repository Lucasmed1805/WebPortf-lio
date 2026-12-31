// EDITE AQUI seus links (deixe "" no que ainda não tiver)
const email = "lucas.med1805@gmail.com";
const whatsapp = "5581974008092";
const links = {
  ".insta": "https://www.instagram.com/m.edeiiros",
  ".zap": "https://wa.me/" + whatsapp,
  ".mail": "mailto:" + email,
  ".git": "https://github.com/Lucasmed1805",   // link do seu GitHub
  ".link": "https://www.linkedin.com/feed/",  // link do seu LinkedIn
  ".disc": "",  // link do seu Discord
  ".p1": "",    // link do TCC Digital
  ".p2": "",    // link do ThaHub
  ".p3": ""     // link do Nivora
};

for (const [classe, url] of Object.entries(links)) {
  if (url) document.querySelectorAll(classe).forEach(a => a.href = url);
}
document.querySelector(".mail").textContent = email;
document.getElementById("ano").textContent = new Date().getFullYear();

// sublinha no menu a seção que está na tela
const observador = new IntersectionObserver(itens => {
  itens.filter(i => i.isIntersecting).forEach(i => {
    document.querySelectorAll(".menu a").forEach(a =>
      a.classList.toggle("ativo", a.hash === "#" + i.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => observador.observe(s));

// o formulário abre o WhatsApp com a mensagem pronta
document.getElementById("formulario").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texto = `Nome: ${d.get("nome")}\nEmail: ${d.get("email")}\nAssunto: ${d.get("assunto")}\n\n${d.get("mensagem")}`;
  window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
});
