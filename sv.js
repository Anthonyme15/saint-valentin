const btnNon = document.getElementById('btn-non');
const btnOui = document.getElementById('btn-oui');
const messageTroll = document.getElementById('troll-message');
const question = document.getElementById('question');
const card = document.getElementById('main-card');

// Fonction pour déplacer le bouton "Non" de manière aléatoire
const moveButton = () => {
    // Calculer des positions aléatoires dans l'écran
    const x = Math.random() * (window.innerWidth - btnNon.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNon.offsetHeight);
    
    btnNon.style.left = `${x}px`;
    btnNon.style.top = `${y}px`;

    // Afficher le message "Oups" temporairement
    messageTroll.style.opacity = "1";
    setTimeout(() => {
        messageTroll.style.opacity = "0";
    }, 1000);
};

// Événement quand la souris s'approche ou survole
btnNon.addEventListener('mouseover', moveButton);
btnNon.addEventListener('click', moveButton); // Pour le mobile aussi

// Événement quand on clique sur "Oui"
btnOui.addEventListener('click', () => {
    // 1. Changer le message
    card.innerHTML = `
        <h1 style="font-size: 4rem;">Félicitations ! ❤️</h1>
        <p style="font-size: 1.5rem; color: #d63384;">Joyeuse Saint-Valentin cher amoureux !</p>
    `;

    // 2. Explosion de confettis
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});

// Création de petits coeurs flottants en arrière-plan
setInterval(() => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.classList.add('heart-bg');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.duration = Math.random() * 3 + 2 + 's';
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}, 300);