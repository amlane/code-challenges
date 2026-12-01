/*
--- Part Two ---
Now, the Elves just need help accessing as much of the paper as they can.

Once a roll of paper can be accessed by a forklift, it can be removed. Once a roll of paper is removed, the forklifts might be able to access more rolls of paper, which they might also be able to remove. How many total rolls of paper could the Elves remove if they keep repeating this process?

Starting with the same example as above, here is one way you could remove as many rolls of paper as possible, using highlighted @ to indicate that a roll of paper is about to be removed, and using x to indicate that a roll of paper was just removed.

Stop once no more rolls of paper are accessible by a forklift. In this example, a total of 43 rolls of paper can be removed.

Start with your original diagram. How many rolls of paper in total can be removed by the Elves and their forklifts?
*/

function forkliftManager(matrix, prevTotal) {
  let total = 0;
  let copy = structuredClone(matrix);

  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      var currCand = matrix[r][c];
      if (currCand === "@") {
        let dirs = [];
        // top (r - 1, c + 0)
        dirs.push([r - 1, c]);
        // bottom (r + 1, c + 0)
        dirs.push([r + 1, c]);
        // left (r + 0, c - 1)
        dirs.push([r, c - 1]);
        // right (r + 0, c + 1)
        dirs.push([r, c + 1]);
        // diagonal top left (r - 1, c - 1)
        dirs.push([r - 1, c - 1]);
        // diagonal top right (r - 1, c + 1)
        dirs.push([r - 1, c + 1]);
        // diagonal bottom left (r + 1, c - 1)
        dirs.push([r + 1, c - 1]);
        // diagnonal bottom right (r + 1, c + 1)
        dirs.push([r + 1, c + 1]);

        let i = 0;
        let num = 0;
        while (i < dirs.length && num <= 4) {
          let tuple = dirs[i];
          if (
            tuple.indexOf(-1) === -1 &&
            tuple[0] < matrix.length &&
            tuple[1] < matrix[r].length &&
            matrix[tuple[0]][tuple[1]] === "@"
          ) {
            num++;
          }
          i++;
        }
        if (num < 4) {
          total++;
          copy[r][c] = "X";
        }
      }
    }
  }

  if (total === 0) {
    console.log("prevTotal", total, prevTotal);
    return prevTotal;
  } else {
    forkliftManager(copy, total + prevTotal);
  }
}

var lilTest = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@`;

var test = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.`;

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("printing_input.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

var matrix = input.split("\n").map((rows) => rows.split(""));

console.log(forkliftManager(matrix, 0));
