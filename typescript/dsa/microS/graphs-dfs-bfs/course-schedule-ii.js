/**
 * Question: Course Schedule II
 *
 * Explanation:
 * Run topological sort with indegrees. The BFS order is valid only if it includes every course.
 *
 * Time: O(numCourses + prerequisites)
 * Space: O(numCourses + prerequisites)
 */
function findOrder(numCourses, prerequisites) {
  const g = Array.from({ length: numCourses }, () => []),
    ind = Array(numCourses).fill(0);
  for (const [c, p] of prerequisites) {
    g[p].push(c);
    ind[c]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (ind[i] === 0) q.push(i);
  const order = [];
  for (let head = 0; head < q.length; head++) {
    const c = q[head];
    order.push(c);
    for (const next of g[c]) if (--ind[next] === 0) q.push(next);
  }
  return order.length === numCourses ? order : [];
}

module.exports = findOrder;
