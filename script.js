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

function playRound(humanChoice, computerChoice){
     if (humanScore === 5 || computerScore === 5) {
        return;
    }
    moves.textContent=`You pick : ${humanChoice.toUpperCase()}\nComputer picks: ${computerChoice.toUpperCase()} `;
    if(humanChoice === "rock"){
        if(computerChoice === "rock"){
            round.textContent = "It's a tie! Rock vs Rock";
        }
        else if(computerChoice === "paper"){
            round.textContent = "You lose! Paper beats Rock.";
            computerScore++;        }
        else{
            round.textContent = "You win! Rock beats Scissors.";
            humanScore++;
        }
    }
    else if(humanChoice === "paper"){
        if(computerChoice === "rock"){
            round.textContent = "You win! Paper wins Rock.";
            humanScore++;
        }
        else if(computerChoice === "paper"){
            round.textContent = "It's a tie! Paper vs Paper.";
        }
        else{
            round.textContent = "You lose! Scissors wins Paper.";
            computerScore++;
        }
    }
    else{
        if(computerChoice === "rock"){
            round.textContent = "You lose! Rock beats Scissors.";
            computerScore++;
        }
        else if(computerChoice === "paper"){
            round.textContent = "You win! Scissors wins Paper.";
            humanScore++;        }
        else{
            round.textContent = "It's a tie! Scissors vs Scissors";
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
const moves = document.createElement("h3");
moves.style.whiteSpace = "pre-line";
const round = document.createElement("h4");
div.appendChild(moves);
div.appendChild(round);
div.appendChild(result);
div.appendChild(h2);
div.appendChild(player);
div.appendChild(cpu);
container.appendChild(div);