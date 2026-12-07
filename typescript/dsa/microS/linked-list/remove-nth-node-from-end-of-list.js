/**
 * Question: Remove Nth Node From End of List
 *
 * Explanation:
 * Advance fast n steps from a dummy node, then move slow and fast together so slow stops before the node to remove.
 *
 * Time: O(n)
 * Space: O(1)
 */
function removeNthFromEnd(head, n) {
  const dummy = { next: head };
  let fast = dummy,
    slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}

module.exports = removeNthFromEnd;
