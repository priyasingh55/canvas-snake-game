// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
  // Game configuration
  const matrixSize = 10;
  const cellSize = 40; // Size of each cell in pixels
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // Colors
  const snakeColor = '#4CAF50';
  const foodColor = '#FF5252';
  const gridColor = '#333';
  const backgroundColor = '#222';

  // Matrix creation function (unchanged)
  function matrix(n) {
    let res = [];
    for (let i = 0; i < n; i++) {
      let row = [];
      for (let j = 0; j < n; j++) {
        row.push(i + '' + j);
      }
      res.push(row);
    }
    return res;
  }

  // Game state variables (keeping your original logic)
  let mdata = matrix(matrixSize);
  let x = 0;
  let y = 0;
  let lastpositionX = 0;
  let lastpositionY = 0;
  let ball = '🔴';
  let ballX;
  let ballY;
  let snake = '🐍';
  let currentDirection = 'right';
  let count = 0;
  let score = document.getElementById('score');
  score.innerHTML = `Score: ` + count;

  document.getElementById('x').innerHTML = `Y: ` + y;
  document.getElementById('y').innerHTML = `X: ` + x;
  mdata[y][x] = snake;

  // Ball placement function (unchanged)
  function ballAtRandom() {
    ballY = Math.floor(Math.random() * matrixSize);
    ballX = Math.floor(Math.random() * matrixSize);
    mdata[ballY][ballX] = ball;
  }
  ballAtRandom();

  // Canvas rendering function
  function renderCanvas() {
    // Clear the canvas
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= matrixSize; i++) {
      // Vertical lines
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();

      // Horizontal lines
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    ctx.fillStyle = snakeColor;
    ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

    // Draw food
    ctx.fillStyle = foodColor;
    ctx.beginPath();
    ctx.arc(
      ballX * cellSize + cellSize / 2,
      ballY * cellSize + cellSize / 2,
      cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Update position displays
    document.getElementById('x').innerHTML = `Y: ` + y;
    document.getElementById('y').innerHTML = `X: ` + x;
  }

  // Movement handling (unchanged logic, but with canvas rendering)
  function handleMovement() {
    if (mdata[y][x] === ball) {
      console.log('snake touches the ball');
      mdata[y][x] = snake;
      lastpositionY = y;
      lastpositionX = x;
      ballAtRandom();
      count++;
      score.innerHTML = `Score: ` + count;
    } else {
      lastpositionY = y;
      lastpositionX = x;
      mdata[y][x] = snake;
    }
    renderCanvas();
  }

  // Movement functions (unchanged logic)
  function rightMove() {
    mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
    x++;
    if (x >= matrixSize) {
      x = 0;
    }
    handleMovement();
  }

  function leftMove() {
    mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
    x--;
    if (x < 0) {
      x = matrixSize - 1;
    }
    handleMovement();
  }

  function upMove() {
    mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
    y--;
    if (y < 0) {
      y = matrixSize - 1;
    }
    handleMovement();
  }

  function downMove() {
    mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
    y++;
    if (y >= matrixSize) {
      y = 0;
    }
    handleMovement();
  }

  // Keyboard controls (unchanged)
  document.addEventListener('keydown', (e) => {
    console.log('key pressed', e.key);

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        currentDirection = 'right';
        rightMove();
        break;

      case 'ArrowLeft':
        e.preventDefault();
        currentDirection = 'left';
        leftMove();
        break;

      case 'ArrowUp':
        e.preventDefault();
        currentDirection = 'up';
        upMove();
        break;

      case 'ArrowDown':
        e.preventDefault();
        currentDirection = 'down';
        downMove();
        break;
    }
  });

  // Button controls for mobile/touch devices
  document.getElementById('upBtn').addEventListener('click', () => {
    currentDirection = 'up';
    upMove();
  });

  document.getElementById('downBtn').addEventListener('click', () => {
    currentDirection = 'down';
    downMove();
  });

  document.getElementById('leftBtn').addEventListener('click', () => {
    currentDirection = 'left';
    leftMove();
  });

  document.getElementById('rightBtn').addEventListener('click', () => {
    currentDirection = 'right';
    rightMove();
  });

  // Initial render
  renderCanvas();
});
