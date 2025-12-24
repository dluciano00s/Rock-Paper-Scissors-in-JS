function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    
   const choose = options[Math.floor(Math.random() * options.length)];
   return choose;
}

function getHumanChoice () {
    const choose = prompt("Rock, paper or scissors: ")
    return choose.toLowerCase();
}

function playGame() {
let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
     if (humanChoice === computerChoice) {
    console.log("It's a tie!");
    return;
     }

    if (
        (humanChoice = "scissors" && computerChoice === "paper") || 
        (humanChoice = "rock" && computerChoice === "scissors") || 
        (humanChoice = "paper" && computerChoice === "rock")  
     ) {
        console.log(`You are such a goat, ${humanChoice} beats ${computerChoice}`);
        humanScore++;
 }  else {
        console.log(`YOU ARE NOT A SIGMA, YOU LOSER, ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}


const humanChoice = getHumanChoice();
const computerChoice = getComputerChoice();

playRound(humanChoice, computerChoice);

console.log("Human score:", humanScore);
console.log("Computer score:", computerScore);
}

playGame();
