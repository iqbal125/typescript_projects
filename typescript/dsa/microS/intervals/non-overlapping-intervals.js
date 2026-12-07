/**
 * Question: Non-Overlapping Intervals
 *
 * Explanation:
 * Sort by end time and greedily keep intervals that finish earliest. Remove every interval that overlaps the last kept one.
 *
 * Time: O(n log n)
 * Space: O(1)
 */
function eraseOverlapIntervals(intervals) {
  if (!intervals.length) return 0;
  intervals.sort((a, b) => a[1] - b[1]);
  let end = intervals[0][1],
    removed = 0;
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < end) removed++;
    else end = intervals[i][1];
  }
  return removed;
}

module.exports = eraseOverlapIntervals;
