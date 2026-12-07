/**
 * Question: Decode Ways
 *
 * Explanation:
 * Use DP over string prefixes. A valid one-digit or two-digit decode contributes from the previous compatible state.
 *
 * Time: O(n)
 * Space: O(1)
 */
function numDecodings(s) {
  if (!s || s[0] === "0") return 0;
  let twoBack = 1,
    oneBack = 1;
  for (let i = 1; i < s.length; i++) {
    let cur = 0;
    if (s[i] !== "0") cur += oneBack;
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += twoBack;
    twoBack = oneBack;
    oneBack = cur;
  }
  return oneBack;
}

module.exports = numDecodings;
