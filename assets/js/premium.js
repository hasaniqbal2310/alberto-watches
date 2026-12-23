$(function () {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector("body[data-page=home] .hero-full");
  if (hero) {
    const slides = document.createElement("div");
    slides.className = "slides";
    slides.setAttribute("aria-hidden", "true");
    slides.innerHTML = [7, 2, 3, 8].map(n => `<i data-src="assets/images/banners/banner-${n}.jpeg"></i>`).join("");
    hero.prepend(slides);
    hero.insertAdjacentHTML("beforeend", '<span class="sweep" aria-hidden="true"></span>');
    const all = [...slides.children];
    let i = 0;
    const show = n => {
      all[n].style.backgroundImage = `url(${all[n].dataset.src})`;
      all.forEach((s, k) => s.classList.toggle("on", k === n));
    };
    requestAnimationFrame(() => show(0));
    if (!still) setInterval(() => show(i = (i + 1) % all.length), 5000);

    const pics = [9, 14, 8, 12, 18, 15, 10, 19].map(n => `<img src="assets/images/${n}.jpeg" alt="" loading="lazy">`).join("");
    document.querySelector(".trust-strip")?.insertAdjacentHTML("afterend",
      `<div class="reel" aria-hidden="true"><div>${pics}${still ? "" : pics}</div></div>`);
  }
  if (still || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  const sel = ".section-head,.category-tile,.product-card,.feature-box,.voucher-card,.review-card";
  const scan = () => document.querySelectorAll(sel).forEach(el => {
    if (!el.dataset.seen) { el.dataset.seen = 1; el.classList.add("js-reveal"); io.observe(el); }
  });
  scan();
  new MutationObserver(scan).observe(document.getElementById("page-content"), { childList: true, subtree: true });
});
