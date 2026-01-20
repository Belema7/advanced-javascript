
// creat a function

const rockPaperScissors = () => {
    console.log("Get started")

    // user choice
    const userChoicePromt = prompt("Enter Rock, paper, or scissors!")
    let userChoice = userChoicePromt.toLowerCase()

    // computer choice
    let computerChoice;
    const randomNumber = Math.floor(Math.random() * 3) + 1;

    // check 
    if (randomNumber === 1) {
        computerChoice = "rock"
    } else if (randomNumber === 2) {
        computerChoice = "paper";
    } else if (randomNumber === 3) {
        computerChoice = "scissors";
    }
    else {
        console.log("Wrong input")
    }


    console.log(`User Selected: ${userChoice}`)
    console.log(`Computer Selected: ${computerChoice}`)


    if(
        (userChoice==="rock") && (computerChoice === "scissors") ||
        (userChoice==="paper") && (computerChoice === "rock") ||
        (userChoice==="scissors") && (computerChoice === "paper")
    ){
        console.log(`You chose ${userChoice} and computer chose ${computerChoice}`)
        console.log("Result : You won!")
    } 
     else if (
        (computerChoice==="scissors") && (userChoice === "paper") || 
        (computerChoice==="rock") && (userChoice === "scissors") ||
        (computerChoice==="paper") && (userChoice === "rock")
    ) {
        console.log(`You chose ${userChoice} and computer chose ${computerChoice}`)
        console.log("Result : Computer won!")
    }else if(userChoice === computerChoice) {
        console.log("Draw")
    }
    const playAgainP = prompt("Do you want to play again? (yes/no)");
    const playAgain = playAgainP ? playAgainP.toLowerCase() : "no"

    if(playAgain === "yes"){
        rockPaperScissors()
    } else {
        console.log("Thanks for playing see you next time!")
    }
}

// call a function 
rockPaperScissors();