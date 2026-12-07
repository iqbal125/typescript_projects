/**
 * Question: Maximum Sum of Subarrays of Size K
 *
 * Explanation:
 * Maintain a fixed-size window sum. Add the incoming value, remove the value that falls out, and track the maximum.
 *
 * Time: O(n)
 * Space: O(1)
 */
function maximumSumSubarrayOfSizeK(nums, k) {
  let sum = 0,
    best = -Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    if (right >= k) sum -= nums[right - k];
    if (right >= k - 1) best = Math.max(best, sum);
  }
  return best === -Infinity ? 0 : best;
}

module.exports = maximumSumSubarrayOfSizeK;
