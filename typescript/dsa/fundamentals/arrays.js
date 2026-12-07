// Beginner Array Manipulation Patterns
// Run with: node fundamentals/arrays.js

// Pattern: Traverse an array and build a total.
// Interview idea: Many beginner problems ask you to inspect every item once.
function sumArray(numbers) {
  let total = 0;

  for (const number of numbers) {
    total += number;
  }

  return total;
}

// Pattern: Count items that match a condition.
// Interview idea: Keep a counter and update it only when the condition is true.
function countEvens(numbers) {
  let count = 0;

  for (const number of numbers) {
    if (number % 2 === 0) {
      count += 1;
    }
  }

  return count;
}

// Pattern: Create a new array with transformed values.
// Interview idea: Do not change the original input unless the problem asks for it.
function doubleNumbers(numbers) {
  const doubled = [];

  for (const number of numbers) {
    doubled.push(number * 2);
  }

  return doubled;
}

// Pattern: Filter values into a new array.
// Interview idea: Push only the values that pass the condition.
function getPositiveNumbers(numbers) {
  const positives = [];

  for (const number of numbers) {
    if (number > 0) {
      positives.push(number);
    }
  }

  return positives;
}

// Pattern: Track the best value seen so far.
// Interview idea: Start with the first item, then compare every other item.
function findLargest(numbers) {
  if (numbers.length === 0) {
    return undefined;
  }

  let largest = numbers[0];

  for (const number of numbers) {
    if (number > largest) {
      largest = number;
    }
  }

  return largest;
}

// Pattern: Reverse by walking from the end to the beginning.
// Interview idea: Index loops are useful when direction matters.
function reverseArray(items) {
  const reversed = [];

  for (let i = items.length - 1; i >= 0; i -= 1) {
    reversed.push(items[i]);
  }

  return reversed;
}

// Pattern: Remove duplicates with a Set.
// Interview idea: A Set remembers which values have already appeared.
function removeDuplicates(items) {
  const seen = new Set();
  const unique = [];

  for (const item of items) {
    if (!seen.has(item)) {
      seen.add(item);
      unique.push(item);
    }
  }

  return unique;
}

// Pattern: Brute force pair search.
// Interview idea: Try every pair first; optimize later after the basic idea is clear.
function twoSumBruteForce(numbers, target) {
  for (let i = 0; i < numbers.length; i += 1) {
    for (let j = i + 1; j < numbers.length; j += 1) {
      if (numbers[i] + numbers[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}

// Pattern: Two pointers on sorted arrays.
// Interview idea: Move the pointer that points to the smaller current value.
function mergeSortedArrays(left, right) {
  const merged = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      merged.push(left[leftIndex]);
      leftIndex += 1;
    } else {
      merged.push(right[rightIndex]);
      rightIndex += 1;
    }
  }

  while (leftIndex < left.length) {
    merged.push(left[leftIndex]);
    leftIndex += 1;
  }

  while (rightIndex < right.length) {
    merged.push(right[rightIndex]);
    rightIndex += 1;
  }

  return merged;
}

// Pattern: Frequency counting.
// Interview idea: Use an object when you need to remember how often values appear.
function countOccurrences(items) {
  const counts = {};

  for (const item of items) {
    if (counts[item] === undefined) {
      counts[item] = 0;
    }

    counts[item] += 1;
  }

  return counts;
}

console.log("sumArray:", sumArray([2, 4, 6]));
console.log("countEvens:", countEvens([1, 2, 3, 4, 5, 6]));
console.log("doubleNumbers:", doubleNumbers([1, 2, 3]));
console.log("getPositiveNumbers:", getPositiveNumbers([-2, 0, 3, 7]));
console.log("findLargest:", findLargest([10, 4, 22, 8]));
console.log("reverseArray:", reverseArray(["a", "b", "c"]));
console.log("removeDuplicates:", removeDuplicates([1, 2, 2, 3, 1]));
console.log("twoSumBruteForce:", twoSumBruteForce([3, 8, 12, 4], 16));
console.log("mergeSortedArrays:", mergeSortedArrays([1, 3, 5], [2, 4, 6]));
console.log("countOccurrences:", countOccurrences(["js", "html", "js"]));
