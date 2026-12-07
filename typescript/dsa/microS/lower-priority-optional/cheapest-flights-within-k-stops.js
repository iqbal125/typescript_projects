/**
 * Question: Cheapest Flights Within K Stops
 *
 * Explanation:
 * Use Bellman-Ford relaxation for k + 1 edges, copying distances each round so one round adds only one flight.
 *
 * Time: O(k * flights)
 * Space: O(n)
 */
function findCheapestPrice(n, flights, src, dst, k) {
  let prices = Array(n).fill(Infinity);
  prices[src] = 0;
  for (let stops = 0; stops <= k; stops++) {
    const next = prices.slice();
    for (const [from, to, price] of flights) {
      if (prices[from] !== Infinity)
        next[to] = Math.min(next[to], prices[from] + price);
    }
    prices = next;
  }
  return prices[dst] === Infinity ? -1 : prices[dst];
}

module.exports = findCheapestPrice;
