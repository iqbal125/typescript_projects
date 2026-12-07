/**
 * Question: Median from Data Stream
 *
 * Explanation:
 * Keep a max-heap for the lower half and a min-heap for the upper half. Rebalance so their sizes differ by at most one.
 *
 * Time: O(log n) add, O(1) median
 * Space: O(n)
 */
class Heap {
  constructor(compare) {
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
class MedianFinder {
  constructor() {
    this.lower = new Heap((a, b) => b - a);
    this.upper = new Heap((a, b) => a - b);
  }
  addNum(num) {
    if (!this.lower.size() || num <= this.lower.peek()) this.lower.push(num);
    else this.upper.push(num);
    if (this.lower.size() > this.upper.size() + 1)
      this.upper.push(this.lower.pop());
    if (this.upper.size() > this.lower.size())
      this.lower.push(this.upper.pop());
  }
  findMedian() {
    if (this.lower.size() > this.upper.size()) return this.lower.peek();
    return (this.lower.peek() + this.upper.peek()) / 2;
  }
}

module.exports = MedianFinder;
