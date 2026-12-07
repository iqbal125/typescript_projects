// Beginner Object Manipulation Patterns
// Run with: node fundamentals/objects.js

// Pattern: Read and update object properties.
// Interview idea: Objects store related values under named keys.
function updateUserCity(user, newCity) {
  return {
    ...user,
    city: newCity,
  };
}

// Pattern: Count repeated values.
// Interview idea: Use words or values as keys, then store how often each one appears.
function countWords(words) {
  const counts = {};

  for (const word of words) {
    if (counts[word] === undefined) {
      counts[word] = 0;
    }

    counts[word] += 1;
  }

  return counts;
}

// Pattern: Group objects by one property.
// Interview idea: Each group key points to an array of matching items.
function groupByProperty(items, propertyName) {
  const groups = {};

  for (const item of items) {
    const groupKey = item[propertyName];

    if (groups[groupKey] === undefined) {
      groups[groupKey] = [];
    }

    groups[groupKey].push(item);
  }

  return groups;
}

// Pattern: Swap object keys and values.
// Interview idea: Loop over keys when you need to build a new object from an old one.
function invertObject(object) {
  const inverted = {};

  for (const key in object) {
    const value = object[key];
    inverted[value] = key;
  }

  return inverted;
}

// Pattern: Find the key with the largest value.
// Interview idea: Track both the best key and the best value while iterating.
function findMostFrequent(counts) {
  let bestKey = null;
  let bestCount = -Infinity;

  for (const key in counts) {
    if (counts[key] > bestCount) {
      bestKey = key;
      bestCount = counts[key];
    }
  }

  return bestKey;
}

// Pattern: Merge numeric values from two objects.
// Interview idea: Start with one object, then add matching values from the other.
function mergeScores(firstScores, secondScores) {
  const merged = { ...firstScores };

  for (const name in secondScores) {
    if (merged[name] === undefined) {
      merged[name] = 0;
    }

    merged[name] += secondScores[name];
  }

  return merged;
}

// Pattern: Convert an object into an array.
// Interview idea: Object.keys gives you an array of keys you can loop over.
function objectToPairs(object) {
  const pairs = [];

  for (const key of Object.keys(object)) {
    pairs.push([key, object[key]]);
  }

  return pairs;
}

// Pattern: Pick only the properties you need.
// Interview idea: Build a smaller object by copying selected keys.
function pickProperties(object, keysToPick) {
  const picked = {};

  for (const key of keysToPick) {
    if (object[key] !== undefined) {
      picked[key] = object[key];
    }
  }

  return picked;
}

// Pattern: Compare simple objects.
// Interview idea: Equal objects need the same keys and the same values.
function areObjectsEqual(first, second) {
  const firstKeys = Object.keys(first);
  const secondKeys = Object.keys(second);

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  for (const key of firstKeys) {
    if (first[key] !== second[key]) {
      return false;
    }
  }

  return true;
}

const user = { name: "Mia", city: "Austin", role: "student" };
const students = [
  { name: "Ava", level: "beginner" },
  { name: "Noah", level: "intermediate" },
  { name: "Liam", level: "beginner" },
];

console.log("updateUserCity:", updateUserCity(user, "Seattle"));
console.log("countWords:", countWords(["js", "html", "js", "css"]));
console.log("groupByProperty:", groupByProperty(students, "level"));
console.log("invertObject:", invertObject({ js: "JavaScript", py: "Python" }));
console.log("findMostFrequent:", findMostFrequent({ apple: 2, banana: 5, pear: 1 }));
console.log("mergeScores:", mergeScores({ Ava: 10, Noah: 7 }, { Ava: 3, Liam: 8 }));
console.log("objectToPairs:", objectToPairs({ name: "Mia", level: "beginner" }));
console.log("pickProperties:", pickProperties(user, ["name", "role"]));
console.log("areObjectsEqual:", areObjectsEqual({ a: 1, b: 2 }, { a: 1, b: 2 }));
