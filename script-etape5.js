
const SOUVENIRS = [
  { img:'lieu', nom:'Le lieu', r:'-2.5deg', sur:'Observer', titre:'Comprendre un lieu avant d’en parler',
    texte:'Huit semaines au Flower Camping Omaha Beach, entre la mer et les plages du Débarquement. J’ai écouté les équipes et les vacanciers pour trouver quoi raconter.', chiffre:'8 semaines', legende:'au sein de l’équipe communication' },
  { img:'web', nom:'La table', r:'1.5deg', sur:'Mettre en valeur', titre:'Donner envie de venir',
    texte:'J’ai photographié les plats et la salle, puis créé la page du restaurant « Le Ponton » sur WordPress, traduite en trois langues.', chiffre:'23 777', legende:'utilisateurs ont vu la fiche Google du restaurant (au 8 juin 2026)' },
  { img:'video', nom:'La fresque', r:'-1deg', sur:'Raconter', titre:'Filmer un geste qui prend forme',
    texte:'Pendant deux jours, j’ai suivi un graffeur sur un abri de la Seconde Guerre mondiale, puis condensé son travail en une vidéo courte.', chiffre:'71 374', legende:'vues sur Facebook, Instagram et TikTok' },
  { img:'village', nom:'Le Village', r:'2.5deg', sur:'Fédérer', titre:'Faire vivre un événement',
    texte:'Pour le Village d’Omaha, j’ai participé à l’organisation, aux visuels et aux tournages sur le terrain, avec le musée D-Day Omaha.', chiffre:'522 207', legende:'vues cumulées sur les contenus de l’événement' }
];
const $ = s => document.querySelector(s);
const vus = new Set();
let actuel;

SOUVENIRS.forEach(s => {
  const b = document.createElement('button');
  b.className = 'tirage';
  b.style.setProperty('--r', s.r);
  b.innerHTML = `<img src="images/escale-${s.img}.jpg" alt=""><span>${s.nom}</span>`;
  b.onclick = () => {
    actuel = b;
    $('#f-img').src = `images/escale-${s.img}.jpg`;
    ['sur','titre','texte','chiffre','legende'].forEach(k => $('#f-' + k).textContent = s[k]);
    $('#fiche').showModal();
  };
  $('#tirages').append(b);
});

$('#fermer').onclick = () => $('#fiche').close();
$('#fiche').addEventListener('close', () => {
  actuel.classList.add('vu');
  vus.add(actuel);
  $('#compteur').textContent = `${vus.size} / 4 souvenirs découverts`;
  $('#suite').hidden = vus.size < 4;
});

$('#suite').onclick = () => {
  $('#suite').disabled = true;
  $('#fin').classList.add('on');
  setTimeout(() => $('#avion').classList.add('on'), 2400);
  setTimeout(() => location.href = 'etape6.html', 4600);
};
