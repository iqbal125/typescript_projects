/**
 * Question: Zigzag Level Order
 *
 * Explanation:
 * Run level-order BFS and fill each level left-to-right or right-to-left depending on the current direction.
 *
 * Time: O(n)
 * Space: O(n)
 */
function zigzagLevelOrder(root) {
  if (!root) return [];
  const res = [],
    q = [root];
  let leftToRight = true;
  for (let head = 0; head < q.length; ) {
    const size = q.length - head,
      level = Array(size);
    for (let i = 0; i < size; i++) {
      const node = q[head++],
        idx = leftToRight ? i : size - 1 - i;
      level[idx] = node.val;
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    res.push(level);
    leftToRight = !leftToRight;
  }
  return res;
}

module.exports = zigzagLevelOrder;
