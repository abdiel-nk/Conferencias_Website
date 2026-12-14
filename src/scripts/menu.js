/**
 * Menú de navegación mobile: abrir / cerrar, bloqueo de scroll,
 * cierre con Escape y foco devuelto al botón que lo abrió.
 */
const openBtn = document.querySelector('[data-nav-open]');
const closeBtn = document.querySelector('[data-nav-close]');
const menu = document.querySelector('[data-mobile-nav]');

if (openBtn && closeBtn && menu) {
  let closeTimer = 0;

  const focusableSelector = 'a[href], button:not([disabled])';

  const setOpen = (open) => {
    window.clearTimeout(closeTimer);

    if (open) {
      menu.removeAttribute('hidden');
      // Forzar reflow para que la transición de entrada se dispare
      void menu.getBoundingClientRect();
      menu.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-locked');

      const first = /** @type {HTMLElement | null} */ (
        menu.querySelector(focusableSelector)
      );
      first?.focus();
    } else {
      menu.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-locked');

      const finish = () => {
        if (!menu.classList.contains('is-open')) {
          menu.setAttribute('hidden', '');
          // preventScroll: devolver el foco no debe interrumpir el
          // desplazamiento suave que dispara el enlace.
          /** @type {HTMLElement} */ (openBtn).focus({ preventScroll: true });
        }
      };

      menu.addEventListener('transitionend', finish, { once: true });
      closeTimer = window.setTimeout(finish, 350);
    }
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));

  menu.querySelectorAll('[data-nav-link]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}
