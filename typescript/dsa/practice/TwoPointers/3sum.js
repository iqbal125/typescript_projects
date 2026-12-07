/**
 * Question: 3Sum
 *
 * Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]`
 * such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.
 *
 * Notice that the solution set must not contain duplicate triplets.
 *
 * Constraints:
 * - 3 <= nums.length <= 3000
 * - -10^5 <= nums[i] <= 10^5
 *
 * Examples:
 *
 * Example 1:
 * nums = [-1, 0, 1, 2, -1, -4]
 * output = [[-1, -1, 2], [-1, 0, 1]]
 *
 * Example 2:
 * nums = [0, 1, 1]
 * output = []
 *
 * Example 3:
 * nums = [0, 0, 0]
 * output = [[0, 0, 0]]
 *
 * Pattern: Sort + two pointers
 * Time: O(n^2)
 * Space: O(n) for sorting, depending on implementation
 */

// sort nums
// init an empty array that will hold the result

// anchor the i, and use the left and right for the other 2 nums, move up the i after each pass. 
// for loop i anchor should be len -2 to account for both left and right

// add top level skip duplicates for anchor i and not run on i = 0

// add nested skip duplicates for left and right dups


function threeSum(nums) {
    nums.sort((a, b) => a - b)
    let result = []

    for (let i = 0; i < nums.length - 2; i++) {
        //skip duplicates for main anchor i num
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue
        }

        let left = i + 1
        let right = nums.length - 1

        while (left < right) {
            let total = nums[i] + nums[left] + nums[right]

            if (total > 0) {
                right--
            } else if (total < 0) {
                left++
            } else {
                result.push([nums[i], nums[left], nums[right]])

                while (left < right && nums[right] === nums[right - 1]) right--
                while (left < right && nums[left] === nums[left + 1]) left++

                left++
                right--
            }
        }

    }

    return result

}

const test1 = threeSum([-1, 0, 1, 2, -1, -4]);
console.log(test1);

const test2 = threeSum([0, 1, 1]);
console.log(test2);

const test3 = threeSum([0, 0, 0]);
console.log(test3);

const test4Input = [-4, -2, -2, -1, -1, 0, 0, 1, 1, 2, 2, 3, -3, 0, 5];
const test4Expected = [
    [-4, -1, 5],
    [-4, 1, 3],
    [-4, 2, 2],
    [-3, -2, 5],
    [-3, 0, 3],
    [-3, 1, 2],
    [-2, -1, 3],
    [-2, 0, 2],
    [-2, 1, 1],
    [-1, -1, 2],
    [-1, 0, 1],
    [0, 0, 0],
];
const test4 = threeSum(test4Input);
console.log('test4:', test4);
console.log('test4 pass:', JSON.stringify(test4) === JSON.stringify(test4Expected));

module.exports = threeSum;
