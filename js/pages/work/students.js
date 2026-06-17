const track = document.querySelector('.carousel-track');
const dots = document.querySelectorAll('.carousel-dot');
let current = 0;
const total = document.querySelectorAll('.carousel-slide').length;

function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

document.querySelector('.carousel-prev').addEventListener('click', () => goTo(current - 1));
document.querySelector('.carousel-next').addEventListener('click', () => goTo(current + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

document.querySelectorAll('.trainee-info-icon').forEach(icon => {
  icon.addEventListener('click', function (e) {
    e.stopPropagation();
    const card = this.closest('.trainee-photo-wrap');

    document.querySelectorAll('.trainee-photo-wrap.active').forEach(c => {
      if (c !== card) c.classList.remove('active');
    });
    card.classList.toggle('active');
  });
});


document.addEventListener('click', function () {
  document.querySelectorAll('.trainee-photo-wrap.active')
    .forEach(c => c.classList.remove('active'));
});

(function () {
  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -90px 0px' });

    elements.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', initReveal);
})();
