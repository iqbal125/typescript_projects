/**
 * Question: Merge K Sorted Lists
 *
 * Explanation:
 * Push each list head into a min-heap by node value, repeatedly pop the smallest node, and push its next node.
 *
 * Time: O(n log k)
 * Space: O(k)
 */
class MinHeap {
  constructor(compare = (a, b) => a - b) {
    this.data = [];
    this.compare = compare;
  }
  size() {
    return this.data.length;
  }
  peek() {
    return this.data[0];
  }
  push(v) {
    this.data.push(v);
    this.up(this.data.length - 1);
  }
  pop() {
    if (this.data.length === 1) return this.data.pop();
    const top = this.data[0];
    this.data[0] = this.data.pop();
    this.down(0);
    return top;
  }
  up(i) {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.compare(this.data[p], this.data[i]) <= 0) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  down(i) {
    while (true) {
      let b = i,
        l = i * 2 + 1,
        r = i * 2 + 2;
      if (l < this.data.length && this.compare(this.data[l], this.data[b]) < 0)
        b = l;
      if (r < this.data.length && this.compare(this.data[r], this.data[b]) < 0)
        b = r;
      if (b === i) break;
      [this.data[i], this.data[b]] = [this.data[b], this.data[i]];
      i = b;
    }
  }
}
function mergeKLists(lists) {
  const h = new MinHeap((a, b) => a.val - b.val),
    dummy = { next: null };
  let tail = dummy;
  for (const node of lists) if (node) h.push(node);
  while (h.size()) {
    const node = h.pop();
    if (node.next) h.push(node.next);
    tail.next = node;
    tail = tail.next;
  }
  return dummy.next;
}

module.exports = mergeKLists;
