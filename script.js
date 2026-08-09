// console.log("Hello World");

function getComputerChoice(){
    const rand = Math.floor(Math.random()*3);
    return rand;
}
console.log(getComputerChoice());

function getHumanChoice(){
    const choice = parseInt(prompt("Choose one option:\n 0 = Rock  1 = Paper  2 = Scissors"));
    return choice;
}
console.log(getHumanChoice());