/**
 * DSA Power Systems — Admin Dashboard (No-Module Version)
 * Depends on: store.js → data.js (loaded before this)
 */

document.addEventListener('DOMContentLoaded', () => {
  DSA_initStore();
  DSA_checkAuth();
});

/* ─── Auth ───────────────────────────────────────────── */
function DSA_checkAuth() {
  if (sessionStorage.getItem('dsa_admin_auth') === 'true') {
    DSA_showDashboard();
  } else {
    DSA_showLogin();
  }
}

function DSA_showLogin() {
  document.getElementById('admin-login-screen').style.display = 'flex';
  document.getElementById('admin-dashboard').style.display = 'none';
  document.getElementById('login-form').addEventListener('submit', DSA_handleLogin);
}

function DSA_handleLogin(e) {
  e.preventDefault();
  const s = DSA_Store.get('settings') || {};
  const pwd = document.getElementById('admin-password').value;
  const errEl = document.getElementById('login-error');

  if (pwd === (s.adminPassword || 'dsa@admin2024')) {
    sessionStorage.setItem('dsa_admin_auth', 'true');
    DSA_showDashboard();
  } else {
    errEl.style.display = 'block';
    errEl.textContent = 'Incorrect password. Please try again.';
    document.getElementById('admin-password').value = '';
  }
}

function DSA_showDashboard() {
  document.getElementById('admin-login-screen').style.display = 'none';
  document.getElementById('admin-dashboard').style.display = 'flex';
  DSA_initDashboard();
}

/* ─── Dashboard Init ─────────────────────────────────── */
function DSA_initDashboard() {
  // Sidebar nav
  document.querySelectorAll('.sidebar-link').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;
      if (!target) return;
      document.querySelectorAll('.sidebar-link').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
      const sec = document.getElementById(`section-${target}`);
      if (sec) sec.classList.add('active');
      const label = btn.querySelector('.sl-label');
      document.querySelector('.admin-topbar-title').textContent = label ? label.textContent : 'Dashboard';
    });
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    sessionStorage.removeItem('dsa_admin_auth');
    location.reload();
  });

  DSA_renderOverview();
  DSA_renderAdminServices();
  DSA_renderAdminProjects();
  DSA_renderAdminTestimonials();
  DSA_loadSettings();

  document.getElementById('btn-add-service').addEventListener('click', () => DSA_openServiceModal());
  document.getElementById('btn-add-project').addEventListener('click', () => DSA_openProjectModal());
  document.getElementById('btn-add-testimonial').addEventListener('click', () => DSA_openTestimonialModal());
  document.getElementById('btn-save-settings').addEventListener('click', DSA_saveSettings);

  document.querySelectorAll('.admin-modal-close').forEach(btn => {
    btn.addEventListener('click', DSA_closeAllModals);
  });
  document.querySelectorAll('.admin-modal-overlay').forEach(o => {
    o.addEventListener('click', (e) => { if (e.target === o) DSA_closeAllModals(); });
  });

  document.getElementById('confirm-cancel').addEventListener('click', DSA_closeConfirm);

  // Initialize notifications
  DSA_initNotifications();

  // Listen for real-time updates to messages
  DSA_Store.onUpdate((key) => {
    if (key === 'messages') {
      DSA_renderNotifications();
      DSA_adminToast('New message received! 🔔', 'info');
    }
  });
}

/* ─── Overview ───────────────────────────────────────── */
function DSA_renderOverview() {
  const svcs  = DSA_Store.get('services') || [];
  const prjs  = DSA_Store.get('projects') || [];
  const tsts  = DSA_Store.get('testimonials') || [];

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('ov-services',     svcs.length);
  set('ov-projects',     prjs.length);
  set('ov-testimonials', tsts.length);
  set('ov-countries',    new Set(prjs.map(p => p.country)).size);
  set('badge-services',     svcs.length);
  set('badge-projects',     prjs.length);
  set('badge-testimonials', tsts.length);
}

