/**
 * Question: Palindrome Partitioning
 *
 * Explanation:
 * Backtrack over all next substrings. Only choose palindromes, and record the path when the full string is consumed.
 *
 * Time: O(n * 2^n)
 * Space: O(n) recursion depth, excluding output
 */
function partition(s) {
  const res = [],
    path = [];
  const isPal = (l, r) => {
    while (l < r) {
      if (s[l++] !== s[r--]) return false;
    }
    return true;
  };
  const backtrack = (start) => {
    if (start === s.length) {
      res.push(path.slice());
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPal(start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  };
  backtrack(0);
  return res;
}

module.exports = partition;
