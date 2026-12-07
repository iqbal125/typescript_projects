/**
 * Question: Container With Most Water
 *
 * You are given an integer array `height` of length `n`. There are `n` vertical
 * lines drawn such that the two endpoints of the `i`th line are `(i, 0)` and
 * `(i, height[i])`.
 *
 * Find two lines that together with the x-axis form a container, such that the
 * container contains the most water.
 *
 * Return the maximum amount of water a container can store.
 *
 * Notice that you may not slant the container.
 *
 * Constraints:
 * - n == height.length
 * - 2 <= n <= 10^5
 * - 0 <= height[i] <= 10^4
 *
 * Examples:
 *
 * Example 1:
 * height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
 * output = 49
 *
 * Example 2:
 * height = [1, 1]
 * output = 1
 *
 * Pattern: Two pointers
 * Time: O(n)
 * Space: O(1)
 */

// trick moving the taller one inward doesn't help

function maxArea(height) {
    let right = height.length - 1
    let left = 0

    let maxArea = 0

    while (left < right) {
        let x = right - left
        let y = Math.min(height[left], height[right])

        let area = x * y
        maxArea = Math.max(maxArea, area)

        if (height[left] > height[right]) {
            right--
        } else {
            left++
        }
    }

    return maxArea
    // TODO
}

const test1 = maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]);
console.log(test1);

const test2 = maxArea([1, 1]);
console.log(test2);

module.exports = maxArea;
