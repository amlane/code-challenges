const createBoard = require("../createBoard.js");

test('createBoard([3, 3]) should return [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]]', () => {
  expect(createBoard([3, 3])).toStrictEqual([
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["X", "O", "X"],
  ]);
});

test('createBoard([6, 1]) should return [["X"], ["O"], ["X"], ["O"], ["X"], ["O"]]', () => {
  expect(createBoard([6, 1])).toStrictEqual([
    ["X"],
    ["O"],
    ["X"],
    ["O"],
    ["X"],
    ["O"],
  ]);
});

test('createBoard([2, 10]) should return [["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]]', () => {
  expect(createBoard([2, 10])).toStrictEqual([
    ["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"],
    ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"],
  ]);
});

test('createBoard([5, 4]) should return [["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"]]', () => {
  expect(createBoard([5, 4])).toStrictEqual([
    ["X", "O", "X", "O"],
    ["O", "X", "O", "X"],
    ["X", "O", "X", "O"],
    ["O", "X", "O", "X"],
    ["X", "O", "X", "O"],
  ]);
});

test('createBoard("54") should throw type error', () => {
  expect(() => createBoard("54")).toThrow();
});

test("createBoard(null) should throw type error", () => {
  expect(() => createBoard(null)).toThrow();
});

test('createBoard(["apple", "banana"]) should throw type error', () => {
  expect(() => createBoard(["apple", "banana"])).toThrow();
});

test("createBoard([1]) should throw type error", () => {
  expect(() => createBoard([1])).toThrow();
});
