/*
Array Diff
Given two arrays with strings values, return a new array containing all the values that appear in only one of the arrays.

The returned array should be sorted in alphabetical order.

Tests:
arrayDiff(["apple", "banana"], ["apple", "banana", "cherry"]) should return ["cherry"].
arrayDiff(["apple", "banana", "cherry"], ["apple", "banana"]) should return ["cherry"].
arrayDiff(["one", "two", "three", "four", "six"], ["one", "three", "eight"]) should return ["eight", "four", "six", "two"].
arrayDiff(["two", "four", "five", "eight"], ["one", "two", "three", "four", "seven", "eight"]) should return ["five", "one", "seven", "three"].
arrayDiff(["I", "like", "freeCodeCamp"], ["I", "like", "rocks"]) should return ["freeCodeCamp", "rocks"].
*/

function arrayDiff(arr1, arr2) {
  return [...new Set(arr1).symmetricDifference(new Set(arr2))].sort();
}

module.exports = arrayDiff;
