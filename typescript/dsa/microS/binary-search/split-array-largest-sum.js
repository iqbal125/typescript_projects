/**
 * Question: Split Array Largest Sum
 *
 * Explanation:
 * Binary search the largest allowed subarray sum. Greedily count groups needed under that limit.
 *
 * Time: O(n log sum(nums))
 * Space: O(1)
 */
function splitArray(nums, k) {
  let left = Math.max(...nums),
    right = nums.reduce((a, b) => a + b, 0);
  const ok = (limit) => {
    let groups = 1,
      sum = 0;
    for (const num of nums) {
      if (sum + num > limit) {
        groups++;
        sum = 0;
      }
      sum += num;
    }
    return groups <= k;
  };
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (ok(mid)) right = mid;
    else left = mid + 1;
  }
  return left;
}

module.exports = splitArray;
