/**
 * Question: Paint House
 *
 * Explanation:
 * Keep rolling minimum costs for painting through the current house. Each color adds the cheaper previous different color.
 *
 * Time: O(n)
 * Space: O(1)
 */
function minCost(costs) {
  if (!costs.length) return 0;
  let [red, blue, green] = costs[0];
  for (let i = 1; i < costs.length; i++) {
    const [r, b, g] = costs[i],
      nr = r + Math.min(blue, green),
      nb = b + Math.min(red, green),
      ng = g + Math.min(red, blue);
    red = nr;
    blue = nb;
    green = ng;
  }
  return Math.min(red, blue, green);
}

module.exports = minCost;
