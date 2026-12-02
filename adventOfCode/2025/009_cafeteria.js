/*
--- Day 5: Cafeteria ---
As the forklifts break through the wall, the Elves are delighted to discover that there was a cafeteria on the other side after all.

You can hear a commotion coming from the kitchen. "At this rate, we won't have any time left to put the wreaths up in the dining hall!" Resolute in your quest, you investigate.

"If only we hadn't switched to the new inventory management system right before Christmas!" another Elf exclaims. You ask what's going on.

The Elves in the kitchen explain the situation: because of their complicated new inventory management system, they can't figure out which of their ingredients are fresh and which are spoiled. When you ask how it works, they give you a copy of their database (your puzzle input).

The database operates on ingredient IDs. It consists of a list of fresh ingredient ID ranges, a blank line, and a list of available ingredient IDs. For example:

3-5
10-14
16-20
12-18

1
5
8
11
17
32

The fresh ID ranges are inclusive: the range 3-5 means that ingredient IDs 3, 4, and 5 are all fresh. The ranges can also overlap; an ingredient ID is fresh if it is in any range.

The Elves are trying to determine which of the available ingredient IDs are fresh. In this example, this is done as follows:

Ingredient ID 1 is spoiled because it does not fall into any range.
Ingredient ID 5 is fresh because it falls into range 3-5.
Ingredient ID 8 is spoiled.
Ingredient ID 11 is fresh because it falls into range 10-14.
Ingredient ID 17 is fresh because it falls into range 16-20 as well as range 12-18.
Ingredient ID 32 is spoiled.
So, in this example, 3 of the available ingredient IDs are fresh.

Process the database file from the new inventory management system. How many of the available ingredient IDs are fresh?
*/

/*
TO DO - optimize solution by using a binary search or holding the value of the last range index fresh was found and start there to reduce the number of passes needed but this is fine as a first pass solution.

BUG - input "test" reveals a bug where overlapping/merging id ranges isn't clean. It is producing the correct output since we break once we find a valid range so duplicates aren't logged but this should be corrected when time allows. 
*/

function freshCheck(idRanges, ingredients) {
  console.log(idRanges, ingredients);
  let fresh = 0;

  let startingIndex = 0;
  for (let i = 0; i < ingredients.length; i++) {
    // ingredient
    for (let j = startingIndex; j < idRanges.length; j++) {
      if (
        ingredients[i] >= idRanges[j][0] &&
        ingredients[i] <= idRanges[j][1]
      ) {
        fresh++;
        startingIndex = j;
        break;
      }
    }
  }
  console.log(fresh);
  return fresh;
}

function formatData(data) {
  var separateData = data.split("\n\n");
  let idRanges = separateData[0].split("\n");
  let ingredients = separateData[1].split("\n");

  let cleanedIngredients = ingredients
    .map((ing) => {
      return Number(ing);
    })
    .sort((a, b) => a - b);

  let cleanedRanges = idRanges
    .map((range) => {
      var parts = range.split("-");
      return [Number(parts[0]), Number(parts[1])];
    })
    .sort((a, b) => a[0] - b[0]);

  let finalRangeList = [];
  for (let i = 0; i < cleanedRanges.length; i++) {
    let cand = cleanedRanges[i];
    if (i < 0 && cand[0] <= cleanedRanges[i - 1][1]) {
      finalRangeList[finalRangeList.length - 1][1] = Math.max(
        cleanedRanges[i][1],
        cleanedRanges[i - 1][1],
      );
    } else {
      finalRangeList.push(cand);
    }
  }

  freshCheck(finalRangeList, cleanedIngredients);
}

let littleInput = `3-5
10-14
10-14
16-20
12-18
11-12

1
5
5
8
11
17
32`;

let test = `1-10
2-3
4-5

8`;

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("ingredient_db.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

console.log(formatData(input));
