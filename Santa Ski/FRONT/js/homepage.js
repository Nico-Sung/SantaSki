const hero = document.querySelector(".top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateParallax() {
    const { top, height } = hero.getBoundingClientRect();
    const offset = reducedMotion.matches ? 0 : Math.min(height, Math.max(0, -top));
    hero.style.setProperty("--scroll", `${offset}px`);
}

window.addEventListener("scroll", updateParallax, { passive: true });
window.addEventListener("resize", updateParallax);
reducedMotion.addEventListener("change", updateParallax);
updateParallax();
