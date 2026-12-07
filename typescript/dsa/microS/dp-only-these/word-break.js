/**
 * Question: Word Break
 *
 * Explanation:
 * Let dp[i] mean the prefix ending at i can be segmented. Try each previous split and check the suffix in the dictionary.
 *
 * Time: O(n^2 * substring cost)
 * Space: O(n + dictionary size)
 */
function wordBreak(s, wordDict) {
  const words = new Set(wordDict),
    dp = Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let end = 1; end <= s.length; end++)
    for (let start = 0; start < end; start++)
      if (dp[start] && words.has(s.slice(start, end))) {
        dp[end] = true;
        break;
      }
  return dp[s.length];
}

module.exports = wordBreak;
