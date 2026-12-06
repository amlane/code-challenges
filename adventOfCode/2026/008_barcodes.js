/*
--- Part Two ---
You give the Elves the barcode printer instructions, but there seems to have been a miscommunication. That document they gave you wasn't a list of barcodes - it was one barcode. They aren't sure how all the random newlines got in there.

Start by removing all of the newlines in your document; this will leave you with the actual, very long barcode that needs reprinting. For example, suppose you were originally given this document:

rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
Removing the extra whitespace leaves you with this long barcode:

rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r
You still need to find the shortest sequence of instructions which causes the printer to eventually produce the barcode. In this example, this requires a minimum of 16 instructions, such as rrovbrgogryybvro.

What is the fewest number of instructions required to reprint the single giant barcode?
*/

function reprintBarcodes(input) {
  const arr = input.split("\n");
  console.log([arr.join("")]);
  let total = 0;

  [arr.join("")].forEach((str) => {
    let p = 1;
    let knownChars = [...str.matchAll(/[A-Za-z]/g)];
    let found = false;
    while (p <= str.length && !found) {
      let memory = {};
      let mismatch = false;
      knownChars.forEach((char) => {
        if (char.index % p in memory) {
          if (memory[char.index % p] !== char[0]) mismatch = true;
        } else {
          memory[char.index % p] = char[0];
        }
      });
      if (!mismatch) {
        total += p;
        found = true;
      }
      p++;
    }
  });
  return total;
}

var test = `rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r`;
// console.log(reprintBarcodes(test));

let input;

const fs = require("fs");

try {
  const data = fs.readFileSync("barcodes_input.txt", "utf8");
  input = data;
} catch (err) {
  console.error("Error reading file:", err);
}

console.log(reprintBarcodes(input));
