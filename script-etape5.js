
document.getElementById('suite').addEventListener('click', e => {
  e.target.disabled = true;
  document.getElementById('fin').classList.add('on');
  setTimeout(() => document.getElementById('avion').classList.add('on'), 1500);
  setTimeout(() => { location.href = 'etape6.html'; }, 3200);
});

document.getElementById('panneau').addEventListener('click', () => {
  const voyage = document.getElementById('voyage');
  voyage.classList.add('depart');
  setTimeout(() => {
    voyage.hidden = true;
    document.querySelector('main').hidden = false;
    window.scrollTo(0, 0);
  }, 800);
});
