const emailChainCount = require("../emailChainCount.js");

test('emailChainCount("Re: Meeting Notes") should return 1', () => {
  expect(emailChainCount("Re: Meeting Notes")).toBe(1);
});

test('emailChainCount("Meeting Notes") should return 0', () => {
  expect(emailChainCount("Meeting Notes")).toBe(0);
});

test('emailChainCount("Re: re: RE: rE: Meeting Notes") should return 4', () => {
  expect(emailChainCount("Re: re: RE: rE: Meeting Notes")).toBe(4);
});

test('emailChainCount("Re: Fwd: Re: Fw: Re: Meeting Notes") should return 5', () => {
  expect(emailChainCount("Re: Fwd: Re: Fw: Re: Meeting Notes")).toBe(5);
});

test('emailChainCount("re:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary") should return 23', () => {
  expect(
    emailChainCount(
      "re:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary",
    ),
  ).toBe(23);
});
