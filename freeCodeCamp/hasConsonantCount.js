/*
Consonant Count
Given a string and a target number, determine whether the string contains exactly the target number of consonants.

Consonants are all alphabetic characters except "a", "e", "i", "o", and "u" in any case.
Ignore digits, punctuation, spaces, and other non-letter characters when counting.

Tests:
hasConsonantCount("helloworld", 7) should return true.
hasConsonantCount("eieio", 5) should return false.
hasConsonantCount("freeCodeCamp Rocks!", 11) should return true.
hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 24) should return false.
hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 23) should return true.
*/

function hasConsonantCount(text, target) {
  const VOWELS = ["a", "e", "i", "o", "u"];
  const isLetter = /[a-zA-Z]/;
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    let cur = text[i];
    if (isLetter.test(cur) && !VOWELS.includes(cur)) {
      count++;
    }
  }

  return target === count;
}

module.exports = hasConsonantCount;
