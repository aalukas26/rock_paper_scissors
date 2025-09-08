//function to get random choice from computer opponent
function getComputerChoice() {
    let num = (Math.random() * 3);
    num = Math.floor(num);

    //get the choice based on num
    if(num == 0) {
        return "rock";
    } else if (num == 1) {
        return "paper";
    } else {
        return "scissors";
    }

}

//console.log(getComputerChoice());

//function to get human choice
function getHumanChoice() {
    let playerChoice = prompt("Choose rock, paper, or scissors");
    return playerChoice;
}

//console.log(getHumanChoice());
