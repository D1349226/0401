const boardSize = 30;
const initialSnake = [
  { x: 2, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 0 },
];

const board = document.getElementById('gameBoard');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const scoreValue = document.getElementById('scoreValue');

let cells = [];
let snake = [];
let direction = null;
let nextDirection = null;
let food = null;
let score = 0;
let speed = 200;
let gameInterval = null;
let isRunning = false;

function createBoard() {
  board.innerHTML = '';
  cells = [];

  for (let y = 0; y < boardSize; y += 1) {
    for (let x = 0; x < boardSize; x += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.x = String(x);
      cell.dataset.y = String(y);
      board.appendChild(cell);
      cells.push(cell);
    }
  }
}

function indexOfCell(x, y) {
  return y * boardSize + x;
}

function randomFood() {
  food = {
    x: Math.floor(Math.random() * boardSize),
    y: Math.floor(Math.random() * boardSize),
  };
}

function resetState() {
  snake = initialSnake.map((segment) => ({ ...segment }));
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  speed = 200;
  isRunning = true;
  scoreValue.textContent = String(score);
  randomFood();
}

function draw() {
  cells.forEach((cell) => {
    cell.classList.remove('snake', 'food');
  });

  snake.forEach((segment) => {
    const cell = cells[indexOfCell(segment.x, segment.y)];
    if (cell) {
      cell.classList.add('snake');
    }
  });

  if (food) {
    const foodCell = cells[indexOfCell(food.x, food.y)];
    if (foodCell) {
      foodCell.classList.add('food');
    }
  }
}

function stopInterval() {
  if (gameInterval !== null) {
    clearInterval(gameInterval);
    gameInterval = null;
  }
}

function startInterval() {
  stopInterval();
  gameInterval = setInterval(gameLoop, speed);
}

function gameOver() {
  stopInterval();
  isRunning = false;
  alert('Game Over');
}

function update() {
  direction = nextDirection;

  const head = snake[0];
  const nextHead = {
    x: (head.x + direction.x + boardSize) % boardSize,
    y: (head.y + direction.y + boardSize) % boardSize,
  };

  snake.unshift(nextHead);

  if (food && nextHead.x === food.x && nextHead.y === food.y) {
    score += 1;
    scoreValue.textContent = String(score);
    speed = Math.max(10, speed - 2);
    randomFood();
    startInterval();
  } else {
    snake.pop();
  }

  for (let i = 1; i < snake.length; i += 1) {
    if (snake[i].x === nextHead.x && snake[i].y === nextHead.y) {
      gameOver();
      return;
    }
  }
}

function gameLoop() {
  if (!isRunning) {
    return;
  }

  update();
  draw();
}

function startGame() {
  resetState();
  draw();
  startInterval();
}

function togglePause() {
  if (!isRunning) {
    return;
  }

  if (gameInterval === null) {
    startInterval();
    return;
  }

  stopInterval();
}

function handleKeydown(event) {
  if (!isRunning) {
    return;
  }

  const keyMap = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
  };

  const requestedDirection = keyMap[event.key];
  if (!requestedDirection) {
    return;
  }

  if (direction && requestedDirection.x === -direction.x && requestedDirection.y === -direction.y) {
    return;
  }

  nextDirection = requestedDirection;
}

createBoard();
draw();

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);
document.addEventListener('keydown', handleKeydown);