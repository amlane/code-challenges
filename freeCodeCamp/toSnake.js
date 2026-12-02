/*
Camel to Snake
Given a string in camel case, return the snake case version of the string using the following rules:

The input string will contain only letters (A-Z and a-z) and will always start with a lowercase letter.
Every uppercase letter in the camel case string starts a new word.
Convert all letters to lowercase.
Separate words with an underscore (_).

Tests:
toSnake("helloWorld") should return "hello_world".
toSnake("myVariableName") should return "my_variable_name".
toSnake("freecodecampDailyChallenges") should return "freecodecamp_daily_challenges".
*/

function toSnake(camel) {
  return camel
    .split("")
    .map((letter) => {
      if (/[A-Z]/.test(letter)) {
        return `_${letter.toLowerCase()}`;
      } else {
        return letter;
      }
    })
    .join("");
}

module.exports = toSnake;
