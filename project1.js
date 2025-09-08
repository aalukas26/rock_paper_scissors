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
    let choice = playerChoice.toLowerCase();
    return choice;
}

console.log(getHumanChoice());

//set up default scores
let humanScore = 0;
let computerScore = 0;

//function for actual gameplay
function playRound(humanChoice, computerChoice) {


    //rock beats scissors
    //scissors beats paper
    //paper beats rock

    //check if tie
    if(humanChoice == computerChoice) {
        console.log("It's a tie!");
        return;
    }

    if(humanChoice == "rock") {
        if(computerChoice == "scissors") {
            humanScore++;
            console.log("You win! Rock beats scissors.");
        } else if (computerChoice == "paper") {
            computerScore++;
            console.log("You lose! Paper beats rock.");
        }
    } else if(humanChoice == "paper") {
        if(computerChoice == "rock") {
            humanScore++;
            console.log("You win! Paper beats rock.");           
        } else if(computerChoice == "scissors") {
            computerScore++;
            console.log("You lose! Scissors beats paper.");            
        }
    } else if(humanChoice == "scissors") {
        if(computerChoice == "paper") {
            humanScore++;
            console.log("You win! Scissors beats paper.");            
        } else if(computerChoice == "rock") {
            computerScore++;
            console.log("You lose! Rock beats scissors.");             
        }
    }

}

//get choices
let human = getHumanChoice();
let computer = getComputerChoice();

//play game
playRound(human, computer);