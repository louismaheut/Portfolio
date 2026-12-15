document.addEventListener('DOMContentLoaded', () => {

    /* =========================
       1. LE SON D'AMBIANCE
    ========================= */
    const airportSound = document.getElementById('airport-sound');
    let soundPlayed = false;

    const playSound = () => {
        if (!soundPlayed && airportSound) {
            airportSound.play().then(() => {
                soundPlayed = true;
                window.removeEventListener('click', playSound);
                window.removeEventListener('scroll', playSound);
                window.removeEventListener('keydown', playSound);
                window.removeEventListener('touchstart', playSound);
            }).catch(e => console.log("Attente d'une interaction...", e));
        }
    };

    window.addEventListener('click', playSound);
    window.addEventListener('scroll', playSound);
    window.addEventListener('keydown', playSound);
    window.addEventListener('touchstart', playSound);


    /* =========================
       2. VALISES
    ========================= */
    const suitcase = document.querySelector(".suitcase");
    const airportSection = document.querySelector(".airport");
    const startButton = document.querySelector("#startButton");

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && suitcase) {
            suitcase.classList.add("animate");
        }
    }, { 
        threshold: 0.3 
    });

    if (airportSection) {
        observer.observe(airportSection);
    }

    /* =========================
       3. BOUTON (OUVRIR page1.html)
    ========================= */
    if (suitcase) {
        suitcase.addEventListener("animationend", () => {
            if (startButton) startButton.classList.add("visible");
        });
    }

    if (startButton) {
        startButton.addEventListener("click", () => {
            window.location.href = "page1.html"; 
        });
    }

    /* =========================
       4. SONS DES TAMPONS AU SURVOL
    ========================= */
    const stamps = document.querySelectorAll('.image-strip img');
    let hoverAudio = null;

    stamps.forEach(stamp => {
        stamp.addEventListener('mouseenter', () => {
            // Récupère l'URL du fichier son depuis le HTML
            const soundFile = stamp.getAttribute('data-sound');
            
            if (soundFile) {
                // Si un autre son joue déjà, on l'arrête
                if (hoverAudio) {
                    hoverAudio.pause();
                    hoverAudio.currentTime = 0;
                }
                
                // On crée un nouveau lecteur et on joue le son
                hoverAudio = new Audio(soundFile);
                hoverAudio.play().catch(error => {
                    console.log("Interaction requise pour lire le son.", error);
                });
            }
        });

        // Coupe le son quand la souris quitte le tampon (Optionnel mais évite la cacophonie)
        stamp.addEventListener('mouseleave', () => {
            if (hoverAudio) {
                hoverAudio.pause();
                hoverAudio.currentTime = 0;
            }
        });
    });

});