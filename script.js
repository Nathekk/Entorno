const tetris = document.getElementById("tetris");
const rows = 20;
const cols = 10;
let grid = Array.from({ length: rows }, () => Array(cols).fill(0));

// Dibujar tablero
function drawBoard() {
    tetris.innerHTML = "";
    grid.forEach(row => {
        row.forEach(cell => {
            const div = document.createElement("div");
            div.classList.add("cell");
            if (cell) {
                div.classList.add("filled");
                div.classList.add("type-" + cell);
            }
            tetris.appendChild(div);
        });
    });
}

// Piezas
const pieces = {
    I: [[1, 1, 1, 1]],
    O: [[1, 1], [1, 1]],
    T: [[0, 1, 0], [1, 1, 1]],
    J: [[1, 0, 0], [1, 1, 1]],
    L: [[0, 0, 1], [1, 1, 1]],
    S: [[0, 1, 1], [1, 1, 0]],
    Z: [[1, 1, 0], [0, 1, 1]]
};

function randomPiece() {
    const keys = Object.keys(pieces);
    const type = keys[Math.floor(Math.random() * keys.length)];
    const shape = pieces[type];
    return { shape, row: 0, col: Math.floor(cols / 2) - 1, type };
}

let current = randomPiece();
let score = 0;

function drawPiece() {
    current.shape.forEach((row, r) => {
        row.forEach((val, c) => {
            if (val) {
                grid[current.row + r][current.col + c] = current.type;
            }
        });
    });
}

function erasePiece() {
    current.shape.forEach((row, r) => {
        row.forEach((val, c) => {
            if (val) {
                grid[current.row + r][current.col + c] = 0;
            }
        });
    });
}

function collide() {
    return current.shape.some((row, r) => {
        return row.some((val, c) => {
            if (val) {
                let newRow = current.row + r;
                let newCol = current.col + c;
                return (
                    newRow >= rows ||
                    newCol < 0 ||
                    newCol >= cols ||
                    (grid[newRow][newCol] && grid[newRow][newCol] !== current.type)
                );
            }
            return false;
        });
    });
}

function freeze() {
    current.shape.forEach((row, r) => {
        row.forEach((val, c) => {
            if (val) {
                grid[current.row + r][current.col + c] = current.type;
            }
        });
    });
}

function clearLines() {
    for (let r = rows - 1; r >= 0; r--) {
        if (grid[r].every(cell => cell !== 0)) {
            grid.splice(r, 1);
            grid.unshift(Array(cols).fill(0));
            score += 100;
        }
    }
    document.getElementById("score").innerText = "Puntuación: " + score;
}

function rotate() {
    const shape = current.shape;
    const newShape = shape[0].map((_, i) => shape.map(row => row[i]).reverse());
    erasePiece();
    const oldShape = current.shape;
    current.shape = newShape;
    if (collide()) current.shape = oldShape;
    drawPiece();
}

function drop() {
    erasePiece();
    current.row++;
    if (collide()) {
        current.row--;
        drawPiece();
        freeze();
        clearLines();
        current = randomPiece();
        if (collide()) {
            alert("Juego terminado. Puntuación: " + score);
            grid = Array.from({ length: rows }, () => Array(cols).fill(0));
            score = 0;
        }
    }
    drawPiece();
    drawBoard();
}

document.addEventListener("keydown", e => {
    erasePiece();
    if (e.key === "ArrowLeft") {
        current.col--;
        if (collide()) current.col++;
    } else if (e.key === "ArrowRight") {
        current.col++;
        if (collide()) current.col--;
    } else if (e.key === "ArrowDown") {
        drop();
    } else if (e.key === "ArrowUp") {
        rotate();
    }
    drawPiece();
    drawBoard();
});

function gameLoop() {
    drop();
}

setInterval(gameLoop, 500);
drawBoard();
drawPiece();
drawBoard();
