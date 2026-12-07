/**
 * Question: Implement Trie Methods
 *
 * Explanation:
 * Each trie node stores child links and an end-of-word flag. Insert creates nodes; search requires the flag; startsWith only requires the path.
 *
 * Time: O(L) per operation, where L is word or prefix length
 * Space: O(total inserted characters)
 */
class TrieNode {
  constructor() {
    this.children = new Map();
    this.isWord = false;
  }
}
class Trie {
  constructor() {
    this.root = new TrieNode();
  }
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
    }
    node.isWord = true;
  }
  search(word) {
    const node = this.findNode(word);
    return Boolean(node && node.isWord);
  }
  startsWith(prefix) {
    return Boolean(this.findNode(prefix));
  }
  findNode(text) {
    let node = this.root;
    for (const ch of text) {
      if (!node.children.has(ch)) return null;
      node = node.children.get(ch);
    }
    return node;
  }
}

module.exports = Trie;
