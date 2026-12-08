const compressString = require("../compressString.js");

test('compressString("no yes yes yes please") should return "no yes(3) please"', () => {
  expect(compressString("no yes yes yes please")).toBe("no yes(3) please");
});

test('compressString("no no no yes yes yes no no yes yes yes ok") should return "no(3) yes(3) no(2) yes(3) ok"', () => {
  expect(compressString("no no no yes yes yes no no yes yes yes ok")).toBe(
    "no(3) yes(3) no(2) yes(3) ok",
  );
});

test('compressString("yes yes yes please") should return "yes(3) please"', () => {
  expect(compressString("yes yes yes please")).toBe("yes(3) please");
});

test('compressString("I have have have apples") should return "I have(3) apples"', () => {
  expect(compressString("I have have have apples")).toBe("I have(3) apples");
});

test('compressString("one one three and to the the the the") should return "one(2) three and to the(4)"', () => {
  expect(compressString("one one three and to the the the the")).toBe(
    "one(2) three and to the(4)",
  );
});

test('compressString("route route route route route route tee tee tee tee tee tee") should return "route(6) tee(6)"', () => {
  expect(
    compressString(
      "route route route route route route tee tee tee tee tee tee",
    ),
  ).toBe("route(6) tee(6)");
});
