/**
 * Question: Minimum Shipping Capacity
 *
 * Explanation:
 * Binary search capacity from max weight to total weight. Simulate loading in order to test each capacity.
 *
 * Time: O(n log sum(weights))
 * Space: O(1)
 */
function shipWithinDays(weights, days) {
  let left = Math.max(...weights),
    right = weights.reduce((a, b) => a + b, 0);
  const ok = (cap) => {
    let used = 1,
      load = 0;
    for (const w of weights) {
      if (load + w > cap) {
        used++;
        load = 0;
      }
      load += w;
    }
    return used <= days;
  };
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (ok(mid)) right = mid;
    else left = mid + 1;
  }
  return left;
}

module.exports = shipWithinDays;
