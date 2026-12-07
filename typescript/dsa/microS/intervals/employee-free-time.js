/**
 * Question: Employee Free Time
 *
 * Explanation:
 * Flatten and sort all busy intervals. Any gap between the running latest end and the next start is shared free time.
 *
 * Time: O(n log n)
 * Space: O(n)
 */
function employeeFreeTime(schedule) {
  const intervals = schedule.flat().sort((a, b) => a.start - b.start),
    free = [];
  if (!intervals.length) return free;
  let end = intervals[0].end;
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i].start > end)
      free.push({ start: end, end: intervals[i].start });
    end = Math.max(end, intervals[i].end);
  }
  return free;
}

module.exports = employeeFreeTime;
