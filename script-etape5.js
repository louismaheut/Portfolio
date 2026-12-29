

/* ===== Étape 5 — Dans les coulisses de l’événement ===== */
 
/* ---- À ADAPTER : chemins de tes fichiers ---- */
const CONFIG = {
  MAP_IMAGE:   'images/map-monde.png',    // image de la map affichée sur les écrans
  STAMP_IMAGE: 'images/tampon-usa.png',   // le tampon
  PLANE_IMAGE: '',                        // ton avion (si vide : avion SVG intégré)
  NEXT_PAGE:   'etape6.html'              // la dernière destination
};
 
/* ---- Contenus des 4 objets (à personnaliser) ---- */
const CONTENUS = {
  poster: {
    sub: 'Communication événementielle',
    t: 'Le Village d’Omaha',
    p: 'Un festival autour du Débarquement, organisé au camping pendant les commémorations.',
    l: ['Réunions avec la direction, l’équipe com’ et le musée D-Day Omaha', 'Stories et visuels déclinés à partir du flyer', 'Réunion presse avec Ouest-France']
  },
  phone: {
    sub: 'Audiovisuel et réseaux sociaux',
    t: 'Vidéos et publications',
    p: 'Du scénario à la publication, pour Instagram, TikTok et Facebook.',
    l: ['Vidéos sur le restaurant et l’épicerie : environ 10 000 vues', 'Fresque sur un bunker : 71 374 vues', 'Stories, TikTok et réponses aux messages']
  },
  badge: {
    sub: 'Flower Camping Omaha Beach · 20 avril au 12 juin 2026',
    t: 'Dans l’équipe',
    p: 'Huit semaines au sein de l’équipe communication, à Vierville-sur-Mer.',
    l: ['Tournages sur le terrain pendant le festival', 'Adaptation à la météo, aux pannes et aux délais courts', 'Accueil et orientation des vacanciers']
  },
  ecran: {
    sub: 'Web et référencement',
    t: 'La page « Le Ponton »',
    p: 'Création et mise en ligne de la page du restaurant sur WordPress.',
    l: ['Photos prises pendant le service', 'Page traduite en anglais, allemand et néerlandais', 'Fiche Google : 23 777 utilisateurs au 8 juin 2026']
  }
};
 
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const modal = $('#modal'), bs = $('#backstage');
const vus = new Set();
let fini = false;
 
/* ---- Mise à l’échelle de la scène (1600×900) ---- */
const fit = () => document.documentElement.style.setProperty('--s', Math.min(innerWidth / 1600, innerHeight / 900));
addEventListener('resize', fit); fit();
 
if (matchMedia('(orientation:portrait) and (max-width:700px)').matches) $('#rotate').classList.add('on');
$('#rotate-ok').onclick = () => $('#rotate').classList.remove('on');
 
/* ---- Projecteurs ---- */
const lampes = [220, 470, 800, 1130, 1380].map((x) => {
  const l = document.createElement('i');
  l.className = 'lamp';
  l.style.left = x + 'px';
  l.innerHTML = '<i class="beam"></i>';
  l.firstChild.style.rotate = (800 - x) / 22 + 'deg';
  $('#lamps').appendChild(l);
  return l;
});
 
/* ---- Images : utilisées seulement si elles existent ---- */
function charger(src, ok) {
  if (!src) return;
  const i = new Image();
  i.onload = () => ok(src);
  i.src = src;
}
charger(CONFIG.MAP_IMAGE, (s) => document.documentElement.style.setProperty('--map', `url("${s}")`));
charger(CONFIG.STAMP_IMAGE, (s) => {
  $('#stamp').style.setProperty('--stamp', `url("${s}")`);
  $('#stamp').classList.add('has-img');
});
$('#plane').innerHTML = CONFIG.PLANE_IMAGE
  ? `<img src="${CONFIG.PLANE_IMAGE}" alt="">`
  : `<svg viewBox="0 0 220 80" fill="none"><path d="M0 40h90" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="4 10"/>
     <path fill="#f4f1e8" d="M205 40c0-4-6-7-14-7h-38L118 6h-14l16 27H92l-10-10H72l6 17-6 17h10l10-10h28l-16 27h14l35-27h38c8 0 14-3 14-7z"/></svg>`;
 
/* ---- Introduction : le texte reste affiché pendant la partie « table » ---- */
(async () => {
  for (const [i, p] of [...$$('#intro p')].entries()) { await wait(i ? 1800 : 700); p.classList.add('show'); }
})();
 
/* ---- PARTIE 1 : clic sur un objet → fenêtre → l’objet disparaît ---- */
$$('.item').forEach((o) => o.addEventListener('click', () => {
  const c = CONTENUS[o.dataset.k];
  $('#m-sub').textContent = c.sub;
  $('#m-title').textContent = c.t;
  $('#m-text').textContent = c.p;
  $('#m-list').innerHTML = c.l.map((x) => `<li>${x}</li>`).join('');
  modal.dataset.k = o.dataset.k;
  modal.showModal();
}));
$('#m-close').onclick = $('#m-ok').onclick = () => modal.close();
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', async () => {
  const k = modal.dataset.k;
  if (!k) return;
  modal.dataset.k = '';
  vus.add(k);
  const o = $(`.item[data-k="${k}"]`);
  o.classList.add('gone');
  if (vus.size === 4 && !fini) { fini = true; await wait(1100); finale(); }
});
 
/* ---- PARTIE 2 : la scène apparaît, puis la finale ---- */
async function finale() {
  const ecrans = $$('#backstage .screen');
 
  // 1) La table s’efface, les coulisses apparaissent (encore dans la pénombre)
  $('#intro').classList.add('out');
  $('#table').classList.add('out');
  bs.classList.add('in');
  await wait(2200);
 
  // 2) Les lumières s’allument progressivement
  for (const l of lampes) { l.classList.add('on'); await wait(420); }
  bs.classList.add('lit');
  await wait(900);
 
  // 3) Les écrans s’allument, le décor s’anime brièvement
  ecrans.forEach((s) => s.classList.add('on'));
  bs.classList.add('alive');
  await wait(1500);
 
  // Les résultats du festival s’affichent sur l’écran géant
  bs.classList.add('resultats');
  await wait(5500);

  // 4) La map s’affiche sur tous les écrans
  ecrans.forEach((s) => s.classList.add('map'));
  await wait(3200);
 
  // 5) Les écrans se coupent : écran noir
  ecrans.forEach((s) => s.classList.add('off'));
  bs.classList.remove('alive');
  await wait(500);
  $('#blackout').classList.add('show');
  await wait(1400);
 
  // 6) Le tampon arrive, comme sur les autres pages
  $('#stamp').classList.add('hit');
  await wait(2800);
 
  // 7) L’avion traverse l’écran vers la dernière destination
  $('#plane').classList.add('fly');
  await wait(2700);
  location.href = CONFIG.NEXT_PAGE;
}
 
