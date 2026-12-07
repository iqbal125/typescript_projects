/**
 * Question: Subarray Sum Equals K
 *
 * Explanation:
 * Track prefix sums and count earlier prefixes equal to currentSum - k. Each match forms a subarray ending here.
 *
 * Time: O(n)
 * Space: O(n)
 */
function subarraySum(nums, k) {
  const counts = new Map([[0, 1]]);
  let prefix = 0,
    res = 0;
  for (const num of nums) {
    prefix += num;
    res += counts.get(prefix - k) || 0;
    counts.set(prefix, (counts.get(prefix) || 0) + 1);
  }
  return res;
}

module.exports = subarraySum;
