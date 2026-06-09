const io = new IntersectionObserver(entries =>
    entries.forEach(e => e.isIntersecting && (e.target.style.animationPlayState = 'running', io.unobserve(e.target)))
, { threshold: 0.1 });

document.querySelectorAll('.news-card, .more-news-item').forEach(el => {
    el.style.animationPlayState = 'paused';
    io.observe(el);
});