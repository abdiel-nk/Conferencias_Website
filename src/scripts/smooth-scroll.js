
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
