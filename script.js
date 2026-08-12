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

function playRound(humanChoice, computerChoice){
     if (humanScore === 5 || computerScore === 5) {
        return;
    }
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
    updateScore();
    checkWinner();
}

function updateScore() {
    player.textContent = `PLAYER : ${humanScore}`;
    cpu.textContent = `COMPUTER : ${computerScore}`;
}

function checkWinner(){
    if(humanScore===5){
        result.textContent = "You win!!!";
    }
    else if(computerScore===5){
       result.textContent = "Computer wins!!!";
    }
}
 

const btn1 = document.querySelector("#rock");
btn1.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});

const btn2 = document.querySelector("#paper");
btn2.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});

const btn3 = document.querySelector("#scissors");
btn3.addEventListener("click", () =>{
    playRound("scissors", getComputerChoice());
});

const container = document.querySelector("#container");
const div = document.createElement("div");

const h2 = document.createElement("h2");
h2.textContent="SCORE";
h2.style.color = "Blue";   

const player = document.createElement("h4");

const cpu = document.createElement("h4");
player.textContent =`PLAYER : ${humanScore}` ;
cpu.textContent = `COMPUTER : ${computerScore}`;

const result = document.createElement("h2");

div.appendChild(result);
div.appendChild(h2);
div.appendChild(player);
div.appendChild(cpu);
container.appendChild(div);