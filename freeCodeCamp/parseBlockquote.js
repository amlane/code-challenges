/*
Markdown Blockquote Parser
Given a string that includes a blockquote in Markdown, return the equivalent HTML string.

A blockquote in Markdown is any line that:

Starts with zero or more spaces
Followed by a greater-than sign (>)
Then, one or more spaces
And finally, the blockquote text.
Return the blockquote text surrounded by opening and closing HTML blockquote tags.

For example, given "> This is a quote", return <blockquote>This is a quote</blockquote>.

Note: The console may not display HTML tags in strings when logging messages. Check the browser console to see logs with tags included.

Tests:
parseBlockquote("> This is a quote") should return "<blockquote>This is a quote</blockquote>".
parseBlockquote(" > This is also a quote") should return "<blockquote>This is also a quote</blockquote>".
parseBlockquote("  >    So  Is  This") should return "<blockquote>So  Is  This</blockquote>".
parseBlockquote("This > is Not a quote. It's just a tribute.") should return "Invalid Format".
parseBlockquote("") should return "Invalid Format".
*/

/*
Reflection:
When I first pulled up this code challenge, I was a bit surprised... tbh I was disappointed. Then I remembered my time working at a coding bootcamp and how frustrated the students would be when they got an assignment with an ambiguous spec. Those sweet summer children... 

A lot of time when we are presented with a problem to solve, the happy path is the only part of the problem being presented. It's up to us an engineers to think of the places where our code will fail, break or not get the input expected. 
*/

function parseBlockquote(markdown) {
  if (typeof markdown !== "string")
    throw new TypeError(
      `parseBlockquote expects input to be string. Received: ${markdown}, typeof ${markdown}`,
    );
  markdown = markdown.trim();

  return markdown.length && markdown[0] === ">"
    ? `<blockquote>${markdown.slice(1).trim()}</blockquote>`
    : "Invalid Format";
}

module.exports = parseBlockquote;
