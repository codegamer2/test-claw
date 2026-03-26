const board = document.getElementById('board');
const scoreDisplay = document.getElementById('score');
const startBtn = document.getElementById('start-btn');
let score = 0;
let currentBlock;
let position = { x: 4, y: 0 };

function createBoard() {
    for (let i = 0; i < 200; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        board.appendChild(cell);
    }
}

function createBlock() {
    currentBlock = [[1, 1], [1, 1]];
    position = { x: 4, y: 0 };
}

function draw() {
    const cells = board.children;
    clear();
    for (let r = 0; r < currentBlock.length; r++) {
        for (let c = 0; c < currentBlock[r].length; c++) {
            if (currentBlock[r][c]) {
                const index = (position.y + r) * 10 + (position.x + c);
                cells[index].classList.add('filled');
            }
        }
    }
}

function clear() {
    const cells = board.children;
    for (let i = 0; i < cells.length; i++) {
        cells[i].classList.remove('filled');
    }
}

function fix() {
    const cells = board.children;
    for (let r = 0; r < currentBlock.length; r++) {
        for (let c = 0; c < currentBlock[r].length; c++) {
            if (currentBlock[r][c]) {
                const index = (position.y + r) * 10 + (position.x + c);
                cells[index].classList.add('filled');
            }
        }
    }
    checkRows();
}

function checkRows() {
    for (let y = 0; y < 20; y++) {
        let full = true;
        for (let x = 0; x < 10; x++) {
            const index = y * 10 + x;
            if (!board.children[index].classList.contains('filled')) {
                full = false;
                break;
            }
        }
        if (full) {
            score++;
            scoreDisplay.innerText = score;
            for (let x = 0; x < 10; x++) {
                const index = y * 10 + x;
                board.children[index].classList.remove('filled');
            }
        }
    }
}

function startGame() {
    createBoard();
    createBlock();
    draw();
    setInterval(() => {
        position.y++;
        draw();
        if (position.y >= 18) {
            fix();
            createBlock();
        }
    }, 1000);
}

startBtn.addEventListener('click', startGame);