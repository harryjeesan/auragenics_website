document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.feature-card'));

  if (!cards.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = cards.indexOf(entry.target);
        // Staggered delay based on card index
        entry.target.style.transition = `transform 700ms cubic-bezier(.16,.84,.44,1), opacity 600ms ease ${idx * 120}ms`;
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  cards.forEach(card => {
    // Ensure initial hidden state (in case CSS didn't apply yet)
    if (!card.classList.contains('hidden')) card.classList.add('hidden');
    observer.observe(card);
  });

  // Optional: subtle parallax on hero based on mouse movement
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      hero.style.transform = `translate3d(${x * 8}px, ${y * 6}px, 0)`;
    });
    hero.addEventListener('mouseleave', () => hero.style.transform = 'translate3d(0,0,0)');
  }
});