/* ═══════════ SERVICES ═══════════ */
function DSA_renderAdminServices() {
  const list = document.getElementById('services-list');
  const svcs = DSA_Store.get('services') || [];
  DSA_renderOverview();

  if (!svcs.length) {
    list.innerHTML = `<div class="admin-empty"><div class="admin-empty-icon">⚡</div><p class="admin-empty-text">No services yet. Click "Add Service" to get started.</p></div>`;
    return;
  }

  list.innerHTML = svcs.map(svc => `
    <div class="admin-item-card">
      <div class="admin-item-icon">${svc.icon || '⚡'}</div>
      <div class="admin-item-info">
        <div class="admin-item-title">${DSA_aEsc(svc.title)}</div>
        <div class="admin-item-sub">${DSA_aEsc(svc.description)}</div>
      </div>
      <div class="admin-item-actions">
        <button class="admin-icon-btn edit" onclick="DSA_openServiceModal('${DSA_aEsc(svc.id)}')" title="Edit">✏️</button>
        <button class="admin-icon-btn delete" onclick="DSA_deleteService('${DSA_aEsc(svc.id)}')" title="Delete">🗑️</button>
      </div>
    </div>
  `).join('');
}

function DSA_openServiceModal(id) {
  const svcs = DSA_Store.get('services') || [];
  const svc  = id ? svcs.find(s => s.id === id) : null;

  document.getElementById('service-modal-title').textContent = svc ? 'Edit Service' : 'Add New Service';
  document.getElementById('service-id').value     = svc?.id || '';
  document.getElementById('service-title').value  = svc?.title || '';
  document.getElementById('service-desc').value   = svc?.description || '';
  document.getElementById('service-icon').value   = svc?.icon || '';

  document.getElementById('service-modal').classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('service-form').onsubmit = (e) => {
    e.preventDefault();
    DSA_saveService(svc ? 'edit' : 'add');
  };
}

function DSA_saveService(mode) {
  const title = document.getElementById('service-title').value.trim();
  const desc  = document.getElementById('service-desc').value.trim();
  const icon  = document.getElementById('service-icon').value.trim() || DSA_DEFAULT_ICON;
  const id    = document.getElementById('service-id').value || DSA_genId('svc');

  if (!title || !desc) { DSA_adminToast('Please fill in all required fields', 'error'); return; }

  let svcs = DSA_Store.get('services') || [];
  if (mode === 'edit') {
    svcs = svcs.map(s => s.id === id ? { ...s, title, description: desc, icon } : s);
    DSA_adminToast('Service updated ✅', 'success');
  } else {
    svcs.push({ id, title, description: desc, icon });
    DSA_adminToast('Service added ✅', 'success');
  }

  DSA_Store.set('services', svcs);
  DSA_closeAllModals();
  DSA_renderAdminServices();
}

function DSA_deleteService(id) {
  DSA_openConfirm('Delete Service', 'This service will be removed from the website.', () => {
    let svcs = DSA_Store.get('services') || [];
    DSA_Store.set('services', svcs.filter(s => s.id !== id));
    DSA_renderAdminServices();
    DSA_adminToast('Service deleted', 'success');
  });
}

/* ═══════════ PROJECTS ═══════════ */
function DSA_renderAdminProjects() {
  const list = document.getElementById('projects-list');
  const prjs = DSA_Store.get('projects') || [];
  DSA_renderOverview();

  if (!prjs.length) {
    list.innerHTML = `<div class="admin-empty"><div class="admin-empty-icon">🏗️</div><p class="admin-empty-text">No projects yet. Click "Add Project" to get started.</p></div>`;
    return;
  }

  list.innerHTML = prjs.map(prj => `
    <div class="admin-item-card">
      <img class="admin-item-thumb" src="${DSA_aEsc(prj.image)}" alt="${DSA_aEsc(prj.title)}"
           onerror="this.src='assets/images/project-substation.png'">
      <div class="admin-item-info">
        <div class="admin-item-title">${DSA_aEsc(prj.title)}</div>
        <div class="admin-item-sub">${DSA_aEsc(prj.description)}</div>
        <div class="admin-item-meta">
          <span class="admin-chip">📍 ${DSA_aEsc(prj.country)}</span>
          <span class="admin-chip">${DSA_aEsc(prj.category)}</span>
          <span class="admin-chip">${DSA_aEsc(prj.year || '')}</span>
        </div>
      </div>
      <div class="admin-item-actions">
        <button class="admin-icon-btn edit" onclick="DSA_openProjectModal('${DSA_aEsc(prj.id)}')" title="Edit">✏️</button>
        <button class="admin-icon-btn delete" onclick="DSA_deleteProject('${DSA_aEsc(prj.id)}')" title="Delete">🗑️</button>
      </div>
    </div>
  `).join('');
}

