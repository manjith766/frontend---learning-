export const INTERVIEW_QUESTIONS = [
  {
    id: 'iq-1',
    level: 'Beginner',
    topic: 'JavaScript Fundamentals',
    question: 'Explain the difference between `var`, `let`, and `const`, including Hoisting and the Temporal Dead Zone.',
    answer:
      '`var` is function-scoped and hoisted with an initial value of `undefined`. `let` and `const` are block-scoped and hoisted without initialization, remaining in the Temporal Dead Zone (TDZ) until their declaration line runs—accessing them earlier throws a `ReferenceError`. `const` prevents reassigning the variable binding (though object properties inside a `const` object can still be mutated unless frozen).',
    followUp: 'How can you make a configuration object deeply immutable in JavaScript?',
  },
  {
    id: 'iq-2',
    level: 'Beginner',
    topic: 'Operators & Types',
    question: 'Why do senior engineers prefer `===` over `==`, and what is `typeof null`?',
    answer:
      '`===` checks both value and type without implicit coercion, avoiding surprises like `"" == 0` (`true`) or `[] == false` (`true`). `typeof null` returns `"object"` due to a historical type-tag bug in the original 1995 JS implementation; check `val === null` explicitly.',
    followUp: 'When is `val == null` actually idiomatic?',
  },
  {
    id: 'iq-3',
    level: 'Intermediate',
    topic: 'Closures & Scope',
    question: 'What is a closure, and how do closures power private state and memoization?',
    answer:
      'A closure is formed when an inner function remembers and retains access to variables from its outer lexical scope even after the outer function has returned. By keeping variables like `balance` or `cache` inside the outer scope and only returning accessor methods, external code cannot mutate internal state directly.',
    followUp: 'Can closures cause memory leaks if misused?',
  },
  {
    id: 'iq-4',
    level: 'Intermediate',
    topic: 'Asynchronous JavaScript',
    question: 'Trace how the Call Stack, Web APIs, Microtask Queue, and Task Queue interact in the Event Loop.',
    answer:
      'Synchronous frames execute on the Call Stack. Browser APIs (`setTimeout`, `fetch`) run outside V8 and push completed callbacks to queues: Promises and `queueMicrotask` go to the Microtask Queue, while `setTimeout` and DOM events go to the Task Queue. Once the Call Stack empties, the Event Loop drains ALL microtasks completely before dequeuing the next single macrotask.',
    followUp: 'What happens if a microtask recursively schedules another microtask forever?',
  },
  {
    id: 'iq-5',
    level: 'Intermediate',
    topic: 'React State & Hooks',
    question: 'Why do stale closures happen inside `useEffect` or `setInterval`, and how do you fix them?',
    answer:
      'A callback created during an earlier render captures that render’s state snapshot. If the effect has `[]` dependencies, `count` stays stuck at `0`. Fix it by using a functional state update (`setCount(c => c + 1)`), adding the value to the dependency array with cleanup, or storing mutable latest references in `useRef`.',
    followUp: 'When should you NOT put a calculation inside `useEffect`?',
  },
  {
    id: 'iq-6',
    level: 'Advanced',
    topic: 'React Rendering & Fiber',
    question: 'Explain the difference between React’s Render Phase and Commit Phase, and why `key` props matter.',
    answer:
      'During the Render Phase, React calls component functions and reconciles the new Virtual DOM tree against the current Fiber tree (this phase is pure and interruptible). During the Commit Phase, React applies minimal DOM mutations and runs `useEffect` callbacks. Stable `key` props let Fiber match list items across renders instead of unmounting and losing child state.',
    followUp: 'Why does `React.memo` still re-render if a parent passes an inline arrow function prop?',
  },
  {
    id: 'iq-7',
    level: 'Scenario',
    topic: 'Real-Time Frontend & Race Conditions',
    question: 'A user types quickly into a search box that calls an API. Earlier slow responses overwrite newer results. How do you fix both performance and correctness?',
    answer:
      '1) Debounce the search input (e.g., 300ms) to cut redundant requests. 2) Use `AbortController` inside `useEffect` cleanup (or an `ignore` boolean flag / TanStack Query cancellation) so stale in-flight requests are aborted or ignored whenever the query changes.',
    followUp: 'How would you also add optimistic UI or caching on top of that?',
  },
  {
    id: 'iq-8',
    level: 'Coding',
    topic: 'Live Coding Drill',
    question: 'Implement `debounce(fn, delay)` from scratch and explain how `clearTimeout` and `this`/arguments behave.',
    answer:
      '`function debounce(fn, delay = 300) { let timer; return function (...args) { clearTimeout(timer); timer = setTimeout(() => fn.apply(this, args), delay); }; }` — Each call cancels the previous pending timer inside the closure so `fn` only fires once after `delay` ms of quiet.',
    followUp: 'How does `throttle` differ from `debounce` in scroll vs search handlers?',
  },
];
