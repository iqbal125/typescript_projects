/**
 * Question: Jump Game
 *
 * Explanation:
 * Track the farthest reachable index. If the current index is beyond it, the end cannot be reached.
 *
 * Time: O(n)
 * Space: O(1)
 */
function canJump(nums) {
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
  }
  return true;
}

module.exports = canJump;
