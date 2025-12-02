document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ===== HERO SLIDESHOW ===== */
const slides = document.querySelectorAll('.hero__img .slide');
const prevBtn = document.querySelector('.slide-btn--prev');
const nextBtn = document.querySelector('.slide-btn--next');

let cur = 0;
const show = idx => slides.forEach((s, i) => s.classList.toggle('active', i === idx));

const next = () => {
  cur = (cur + 1) % slides.length;
  show(cur);
};
const prev = () => {
  cur = (cur - 1 + slides.length) % slides.length;
  show(cur);
};

let auto = setInterval(next, 2000);

prevBtn.addEventListener('click', () => { clearInterval(auto); prev(); auto = setInterval(next, 2000); });
nextBtn.addEventListener('click', () => { clearInterval(auto); next(); auto = setInterval(next, 2000); });

/* ===== POPUP CTA ===== */
const openBtn = document.getElementById('openCtaPopup');
const closeBtn = document.getElementById('closeCtaPopup');
const popup = document.getElementById('ctaPopup');
const form = document.getElementById('ctaForm');

openBtn.addEventListener('click', () => popup.classList.add('show'));
closeBtn.addEventListener('click', () => popup.classList.remove('show'));
popup.addEventListener('click', e => {
  if (e.target === popup) popup.classList.remove('show');
});

function sendCtaPopup(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  alert(`Cảm ơn ${data.name}! Chúng tôi sẽ liên hệ sớm.`);
  form.reset();
  popup.classList.remove('show');
}