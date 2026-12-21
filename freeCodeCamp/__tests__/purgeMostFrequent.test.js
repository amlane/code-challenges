const purgeMostFrequent = require("../purgeMostFrequent.js");

test("purgeMostFrequent([1, 2, 2, 3]) should return [1, 3]", () => {
  expect(purgeMostFrequent([1, 2, 2, 3])).toStrictEqual([1, 3]);
});

test('purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"]) should return ["a", "b", "b", "c", "c", "c"]', () => {
  expect(
    purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"]),
  ).toStrictEqual(["a", "b", "b", "c", "c", "c"]);
});

test('purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"]) should return ["red", "green", "red", "green"]', () => {
  expect(
    purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"]),
  ).toStrictEqual(["red", "green", "red", "green"]);
});

test("purgeMostFrequent([5, 5, 5, 5]) should return []", () => {
  expect(purgeMostFrequent([5, 5, 5, 5])).toStrictEqual([]);
});

test("purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12]) should return [10, 3]", () => {
  expect(purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12])).toStrictEqual([
    10, 3,
  ]);
});
