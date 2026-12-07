/**
 * Question: Valid Parentheses
 *
 * Explanation:
 * Push opening brackets onto a stack. Each closing bracket must match and pop the current top.
 *
 * Time: O(n)
 * Space: O(n)
 */
function isValid(s) {
  const pairs = new Map([
      [")", "("],
      ["]", "["],
      ["}", "{"],
    ]),
    stack = [];
  for (const ch of s) {
    if (!pairs.has(ch)) stack.push(ch);
    else if (stack.pop() !== pairs.get(ch)) return false;
  }
  return stack.length === 0;
}

module.exports = isValid;
