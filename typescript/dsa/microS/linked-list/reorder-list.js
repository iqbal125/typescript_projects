/**
 * Question: Reorder List
 *
 * Explanation:
 * Find the middle, reverse the second half, then merge the two halves by alternating nodes.
 *
 * Time: O(n)
 * Space: O(1)
 */
function reorderList(head) {
  if (!head || !head.next) return head;
  let slow = head,
    fast = head;
  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let second = slow.next;
  slow.next = null;
  let prev = null;
  while (second) {
    const next = second.next;
    second.next = prev;
    prev = second;
    second = next;
  }
  let first = head;
  second = prev;
  while (second) {
    const n1 = first.next,
      n2 = second.next;
    first.next = second;
    second.next = n1;
    first = n1;
    second = n2;
  }
  return head;
}

module.exports = reorderList;
