/*
Game of Life
Given a matrix (array of arrays) representing the current state in Conway's Game of Life, return the next state of the matrix using these rules:

- Each cell is either 1 (alive) or 0 (dead).
- A cell's neighbors are the up to eight surrounding cells (vertically, horizontally, and diagonally).
- Cells on the edges have fewer than eight neighbors.

Rules for updating each cell:

- Any live cell with fewer than two live neighbors dies (underpopulation).
- Any live cell with two or three live neighbors lives on.
- Any live cell with more than three live neighbors dies (overpopulation).
- Any dead cell with exactly three live neighbors becomes alive (reproduction).

For example, given:

[
  [0, 1, 0],
  [0, 1, 1],
  [1, 1, 0]
]
return:

[
  [0, 1, 1],
  [0, 0, 1],
  [1, 1, 1]
]
Each cell updates according to the number of live neighbors. For instance, [0][0] stays dead (2 live neighbors), [0][1] stays alive (2 live neighbors), [0][2] dies (3 live neighbors), and so on.

Tests:
gameOfLife([[0, 1, 0], [0, 1, 1], [1, 1, 0]]) should return [[0, 1, 1], [0, 0, 1], [1, 1, 1]].
gameOfLife([[1, 1, 0, 0], [1, 0, 1, 0], [0, 1, 1, 1], [0, 0, 1, 0]]) should return [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 0, 1], [0, 1, 1, 1]].
gameOfLife([[1, 0, 0], [0, 1, 0], [0, 0, 1]]) should return [[0, 0, 0], [0, 1, 0], [0, 0, 0]].
gameOfLife([[0, 1, 1, 0], [1, 1, 0, 1], [0, 1, 1, 0], [0, 0, 1, 0]]) should return [[1, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 1], [0, 1, 1, 0]].
*/

function gameOfLife(grid) {
  const check = (r, c) =>
    r >= 0 && !(r >= grid.length) && c >= 0 && !(c >= grid[0].length)
      ? grid[r][c]
      : null;

  let result = [];

  for (let r = 0; r < grid.length; r++) {
    result.push([]);
    for (let c = 0; c < grid[r].length; c++) {
      let neighbors = [];
      // up
      neighbors.push(check(r - 1, c));
      // down
      neighbors.push(check(r + 1, c));
      // left
      neighbors.push(check(r, c - 1));
      // right
      neighbors.push(check(r, c + 1));
      // top right
      neighbors.push(check(r - 1, c + 1));
      // top left
      neighbors.push(check(r - 1, c - 1));
      // bottom right
      neighbors.push(check(r + 1, c + 1));
      // bottom left
      neighbors.push(check(r + 1, c - 1));

      neighbors = neighbors.filter(Boolean);
      if (neighbors.length === 3) {
        result[r].push(1);
      } else if (neighbors.length < 4 && neighbors.length > 1) {
        result[r].push(grid[r][c]);
      } else {
        result[r].push(0);
      }
    }
  }

  return result;
}

module.exports = gameOfLife;
