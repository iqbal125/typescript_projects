/**
 * Question: Koko Eating Bananas
 *
 * Explanation:
 * Binary search the eating speed. A speed works if the sum of ceil(pile / speed) is at most h.
 *
 * Time: O(n log m), where m is the largest pile
 * Space: O(1)
 */
function minEatingSpeed(piles, h) {
  let left = 1,
    right = Math.max(...piles);
  while (left < right) {
    const mid = Math.floor((left + right) / 2),
      hours = piles.reduce((sum, p) => sum + Math.ceil(p / mid), 0);
    if (hours <= h) right = mid;
    else left = mid + 1;
  }
  return left;
}

module.exports = minEatingSpeed;
