const emojis = ["🍎", "🍌", "🔑", "🍕", "🦄", "⚽", "🚗", "🎩"];
let board = [];
let flipped = [];
let matched = [];
let canFlip = true;

function startGame() {
  const gameBoard = document.getElementById('game-board');
  matched = [];
  flipped = [];
  canFlip = true;
  updateScore();

  // Initialize and shuffle cards
  board = [...emojis, ...emojis]
    .sort(() => Math.random() - 0.5)
    .map((emoji, idx) => ({ emoji, idx, flipped: false }));

  // Render board
  gameBoard.innerHTML = '';
  board.forEach((card, i) => {
    const div = document.createElement('div');
    div.className = 'card';
    div.dataset.index = i;
    div.addEventListener('click', flipCard);
    gameBoard.appendChild(div);
  });
}

function flipCard(e) {
  if (!canFlip) return;

  const idx = +e.target.dataset.index;
  const card = board[idx];

  // Cannot flip already matched cards or cards already flipped
  if (matched.includes(idx) || card.flipped || flipped.length === 2) return;

  card.flipped = true;
  flipped.push(idx);
  renderBoard();

  if (flipped.length === 2) {
    canFlip = false;
    setTimeout(() => {
      if (board[flipped[0]].emoji === board[flipped[1]].emoji) {
        matched.push(...flipped);
        updateScore();
      } else {
        board[flipped[0]].flipped = false;
        board[flipped[1]].flipped = false;
      }
      flipped = [];
      renderBoard();
      canFlip = true;

      // Check if game is won
      if (matched.length === emojis.length) {
        setTimeout(() => {
          alert('🎉 Congratulations! You won the game!');
        }, 300);
      }
    }, 1000);
  }
}

function renderBoard() {
  board.forEach((card, i) => {
    const cardDivs = document.querySelectorAll('.card');
    const cardDiv = cardDivs[i];

    if (matched.includes(i)) {
      cardDiv.textContent = card.emoji;
      cardDiv.classList.add('matched');
      cardDiv.classList.remove('flipped');
    } else if (card.flipped) {
      cardDiv.textContent = card.emoji;
      cardDiv.classList.add('flipped');
      cardDiv.classList.remove('matched');
    } else {
      cardDiv.textContent = '?';
      cardDiv.classList.remove('flipped', 'matched');
    }
  });
}

function updateScore() {
  document.getElementById('matched-count').textContent = matched.length / 2;
}

window.onload = startGame;