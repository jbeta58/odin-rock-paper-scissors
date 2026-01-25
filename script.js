/* *****   ROCK-PAPER-SCISSORS GAME  ******
The game will be played against the computer 
*/

let humanScore = 0;
let computerScore = 0;

let humanChoice;
let computerChoice;

// Select all buttons
let buttons = document.querySelectorAll("button");

// Select results paragraph
let results = document.querySelector("#results");

// Create event listener for buttons' click
buttons.forEach(button => {
    button.addEventListener("click", playRound);
});

// Create a function to play a game round
function playRound(e) {
    e.preventDefault();
    
    if (humanScore == 5 || computerScore == 5) {
        document.querySelectorAll("#results p").forEach(p => p.remove());
        humanScore = 0;
        computerScore = 0;
    }

    humanChoice = e.target.textContent.toLowerCase();
    computerChoice = getComputerChoice();

    // If both choices are the same, it's a tie
    if (humanChoice == computerChoice) {
        appendResult("It's a tie");
    // When human picks ROCK
    } else if (humanChoice == "rock") {
        // if computer picks PAPER, human loses 
        if (computerChoice == "paper") {
            appendResult("You lose! Paper beats Rock");
            computerScore += 1;
        } 
        // if computer picks SCISSORS, human wins
        else if (computerChoice == "scissors") {
            appendResult("You win! Rock beats Scissors");
            humanScore += 1;
        }
    } 
    // When human picks PAPER
    else if (humanChoice == "paper") {
        // if computer picks SCISSORS, human loses
        if (computerChoice == "scissors") {
            appendResult("You lose! Scissors beats Paper");
            computerScore += 1;
        } 
        // if computer picks ROCK, human wins
        else if (computerChoice == "rock") {
            appendResult("You win! Paper beats Rock");
            humanScore += 1;
        }
    } 
    // When human picks SCISSORS
    else if (humanChoice == "scissors") {
        // if computer picks ROCK, human loses
        if (computerChoice == "rock") {
            appendResult("You lose! Rock beats Scissors");
            computerScore += 1;
        } 
        // if computer picks PAPER, human wins
        else if (computerChoice == "paper") {
            appendResult("You win! Scissors beats Paper");
            humanScore += 1;
        }
    }

    console.log(humanScore);
    console.log(computerScore);

    if (humanScore == 5) {
        appendResult("You win the Game!");
    } else if (computerScore == 5) {
        appendResult("You lose the Game!");
    }
    return;
}

// Create a function that returns computer's choice "rock", "paper" or "scissors"
function getComputerChoice() {
    let number = Math.floor(Math.random() * 3);
    if (number == 0) {
        return "rock";
    } else if (number == 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Create a function to append the result of the round or game
function appendResult(result) {
    let newResult = document.createElement("p");
    newResult.textContent = result;
    results.appendChild(newResult);
    return;
}