
document.addEventListener('DOMContentLoaded', () => {
    const NEXT_PAGE = 'etape4.html'; // ⇦ remplace par 'etape4.html' quand elle sera prête
    const $ = id => document.getElementById(id);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const onKey = (el, fn) => el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
 
    // === 0. TAMPON SELON LE PAYS CHOISI (étape 2) ===
    const stamps = { 'dest-portugal': 'portugal', 'dest-usa': 'usa', 'dest-senegal': 'senegal', 'dest-france': 'france', 'dest-turquie': 'turquie', 'dest-tunisie': 'tunisie', 'dest-angleterre': 'angleterre', 'dest-paysbas': 'pays-bas', 'dest-espagne': 'espagne', 'dest-maroc': 'maroc' };
    $('stamp').src = `images/tampon-${stamps[localStorage.getItem('paysChoisi')] || 'portugal'}.png`;
 
    // === 1. NETTOYAGE DU RIDEAU D'ENTRÉE ===
    setTimeout(() => { $('curtain-wipe-in').style.display = 'none'; }, 1500);
 
    // === 2. LA VOITURE PASSE, LA VALISE TOMBE ET REBONDIT ===
    const street = $('street-level'), car = $('passing-car'), bag = $('dropped-suitcase'), choice = $('choice-overlay');
    let landed = false, asked = false;
 
    const showQuestion = () => { if (landed && !asked) { asked = true; bag.classList.add('focus'); choice.classList.remove('hidden'); } };
 
    async function drop() {
        const f = bag.getBoundingClientRect(), c = car.getBoundingClientRect(), h = f.height;
        // Point de départ : le haut de la voiture, à l'endroit où elle se trouve
        const sx = c.left + c.width * .3 - (f.left + f.width / 2);
        const sy = c.top + c.height * .15 - (f.top + f.height / 2);
        const T = (x, y) => `${x}px ${y}px`;
        const fall = 'cubic-bezier(.5,0,.9,.6)', up = 'cubic-bezier(.2,.6,.4,1)';
        bag.classList.add('visible');
        bag.style.rotate = '-6deg'; // position finale posée au sol
        const a = bag.animate([
            { translate: T(sx, sy), rotate: '0deg', scale: .7, easing: fall },
            { translate: T(sx * .3, 0), rotate: '-190deg', scale: 1, offset: .45, easing: up },
            { translate: T(sx * .12, -h * .6), rotate: '-250deg', offset: .62, easing: fall },
            { translate: T(0, 0), rotate: '-330deg', offset: .8, easing: up },
            { translate: T(0, -h * .12), rotate: '-350deg', offset: .9, easing: fall },
            { translate: T(0, 0), rotate: '-366deg' }
        ], { duration: 1500 });
        await wait(680); // premier impact : petite secousse de la rue
        street.animate([{ translate: '0 0' }, { translate: '0 6px' }, { translate: '0 -2px' }, { translate: '0 0' }], { duration: 280 });
        await a.finished;
    }
 
    (async () => {
        await wait(1500); // le temps que le rideau s'ouvre
        car.style.transition = 'left 3.4s cubic-bezier(.35,.1,.65,.9)';
        car.style.left = '120vw';
        await wait(1500);
        await drop();
        landed = true;
        await wait(1300);
        showQuestion();
    })();
 
    bag.addEventListener('click', showQuestion);
 
    // === 3. LES CHOIX : LA VALISE S'OUVRE ===
    const view = $('suitcase-open-view');
    
    let chosen = false;
 
    document.querySelectorAll('.action-btn').forEach(btn => btn.addEventListener('click', async () => {
        if (chosen) return; chosen = true;
        localStorage.setItem('choixValise', btn.dataset.action); // réutilisable plus tard
        btn.classList.add('picked'); choice.classList.add('choosing'); // la bulle choisie reste, les autres s'effacent
        await wait(700);
        bag.classList.remove('focus');
        choice.classList.add('hidden');
        await wait(500);
        view.classList.remove('hidden');
        await wait(900);
        view.classList.add('opened');   // la valise s'ouvre, les objets sortent un par un
        await wait(2800);
        view.classList.add('ready');    // le tas est en place : on peut le fouiller
    }));
 
    // === 4. OBJETS : on les déplace pour fouiller, un simple clic ouvre la modale ===
    const box = $('suitcase-interior'), items = [...document.querySelectorAll('.suitcase-item')], moved = new Set(), seen = new Set();
    let topZ = 3;
    const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
    // Le billet se débloque quand CHAQUE objet a été déplacé ET cliqué
    const check = () => {
        const done = items.filter(i => moved.has(i.id) && seen.has(i.id)).length;
        $('drag-count').textContent = `${done} / ${items.length} objets explorés`;
        if (done === items.length) {
            view.classList.add('found');
            const t = $('flight-ticket'); t.tabIndex = 0; t.removeAttribute('aria-disabled');
        }
    };
    const markMoved = it => { moved.add(it.id); check(); };
    const openModal = it => { const m = $(it.dataset.target); if (m) m.classList.add('active'); seen.add(it.id); check(); };
    check();
    const place = (it, x, y) => { // x, y en % de la valise
        const w = it.offsetWidth / box.offsetWidth * 100, h = it.offsetHeight / box.offsetHeight * 100;
        it.style.setProperty('--px', clamp(x, -2, 102 - w) + '%');
        it.style.setProperty('--py', clamp(y, -2, 102 - h) + '%');
    };
 
    document.querySelectorAll('.suitcase-item').forEach(it => {
        it.addEventListener('pointerdown', e => {
            e.preventDefault();
            it.setPointerCapture(e.pointerId);
            it.style.zIndex = ++topZ; // l'objet saisi passe devant les autres
            const s = { x: e.clientX, y: e.clientY, px: it.offsetLeft / box.offsetWidth * 100, py: it.offsetTop / box.offsetHeight * 100, drag: false };
            const move = ev => {
                const dx = ev.clientX - s.x, dy = ev.clientY - s.y;
                if (!s.drag && Math.hypot(dx, dy) < 6) return; // sous 6 px : c'est un clic
                if (!s.drag) { s.drag = true; it.classList.add('dragging'); }
                place(it, s.px + dx / box.offsetWidth * 100, s.py + dy / box.offsetHeight * 100);
            };
            const end = ev => {
                ['pointermove', 'pointerup', 'pointercancel'].forEach((t, i) => it.removeEventListener(t, [move, end, end][i]));
                it.classList.remove('dragging');
                if (s.drag) markMoved(it); else if (ev.type === 'pointerup') openModal(it);
            };
            it.addEventListener('pointermove', move);
            it.addEventListener('pointerup', end);
            it.addEventListener('pointercancel', end);
        });
        it.addEventListener('keydown', e => { // clavier : flèches = déplacer, Entrée = ouvrir
            const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
            if (d) { e.preventDefault(); place(it, it.offsetLeft / box.offsetWidth * 100 + d[0], it.offsetTop / box.offsetHeight * 100 + d[1]); markMoved(it); }
            else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(it); }
        });
    });
 
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => {
        if (e.target === m || e.target.classList.contains('close-btn')) m.classList.remove('active');
    }));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
    });
 
    // === 5. LE BILLET D'AVION : FIN DE L'ÉTAPE 3 ===
    const ticket = $('flight-ticket');
    let leaving = false;
 
    async function leave() {
        if (leaving || !view.classList.contains('found')) return; leaving = true;
        $('success-screen').classList.add('active');
        $('unlock-text').classList.add('show');
        await wait(500);
        $('stamp').classList.add('stamp-anim');
        $('stamp-sound').play().catch(() => {});
        await wait(1400);
        $('plane-wipe-wrapper').classList.add('fly-anim'); // l'avion géant balaie l'écran
        await wait(1200);
        window.location.href = NEXT_PAGE;
    }
    ticket.addEventListener('click', leave);
    onKey(ticket, leave);
});
 