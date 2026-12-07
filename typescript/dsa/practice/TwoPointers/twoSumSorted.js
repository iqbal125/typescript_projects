/**
 * Question: Two Sum II - Input Array Is Sorted
 *
 * Given a 1-indexed array of integers `numbers` that is already sorted in
 * non-decreasing order, find two numbers such that they add up to `target`.
 *
 * Return the indices of the two numbers as `[index1, index2]`.
 *
 * Constraints:
 * - You must use only constant extra space.
 * - There is exactly one solution.
 * - You may not use the same element twice.
 *
 * Examples:
 *
 * Example 1:
 * numbers = [2, 7, 11, 15], target = 9
 * output = [1, 2]
 *
 * Example 2:
 * numbers = [2, 3, 4], target = 6
 * output = [1, 3]
 *
 * Example 3:
 * numbers = [-1, 0], target = -1
 * output = [1, 2]
 *
 * Example 4:
 * numbers = [1, 2, 3, 4, 4, 9], target = 8
 * output = [4, 5]
 *
 * Pattern: Two pointers
 * Time: O(n)
 * Space: O(1)
 */
function twoSum(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const currentSum = numbers[left] + numbers[right]

    if (currentSum == target) {
      return [left + 1, right + 1]
    } else if (currentSum < target) {
      left++
    } else {
      right--
    }
  }
}

const test1 = twoSum([2, 7, 11, 15], 9);
console.log(test1);

const test2 = twoSum([2, 3, 4], 6);
console.log(test2);

const test3 = twoSum([-1, 0], -1);
console.log(test3);

module.exports = twoSum;
