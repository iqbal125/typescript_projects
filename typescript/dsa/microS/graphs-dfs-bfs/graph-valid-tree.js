/**
 * Question: Graph Valid Tree
 *
 * Explanation:
 * A tree has exactly n - 1 edges and is connected. Build adjacency and DFS from node 0 to confirm all nodes are reached.
 *
 * Time: O(n + e)
 * Space: O(n + e)
 */
function validTree(n, edges) {
  if (edges.length !== n - 1) return false;
  const g = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    g[a].push(b);
    g[b].push(a);
  }
  const seen = new Set([0]),
    stack = [0];
  while (stack.length) {
    const node = stack.pop();
    for (const next of g[node])
      if (!seen.has(next)) {
        seen.add(next);
        stack.push(next);
      }
  }
  return seen.size === n;
}

module.exports = validTree;
