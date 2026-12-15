document.addEventListener('DOMContentLoaded', () => {

    // === 1. GESTION DU DÉCOR ET DU TAMPON DYNAMIQUE ===
    const paysChoisi = localStorage.getItem('paysChoisi');
    const room = document.getElementById('room-portugal'); // Le fond de l'atelier
    const stampImage = document.getElementById('stamp'); // L'image du tampon de fin

    // On change le décor et le tampon selon ce qui a été cliqué sur la carte
    if (paysChoisi === 'dest-portugal') {
        room.style.background = "url('images/fond-azulejos.jpg') center/100% 100%  no-repeat";
        stampImage.src = "images/tampon-portugal.png";
    } 
    else if (paysChoisi === 'dest-usa') {
        room.style.background = "url('images/fond-usa.jpg') center/100% 100%  no-repeat";
        stampImage.src = "images/tampon-usa.png";
    } 
    else if (paysChoisi === 'dest-senegal') {
        room.style.background = "url('images/fond-senegal.jpg') center/100% 100%  no-repeat";
        stampImage.src = "images/tampon-senegal.png";
    }
    else if (paysChoisi === 'dest-france') {
        room.style.background = "url('images/fond-france.jpg') center/100% 100%  no-repeat";
        
        stampImage.src = "images/tampon-france.png";
    }
    else if (paysChoisi === 'dest-turquie') {
        room.style.background = "url('images/fond-turquie.jpg') center/100% 100%  no-repeat";
        
        stampImage.src = "images/tampon-turquie.png";
    }
    else if (paysChoisi === 'dest-tunisie') {
        room.style.background = "url('images/fond-tunisie.jpg') center/100% 100%  no-repeat";
        
        stampImage.src = "images/tampon-tunisie.png";
    }
    else if (paysChoisi === 'dest-angleterre') {
        room.style.background = "url('images/fond-angleterre.jpg') center/cover no-repeat";        
        stampImage.src = "images/tampon-angleterre.png";
    }
    else if (paysChoisi === 'dest-paysbas') {
        room.style.background = "url('images/fond-pays-bas.jpg') center/cover no-repeat";
        
        stampImage.src = "images/tampon-pays-bas.png";
    }
    else if (paysChoisi === 'dest-espagne') {
        room.style.background = "url('images/fond-espagne.jpg') center/100% 100%  no-repeat";
        
        stampImage.src = "images/tampon-espagne.png";
    }
    else if (paysChoisi === 'dest-maroc') {
        room.style.background = "url('images/fond-maroc.jpg') center/100% 100%  no-repeat";
        
        stampImage.src = "images/tampon-maroc.png";
    }
    // Ajoutez vos autres pays ici (dest-france, dest-espagne, etc.) en copiant le modèle !
    else {
        // Fond et tampon par défaut (Sécurité)
        room.style.background = "url('images/fond-azulejos.jpg') center/100% 100%  no-repeat";
        stampImage.src = "images/tampon-portugal.png";
    }

    // === 2. GESTION DES OBJETS ET INVENTAIRE ===
    const keyItems = document.querySelectorAll('.key-item');
    const decoItems = document.querySelectorAll('.deco');
    const closeBtns = document.querySelectorAll('.close-btn');
    
    let itemsFound = 0; 
    const totalItems = 3; 

    keyItems.forEach(item => {
        item.addEventListener('click', () => {
            if (!item.classList.contains('found')) {
                item.classList.add('found');
                itemsFound++; 
                
                // Mise à jour visuelle du compteur (ex: 1 / 3)
                document.getElementById('counter').innerText = itemsFound;

                const offsetX = (itemsFound - 2) * 140; 
                item.style.top = 'calc(100vh - 95px)';
                item.style.left = `calc(50% + ${offsetX}px)`;
                item.style.width = '70px'; 
                item.style.transform = 'translate(-50%, 0)'; 
                
                setTimeout(() => {
                    const modal = document.getElementById(item.getAttribute('data-target'));
                    if (modal) modal.classList.add('active');
                }, 800);
            }
        });
    });

    // Les fausses pistes bougent un peu
    decoItems.forEach(item => {
        item.addEventListener('click', () => {
            item.style.transform = "rotate(10deg) scale(0.9)";
            setTimeout(() => { item.style.transform = ""; }, 200);
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
            // Si on a trouvé les 3 objets, on déclenche la fin
            if (itemsFound === totalItems) setTimeout(triggerSuccess, 800);
        });
    });

    // === 3. SÉQUENCE FINALE ===
    function triggerSuccess() {
        document.getElementById('success-screen').classList.add('active');

        setTimeout(() => {
            document.getElementById('stamp').classList.add('stamp-anim');
            let sound = document.getElementById('stamp-sound');
            if (sound) sound.play().catch(e => console.log("Son bloqué"));
        }, 500);

        document.getElementById('unlock-text').classList.add('show');

        // L'avion arrive 1.8s après l'affichage du tampon
        setTimeout(() => {
            const planeWipe = document.getElementById('plane-wipe-wrapper');
            if(planeWipe) planeWipe.classList.add('fly-anim');
        }, 1900); 

        // On change de page pile poil quand l'écran est 100% noir
        setTimeout(() => {
            window.location.href = "etape2.html";
        }, 3000); 
    }
});