function DSA_openProjectModal(id) {
  const prjs = DSA_Store.get('projects') || [];
  const prj  = id ? prjs.find(p => p.id === id) : null;

  document.getElementById('project-modal-title').textContent    = prj ? 'Edit Project' : 'Add New Project';
  document.getElementById('project-id').value                   = prj?.id || '';
  document.getElementById('project-title').value                = prj?.title || '';
  document.getElementById('project-desc').value                 = prj?.description || '';
  document.getElementById('project-country').value              = prj?.country || '';
  document.getElementById('project-category').value             = prj?.category || 'Power Systems';
  document.getElementById('project-year').value                 = prj?.year || new Date().getFullYear();
  document.getElementById('project-image-url').value            = prj?.image || '';

  DSA_updateImgPreview();

  document.getElementById('project-modal').classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('project-form').onsubmit = (e) => {
    e.preventDefault();
    DSA_saveProject(prj ? 'edit' : 'add');
  };

  document.getElementById('project-image-url').oninput = DSA_updateImgPreview;
}

function DSA_saveProject(mode) {
  const title    = document.getElementById('project-title').value.trim();
  const desc     = document.getElementById('project-desc').value.trim();
  const country  = document.getElementById('project-country').value.trim();
  const category = document.getElementById('project-category').value;
  const year     = document.getElementById('project-year').value;
  const image    = document.getElementById('project-image-url').value.trim() || 'assets/images/project-substation.png';
  const id       = document.getElementById('project-id').value || DSA_genId('prj');

  if (!title || !desc || !country) { DSA_adminToast('Please fill in all required fields', 'error'); return; }

  let prjs = DSA_Store.get('projects') || [];
  if (mode === 'edit') {
    prjs = prjs.map(p => p.id === id ? { ...p, title, description: desc, country, category, year, image } : p);
    DSA_adminToast('Project updated ✅', 'success');
  } else {
    prjs.push({ id, title, description: desc, country, category, year, image });
    DSA_adminToast('Project added ✅', 'success');
  }

  DSA_Store.set('projects', prjs);
  DSA_closeAllModals();
  DSA_renderAdminProjects();
}

function DSA_deleteProject(id) {
  DSA_openConfirm('Delete Project', 'This project will be removed from the website.', () => {
    DSA_Store.set('projects', (DSA_Store.get('projects') || []).filter(p => p.id !== id));
    DSA_renderAdminProjects();
    DSA_adminToast('Project deleted', 'success');
  });
}

/* ═══════════ TESTIMONIALS ═══════════ */
function DSA_renderAdminTestimonials() {
  const list = document.getElementById('testimonials-list');
  const tsts = DSA_Store.get('testimonials') || [];
  DSA_renderOverview();

  if (!tsts.length) {
    list.innerHTML = `<div class="admin-empty"><div class="admin-empty-icon">💬</div><p class="admin-empty-text">No testimonials yet.</p></div>`;
    return;
  }

  list.innerHTML = tsts.map(t => `
    <div class="admin-item-card">
      <div class="admin-item-icon" style="font-family:Georgia;font-size:1.5rem;color:#0066ff;">"</div>
      <div class="admin-item-info">
        <div class="admin-item-title">${DSA_aEsc(t.name)} — ${DSA_aEsc(t.company)}</div>
        <div class="admin-item-sub">${DSA_aEsc(t.text)}</div>
        <div class="admin-item-meta">
          <span class="admin-chip">⭐ ${t.rating || 5}/5</span>
          <span class="admin-chip">📍 ${DSA_aEsc(t.country)}</span>
        </div>
      </div>
      <div class="admin-item-actions">
        <button class="admin-icon-btn edit" onclick="DSA_openTestimonialModal('${DSA_aEsc(t.id)}')" title="Edit">✏️</button>
        <button class="admin-icon-btn delete" onclick="DSA_deleteTestimonial('${DSA_aEsc(t.id)}')" title="Delete">🗑️</button>
      </div>
    </div>
  `).join('');
}

