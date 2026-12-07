/**
 * Question: Triangle Numbers
 *
 * Write a function to count the number of triplets in an integer array `nums`
 * that could form the sides of a triangle.
 *
 * A triplet (i, j, k) is valid when:
 * - i != j, i != k, and j != k
 * - nums[i] + nums[j] > nums[k]
 * - nums[i] + nums[k] > nums[j]
 * - nums[j] + nums[k] > nums[i]
 *
 * Constraints:
 * - 1 <= nums.length <= 1000
 * - 0 <= nums[i] <= 1000
 *
 * Examples:
 *
 * Example 1:
 * nums = [2, 2, 3, 4]
 * output = 3
 * Valid triplets: (2, 3, 4), (2, 3, 4), (2, 2, 3)
 *
 * Example 2:
 * nums = [4, 2, 3, 4]
 * output = 4
 *
 * Pattern: Sort + two pointers
 * Time: O(n^2)
 * Space: O(1) extra, excluding sort
 */

// sort nums
// fix the largest side (right pointer), then use left/right to count valid pairs
// if nums[left] + nums[right] > nums[k], all pairs from left..right-1 also work with right
// then add to the count right - left 
// set the last decrement index to i > 1 to account for left and right

function triangleNumber(nums) {
    nums.sort((a, b) => a - b)
    const lastIndex = nums.length - 1
    let count = 0

    for (let i = lastIndex; i > 1; i--) {
        let left = 0
        let right = i - 1

        while (left < right) {
            if (nums[left] + nums[right] > nums[i]) {
                count += right - left
                right--
            } else {
                left++
            }
        }
    }

    return count
}

const test1 = triangleNumber([2, 2, 3, 4]);
console.log(test1);

const test2 = triangleNumber([4, 2, 3, 4]);
console.log(test2);

module.exports = triangleNumber;
