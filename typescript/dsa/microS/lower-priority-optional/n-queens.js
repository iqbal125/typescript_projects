/**
 * Question: N-Queens
 *
 * Explanation:
 * Place queens row by row while tracking used columns and diagonals. Convert valid column positions into boards.
 *
 * Time: O(n!)
 * Space: O(n)
 */
function solveNQueens(n) {
  const res = [],
    queens = [],
    cols = new Set(),
    d1 = new Set(),
    d2 = new Set();
  const board = () =>
    queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - c - 1));
  const backtrack = (row) => {
    if (row === n) {
      res.push(board());
      return;
    }
    for (let col = 0; col < n; col++) {
      const a = row - col,
        b = row + col;
      if (cols.has(col) || d1.has(a) || d2.has(b)) continue;
      queens.push(col);
      cols.add(col);
      d1.add(a);
      d2.add(b);
      backtrack(row + 1);
      queens.pop();
      cols.delete(col);
      d1.delete(a);
      d2.delete(b);
    }
  };
  backtrack(0);
  return res;
}

module.exports = solveNQueens;
