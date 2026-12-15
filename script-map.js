document.querySelectorAll('.destination.available').forEach(dest => {
    dest.addEventListener('click', function() {
        
        // NOUVEAU : On sauvegarde l'ID du pays cliqué (ex: "dest-portugal") dans le navigateur
        localStorage.setItem('paysChoisi', this.id);

        // 1. Jouer le son
        let soundUrl = this.getAttribute('data-sound');
        if(soundUrl) {
            let audio = new Audio(soundUrl);
            audio.play().catch(e => console.log("Son bloqué par le navigateur", e));
        }

        // 2. Lancer l'animation de transition
        const transitionDiv = document.getElementById('intro-transition');
        const video = document.getElementById('video-transition');
        const nextUrl = this.getAttribute('data-url'); // Pointe vers etape1.html

        transitionDiv.style.display = 'flex';
        
        setTimeout(() => { 
            transitionDiv.style.opacity = '1'; 
            video.play();
        }, 50);

        // 3. Rediriger à la fin de la vidéo
        video.onended = () => {
            window.location.href = nextUrl;
        };
    });
});