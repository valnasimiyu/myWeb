// ---------- Scroll reveal ----------
const reveals = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  reveals.forEach(r => r.classList.add('visible'));
} else {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => obs.observe(r));
}

// ---------- Project filter (only active if filter buttons exist) ----------
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');
const grid = document.getElementById('projectGrid');

function checkEmpty() {
  if (!grid) return;
  const visible = [...cards].filter(c => c.style.display !== 'none');
  const existing = document.getElementById('emptyState');
  if (visible.length === 0 && !existing) {
    const empty = document.createElement('div');
    empty.id = 'emptyState';
    empty.innerHTML =
      '<section class="empty-section">' +
      '<div class="empty-animal">🦊</div>' +
      '<p class="empty-title">Nothing here yet!</p>' +
      '<p class="empty-sub">This section is still brewing — check back soon.</p>' +
      '</section>';
    grid.appendChild(empty);
  } else if (visible.length > 0 && existing) {
    existing.remove();
  }
}

filterBtns.forEach(btn => {
  btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
    });
    checkEmpty();
  });
});

// ---------- Project modal ----------
const modal = document.getElementById('projectModal');
const modalBox = modal ? modal.querySelector('.modal-box') : null;
const modalClose = document.getElementById('modalClose');
let lastFocused = null;

function openModal(card) {
  if (!modal) return;
  lastFocused = card;
  document.getElementById('modal-tag').textContent = card.dataset.tag || '';
  document.getElementById('modal-title').textContent = card.dataset.title || '';
  document.getElementById('modal-body').textContent = card.dataset.full || card.dataset.desc || '';

  // Build stack chips and links with DOM methods (no innerHTML from data attributes)
  const stackEl = document.getElementById('modal-stack');
  stackEl.replaceChildren();
  (card.dataset.stack || '').split(',').map(s => s.trim()).filter(Boolean).forEach(s => {
    const chip = document.createElement('span');
    chip.className = 'stack-chip';
    chip.textContent = s;
    stackEl.appendChild(chip);
  });

  const linksEl = document.getElementById('modal-links');
  linksEl.replaceChildren();
  card.querySelectorAll('a.project-link[href]').forEach(l => {
    const a = document.createElement('a');
    a.href = l.href;
    a.className = 'project-link';
    a.rel = 'noopener';
    a.textContent = l.textContent;
    linksEl.appendChild(a);
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalBox.focus();
}

function closeModal() {
  if (!modal || !modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

cards.forEach(card => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card);
    }
  });
});

if (modal) {
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  modalClose.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    // keep Tab focus inside the open dialog
    if (e.key === 'Tab' && modal.classList.contains('open')) {
      const focusable = modalBox.querySelectorAll('button, a[href]');
      if (!focusable.length) { e.preventDefault(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

// ---------- Active nav on scroll ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
let ticking = false;

function updateActiveNav() {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    const active = a.getAttribute('href') === '#' + current;
    a.style.color = active ? 'var(--rust)' : '';
    if (active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateActiveNav);
    ticking = true;
  }
}, { passive: true });
updateActiveNav();