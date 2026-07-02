const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const modeBtn = document.getElementById('modeBtn');

let gameActive = true;
let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let versusAI = false;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function handleCellClick(event) {
    const cell = event.target;
    const index = parseInt(cell.getAttribute('data-index'));
    if (gameState[index] !== '' || !gameActive || (versusAI && currentPlayer === 'O')) return;

    makeMove(index, currentPlayer);
    if (gameActive && versusAI && currentPlayer === 'O') {
        setTimeout(aiMove, 300);
    }
}

function makeMove(index, player) {
    gameState[index] = player;
    cells[index].textContent = player;
    cells[index].classList.add('taken', player.toLowerCase());

    checkResult();
    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus();
    }
}

function aiMove() {
    if (!gameActive || currentPlayer !== 'O') return;
    const available = gameState.map((val, idx) => val === '' ? idx : null).filter(v => v !== null);
    if (available.length === 0) return;
    const randomIndex = available[Math.floor(Math.random() * available.length)];
    makeMove(randomIndex, 'O');
}

function checkResult() {
    let roundWon = false;
    let winningCombo = [];

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] === '' || gameState[b] === '' || gameState[c] === '') continue;
        if (gameState[a] === gameState[b] && gameState[b] === gameState[c]) {
            roundWon = true;
            winningCombo = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        statusDisplay.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        highlightWinningCells(winningCombo);
        return;
    }

    if (!gameState.includes('')) {
        statusDisplay.textContent = "It's a draw!";
        gameActive = false;
        return;
    }
}

function highlightWinningCells(combo) {
    combo.forEach(index => cells[index].classList.add('winning'));
}

function updateStatus() {
    if (gameActive) {
        statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function resetGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
        cell.removeAttribute('data-player');
    });
}

function toggleMode() {
    versusAI = !versusAI;
    modeBtn.textContent = versusAI ? 'vs AI' : 'vs Player';
    resetGame();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);
modeBtn.addEventListener('click', toggleMode);