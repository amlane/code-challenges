const parseBlockquote = require("../parseBlockquote.js");

test('parseBlockquote("> This is a quote") should return "<blockquote>This is a quote</blockquote>"', () => {
  expect(parseBlockquote("> This is a quote")).toBe(
    "<blockquote>This is a quote</blockquote>",
  );
});

test('parseBlockquote(" > This is also a quote") should return "<blockquote>This is also a quote</blockquote>"', () => {
  expect(parseBlockquote(" > This is also a quote")).toBe(
    "<blockquote>This is also a quote</blockquote>",
  );
});

test('parseBlockquote("  >    So  Is  This") should return "<blockquote>So  Is  This</blockquote>"', () => {
  expect(parseBlockquote("  >    So  Is  This")).toBe(
    "<blockquote>So  Is  This</blockquote>",
  );
});

test('parseBlockquote("This > is Not a quote. It\'s just a tribute.") should return "Invalid Format"', () => {
  expect(parseBlockquote("This > is Not a quote. It's just a tribute.")).toBe(
    "Invalid Format",
  );
});

test('parseBlockquote("") should return "Invalid Format"', () => {
  expect(parseBlockquote("")).toBe("Invalid Format");
});

test("parseBlockquote(null) should throw type error", () => {
  expect(() => parseBlockquote(null)).toThrow();
});

test("parseBlockquote(1234) should throw type error", () => {
  expect(() => parseBlockquote(1234)).toThrow();
});

test("parseBlockquote([]) should throw type error", () => {
  expect(() => parseBlockquote([])).toThrow();
});
