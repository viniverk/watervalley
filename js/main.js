// ===== Nav =====
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// ===== Hero slideshow =====
const slides = [...document.querySelectorAll('.hero-slides img')];
const dotsWrap = document.getElementById('heroDots');
let current = 0, timer;
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Foto ' + (i + 1));
  b.addEventListener('click', () => { go(i); restart(); });
  dotsWrap.appendChild(b);
});
const dots = [...dotsWrap.children];
function go(i) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (i + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}
function restart() { clearInterval(timer); timer = setInterval(() => go(current + 1), 5500); }
dots[0].classList.add('active');
restart();

// ===== Gallery =====
const photos = [
  ['h069','tobo'],['h026','tobo'],['h027','tobo'],['h050','tobo'],['h038','tobo'],['h020','tobo'],['h087','tobo'],['h062','tobo'],['h035','tobo'],
  ['h005','pisc'],['h003','pisc'],['h031','pisc'],['h036','pisc'],['h000','pisc'],['h065','pisc'],['h066','pisc'],['h071','pisc'],['h007','pisc'],
  ['h014','pisc'],['h018','pisc'],['h022','pisc'],['h028','pisc'],['h030','pisc'],['h052','pisc'],['h008','pisc'],['h070','pisc'],['h016','pisc'],['h063','pisc'],
  ['h053','kids'],['h077','kids'],['h015','kids'],['h051','kids'],['h075','kids'],['h056','kids'],
  ['h029','nat'],['h011','nat'],['h086','nat'],['h088','nat'],['h076','nat'],['h073','nat'],['h023','nat'],['h078','nat'],['h079','nat'],['h085','nat'],['h033','nat'],
  ['h084','est'],['h080','est'],['h081','est'],['h082','est'],['h039','est'],['h021','est'],['h041','est'],['h032','est'],['h068','est'],['h083','est'],['h059','est'],['h025','est']
];
// Ordem "Todas": mistura as categorias pra galeria ficar variada
const order = ['h069','h005','h053','h029','h026','h031','h084','h077','h038','h011','h051','h036','h027','h086','h015','h041',
  'h003','h050','h088','h080','h000','h076','h062','h065','h087','h073','h081','h075','h020','h023','h066','h039','h035','h071',
  'h032','h056','h007','h014','h082','h085','h018','h022','h021','h028','h033','h030','h068','h052','h078','h008','h083','h070',
  'h079','h016','h059','h063','h025'];
const catOf = Object.fromEntries(photos);
const gallery = document.getElementById('gallery');
const moreBtn = document.getElementById('moreBtn');
const STEP = 12;
let filter = 'all', shown = STEP, visible = [];

function render() {
  const list = filter === 'all' ? order : photos.filter(p => p[1] === filter).map(p => p[0]);
  visible = list;
  gallery.innerHTML = '';
  list.slice(0, shown).forEach((id, i) => {
    const f = document.createElement('figure');
    if (i % 5 === 1) f.className = 'tall';
    f.style.animationDelay = (i % STEP) * 40 + 'ms';
    f.innerHTML = `<img src="assets/img/${id}.jpg" alt="Water Valley - foto ${id.slice(1)}" loading="lazy">`;
    f.addEventListener('click', () => openLb(i));
    gallery.appendChild(f);
  });
  moreBtn.style.display = shown >= list.length ? 'none' : '';
}
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filters button').forEach(x => x.classList.toggle('active', x === b));
  filter = b.dataset.f; shown = STEP; render();
});
moreBtn.addEventListener('click', () => { shown += STEP; render(); });
render();

// ===== Lightbox =====
const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
let lbIndex = 0;
function setLb(i) {
  lbIndex = (i + visible.length) % visible.length;
  const thumb = gallery.querySelectorAll('img')[lbIndex];
  lbImg.removeAttribute('data-fb');
  lbImg.src = thumb && thumb.dataset.fb ? thumb.src : `assets/img/${visible[lbIndex]}.jpg`;
}
function openLb(i) { setLb(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); }
function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
document.getElementById('lbClose').onclick = closeLb;
document.getElementById('lbPrev').onclick = e => { e.stopPropagation(); setLb(lbIndex - 1); };
document.getElementById('lbNext').onclick = e => { e.stopPropagation(); setLb(lbIndex + 1); };
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') setLb(lbIndex - 1);
  if (e.key === 'ArrowRight') setLb(lbIndex + 1);
});

// ===== Atrações: clique leva à galeria filtrada =====
const attrMap = { 'Toboáguas': 'tobo', 'Piscinas': 'pisc', 'Área Kids': 'kids', 'Rio & Cachoeira': 'nat', 'Quiosques & Lanches': 'est' };
document.querySelectorAll('.attr').forEach(card => card.addEventListener('click', () => {
  const f = attrMap[card.querySelector('h3').textContent];
  const btn = document.querySelector(`#filters button[data-f="${f}"]`);
  if (btn) btn.click();
  document.getElementById('galeria').scrollIntoView({ behavior: 'smooth' });
}));

// ===== Vídeo (carrega só no clique) =====
document.getElementById('videoPoster').addEventListener('click', () => {
  document.getElementById('videoFrame').innerHTML =
    '<iframe src="https://www.youtube.com/embed/xhfZHmCmUSs?autoplay=1&rel=0" title="Vídeo Water Valley" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
});

// ===== Reveal on scroll + contadores =====
document.querySelectorAll('.section-head, .attr, .ticket, .groups, .chalet-media, .chalet-info, .rule, .video-text, .video-frame, .info-card, .feature-content, .contact-info, .map')
  .forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in');
  en.target.querySelectorAll('[data-count]').forEach(n => {
    const end = +n.dataset.count; let v = 0;
    const t = setInterval(() => { v++; n.textContent = v; if (v >= end) clearInterval(t); }, 1200 / end);
  });
  io.unobserve(en.target);
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Parallax leve no destaque =====
const fbg = document.querySelector('.feature-bg');
window.addEventListener('scroll', () => {
  const r = fbg.parentElement.getBoundingClientRect();
  if (r.bottom > 0 && r.top < innerHeight) fbg.style.transform = `translateY(${(r.top - innerHeight / 2) * -0.12}px)`;
}, { passive: true });
