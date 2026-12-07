/**
 * Question: Flood Fill
 *
 * Explanation:
 * DFS from the starting pixel and recolor only cells matching the original color. Stop at borders or different colors.
 *
 * Time: O(mn)
 * Space: O(mn) in the worst case
 */
function floodFill(image, sr, sc, color) {
  const original = image[sr][sc];
  if (original === color) return image;
  const rows = image.length,
    cols = image[0].length;
  const dfs = (r, c) => {
    if (r < 0 || c < 0 || r === rows || c === cols || image[r][c] !== original)
      return;
    image[r][c] = color;
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  };
  dfs(sr, sc);
  return image;
}

module.exports = floodFill;
