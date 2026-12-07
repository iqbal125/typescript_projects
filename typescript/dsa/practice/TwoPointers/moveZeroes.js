/**
 * Question: Move Zeroes
 *
 * Given an integer array `nums`, move all `0`'s to the end of it while
 * maintaining the relative order of the non-zero elements.
 *
 * Note that you must do this in-place without making a copy of the array.
 *
 * Constraints:
 * - 1 <= nums.length <= 10^4
 * - -2^31 <= nums[i] <= 2^31 - 1
 *
 * Examples:
 *
 * Example 1:
 * nums = [0, 1, 0, 3, 12]
 * output = [1, 3, 12, 0, 0]
 *
 * Example 2:
 * nums = [0]
 * output = [0]
 *
 * Pattern: Two pointers
 * Time: O(n)
 * Space: O(1)
 */

// write pointer tracks where the next non-zero should go
// read pointer scans the array and swaps non-zeros forward

function moveZeroes(nums) {
    let insertNextNonZeroIdx = 0

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            //swap values
            let temp = nums[insertNextNonZeroIdx]
            nums[insertNextNonZeroIdx] = nums[i]
            nums[i] = temp

            insertNextNonZeroIdx++
        }
    }
}

const test1 = [0, 1, 0, 3, 12];
moveZeroes(test1);
console.log(test1);

const test2 = [0];
moveZeroes(test2);
console.log(test2);

module.exports = moveZeroes;
