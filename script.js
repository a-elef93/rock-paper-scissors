let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let cpuChoice = "";
    const rand = Math.floor(Math.random()*3);
    if(rand ===0){
        cpuChoice = "rock";
    }
    else if(rand === 1){
        cpuChoice = "paper";
    }
    else{
        cpuChoice = "scissors";
    }
    return cpuChoice;
}

function getHumanChoice(){
    const choice = prompt("Choose Rock, Paper, or Scissors:");
    return choice;
}

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    computerChoice = getComputerChoice();
    console.log(humanChoice);
    console.log(computerChoice);
}

playRound(getHumanChoice(),getComputerChoice);