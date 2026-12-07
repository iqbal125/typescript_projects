/**
 * Question: Find K Closest Elements
 *
 * Explanation:
 * Binary search the left boundary of the best length-k window by comparing distances on both edges.
 *
 * Time: O(log(n - k) + k)
 * Space: O(k)
 */
function findClosestElements(arr, k, x) {
  let left = 0,
    right = arr.length - k;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (x - arr[mid] > arr[mid + k] - x) left = mid + 1;
    else right = mid;
  }
  return arr.slice(left, left + k);
}

module.exports = findClosestElements;
