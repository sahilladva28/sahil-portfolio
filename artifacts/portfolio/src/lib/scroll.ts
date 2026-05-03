const NAVBAR_HEIGHT = 72;

export function scrollToSection(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
