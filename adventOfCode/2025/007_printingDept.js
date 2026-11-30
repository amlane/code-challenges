/*
--- Day 4: Printing Department ---
You ride the escalator down to the printing department. They're clearly getting ready for Christmas; they have lots of large rolls of paper everywhere, and there's even a massive printer in the corner (to handle the really big print jobs).

Decorating here will be easy: they can make their own decorations. What you really need is a way to get further into the North Pole base while the elevators are offline.

"Actually, maybe we can help with that," one of the Elves replies when you ask for help. "We're pretty sure there's a cafeteria on the other side of the back wall. If we could break through the wall, you'd be able to keep moving. It's too bad all of our forklifts are so busy moving those big rolls of paper around."

If you can optimize the work the forklifts are doing, maybe they would have time to spare to break through the wall.

The rolls of paper (@) are arranged on a large grid; the Elves even have a helpful diagram (your puzzle input) indicating where everything is located.

For example:

..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
The forklifts can only access a roll of paper if there are fewer than four rolls of paper in the eight adjacent positions. If you can figure out which rolls of paper the forklifts can access, they'll spend less time looking and more time breaking down the wall to the cafeteria.

In this example, there are 13 rolls of paper that can be accessed by a forklift (marked with x):

..xx.xx@x.
x@@.@.@.@@
@@@@@.x.@@
@.@@@@..@.
x@.@@@@.@x
.@@@@@@@.@
.@.@.@.@@@
x.@@@.@@@@
.@@@@@@@@.
x.x.@@@.x.
Consider your complete diagram of the paper roll locations. How many rolls of paper can be accessed by a forklift?
*/

function forkliftManager(diagram) {
  var matrix = diagram.split("\n");
  let total = 0;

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
        if (num < 4) total++;
      }
    }
  }
  return total;
}

var lilTest = `
..@@.@@@@.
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

console.log(forkliftManager(input));
