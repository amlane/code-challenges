const sumDivisors = require('../sumDivisors.js');

test(`sumDivisors(6) should return 12`, () => {
    expect(sumDivisors(6)).toBe(12)
})

test(`sumDivisors(13) should return 14`, () => {
    expect(sumDivisors(13)).toBe(14)
})

test(`sumDivisors(28) should return 56`, () => {
    expect(sumDivisors(28)).toBe(56)
})

test(`sumDivisors(84) should return 224`, () => {
    expect(sumDivisors(84)).toBe(224)
})

test(`sumDivisors(549) should return 806`, () => {
    expect(sumDivisors(549)).toBe(806)
})

test(`sumDivisors(9348) should return 23520`, () => {
    expect(sumDivisors(9348)).toBe(23520)
})
