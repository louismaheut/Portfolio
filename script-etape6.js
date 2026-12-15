// À MODIFIER : [texte de secours, image du tampon]
const TAMPONS = ["france","espagne","portugal","maroc","usa","angleterre"]
  .map(n => [n.toUpperCase(), `images/tampon-${n}.png`]);
// À MODIFIER : les autres éléments vus par le scanner
const OBJETS = ["📸", "🎤", "💻", "📣", "🎟️", "💡", "🎧", "📅",
  "📱", "✈️", "🗺️", "📓", "🖊️", "🎬", "📰", "🤝", "🎨", "📊", "🎪", "☕", "🧭", "⭐"];
const COULEURS = ["#ff3b6b","#ff9900","#00b894","#1e90ff","#9b5de5","#e63946"];
 
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const pause = ms => new Promise(r => setTimeout(r, ms));
const anime = (el, images, options) => el.animate(images, { fill: "forwards", ...options }).finished;
 
/* Sons générés par le navigateur */
let audio;
function son(freq, duree, quand = 0, type = "square", volume = 0.07) {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + quand;
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(volume, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + duree);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + duree);
}
const sirene = () => { for (let i = 0; i < 8; i++) son(i % 2 ? 620 : 880, 0.3, i * 0.28, "sawtooth"); };
const impression = () => { for (let i = 0; i < 30; i++) son(i % 2 ? 180 : 240, 0.04, i * 0.075); };
const declic = () => { son(1400, 0.06, 0, "square", 0.15); son(160, 0.3, 0.08, "square", 0.2); };
 
function afficherObjet(symbole) {
  if (!symbole) return;
  const s = document.createElement("span");
  s.className = "objet";
  s.textContent = symbole;
  $("#ecran").append(s);
}
 
function afficherTampons() {
  TAMPONS.forEach(([nom, fichier], i) => {
    const img = new Image();
    img.className = "tampon";
    img.alt = nom;
    img.onerror = () => {
      const s = document.createElement("span");
      s.className = img.className;
      s.style.zoom = img.style.zoom;
      s.textContent = nom;
      img.replaceWith(s);
    };
    img.src = fichier;
    $("#ecran").append(img);
    afficherObjet(OBJETS[i]);
  });
  OBJETS.slice(TAMPONS.length).forEach(afficherObjet);
}
 
/* Ligne de vol courbe depuis la France */
function tracerVol(destination, couleur) {
  const carte = $(".map-container");
  const point = el => [el.offsetLeft / carte.clientWidth * 5658, el.offsetTop / carte.clientHeight * 4000];
  const [x1, y1] = point($("#dest-france")), [x2, y2] = point(destination);
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", `M${x1},${y1} Q${(x1 + x2) / 2},${Math.min(y1, y2) - Math.abs(x2 - x1) * 0.2} ${x2},${y2}`);
  p.style.stroke = couleur;
  $("#vols").append(p);
  const L = p.getTotalLength();
  p.style.strokeDasharray = L;
  anime(p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 900 });
}
 
function allumer(d, i) {
  const couleur = COULEURS[i % COULEURS.length];
  d.hidden = false;
  d.classList.remove("locked");
  d.classList.add("available");
  d.querySelector(".dot").textContent = "";
  d.style.setProperty("--c", couleur);
  d.querySelector(".dot").animate([{ scale: 4 }, { scale: 1 }], 500);
  if (d.id !== "dest-france") tracerVol(d, couleur);
}
 
// Un élément d'abord, puis les autres un à un, à des tailles différentes
async function reveler() {
  const TAILLES = [1.4, 0.8, 1.1, 0.7, 1.25, 0.9, 0.65];
  const total = $("#ecran").children.length;
  // Mélange les tampons et les objets, puis adapte les tailles à l’écran
  $$("#ecran > *").sort(() => Math.random() - 0.5).forEach(el => $("#ecran").append(el));
  const echelle = Math.min(1, $("#ecran").clientWidth / 500, $("#ecran").clientHeight / 270);
  $$("#ecran > *").forEach((el, i) => el.style.zoom = TAILLES[i % TAILLES.length] * echelle);
  const premier = Math.floor(total / 2);
  const autres = [...Array(total).keys()].filter(i => i !== premier).sort(() => Math.random() - 0.5);
  for (const [rang, i] of [premier, ...autres].entries()) {
    const el = $("#ecran").children[i];
    el.classList.add("vu");
    el.animate([{ opacity: 0 }, { opacity: 1 }], 300);
    son(700 + rang * 50, 0.1, 0, "sine", 0.1);
    await pause(rang ? 180 : 1200); // vitesse d'arrivée
  }
}
 
