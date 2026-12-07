/**
 * Question: Container With Most Water
 *
 * Explanation:
 * Start with the widest container and move the shorter wall inward because it limits the area.
 *
 * Time: O(n)
 * Space: O(1)
 */
function maxArea(height) {
  let left = 0,
    right = height.length - 1,
    best = 0;
  while (left < right) {
    best = Math.max(
      best,
      (right - left) * Math.min(height[left], height[right]),
    );
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}

module.exports = maxArea;
