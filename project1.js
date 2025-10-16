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

/*//function to get human choice
function getHumanChoice() {
    let playerChoice = prompt("Choose rock, paper, or scissors");
    let choice = playerChoice.toLowerCase();
    return choice;
}

//console.log(getHumanChoice());
*/

//set up default scores
let humanScore = 0;
let computerScore = 0;

//dom elements
const resultsDiv = document.getElementById('results');
const scoreDiv = document.getElementById('score');
const buttons = document.querySelectorAll('button'); 

//function for actual gameplay
function playRound(humanChoice, computerChoice) {


    //rock beats scissors
    //scissors beats paper
    //paper beats rock

    //check if tie
    if(humanChoice == computerChoice) {
        console.log("It's a tie!");
        resultsDiv.textContent = "It's a tie!"
        return;
    }

    if(humanChoice == "rock") {
        if(computerChoice == "scissors") {
            humanScore++;
            console.log("You win! Rock beats scissors.");
            resultsDiv.textContent = "You win! Rock beats scissors."

        } else if (computerChoice == "paper") {
            computerScore++;
            console.log("You lose! Paper beats rock.");
            resultsDiv.textContent = "You lose! Paper beats rock."

        }
    } else if(humanChoice == "paper") {
        if(computerChoice == "rock") {
            humanScore++;
            console.log("You win! Paper beats rock.");
            resultsDiv.textContent = "You win! Paper beats rock."
           
        } else if(computerChoice == "scissors") {
            computerScore++;
            console.log("You lose! Scissors beats paper.");      
            resultsDiv.textContent = "You lose! Scissors beats paper."

        }
    } else if(humanChoice == "scissors") {
        if(computerChoice == "paper") {
            humanScore++;
            console.log("You win! Scissors beats paper.");  
            resultsDiv.textContent = "You win! Scissors beats paper."

        } else if(computerChoice == "rock") {
            computerScore++;
            console.log("You lose! Rock beats scissors.");  
            resultsDiv.textContent = "You lose! Rock beats scissors."
           
        }
    }

    scoreDiv.textContent = `Score - You: ${humanScore} | Computer: ${computerScore}`;

}

/*
//function to play the whole game
function playGame() {

    humanScore = 0;
    computerScore = 0;

    //play game 5 times
    for(let i = 0; i < 5; i++) {
        //get choices
        let human = getHumanChoice();
        let computer = getComputerChoice();
        playRound(human, computer);
    }

}

playGame();


if(humanScore > computerScore) {
    console.log("Congrats! You win!");
} else if(humanScore < computerScore) {
    console.log("Sorry! You lose!");
} else {
    console.log("After 5 rounds, it is still a tie!");
}
    */


buttons.forEach(button => {
    button.addEventListener("click", () => {
        const humanChoice = button.id;
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    });
});