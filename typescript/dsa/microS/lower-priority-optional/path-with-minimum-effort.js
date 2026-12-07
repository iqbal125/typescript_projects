/**
 * Question: Path With Minimum Effort
 *
 * Explanation:
 * Binary search the allowed effort and BFS/DFS to test whether the destination is reachable using only edges within that limit.
 *
 * Time: O(mn log W), where W is the height range
 * Space: O(mn)
 */
function minimumEffortPath(heights) {
  const rows = heights.length,
    cols = heights[0].length,
    dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
  const ok = (limit) => {
    const seen = Array.from({ length: rows }, () => Array(cols).fill(false)),
      stack = [[0, 0]];
    seen[0][0] = true;
    while (stack.length) {
      const [r, c] = stack.pop();
      if (r === rows - 1 && c === cols - 1) return true;
      for (const [dr, dc] of dirs) {
        const nr = r + dr,
          nc = c + dc;
        if (nr < 0 || nc < 0 || nr === rows || nc === cols || seen[nr][nc])
          continue;
        if (Math.abs(heights[nr][nc] - heights[r][c]) <= limit) {
          seen[nr][nc] = true;
          stack.push([nr, nc]);
        }
      }
    }
    return false;
  };
  let left = 0,
    right = 1000000;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (ok(mid)) right = mid;
    else left = mid + 1;
  }
  return left;
}

module.exports = minimumEffortPath;
