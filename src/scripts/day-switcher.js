/**
 * Selector de día (MARTES / MIÉRCOLES) de la sección de agenda.
 * Filtra todos los bloques con [data-day] según el día activo.
 */
const switcher = document.querySelector('[data-day-switcher]');

if (switcher) {
  const buttons = Array.from(
    switcher.querySelectorAll('[data-day-btn]')
  );
  const blocks = Array.from(document.querySelectorAll('[data-day]'));

  const activate = (day) => {
    buttons.forEach((btn) => {
      const isActive = btn.getAttribute('data-day-btn') === day;
      btn.setAttribute('aria-pressed', String(isActive));
    });

    blocks.forEach((block) => {
      const match = block.getAttribute('data-day') === day;
      /** @type {HTMLElement} */ (block).toggleAttribute('hidden', !match);
    });
  };

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      activate(btn.getAttribute('data-day-btn'));
    });

    // Navegación con flechas dentro del grupo
    btn.addEventListener('keydown', (event) => {
      const key = /** @type {KeyboardEvent} */ (event).key;
      if (key !== 'ArrowRight' && key !== 'ArrowLeft') return;

      event.preventDefault();
      const step = key === 'ArrowRight' ? 1 : -1;
      const next = buttons[(index + step + buttons.length) % buttons.length];
      /** @type {HTMLElement} */ (next).focus();
      activate(next.getAttribute('data-day-btn'));
    });
  });

  // Estado inicial: primer día (martes)
  const initial =
    buttons.find((btn) => btn.getAttribute('aria-pressed') === 'true') ??
    buttons[0];
  if (initial) activate(initial.getAttribute('data-day-btn'));
}
