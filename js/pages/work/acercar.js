(function () {
  // const playButton = document.getElementById('media-card-2-play');
  // const player = document.getElementById('media-player-mobile');
  // const iframe = document.getElementById('media-player-iframe-mobile');
  // const closeButton = document.getElementById('media-player-close');

  // if (!playButton || !player || !iframe) return;

  // playButton.addEventListener('click', (e) => {
  //   e.preventDefault();
  //   e.stopPropagation();
    
  //   const videoId = playButton.closest('.media-card--video')?.dataset?.videoId;
  //   if (!videoId) return;

  //   player.hidden = false;
  //   iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  //   player.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // });

  // if (closeButton) {
  //   closeButton.addEventListener('click', () => {
  //     player.hidden = true;
  //     iframe.src = '';
  //   });
  // }

  // Dropdown toggle for MORE INFORMATION on mobile
  const dropdownToggle = document.getElementById('more-info-toggle');
  const dropdownContent = document.getElementById('more-info-content');

  if (dropdownToggle && dropdownContent) {
    dropdownToggle.addEventListener('click', () => {
      dropdownContent.classList.toggle('show');
      dropdownToggle.classList.toggle('active');
    });
  }
})();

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
