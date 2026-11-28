const gridBattleship = document.querySelector("#grid-battleship");
const resetButton = document.querySelector("#reset");

const chance = 8;
const winPoint = 5;
let moves;
let count;

let gridArray = [];
for (let i = 0; i < 16; i++) {
  gridArray[i] = i + 1;
}

let shipsNumberSet;

function setUpGame() {
  moves = 0;
  count = 0;

  shipsNumberSet = new Set();

  while (shipsNumberSet.size < 5) {
    let generateNumber = Math.floor(Math.random() * 16);
    shipsNumberSet.add(generateNumber + 1);
  }

  gridArray.forEach((number) => {
    const box = document.querySelector("#grid-" + number);

    box.innerHTML = "";

    const img = document.createElement("img");

    if (shipsNumberSet.has(number)) {
      img.classList.add("ship-image", "show");
      img.src = "images/battleship.png";
    } else {
      img.classList.add("water-image", "show");
      img.src = "images/water.jpeg";
    }

    box.appendChild(img);
  });
}

setUpGame();

gridBattleship.addEventListener("click", (e) => {
  let cell = e.target.closest(".grid-items");
  if (!cell) return;

  let img = cell.children[0];
  if (!img.classList.contains("show")) return;

  img.classList.remove("show");
  moves = moves + 1;

  if (img.classList.contains("ship-image")) count = count + 1;

  if (count === winPoint && moves <= chance) {
    setTimeout(() => {
      alert("You Won!");
      setUpGame();
    }, 100);
    return;
  }

  if (moves >= chance) {
    setTimeout(() => {
      alert("You Lost!");
      setUpGame();
    }, 100);
  }
});

resetButton.addEventListener("click", setUpGame);
