/**
 * Question: Generate Parentheses
 *
 * Explanation:
 * Build valid strings by adding open parentheses while available and close parentheses only when they do not exceed opens.
 *
 * Time: O(Cn * n), where Cn is the nth Catalan number
 * Space: O(n)
 */
function generateParenthesis(n) {
  const res = [];
  const backtrack = (cur, open, close) => {
    if (cur.length === 2 * n) {
      res.push(cur);
      return;
    }
    if (open < n) backtrack(cur + "(", open + 1, close);
    if (close < open) backtrack(cur + ")", open, close + 1);
  };
  backtrack("", 0, 0);
  return res;
}

module.exports = generateParenthesis;
