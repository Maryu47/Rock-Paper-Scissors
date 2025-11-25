function getComputerChoice() {
    const choice = ["Rock", "Paper", "Scissors"];
    return choice[Math.floor(Math.random() * choice.length)];
};

function getHumanChoice() {
    let choice = prompt("Enter Rock, Paper, or Scissors:");
    return choice.slice(0, 1).toUpperCase() + choice.slice(1).toLowerCase()
};

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            return "It's a tie!";
        } else if ((humanChoice === "Rock" && computerChoice === "Scissors") ||
            (humanChoice === "Paper" && computerChoice === "Rock") ||
            (humanChoice === "Scissors" && computerChoice === "Paper")) {
            humanScore++
            console.log("Human Score = " + humanScore);
            return "You win! " + humanChoice + " beats " + computerChoice;
        } else {
            computerScore++
            console.log("Computer Score = " + computerScore);
            return "You lose! " + computerChoice + " beats " + humanChoice;
        }
    }

    // Play 5 rounds
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log(playRound(humanSelection, computerSelection));
    }

    // Declare winner
    if (humanScore > computerScore) {
        console.log("You win the game! Final score: " + humanScore + " - " + computerScore);
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game! Final score: " + computerScore + " - " + humanScore);
    } else {
        console.log("It's a tie game! Final score: " + humanScore + " - " + computerScore);
    }
}

playGame()




