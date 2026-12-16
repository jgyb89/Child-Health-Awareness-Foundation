export interface LightboxItem {
  readonly url: string;
  readonly caption: string;
}

export function renderLightboxDialog(): string {
  return `
    <dialog id="gallery-lightbox" class="lightbox" closedby="any" aria-labelledby="lightbox-caption">
      <div class="lightbox__header">
        <h2 id="lightbox-caption" class="lightbox__title">CHAF Photo Archive</h2>
        <button class="btn btn--secondary btn--sm" type="button" data-lightbox-close>Close</button>
      </div>
      <img class="lightbox__img" src="" alt="" data-lightbox-img />
      <div class="lightbox__actions">
        <span class="card__meta" data-lightbox-counter></span>
        <div class="btn-group">
          <button class="btn btn--secondary btn--sm" type="button" data-lightbox-prev>Previous</button>
          <button class="btn btn--primary btn--sm" type="button" data-lightbox-next>Next</button>
        </div>
      </div>
    </dialog>
  `;
}

export function bindLightbox(root: ParentNode, items: readonly LightboxItem[]): void {
  const dialog = root.querySelector<HTMLDialogElement>('#gallery-lightbox');
  if (!dialog) return;

  const triggers = root.querySelectorAll<HTMLButtonElement>('[data-lightbox-index]');
  if (triggers.length === 0) return;

  const imgEl = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const captionEl = dialog.querySelector<HTMLElement>('#lightbox-caption');
  const counterEl = dialog.querySelector<HTMLElement>('[data-lightbox-counter]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');

  let currentIndex = 0;

  const showAt = (index: number): void => {
    if (items.length === 0) return;
    currentIndex = ((index % items.length) + items.length) % items.length;
    const item = items[currentIndex];
    if (!item || !imgEl || !captionEl || !counterEl) return;
    imgEl.src = item.url;
    imgEl.alt = item.caption;
    captionEl.textContent = item.caption;
    counterEl.textContent = `Photo ${currentIndex + 1} of ${items.length}`;
  };

  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.dataset.lightboxIndex ?? 0);
      showAt(idx);
      dialog.showModal();
    });
  }

  closeBtn?.addEventListener('click', () => dialog.close());
  prevBtn?.addEventListener('click', () => showAt(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showAt(currentIndex + 1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showAt(currentIndex - 1);
    if (event.key === 'ArrowRight') showAt(currentIndex + 1);
  });

  // Mandatory Safari fallback when closedby="any" is unsupported
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    });
  }
}
