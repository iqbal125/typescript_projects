/**
 * Question: Word Search
 *
 * Explanation:
 * Backtrack from each cell and temporarily mark visited cells so a path cannot reuse the same cell.
 *
 * Time: O(mn * 4^L), where L is word length
 * Space: O(L)
 */
function exist(board, word) {
  const rows = board.length,
    cols = board[0].length;
  const dfs = (r, c, i) => {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r === rows || c === cols || board[r][c] !== word[i])
      return false;
    const saved = board[r][c];
    board[r][c] = "#";
    const found =
      dfs(r + 1, c, i + 1) ||
      dfs(r - 1, c, i + 1) ||
      dfs(r, c + 1, i + 1) ||
      dfs(r, c - 1, i + 1);
    board[r][c] = saved;
    return found;
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (dfs(r, c, 0)) return true;
  return false;
}

module.exports = exist;
