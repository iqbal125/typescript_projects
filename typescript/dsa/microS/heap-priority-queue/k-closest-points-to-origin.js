/**
 * Question: K Closest Points to Origin
 *
 * Explanation:
 * Sort points by squared distance from the origin and take the first k points.
 *
 * Time: O(n log n)
 * Space: O(n) for sorting, depending on implementation
 */
function kClosest(points, k) {
  return points
    .slice()
    .sort((a, b) => a[0] * a[0] + a[1] * a[1] - (b[0] * b[0] + b[1] * b[1]))
    .slice(0, k);
}

module.exports = kClosest;
