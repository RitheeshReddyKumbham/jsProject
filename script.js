const quotes = [
    "JavaScript makes web pages dynamic and interactive.",
    "Typing speed tests are fun and improve accuracy.",
    "Practice makes perfect when learning to code.",
    "Frontend developers use HTML, CSS, and JavaScript.",
    "A quick brown fox jumps over the lazy dog."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const restartBtn = document.getElementById("restart");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

let currentQuote = "";
let timer = 0;
let interval = null;
let mistakes = 0;

function getRandomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function startTest() {
    currentQuote = getRandomQuote();
    quoteEl.innerText = currentQuote;
    inputEl.value = "";
    mistakes = 0;
    timer = 0;
    timeEl.textContent = "0";
    wpmEl.textContent = "0";
    accuracyEl.textContent = "0";
    clearInterval(interval);
    interval = null;
}

function startTimer() {
    if (interval) return;
    interval = setInterval(() => {
        timer++;
        timeEl.textContent = timer;
    }, 1000);
}

function calculateResults() {
    const typedText = inputEl.value;
    const wordsTyped = typedText.trim().split(/\s+/).length;
    const wpm = Math.round((wordsTyped / timer) * 60) || 0;

    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentQuote[i]) {
            correctChars++;
        } else {
            mistakes++;
        }
    }
    const accuracy = Math.round((correctChars / currentQuote.length) * 100);

    wpmEl.textContent = wpm;
    accuracyEl.textContent = accuracy > 0 ? accuracy : 0;
}

inputEl.addEventListener("input", () => {
    startTimer();
    if (inputEl.value === currentQuote) {
        clearInterval(interval);
        calculateResults();
    }
});

restartBtn.addEventListener("click", startTest);

window.addEventListener("DOMContentLoaded", startTest);
