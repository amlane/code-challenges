const daylightHours = require("../daylightHours.js");

test("daylightHours(45) should return 9", () => {
  expect(daylightHours(45)).toBe(9);
});

test("daylightHours(0) should return 12", () => {
  expect(daylightHours(0)).toBe(12);
});

test("daylightHours(-90) should return 24", () => {
  expect(daylightHours(-90)).toBe(24);
});

test("daylightHours(-10) should return 12", () => {
  expect(daylightHours(-10)).toBe(12);
});

test("daylightHours(23) should return 10", () => {
  expect(daylightHours(23)).toBe(10);
});

test("daylightHours(88) should return 0", () => {
  expect(daylightHours(88)).toBe(0);
});

test("daylightHours(-33) should return 13", () => {
  expect(daylightHours(-33)).toBe(13);
});

test("daylightHours(70) should return 2", () => {
  expect(daylightHours(70)).toBe(2);
});
