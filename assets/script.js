"use strict";
const bar = document.querySelector(".filter-bar");
if (bar) {
  bar.hidden = false;
  const filters = [...bar.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];
  filters.forEach(button => button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    let count = 0;
    cards.forEach(card => {
      card.hidden = category !== "svi" && card.dataset.category !== category;
      if (!card.hidden) count++;
    });
    document.getElementById("result-count").textContent = "Prikazano: " + count + " / 8 · ARPy je uvek izdvojen";
  }));
}
document.getElementById("year").textContent = String(new Date().getFullYear());

const backToTop = document.querySelector(".back-to-top");
const topLink = document.querySelector(".header .brand");
if (backToTop && topLink) {
  const updateBackToTop = () => {
    const nearTop = window.scrollY <= window.innerHeight;
    if (nearTop && document.activeElement === backToTop) {
      topLink.focus({ preventScroll: true });
    }
    backToTop.hidden = nearTop;
  };
  backToTop.addEventListener("click", () => {
    topLink.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("resize", updateBackToTop);
  window.addEventListener("pageshow", updateBackToTop);
  updateBackToTop();
}
