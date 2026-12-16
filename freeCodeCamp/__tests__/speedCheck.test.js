const speedCheck = require("../speedCheck.js");

test('speedCheck(30, 70) should return "Not Speeding"', () => {
  expect(speedCheck(30, 70)).toBe("Not Speeding");
});

test('speedCheck(40, 60) should return "Warning"', () => {
  expect(speedCheck(40, 60)).toBe("Warning");
});

test('speedCheck(40, 65) should return "Not Speeding"', () => {
  expect(speedCheck(40, 65)).toBe("Not Speeding");
});

test('speedCheck(60, 90) should return "Ticket"', () => {
  expect(speedCheck(60, 90)).toBe("Ticket");
});

test('speedCheck(65, 100) should return "Warning"', () => {
  expect(speedCheck(65, 100)).toBe("Warning");
});

test('speedCheck(88, 40) should return "Ticket"', () => {
  expect(speedCheck(88, 40)).toBe("Ticket");
});
