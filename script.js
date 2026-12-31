// Escriba aquí el número con 52 y 10 dígitos, sin espacios. Ejemplo de formato: 52XXXXXXXXXX
const WHATSAPP = "";
const msg = document.getElementById("msg");
function links() {
  if (!WHATSAPP) return;
  document.querySelectorAll(".wa").forEach(a => a.href = "https://wa.me/" + WHATSAPP + (a.classList.contains("blue") ? "?text=" + encodeURIComponent(msg.textContent) : ""));
}
document.querySelectorAll(".pick button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".pick button").forEach(x => x.setAttribute("aria-pressed", x === b));
  msg.textContent = b.dataset.m;
  links();
});
links();
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add("on");
    const n = e.target.querySelector("[data-n]");
    let i = 0;
    const t = setInterval(() => { n.textContent = ++i; if (i >= n.dataset.n) clearInterval(t); }, 25);
  }));
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
}
