let gameNum = Math.floor(Math.random() * 100) + 1;

let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById("guessInput");

const guessBtn = document.getElementById("guessBtn");

const message = document.getElementById("message");

const attemptsText = document.getElementById("attempts");

const restartBtn = document.getElementById("restartBtn");

function checkGuess() {

    if(gameOver){
        return;
    }

    let userNum = Number(guessInput.value);

    if(isNaN(userNum) || userNum <= 0){

        message.innerText = "Please enter a valid number!";

        guessInput.value = "";
        return;
    }

    attempts++;

    attemptsText.innerText = `Attempts: ${attempts}`;

    if(userNum === gameNum){

        message.innerText =
        `🎉 Correct! The number was ${gameNum}`;

        gameOver = true;
    }

    else if(userNum < gameNum){

        message.innerText = "⬆️ Number is HIGHER";
    }

    else{

        message.innerText = "⬇️ Number is LOWER";
    }

    // Clear input box
    guessInput.value = "";

    // Put cursor back automatically
    guessInput.focus();
}

// Guess button click
guessBtn.addEventListener(
"click",
checkGuess
);

// Press Enter key
guessInput.addEventListener(
"keypress",
function(event){

    if(event.key === "Enter"){
        checkGuess();
    }

});

// Restart game
restartBtn.addEventListener(
"click",
function(){

    gameNum = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    gameOver = false;

    attemptsText.innerText = "Attempts: 0";

    message.innerText = "";

    guessInput.value = "";

    guessInput.focus();
});