document.addEventListener('DOMContentLoaded', () => {
    const materialsButton = document.getElementById('materials-button');
    const gameButton = document.getElementById('game-button');
    const contentArea = document.getElementById('content-area');

    materialsButton.addEventListener('click', () => {
        fetch('materials/chemistry.html')
            .then(response => response.text())
            .then(data => {
                contentArea.innerHTML = data;
            })
            .catch(error => {
                console.error('Error loading materials:', error);
                contentArea.innerHTML = '<p>Error loading materials. Please try again later.</p>';
            });
    });

    gameButton.addEventListener('click', () => {
        contentArea.innerHTML = '<h2>Interactive Game</h2><p>Game is loading...</p>';
        loadGame();
    });

    function loadGame() {
        const script = document.createElement('script');
        script.src = 'scripts/game.js';
        document.body.appendChild(script);
    }
});