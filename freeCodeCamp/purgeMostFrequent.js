/*
Purge Most Frequent
Given an array of values, remove all occurrences of the most frequently occurring element and return the resulting array.

If multiple values are tied for most frequent, remove all of them.
Do not change any of the other elements or their order.

Tests:
purgeMostFrequent([1, 2, 2, 3]) should return [1, 3].
purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"]) should return ["a", "b", "b", "c", "c", "c"].
purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"]) should return ["red", "green", "red", "green"].
purgeMostFrequent([5, 5, 5, 5]) should return [].
purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12]) should return [10, 3].
*/

function purgeMostFrequent(arr) {
  if (!Array.isArray(arr))
    throw new TypeError(
      `purgeMostFrequent expects array. Received: ${arr}, ${typeof arr}`,
    );

  let map = {};
  let largestNum = 0;

  arr.forEach((val) => {
    val in map ? map[val]++ : (map[val] = 1);
    if (map[val] > largestNum) largestNum = map[val];
  });

  return arr.filter((val) => map[val] !== largestNum);
}

module.exports = purgeMostFrequent;
