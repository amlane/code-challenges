/*
--- Part Two ---
The clerk quickly discovers that there are still invalid IDs in the ranges in your list. Maybe the young Elf was doing other silly patterns as well?

Now, an ID is invalid if it is made only of some sequence of digits repeated at least twice. So, 12341234 (1234 two times), 123123123 (123 three times), 1212121212 (12 five times), and 1111111 (1 seven times) are all invalid IDs.

From the same example as before:

11-22 still has two invalid IDs, 11 and 22.
95-115 now has two invalid IDs, 99 and 111.
998-1012 now has two invalid IDs, 999 and 1010.
1188511880-1188511890 still has one invalid ID, 1188511885.
222220-222224 still has one invalid ID, 222222.
1698522-1698528 still contains no invalid IDs.
446443-446449 still has one invalid ID, 446446.
38593856-38593862 still has one invalid ID, 38593859.
565653-565659 now has one invalid ID, 565656.
824824821-824824827 now has one invalid ID, 824824824.
2121212118-2121212124 now has one invalid ID, 2121212121.
Adding up all the invalid IDs in this example produces 4174379265.

What do you get if you add up all of the invalid IDs using these new rules?
*/

function sumOfInvalidIds_math(ids) {
  var idList = ids.split(",");
  let sum = 0;

  idList.forEach((id) => {
    //iterate over every id and extract the range
    const [start, stop] = id.split("-").map(Number);

    for (let num = start; num <= stop; num++) {
      // 10 and single digits cannot be a repeat
      if (num < 11) continue;
      // get max length and cut in half
      const L = Math.floor(Math.log10(num)) + 1;
      const maxBlock = Math.floor(L / 2);

      for (let k = 1; k <= maxBlock; k++) {
        if (L % k === 0) {
          const multiplier = (10 ** L - 1) / (10 ** k - 1);
          if (num % multiplier === 0) {
            sum += num;
            break;
          }
        }
      }
    }
  });
  return sum;
}

/*
Below is a less optimal solution but it was my first approach to solving the probelm before researching how to find repeating numbers. mathematically. 
*/

function sumOfInvalidIds(ids) {
  var idList = ids.split(",");
  let sum = 0;

  idList.forEach((range) => {
    const [start, stop] = range.split("-").map(Number);

    for (let num = start; num <= stop; num++) {
      if (num < 11) continue;
      var str = String(num);
      var maxLen = Math.ceil(str.length / 2);

      while (maxLen > 0) {
        let compare = str
          .slice(0, maxLen)
          .repeat(str.length / maxLen)
          .slice(0, str.length);
        if (compare === str) {
          sum += num;
          break;
        }
        maxLen--;
      }
    }
  });
  return sum;
}

var test2 = "11-22,95-115,998-1012";

var test =
  "11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124";

var input =
  "26803-38596,161-351,37-56,9945663-10044587,350019-413817,5252508299-5252534634,38145069-38162596,1747127-1881019,609816-640411,207466-230638,18904-25781,131637-190261,438347308-438525264,5124157617-5124298820,68670991-68710448,8282798062-8282867198,2942-5251,659813-676399,57-99,5857600742-5857691960,9898925025-9899040061,745821-835116,2056-2782,686588904-686792094,5487438-5622255,325224-347154,352-630,244657-315699,459409-500499,639-918,78943-106934,3260856-3442902,3-20,887467-1022885,975-1863,5897-13354,43667065-43786338";

console.log(
  sumOfInvalidIds(input),
  sumOfInvalidIds(input) === sumOfInvalidIds_math(input),
);
