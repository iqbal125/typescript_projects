/**
 * Question: Maximum Profit in Job Scheduling
 *
 * Explanation:
 * Sort jobs by end time. For each job, binary search the latest compatible previous job and choose take or skip.
 *
 * Time: O(n log n)
 * Space: O(n)
 */
function jobScheduling(startTime, endTime, profit) {
  const jobs = startTime
      .map((s, i) => [s, endTime[i], profit[i]])
      .sort((a, b) => a[1] - b[1]),
    ends = jobs.map((j) => j[1]),
    dp = Array(jobs.length + 1).fill(0);
  for (let i = 1; i <= jobs.length; i++) {
    const [start, , gain] = jobs[i - 1];
    let left = 0,
      right = i - 1;
    while (left < right) {
      const mid = Math.ceil((left + right) / 2);
      if (ends[mid - 1] <= start) left = mid;
      else right = mid - 1;
    }
    dp[i] = Math.max(dp[i - 1], dp[left] + gain);
  }
  return dp[jobs.length];
}

module.exports = jobScheduling;
