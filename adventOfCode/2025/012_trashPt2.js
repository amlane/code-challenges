/*
--- Part Two ---
The big cephalopods come back to check on how things are going. When they see that your grand total doesn't match the one expected by the worksheet, they realize they forgot to explain how to read cephalopod math.

Cephalopod math is written right-to-left in columns. Each number is given in its own column, with the most significant digit at the top and the least significant digit at the bottom. (Problems are still separated with a column consisting only of spaces, and the symbol at the bottom of the problem is still the operator to use.)

Here's the example worksheet again:

123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  
Reading the problems right-to-left one column at a time, the problems are now quite different:

The rightmost problem is 4 + 431 + 623 = 1058
The second problem from the right is 175 * 581 * 32 = 3253600
The third problem from the right is 8 + 248 + 369 = 625
Finally, the leftmost problem is 356 * 24 * 1 = 8544
Now, the grand total is 1058 + 3253600 + 625 + 8544 = 3263827.

Solve the problems on the math worksheet again. What is the grand total found by adding together all of the answers to the individual problems?
*/

function cephalopodMath(homework) {
  var matrix = homework.split("\n").map((row) => row);
  var operators = matrix.pop().trim().split(/\s+/);
  let result = 0;
  let values = [[]];
  let currIndex = 0;

  let currTotal = "";
  for (c = matrix[0].length - 1; c >= 0; c--) {
    let nums = [];
    let index = 0;
    while (index < matrix.length) {
      if (matrix[index][c] !== " ") nums.push(matrix[index][c]);
      index++;
    }

    if (nums.length === 0) {
      currIndex++;
      values[currIndex] = [];
    } else {
      values[currIndex].push(nums.join(""));
    }
  }

  values.forEach((valSet) => {
    op = operators.pop();
    let eq = "";
    valSet.forEach((n, i) => {
      i < valSet.length - 1 ? (eq += `${n} ${op} `) : (eq += `${n}`);
    });
    result += eval(eq);
  });

  return result;
}

var test = `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   + `;

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("trash_input.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

console.log(cephalopodMath(input));
