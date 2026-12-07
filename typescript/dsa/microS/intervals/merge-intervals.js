/**
 * Question: Merge Intervals
 *
 * Explanation:
 * Sort by start time and keep a merged result. Overlapping intervals extend the last merged interval.
 *
 * Time: O(n log n)
 * Space: O(n)
 */
function merge(intervals) {
  if (intervals.length <= 1) return intervals;
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0].slice()];
  for (let i = 1; i < intervals.length; i++) {
    const last = res[res.length - 1],
      cur = intervals[i];
    if (cur[0] <= last[1]) last[1] = Math.max(last[1], cur[1]);
    else res.push(cur.slice());
  }
  return res;
}

module.exports = merge;
