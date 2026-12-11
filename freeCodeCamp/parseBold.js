/*
Markdown Bold Parser
Given a string that may include some bold text in Markdown, return the equivalent HTML string.

Bold text in Markdown is any text that starts and ends with two asterisks (**) or two underscores (__).
There cannot be any spaces between the text and the asterisks or underscores, but there can be spaces in the text itself.
Convert all bold occurrences to HTML b tags and return the string.
For example, given "**This is bold**", return "<b>This is bold</b>".

Note: The console may not display HTML tags in strings when logging messages. Check the browser console to see logs with tags included.

Tests:
parseBold("**This is bold**") should return "<b>This is bold</b>".
parseBold("__This is also bold__") should return "<b>This is also bold</b>".
parseBold("**This is not bold **") should return "**This is not bold **".
parseBold("__ This is also not bold__") should return "__ This is also not bold__".
parseBold("The **quick** brown fox __jumps__ over the **lazy** dog.") should return "The <b>quick</b> brown fox <b>jumps</b> over the <b>lazy</b> dog.".
*/

/*
(\*\*|__) captures the opening marker, either ** or __.
\S requires the first character inside to be non-whitespace.
(?:.*?\S)? optionally matches more text, as little as possible, as long as it ends on a non-whitespace character. Because the group is optional, single-character bold like **a** also works.
\1 requires the closing marker to be the same as the opening one, so **text__ won't match.
*/

function parseBold(markdown) {
  return markdown.replace(/(\*\*|__)(\S(?:.*?\S)?)\1/g, "<b>$2</b>");
}

module.exports = parseBold;
