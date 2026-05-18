/* ============================================================
   PHIRI MEDIA — script.js
   Admin credentials (change in ADMIN block below):
     Username : phiriadmin
     Password : PhiriMedia2025!
   ============================================================ */

'use strict';

/* ── ADMIN CREDENTIALS ───────────────────────────────────── */
const ADMIN_USER = 'phiriadmin';
const ADMIN_PASS = 'PhiriMedia2025!';
/* ────────────────────────────────────────────────────────── */

const STORAGE_KEY = 'phiriMedia_v2_projects';

/* ── SAMPLE PROJECTS (shown before any admin uploads) ─────── */
/* Using free Unsplash images relevant to printing & design   */
const SAMPLE_PROJECTS = [
  {
    id: 'sample_1',
    title: 'Mthembu Holdings Brand Identity',
    category: 'Branding',
    description: 'Complete brand identity design for a Pretoria-based holdings company, including logo, stationery system, and brand guidelines.',
    client: 'Mthembu Holdings (Pty) Ltd',
    imageUrl: 'https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?w=700&q=75',
    isSample: true,
  },
  {
    id: 'sample_2',
    title: 'Large Format Trade Show Banners',
    category: 'Printing',
    description: 'Set of six 2m × 1m pull-up banners and a 6m × 3m backdrop for the Johannesburg business expo.',
    client: 'Nkosi Financial Services',
    imageUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=75',
    isSample: true,
  },
  {
    id: 'sample_3',
    title: 'Dube Logistics Stationery Suite',
    category: 'Printing',
    description: 'Full corporate stationery package: business cards, letterheads, envelopes, compliment slips, and branded folders.',
    client: 'Dube Logistics SA',
    imageUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=700&q=75',
    isSample: true,
  },
  {
    id: 'sample_4',
    title: 'Sithole Attorneys Logo & Rebrand',
    category: 'Graphic Design',
    description: 'Logo redesign and complete visual identity refresh for an established Pretoria law firm entering a new era.',
    client: 'Sithole Attorneys Inc.',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=75',
    isSample: true,
  },
  {
    id: 'sample_5',
    title: 'CIPC Registration & CSD Setup',
    category: 'Business Consulting',
    description: 'End-to-end company registration, CSD profile creation, and B-BBEE affidavit for a new construction startup.',
    client: 'Zondo Construction (Pty) Ltd',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&q=75',
    isSample: true,
  },
  {
    id: 'sample_6',
    title: 'Pharmacy Signage & Wayfinding',
    category: 'Signage',
    description: 'Indoor and outdoor signage system for a new community pharmacy, including LED lightbox sign, window vinyl, and directional signage.',
    client: 'Mokoena Pharmacy',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=75',
    isSample: true,
  },
];

/* ============================================================
   HELPERS
   ============================================================ */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function openModal(el)  { el.classList.add('open');  document.body.style.overflow = 'hidden'; }
function closeModal(el) { el.classList.remove('open'); document.body.style.overflow = ''; }

/* ============================================================
   NAVBAR
   ============================================================ */
(function initNav() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks  = $('#navLinks');
  const backdrop  = $('#navBackdrop');

  function openMenu() {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-label', 'Close menu');
    hamburger.setAttribute('aria-expanded', 'true');
    navLinks.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-label', 'Open menu');
    hamburger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close when any nav link is clicked
  $$('.nav-links a').forEach(a => a.addEventListener('click', closeMenu));

  // Close when backdrop is clicked
  backdrop.addEventListener('click', closeMenu);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
  });
})();

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, {
    threshold: 0,          // trigger as soon as 1px is visible
    rootMargin: '0px 0px -40px 0px'
  });

  $$('.reveal').forEach(el => {
    // If already fully in viewport on load, make visible immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    } else {
      io.observe(el);
    }
  });
}

/* ============================================================
   STATS COUNTER
   ============================================================ */
