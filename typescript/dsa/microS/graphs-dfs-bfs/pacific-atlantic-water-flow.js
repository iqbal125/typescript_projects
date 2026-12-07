/**
 * Question: Pacific Atlantic Water Flow
 *
 * Explanation:
 * Reverse the flow by starting from each ocean border and moving to equal-or-higher cells. Cells reached by both searches are answers.
 *
 * Time: O(mn)
 * Space: O(mn)
 */
function pacificAtlantic(heights) {
  if (!heights.length) return [];
  const rows = heights.length,
    cols = heights[0].length,
    p = Array.from({ length: rows }, () => Array(cols).fill(false)),
    a = Array.from({ length: rows }, () => Array(cols).fill(false));
  const dfs = (r, c, seen, prev) => {
    if (
      r < 0 ||
      c < 0 ||
      r === rows ||
      c === cols ||
      seen[r][c] ||
      heights[r][c] < prev
    )
      return;
    seen[r][c] = true;
    dfs(r + 1, c, seen, heights[r][c]);
    dfs(r - 1, c, seen, heights[r][c]);
    dfs(r, c + 1, seen, heights[r][c]);
    dfs(r, c - 1, seen, heights[r][c]);
  };
  for (let r = 0; r < rows; r++) {
    dfs(r, 0, p, -Infinity);
    dfs(r, cols - 1, a, -Infinity);
  }
  for (let c = 0; c < cols; c++) {
    dfs(0, c, p, -Infinity);
    dfs(rows - 1, c, a, -Infinity);
  }
  const res = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (p[r][c] && a[r][c]) res.push([r, c]);
  return res;
}

module.exports = pacificAtlantic;
