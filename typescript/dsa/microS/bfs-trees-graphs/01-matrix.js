/**
 * Question: 01 Matrix
 *
 * Explanation:
 * Start BFS from all zero cells. The first time a cell is reached gives its shortest distance to a zero.
 *
 * Time: O(mn)
 * Space: O(mn)
 */
function updateMatrix(mat) {
  const rows = mat.length,
    cols = mat[0].length,
    dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity)),
    q = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (mat[r][c] === 0) {
        dist[r][c] = 0;
        q.push([r, c]);
      }
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  for (let head = 0; head < q.length; head++) {
    const [r, c] = q[head];
    for (const [dr, dc] of dirs) {
      const nr = r + dr,
        nc = c + dc;
      if (nr < 0 || nc < 0 || nr === rows || nc === cols) continue;
      if (dist[nr][nc] > dist[r][c] + 1) {
        dist[nr][nc] = dist[r][c] + 1;
        q.push([nr, nc]);
      }
    }
  }
  return dist;
}

module.exports = updateMatrix;
