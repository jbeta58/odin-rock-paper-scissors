/* *****   ROCK-PAPER-SCISSORS GAME  ******
The game will be played against the computer 

There will be 5 rounds
********************************************/

let humanScore = 0;
let computerScore = 0;

let humanSelection;
let computerSelection;

playGame();

//Create a function to play the game 5 times
function playGame() {
    //Loop to play 5 rounds
    for (let i = 0; i < 5; i++) {
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }
    //Display the winner after 5 rounds
    if (humanScore > computerScore) {
        alert("You won the game!")
        return;
    } else if (humanScore < computerScore) {
        alert("You lost the game!")
        return;
    } else {
        alert("It is a tie!")
        return;
    }
}

// Create a function to play a game round
function playRound(humanChoice, computerChoice) {
    // If both choices are the same, it's a tie
    if (humanChoice.toLowerCase() == computerChoice) {
        console.log("It's a tie");
        return;
    // When human picks ROCK
    } else if (humanChoice.toLowerCase() == "rock") {
        // if computer picks PAPER, human loses 
        if (computerChoice == "paper") {
            console.log("You lose! Paper beats Rock");
            computerScore += 1;
            return;
        } 
        // if computer picks SCISSORS, human wins
        else if (computerChoice == "scissors") {
            console.log("You win! Rock beats Scissors");
            humanScore += 1;
            return;
        }
    } 
    // When human picks PAPER
    else if (humanChoice.toLowerCase() == "paper") {
        // if computer picks SCISSORS, human loses
        if (computerChoice == "scissors") {
            console.log("You lose! Scissors beats Paper");
            computerScore += 1;
            return;
        } 
        // if computer picks ROCK, human wins
        else if (computerChoice == "rock") {
            console.log("You win! Paper beats Rock");
            humanScore += 1;
            return;
        }
    } 
    // When human picks SCISSORS
    else if (humanChoice.toLowerCase() == "scissors") {
        // if computer picks ROCK, human loses
        if (computerChoice == "rock") {
            console.log("You lose! Rock beats Scissors");
            computerScore += 1;
            return;
        } 
        // if computer picks PAPER, human wins
        else if (computerChoice == "paper") {
            console.log("You win! Scissors beats Paper");
            humanScore += 1;
            return;
        }
    }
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

// Create a function that takes the user choice and return it
function getHumanChoice () {
    return prompt("Enter yout choice (rock, paper or scissors)");
}
