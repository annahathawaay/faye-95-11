
let map = [
    [2, 0, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 0, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 1, 0, 1, 1, 1, 0, 3],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

let playerPos = { r: 0, c: 0 };
let initialPos = { r: 0, c: 0 };
let isWon = false;

function initGame() {
    isWon = false;
    document.getElementById('win-message').classList.add('hidden');
    
    // Cari posisi awal domba (angka 2)
    for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
            if (map[r][c] === 2) {
                playerPos = { r: r, c: c };
                initialPos = { r: r, c: c };
            }
        }
    }
    drawBoard();
}

function drawBoard() {
    const board = document.getElementById('maze-board');
    board.innerHTML = '';

    for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');

            if (map[r][c] === 1) {
                cell.classList.add('wall');
            } else if (map[r][c] === 3) {
                cell.classList.add('end');
                cell.innerHTML = '🌾'; 
            }


            if (playerPos.r === r && playerPos.c === c) {
                cell.innerHTML = '🐑'; 
            }

            board.appendChild(cell);
        }
    }
}


document.addEventListener('keydown', function(e) {
    if (isWon) return;

    let newR = playerPos.r;
    let newC = playerPos.c;

    if (e.key === 'ArrowUp') newR--;
    else if (e.key === 'ArrowDown') newR++;
    else if (e.key === 'ArrowLeft') newC--;
    else if (e.key === 'ArrowRight') newC++;
    else return; // 
    if (newR >= 0 && newR < map.length && newC >= 0 && newC < map[0].length) {
        if (map[newR][newC] !== 1) {
            playerPos.r = newR;
            playerPos.c = newC;
            drawBoard();


            if (map[newR][newC] === 3) {
                isWon = true;
                document.getElementById('win-message').classList.remove('hidden');
            }
        }
    }
});

function resetGame() {
    playerPos = { r: initialPos.r, c: initialPos.c };
    initGame();
}

window.onload = initGame;