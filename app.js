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
    let round = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            document.querySelector('.score').textContent = `Human: ${humanScore} VS Computer: ${computerScore}`;
            return "It's a tie!";
        } else if ((humanChoice === "Rock" && computerChoice === "Scissors") ||
            (humanChoice === "Paper" && computerChoice === "Rock") ||
            (humanChoice === "Scissors" && computerChoice === "Paper")) {
            humanScore++
            document.querySelector('.score').textContent = `Human: ${humanScore} VS Computer: ${computerScore}`;
            return "You win! " + humanChoice + " beats " + computerChoice;
        } else {
            computerScore++
            document.querySelector('.score').textContent = `Human: ${humanScore} VS Computer: ${computerScore}`;
            return "You lose! " + computerChoice + " beats " + humanChoice;
        }
    }

    function checkGameOver() {
        if (humanScore >= 5) {
            document.querySelector('.result').textContent = `You win the game! Final score: ${humanScore} - ${computerScore} ✅`;
            document.querySelectorAll('button').forEach(btn => btn.disabled = true);
        } else if (computerScore >= 5) {
            document.querySelector('.result').textContent = `Computer wins the game! Final score: ${computerScore} - ${humanScore} ⚠️`;
            document.querySelectorAll('button').forEach(btn => btn.disabled = true);
        }
    }

    document.querySelector('.round').textContent = `Round: ${round}`;
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
            // increment round and show it
            round++;
            document.querySelector('.round').textContent = `Round: ${round}`;
            const humanSelection = button.className.charAt(0).toUpperCase() + button.className.slice(1);
            const computerSelection = getComputerChoice();
            const result = playRound(humanSelection, computerSelection);
            document.querySelector('.result').textContent = result;
            checkGameOver();
        });
    });

}

playGame()




