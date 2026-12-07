/**
 * Question: Longest Increasing Subsequence
 *
 * Explanation:
 * Maintain tails where each slot is the smallest possible tail for that subsequence length, using binary search to replace or extend.
 *
 * Time: O(n log n)
 * Space: O(n)
 */
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let left = 0,
      right = tails.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    tails[left] = num;
  }
  return tails.length;
}

module.exports = lengthOfLIS;
