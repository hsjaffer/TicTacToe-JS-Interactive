let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
resetbtn.addEventListener("click", reset);
currentplayer = "X";
let game = ["", "", "", "", "", "", "", "", ""]

boxes.forEach ((box,index) => {
    box.addEventListener("click", () => {
        if (box.textContent === "") {
            box.textContent = currentplayer;
            game[index] = currentplayer;
        }
        won();
        if (currentplayer === "X") {
            currentplayer = "O";
        } else {
            currentplayer = "X";
        }   
})})
function won(){
    let winningconditions = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (let i of winningconditions) {
        let first = i[0];
        let second = i[1];
        let third = i[2];
        if (game[first]=== game[second] && game[second] === game[third] && game[first] !== "") {
            alert(`Player ${game[first]} won the game`);
            reset();
        }
    }
}
function reset() {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].textContent = "";
        game[i] = "";
    }
}