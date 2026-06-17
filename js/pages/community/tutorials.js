(function () {
    'use strict';

    // ── Stat pills ──────────────────────────────────────────
    var pills          = document.querySelectorAll('.stat-pill');
    var availableCount = document.querySelectorAll('.badge-available').length;
    var sectionsCount  = document.querySelectorAll('.resources-section').length;
    var packagesCount  = document.querySelectorAll('.pkg-tab:not([data-filter="all"])').length;

    [availableCount, sectionsCount, packagesCount].forEach(function (count, i) {
        if (pills[i]) {
            var strong = pills[i].querySelector('strong');
            if (strong) strong.textContent = count;
        }
    });

    // ── Package filter tabs ──────────────────────────────────
    var tabs      = document.querySelectorAll('.pkg-tab');
    var cards     = document.querySelectorAll('#r-cards .resource-card');
    var container = document.getElementById('r-cards');

    if (!tabs.length || !cards.length || !container) return;

    // Label de conteo
    var countLabel = document.createElement('p');
    countLabel.style.cssText = 'font-size:0.8rem;color:#888;margin-bottom:0.75rem;';
    countLabel.textContent   = 'Showing all ' + cards.length + ' tutorials';
    container.parentNode.insertBefore(countLabel, container);

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var filter = tab.getAttribute('data-filter');

            tabs.forEach(function (t) {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            var visible = 0;
            cards.forEach(function (card) {
                if (filter === 'all' || card.getAttribute('data-pkg') === filter) {
                    card.classList.remove('hidden');
                    visible++;
                } else {
                    card.classList.add('hidden');
                }
            });

            countLabel.textContent = visible === cards.length
                ? 'Showing all ' + cards.length + ' tutorials'
                : 'Showing ' + visible + ' of ' + cards.length + ' tutorials';
        });
    });

}());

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
