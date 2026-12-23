/* ==========================================================================
   Hikmah Grafika — Portfolio Gallery Logic (Vanilla JS)
   ========================================================================== */

(function (window, document) {
  'use strict';

  function initPortfolio() {
    const items = Array.isArray(window.HG_PORTFOLIO) ? window.HG_PORTFOLIO : [];
    const grid = document.getElementById('hg-portfolio-grid');
    const filterButtons = document.querySelectorAll('[data-hg-portfolio-filter]');
    const lightbox = document.getElementById('hg-lightbox');
    const lightboxImg = document.getElementById('hg-lightbox-img');
    const lightboxCat = document.getElementById('hg-lightbox-cat');
    const lightboxTitle = document.getElementById('hg-lightbox-title');
    const lightboxCaption = document.getElementById('hg-lightbox-caption');
    const lightboxWa = document.getElementById('hg-lightbox-wa');
    const lightboxClose = document.getElementById('hg-lightbox-close');

    if (!grid) return;

    function openLightbox(item) {
      if (!lightbox) return;
      lightboxImg.src = item.image;
      lightboxImg.alt = item.title;
      lightboxCat.textContent = `${item.categoryLabel} • ${item.client}`;
      lightboxTitle.textContent = item.title;
      lightboxCaption.textContent = item.caption;
      if (lightboxWa && window.HG) {
        lightboxWa.href = window.HG.buildWhatsAppUrl(
          `Halo Hikmah Grafika, saya tertarik memesan proyek serupa: ${item.title}.`
        );
      }
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    function renderGrid(list) {
      grid.innerHTML = list
        .map(
          (item) => `
          <figure class="hg-portfolio-item" data-id="${item.id}" tabindex="0" role="button" aria-label="Lihat detail ${item.title}">
            <div class="hg-portfolio-media">
              <img
                src="${item.image}"
                alt="${item.title}"
                class="hg-portfolio-img"
                loading="lazy"
                width="600"
                height="450"
              >
            </div>
            <figcaption class="hg-portfolio-info">
              <span class="hg-portfolio-cat">${item.categoryLabel}</span>
              <h2 class="hg-portfolio-title">${item.title}</h2>
              <p class="hg-portfolio-client">${item.client}</p>
            </figcaption>
          </figure>
        `
        )
        .join('');

      grid.querySelectorAll('.hg-portfolio-item').forEach((card) => {
        const handler = () => {
          const found = items.find((i) => i.id === card.getAttribute('data-id'));
          if (found) openLightbox(found);
        };
        card.addEventListener('click', handler);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handler();
          }
        });
      });
    }

    renderGrid(items);

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-hg-portfolio-filter');
        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        const filtered = cat === 'all' ? items : items.filter((i) => i.category === cat);
        renderGrid(filtered);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
})(window, document);
