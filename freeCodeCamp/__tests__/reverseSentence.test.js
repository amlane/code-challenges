const reverseSentence = require("../reverseSentence.js");

test('reverseSentence("world hello") should return "hello world"', () => {
  expect(reverseSentence("world hello")).toBe("hello world");
});

test('reverseSentence("push commit git") should return "git commit push"', () => {
  expect(reverseSentence("push commit git")).toBe("git commit push");
});

test('reverseSentence("npm  install   apt    sudo") should return "sudo apt install npm"', () => {
  expect(reverseSentence("npm  install   apt    sudo")).toBe(
    "sudo apt install npm",
  );
});

test('reverseSentence("import    default   function  export") should return "export function default import"', () => {
  expect(reverseSentence("import    default   function  export")).toBe(
    "export function default import",
  );
});
