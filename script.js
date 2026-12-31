// NÚMEROS DE LA EMPRESA: 52 + 10 dígitos, sin espacios ni signos.
const WHATSAPP = "+526144241103";
const TELEFONO = "+526142170868";

const links = document.querySelectorAll(".wa");
const setLink = (a) =>
  (a.href =
    "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.dataset.m));
links.forEach(setLink);

const go = document.getElementById("go");
const buttons = document.querySelectorAll(".pick button");
buttons.forEach((b) =>
  b.addEventListener("click", () => {
    buttons.forEach((x) => x.setAttribute("aria-pressed", x === b));
    document.getElementById("msg").textContent = go.dataset.m = b.dataset.m;
    setLink(go);
  }),
);

const call = document.querySelector(".call");
if (call && TELEFONO) {
  call.href = "tel:+" + TELEFONO;
  call.hidden = false;
}
const nums = document.querySelector(".nums");
if (nums && (WHATSAPP || TELEFONO)) {
  const show = (n) =>
    "+52 " + n.slice(2, 5) + " " + n.slice(5, 8) + " " + n.slice(8);
  nums.textContent = [
    WHATSAPP && "WhatsApp: " + show(WHATSAPP),
    TELEFONO && "Teléfono: " + show(TELEFONO),
  ]
    .filter(Boolean)
    .join(". ");
  nums.hidden = false;
}
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add("on");
      const n = e.target.querySelector("[data-n]");
      let i = 0;
      const t = setInterval(() => {
        n.textContent = ++i;
        if (i >= n.dataset.n) clearInterval(t);
      }, 25);
    }),
  );
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
}
