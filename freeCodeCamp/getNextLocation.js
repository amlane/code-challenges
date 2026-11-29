/*
Ball Trajectory
Today's challenge is inspired by the video game Pong, which was released November 29, 1972.

Given a matrix (array of arrays) that includes the location of the ball (2), and the previous location of the ball (1), return the matrix indices for the next location of the ball.

The ball always moves in a straight line.
The movement direction is determined by how the ball moved from 1 to 2.
The edges of the matrix are considered walls. If the ball hits a:
- top or bottom wall, it bounces by reversing its vertical direction.
- left or right wall, it bounces by reversing its horizontal direction.
- corner, it bounces by reversing both directions.

next = pos + direction

[r, c]
prev = [1, 0]
pos = [0, 1], 
dirR = pos[0] - prev[0] (1 - 0) 1
dirC = pos[1] - prev[1] (0 - 1) -1

nextR = pos[0] + dirR (0 + 1) 1
nextC = pos[1] + dirC (1 + -1) 0


Tests:
getNextLocation([[0,0,0,0], [0,0,0,0], [0,1,2,0], [0,0,0,0]]) should return [2, 3].
getNextLocation([[0,0,0,0], [0,0,1,0], [0,2,0,0], [0,0,0,0]]) should return [3, 0].
getNextLocation([[0,2,0,0], [1,0,0,0], [0,0,0,0], [0,0,0,0]]) should return [1, 2].
getNextLocation([[0,0,0,0], [0,0,0,0], [2,0,0,0], [0,1,0,0]]) should return [1, 1].
getNextLocation([[0,0,0,0], [0,0,0,0], [0,0,1,0], [0,0,0,2]]) should return [2, 2].
*/

function getNextLocation(matrix) {
  // find prev and curr poss
  let prev;
  let pos;
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (matrix[r][c] === 1) prev = [r, c];
      if (matrix[r][c] === 2) pos = [r, c];
    }
  }

  // calculate direction // current position - previous position
  var dirR = pos[0] - prev[0];
  var dirC = pos[1] - prev[1];

  // calculate next position // curr pos + direction
  var nextR = pos[0] + dirR;
  var nextC = pos[1] + dirC;

  // change dir if out of bounds
  if (nextR < 0 || nextR > matrix.length - 1) {
    dirR = -dirR;
    nextR = pos[0] + dirR;
  }
  if (nextC < 0 || nextC > matrix[0].length - 1) {
    dirC = -dirC;
    nextC = pos[1] + dirC;
  }

  return [nextR, nextC];
}

module.exports = getNextLocation;
