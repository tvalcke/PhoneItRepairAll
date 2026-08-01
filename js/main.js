document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  const footerNote = document.querySelector('.site-footer p');
  const carousel = document.querySelector('[data-carousel]');

  if (footerNote) {
    footerNote.textContent = `© ${year} PHONE-IT REPAIR ALL. Tous droits réservés.`;
  }

  if (carousel) {
    const track = carousel.querySelector('.reviews-track');
    const cards = Array.from(carousel.querySelectorAll('.review-card'));
    const prevButton = carousel.querySelector('.reviews-nav-prev');
    const nextButton = carousel.querySelector('.reviews-nav-next');
    const dotsContainer = carousel.querySelector('.reviews-dots');
    const getPerView = () => {
      if (window.innerWidth >= 960) {
        return 3;
      }

      if (window.innerWidth >= 768) {
        return 2;
      }

      return 1;
    };
    let currentIndex = 0;
    let dots = [];

    const syncCardHeights = () => {
      cards.forEach((card) => {
        card.style.height = 'auto';
      });

      const tallestCard = Math.max(...cards.map((card) => card.offsetHeight));

      cards.forEach((card) => {
        card.style.height = `${tallestCard}px`;
      });
    };

    const renderDots = () => {
      dotsContainer.innerHTML = '';
      const pageCount = Math.max(1, Math.ceil(cards.length / getPerView()));

      dots = Array.from({ length: pageCount }, (_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'reviews-dot';
        dot.setAttribute('aria-label', `Aller à l'avis ${index + 1}`);
        dot.addEventListener('click', () => goToPage(index));
        dotsContainer.appendChild(dot);
        return dot;
      });
    };

    const updateActiveDot = () => {
      const perView = getPerView();
      const pageIndex = Math.min(dots.length - 1, Math.round(currentIndex / perView));

      dots.forEach((dot, index) => {
        dot.classList.toggle('is-active', index === pageIndex);
        dot.setAttribute('aria-current', index === pageIndex ? 'true' : 'false');
      });
    };

    const goToIndex = (index) => {
      const targetIndex = Math.max(0, Math.min(cards.length - 1, index));
      currentIndex = targetIndex;
      cards[targetIndex].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      updateActiveDot();
    };

    const goToPage = (pageIndex) => {
      goToIndex(pageIndex * getPerView());
    };

    const getClosestCardIndex = () => {
      const trackRect = track.getBoundingClientRect();
      const cardPositions = cards.map((card, index) => {
        const rect = card.getBoundingClientRect();
        return { index, distance: Math.abs(rect.left - trackRect.left) };
      });

      return cardPositions.reduce((closest, candidate) => (candidate.distance < closest.distance ? candidate : closest)).index;
    };

    const syncFromScroll = () => {
      currentIndex = getClosestCardIndex();
      updateActiveDot();
    };

    prevButton.addEventListener('click', () => goToIndex(currentIndex - getPerView()));
    nextButton.addEventListener('click', () => goToIndex(currentIndex + getPerView()));
    track.addEventListener('scroll', () => window.requestAnimationFrame(syncFromScroll), { passive: true });
    window.addEventListener('resize', () => {
      renderDots();
      updateActiveDot();
      syncCardHeights();
    });

    renderDots();
    updateActiveDot();
    syncCardHeights();
    window.addEventListener('load', syncCardHeights);
  }
});
