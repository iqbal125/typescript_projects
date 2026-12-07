/**
 * Question: Validate Binary Search Tree
 *
 * Explanation:
 * DFS with lower and upper bounds. Each node must be strictly inside the range inherited from ancestors.
 *
 * Time: O(n)
 * Space: O(h)
 */
function isValidBST(root) {
  const dfs = (node, low, high) =>
    !node
      ? true
      : node.val > low &&
        node.val < high &&
        dfs(node.left, low, node.val) &&
        dfs(node.right, node.val, high);
  return dfs(root, -Infinity, Infinity);
}

module.exports = isValidBST;
