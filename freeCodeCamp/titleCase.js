/*
Capitalize It
Given a string title, return a new string formatted in title case using the following rules:

Capitalize the first letter of each word.
Make all other letters in each word lowercase.
Words are always separated by a single space.

Tests:
titleCase("hello world") should return "Hello World".
titleCase("the quick brown fox") should return "The Quick Brown Fox".
titleCase("JAVASCRIPT AND PYTHON") should return "Javascript And Python".
titleCase("AvOcAdO tOAst fOr brEAkfAst") should return "Avocado Toast For Breakfast".
*/

function titleCase(title) {
  return title
    .toLowerCase()
    .split(" ")
    .map(
      (word) =>
        `${word.slice(0, 1).toUpperCase()}${word.slice(1, word.length)}`,
    )
    .join(" ");
}

module.exports = titleCase;
