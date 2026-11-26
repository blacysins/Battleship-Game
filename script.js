const gridBattleship = document.querySelector("#grid-battleship");
const resetButton = document.querySelector("#reset");
let hasClick = false;

let gridArray = [];
for (let i = 0; i < 16; i++) {
  gridArray[i] = i + 1;
}

let shipsNumberSet = new Set();
while (shipsNumberSet.size < 5) {
  let generateNumber = Math.floor(Math.random() * 16);
  if (generateNumber !== 0) {
    shipsNumberSet.add(generateNumber);
  }
}

shipsNumberSet.forEach((number) => {
  gridName = "#grid-" + number;
  const img = document.createElement("img");
  img.classList.add("ship-image", "show");
  const box = document.querySelector(gridName);
  box.appendChild(img);
  img.src = "images/battleship.png";
});

function findWater(number) {
  if (!shipsNumberSet.has(number)) {
    return number;
  }
}

let waterNumber = gridArray.filter(findWater);

waterNumber.forEach((number) => {
  gridName = "#grid-" + number;
  const img = document.createElement("img");
  img.classList.add("water-image", "show");
  const box = document.querySelector(gridName);
  box.appendChild(img);
  img.src = "images/water.jpeg";
});

gridBattleship.addEventListener("click", (e) => {
  let gridItemsId = e.target;
  gridItemsId.children[0].classList.remove("show");
  hasClick = true;
});

resetButton.addEventListener("click", () => {
  if (hasClick) {
    const gridItems = document.querySelectorAll(".grid-items");
    gridItems.forEach((item) => {
      item.children[0].classList.add("show");
    });
  }
});
