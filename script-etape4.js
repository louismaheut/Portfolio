

document.addEventListener('DOMContentLoaded', () => {
    const NEXT_PAGE = 'etape5.html'; // ⇦ remplace par ta prochaine page
    const SECRET = 'COMMUNICATION';
    const $ = id => document.getElementById(id);
    const wait = ms => new Promise(r => setTimeout(r, ms));
 
    const box = $('game-box'), input = $('answer'), feedback = $('feedback'), slotsEl = $('word-slots');
    let locked = false;
 
    // === 1. NETTOYAGE DU RIDEAU D'ENTRÉE ===
    setTimeout(() => {
        $('curtain-wipe-in').style.display = 'none';
        input.focus({ preventScroll: true });
        render();
    }, 1500);
 
    // === 2. LES CASES : une par lettre du mot caché ===
    slotsEl.innerHTML = '<span class="slot"></span>'.repeat(SECRET.length);
    const slots = [...slotsEl.children];
 
    // Majuscules, sans accents, lettres uniquement
    const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/gi, '').toUpperCase().slice(0, SECRET.length);
 
    function render() {
        const v = input.value, focused = document.activeElement === input && !locked;
        slots.forEach((s, i) => {
            s.textContent = v[i] || '';
            s.classList.toggle('filled', !!v[i]);
            s.classList.toggle('current', focused && i === Math.min(v.length, slots.length - 1));
        });
    }
 
    input.addEventListener('input', () => {
        if (locked) return;
        input.value = clean(input.value);
        render();
        if (input.value.length === SECRET.length) validate(); // dernière lettre saisie
    });
    input.addEventListener('focus', render);
    input.addEventListener('blur', render);
    box.addEventListener('click', () => { if (!locked) input.focus({ preventScroll: true }); });
 
    // === 3. BIP DE VALIDATION (généré, aucun fichier son nécessaire) ===
    function beep() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            [[880, 0], [1320, .12]].forEach(([freq, delay]) => {
                const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay;
                o.type = 'sine'; o.frequency.value = freq;
                o.connect(g); g.connect(ctx.destination);
                g.gain.setValueAtTime(.0001, t);
                g.gain.exponentialRampToValueAtTime(.25, t + .02);
                g.gain.exponentialRampToValueAtTime(.0001, t + .25);
                o.start(t); o.stop(t + .3);
            });
        } catch (e) { /* pas de son, tant pis */ }
    }
 
    // === 4. VALIDATION ===
    async function validate() {
        locked = true;
        if (input.value === SECRET) return win();
 
        // Mauvais mot : secousse, puis on efface
        input.readOnly = true;
        box.classList.add('wrong');
        feedback.textContent = "Ce n'est pas ça. Regardez mieux les indices.";
        await wait(900);
        box.classList.remove('wrong');
        input.value = '';
        input.readOnly = false;
        locked = false;
        feedback.textContent = 'Essayez encore.';
        input.focus({ preventScroll: true });
        render();
    }
 
    // === 5. BON MOT : clignote en vert + bip, tampon, avion ===
    async function win() {
        input.blur();
        input.readOnly = true;
        slots.forEach(s => { s.classList.remove('current'); s.classList.add('good'); });
        box.classList.add('good');
        feedback.textContent = 'Bravo : COMMUNICATION !';
        beep();
        try { localStorage.setItem('etape4', 'ok'); } catch (e) {}
 
        await wait(1500);                                  // le temps de voir clignoter le mot
        $('success-screen').classList.add('active');       // la page du passeport apparaît
        $('unlock-text').classList.add('show');
        await wait(500);
        $('stamp').classList.add('stamp-anim');            // le 4ᵉ tampon s'applique tout seul
        $('stamp-sound').play().catch(() => {});
 
        await wait(2000);                                  // 2 secondes après le tampon…
        $('plane-wipe-wrapper').classList.add('fly-anim'); // …l'avion traverse l'écran
        await wait(1200);
        window.location.href = NEXT_PAGE;
    }
});

// ========== TICKET À GRATTER ==========
(() => {
    const canvas = document.getElementById('gratte');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let gratte = false;

    // Couche argentée
    const argent = ctx.createLinearGradient(0, 0, 600, 96);
    ['#8d9299', '#e4e7eb', '#9aa0a8', '#d5d9de', '#858a92'].forEach((c, i) => argent.addColorStop(i / 4, c));
    ctx.fillStyle = argent;
    ctx.fillRect(0, 0, 600, 96);
    ctx.fillStyle = '#3a3f47';
    ctx.font = 'bold 30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('✦ GRATTEZ ICI ✦', 300, 58);
    ctx.globalCompositeOperation = 'destination-out';

    const reveler = () => canvas.classList.add('fini');
    function frotter(e) {
        if (!gratte) return;
        const r = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.arc((e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 96 / r.height, 24, 0, Math.PI * 2);
        ctx.fill();
    }
    canvas.addEventListener('pointerdown', e => { gratte = true; canvas.setPointerCapture(e.pointerId); frotter(e); });
    canvas.addEventListener('pointermove', frotter);
    canvas.addEventListener('pointerup', () => {
        gratte = false;
        // Plus de la moitié grattée : on découvre tout
        const p = ctx.getImageData(0, 0, 600, 96).data;
        let vides = 0;
        for (let i = 3; i < p.length; i += 64) if (p[i] === 0) vides++;
        if (vides > p.length / 64 * 0.5) reveler();
    });
    canvas.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') reveler(); });
    document.getElementById('ticket').addEventListener('click', e => e.stopPropagation());
})();
