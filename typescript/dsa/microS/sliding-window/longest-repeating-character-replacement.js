/**
 * Question: Longest Repeating Character Replacement
 *
 * Explanation:
 * Track character counts in a window. The window is valid when its length minus the most frequent character count is at most k.
 *
 * Time: O(n)
 * Space: O(1)
 */
function characterReplacement(s, k) {
  const count = new Map();
  let left = 0,
    maxFreq = 0,
    best = 0;
  for (let right = 0; right < s.length; right++) {
    count.set(s[right], (count.get(s[right]) || 0) + 1);
    maxFreq = Math.max(maxFreq, count.get(s[right]));
    while (right - left + 1 - maxFreq > k) {
      count.set(s[left], count.get(s[left]) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = characterReplacement;
