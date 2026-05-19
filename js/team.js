document.addEventListener('DOMContentLoaded', function() {
    const valueCards = document.querySelectorAll('.team-value-card');
    
    // Initialize collapsed state on load
    function initCollapsed() {
        if (window.innerWidth <= 767) {
            valueCards.forEach(card => {
                card.classList.add('collapsed');
            });
        } else {
            valueCards.forEach(card => {
                card.classList.remove('collapsed');
            });
        }
    }
    
    // Add click event listeners for toggling
    valueCards.forEach(card => {
        card.addEventListener('click', function() {
            if (window.innerWidth <= 767) {
                this.classList.toggle('collapsed');
            }
        });
    });
    
    // Initialize on page load
    initCollapsed();
    
    // Re-initialize on window resize
    window.addEventListener('resize', initCollapsed);
});
