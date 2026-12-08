/*
String Compression
Given a string sentence, return a compressed version of the sentence where consecutive duplicate words are replaced by the word followed with the number of times it repeats in parentheses.

Only consecutive duplicates are compressed.
Words are separated by single spaces.
For example, given "yes yes yes please", return "yes(3) please".

Tests:
compressString("no yes yes yes please") should return "no yes(3) please".
compressString("no no no yes yes yes no no yes yes yes ok") should return "no(3) yes(3) no(2) yes(3) ok".
compressString("yes yes yes please") should return "yes(3) please".
compressString("I have have have apples") should return "I have(3) apples".
compressString("one one three and to the the the the") should return "one(2) three and to the(4)".
compressString("route route route route route route tee tee tee tee tee tee") should return "route(6) tee(6)".
*/

function compressString(sentence) {
  let newSentence = [];
  sentence = sentence.split(" ");
  for (let i = 0; i < sentence.length; i++) {
    let occurrence = 1;
    while (sentence[i] === sentence[i + 1]) {
      i++;
      occurrence++;
    }
    let result = occurrence > 1 ? `${sentence[i]}(${occurrence})` : sentence[i];
    newSentence.push(result);
  }
  return newSentence.join(" ");
}

module.exports = compressString;
