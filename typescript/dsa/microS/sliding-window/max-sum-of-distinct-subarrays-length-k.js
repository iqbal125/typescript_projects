/**
 * Question: Max Sum of Distinct Subarrays Length K
 *
 * Explanation:
 * Maintain a size-k window with a frequency map. A candidate window is valid only when it contains k distinct values.
 *
 * Time: O(n)
 * Space: O(k)
 */
function maximumSubarraySum(nums, k) {
  const freq = new Map();
  let sum = 0,
    best = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    freq.set(nums[right], (freq.get(nums[right]) || 0) + 1);
    if (right >= k) {
      const out = nums[right - k];
      sum -= out;
      freq.set(out, freq.get(out) - 1);
      if (freq.get(out) === 0) freq.delete(out);
    }
    if (right >= k - 1 && freq.size === k) best = Math.max(best, sum);
  }
  return best;
}

module.exports = maximumSubarraySum;
