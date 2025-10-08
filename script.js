document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const livesCount = document.getElementById('lives-count');
    const winMessage = document.getElementById('win-message');
    const finalWinMessage = document.getElementById('final-win-message');
    const loseMessage = document.getElementById('lose-message');
    const nextLevelBtn = document.getElementById('next-level-btn');
    const retryBtn = document.getElementById('retry-btn');

    const levels = [
        [
            'WWWWWWWWWW',
            'W P      W',
            'W WWW WW W',
            'W W M  W W',
            'W WWWW W W',
            'W      W W',
            'W WW WMW W',
            'W  W   W W',
            'WWWWWWWW W',
            'W D      W',
            'WWWWWWWWWW',
        ],
        [
            'WWWWWWWWWW',
            'W P W    W',
            'W   W M WW',
            'WWW W WW W',
            'W M      W',
            'W WWWWWW W',
            'W    M   W',
            'WW W WWW W',
            'W    W D W',
            'WWWWWWWWWW',
        ],
        [
            'WWWWWWWWWW',
            'WP M W   W',
            'W WW W W W',
            'W  M W W W',
            'WW WWW W W',
            'W      W W',
            'W M WWWW W',
            'W W      W',
            'W   M WW D',
            'WWWWWWWWWW',
        ]
    ];

    let currentLevelIndex = 0;
    let playerPosition = { x: 1, y: 1 };
    let lives = 3;
    let gameOver = false;

    function loadLevel(levelIndex) {
        gameOver = false;
        lives = 3;
        livesCount.textContent = lives;
        winMessage.classList.add('hidden');
        finalWinMessage.classList.add('hidden');
        loseMessage.classList.add('hidden');
        
        const level = levels[levelIndex];
        gameBoard.innerHTML = '';
        gameBoard.style.gridTemplateRows = `repeat(${level.length}, 40px)`;

        for (let y = 0; y < level.length; y++) {
            for (let x = 0; x < level[y].length; x++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.x = x;
                cell.dataset.y = y;

                const char = level[y][x];
                if (char === 'W') {
                    cell.classList.add('wall');
                } else if (char === 'P') {
                    createPlayer(cell);
                    playerPosition = { x, y };
                } else if (char === 'M') {
                    createMonster(cell);
                } else if (char === 'D') {
                    cell.classList.add('door');
                }
                gameBoard.appendChild(cell);
            }
        }
    }

    function createPlayer(cell) {
        const player = document.createElement('div');
        player.classList.add('player');
        const head = document.createElement('div');
        head.classList.add('player-head');
        const eye1 = document.createElement('div');
        eye1.classList.add('player-eye', 'eye-left');
        const eye2 = document.createElement('div');
        eye2.classList.add('player-eye', 'eye-right');
        player.appendChild(head);
        player.appendChild(eye1);
        player.appendChild(eye2);
        cell.appendChild(player);
    }

    function createMonster(cell) {
        const monster = document.createElement('div');
        monster.classList.add('monster');
        const eye1 = document.createElement('div');
        eye1.classList.add('monster-eye', 'eye-left');
        const eye2 = document.createElement('div');
        eye2.classList.add('monster-eye', 'eye-right');
        monster.appendChild(eye1);
        monster.appendChild(eye2);
        cell.appendChild(monster);
    }

    function movePlayer(dx, dy) {
        if (gameOver) return;

        const newX = playerPosition.x + dx;
        const newY = playerPosition.y + dy;
        const level = levels[currentLevelIndex];

        if (newY < 0 || newY >= level.length || newX < 0 || newX >= level[newY].length || level[newY][newX] === 'W') {
            return;
        }

        const currentCell = document.querySelector(`[data-x='${playerPosition.x}'][data-y='${playerPosition.y}']`);
        if (currentCell) {
            currentCell.innerHTML = '';
        }

        playerPosition = { x: newX, y: newY };
        const newCell = document.querySelector(`[data-x='${newX}'][data-y='${newY}']`);

        if (level[newY][newX] === 'M') {
            handleMonsterCollision();
        } else {
            createPlayer(newCell);
        }
        
        if (level[newY][newX] === 'D') {
            winGame();
        }
    }

    function handleMonsterCollision() {
        lives--;
        livesCount.textContent = lives;
        
        const startPos = findStartPos(levels[currentLevelIndex]);
        playerPosition = { x: startPos.x, y: startPos.y };
        
        if (lives <= 0) {
            loseGame();
        } else {
            const startCell = document.querySelector(`[data-x='${startPos.x}'][data-y='${startPos.y}']`);
            createPlayer(startCell);
        }
    }
    
    function findStartPos(level) {
        for (let y = 0; y < level.length; y++) {
            for (let x = 0; x < level[y].length; x++) {
                if (level[y][x] === 'P') {
                    return {x, y};
                }
            }
        }
        return {x: 1, y: 1}; // Fallback
    }

    function winGame() {
        gameOver = true;
        if (currentLevelIndex < levels.length - 1) {
            winMessage.classList.remove('hidden');
        } else {
            finalWinMessage.classList.remove('hidden');
        }
    }

    function loseGame() {
        gameOver = true;
        loseMessage.classList.remove('hidden');
    }

    document.addEventListener('keydown', (e) => {
        switch (e.key) {
            case 'ArrowUp': movePlayer(0, -1); break;
            case 'ArrowDown': movePlayer(0, 1); break;
            case 'ArrowLeft': movePlayer(-1, 0); break;
            case 'ArrowRight': movePlayer(1, 0); break;
        }
    });

    nextLevelBtn.addEventListener('click', () => {
        currentLevelIndex++;
        loadLevel(currentLevelIndex);
    });

    retryBtn.addEventListener('click', () => {
        loadLevel(currentLevelIndex);
    });

    loadLevel(currentLevelIndex);
});