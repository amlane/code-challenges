/*
--- Day 6: Trash Compactor ---
After helping the Elves in the kitchen, you were taking a break and helping them re-enact a movie scene when you over-enthusiastically jumped into the garbage chute!

A brief fall later, you find yourself in a garbage smasher. Unfortunately, the door's been magnetically sealed.

As you try to find a way out, you are approached by a family of cephalopods! They're pretty sure they can get the door open, but it will take some time. While you wait, they're curious if you can help the youngest cephalopod with her math homework.

Cephalopod math doesn't look that different from normal math. The math worksheet (your puzzle input) consists of a list of problems; each problem has a group of numbers that need to be either added (+) or multiplied (*) together.

However, the problems are arranged a little strangely; they seem to be presented next to each other in a very long horizontal list. For example:

123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  
Each problem's numbers are arranged vertically; at the bottom of the problem is the symbol for the operation that needs to be performed. Problems are separated by a full column of only spaces. The left/right alignment of numbers within each problem can be ignored.

So, this worksheet contains four problems:

123 * 45 * 6 = 33210
328 + 64 + 98 = 490
51 * 387 * 215 = 4243455
64 + 23 + 314 = 401
To check their work, cephalopod students are given the grand total of adding together all of the answers to the individual problems. In this worksheet, the grand total is 33210 + 490 + 4243455 + 401 = 4277556.

Of course, the actual worksheet is much wider. You'll need to make sure to unroll it completely so that you can read the problems clearly.

Solve the problems on the math worksheet. What is the grand total found by adding together all of the answers to the individual problems?
*/

function garbageInGarbageOut(homework) {
  var matrix = homework.split("\n").map((row) => row.trim().split(/\s+/));

  var operators = matrix.pop();
  let result = 0;

  for (i = 0; i < operators.length; i++) {
    let equation = "";
    let op = operators[i];
    for (let j = 0; j < matrix.length; j++) {
      equation += `${matrix[j][i]} `;
    }
    // only using eval in this case since I am controlling the input
    // alt approach we could try is building an object of functions based on operator
    result += eval(equation.split(" ").join(` ${op} `).trim().slice(0, -1));
  }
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

console.log(garbageInGarbageOut(input));
