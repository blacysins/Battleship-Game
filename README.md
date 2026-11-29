# Battleship

A small Battleship game I built in plain HTML, CSS and JavaScript while learning JS. It's based on the Battleship project from BigBinary Academy.

![Battleship game screenshot](images/game.png)

![Game won screenshot](images/won.png)

![Game lost screenshot](images/lost.png)

## Play it

**Live link: [https://blacysins.github.io/Battleship-Game/](https://blacysins.github.io/Battleship-Game/)**

## How the game works

There's a 4 x 4 grid and 5 ships are hidden somewhere in it. Click a cell to see what's behind it: a ship or just water. You get 8 clicks. Find all 5 ships in that time and you win, otherwise you lose. The Reset button reshuffles the ships and starts a fresh game.

The ships are placed randomly every time, so you can't memorise a layout.

## What I practiced

- Picking 5 unique random cells using a `Set`, so no two ships ever land on the same square
- Using one click listener on the whole grid instead of 16 separate ones
- Using `closest()` so a click on the image inside a cell still counts as a click on the cell
- Making the layout work on phones too, using `clamp()`, `aspect-ratio` and `repeat(4, 1fr)` instead of fixed pixel sizes

## Something that tripped me up

After revealing a cell, clicking it again threw an error. The reason was that the second click lands on the image, not the cell, so my code was looking for a child inside an image that has none. Switching to `closest(".grid-items")` fixed it.

## Run locally

1. Clone the repo:

   ```bash
   git clone https://github.com/blacysins/Battleship-Game.git
   ```

2. Open the project folder.
3. Open `index.html` in your browser.

## Built with

HTML, CSS and vanilla JavaScript. No libraries.
