/**
 * DSA Power Systems — Main Website Logic (No-Module Version)
 * Depends on: store.js → data.js → animations.js (loaded before this)
 */

let _activeFilter = 'All';

document.addEventListener('DOMContentLoaded', () => {
  DSA_initStore();           // seed localStorage on first visit
  DSA_applySettings();
  DSA_renderServices();
  DSA_renderProjects();
  DSA_renderTestimonials();
  DSA_renderTimeline();
  DSA_initFilters();

  DSA_initLoader();
  DSA_initNavbar();
  DSA_initMobileMenu();
  DSA_initTheme();
  DSA_initScrollReveal();
  DSA_initCounters();
  DSA_initContactForms();

  // Real-time sync from admin panel
  DSA_Store.onUpdate((key) => {
    if (key === 'services')     DSA_renderServices();
    if (key === 'projects')     { DSA_renderProjects(); DSA_initFilters(); }
    if (key === 'testimonials') DSA_renderTestimonials();
    if (key === 'settings')     DSA_applySettings();
    if (key === 'timeline')     DSA_renderTimeline();
    DSA_toast('Content updated in real time ✨', 'info', 2500);
  });
});

/* ─── Settings ──────────────────────────────────────── */
function DSA_applySettings() {
  const s = DSA_Store.get('settings');
  if (!s) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('contact-email',   s.email);
  set('contact-phone',   s.phone);
  set('contact-address', s.address);
  set('footer-email',    s.email);
  set('footer-phone',    s.phone);
  ['linkedin','instagram','twitter'].forEach(n => {
    const el = document.getElementById(`footer-${n}`);
    if (el) el.href = s[n] || '#';
  });
}

/* ─── Services ──────────────────────────────────────── */
function DSA_renderServices() {
  const container = document.getElementById('services-grid');
  if (!container) return;
  const services = DSA_Store.get('services') || [];

  if (!services.length) {
    container.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem">No services found. Add services in the admin panel.</div>`;
    return;
  }

  container.innerHTML = services.map((svc, i) => `
    <div class="service-card reveal reveal-delay-${(i % 6) + 1}">
      <div class="service-icon">${svc.icon || DSA_DEFAULT_ICON}</div>
      <h3 class="service-title">${DSA_esc(svc.title)}</h3>
      <p class="service-desc">${DSA_esc(svc.description)}</p>
      <div class="service-arrow">→</div>
    </div>
  `).join('');

  DSA_initScrollReveal();
}

/* ─── Projects ──────────────────────────────────────── */
function DSA_renderProjects(filter) {
  filter = filter || _activeFilter;
  const container = document.getElementById('projects-grid');
  if (!container) return;

  let projects = DSA_Store.get('projects') || [];
  if (filter !== 'All') {
    projects = projects.filter(p => p.category === filter || p.country === filter);
  }

  if (!projects.length) {
    container.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem">No projects found. Add projects in the admin panel.</div>`;
    return;
  }

  container.innerHTML = projects.map((prj, i) => `
    <div class="project-card reveal reveal-delay-${(i % 3) + 1}"
         onclick="DSA_openProjectModal('${DSA_esc(prj.id)}')">
      <div class="project-card-img">
        <img src="${DSA_esc(prj.image)}" alt="${DSA_esc(prj.title)}" loading="lazy"
             onerror="this.src='assets/images/project-substation.png'">
        <div class="project-card-img-overlay">
          <button class="project-view-btn">View Details →</button>
        </div>
        <span class="project-card-category">${DSA_esc(prj.category)}</span>
      </div>
      <div class="project-card-body">
        <h3 class="project-card-title">${DSA_esc(prj.title)}</h3>
        <p class="project-card-desc">${DSA_esc(prj.description)}</p>
        <div class="project-card-meta">
          <span class="project-card-location">📍 ${DSA_esc(prj.country)}</span>
          <span>${DSA_esc(prj.year || '')}</span>
        </div>
      </div>
    </div>
  `).join('');

  DSA_initScrollReveal();
}

function DSA_initFilters() {
  const container = document.getElementById('projects-filter');
  if (!container) return;
  const projects = DSA_Store.get('projects') || [];
  const categories = ['All', ...new Set(projects.map(p => p.category))];

  container.innerHTML = categories.map(cat => `
    <button class="filter-btn ${cat === _activeFilter ? 'active' : ''}"
            onclick="DSA_filterProjects('${DSA_esc(cat)}')">
      ${DSA_esc(cat)}
    </button>
  `).join('');
}

