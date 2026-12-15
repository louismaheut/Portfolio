document.addEventListener('DOMContentLoaded', () => {

    // === 0. NETTOYAGE DU RIDEAU NOIR ===
    // Supprime la "couche" de transition après le fondu
    setTimeout(() => {
        const wipeTransition = document.getElementById('curtain-wipe-in');
        if (wipeTransition) wipeTransition.style.display = 'none';
    }, 1500);

    const cityView = document.getElementById('city-view');
    const museumRoom = document.getElementById('museum-room');
    const clickableZones = document.querySelectorAll('.clickable-zone'); 

    clickableZones.forEach(zone => {
        zone.addEventListener('click', () => {
            cityView.style.opacity = '0';
            cityView.style.pointerEvents = 'none';
            setTimeout(() => {
                cityView.style.display = 'none'; 
                museumRoom.classList.remove('hidden');
            }, 1000); 
        });
    });

    const artworks = document.querySelectorAll('.artwork-container');
    const closeBtns = document.querySelectorAll('.close-btn');
    const exitDoor = document.getElementById('exit-door');
    
    artworks.forEach(art => {
        art.addEventListener('click', () => {
            const targetModalId = art.getAttribute('data-target');
            const modal = document.getElementById(targetModalId);
            if (modal) modal.classList.add('active');
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    exitDoor.addEventListener('click', () => {
        triggerExitSequence();
    });

    function triggerExitSequence() {
        document.getElementById('success-screen').classList.add('active');

        setTimeout(() => {
            document.getElementById('stamp').classList.add('stamp-anim');
            let sound = document.getElementById('stamp-sound');
            if (sound) sound.play().catch(e => console.log("Son bloqué"));
        }, 500);

        document.getElementById('unlock-text').classList.add('show');

        // Retour à la carte principale
        setTimeout(() => {
            window.location.href = "etape3.html";
        }, 3500);
    }
});