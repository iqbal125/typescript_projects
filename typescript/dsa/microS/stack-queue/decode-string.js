/**
 * Question: Decode String
 *
 * Explanation:
 * Use stacks for repeat counts and previous strings. On closing bracket, repeat the current segment and append it to the previous string.
 *
 * Time: O(n + output length)
 * Space: O(n + output length)
 */
function decodeString(s) {
  const counts = [],
    strings = [];
  let cur = "",
    num = 0;
  for (const ch of s) {
    if (/d/.test(ch)) num = num * 10 + Number(ch);
    else if (ch === "[") {
      counts.push(num);
      strings.push(cur);
      cur = "";
      num = 0;
    } else if (ch === "]") cur = strings.pop() + cur.repeat(counts.pop());
    else cur += ch;
  }
  return cur;
}

module.exports = decodeString;
