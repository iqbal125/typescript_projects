/**
 * Question: Longest Valid Parentheses
 *
 * Explanation:
 * Use a stack of indexes with -1 as the base. Matching closes compute valid lengths from the current stack top.
 *
 * Time: O(n)
 * Space: O(n)
 */
function longestValidParentheses(s) {
  const stack = [-1];
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") stack.push(i);
    else {
      stack.pop();
      if (!stack.length) stack.push(i);
      else best = Math.max(best, i - stack[stack.length - 1]);
    }
  }
  return best;
}

module.exports = longestValidParentheses;
