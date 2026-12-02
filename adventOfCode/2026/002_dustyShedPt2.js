/*
--- Part Two ---
That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.

While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.

This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.

Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often?
*/

function multiplyThreeCommonIds(ids) {
  let dict = {};
  ids.split("\n").forEach((num) => {
    num = Number(num);
    if (num in dict) {
      dict[num] += 1;
    } else {
      dict[num] = 0;
    }
  });
  return Object.entries(dict)
    .sort((a, b) => b[1] - a[1])
    .slice(-3)
    .reduce((acc, cur) => (acc *= cur[0]), 1);
}

var test = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("dustyShed_input.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

console.log(multiplyThreeCommonIds(input));
