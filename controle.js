// Contrôle des bagages de la page d'accueil (fonctionne avec script.js)
(() => {
  // À MODIFIER : ce que le scanner voit dans la valise
  const CONTENU = ["IDÉES", "CRÉATIVITÉ", "MOTIVATION", "CURIOSITÉ"];
  const valise = document.querySelector(".suitcase");
  const tapis = document.querySelector(".conveyor");
  if (!valise || !tapis) return;

  const ecran = document.createElement("div");
  ecran.id = "ecran";
  ecran.setAttribute("aria-live", "polite");
  ecran.textContent = "EN ATTENTE DU BAGAGE…";
  tapis.before(ecran);
  tapis.insertAdjacentHTML("beforeend", '<div id="scanner">RAYONS X</div>');
  const bande = tapis.querySelector(".belt");

  let audio;
  addEventListener("pointerdown", () => audio = new AudioContext(), { once: true });
  function bip(freq) {
    if (!audio) return;
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq;
    g.gain.value = 0.1;
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + 0.2);
  }

  const attendre = ms => new Promise(r => setTimeout(r, ms));
  const milieu = el => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  const figer = etat => [valise, bande].forEach(el => el && (el.style.animationPlayState = etat));

  // Attend que la valise arrive au centre du scanner
  function surveiller() {
    if (milieu(valise) < milieu(tapis)) return requestAnimationFrame(surveiller);
    controler();
  }

  async function controler() {
    figer("paused");
    ecran.className = "scan";
    ecran.textContent = "ANALYSE EN COURS…";
    bip(900);
    await attendre(1500);
   
    ecran.className = "ok";
    ecran.innerHTML = "<b>PASSEPORT VIERGE</b><b>EMBARQUEMENT AUTORISÉ</b>";
    bip(1400);
    await attendre(1200);
    figer("running");
  }

  valise.addEventListener("animationstart", surveiller, { once: true });
})();
