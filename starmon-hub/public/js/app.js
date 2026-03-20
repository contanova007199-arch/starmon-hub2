// Recupera dados do jogador salvos no navegador
const userData = JSON.parse(localStorage.getItem('starmon_user'));

function initHangar() {
    if (!userData) window.location.href = 'index.html';

    // Atualiza a UI com os dados do jogador
    document.getElementById('player-id').innerText = userData.id;
    document.getElementById('credits').innerText = userData.credits;
    document.getElementById('diamonds').innerText = userData.diamonds;

    startIncubation();
}

function startIncubation() {
    let timeLeft = 10;
    const timerElement = document.getElementById('timer');
    const statusElement = document.getElementById('status');

    const countdown = setInterval(() => {
        timeLeft--;
        timerElement.innerText = `${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(countdown);
            revealStarmon();
        }
    }, 1000);
}

function revealStarmon() {
    const planet = userData.id.split('-')[0];
    const sprite = document.getElementById('starmon-sprite');
    
    // Altera imagem para o monstro do planeta correspondente
    sprite.src = `assets/monstros/${planet}_1.png`;
    document.getElementById('status').innerText = "NASCIDO!";
    document.getElementById('timer').style.display = 'none';
}