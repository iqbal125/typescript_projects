/**
 * Question: Rotting Oranges
 *
 * Explanation:
 * Start BFS from all rotten oranges. Each layer is one minute and rots adjacent fresh oranges.
 *
 * Time: O(mn)
 * Space: O(mn)
 */
function orangesRotting(grid) {
  const rows = grid.length,
    cols = grid[0].length,
    q = [];
  let fresh = 0;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) q.push([r, c]);
      if (grid[r][c] === 1) fresh++;
    }
  let minutes = 0,
    head = 0,
    dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
  while (head < q.length && fresh > 0) {
    const size = q.length - head;
    for (let i = 0; i < size; i++) {
      const [r, c] = q[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr,
          nc = c + dc;
        if (
          nr < 0 ||
          nc < 0 ||
          nr === rows ||
          nc === cols ||
          grid[nr][nc] !== 1
        )
          continue;
        grid[nr][nc] = 2;
        fresh--;
        q.push([nr, nc]);
      }
    }
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
}

module.exports = orangesRotting;
