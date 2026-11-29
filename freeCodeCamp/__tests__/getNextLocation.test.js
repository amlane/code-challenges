const getNextLocation = require("../getNextLocation.js");

test("getNextLocation([[0,0,0,0], [0,0,0,0], [0,1,2,0], [0,0,0,0]]) should return [2, 3]", () => {
  expect(
    getNextLocation([
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 1, 2, 0],
      [0, 0, 0, 0],
    ]),
  ).toStrictEqual([2, 3]);
});

test("getNextLocation([[0,0,0,0], [0,0,1,0], [0,2,0,0], [0,0,0,0]]) should return [3, 0]", () => {
  expect(
    getNextLocation([
      [0, 0, 0, 0],
      [0, 0, 1, 0],
      [0, 2, 0, 0],
      [0, 0, 0, 0],
    ]),
  ).toStrictEqual([3, 0]);
});

test("getNextLocation([[0,2,0,0], [1,0,0,0], [0,0,0,0], [0,0,0,0]]) should return [1, 2]", () => {
  expect(
    getNextLocation([
      [0, 2, 0, 0],
      [1, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]),
  ).toStrictEqual([1, 2]);
});

test("getNextLocation([[0,0,0,0], [0,0,0,0], [2,0,0,0], [0,1,0,0]]) should return [1, 1]", () => {
  expect(
    getNextLocation([
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [2, 0, 0, 0],
      [0, 1, 0, 0],
    ]),
  ).toStrictEqual([1, 1]);
});

test("getNextLocation([[0,0,0,0], [0,0,0,0], [0,0,1,0], [0,0,0,2]]) should return [2, 2]", () => {
  expect(
    getNextLocation([
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 2],
    ]),
  ).toStrictEqual([2, 2]);
});
