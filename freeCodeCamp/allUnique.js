/*
Unique Characters
Given a string, determine if all the characters in the string are unique.

Uppercase and lowercase letters should be considered different characters.

Tests:
allUnique("abc") should return true.
allUnique("aA") should return true.
allUnique("QwErTy123!@") should return true.
allUnique("~!@#$%^&*()_+") should return true.
allUnique("hello") should return false.
allUnique("freeCodeCamp") should return false.
allUnique("!@#*$%^&*()aA") should return false.
*/

function allUnique(str) {
  return new Set(str).size === str.length;
}

module.exports = allUnique;
