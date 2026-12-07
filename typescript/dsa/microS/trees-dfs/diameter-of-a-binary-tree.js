/**
 * Question: Diameter of a Binary Tree
 *
 * Explanation:
 * DFS returns subtree height while updating the best path through each node as left height plus right height.
 *
 * Time: O(n)
 * Space: O(h)
 */
function diameterOfBinaryTree(root) {
  let best = 0;
  const height = (node) => {
    if (!node) return 0;
    const left = height(node.left),
      right = height(node.right);
    best = Math.max(best, left + right);
    return 1 + Math.max(left, right);
  };
  height(root);
  return best;
}

module.exports = diameterOfBinaryTree;
