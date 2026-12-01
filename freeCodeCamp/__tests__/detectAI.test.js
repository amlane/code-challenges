const detectAI = require("../detectAI.js");

test('detectAI("The quick brown fox jumped over the lazy dog.") should return "Human"', () => {
  expect(detectAI("The quick brown fox jumped over the lazy dog.")).toBe(
    "Human",
  );
});

test('detectAI("The hypersonic brown fox - jumped (over) the lazy dog.") should return "Human"', () => {
  expect(
    detectAI("The hypersonic brown fox - jumped (over) the lazy dog."),
  ).toBe("Human");
});

test('detectAI("Yes - you\'re right! I made a mistake there - let me try again.") should return "AI"', () => {
  expect(
    detectAI("Yes - you're right! I made a mistake there - let me try again."),
  ).toBe("AI");
});

test('detectAI("The extraordinary students were studying vivaciously.") should return "AI"', () => {
  expect(
    detectAI("The extraordinary students were studying vivaciously."),
  ).toBe("AI");
});

test('detectAI("The (excited) student was (coding) in the library.") should return "AI"', () => {
  expect(detectAI("The (excited) student was (coding) in the library.")).toBe(
    "AI",
  );
});
