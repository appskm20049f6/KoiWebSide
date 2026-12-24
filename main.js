document.addEventListener('DOMContentLoaded', () => {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-category]')];
  const count = document.querySelector('.filter-count');
  function select(value) {
    filters.forEach(button => {
      const active = button.dataset.filter === value;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    let total = 0;
    cards.forEach(card => { const show = value === 'all' || card.dataset.category === value; card.hidden = !show; if(show) total++; });
    if (count) count.textContent = total + ' 項';
  }
  filters.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  function revealHash() {
    const id = location.hash.slice(1);
    const target = cards.find(card => card.id === id);
    if(target && target.hidden) { select('all'); target.scrollIntoView(); }
  }
  addEventListener('hashchange', revealHash);
  revealHash();
});
