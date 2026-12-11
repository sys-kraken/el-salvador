// Mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('links');
burger?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Room rates pop-up
const modal = document.getElementById('rates-modal');
const openRates = () => { modal.classList.add('open'); document.body.classList.add('lock'); modal.querySelector('.x').focus(); };
const closeRates = () => { modal.classList.remove('open'); document.body.classList.remove('lock'); };
document.querySelectorAll('[data-rates]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openRates(); }));
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeRates(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeRates(); closeLb(); } });
if (document.body.dataset.popup === 'auto' && !sessionStorage.getItem('esbr-rates-seen')) {
  setTimeout(openRates, 900);
  sessionStorage.setItem('esbr-rates-seen', '1');
}

// Lightbox for galleries
const lb = document.createElement('div');
lb.className = 'lb';
lb.innerHTML = '<img alt="">';
document.body.appendChild(lb);
const closeLb = () => lb.classList.remove('open');
lb.addEventListener('click', closeLb);
document.querySelectorAll('[data-zoom] img').forEach(img => img.addEventListener('click', () => {
  lb.querySelector('img').src = img.src;
  lb.querySelector('img').alt = img.alt;
  lb.classList.add('open');
}));

// Inquiry form: opens the visitor's email app with the details filled in
document.querySelectorAll('form.inq').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const lines = Object.entries(f).filter(([k]) => k !== 'msg').map(([k, v]) => `${k}: ${v || '-'}`);
  const body = lines.join('\n') + '\n\n' + (f.msg || '');
  const subject = form.dataset.subject || 'Inquiry';
  location.href = 'mailto:sales@elsalvadorresort.com?subject=' + encodeURIComponent(subject + (f.Room ? ' – ' + f.Room : '')) + '&body=' + encodeURIComponent(body);
}));

// Home hero slideshow: crossfades every 4 seconds, dots jump to a slide
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dots button');
if (slides.length > 1) {
  let cur = 0, timer;
  const show = n => {
    slides[cur].classList.remove('active'); dots[cur]?.classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('active'); dots[cur]?.classList.add('active');
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 4000); };
  dots.forEach((d, i) => d.addEventListener('click', () => { show(i); start(); }));
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : start());
  start();
}
