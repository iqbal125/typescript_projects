/**
 * Question: Combination Sum
 *
 * Explanation:
 * Sort candidates and backtrack with remaining target. Reuse is allowed by recursing with the same index.
 *
 * Time: O(number of combinations * average combination length)
 * Space: O(target / min candidate)
 */
function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [],
    path = [];
  const backtrack = (start, rem) => {
    if (rem === 0) {
      res.push(path.slice());
      return;
    }
    for (let i = start; i < candidates.length && candidates[i] <= rem; i++) {
      path.push(candidates[i]);
      backtrack(i, rem - candidates[i]);
      path.pop();
    }
  };
  backtrack(0, target);
  return res;
}

module.exports = combinationSum;
