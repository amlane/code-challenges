const parseImage = require("../parseImage.js");

test(`parseImage("![Cute cat](cat.png)") should return '<img src="cat.png" alt="Cute cat">'`, () => {
  expect(parseImage("![Cute cat](cat.png)")).toBe(
    '<img src="cat.png" alt="Cute cat">',
  );
});

test(`parseImage("![Rocket Ship](https://freecodecamp.org/cdn/rocket-ship.jpg)") should return '<img src="https://freecodecamp.org/cdn/rocket-ship.jpg" alt="Rocket Ship">'`, () => {
  expect(
    parseImage("![Rocket Ship](https://freecodecamp.org/cdn/rocket-ship.jpg)"),
  ).toBe(
    '<img src="https://freecodecamp.org/cdn/rocket-ship.jpg" alt="Rocket Ship">',
  );
});

test(`parseImage("![Cute cats!](https://freecodecamp.org/cats.jpeg)") should return '<img src="https://freecodecamp.org/cats.jpeg" alt="Cute cats!">'`, () => {
  expect(parseImage("![Cute cats!](https://freecodecamp.org/cats.jpeg)")).toBe(
    '<img src="https://freecodecamp.org/cats.jpeg" alt="Cute cats!">',
  );
});
