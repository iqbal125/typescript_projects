/**
 * Question: Number of Islands
 *
 * Explanation:
 * Scan for land. Each time land is found, count an island and DFS to mark all connected land as water.
 *
 * Time: O(mn)
 * Space: O(mn) in the worst case
 */
function numIslands(grid) {
  if (!grid.length) return 0;
  let count = 0,
    rows = grid.length,
    cols = grid[0].length;
  const dfs = (r, c) => {
    if (r < 0 || c < 0 || r === rows || c === cols || grid[r][c] !== "1")
      return;
    grid[r][c] = "0";
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === "1") {
        count++;
        dfs(r, c);
      }
  return count;
}

module.exports = numIslands;
