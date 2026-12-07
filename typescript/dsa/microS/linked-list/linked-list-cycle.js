/**
 * Question: Linked List Cycle
 *
 * Explanation:
 * Use slow and fast pointers. If they meet there is a cycle; if fast reaches null there is not.
 *
 * Time: O(n)
 * Space: O(1)
 */
function hasCycle(head) {
  let slow = head,
    fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

module.exports = hasCycle;
