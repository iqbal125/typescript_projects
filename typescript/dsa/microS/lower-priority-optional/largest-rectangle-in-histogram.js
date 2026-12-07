/**
 * Question: Largest Rectangle in Histogram
 *
 * Explanation:
 * Use a monotonic increasing stack. When a shorter bar appears, pop taller bars and compute their maximal rectangles.
 *
 * Time: O(n)
 * Space: O(n)
 */
function largestRectangleArea(heights) {
  const stack = [];
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const cur = i === heights.length ? 0 : heights[i];
    while (stack.length && cur < heights[stack[stack.length - 1]]) {
      const h = heights[stack.pop()],
        left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, h * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
}

module.exports = largestRectangleArea;
