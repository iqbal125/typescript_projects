/**
 * Question: Subsets
 *
 * Explanation:
 * Backtrack from a start index. Record the current path at every recursion state, then choose each possible next value.
 *
 * Time: O(n * 2^n)
 * Space: O(n) recursion depth, excluding output
 */
function subsets(nums) {
  const res = [],
    path = [];
  const backtrack = (start) => {
    res.push(path.slice());
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };
  backtrack(0);
  return res;
}

module.exports = subsets;
