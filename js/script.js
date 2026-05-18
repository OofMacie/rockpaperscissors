
/* Player Selection */
let prevButton = null;
        let roundCount= 0;
        let playerScore= 0;
        let computerScore = 0;


const buttons = document.querySelectorAll('#player-btns button');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        document.getElementById("winner-box").innerText = ""; 
        document.getElementById("player-score").innerText = playerScore;
        const playerChoice= button.value;
        const computerChoice = getComputerChoice();

        playRound(playerChoice, computerChoice);    
   /*     const result = getResult(playerChoice, compterChoice); */
        const isButton = e.target.nodeName === 'BUTTON'; 
        

        if (!isButton) {
            return;
        }

        e.target.classList.add('active'); // Add .active CSS Class
        e.target.setAttribute('aria-pressed', 'true');

        if(prevButton !== null) {
            prevButton.classList.remove('active');  // Remove .active CSS Class
            prevButton.setAttribute('aria-pressed', 'false');
        }
        prevButton = e.target;
                
        // Logs the 'value' attribute of the clicked button
        console.log("User chose:", button.value);

      
    });
});
/* Get Computer Choice */

function getComputerChoice (){
        const random = Math.floor(Math.random() * 3) + 1; // this returns 1, 2, or 3 — not Rock/Paper/Scissors
    if (random == 1) {
        document.getElementById("choice-box").innerText = "Rock";
       return "Rock"; 

    } if (random == 2) {
        document.getElementById("choice-box").innerText = "Paper";
        return "Paper";

    } else {
         document.getElementById("choice-box").innerText = "Scissors";
        return "Scissors";
    }
}


        
/* Rock Beats Scissors
/* Scissors Beat Paper
/* Paper Beats Rock

/* Play Round */
function playRound(playerChoice, computerChoice) {
    roundCount++;
    let result;

    if (playerChoice === computerChoice) {
        result = "Tie";
    } else if (computerChoice === "Rock" && playerChoice === "Scissors") {
        computerScore++;
        result = "Computer wins!";
    } else if (computerChoice === "Scissors" && playerChoice === "Rock") {
        playerScore++;
        result = "Player wins!";
    } else if (computerChoice === "Scissors" && playerChoice === "Paper") {
        computerScore++;
        result = "Computer wins!";
    } else if (computerChoice === "Paper" && playerChoice === "Scissors") {
        playerScore++;
        result = "Player wins!";
    } else if (computerChoice === "Paper" && playerChoice === "Rock") {
        computerScore++;
        result = "Computer wins!";
    } else {
        playerScore++;
        result = "Player wins!";
    }

    document.getElementById("player-score").innerText = playerScore;
    document.getElementById("computer-score").innerText = computerScore;

if (roundCount === 10) {
    if (playerScore > computerScore) {
        document.getElementById("winner-box").innerText = "Winner: Player";
    } else if (computerScore > playerScore) {
        document.getElementById("winner-box").innerText = "Winner: Computer";
    } else {
        document.getElementById("winner-box").innerText = "It's a Draw!";
    }
    buttons.forEach(btn => btn.disabled = true);
} else {
    document.getElementById("winner-box").innerText = "Round " + roundCount + " of 10";
}
    }
        document.getElementById("reset").addEventListener('click', function(){
            window.location.reload();
            return false;
    });
