/**
 * Desplazamiento suave para los anclas internas (header, hero, skip-link).
 *
 * `scroll-behavior: smooth` en CSS se ignora cuando el sistema operativo
 * tiene activada la opción "reducir movimiento", y además deja de aplicar
 * si el elemento scrolleable no es <html>. Este handler fuerza el
 * comportamiento de forma explícita y respeta esa preferencia.
 */
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
);

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const link = target.closest('a[href^="#"]');
  if (!(link instanceof HTMLAnchorElement)) return;

  const hash = link.getAttribute('href');
  if (!hash || hash.length < 2) return;

  /** @type {Element | null} */
  let section = null;
  try {
    section = document.querySelector(hash);
  } catch {
    // Selector inválido (#, #1abc, etc.): dejamos el comportamiento nativo.
    return;
  }
  if (!section) return;

  event.preventDefault();

  section.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  });

  if (window.history.pushState) {
    window.history.pushState(null, '', hash);
  }
});
