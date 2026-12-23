/*
Traveling Shopper
Given an amount of money you have, and an array of items you want to buy, determine how many of them you can afford.

The given amount will be in the format ["Amount", "Currency Code"]. For example: ["150.00", "USD"] or ["6000", "JPY"].
Each array item you want to purchase will be in the same format.
Use the following exchange rates to convert values:

Currency	1 Unit Equals
USD	1.00 USD
EUR	1.10 USD
GBP	1.25 USD
JPY	0.0070 USD
CAD	0.75 USD
If you can afford all the items in the list, return "Buy them all!".
Otherwise, return "Buy the first X items.", where X is the number of items you can afford when purchased in the order given.

Tests:
buyItems(["150.00", "USD"], [["50.00", "USD"], ["75.00", "USD"], ["30.00", "USD"]]) should return "Buy the first 2 items.".
buyItems(["200.00", "EUR"], [["50.00", "USD"], ["50.00", "USD"]]) should return "Buy them all!".
buyItems(["100.00", "CAD"], [["20.00", "USD"], ["15.00", "EUR"], ["10.00", "GBP"], ["6000", "JPY"], ["5.00", "CAD"], ["10.00", "USD"]]) should return "Buy the first 3 items.".
buyItems(["5000", "JPY"], [["3.00", "USD"], ["1000", "JPY"], ["5.00", "CAD"], ["2.00", "EUR"], ["4.00", "USD"], ["2000", "JPY"]]) should return "Buy them all!".
buyItems(["200.00", "USD"], [["50.00", "USD"], ["40.00", "EUR"], ["30.00", "GBP"], ["5000", "JPY"], ["25.00", "CAD"], ["20.00", "USD"]]) should return "Buy the first 5 items.".
*/

function validateCurrency(cur, dict) {
  if (!(cur in dict)) throw new Error("Unrecognized currency.");
}

function buyItems(funds, items) {
  const CONVERSION = {
    USD: 1.0,
    EUR: 1.1,
    GBP: 1.25,
    JPY: 0.007,
    CAD: 0.75,
  };
  validateCurrency(funds[1], CONVERSION);
  let count = 0;
  let bal = funds[0] * CONVERSION[funds[1]];

  for (let i = 0; i < items.length; i++) {
    validateCurrency(items[i][1], CONVERSION);
    const amt = items[i][0] * CONVERSION[items[i][1]];

    if (amt < bal) {
      bal -= amt;
      count++;
    } else {
      break;
    }
  }
  return count === 0
    ? "Insufficient Funds."
    : count < items.length
      ? `Buy the first ${count} items.`
      : "Buy them all!";
}

module.exports = buyItems;
