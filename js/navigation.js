const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const megaMenuItem = document.querySelector('.has-megamenu');
const megaMenuTrigger = document.querySelector('.nav-menu-trigger');

if (megaMenuItem && megaMenuTrigger) {
  let closeTimer = null;

  const setMegaMenuState = (isOpen) => {
    megaMenuItem.classList.toggle('is-open', isOpen);
    megaMenuItem.classList.remove('is-locked');
    megaMenuTrigger.setAttribute('aria-expanded', String(isOpen));
  };

  const forceCloseMegaMenu = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
    }
    megaMenuItem.classList.remove('is-open');
    megaMenuItem.classList.add('is-locked');
    megaMenuTrigger.setAttribute('aria-expanded', 'false');
  };

  megaMenuTrigger.addEventListener('click', (event) => {
    event.preventDefault();
    const nextState = !megaMenuItem.classList.contains('is-open');
    setMegaMenuState(nextState);
  });

  megaMenuItem.addEventListener('mouseenter', () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    setMegaMenuState(true);
  });

  megaMenuItem.addEventListener('mouseleave', () => {
    closeTimer = setTimeout(() => {
      megaMenuItem.classList.remove('is-open');
      megaMenuItem.classList.remove('is-locked');
      megaMenuTrigger.setAttribute('aria-expanded', 'false');
    }, 180);
  });

  const ctaLink = document.querySelector('.mega-cta a');
  if (ctaLink) {
    ctaLink.addEventListener('click', (event) => {
      event.preventDefault();
      forceCloseMegaMenu();

      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      triggerContactHighlight();
    });
  }
}

const triggerContactHighlight = () => {
  const contactCard = document.querySelector('#contact .contact-card');
  if (!contactCard) {
    return;
  }

  contactCard.classList.remove('is-highlight');
  void contactCard.offsetWidth;
  contactCard.classList.add('is-highlight');

  window.setTimeout(() => {
    contactCard.classList.remove('is-highlight');
  }, 1400);
};

document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    triggerContactHighlight();
  });
});

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}
