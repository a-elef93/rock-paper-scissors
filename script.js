console.log("Hello World");

function getComputerChoice(){
    const choice = Math.floor(Math.random()*3);
    return choice;
}
console.log(getComputerChoice());