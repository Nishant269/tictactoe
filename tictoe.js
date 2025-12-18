let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-button");
let message = document.getElementById("message");
let turnO = true;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// Click on boxes
boxes.forEach(box => {
    box.addEventListener("click", () => {
        if(box.innerText !== "") return; // prevent clicking filled box
        box.innerText = turnO ? "O" : "X";
        turnO = !turnO;
        checkWinner();
    });
});

// Check winner
function checkWinner() {
    for(let pattern of winPatterns) {
        let [a,b,c] = pattern;
        if(boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[b].innerText === boxes[c].innerText) {
            message.innerText = `🎉 Congratulations! ${boxes[a].innerText} is the winner`;
            message.classList.remove("hide");
            boxes.forEach(box => box.disabled = true); // stop further clicks
            return;
        }
    }

    // Check for draw
    if([...boxes].every(box => box.innerText !== "")) {
        message.innerText = "🤝 It's a draw!";
        message.classList.remove("hide");
    }
}

// Reset game
resetBtn.addEventListener("click", () => {
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    message.classList.add("hide");
    turnO = true;
});