function DSA_openTestimonialModal(id) {
  const tsts = DSA_Store.get('testimonials') || [];
  const t    = id ? tsts.find(x => x.id === id) : null;

  document.getElementById('testi-modal-title').textContent = t ? 'Edit Testimonial' : 'Add Testimonial';
  document.getElementById('testi-id').value      = t?.id || '';
  document.getElementById('testi-name').value    = t?.name || '';
  document.getElementById('testi-company').value = t?.company || '';
  document.getElementById('testi-country').value = t?.country || '';
  document.getElementById('testi-rating').value  = t?.rating || 5;
  document.getElementById('testi-text').value    = t?.text || '';

  document.getElementById('testi-modal').classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('testi-form').onsubmit = (e) => {
    e.preventDefault();
    DSA_saveTestimonial(t ? 'edit' : 'add');
  };
}

function DSA_saveTestimonial(mode) {
  const name    = document.getElementById('testi-name').value.trim();
  const company = document.getElementById('testi-company').value.trim();
  const country = document.getElementById('testi-country').value.trim();
  const rating  = parseInt(document.getElementById('testi-rating').value) || 5;
  const text    = document.getElementById('testi-text').value.trim();
  const id      = document.getElementById('testi-id').value || DSA_genId('tst');

  if (!name || !text) { DSA_adminToast('Please fill in all required fields', 'error'); return; }

  let tsts = DSA_Store.get('testimonials') || [];
  if (mode === 'edit') {
    tsts = tsts.map(t => t.id === id ? { ...t, name, company, country, rating, text } : t);
    DSA_adminToast('Testimonial updated ✅', 'success');
  } else {
    tsts.push({ id, name, company, country, rating, text });
    DSA_adminToast('Testimonial added ✅', 'success');
  }

  DSA_Store.set('testimonials', tsts);
  DSA_closeAllModals();
  DSA_renderAdminTestimonials();
}

function DSA_deleteTestimonial(id) {
  DSA_openConfirm('Delete Testimonial', 'This testimonial will be removed.', () => {
    DSA_Store.set('testimonials', (DSA_Store.get('testimonials') || []).filter(t => t.id !== id));
    DSA_renderAdminTestimonials();
    DSA_adminToast('Testimonial deleted', 'success');
  });
}

/* ═══════════ SETTINGS ═══════════ */
function DSA_loadSettings() {
  const s = DSA_Store.get('settings') || {};
  const map = {
    'settings-companyEmail':   s.email,
    'settings-companyPhone':   s.phone,
    'settings-companyAddress': s.address,
    'settings-linkedinUrl':    s.linkedin,
    'settings-instagramUrl':   s.instagram,
    'settings-twitterUrl':     s.twitter,
    'settings-adminPassword':  ''
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val || '';
  });
}

function DSA_saveSettings() {
  const cur = DSA_Store.get('settings') || {};
  const g = (id) => document.getElementById(id)?.value.trim() || '';

  DSA_Store.set('settings', {
    ...cur,
    email:         g('settings-companyEmail') || cur.email,
    phone:         g('settings-companyPhone') || cur.phone,
    address:       g('settings-companyAddress') || cur.address,
    linkedin:      g('settings-linkedinUrl') || cur.linkedin,
    instagram:     g('settings-instagramUrl') || cur.instagram,
    twitter:       g('settings-twitterUrl') || cur.twitter,
    adminPassword: g('settings-adminPassword') || cur.adminPassword,
  });
  DSA_adminToast('Settings saved & synced to website ✅', 'success');
}

