/**
 * DSA Power Systems — Animations (No-Module Version)
 */

/* ─── Scroll Reveal ──────────────────────────────────── */
function DSA_initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

/* ─── Counter Animation ──────────────────────────────── */
function DSA_initCounters() {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.target || '0');
          const suffix = el.dataset.suffix || '';
          DSA_animateCounter(el, target, 2000, suffix);
          obs.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll('[data-counter]').forEach(el => observer.observe(el));
}

function DSA_animateCounter(el, target, duration, suffix) {
  const start = performance.now();
  function update(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = target % 1 !== 0
      ? (eased * target).toFixed(1)
      : Math.floor(eased * target);
    el.textContent = current + suffix;
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(update);
}

/* ─── Testimonial Carousel ───────────────────────────── */
let _testiCurrent = 0;
let _testiAutoTimer = null;
let _testiTotal = 0;

function DSA_initCarousel(total) {
  _testiTotal = total;
  _testiCurrent = 0;
  DSA_goToSlide(0);

  const prev = document.getElementById('testi-prev');
  const next = document.getElementById('testi-next');
  if (prev) prev.onclick = () => { DSA_goToSlide(_testiCurrent - 1); DSA_restartAuto(); };
  if (next) next.onclick = () => { DSA_goToSlide(_testiCurrent + 1); DSA_restartAuto(); };

  DSA_startAuto();
}

function DSA_goToSlide(index) {
  const track = document.querySelector('.testimonials-track');
  if (!track) return;
  const perView = window.innerWidth >= 768 ? 2 : 1;
  const max = Math.max(0, _testiTotal - perView);
  _testiCurrent = Math.max(0, Math.min(index, max));

  const cardWidth = track.parentElement.offsetWidth / perView;
  const gap = 24;
  track.style.transform = `translateX(-${_testiCurrent * (cardWidth + gap / perView)}px)`;

  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === _testiCurrent);
  });
}

function DSA_startAuto() {
  _testiAutoTimer = setInterval(() => {
    const perView = window.innerWidth >= 768 ? 2 : 1;
    DSA_goToSlide(_testiCurrent + 1 >= _testiTotal - perView + 1 ? 0 : _testiCurrent + 1);
  }, 5000);
}

function DSA_restartAuto() {
  clearInterval(_testiAutoTimer);
  DSA_startAuto();
}

/* ─── Page Loader ────────────────────────────────────── */
function DSA_initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('done'), 1400);
}

/* ─── Navbar Scroll ──────────────────────────────────── */
function DSA_initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ─── Mobile Menu ────────────────────────────────────── */
function DSA_initMobileMenu() {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn  = document.querySelector('.mobile-nav-close');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const close = () => { mobileNav.classList.remove('open'); document.body.style.overflow = ''; };
  if (closeBtn) closeBtn.addEventListener('click', close);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ─── Dark/Light Mode ────────────────────────────────── */
function DSA_initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const saved = localStorage.getItem('dsa_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  btn.textContent = saved === 'dark' ? '☀️' : '🌙';

  btn.addEventListener('click', () => {
    const cur  = document.documentElement.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('dsa_theme', next);
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

/* ─── Toast ──────────────────────────────────────────── */
function DSA_toast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(24px)';
    toast.style.transition = 'all 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
