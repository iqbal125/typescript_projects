/**
 * Question: Best Time to Buy and Sell Stock
 *
 * Explanation:
 * Track the lowest price seen so far. Selling today gives a candidate profit against that minimum.
 *
 * Time: O(n)
 * Space: O(1)
 */
function maxProfit(prices) {
  let minPrice = Infinity,
    best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }
  return best;
}

module.exports = maxProfit;
