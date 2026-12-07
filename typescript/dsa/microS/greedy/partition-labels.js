/**
 * Question: Partition Labels
 *
 * Explanation:
 * Record last occurrences. Expand the current partition until the scan reaches the farthest last occurrence required inside it.
 *
 * Time: O(n)
 * Space: O(1)
 */
function partitionLabels(s) {
  const last = new Map();
  for (let i = 0; i < s.length; i++) last.set(s[i], i);
  const res = [];
  let start = 0,
    end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last.get(s[i]));
    if (i === end) {
      res.push(end - start + 1);
      start = i + 1;
    }
  }
  return res;
}

module.exports = partitionLabels;
