const allUnique = require("../allUnique.js");

test('allUnique("abc") should return true', () => {
  expect(allUnique("abc")).toBe(true);
});

test('allUnique("aA") should return true', () => {
  expect(allUnique("aA")).toBe(true);
});

test('allUnique("QwErTy123!@") should return true', () => {
  expect(allUnique("QwErTy123!@")).toBe(true);
});

test('allUnique("~!@#$%^&*()_+") should return true', () => {
  expect(allUnique("~!@#$%^&*()_+")).toBe(true);
});

test('allUnique("hello") should return false', () => {
  expect(allUnique("hello")).toBe(false);
});

test('allUnique("freeCodeCamp") should return false', () => {
  expect(allUnique("freeCodeCamp")).toBe(false);
});

test('allUnique("!@#*$%^&*()aA") should return false', () => {
  expect(allUnique("!@#*$%^&*()aA")).toBe(false);
});
