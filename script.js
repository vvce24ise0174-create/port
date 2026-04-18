/* =============================================
   Y GOVINDA Portfolio – script.js
   Pure Vanilla JavaScript (no libraries)
   ============================================= */

'use strict';

/* --------------------------------------------------
   1. FOOTER YEAR
-------------------------------------------------- */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* --------------------------------------------------
   2. SCROLL REVEAL
   Uses IntersectionObserver – adds .visible class
   to every element with .reveal when it enters view.
-------------------------------------------------- */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // staggered delay based on sibling order
          const siblings = Array.from(
            entry.target.parentElement.querySelectorAll('.reveal')
          );
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = `${idx * 80}ms`;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
})();

/* --------------------------------------------------
   3. STICKY NAVBAR – adds .scrolled class on scroll
-------------------------------------------------- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* --------------------------------------------------
   4. HAMBURGER MENU – mobile nav toggle
-------------------------------------------------- */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* --------------------------------------------------
   5. ACTIVE NAV LINK – highlight section in viewport
-------------------------------------------------- */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((sec) => observer.observe(sec));
})();

/* --------------------------------------------------
   6. BACK-TO-TOP BUTTON
-------------------------------------------------- */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    () => btn.classList.toggle('visible', window.scrollY > 400),
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* --------------------------------------------------
   7. PROJECT DETAIL TOGGLE ("Read more / Read less")
-------------------------------------------------- */
(function initProjectToggles() {
  const toggles = document.querySelectorAll('.project-toggle');
  if (!toggles.length) return;

  toggles.forEach((btn) => {
    const targetId = btn.getAttribute('aria-controls');
    const details  = document.getElementById(targetId);
    if (!details) return;

    btn.addEventListener('click', () => {
      const isOpen = details.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.querySelector('.toggle-arrow').textContent = isOpen ? '▴' : '▾';
      btn.childNodes[0].textContent = isOpen ? 'Read less ' : 'Read more ';
    });
  });
})();

/* --------------------------------------------------
   8. SMOOTH SCROLL for all anchor links
   (Fallback for browsers that don't support
    CSS scroll-behavior)
-------------------------------------------------- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id  = anchor.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : document.body;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* --------------------------------------------------
   9. SCROLL INDICATOR – hide once user has scrolled
-------------------------------------------------- */
(function initScrollIndicator() {
  const indicator = document.getElementById('scroll-indicator');
  if (!indicator) return;

  function hide() {
    if (window.scrollY > 80) {
      indicator.style.opacity = '0';
      indicator.style.pointerEvents = 'none';
      window.removeEventListener('scroll', hide);
    }
  }

  window.addEventListener('scroll', hide, { passive: true });
})();