(function initStats() {
  const nums = $$('.stat-num[data-target]');
  let done = false;
  const io = new IntersectionObserver(entries => {
    if (done || !entries.some(e => e.isIntersecting)) return;
    done = true;
    nums.forEach(el => {
      const target = +el.dataset.target;
      const t0 = performance.now();
      const dur = 1600;
      function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.25 });
  const band = $('.stats-band');
  if (band) io.observe(band);
})();

/* ============================================================
   LOCAL STORAGE
   ============================================================ */
function loadUserProjects() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}
function saveUserProjects(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

/* ============================================================
   RENDER PUBLIC PROJECTS GRID
   ============================================================ */
function renderProjects() {
  const grid   = $('#projectsGrid');
  const noMsg  = $('#noProjectsMsg');
  const userProjects = loadUserProjects();

  // Merge: user uploads first, then samples
  const allProjects = [...userProjects, ...SAMPLE_PROJECTS];

  // Clear existing cards
  $$('.project-card', grid).forEach(c => c.remove());

  if (allProjects.length === 0) {
    noMsg.style.display = '';
    return;
  }
  noMsg.style.display = 'none';

  allProjects.forEach(proj => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';

    // Determine image source
    let imgHtml;
    if (proj.imageData) {
      imgHtml = `<img src="${proj.imageData}" alt="${escHtml(proj.title)}" loading="lazy"/>`;
    } else if (proj.imageUrl) {
      imgHtml = `<img src="${proj.imageUrl}" alt="${escHtml(proj.title)}" loading="lazy"/>`;
    } else {
      imgHtml = `<div class="proj-img-placeholder"><span>No Image</span></div>`;
    }

    card.innerHTML = `
      <div class="proj-img">${imgHtml}</div>
      <div class="proj-body">
        <p class="proj-cat">${escHtml(proj.category)}</p>
        <h3 class="proj-title">${escHtml(proj.title)}</h3>
        <p class="proj-desc">${escHtml(proj.description || '')}</p>
        ${proj.client ? `<p class="proj-client">Client: ${escHtml(proj.client)}</p>` : ''}
      </div>
    `;

    card.addEventListener('click', () => openLightbox(proj));
    grid.appendChild(card);
  });

  // Re-init reveal for new cards
  initReveal();
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ============================================================
   LIGHTBOX
   ============================================================ */
(function initLightbox() {
  const overlay = $('#lightbox');
  $('#closeLightbox').addEventListener('click', () => closeModal(overlay));
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(overlay); });
})();

function openLightbox(proj) {
  const overlay = $('#lightbox');
  const img = $('#lightboxImg');

  const src = proj.imageData || proj.imageUrl || '';
  if (src) {
    img.src = src;
    img.alt = proj.title;
    img.style.display = 'block';
  } else {
    img.style.display = 'none';
  }
  $('#lbCategory').textContent = proj.category || '';
  $('#lbTitle').textContent    = proj.title || '';
  $('#lbDesc').textContent     = proj.description || '';
  $('#lbClient').textContent   = proj.client ? `Client: ${proj.client}` : '';

  openModal(overlay);
}

/* ============================================================
   ADMIN — login
   ============================================================ */
(function initLogin() {
  const loginOverlay = $('#adminLoginModal');
  const loginForm    = $('#loginForm');
  const loginError   = $('#loginError');

  function openAdminOrDash(e) {
    e && e.preventDefault();
    if (sessionStorage.getItem('phiriAdmin') === '1') {
      refreshDashboard();
      openModal($('#adminDashboard'));
    } else {
      loginError.classList.remove('visible');
      loginForm.reset();
      openModal(loginOverlay);
    }
  }

  ['#adminNavBtn', '#adminLinkFromProjects', '#footerAdminLink'].forEach(sel => {
    const el = $(sel);
    if (el) el.addEventListener('click', openAdminOrDash);
  });

  $('#closeLoginModal').addEventListener('click', () => closeModal(loginOverlay));
  loginOverlay.addEventListener('click', e => { if (e.target === loginOverlay) closeModal(loginOverlay); });

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const u = $('#adminUser').value.trim();
    const p = $('#adminPass').value;
    if (u === ADMIN_USER && p === ADMIN_PASS) {
      sessionStorage.setItem('phiriAdmin', '1');
      loginError.classList.remove('visible');
      closeModal(loginOverlay);
      loginForm.reset();
      refreshDashboard();
      openModal($('#adminDashboard'));
    } else {
      loginError.classList.add('visible');
      $('#adminPass').value = '';
      $('#adminPass').focus();
    }
  });
})();

/* ============================================================
   ADMIN — dashboard
   ============================================================ */
(function initDashboard() {
  const dash = $('#adminDashboard');

  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.tab-btn').forEach(b => b.classList.remove('active'));
      $$('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      $(`#tab-${btn.dataset.tab}`).classList.add('active');
      if (btn.dataset.tab === 'manage') renderManageList();
      if (btn.dataset.tab === 'team')   renderTeamManageList();
    });
  });

  $('#logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('phiriAdmin');
    closeModal(dash);
    // Reset tabs
    $$('.tab-btn').forEach(b => b.classList.remove('active'));
    $$('.tab-content').forEach(c => c.classList.remove('active'));
    $('.tab-btn[data-tab="upload"]').classList.add('active');
    $('#tab-upload').classList.add('active');
  });

  dash.addEventListener('click', e => { if (e.target === dash) closeModal(dash); });
})();

