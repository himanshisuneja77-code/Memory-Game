const cards = document.querySelectorAll(".card");
const board = document.getElementById("gameBoard");

const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");

const timer = document.getElementById("timer");
const attempt = document.getElementById("attempt");
const message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let attempts = 0;
let matchedPairs = 0;

let gameStarted = false;
let gameOver = false;

let timeLeft = 60;
let countdown;

// Shuffle Cards
function shuffleCards() {

    const cardArray = [...cards];

    cardArray.sort(() => Math.random() - 0.5);

    cardArray.forEach(card => board.appendChild(card));

}

// Start Timer
function startTimer() {

    countdown = setInterval(() => {

        if (gameOver) return;

        timeLeft--;

        timer.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(countdown);

            gameOver = true;

            message.style.color = "red";

            message.innerHTML = `
                <h2>😢 Ohho! You Lose!</h2>
                <p>⏰ Time is Over.</p>
                <p>🖱 Total Attempts: <b>${attempts}</b></p>
                <p>Click Restart Game to Play Again.</p>
            `;

            restartBtn.style.display = "inline-block";

        }

    }, 1000);

}

// Play Game
playBtn.addEventListener("click", () => {

    if (gameStarted) return;

    gameStarted = true;

    playBtn.style.display = "none";

    shuffleCards();

    startTimer();

});

// Card Click
cards.forEach(card => {

    card.addEventListener("click", flipCard);

});

function flipCard() {

    if (!gameStarted) return;

    if (gameOver) return;

    if (lockBoard) return;

    if (this === firstCard) return;

    this.classList.add("flip");

    if (!firstCard) {

        firstCard = this;
        return;

    }

    secondCard = this;

    attempts++;

    attempt.textContent = attempts;

    checkMatch();

}

// Check Match
function checkMatch() {

    if (firstCard.dataset.fruit === secondCard.dataset.fruit) {

        disableCards();

    } else {

        unflipCards();

    }

}

// Disable Matched Cards
function disableCards() {

    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);

    matchedPairs++;

    resetBoard();

    checkWin();

}

// Flip Back
function unflipCards() {

    lockBoard = true;

    setTimeout(() => {

        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");

        resetBoard();

    }, 800);

}

// Reset Selection
function resetBoard() {

    firstCard = null;
    secondCard = null;
    lockBoard = false;

}

// Check Win
function checkWin() {

    if (matchedPairs === 8) {

        gameOver = true;

        clearInterval(countdown);

        message.style.color = "green";

        message.innerHTML = `
            <h2>🎉 Congratulations!</h2>
            <p>🏆 You matched all the fruit pairs.</p>
            <p>⏳ Time Remaining: <b>${timeLeft}</b> sec</p>
            <p>🖱 Total Attempts: <b>${attempts}</b></p>
        `;

        restartBtn.style.display = "inline-block";

    }

}

// Restart Game
restartBtn.addEventListener("click", restartGame);

function restartGame() {

    clearInterval(countdown);

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    attempts = 0;
    matchedPairs = 0;

    timeLeft = 60;

    gameOver = false;
    gameStarted = true;

    timer.textContent = timeLeft;
    attempt.textContent = attempts;

    message.innerHTML = "";

    cards.forEach(card => {

        card.classList.remove("flip");

        card.addEventListener("click", flipCard);

    });

    shuffleCards();

    restartBtn.style.display = "none";

    playBtn.style.display = "none";

    startTimer();

}