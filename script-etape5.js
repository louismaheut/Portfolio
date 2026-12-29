
document.getElementById('suite').addEventListener('click', e => {
  e.target.disabled = true;
  document.getElementById('fin').classList.add('on');
  setTimeout(() => document.getElementById('avion').classList.add('on'), 1500);
  setTimeout(() => { location.href = 'etape6.html'; }, 3200);
});
