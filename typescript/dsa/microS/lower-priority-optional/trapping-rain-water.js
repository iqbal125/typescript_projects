/**
 * Question: Trapping Rain Water
 *
 * Explanation:
 * Use two pointers and track the best wall from each side. Move the lower side because it determines trapped water.
 *
 * Time: O(n)
 * Space: O(1)
 */
function trap(height) {
  let left = 0,
    right = height.length - 1,
    leftMax = 0,
    rightMax = 0,
    water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }
  return water;
}

module.exports = trap;
