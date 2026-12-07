// Beginner String Manipulation Patterns
// Run with: node fundamentals/strings.js

// Pattern: Build a new string one character at a time.
// Interview idea: Strings cannot be changed in place, so create a new result.
function reverseString(text) {
  let reversed = "";

  for (let i = text.length - 1; i >= 0; i -= 1) {
    reversed += text[i];
  }

  return reversed;
}

// Pattern: Normalize input before comparing.
// Interview idea: Lowercase and remove spaces so small formatting differences do not matter.
function normalizeText(text) {
  let normalized = "";
  const lowerText = text.toLowerCase();

  for (const char of lowerText) {
    if (char !== " ") {
      normalized += char;
    }
  }

  return normalized;
}

// Pattern: Compare from both ends with two pointers.
// Interview idea: Move inward while the left and right characters match.
function isPalindrome(text) {
  const normalized = normalizeText(text);
  let left = 0;
  let right = normalized.length - 1;

  while (left < right) {
    if (normalized[left] !== normalized[right]) {
      return false;
    }

    left += 1;
    right -= 1;
  }

  return true;
}

// Pattern: Count characters that belong to a small known group.
// Interview idea: Use includes when checking against a simple list of allowed values.
function countVowels(text) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of text.toLowerCase()) {
    if (vowels.includes(char)) {
      count += 1;
    }
  }

  return count;
}

// Pattern: Frequency counting with characters.
// Interview idea: A character count object is useful for anagrams and duplicate checks.
function countCharacters(text) {
  const counts = {};

  for (const char of text) {
    if (counts[char] === undefined) {
      counts[char] = 0;
    }

    counts[char] += 1;
  }

  return counts;
}

// Pattern: Find the first character with a count of one.
// Interview idea: Make one pass to count, then a second pass to preserve original order.
function firstNonRepeatingChar(text) {
  const counts = countCharacters(text);

  for (const char of text) {
    if (counts[char] === 1) {
      return char;
    }
  }

  return null;
}

// Pattern: Compare two frequency maps.
// Interview idea: Anagrams have the same characters with the same counts.
function isAnagram(first, second) {
  const cleanFirst = normalizeText(first);
  const cleanSecond = normalizeText(second);

  if (cleanFirst.length !== cleanSecond.length) {
    return false;
  }

  const firstCounts = countCharacters(cleanFirst);
  const secondCounts = countCharacters(cleanSecond);

  for (const char in firstCounts) {
    if (firstCounts[char] !== secondCounts[char]) {
      return false;
    }
  }

  return true;
}

// Pattern: Count words after splitting a sentence.
// Interview idea: Split turns one string into an array you can loop over.
function countWords(sentence) {
  if (sentence.trim() === "") {
    return 0;
  }

  const words = sentence.trim().split(" ");
  let count = 0;

  for (const word of words) {
    if (word !== "") {
      count += 1;
    }
  }

  return count;
}

// Pattern: Check whether one string appears inside another.
// Interview idea: includes is a readable first solution for simple substring problems.
function containsSubstring(text, target) {
  return text.toLowerCase().includes(target.toLowerCase());
}

console.log("reverseString:", reverseString("javascript"));
console.log("normalizeText:", normalizeText("Race Car"));
console.log("isPalindrome:", isPalindrome("race car"));
console.log("countVowels:", countVowels("interview"));
console.log("countCharacters:", countCharacters("hello"));
console.log("firstNonRepeatingChar:", firstNonRepeatingChar("swiss"));
console.log("isAnagram:", isAnagram("listen", "silent"));
console.log("countWords:", countWords("practice makes progress"));
console.log("containsSubstring:", containsSubstring("JavaScript basics", "script"));
