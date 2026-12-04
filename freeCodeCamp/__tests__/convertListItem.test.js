const convertListItem = require("../convertListItem.js");

test('convertListItem("1. My item") should return "<li>My item</li>"', () => {
  expect(convertListItem("1. My item")).toBe("<li>My item</li>");
});

test('convertListItem(" 1.  Another item") should return "<li>Another item</li>"', () => {
  expect(convertListItem(" 1.  Another item")).toBe("<li>Another item</li>");
});

test('convertListItem("1 . invalid item") should return "Invalid format"', () => {
  expect(convertListItem("1 . invalid item")).toBe("Invalid format");
});

test('convertListItem("2. list item text") should return "<li>list item text</li>"', () => {
  expect(convertListItem("2. list item text")).toBe("<li>list item text</li>");
});

test('convertListItem(". invalid again") should return "Invalid format"', () => {
  expect(convertListItem(". invalid again")).toBe("Invalid format");
});

test('convertListItem("A. last invalid") should return "Invalid format"', () => {
  expect(convertListItem("A. last invalid")).toBe("Invalid format");
});
