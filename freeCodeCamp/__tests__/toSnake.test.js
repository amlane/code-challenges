const toSnake = require("../toSnake.js");

test('toSnake("helloWorld") should return "hello_world"', () => {
  expect(toSnake("helloWorld")).toBe("hello_world");
});

test('toSnake("myVariableName") should return "my_variable_name"', () => {
  expect(toSnake("myVariableName")).toBe("my_variable_name");
});

test('toSnake("freecodecampDailyChallenges") should return "freecodecamp_daily_challenges"', () => {
  expect(toSnake("freecodecampDailyChallenges")).toBe(
    "freecodecamp_daily_challenges",
  );
});
