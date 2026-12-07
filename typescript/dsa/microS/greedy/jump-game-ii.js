/**
 * Question: Jump Game II
 *
 * Explanation:
 * Scan the current jump range while tracking the farthest next range. Commit a jump when the current range ends.
 *
 * Time: O(n)
 * Space: O(1)
 */
function jump(nums) {
  let jumps = 0,
    end = 0,
    farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === end) {
      jumps++;
      end = farthest;
    }
  }
  return jumps;
}

module.exports = jump;
