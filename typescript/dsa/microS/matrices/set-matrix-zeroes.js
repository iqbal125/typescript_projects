/**
 * Question: Set Matrix Zeroes
 *
 * Explanation:
 * Use the first row and first column as markers, while separately remembering whether they originally needed zeroing.
 *
 * Time: O(mn)
 * Space: O(1)
 */
function setZeroes(matrix) {
  const rows = matrix.length,
    cols = matrix[0].length;
  let firstRow = false,
    firstCol = false;
  for (let c = 0; c < cols; c++) if (matrix[0][c] === 0) firstRow = true;
  for (let r = 0; r < rows; r++) if (matrix[r][0] === 0) firstCol = true;
  for (let r = 1; r < rows; r++)
    for (let c = 1; c < cols; c++)
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
  for (let r = 1; r < rows; r++)
    for (let c = 1; c < cols; c++)
      if (matrix[r][0] === 0 || matrix[0][c] === 0) matrix[r][c] = 0;
  if (firstRow) for (let c = 0; c < cols; c++) matrix[0][c] = 0;
  if (firstCol) for (let r = 0; r < rows; r++) matrix[r][0] = 0;
  return matrix;
}

module.exports = setZeroes;
