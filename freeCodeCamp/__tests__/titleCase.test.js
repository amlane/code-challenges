const titleCase = require("../titleCase.js");

test('titleCase("hello world") should return "Hello World"', () => {
  expect(titleCase("hello world")).toBe("Hello World");
});

test('titleCase("the quick brown fox") should return "The Quick Brown Fox"', () => {
  expect(titleCase("the quick brown fox")).toBe("The Quick Brown Fox");
});

test('titleCase("JAVASCRIPT AND PYTHON") should return "Javascript And Python"', () => {
  expect(titleCase("JAVASCRIPT AND PYTHON")).toBe("Javascript And Python");
});

test('titleCase("AvOcAdO tOAst fOr brEAkfAst") should return "Avocado Toast For Breakfast"', () => {
  expect(titleCase("AvOcAdO tOAst fOr brEAkfAst")).toBe(
    "Avocado Toast For Breakfast",
  );
});
