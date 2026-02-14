let randomNumber = Math.floor(Math.random() * 100 + 1);

const userInput = document.querySelector('#guessField');
const submit = document.querySelector('#subt');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

let prevGuess = [];
let numGuess = 1;
let playGame = true;

const p = document.createElement('p');

if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    console.log(guess);
    validGuess(guess);
  });
}

//validGuess
function validGuess(guess) {
  if (isNaN(guess)) {
    alert(`Enter valid Number`);
  } else if (guess < 1) {
    alert(`Enter Number more Than 1`);
  } else if (guess > 100) {
    alert(`Enter Number Less than 100`);
  } else {
    prevGuess.push(guess);
    if (numGuess === 11) {
      displayGuess(guess);
      displayMessage(`Game Over. Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

//checkGuess
function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage(`Your Guess is right the Number is ${randomNumber}`);
    endGame();
  } else if (guess > randomNumber) {
    displayMessage(`your guess is to High`);
  } else if (guess < randomNumber) {
    displayMessage(`Your guess is to low `);
  }
}

//displayMessage
function displayMessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

//displayGuess
function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += `${guess}, `;
  numGuess++;
  remaining.innerHTML = `${11 - numGuess}`;
}

//endgame
function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  p.classList.add('button')
  p.innerHTML = `<h2 id="newGame">Start new Game</h2>`
  startOver.appendChild(p)
  playGame = false
  newGame();
}

//newGame
function newGame() {
  const newGameButton = document.querySelector('#newGame')
  newGameButton.addEventListener('click',function(e){
    randomNumber = Math.floor(Math.random() * 100 + 1);
    userInput.value = ''
    userInput.removeAttribute('disabled')
    prevGuess=[]
    numGuess = 1
    guessSlot.innerHTML=''
    remaining.innerHTML = `${11-numGuess}`
    startOver.removeChild(p);
    playGame = true;
  })
}
