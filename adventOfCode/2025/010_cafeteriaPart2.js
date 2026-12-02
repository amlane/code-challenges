/*
--- Part Two ---
The Elves start bringing their spoiled inventory to the trash chute at the back of the kitchen.

So that they can stop bugging you when they get new inventory, the Elves would like to know all of the IDs that the fresh ingredient ID ranges consider to be fresh. An ingredient ID is still considered fresh if it is in any range.

Now, the second section of the database (the available ingredient IDs) is irrelevant. Here are the fresh ingredient ID ranges from the above example:

3-5
10-14
16-20
12-18
The ingredient IDs that these ranges consider to be fresh are 3, 4, 5, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, and 20. So, in this example, the fresh ingredient ID ranges consider a total of 14 ingredient IDs to be fresh.

Process the database file again. How many ingredient IDs are considered to be fresh according to the fresh ingredient ID ranges?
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
    if (i > 0 && cand[0] <= cleanedRanges[i - 1][1]) {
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

console.log(formatData(littleInput));