function refreshDashboard() {
  renderManageList();
  renderTeamManageList();
  // Reset upload tab to first
  $$('.tab-btn').forEach(b => b.classList.remove('active'));
  $$('.tab-content').forEach(c => c.classList.remove('active'));
  $('.tab-btn[data-tab="upload"]').classList.add('active');
  $('#tab-upload').classList.add('active');
}

/* ============================================================
   ADMIN — image upload / drag-drop
   ============================================================ */
(function initImageUpload() {
  const dropZone    = $('#fileDropZone');
  const fileInput   = $('#projImage');
  const previewWrap = $('#imagePreviewWrap');
  const previewImg  = $('#imagePreview');
  const removeBtn   = $('#removeImg');
  let dataURL = null;

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be under 5MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      dataURL = ev.target.result;
      previewImg.src = dataURL;
      previewWrap.style.display = 'block';
      dropZone.style.display    = 'none';
    };
    reader.readAsDataURL(file);
  }

  fileInput.addEventListener('change', () => handleFile(fileInput.files[0]));

  dropZone.addEventListener('dragover',  e => { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', ()  => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });

  removeBtn.addEventListener('click', resetImageUpload);

  window.getImageData    = () => dataURL;
  window.resetImageUpload = () => {
    dataURL = null;
    previewImg.src = '';
    fileInput.value = '';
    previewWrap.style.display = 'none';
    dropZone.style.display    = '';
  };
})();

/* ============================================================
   ADMIN — upload form
   ============================================================ */
(function initUploadForm() {
  const form    = $('#uploadForm');
  const success = $('#uploadSuccess');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const title = $('#projTitle').value.trim();
    if (!title) { $('#projTitle').focus(); return; }

    const proj = {
      id:          Date.now(),
      title,
      category:    $('#projCategory').value,
      description: $('#projDesc').value.trim(),
      client:      $('#projClient').value.trim(),
      imageData:   window.getImageData ? window.getImageData() : null,
      date:        new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }),
    };

    const all = loadUserProjects();
    all.unshift(proj);
    saveUserProjects(all);

    form.reset();
    window.resetImageUpload && window.resetImageUpload();
    success.classList.add('visible');
    setTimeout(() => success.classList.remove('visible'), 3500);

    renderProjects();
  });
})();

/* ============================================================
   ADMIN — manage / delete
   ============================================================ */
