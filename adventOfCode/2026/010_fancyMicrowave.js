/*
--- Part Two ---
Sometimes, when their code is compiling, the Elves have time for more than three button presses. They'd like to know every number they can make using the buttons on the fancy microwave.

Of course, even fancy microwaves have limits, regardless of what the fancy salespeople want you to believe. In this case, the fancy microwave's screen can only display at most four digits. As a safety feature, if a button would cause the value displayed by the screen to exceed four digits, that button instead does nothing.

So, if the displayed value were 4096, pushing [*2] would change the value to 8192. However, pushing [*2] while the screen shows 8192 would have no effect, leaving the displayed value as 8192.

Consider the above example again. Starting from 0, you could obtain many different numbers with any number of button presses. The sum of every distinct number you could obtain is 35332647.

What is the sum of every number reachable in any number of button presses?
*/

/*
The only thing that matters is the current display value, not how you got there. Once you've seen a value, everything reachable from it is already accounted for, so you never need to revisit it. That turns the problem into graph exploration (BFS):

Each reachable number is a node.
Each button is an edge from one number to another.
Start at 0 and keep exploring until no new numbers show up.
*/

function buttonBFS(instructions) {
  const buttons = instructions.split(" ");
  let seen = new Set([0]);
  let queue = [0];

  for (let i = 0; i < queue.length; i++) {
    let head = queue[i];
    for (const b of buttons) {
      let result = applyPress(head, b);
      if (result > 9999) continue;
      if (!seen.has(result)) {
        seen.add(result);
        queue.push(result);
      }
    }
  }

  return [...seen].reduce((acc, cur) => acc + cur, 0);
}

// utility functions

function extractNum(n) {
  return Number(n.replace(/[^0-9]/g, ""));
}

function extractNums(n) {
  return n.replace(/[\[\]]/g, "").split("->");
}

function octalRep(n) {
  let result = [];
  while (n !== 0) {
    result.push(n % 8);
    n = Math.floor(n / 8);
  }
  return Number(result.reverse().join(""));
}

function applyPress(val, b) {
  if (b === "[oct]") return octalRep(val);
  if (b === "[bksp]") return Math.floor(val / 10);
  if (b.indexOf("*") !== -1) return val * extractNum(b);
  if (b.indexOf("/") !== -1) return Math.floor(val / extractNum(b));
  if (b.indexOf(">") !== -1) {
    const [num1, num2] = extractNums(b);
    return Number(val.toString().replaceAll(num1, num2));
  }
  return Number(val.toString() + extractNum(b));
}

var test = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

var input = `[*7] [*8] [bksp] [0->1] [1->9] [oct] [8] [/2] [9]`;

console.log(buttonBFS(input));