async function jouer() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (AudioCtx) audio = new AudioCtx();
  $("#startButton").classList.remove("visible");
 
  // 1. La valise passe sous le scanner
  $(".belt").classList.remove("stop");
  await anime($(".suitcase"), [{ left: "-300px" }, { left: `calc(50% - ${$(".suitcase").offsetWidth / 2}px)` }], { duration: 3500, easing: "linear" });
 
  // 2. Les tampons s'agitent sur l'écran
  son(1000, 0.2, 0, "sine", 0.15);
  afficherTampons();
  await reveler();
  await pause(1200);
 
  // 3. Sirène : tout se bloque
  $(".belt").classList.add("stop");
  $("#alerte").hidden = false;
  sirene();
  await pause(2600);
 
  // 4. L'étiquette s'imprime depuis le haut
  $("#alerte").hidden = true;
  $("#etiquette").hidden = false;
  impression();
  await anime($("#etiquette"), [{ transform: "translateY(-110vh)" }, { transform: "translateY(0)" }], { duration: 2300, easing: "steps(30)" });
  await pause(4500);
 
  // 5. Recul à travers le hublot
  const hublot = $("#hublot");
  hublot.hidden = false;
  son(90, 1.2, 0, "sawtooth", 0.12);
  await anime(hublot, [{ width: "300vmax", height: "300vmax" }, { width: "68vmin", height: "68vmin" }], { duration: 800, easing: "cubic-bezier(.7,0,.2,1)" });
  await pause(500);
  anime($("#controle"), [{ opacity: 1 }, { opacity: 0 }], { duration: 350 });
  anime($("#monde"), [{ transform: "scale(1.7)" }, { transform: "scale(1)" }], { duration: 800, easing: "ease-out" });
  await anime(hublot, [{ scale: 1, opacity: 1 }, { scale: 5, opacity: 0 }], { duration: 600, easing: "ease-in" });
  hublot.hidden = true;
  $("#controle").hidden = true;
  await pause(600);
 
  // 6. Les cadenas sautent un par un
  let i = 0;
  for (const d of $$("#monde .locked")) {
    const dot = d.querySelector(".dot");
    d.style.opacity = 1;
    await anime(dot, [{ rotate: "-25deg" }, { rotate: "25deg" }, { rotate: "0deg" }], { duration: 250 });
    dot.textContent = "🔓";
    declic();
    await pause(300);
    allumer(d, i++);
  }
 
  // 7. Tout le monde s'allume
  for (const d of $$("#monde .nouveau, #monde .available:not([style*='--c'])")) {
    allumer(d, i++);
    son(500 + i * 40, 0.12, 0, "sine", 0.1);
    await pause(160);
  }
  await pause(900);
  $("#final").hidden = false;
}
 
$("#startButton").addEventListener("click", jouer, { once: true });
 
/* Contact : 1er clic = affiche l'adresse, 2e clic = ouvre la messagerie */
const contact = $("#final .principal");
contact.addEventListener("click", e => {
  if (contact.dataset.ouvert) return;
  e.preventDefault();
  contact.dataset.ouvert = "oui";
  // L'adresse est lue dans le lien "mailto:" de etape6.html
  const adresse = decodeURIComponent(contact.getAttribute("href").slice(7).split("?")[0]);
  contact.innerHTML = '<svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="vertical-align:-2px;margin-right:8px"><rect x="1" y="1" width="20" height="14" rx="2"/><path d="M1 2l10 7 10-7"/></svg>';
  contact.append(adresse);
  contact.style.overflowWrap = "anywhere";
});
 