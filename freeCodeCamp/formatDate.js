/*
Date Formatter
Given a date in the format "Month day, year", return the date in the format "YYYY-MM-DD".

The given month will be the full English month name. For example: "January", "February", etc.
In the return value, pad the month and day with leading zeros if necessary to ensure two digits.
For example, given "December 6, 2025", return "2025-12-06".

Tests:
formatDate("December 6, 2025") should return "2025-12-06".
formatDate("January 1, 2000") should return "2000-01-01".
formatDate("November 11, 1111") should return "1111-11-11".
formatDate("September 7, 512") should return "512-09-07".
formatDate("May 4, 1950") should return "1950-05-04".
formatDate("February 29, 1992") should return "1992-02-29".
*/

function getMonthNum(month) {
  var MONTHS = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];

  return MONTHS.indexOf(month.toLowerCase()) + 1; // Error handling for when case is -1? right now it will just return 0
}

function formatDate(dateString) {
  var dateParts = dateString.split(" ");
  var month = String(getMonthNum(dateParts[0])).padStart(2, "0");
  var day = dateParts[1].replace(",", "").padStart(2, "0");
  var year = dateParts[2];

  return `${year}-${month}-${day}`;
}

console.log(formatDate("Jamuary 1, 2000"));

module.exports = formatDate;
