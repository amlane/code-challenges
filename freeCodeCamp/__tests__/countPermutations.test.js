const countPermutations = require("../countPermutations.js");

test('countPermutations("abb") should return 3', () => {
  expect(countPermutations("abb")).toBe(3);
});

test('countPermutations("abc") should return 6', () => {
  expect(countPermutations("abc")).toBe(6);
});

test('countPermutations("racecar") should return 630', () => {
  expect(countPermutations("racecar")).toBe(630);
});

test('countPermutations("freecodecamp") should return 39916800', () => {
  expect(countPermutations("freecodecamp")).toBe(39916800);
});
