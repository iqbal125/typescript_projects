/**
 * Question: Gas Station
 *
 * Explanation:
 * If total gas is below total cost no answer exists. Reset the candidate start whenever the running tank goes negative.
 *
 * Time: O(n)
 * Space: O(1)
 */
function canCompleteCircuit(gas, cost) {
  let total = 0,
    tank = 0,
    start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }
  return total >= 0 ? start : -1;
}

module.exports = canCompleteCircuit;
