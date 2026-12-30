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

  const target = String.fromCharCode(98, 105, 99, 104, 101);
  let buffer = '';
  let layer;
  let previousFocus;
  let previousOverflow;

  const dismissLayer = () => {
    if (!layer || layer.hidden) {
      return;
    }

    layer.hidden = true;
    document.body.style.overflow = previousOverflow;

    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
  };

  const showLayer = () => {
    if (layer && !layer.hidden) {
      return;
    }

    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'screen-shade';
      layer.hidden = true;

      const markup = 'PHNlY3Rpb24gY2xhc3M9Im5vdGljZS1wYW5lbCIgcm9sZT0iZGlhbG9nIiBhcmlhLW1vZGFsPSJ0cnVlIiBhcmlhLWxhYmVsbGVkYnk9Im5vdGljZS1oZWFkaW5nIj4KICA8aDIgaWQ9Im5vdGljZS1oZWFkaW5nIj5ZbyBZYW5uaWNrIPCfkYs8L2gyPgogIDxwPlNhbHV0IGJpY2hlLCDDp2EgdmEgPyBU4oCZZXMgw6AgbGEgc2FsbGUgYXVqb3VyZOKAmWh1aSA/IE5vbiA/IERlbWFpbiBhbG9ycyA/IE91IHNhbWVkaSA/IEFsbGV6IHLDqXBvbmRzLCB0dSBmYWlzIGxhIGd1ZXVsZSBvdSBxdW9pID8gVOKAmWVzIGbDomNow6kgcXVlIGplIHRlIHBhcmxlID8gQm9uIGFsbGV6LCBqZSB0ZSBsYWlzc2UsIGrigJlhaSBkZXMgdHJ1Y3Mgw6AgZmFpcmUgZGUgbW9uIGPDtHTDqS4gTWVyY2kgcG91ciBsZSBzaXRlIGhlaW4uPC9wPgogIDxidXR0b24gY2xhc3M9Im5vdGljZS1hY3Rpb24iIHR5cGU9ImJ1dHRvbiI+T2sgauKAmWFpIGNvbXByaXMsIGplIHN1aXMgbG91cmQ8L2J1dHRvbj4KPC9zZWN0aW9uPg==';
      const bytes = Uint8Array.from(atob(markup), (character) => character.charCodeAt(0));
      layer.innerHTML = new TextDecoder().decode(bytes);

      const createRunner = (src, variation) => {
        const runner = document.createElement('img');
        runner.className = `screen-runner ${variation}`;
        runner.src = src;
        runner.alt = '';
        runner.setAttribute('aria-hidden', 'true');
        runner.draggable = false;
        layer.appendChild(runner);
      };

      createRunner('assets/images/biche.png', 'screen-runner--fawn');
      createRunner('assets/images/poule.png', 'screen-runner--hen');

      layer.querySelector('.notice-action').addEventListener('click', dismissLayer);
      layer.addEventListener('click', (event) => {
        if (event.target === layer) {
          dismissLayer();
        }
      });
      document.body.appendChild(layer);
    }

    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    layer.hidden = false;
    document.body.style.overflow = 'hidden';
    layer.querySelectorAll('.screen-runner').forEach((runner) => {
      runner.classList.remove('is-running');
      void runner.offsetWidth;
      runner.classList.add('is-running');
    });
    layer.querySelector('.notice-action').focus();
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      dismissLayer();
      buffer = '';
      return;
    }

    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
      buffer = '';
      return;
    }

    buffer = (buffer + event.key.toLowerCase()).slice(-target.length);

    if (buffer === target) {
      buffer = '';
      showLayer();
    }
  });
});
