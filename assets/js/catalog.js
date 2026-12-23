/* ==========================================================================
   Hikmah Grafika — Product Catalog Logic (Vanilla JS)
   ========================================================================== */

(function (window, document) {
  'use strict';

  function renderCatalog(items) {
    const grid = document.getElementById('hg-catalog-grid');
    if (!grid) return;

    if (!items.length) {
      grid.innerHTML = '<p class="hg-catalog-empty">Belum ada produk untuk kategori ini.</p>';
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const waMsg = `Halo Hikmah Grafika, saya ingin konsultasi dan tanya harga untuk produk: ${item.name}.`;
        const waUrl = window.HG ? window.HG.buildWhatsAppUrl(waMsg) : '#';
        const specsHtml = (item.specs || [])
          .map((spec) => `<li>${spec}</li>`)
          .join('');

        return `
          <article class="hg-product-card">
            <div class="hg-product-media">
              <img
                src="${item.image}"
                alt="${item.name}"
                class="hg-product-img"
                loading="lazy"
                width="600"
                height="450"
              >
              <span class="hg-product-cat">${item.categoryLabel}</span>
            </div>
            <div class="hg-product-body">
              <h2 class="hg-product-title">${item.name}</h2>
              <p class="hg-product-desc">${item.description}</p>
              <ul class="hg-product-specs">${specsHtml}</ul>
              <div class="hg-product-footer">
                <a
                  href="${waUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hg-btn hg-btn--primary hg-btn--sm"
                >
                  Konsultasi Produk Ini
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initCatalog() {
    const products = Array.isArray(window.HG_PRODUCTS) ? window.HG_PRODUCTS : [];
    const filterButtons = document.querySelectorAll('[data-hg-filter]');

    renderCatalog(products);

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-hg-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        const filtered =
          category === 'all'
            ? products
            : products.filter((item) => item.category === category);

        renderCatalog(filtered);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalog);
  } else {
    initCatalog();
  }
})(window, document);
