const boxes = document.querySelectorAll('.box');
const statusDisplay = document.getElementById('status');
let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function handleBoxClick(event) {
    const clickedBox = event.target;
    const boxIndex = Array.from(boxes).indexOf(clickedBox);

    if (board[boxIndex] !== '' || !gameActive) {
        return;
    }

    board[boxIndex] = currentPlayer;
    clickedBox.textContent = currentPlayer;

    checkResult();
}

function checkResult() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];
        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.textContent = `${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    let roundDraw = !board.includes('');
    if (roundDraw) {
        statusDisplay.textContent = 'It\'s a Draw!';
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `Current Player: ${currentPlayer}`;
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    boxes.forEach(box => box.textContent = '');
    statusDisplay.textContent = 'Current Player: X';
}

boxes.forEach(box => box.addEventListener('click', handleBoxClick));

document.getElementById('reset-btn').addEventListener('click', resetGame);
document.getElementById('start-btn').addEventListener('click', resetGame);
