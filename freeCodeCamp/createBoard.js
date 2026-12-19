/*
Checkerboard
Given an array with two numbers, the first being the number of rows and the second being the number of columns, return a matrix (an array of arrays) filled with "X" and "O" characters of the given size.

The characters should alternate like a checkerboard.
The top-left cell must always be "X".
For example, given [3, 3], return:

[
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["X", "O", "X"]
]

Tests:
createBoard([3, 3]) should return [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]].
createBoard([6, 1]) should return [["X"], ["O"], ["X"], ["O"], ["X"], ["O"]].
createBoard([2, 10]) should return [["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]].
createBoard([5, 4]) should return [["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"]].
*/

function createBoard(dimensions) {
  if (
    !Array.isArray(dimensions) ||
    dimensions.length < 2 ||
    dimensions.filter(Number).length === 0
  )
    throw new Error(`createBoard expects an array with 2 numbers`);

  let board = [];
  let str = "";
  for (let r = 0; r < dimensions[0]; r++) {
    if (r % 2 === 0) str = "XO";
    if (r % 2 !== 0) str = "OX";

    board.push(
      str
        .repeat(Math.ceil(dimensions[1] / 2))
        .slice(0, dimensions[1])
        .split(""),
    );
  }
  return board;
}

module.exports = createBoard;