function renderManageList() {
  const list = $('#manageList');
  const userProjects = loadUserProjects();

  list.innerHTML = '';

  if (userProjects.length === 0) {
    list.innerHTML = '<p class="empty-msg">No user-uploaded projects yet. Upload one in the "Upload Project" tab.</p>';
    return;
  }

  userProjects.forEach(proj => {
    const item = document.createElement('div');
    item.className = 'manage-item';

    const thumb = proj.imageData
      ? `<img src="${proj.imageData}" alt="" />`
      : `<div class="manage-thumb-placeholder">No img</div>`;

    item.innerHTML = `
      <div class="manage-thumb">${thumb}</div>
      <div class="manage-info">
        <strong>${escHtml(proj.title)}</strong>
        <span class="mi-cat">${escHtml(proj.category)}</span>
        <span class="mi-date">${proj.date || ''}</span>
      </div>
      <button class="delete-btn" data-id="${proj.id}">Delete</button>
    `;

    item.querySelector('.delete-btn').addEventListener('click', () => {
      if (confirm(`Delete "${proj.title}"? This cannot be undone.`)) {
        saveUserProjects(loadUserProjects().filter(p => p.id !== proj.id));
        renderManageList();
        renderProjects();
      }
    });

    list.appendChild(item);
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
(function initContactForm() {
  const form    = $('#contactForm');
  const success = $('#formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    // In production: POST to your backend or email API here.
    form.reset();
    success.classList.add('visible');
    setTimeout(() => success.classList.remove('visible'), 4500);
  });
})();

/* ============================================================
   TEAM MEMBERS
   ============================================================ */
const TEAM_KEY = 'phiriMedia_v2_team';

function loadTeamMembers() {
  try { return JSON.parse(localStorage.getItem(TEAM_KEY)) || []; }
  catch { return []; }
}
function saveTeamMembers(arr) {
  localStorage.setItem(TEAM_KEY, JSON.stringify(arr));
}

/* Render dynamic team cards on the public page */
function renderTeamCards() {
  const container = $('#dynamicTeamCards');
  if (!container) return;
  container.innerHTML = '';

  const members = loadTeamMembers();
  members.forEach(m => {
    const card = document.createElement('div');
    card.className = 'team-card reveal';

    const imgHtml = m.photoData
      ? `<img src="${m.photoData}" alt="${escHtml(m.name)}" class="team-photo" />`
      : `<div class="team-photo-placeholder">
           <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="18" r="8" stroke="currentColor" stroke-width="2"/><path d="M8 42c0-8.837 7.163-14 16-14s16 5.163 16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
           <span>No Photo</span>
         </div>`;

    card.innerHTML = `
      <div class="team-img-wrap">
        ${imgHtml}
        <div class="team-accent-bar ${m.accent || 'teal'}"></div>
      </div>
      <div class="team-info">
        <h3 class="team-name">${escHtml(m.name)}</h3>
        <p class="team-role ${m.accent || 'teal'}">${escHtml(m.role)}</p>
        ${m.bio ? `<p class="team-bio">${escHtml(m.bio)}</p>` : ''}
      </div>
    `;
    container.appendChild(card);
  });

  initReveal();
}

/* Render manage list inside admin dashboard */
function renderTeamManageList() {
  const list = $('#teamManageList');
  if (!list) return;
  const members = loadTeamMembers();
  list.innerHTML = '';

  if (members.length === 0) {
    list.innerHTML = '<p class="empty-msg">No additional members yet. Add one above.</p>';
    return;
  }

  members.forEach(m => {
    const item = document.createElement('div');
    item.className = 'manage-item';

    const thumb = m.photoData
      ? `<img src="${m.photoData}" alt="${escHtml(m.name)}" />`
      : `<div class="manage-thumb-placeholder">No photo</div>`;

    item.innerHTML = `
      <div class="manage-thumb">${thumb}</div>
      <div class="manage-info">
        <strong>${escHtml(m.name)}</strong>
        <span class="mi-cat">${escHtml(m.role)}</span>
      </div>
      <button class="delete-btn" data-tid="${m.id}">Remove</button>
    `;

    item.querySelector('.delete-btn').addEventListener('click', () => {
      if (confirm(`Remove ${m.name} from the team?`)) {
        saveTeamMembers(loadTeamMembers().filter(x => x.id !== m.id));
        renderTeamManageList();
        renderTeamCards();
      }
    });
    list.appendChild(item);
  });
}

/* Team photo upload */
(function initTeamPhotoUpload() {
  const dropZone   = $('#tmDropZone');
  const fileInput  = $('#tmPhoto');
  const prevWrap   = $('#tmPreviewWrap');
  const prevImg    = $('#tmPreview');
  const removeBtn  = $('#tmRemoveImg');
  if (!dropZone) return;

  let tmDataURL = null;

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > 5 * 1024 * 1024) { alert('Photo must be under 5MB.'); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      tmDataURL = ev.target.result;
      prevImg.src = tmDataURL;
      prevWrap.style.display = 'block';
      dropZone.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  fileInput.addEventListener('change', () => handleFile(fileInput.files[0]));
  dropZone.addEventListener('dragover',  e => { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', ()  => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault(); dropZone.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });
  removeBtn.addEventListener('click', resetTeamPhoto);

  window.getTeamPhotoData = () => tmDataURL;
  window.resetTeamPhoto   = () => {
    tmDataURL = null; prevImg.src = ''; fileInput.value = '';
    prevWrap.style.display = 'none'; dropZone.style.display = '';
  };
})();

/* Team form submit */
(function initTeamForm() {
  const form    = $('#teamMemberForm');
  const success = $('#teamAddSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#tmName').value.trim();
    const role = $('#tmRole').value.trim();
    if (!name || !role) {
      if (!name) $('#tmName').focus();
      else $('#tmRole').focus();
      return;
    }

    const member = {
      id:        Date.now(),
      name,
      role,
      bio:       $('#tmBio').value.trim(),
      accent:    $('#tmAccent').value,
      photoData: window.getTeamPhotoData ? window.getTeamPhotoData() : null,
    };

    const all = loadTeamMembers();
    all.push(member);
    saveTeamMembers(all);

    form.reset();
    window.resetTeamPhoto && window.resetTeamPhoto();
    success.classList.add('visible');
    setTimeout(() => success.classList.remove('visible'), 3500);

    renderTeamManageList();
    renderTeamCards();
  });
})();

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  renderProjects();
  renderTeamCards();
});