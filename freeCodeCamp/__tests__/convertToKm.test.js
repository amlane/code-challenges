const convertToKm = require("../convertToKm.js");

test("convertToKm(1) should return 1.61", () => {
  expect(convertToKm(1)).toBe(1.61);
});

test("convertToKm(21) should return 33.8", () => {
  expect(convertToKm(21)).toBe(33.8);
});

test("convertToKm(3.5) should return 5.63", () => {
  expect(convertToKm(3.5)).toBe(5.63);
});

test("convertToKm(0) should return 0", () => {
  expect(convertToKm(0)).toBe(0);
});

test("convertToKm(0.621371) should return 1", () => {
  expect(convertToKm(0.621371)).toBe(1);
});
