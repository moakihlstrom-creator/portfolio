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

// ---------- Video ----------
// Starta inte animationer av sig själva för den som valt minskad rörelse.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach((video) => {
    video.removeAttribute('autoplay');
    video.pause();
  });
}

// ---------- Slider ----------
// Pilknapparna skrollar ett kort åt gången och inaktiveras i ändarna.
document.querySelectorAll('.slider__track').forEach((track) => {
  const prev = document.querySelector(`[aria-controls="${track.id}"][data-dir="prev"]`);
  const next = document.querySelector(`[aria-controls="${track.id}"][data-dir="next"]`);
  const items = [...track.children];

  // Kortens startpositioner i bildraden
  const positions = () => {
    const left = track.getBoundingClientRect().left - track.scrollLeft;
    return items.map((item) => item.getBoundingClientRect().left - left);
  };

  const maxScroll = () => track.scrollWidth - track.clientWidth;

  function update() {
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= maxScroll() - 1;

    // Flytta fokus till den andra knappen om den fokuserade inaktiveras
    if (atStart && document.activeElement === prev) next.focus();
    if (atEnd && document.activeElement === next) prev.focus();

    prev.disabled = atStart;
    next.disabled = atEnd;
  }

  function go(direction) {
    const x = track.scrollLeft;
    const all = positions();
    let target = direction > 0
      ? all.find((p) => p > x + 1)
      : all.reverse().find((p) => p < x - 1);

    if (target === undefined) target = direction > 0 ? maxScroll() : 0;
    track.scrollTo({ left: Math.min(target, maxScroll()) });
  }

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
