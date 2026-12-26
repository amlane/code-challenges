const generateSnowflake = require("../generateSnowflake.js");

test(`generateSnowflake("* \n *\n* ") should return "*  *\n ** \n*  *"`, () => {
  expect(generateSnowflake("* \n *\n* ")).toBe("*  *\n ** \n*  *");
});

test(`generateSnowflake("X=~") should return "X=~~=X"`, () => {
  expect(generateSnowflake("X=~")).toBe("X=~~=X");
});

test(`generateSnowflake(" X  \n  v \nX--=\n  ^ \n X  ") should return " X    X \n  v  v  \nX--==--X\n  ^  ^  \n X    X "`, () => {
  expect(generateSnowflake(" X  \n  v \nX--=\n  ^ \n X  ")).toBe(
    " X    X \n  v  v  \nX--==--X\n  ^  ^  \n X    X ",
  );
});

test(`generateSnowflake("*   *\n * * \n* * *\n * * \n*   *") should return "*   **   *\n * *  * * \n* * ** * *\n * *  * * \n*   **   *"`, () => {
  expect(generateSnowflake("*   *\n * * \n* * *\n * * \n*   *")).toBe(
    "*   **   *\n * *  * * \n* * ** * *\n * *  * * \n*   **   *",
  );
});

test(`generateSnowflake("*  -\n * -\n*  -") should return "*  --  *\n * -- * \n*  --  *"`, () => {
  expect(generateSnowflake("*  -\n * -\n*  -")).toBe(
    "*  --  *\n * -- * \n*  --  *",
  );
});
