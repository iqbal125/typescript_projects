/**
 * Question: Can Attend Meetings
 *
 * Explanation:
 * Sort meetings by start time. If any meeting starts before the previous meeting ends, there is a conflict.
 *
 * Time: O(n log n)
 * Space: O(1)
 */
function canAttendMeetings(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < intervals[i - 1][1]) return false;
  }
  return true;
}

module.exports = canAttendMeetings;
