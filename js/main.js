/* ========================================
   MAIN JS — Mar Brava
   ======================================== */

// Preloader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 1500);
});

// Nav scroll & Back to top
const nav = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
  backToTop.classList.toggle('visible', window.scrollY > 600);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(l =>
  l.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  })
);

// Reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Counter animation
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target);
    const start = performance.now();
    (function update(now) {
      const p = Math.min((now - start) / 2000, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      const cur = Math.floor(ease * target);
      el.textContent = target >= 1000 ? cur.toLocaleString() + '+' : cur + (target === 98 ? '%' : '');
      if (p < 1) requestAnimationFrame(update);
    })(start);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// Menu items data
const menuItems = [
  { name: 'Ceviche Clásico', desc: 'Corvina fresca en leche de tigre, cebolla morada, camote glaseado y choclo serrano.', price: 'S/. 42', category: 'ceviches', tag: 'Estrella', img: 'img/ceviche.webp', badges: ['Fresco', 'Sin Gluten'] },
  { name: 'Tiradito Nikkei', desc: 'Láminas de atún en salsa de ají amarillo con sésamo tostado y cebollín.', price: 'S/. 48', category: 'tiraditos', tag: 'Premium', img: 'img/tiradito-pescado-aji-amarillo.webp', badges: ['Fusión', 'Chef Special'] },
  { name: 'Leche de Tigre', desc: 'Jugo concentrado de ceviche con trozos de pescado, calamar, canchita y chifles.', price: 'S/. 28', category: 'ceviches', tag: '', img: 'img/leche-de-tigre.webp', badges: ['Potente', 'Popular'] },
  { name: 'Arroz con Mariscos', desc: 'Arroz cremoso con langostinos, pulpo, calamar, conchas y salsa criolla.', price: 'S/. 52', category: 'calientes', tag: 'Para compartir', img: 'img/arroz-con-marisco.webp', badges: ['Contundente', 'Favorito'] },
  { name: 'Pisco Sour Clásico', desc: 'Pisco quebranta, limón, jarabe de goma, clara de huevo y amargo de angostura.', price: 'S/. 26', category: 'bebidas', tag: '', img: 'img/pisco-sour.webp', badges: ['Cocktail', 'Signature'] },
  { name: 'Tiradito de Pulpo', desc: 'Pulpo al olivo con crema de aceituna botija, alcaparras y aceite de trufa.', price: 'S/. 54', category: 'tiraditos', tag: 'Nuevo', img: 'img/tiradito-pulpo.webp', badges: ['Gourmet', 'Nuevo'] }
];

// Render menu
const menuGrid = document.getElementById('menuGrid');
function renderMenu(filter = 'all') {
  const f = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
  menuGrid.innerHTML = f.map((item, i) => `
    <div class="menu-card" style="animation: fadeUp 0.5s ${i * 0.1}s both ease;">
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        ${item.tag ? `<div class="menu-card-tag">${item.tag}</div>` : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-top">
          <div class="menu-card-name">${item.name}</div>
          <div class="menu-card-price">${item.price}</div>
        </div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          ${item.badges.map(b => `<span class="menu-card-badge">${b}</span>`).join('')}
        </div>
      </div>
    </div>`).join('');
}
renderMenu();

// Menu tab filtering
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.filter);
  });
});

// Reservation handler
function handleReservation() {
  const btn = document.querySelector('.form-submit');
  btn.textContent = '¡Reserva Confirmada! ✓';
  btn.style.background = 'linear-gradient(135deg, var(--teal), var(--seafoam))';
  setTimeout(() => {
    btn.textContent = 'Confirmar Reserva →';
    btn.style.background = '';
  }, 3000);
}

// Inject fadeUp keyframes
const s = document.createElement('style');
s.textContent = `@keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`;
document.head.appendChild(s);