function DSA_filterProjects(cat) {
  _activeFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.trim() === cat);
  });
  DSA_renderProjects(cat);
}

/* ─── Project Modal ─────────────────────────────────── */
function DSA_openProjectModal(id) {
  const prj = (DSA_Store.get('projects') || []).find(p => p.id === id);
  if (!prj) return;

  const img = document.getElementById('modal-img');
  img.src = prj.image;
  img.onerror = () => { img.src = 'assets/images/project-substation.png'; };
  document.getElementById('modal-category').textContent = prj.category;
  document.getElementById('modal-title').textContent    = prj.title;
  document.getElementById('modal-country').textContent  = '📍 ' + prj.country;
  document.getElementById('modal-year').textContent     = '📅 ' + (prj.year || '');
  document.getElementById('modal-desc').textContent     = prj.description;

  const overlay = document.getElementById('project-modal');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function DSA_closeProjectModal() {
  document.getElementById('project-modal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Testimonials ──────────────────────────────────── */
function DSA_renderTestimonials() {
  const track = document.querySelector('.testimonials-track');
  const dots  = document.getElementById('testi-dots');
  if (!track) return;

  const testimonials = DSA_Store.get('testimonials') || [];

  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-quote">"</div>
      <div class="testimonial-stars">${'★'.repeat(t.rating || 5)}</div>
      <p class="testimonial-text">${DSA_esc(t.text)}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${DSA_esc(t.name.charAt(0))}</div>
        <div>
          <div class="testimonial-name">${DSA_esc(t.name)}</div>
          <div class="testimonial-company">${DSA_esc(t.company)} · ${DSA_esc(t.country)}</div>
        </div>
      </div>
    </div>
  `).join('');

  if (dots) {
    dots.innerHTML = testimonials.map((_, i) => `
      <div class="testi-dot ${i === 0 ? 'active' : ''}" onclick="DSA_goToSlide(${i}); DSA_restartAuto();"></div>
    `).join('');
  }

  DSA_initCarousel(testimonials.length);
}

/* ─── Timeline ──────────────────────────────────────── */
function DSA_renderTimeline() {
  const container = document.getElementById('timeline-track');
  if (!container) return;

  const timeline = DSA_Store.get('timeline') || [];
  container.innerHTML = timeline.map((item, i) => `
    <div class="timeline-item reveal">
      <div class="timeline-content ${i % 2 === 1 ? '' : ''}">
        <h4 class="timeline-title">${DSA_esc(item.title)}</h4>
        <p class="timeline-desc">${DSA_esc(item.desc)}</p>
      </div>
      <div class="timeline-year-bubble">
        <div class="timeline-dot"></div>
        <div class="timeline-year">${DSA_esc(item.year)}</div>
      </div>
      <div class="timeline-content" style="opacity:0;pointer-events:none"></div>
    </div>
  `).join('');

  DSA_initScrollReveal();
}

/* ─── Contact Forms ─────────────────────────────────── */
function DSA_initContactForms() {
  ['form-consultancy', 'form-inquiry'].forEach(id => {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let valid = true;
      form.querySelectorAll('[required]').forEach(inp => {
        inp.style.borderColor = '';
        if (!inp.value.trim()) { inp.style.borderColor = '#ff4444'; valid = false; }
      });
      if (!valid) { DSA_toast('Please fill in all required fields', 'error'); return; }

      const emailInp = form.querySelector('input[type="email"]');
      if (emailInp && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInp.value)) {
        emailInp.style.borderColor = '#ff4444';
        DSA_toast('Please enter a valid email address', 'error');
        return;
      }

      const formData = new FormData(form);
      const data = {
        id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
        date: new Date().toISOString(),
        source: id === 'form-consultancy' ? 'Consultancy' : 'Project Inquiry',
        read: false
      };
      formData.forEach((value, key) => data[key] = value);

      const msgs = DSA_Store.get('messages') || [];
      msgs.unshift(data);
      DSA_Store.set('messages', msgs);

      const successEl = form.parentElement.querySelector('.form-success');
      if (successEl) { form.style.display = 'none'; successEl.style.display = 'block'; }
      DSA_toast('Message sent successfully! We will get back to you soon.', 'success', 4000);
    });
  });
}

/* ─── Utility ───────────────────────────────────────── */
function DSA_esc(str) {
  if (typeof str !== 'string') return str || '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
            .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}
