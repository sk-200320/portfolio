
/* ==========================================
   CREATIVE DEVELOPER INTERACTIONS
========================================== */

(() => {
  // Copy email fallback for environments that do not have a mail app configured
  document.querySelectorAll('[data-copy-email]').forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail;
      const originalText = button.textContent;
      let copied = false;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        const input = document.createElement('textarea');
        input.value = email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.left = '-9999px';
        document.body.appendChild(input);

        try {
          input.select();
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        } finally {
          input.remove();
        }
      }

      button.textContent = copied ? 'Copied!' : 'Copy failed — select email';
      button.setAttribute(
        'aria-label',
        copied ? `${email} copied` : 'Copy failed. Select the email address to copy it.'
      );

      window.setTimeout(() => {
        button.textContent = originalText;
        button.setAttribute('aria-label', 'Copy email address');
      }, 1800);
    });
  });

  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    const mobileNav = window.matchMedia('(max-width: 760px)');
    const closeMenu = () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('nav-open');
    };

    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');

      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute(
        'aria-label',
        open ? 'Close navigation' : 'Open navigation'
      );
      document.body.classList.toggle('nav-open', open);
    });

    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    window.addEventListener('keydown', event => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    mobileNav.addEventListener('change', event => {
      if (!event.matches) closeMenu();
    });
  }

  // Automatic copyright year
  const yearElement = document.getElementById('year');

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const progressBar = document.getElementById(
    'scroll-progress-bar'
  );

  const header = document.querySelector('.site-header');

  const navLinks = [
    ...document.querySelectorAll('.nav-links a[href^="#"]')
  ];

  // Scroll progress and header effect
  const updateScrollUI = () => {
    scrollFrame = 0;
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? Math.min(100, (window.scrollY / scrollable) * 100)
      : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 18);
    }
  };

  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (!scrollFrame) {
      scrollFrame = window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });

  updateScrollUI();

  // Scroll reveal animation
  const revealTargets = document.querySelectorAll(
    '.section-heading, .about-main, .about-side, ' +
    '.stats-row > div, .skill-card, .project-card, ' +
    '.timeline-item, .education-card, .credential-card, ' +
    '.contact-panel'
  );

  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');

    if (
      element.matches(
        '.skill-card, .project-card, ' +
        '.credential-card, .education-card'
      )
    ) {
      element.classList.add('reveal-scale');
    }

    element.style.setProperty(
      '--reveal-delay',
      `${(index % 4) * 75}ms`
    );
  });

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px'
      }
    );

    revealTargets.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealTargets.forEach(element => {
      element.classList.add('is-visible');
    });
  }

  // Active navigation based on visible section
  if ('IntersectionObserver' in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          navLinks.forEach(link => {
            const active =
              link.getAttribute('href') ===
              `#${entry.target.id}`;

            link.classList.toggle('active', active);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px'
      }
    );

    document.querySelectorAll('main section[id]').forEach(section => {
      sectionObserver.observe(section);
    });
  }

  // Animated typing text
  const role = document.getElementById('rotating-role');

  if (role && !reduceMotion) {
    const phrases = [
      'digital experiences',
      'web applications',
      'thoughtful interfaces',
      'useful solutions'
    ];

    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;

    const type = () => {
      const phrase = phrases[phraseIndex];

      if (deleting) {
        characterIndex -= 1;
        role.textContent = phrase.slice(0, characterIndex);

        if (characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(type, 350);
          return;
        }
      } else {
        const nextPhrase = phrases[phraseIndex];
        characterIndex += 1;
        role.textContent = nextPhrase.slice(0, characterIndex);

        if (characterIndex === nextPhrase.length) {
          deleting = true;
          window.setTimeout(type, 1500);
          return;
        }
      }

      window.setTimeout(type, deleting ? 38 : 62);
    };

    window.setTimeout(type, 2600);
  }

  const glow = document.querySelector('.cursor-glow');
  const heroCard = document.querySelector('.hero-card');

  const finePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;

  if (finePointer && !reduceMotion) {
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastTiltX = null;
    let lastTiltY = null;

    const updatePointerEffects = () => {
      pointerFrame = 0;

      if (glow) {
        glow.style.left = `${pointerX}px`;
        glow.style.top = `${pointerY}px`;
      }

      const target = document.elementFromPoint(pointerX, pointerY);
      const illuminatedCard = target?.closest(
        '.skill-card, .project-card, .credential-card, .education-card'
      );

      if (illuminatedCard) {
        const rect = illuminatedCard.getBoundingClientRect();
        illuminatedCard.style.setProperty('--spot-x', `${pointerX - rect.left}px`);
        illuminatedCard.style.setProperty('--spot-y', `${pointerY - rect.top}px`);
      }

      if (!heroCard) return;

      const overHeroCard = target?.closest('.hero-card') === heroCard;

      if (!overHeroCard) {
        if (lastTiltX !== null) {
          heroCard.style.transform = '';
          lastTiltX = null;
          lastTiltY = null;
        }
        return;
      }

      const rect = heroCard.getBoundingClientRect();
      const x = (pointerX - rect.left) / rect.width - 0.5;
      const y = (pointerY - rect.top) / rect.height - 0.5;
      const rotateY = x * 5;
      const rotateX = -y * 5;

      if (rotateY !== lastTiltX || rotateX !== lastTiltY) {
        heroCard.style.transform =
          `perspective(900px) rotateY(${rotateY}deg) ` +
          `rotateX(${rotateX}deg) translateY(-3px)`;
        lastTiltX = rotateY;
        lastTiltY = rotateX;
      }
    };

    window.addEventListener('pointermove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!pointerFrame) {
        pointerFrame = window.requestAnimationFrame(updatePointerEffects);
      }
    }, { passive: true });

    window.addEventListener('blur', () => {
      if (heroCard) heroCard.style.transform = '';
      lastTiltX = null;
      lastTiltY = null;
    });
  }

})();
