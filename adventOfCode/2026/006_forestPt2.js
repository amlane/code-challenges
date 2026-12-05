/*
--- Part Two ---
As you're finishing your analysis, one of the Elves points out that the local afforestation protocols don't actually require that the trees be planted in a grid-aligned way. The resulting squares might be rotated!

Your job is once again to count squares, but now, you'll need to include squares at any rotation. For example, these maps each contain one square:

#...#
.....
.....
.....
#...#

.#...
....#
.....
#....
...#.

..#..
.....
#...#
.....
..#..

....#..
.......
#......
.......
......#
.......
..#....

These maps each contain 6 squares (four small squares, a medium square, and a large square):

#..#..#
.......
.......
#..#..#
.......
.......
#..#..#

..#....
....#..
.#....#
...#...
#....#.
..#....
....#..

This map contains 5 squares:

#.###
.##.#
##.##
.#.#.
.##.#

This map contains 196 squares:

#######
#######
#######
#######
#######
#######
#######

Analyze your map again. Allowing for rotated squares, how many squares does the map contain?
*/

function countSquares(input) {
  const matrix = input.split("\n").map((el) => el.split(""));
  let H = matrix.length,
    W = matrix[0].length;
  let max = Math.max(H, W);
  const has = (r, c) =>
    r >= 0 && r < H && c >= 0 && c < W && matrix[r][c] === "#";
  let count = 0;

  for (let r = 0; r < H; r++) {
    for (let c = 0; c < W; c++) {
      if (!has(r, c)) continue;
      for (let a = 1; a < max; a++) {
        // check "a" rows down
        for (let b = 0; b < max; b++) {
          // and "b" columns right
          if (
            has(r + a, c + b) &&
            has(r + a - b, c + b + a) &&
            has(r - b, c + a)
          )
            count++;
        }
      }
    }
  }
  return count;
}

var testInput = `.#...
....#
.....
#....
...#.`;

/*
.#...
....#
.....
#....
...#.

has(r + a, c + b) &&
has(r + a - b, c + b + a) &&
has(r - b, c + a)

r c a b
3 0 1 0
P = (3, 0)
Q = 4, 0
R = 4, 1
S = 3, 1

r c a b
3 0 1 1
P = (3, 0)
Q = 4,1
R = 3,2
S = 2,1

r c a b
3 0 1 2
P = (3, 0)
Q = 4, 2
R = 2, 3
S = 1, 1
*/

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("forest_input.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

console.log(countSquares(input));
