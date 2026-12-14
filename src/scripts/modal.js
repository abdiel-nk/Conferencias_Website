/**
 * Modal de detalles de sala.
 * Lee los datos de #rooms-data y puebla el diálogo al pulsar "Ver detalles".
 */
const modal = document.querySelector('[data-room-modal]');
const dataEl = document.getElementById('rooms-data');

if (modal && dataEl) {
  /** @type {Record<string, any>[]} */
  let rooms = [];
  try {
    rooms = JSON.parse(dataEl.textContent || '[]');
  } catch {
    rooms = [];
  }

  const titleEl = modal.querySelector('[data-modal-title]');
  const labelEl = modal.querySelector('[data-modal-label]');
  const imageEl = modal.querySelector('[data-modal-image]');
  const sessionsEl = modal.querySelector('[data-modal-sessions]');
  const zoomEl = modal.querySelector('[data-modal-zoom]');
  const closeEls = modal.querySelectorAll('[data-modal-close]');
  const dialog = modal.querySelector('.modal__dialog');

  let lastFocused = null;

  const openModal = (roomId) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room || !titleEl || !sessionsEl || !zoomEl) return;

    if (labelEl) labelEl.textContent = `DETALLES DE LA ${room.name.toUpperCase()}`;
    titleEl.textContent = room.name;

    // Imagen de referencia en la cabecera del modal
    if (imageEl instanceof HTMLImageElement) {
      if (room.image) {
        imageEl.src = room.image;
        imageEl.alt = `Imagen de referencia — ${room.name}`;
      } else {
        imageEl.removeAttribute('src');
        imageEl.alt = '';
      }
    }

    sessionsEl.innerHTML = room.sessions
      .map(
        (session) => `
        <div class="modal__session">
          <p class="modal__session-day">${session.heading}</p>
          <ul class="modal__session-list">
            ${session.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>`
      )
      .join('');

    zoomEl.setAttribute('href', room.zoomUrl);

    lastFocused = /** @type {HTMLElement | null} */ (
      document.activeElement
    );

    modal.removeAttribute('hidden');
    // Forzar reflow para que la transición de opacidad se dispare
    void modal.getBoundingClientRect();
    modal.classList.add('is-open');
    document.body.classList.add('nav-locked');

    const closeBtn = modal.querySelector('.modal__close');
    /** @type {HTMLElement} */ (closeBtn)?.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('nav-locked');

    const finish = () => {
      modal.setAttribute('hidden', '');
      /** @type {HTMLElement | null} */ (lastFocused)?.focus();
      lastFocused = null;
    };

    // Solo el propio modal (no transiciones hijas que burbujean)
    const onEnd = (event) => {
      if (event.target !== modal) return;
      modal.removeEventListener('transitionend', onEnd);
      finish();
    };

    modal.addEventListener('transitionend', onEnd);
    // Respaldo por si la transición no se dispara
    window.setTimeout(() => {
      if (!modal.classList.contains('is-open')) finish();
    }, 350);
  };

  document.querySelectorAll('[data-room-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-room-open'));
    });
  });

  closeEls.forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    // Foco atrapado dentro del diálogo
    if (event.key === 'Tab' && dialog) {
      const focusable = /** @type {HTMLElement[]} */ (
        Array.from(
          dialog.querySelectorAll('a[href], button:not([disabled])')
        ).filter((el) => el instanceof HTMLElement)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /**
   * Precarga las imágenes de referencia cuando el navegador queda
   * inactivo, para que el modal abra sin parpadeo ni espera.
   */
  const preloadImages = () => {
    rooms.forEach((room) => {
      if (!room.image) return;
      const img = new Image();
      img.src = room.image;
    });
  };

  const w = /** @type {any} */ (window);
  if (typeof w.requestIdleCallback === 'function') {
    w.requestIdleCallback(preloadImages, { timeout: 2500 });
  } else {
    window.setTimeout(preloadImages, 1500);
  }
}
