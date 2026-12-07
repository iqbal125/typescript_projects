/**
 * Question: Course Schedule
 *
 * Explanation:
 * Use topological sort with indegrees. All courses can finish only if BFS removes every node.
 *
 * Time: O(numCourses + prerequisites)
 * Space: O(numCourses + prerequisites)
 */
function canFinish(numCourses, prerequisites) {
  const g = Array.from({ length: numCourses }, () => []),
    ind = Array(numCourses).fill(0);
  for (const [c, p] of prerequisites) {
    g[p].push(c);
    ind[c]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (ind[i] === 0) q.push(i);
  let done = 0;
  for (let head = 0; head < q.length; head++) {
    const c = q[head];
    done++;
    for (const next of g[c]) if (--ind[next] === 0) q.push(next);
  }
  return done === numCourses;
}

module.exports = canFinish;
