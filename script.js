// console.log("Hello World");
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const rand = Math.floor(Math.random()*3);
    return rand;
}
// console.log(getComputerChoice());

function getHumanChoice(){
    const choice = prompt("Choose Rock, Paper, or Scissors:");
    return choice;
}

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    console.log(humanChoice);
}

// console.log(getHumanChoice());
playRound(getHumanChoice(),getComputerChoice);