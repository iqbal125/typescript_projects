/**
 * Question: Path Sum II
 *
 * Explanation:
 * Backtrack from root to leaf, keeping the current path and remaining sum. Copy the path when a leaf completes the target.
 *
 * Time: O(n * h) in the worst case because paths are copied
 * Space: O(h)
 */
function pathSum(root, targetSum) {
  const res = [],
    path = [];
  const dfs = (node, rem) => {
    if (!node) return;
    path.push(node.val);
    rem -= node.val;
    if (!node.left && !node.right && rem === 0) res.push(path.slice());
    else {
      dfs(node.left, rem);
      dfs(node.right, rem);
    }
    path.pop();
  };
  dfs(root, targetSum);
  return res;
}

module.exports = pathSum;
