/**
 * Question: Maximum Depth of Binary Tree
 *
 * Explanation:
 * Use DFS. A null node has depth 0; a real node is 1 plus the deeper child depth.
 *
 * Time: O(n)
 * Space: O(h)
 */
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

module.exports = maxDepth;
