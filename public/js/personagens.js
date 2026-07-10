// ============================================================
// personagens.js — Filtro da galeria
// ============================================================

const filterBtns = document.querySelectorAll('.filter-btn');
const charCards  = document.querySelectorAll('.char-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filtro = this.dataset.filtro;

    charCards.forEach(card => {
      const aldeias = card.dataset.aldeia || '';
      if (filtro === 'todos' || aldeias.includes(filtro)) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.25s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
