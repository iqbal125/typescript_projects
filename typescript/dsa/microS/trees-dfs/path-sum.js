/**
 * Question: Path Sum
 *
 * Explanation:
 * Subtract node values while moving down the tree. A root-to-leaf path is valid when the leaf equals the remaining sum.
 *
 * Time: O(n)
 * Space: O(h)
 */
function hasPathSum(root, targetSum) {
  if (!root) return false;
  if (!root.left && !root.right) return root.val === targetSum;
  return (
    hasPathSum(root.left, targetSum - root.val) ||
    hasPathSum(root.right, targetSum - root.val)
  );
}

module.exports = hasPathSum;
