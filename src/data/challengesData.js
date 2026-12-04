export const CODING_CHALLENGES = [
  {
    id: 'ch-sum-positives',
    title: 'Sum of Positive Numbers',
    category: 'JavaScript Basics',
    difficulty: 'Easy',
    points: 20,
    description:
      'Write a function `sumPositives(numbers)` that takes an array of integers and returns the sum of all positive numbers (> 0). Return 0 if there are no positive numbers.',
    examples: [
      { input: '[1, -4, 7, 12]', output: '20' },
      { input: '[-3, -1, 0]', output: '0' },
    ],
    hints: [
      'Use Array.prototype.filter() to keep only numbers greater than 0.',
      'Combine with .reduce((acc, n) => acc + n, 0) to sum them cleanly.',
    ],
    functionName: 'sumPositives',
    starterCode: `function sumPositives(numbers) {
  // Write your solution here
  return 0;
}`,
    solutionCode: `function sumPositives(numbers) {
  return numbers.filter((n) => n > 0).reduce((acc, n) => acc + n, 0);
}`,
    explanation:
      'Filtering with `n > 0` excludes negative numbers and zeros, and `reduce` with an initial value of `0` handles empty arrays safely.',
    tests: [
      { label: 'Mixed positive and negative numbers', args: [[1, -4, 7, 12]], expected: 20 },
      { label: 'All negative or zero', args: [[-3, -1, 0]], expected: 0 },
      { label: 'Empty array', args: [[]], expected: 0 },
    ],
  },
  {
    id: 'ch-reverse-words',
    title: 'Reverse Words in a Sentence',
    category: 'Strings & ES6',
    difficulty: 'Easy',
    points: 25,
    description:
      'Write a function `reverseWords(sentence)` that reverses the order of words in a space-separated string while trimming extra leading or trailing whitespace.',
    examples: [
      { input: '"Learn by doing"', output: '"doing by Learn"' },
      { input: '"  CodeMaster Academy  "', output: '"Academy CodeMaster"' },
    ],
    hints: [
      'Call .trim() first, then split by whitespace (/\\s+/).',
      'Reverse the array with .reverse() and join with a single space.',
    ],
    functionName: 'reverseWords',
    starterCode: `function reverseWords(sentence) {
  // Write your solution here
  return '';
}`,
    solutionCode: `function reverseWords(sentence) {
  if (!sentence.trim()) return '';
  return sentence.trim().split(/\\s+/).reverse().join(' ');
}`,
    explanation:
      'Trimming avoids empty tokens at the ends, and splitting with `/\\s+/` collapses multiple spaces cleanly before reversing.',
    tests: [
      { label: 'Standard sentence', args: ['Learn by doing'], expected: 'doing by Learn' },
      { label: 'Extra surrounding spaces', args: ['  CodeMaster Academy  '], expected: 'Academy CodeMaster' },
      { label: 'Single word', args: ['JavaScript'], expected: 'JavaScript' },
    ],
  },
  {
    id: 'ch-count-vowels',
    title: 'Count Vowels',
    category: 'Strings',
    difficulty: 'Easy',
    points: 20,
    description:
      'Write a function `countVowels(str)` that returns the total number of vowels (a, e, i, o, u) in the string, case-insensitively.',
    examples: [
      { input: '"CodeMaster"', output: '4' },
      { input: '"rhythm"', output: '0' },
    ],
    hints: [
      'Convert the string to lowercase or use a case-insensitive Set / RegExp.',
      'Check each character against "aeiou".',
    ],
    functionName: 'countVowels',
    starterCode: `function countVowels(str) {
  // Write your solution here
  return 0;
}`,
    solutionCode: `function countVowels(str) {
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  let count = 0;
  for (const ch of str.toLowerCase()) {
    if (vowels.has(ch)) count += 1;
  }
  return count;
}`,
    explanation:
      'Using a `Set` provides O(1) lookup per character and `.toLowerCase()` ensures uppercase vowels are counted.',
    tests: [
      { label: 'Mixed case word', args: ['CodeMaster'], expected: 4 },
      { label: 'No vowels', args: ['rhythm'], expected: 0 },
      { label: 'Uppercase vowels', args: ['AEIOU'], expected: 5 },
    ],
  },
  {
    id: 'ch-unique-sorted',
    title: 'Unique Sorted Tags',
    category: 'Arrays & Sets',
    difficulty: 'Medium',
    points: 35,
    description:
      'Write a function `uniqueSortedTags(tags)` that removes duplicate strings (case-sensitive) and returns them sorted alphabetically.',
    examples: [
      { input: '["css", "html", "css", "js"]', output: '["css", "html", "js"]' },
    ],
    hints: [
      'Pass the array into new Set(tags) and spread back into an array.',
      'Call .sort() on the deduplicated array.',
    ],
    functionName: 'uniqueSortedTags',
    starterCode: `function uniqueSortedTags(tags) {
  // Write your solution here
  return [];
}`,
    solutionCode: `function uniqueSortedTags(tags) {
  return [...new Set(tags)].sort();
}`,
    explanation:
      '`new Set(tags)` eliminates duplicates in insertion order, and `[...set].sort()` returns a clean alphabetically sorted array.',
    tests: [
      { label: 'Deduplicates and sorts', args: [['css', 'html', 'css', 'js']], expected: ['css', 'html', 'js'] },
      { label: 'Empty list', args: [[]], expected: [] },
      { label: 'Already unique', args: [['react', 'api', 'dom']], expected: ['api', 'dom', 'react'] },
    ],
  },
  {
    id: 'ch-flatten-one-level',
    title: 'Group Modules by Difficulty',
    category: 'Objects & Reduce',
    difficulty: 'Hard',
    points: 50,
    description:
      'Write a function `groupByDifficulty(items)` where each item is `{ title, level }`. Return an object mapping each `level` to an array of item titles in their original order.',
    examples: [
      {
        input: '[{title:"HTML",level:"Beginner"},{title:"Grid",level:"Intermediate"}]',
        output: '{ Beginner: ["HTML"], Intermediate: ["Grid"] }',
      },
    ],
    hints: [
      'Initialize an empty object accumulator `{}` inside `.reduce()`.',
      'If `!acc[item.level]`, initialize `acc[item.level] = []`, then push `item.title`.',
    ],
    functionName: 'groupByDifficulty',
    starterCode: `function groupByDifficulty(items) {
  // Write your solution here
  return {};
}`,
    solutionCode: `function groupByDifficulty(items) {
  return items.reduce((acc, item) => {
    if (!acc[item.level]) {
      acc[item.level] = [];
    }
    acc[item.level].push(item.title);
    return acc;
  }, {});
}`,
    explanation:
      'Reducing over the array builds a lookup map grouped by `level` in a single O(n) pass.',
    tests: [
      {
        label: 'Groups multiple levels',
        args: [[
          { title: 'HTML', level: 'Beginner' },
          { title: 'Grid', level: 'Intermediate' },
          { title: 'Forms', level: 'Beginner' },
        ]],
        expected: { Beginner: ['HTML', 'Forms'], Intermediate: ['Grid'] },
      },
      {
        label: 'Empty input',
        args: [[]],
        expected: {},
      },
    ],
  },
];
