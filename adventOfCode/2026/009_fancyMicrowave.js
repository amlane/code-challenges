/*
--- Day 5: Rhythmic Factory ---
You exit the mountain pass and turn the corner to arrive at some kind of large manufacturing facility. Although the facility produces a vast assortment of useful components, what you're here for today is multiple large tanks of magic smoke.

The Elves don't need any help loading the magic smoke onto the train, so you spend a few minutes exploring the interesting machines in the facility. In one room, a group of Elves is struggling to operate what appears to be a normal microwave.

As you approach, you discover that the Elves are just trying to figure out how to input the appropriate cook time for their lunch. Once you're close enough to read the button labels, you immediately realize the problem: this isn't actually a normal microwave at all. It's a fancy microwave.

Fancy microwaves are similar to normal microwaves. They have a screen which can display digits, and they have buttons that let you input the cook time. However, one important difference is that fancy microwaves have unusual buttons (for optimized product experience ergonomics, apparently).

The screen initially displays the value 0. The available buttons (your puzzle input) might be any of the following, where A and B are placeholders for numbers:

[A]: When pressed, appends A to the displayed value. (If the displayed value was 0, it is replaced with A instead.) So, if the screen currently shows 0, pushing [3] once would change the value to 3, and pushing it a second time would change the value to 33.
[*A]: When pressed, multiplies the displayed value by A. If the screen currently shows 0, pushing [*11] once would leave the value as 0; if the screen currently shows 123, pushing [*11] would change the value to 1353.
[/A]: When pressed, divides the displayed value by A, rounded down. If the screen currently shows 118, pushing [/7] would change the value to 16; pushing [/7] again would change the value to 2.
[A->B]: When pressed, replaces all instances of A in the displayed value with B. If the screen currently shows 101, pushing [1->8] would change the value to 808. If the screen currently shows 0, pushing [0->8] would change the value to 8.
[oct]: When pressed, replaces the displayed value with the digits of its octal representation. If the screen currently shows 123, pushing [oct] would change the value to 173; pushing [oct] a second time would change the value to 255.
[bksp]: When pressed, removes the rightmost digit of the displayed value. (If the displayed value only had one digit, the value becomes 0 instead.) If the screen currently shows 26, pushing [bksp] would change the value to 2; pushing [bksp] a second time would change the value to 0, and pushing [bksp] again would leave the value as 0.
Rather than call you every time they want to cook something in the microwave, the Elves would like to know every number that they can reach with at most three button presses (starting from the screen displaying 0).

For example, suppose the fancy microwave had these buttons:

[9] [*9] [/2] [1->9] [oct] [bksp]
Starting from 0, you could obtain the following numbers with at most three button presses (where each number is followed by an example method to obtain it):

0: (no buttons pushed)
1: [9][oct][bksp]
2: [9][/2][/2]
4: [9][/2]
5: [9][oct][/2]
8: [9][*9][bksp]
9: [9]
11: [9][oct]
13: [9][oct][oct]
36: [9][/2][*9]
40: [9][*9][/2]
49: [9][9][/2]
81: [9][*9]
89: [9][*9][1->9]
99: [9][9]
119: [9][oct][9]
121: [9][*9][oct]
143: [9][9][oct]
729: [9][*9][*9]
819: [9][*9][9]
891: [9][9][*9]
999: [9][9][9]

The sum of all of these numbers (counting each distinct number only once) is 4268.

Considering just the buttons on the Elves' fancy microwave, what is the sum of every number reachable in at most three button presses?
*/

function sumButtons(instructions) {
  let arr = instructions.split(" ");
  let nums = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      for (let k = 0; k < arr.length; k++) {
        let displayVal = 0;
        let presses = [arr[i], arr[j], arr[k]];
        presses.forEach((press) => {
          if (press === "[oct]") {
            displayVal = octalRep(displayVal);
          }
          if (press === "[bksp]") {
            displayVal =
              displayVal > 9 ? Number(displayVal.toString().slice(0, -1)) : 0;
          }
          if (press.indexOf("*") !== -1) {
            displayVal = displayVal * extractNum(press);
          }
          if (press.indexOf("/") !== -1) {
            displayVal = Math.floor(displayVal / extractNum(press));
          }
          if (press.indexOf(">") !== -1) {
            let num = extractNums(press);
            displayVal = Number(
              displayVal.toString().replaceAll(num[0], num[1]),
            );
          }
          if (/^\[\d+\]$/.test(press)) {
            const match = press.match(/\[(\d+)\]/);
            displayVal = Number(displayVal.toString() + match[1]);
          }
        });
        if (nums.indexOf(displayVal) === -1) nums.push(displayVal);
      }
    }
  }
  return nums.reduce((acc, cur) => acc + cur, 0);
}

function extractNum(n) {
  return Number(n.replace(/[^0-9]/g, ""));
}

function extractNums(n) {
  return n.replace(/[\[\]]/g, "").split("->");
}

function octalRep(n) {
  let result = [];
  while (n !== 0) {
    result.push(n % 8);
    n = Math.floor(n / 8);
  }
  return Number(result.reverse().join(""));
}

// console.log(octalRep(9));

var test2 = `[9] [*9] [/2]`;

var test = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

var input = `[*7] [*8] [bksp] [0->1] [1->9] [oct] [8] [/2] [9]`;

console.log(sumButtons(input));
