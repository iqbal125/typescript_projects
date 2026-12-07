/**
 * Question: Longest Substring Without Repeating Characters
 *
 * Explanation:
 * Use a sliding window with a Set. Shrink from the left whenever the right character is already in the window.
 *
 * Time: O(n)
 * Space: O(min(n, charset))
 */
function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0,
    best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = lengthOfLongestSubstring;
