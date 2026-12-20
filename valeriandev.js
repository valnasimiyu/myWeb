const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => obs.observe(r));

  // PROJECT FILTER
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
     function checkEmpty() {
  const visible = [...cards].filter(c => c.style.display !== 'none');
  const grid = document.getElementById('projectGrid');
  const existing = document.getElementById('emptyState');
  
  if (visible.length === 0) {
    if (!existing) {
      const empty = document.createElement('div');
      empty.id = 'emptyState';
      empty.innerHTML = `
        <section class="empty-section">
        <div class="empty-animal">🦊</div>
        <p class="empty-title">Nothing here yet!</p>
        <p class="empty-sub">This section is still brewing — check back soon.</p>
        </section>
      `;
      grid.appendChild(empty);
    }
  } else {
    if (existing) existing.remove();
  }
}
checkEmpty();
    });
  });
  

  // PROJECT MODAL
  cards.forEach(card => {
    card.addEventListener('click', () => {
      document.getElementById('modal-tag').textContent = card.dataset.tag || '';
      document.getElementById('modal-title').textContent = card.dataset.title || '';
      document.getElementById('modal-body').textContent = card.dataset.full || card.dataset.desc || '';
      const stackEl = document.getElementById('modal-stack');
      stackEl.innerHTML = (card.dataset.stack || '').split(',').map(s =>
        `<span class="stack-chip">${s.trim()}</span>`
      ).join('');
      const linksEl = document.getElementById('modal-links');
      const originalLinks = card.querySelectorAll('.project-link');
      linksEl.innerHTML = Array.from(originalLinks).map(l =>
        `<a href="${l.href}" class="project-link">${l.textContent}</a>`
      ).join('');
      document.getElementById('projectModal').classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal(e) {
    if (!e || e.target === document.getElementById('projectModal') || e.target.classList.contains('modal-close') || e.currentTarget.classList.contains('modal-close')) {
      document.getElementById('projectModal').classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal({ target: document.getElementById('projectModal') });
  });

  // ACTIVE NAV ON SCROLL
  const sections = document.querySelectorAll('section[id], footer');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--rust)' : '';
    });
  });