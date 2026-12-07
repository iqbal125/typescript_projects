/**
 * Question: Clone Graph
 *
 * Explanation:
 * Use DFS with a map from original nodes to cloned nodes so cycles and shared neighbors are handled correctly.
 *
 * Time: O(V + E)
 * Space: O(V)
 */
function cloneGraph(node) {
  if (!node) return null;
  const clones = new Map();
  const dfs = (cur) => {
    if (clones.has(cur)) return clones.get(cur);
    const copy = { val: cur.val, neighbors: [] };
    clones.set(cur, copy);
    copy.neighbors = cur.neighbors.map(dfs);
    return copy;
  };
  return dfs(node);
}

module.exports = cloneGraph;
