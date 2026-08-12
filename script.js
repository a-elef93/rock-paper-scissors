let humanScore = 0;
let computerScore = 0;

//RANDOM CHOICE BY THE COMPUTER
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

//CHOICE OF THE PLAYER VIA PROMPT
function getHumanChoice(){
    const choice = prompt("Choose Rock, Paper, or Scissors:");
    return choice;
}

//THE GAME LOGIC OF EVERY ROUND
function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    computerChoice = getComputerChoice();
    console.log(`You pick : ${humanChoice}`);
    console.log(`Computer picks: ${computerChoice}`);
    if(humanChoice === "rock"){
        if(computerChoice === "rock"){
            console.log("It's a tie! Rock vs Rock");
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
        else if(computerChoice === "paper"){
            console.log("You lose! Paper beats Rock.");
            computerScore++;
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
        else{
            console.log("You win! Rock beats Scissors.");
            humanScore++;
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
    }
    else if(humanChoice === "paper"){
        if(computerChoice === "rock"){
            console.log("You win! Paper wins Rock.");
            humanScore++;
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
        else if(computerChoice === "paper"){
            console.log("It's a tie! Paper vs Paper.");
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
        else{
            console.log("You lose! Scissors wins Paper.");
            computerScore++;
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
    }
    else{
        if(computerChoice === "rock"){
            console.log("You lose! Rock beats Scissors.");
            computerScore++;
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
        else if(computerChoice === "paper"){
            console.log("You win! Scissors wins Paper.");
            humanScore++;
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
        else{
            console.log("It's a tie! Scissors vs Scissors");
            console.log(`Current score is: You: ${humanScore} - Computer: ${computerScore}`);
        }
    }
}


//THE ENTIRE GAME IN 5 ROUNDS
function playGame(){
    for(let i=0; i <5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log(`${4-i} rounds remaining!`);
    }
    if(humanScore>computerScore){
        console.log("Game over! You are the Winner!");
    }
    else if(computerScore>humanScore){
        console.log("Game over! You lose!");
    }
    else{
        console.log("Game over! Its'a Tie!");
    }
}

playGame();