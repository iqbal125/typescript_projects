/**
 * Question: Daily Temperatures
 *
 * Explanation:
 * Keep a decreasing stack of unresolved day indexes. Warmer days pop colder indexes and fill their wait time.
 *
 * Time: O(n)
 * Space: O(n)
 */
function dailyTemperatures(temperatures) {
  const ans = Array(temperatures.length).fill(0),
    stack = [];
  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}

module.exports = dailyTemperatures;
