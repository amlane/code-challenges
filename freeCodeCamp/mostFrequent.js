/*
Most Frequent
Given an array of elements, return the element that appears most frequently.

There will always be a single most frequent element.

Tests:
mostFrequent(["a", "b", "a", "c"]) should return "a".
mostFrequent([2, 3, 5, 2, 6, 3, 2, 7, 2, 9]) should return 2.
mostFrequent([true, false, "false", "true", false]) should return false.
mostFrequent([40, 20, 70, 30, 10, 40, 10, 50, 40, 60]) should return 40.
*/

function mostFrequent(arr) {
  let obj = new Map();

  arr.forEach((el) => obj.set(el, (obj.get(el) ?? 0) + 1));

  return obj.size > 1
    ? [...obj.entries()].sort((a, b) => b[1] - a[1])[0][0]
    : arr;
}
console.log(mostFrequent([]));
module.exports = mostFrequent;
