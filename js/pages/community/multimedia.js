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