function showSection(tab) {
  const sections = ['videos', 'news', 'students'];
  const buttons = document.querySelectorAll('.mobile-tab-btn');
  
  sections.forEach((s, i) => {
    const el = document.getElementById('section-' + s);
    if (!el) return;
    if (s === tab) {
      el.classList.remove('mobile-section-hidden');
      buttons[i].classList.add('active');
    } else {
      el.classList.add('mobile-section-hidden');
      buttons[i].classList.remove('active');
    }
  });
}

// Only activate on mobile
if (window.innerWidth <= 767) {
  showSection('videos');
}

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
