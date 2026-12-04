/*
--- Day 3: Foggy Forest ---
The train comes to a stop in a large, misty forest. The Elves are here for petrichor, and they need the highest quality petrichor possible. The best petrichor comes from natural forests, but the Elves are having trouble remembering whether this part of the forest is natural or artificial.

The local afforestation protocols call for trees in artificial forests to be somewhat evenly spaced, causing them to sometimes appear in predictable arrangements. Even if the forest has been left unattended for a while, these predictable arrangements can sometimes still be detected.

That's where you come in. The Elves hand you a map of all of the trees in the area (your puzzle input).

The map is a grid where each position either contains a tree (#) or just ground (.). Your job is to count the number of times that four trees occur exactly at the four corners of a grid-aligned square.

For example, each of these small maps contains one square:

#...#
.....
.....
.....
#...#

.#..#
.....
.....
.#..#
.....

.....
.....
.##..
.##..
.....

#.###
.##.#
##.##
.#.#.
.##.#

These maps each contain two squares:

#..#
.##.
.##.
#..#

#...#
.....
..#.#
.....
#.#.#

#...#..
.......
..#...#
.......
#...#..
.......
..#...#

.##..
.##.#
.....
#.##.
..##.

This map contains 5 squares (four small and one large):

#.#.#
.....
#.#.#
.....
#.#.#

This map contains 30 squares:

#####
#####
#####
#####
#####

Analyze your map of all the trees in the area. How many squares does the map contain?
*/

/*
#..#
.##.
.##.
#..#

Square 1:
0,0
0,3
target row is 3 - 0 = 3 + i = 3
3,0
3,3

Square 2:
1,1
1,2
target row is 2 - 1 = 1 + i = 2
2,1
2,2

.##..
.##.#
.....
#.##.
..##.

square 1:
0,1
0,2
2-1 = 1 (target row is difference between columns (pos))
1,1
1,2

square 2:
3,2
3,3
4,2
4,3

when you come across a # symbol, find the next # in the row
log the coordinates corner 1: (r, c) corner 2: (r, c)
target Row is c1 - c2 = abs(result)
check (targetRow, c1) and (targetRow c2) are "#",
if they are, increment sq count
if not, continue search until end of matrix
*/

function hipToBeSquare(input) {
  var matrix = input.split("\n");
  let result = 0;
  for (let i = 0; i < matrix.length - 1; i++) {
    for (let j = 0; j < matrix[i].length - 1; j++) {
      let target = matrix[i][j];
      if (target === "#") {
        var indexes = [
          ...matrix[i]
            .matchAll(/#/g)
            .map((el) => el.index)
            .filter((el) => j < el),
        ];
        indexes.forEach((index) => {
          var targetRow = Math.abs(j - index) + i;
          if (targetRow < matrix.length) {
            var bottomLeftCorner = matrix[targetRow][j];
            var bottomRightCorner = matrix[targetRow][index];
            if (bottomLeftCorner === "#" && bottomRightCorner === "#") {
              result++;
            }
          }
        });
      }
    }
  }
  return result;
}

var input3 = `#..#
....
....
#..#`;

var input1 = `#..#
.##.
.##.
#..#`;

var input2 = `#####
#####
#####
#####
#####`;

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("forest_input.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

console.log(hipToBeSquare(input));
