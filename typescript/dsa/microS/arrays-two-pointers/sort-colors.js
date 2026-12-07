/**
 * Question: Sort Colors
 *
 * Explanation:
 * Use the Dutch National Flag algorithm: swap 0s left, 2s right, and leave 1s in the middle.
 *
 * Time: O(n)
 * Space: O(1)
 */
function sortColors(nums) {
  let low = 0,
    i = 0,
    high = nums.length - 1;
  while (i <= high) {
    if (nums[i] === 0) {
      [nums[low], nums[i]] = [nums[i], nums[low]];
      low++;
      i++;
    } else if (nums[i] === 2) {
      [nums[i], nums[high]] = [nums[high], nums[i]];
      high--;
    } else i++;
  }
  return nums;
}

module.exports = sortColors;
