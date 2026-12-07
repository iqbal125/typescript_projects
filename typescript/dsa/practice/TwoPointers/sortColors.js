/**
 * Question: Sort Colors
 *
 * Write a function to sort a given integer array `nums` in-place (and without
 * the built-in sort function), where the array contains n integers that are
 * either 0, 1, and 2 and represent the colors red, white, and blue. Arrange the
 * objects so that same-colored ones are adjacent, in the order of red, white,
 * and blue (0, 1, 2).
 *
 * Constraints:
 * - n == nums.length
 * - 1 <= n <= 300
 * - nums[i] is either 0, 1, or 2
 *
 * Examples:
 *
 * Example 1:
 * nums = [2, 0, 2, 1, 1, 0]
 * output = [0, 0, 1, 1, 2, 2]
 *
 * Example 2:
 * nums = [2, 0, 1]
 * output = [0, 1, 2]
 *
 * Pattern: Two pointers (Dutch National Flag)
 * Time: O(n)
 * Space: O(1)
 */

// three pointers: low (next 0), mid (current), high (next 2)
// swap 0 with low, swap 2 with high, advance mid on 1

// bucket sort. 
// have 3 pointers 
// left and i initied at 0, right at end. 
// right represents edge of 2's bucket. It holds the index to swap a 2 to. 
// left holds the idx of the of the 1 and 0 edge, it sits at start of 1 bucket and says where to swap the next 0 to. 
// if i is 1 do nothing iter i

function sortColors(nums) {
    // TODO
    let left = 0
    let i = 0
    let right = nums.length - 1

    while (i <= right) {
        if (nums[i] === 2) {
            [nums[i], nums[right]] = [nums[right], nums[i]]
            right--
        } else if (nums[i] === 0) {
            [nums[left], nums[i]] = [nums[i], nums[left]]
            left++
            i++
        } else {
            i++
        }
    }

    return nums

}

const test1 = [2, 0, 2, 1, 1, 0];
sortColors(test1);
console.log(test1);

const test2 = [2, 0, 1];
sortColors(test2);
console.log(test2);

module.exports = sortColors;