/* ═══════════ NOTIFICATIONS ═══════════ */
function DSA_initNotifications() {
  document.getElementById('btn-notifications').addEventListener('click', () => {
    document.getElementById('notif-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
    DSA_markAllNotifsRead();
  });
  DSA_renderNotifications();
}

function DSA_renderNotifications() {
  const badge = document.getElementById('notif-badge');
  const list = document.getElementById('notif-list');
  const msgs = DSA_Store.get('messages') || [];

  const unreadCount = msgs.filter(m => !m.read).length;
  if (unreadCount > 0) {
    badge.style.display = 'block';
    badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
  } else {
    badge.style.display = 'none';
  }

  if (!msgs.length) {
    list.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--text-muted)">No messages yet.</div>`;
    return;
  }

  list.innerHTML = msgs.map(m => `
    <div style="padding:1.25rem;border-bottom:1px solid var(--border);background:${m.read ? 'transparent' : 'var(--black-2)'}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:0.5rem">
        <div>
          <strong style="color:var(--text);font-size:0.95rem">${DSA_aEsc(m.name)}</strong>
          <span style="color:var(--text-muted);font-size:0.8rem;margin-left:0.5rem">(${DSA_aEsc(m.email)})</span>
        </div>
        <div style="font-size:0.75rem;color:var(--text-faint)">
          ${new Date(m.date).toLocaleString()}
        </div>
      </div>
      <div style="font-size:0.8rem;color:var(--accent);font-weight:600;margin-bottom:0.5rem;text-transform:uppercase;letter-spacing:0.05em">
        Source: ${DSA_aEsc(m.source)} ${m.type ? ' — ' + DSA_aEsc(m.type) : ''}
      </div>
      <p style="font-size:0.9rem;color:var(--text-muted);line-height:1.5;margin:0">
        ${DSA_aEsc(m.message)}
      </p>
      ${m.country ? `<div style="font-size:0.8rem;color:var(--text-faint);margin-top:0.5rem">Country: ${DSA_aEsc(m.country)} | Budget: ${DSA_aEsc(m.budget)}</div>` : ''}
    </div>
  `).join('');
}

function DSA_markAllNotifsRead() {
  let msgs = DSA_Store.get('messages') || [];
  if (msgs.some(m => !m.read)) {
    msgs = msgs.map(m => ({ ...m, read: true }));
    DSA_Store.set('messages', msgs);
    DSA_renderNotifications();
  }
}

/* ─── Helpers ────────────────────────────────────────── */
function DSA_closeAllModals() {
  document.querySelectorAll('.admin-modal-overlay').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

let _confirmCb = null;

function DSA_openConfirm(title, text, onConfirm) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-text').textContent  = text;
  _confirmCb = onConfirm;
  document.getElementById('confirm-dialog').classList.add('open');
  document.getElementById('confirm-ok').onclick = () => { if (_confirmCb) _confirmCb(); DSA_closeConfirm(); };
}

function DSA_closeConfirm() {
  document.getElementById('confirm-dialog').classList.remove('open');
  _confirmCb = null;
}

function DSA_updateImgPreview() {
  const src     = document.getElementById('project-image-url')?.value || '';
  const preview = document.getElementById('project-img-preview');
  if (!preview) return;
  preview.innerHTML = src
    ? `<img src="${DSA_aEsc(src)}" style="width:100%;height:100%;object-fit:cover" onerror="this.parentElement.innerHTML='<span style=color:#444;font-size:.8rem>Image not found</span>'">`
    : `<span style="color:#444;font-size:.8rem">Enter URL above to preview</span>`;
}

function DSA_adminToast(message, type = 'info') {
  let c = document.querySelector('.admin-toast-container');
  if (!c) {
    c = document.createElement('div');
    c.className = 'admin-toast-container';
    document.body.appendChild(c);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `admin-toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span> ${message}`;
  c.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3200);
}

function DSA_genId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function DSA_aEsc(str) {
  if (typeof str !== 'string') return str ?? '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}
