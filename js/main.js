// ---------- Mobilmeny ----------
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const main = document.querySelector('main');
const desktop = window.matchMedia('(min-width: 768px)');

function setMenu(open) {
  header.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Close' : 'Menu';
  main.inert = open; // sidan bakom menyn går inte att tabba till
}

menuToggle.addEventListener('click', () => {
  setMenu(!header.classList.contains('is-open'));
});

// Stäng när man klickar på en länk i menyn
header.querySelectorAll('.site-nav__link').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Stäng med Esc och flytta fokus tillbaka till knappen
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Stäng om fönstret blir desktop-brett
desktop.addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

// Slider läggs till i steg 6.
