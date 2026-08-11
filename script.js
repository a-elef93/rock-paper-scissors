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
    if(humanChoice === "rock"){
        if(computerChoice === "rock"){
            console.log("It's a tie! Rock vs Rock");
        }
        else if(computerChoice === "paper"){
            console.log("You lose! Paper beats Rock.");
        }
        else{
            console.log("You win! Rock beats Scissors.");
        }
    }
    else if(humanChoice === "paper"){
        if(computerChoice === "rock"){
            console.log("You win! Paper wins Rock.");
        }
        else if(computerChoice === "paper"){
            console.log("It's a tie! Paper vs Paper.");
        }
        else{
            console.log("You lose! Scissors wins Paper.");
        }
    }
    else{
        if(computerChoice === "rock"){
            console.log("You lose! Rock beats Scissors.");
        }
        else if(computerChoice === "paper"){
            console.log("You win! Scissors wins Paper.");
        }
        else{
            console.log("It's a tie! Scissors vs Scissors");
        }
    }
}

playRound(getHumanChoice(),getComputerChoice);