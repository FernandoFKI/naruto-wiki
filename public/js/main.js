// ============================================================
// main.js — Naruto Wiki
// ============================================================

// HAMBÚRGUER
const hamburgerBtn = document.getElementById('hamburger-btn');
const navPanel     = document.getElementById('nav-panel');
const navOverlay   = document.getElementById('nav-overlay');
const navClose     = document.getElementById('nav-close');

function openMenu() {
  navPanel.classList.add('active');
  navOverlay.classList.add('active');
  hamburgerBtn && hamburgerBtn.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  navPanel.classList.remove('active');
  navOverlay.classList.remove('active');
  hamburgerBtn && hamburgerBtn.classList.remove('active');
  document.body.style.overflow = '';
}

hamburgerBtn && hamburgerBtn.addEventListener('click', openMenu);
navClose     && navClose.addEventListener('click', closeMenu);
navOverlay   && navOverlay.addEventListener('click', closeMenu);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

// ============================================================
// BUSCA — chama a API do servidor
// ============================================================

const searchInput  = document.getElementById('busca-principal');
const searchResult = document.getElementById('search-results');

let searchTimeout = null;

if (searchInput && searchResult) {

  searchInput.addEventListener('input', function () {
    const query = this.value.trim();
    clearTimeout(searchTimeout);
    searchResult.innerHTML = '';

    if (query.length < 2) {
      searchResult.classList.remove('active');
      return;
    }

    // Debounce de 250ms — não dispara a cada tecla
    searchTimeout = setTimeout(async () => {
      try {
        const res  = await fetch(`/api/busca?q=${encodeURIComponent(query)}`);
        const data = await res.json();

        searchResult.innerHTML = '';

        if (data.length === 0) {
          searchResult.innerHTML = '<li class="search-no-result">Nenhum resultado encontrado.</li>';
          searchResult.classList.add('active');
          return;
        }

        data.forEach(item => {
          const li = document.createElement('li');
          li.className = 'search-item';

          const imgHtml = item.thumb
            ? `<img src="${item.thumb}" alt="${item.nome}" />`
            : `<span class="search-icon-placeholder"></span>`;

          li.innerHTML = `
            <a href="/personagem/${item.slug}">
              ${imgHtml}
              <span class="search-item-info">
                <strong>${item.nome}</strong>
                <small>${item.tipo} — ${item.aldeia}</small>
              </span>
            </a>`;

          searchResult.appendChild(li);
        });

        searchResult.classList.add('active');

      } catch (err) {
        console.error('Erro na busca:', err);
      }
    }, 250);
  });

  // Fecha ao clicar fora
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-bar-inner')) {
      searchResult.classList.remove('active');
    }
  });

  // Fecha com Escape
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchResult.classList.remove('active');
      searchInput.blur();
    }
  });
}