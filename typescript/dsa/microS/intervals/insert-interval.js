/**
 * Question: Insert Interval
 *
 * Explanation:
 * Append intervals before the new one, merge every overlap into the new interval, then append the rest.
 *
 * Time: O(n)
 * Space: O(n)
 */
function insert(intervals, newInterval) {
  const res = [];
  let i = 0;
  while (i < intervals.length && intervals[i][1] < newInterval[0])
    res.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  res.push(newInterval);
  while (i < intervals.length) res.push(intervals[i++]);
  return res;
}

module.exports = insert;
