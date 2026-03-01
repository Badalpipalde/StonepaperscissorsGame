let buttons = document.querySelectorAll("button");
let heading = document.querySelector("h1");
let resultText = document.querySelector("p");

const arr = ["🪨", "🧻", "✂️"];

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {

    let num = Math.floor(Math.random() * arr.length);
    let compChoice = arr[num];
    let userChoice = arr[index];

    heading.textContent = compChoice;

    if (userChoice === compChoice) {
      resultText.textContent = "Tie!";
    } else if (
      (userChoice === "🪨" && compChoice === "✂️") ||
      (userChoice === "🧻" && compChoice === "🪨") ||
      (userChoice === "✂️" && compChoice === "🧻")
    ) {
      resultText.textContent = "Winner!";
    } else {
      resultText.textContent = "Loose!";
    }
  });
});