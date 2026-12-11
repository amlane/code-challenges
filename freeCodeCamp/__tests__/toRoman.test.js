const toRoman = require("../toRoman.js");

test('toRoman(18) should return "XVIII"', () => {
  expect(toRoman(18)).toBe("XVIII");
});

test('toRoman(19) should return "XIX"', () => {
  expect(toRoman(19)).toBe("XIX");
});

test('toRoman(1464) should return "MCDLXIV"', () => {
  expect(toRoman(1464)).toBe("MCDLXIV");
});

test('toRoman(2025) should return "MMXXV"', () => {
  expect(toRoman(2025)).toBe("MMXXV");
});

test('toRoman(3999) should return "MMMCMXCIX"', () => {
  expect(toRoman(3999)).toBe("MMMCMXCIX");
});

test("toRoman(0) should return error", () => {
  expect(() => toRoman(0)).toThrow(
    "toRoman input must be greater than 0 and less than 4000.",
  );
});

test("toRoman(4000) should return error", () => {
  expect(() => toRoman(4000)).toThrow(
    "toRoman input must be greater than 0 and less than 4000.",
  );
});

test('toRoman("4000") should return type error', () => {
  expect(() => toRoman("4000")).toThrow("toRoman input must be a number.");
});
