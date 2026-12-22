/* ==========================================================================
   snowfllakedev — site scripts
   no dependencies, no tracking, no network calls
   ========================================================================== */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- header state + scroll progress + active section ---------- */
  const header = doc.querySelector('.site-header');
  const progress = doc.getElementById('scroll-progress');
  const navLinks = Array.from(doc.querySelectorAll('.nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => doc.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;

  const setActiveSection = () => {
    if (!sections.length) return;

    const probe = window.scrollY + window.innerHeight * 0.38;
    let current = '';

    for (const section of sections) {
      if (section.getBoundingClientRect().top + window.scrollY <= probe) {
        current = `#${section.id}`;
      }
    }

    // At the very bottom the last section should win even if it is short.
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
      current = `#${sections[sections.length - 1].id}`;
    }

    for (const link of navLinks) {
      const active = current !== '' && link.getAttribute('href') === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) header.classList.toggle('is-scrolled', y > 12);

    if (progress) {
      const max = root.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    setActiveSection();
    ticking = false;
  };

  const requestScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  };

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll, { passive: true });
  onScroll();

  /* ---------- local clock ---------- */
  const clock = doc.getElementById('clock');
  if (clock) {
    const pad = (value) => String(value).padStart(2, '0');

    const tick = () => {
      const now = new Date();
      clock.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      clock.dateTime = now.toISOString();
    };

    // Re-align every tick so the clock does not drift.
    const schedule = () => {
      tick();
      window.setTimeout(schedule, 1000 - (Date.now() % 1000) + 8);
    };

    schedule();
  }

  /* ---------- mobile navigation ---------- */
  const navToggle = doc.getElementById('nav-toggle');
  const mobileNav = doc.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    const setMenu = (open) => {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      mobileNav.hidden = !open;
    };

    navToggle.addEventListener('click', () => {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });

    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > 900 && !mobileNav.hidden) setMenu(false);
      },
      { passive: true }
    );
  }

  /* ---------- reveal on scroll ---------- */
  const revealItems = Array.from(doc.querySelectorAll('.reveal'));

  if (revealItems.length) {
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );

      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }
  }

  /* ---------- card spotlight follows the pointer ---------- */
  for (const card of doc.querySelectorAll('.card')) {
    let frame = 0;
    let x = 0;
    let y = 0;

    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;

      const rect = card.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;

      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });
    });

    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
    });
  }

  /* ---------- footer year ---------- */
  const year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
