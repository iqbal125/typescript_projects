/**
 * Question: Move Zeroes
 *
 * Explanation:
 * Write non-zero values forward with a pointer, then fill the remaining suffix with zeroes.
 *
 * Time: O(n)
 * Space: O(1)
 */
function moveZeroes(nums) {
  let write = 0;
  for (const num of nums) {
    if (num !== 0) nums[write++] = num;
  }
  while (write < nums.length) nums[write++] = 0;
  return nums;
}

module.exports = moveZeroes;
