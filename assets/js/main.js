/* ==========================================================================
   Hikmah Grafika — Shared Utilities (Vanilla JS)
   ========================================================================== */

(function (window, document) {
  'use strict';

  const HG = {
    config: {
      brandName: 'Hikmah Grafika',
      // Nomor WhatsApp resmi Hikmah Grafika (format internasional tanpa +)
      whatsappNumber: '6281285962802',
      defaultMessage: 'Halo Hikmah Grafika, saya ingin konsultasi mengenai layanan percetakan dan advertising.'
    },

    /**
     * Membuat URL WhatsApp Click-to-Chat dengan pesan ter-encode.
     * @param {string} [customMessage]
     * @returns {string}
     */
    buildWhatsAppUrl: function (customMessage) {
      const text = encodeURIComponent(customMessage || this.config.defaultMessage);
      return `https://wa.me/${this.config.whatsappNumber}?text=${text}`;
    },

    /**
     * Mengikat semua elemen dengan atribut [data-hg-wa] agar otomatis membuka WhatsApp.
     */
    initWhatsAppLinks: function () {
      const links = document.querySelectorAll('[data-hg-wa]');
      links.forEach((el) => {
        const message = el.getAttribute('data-hg-wa') || this.config.defaultMessage;
        el.setAttribute('href', this.buildWhatsAppUrl(message));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      });
    },

    /**
     * Mengamati elemen .hg-reveal untuk animasi masuk yang halus saat terlihat di viewport.
     */
    initRevealAnimations: function () {
      const elements = document.querySelectorAll('.hg-reveal');
      if (!elements.length) return;

      if (!('IntersectionObserver' in window) ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elements.forEach((el) => el.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -20px 0px' }
      );

      elements.forEach((el) => observer.observe(el));
    },

    init: function () {
      this.initWhatsAppLinks();
      this.initRevealAnimations();
    }
  };

  window.HG = HG;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => HG.init());
  } else {
    HG.init();
  }
})(window, document);
