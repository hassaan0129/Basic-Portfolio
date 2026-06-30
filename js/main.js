// ============================================
// FILTER
// ============================================
const filterBtns = document.querySelectorAll('.filter__btn');
const gridItems  = document.querySelectorAll('.grid__item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    // update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // show/hide grid items
    gridItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// ============================================
// HAMBURGER NAV
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
}
