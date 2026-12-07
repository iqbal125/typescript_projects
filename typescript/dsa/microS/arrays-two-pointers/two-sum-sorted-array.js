/**
 * Question: Two Sum (Sorted Array)
 *
 * Explanation:
 * Use pointers at both ends of the sorted array. Move left when the sum is too small and right when too large.
 *
 * Time: O(n)
 * Space: O(1)
 */
function twoSum(numbers, target) {
  let left = 0,
    right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return [];
}

module.exports = twoSum;
