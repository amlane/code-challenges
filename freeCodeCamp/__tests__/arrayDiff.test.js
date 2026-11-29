const arrayDiff = require("../arrayDiff.js");

test('arrayDiff(["apple", "banana"], ["apple", "banana", "cherry"]) should return ["cherry"]', () => {
  expect(
    arrayDiff(["apple", "banana"], ["apple", "banana", "cherry"]),
  ).toStrictEqual(["cherry"]);
});

test('arrayDiff(["apple", "banana", "cherry"], ["apple", "banana"]) should return ["cherry"]', () => {
  expect(
    arrayDiff(["apple", "banana", "cherry"], ["apple", "banana"]),
  ).toStrictEqual(["cherry"]);
});

test('arrayDiff(["one", "two", "three", "four", "six"], ["one", "three", "eight"]) should return ["eight", "four", "six", "two"]', () => {
  expect(
    arrayDiff(
      ["one", "two", "three", "four", "six"],
      ["one", "three", "eight"],
    ),
  ).toStrictEqual(["eight", "four", "six", "two"]);
});

test('arrayDiff(["two", "four", "five", "eight"], ["one", "two", "three", "four", "seven", "eight"]) should return ["five", "one", "seven", "three"]', () => {
  expect(
    arrayDiff(
      ["two", "four", "five", "eight"],
      ["one", "two", "three", "four", "seven", "eight"],
    ),
  ).toStrictEqual(["five", "one", "seven", "three"]);
});

test('arrayDiff(["I", "like", "freeCodeCamp"], ["I", "like", "rocks"]) should return ["freeCodeCamp", "rocks"]', () => {
  expect(
    arrayDiff(["I", "like", "freeCodeCamp"], ["I", "like", "rocks"]),
  ).toStrictEqual(["freeCodeCamp", "rocks"]);
});
