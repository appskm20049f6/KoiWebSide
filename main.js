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

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('copy-discord');
  const username = document.getElementById('discord-username');
  const status = document.getElementById('copy-status');
  if (!button || !username || !status) return;
  button.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(username.textContent.trim());
      status.textContent = '已複製 Discord 帳號';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(username);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '已選取帳號，請使用複製功能';
    }
  });
});
