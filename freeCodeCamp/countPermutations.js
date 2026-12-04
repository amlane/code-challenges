/*
Permutation Count
Given a string, return the number of distinct permutations that can be formed from its characters.

A permutation is any reordering of the characters in the string.
Do not count duplicate permutations.
If the string contains repeated characters, repeated arrangements should only be counted once.
The string will contain only letters (A-Z, a-z).
For example, given "abb", return 3 because there's three unique ways to arrange the letters: "abb", "bab", and "bba".

To get permutations of a string without generating an actual list
(Multinomial Coefficient)
- find the factorial for the length of the string(n!)
- find the product of the factorial for each characters frequency k1!, k2!, etc...
- divide the first value by second value 

Example:
"abb" // 3! / 1! * 2!
          6 / 2 = 3
"abc" // 3! / 1! * 1! * 1!
         6 / 1 = 6
"racecar" // 7! / 2! * 2! * 2! * 1!
             5040 / 8 = 630

Tests:
countPermutations("abb") should return 3.
countPermutations("abc") should return 6.
countPermutations("racecar") should return 630. 7 length, 4 unique characters
countPermutations("freecodecamp") should return 39916800.
*/

function countPermutations(str) {
  const letters = str.split("");
  let lengthFactorial = 1;
  for (let i = letters.length; i > 0; i--) {
    lengthFactorial *= i;
  }

  const count = {};
  letters.forEach((l) => {
    if (l in count) {
      count[l]++;
    } else {
      count[l] = 1;
    }
  });

  const multiply = Object.keys(count)
    .map((letter) => {
      let letterFactorial = 1;
      for (let c = count[letter]; c > 0; c--) {
        letterFactorial *= c;
      }
      return letterFactorial;
    })
    .reduce((acc, cur) => acc * cur, 1);
  return lengthFactorial / multiply;
}

module.exports = countPermutations;
