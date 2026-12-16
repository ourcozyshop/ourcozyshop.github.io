
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.textContent = open ? '✕' : '☰';
  });
}
const search = document.getElementById('productSearch');
const filter = document.getElementById('categoryFilter');
const grid = document.getElementById('productGrid');
const empty = document.getElementById('emptyState');
if (search && grid) {
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const cat = filter ? filter.value : '';
    let visible = 0;
    grid.querySelectorAll('.product-card').forEach(card => {
      const matchName = card.dataset.name.includes(q);
      const matchCat = !cat || card.dataset.category === cat;
      const show = matchName && matchCat;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  };
  search.addEventListener('input', apply);
  if (filter) filter.addEventListener('change', apply);
}
