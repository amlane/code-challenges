const hasConsonantCount = require("../hasConsonantCount.js");

test('hasConsonantCount("helloworld", 7) should return true', () => {
  expect(hasConsonantCount("helloworld", 7)).toBe(true);
});

test('hasConsonantCount("eieio", 5) should return false', () => {
  expect(hasConsonantCount("eieio", 5)).toBe(false);
});

test('hasConsonantCount("freeCodeCamp Rocks!", 11) should return true', () => {
  expect(hasConsonantCount("freeCodeCamp Rocks!", 11)).toBe(true);
});

test('hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 24) should return false', () => {
  expect(
    hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 24),
  ).toBe(false);
});

test('hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 23) should return true', () => {
  expect(
    hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 23),
  ).toBe(true);
});
