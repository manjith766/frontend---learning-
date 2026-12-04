/**
 * Normalizes and enriches topic definitions so every single topic across all 40 days
 * implements the 11-section Mandatory Lesson Template (A through K) without skipping sections.
 */
export function buildTopic(dayNumber, dayTitle, raw) {
  const id = raw.id;
  const title = raw.title;
  const codeSample =
    raw.code ||
    `// Day ${dayNumber}: ${title}\nfunction demonstrate${id.replace(/[^a-zA-Z0-9]/g, '')}() {\n  const topic = "${title}";\n  console.log("Practicing:", topic);\n  return topic;\n}\ndemonstrate${id.replace(/[^a-zA-Z0-9]/g, '')}();`;

  const beginnerDef =
    raw.beginner?.definition ||
    `${title} is a core building block in ${dayTitle}. It lets developers write predictable, readable code that solves real UI and logic problems step by step.`;

  const beginnerAnalogy =
    raw.beginner?.analogy ||
    `Think of ${title} like a labeled tool in a developer's toolbox: each part has one clear job so your code stays organized as applications grow.`;

  const syntax = raw.beginner?.syntax || raw.syntax || codeSample.split('\n').slice(0, 4).join('\n');

  const lineByLine =
    raw.beginner?.lineByLine ||
    codeSample
      .split('\n')
      .filter((l) => l.trim() && !l.trim().startsWith('//'))
      .slice(0, 4)
      .map((line, i) => `Line ${i + 1} (${line.trim()}): Executes this step of the ${title} example.`);

  const expectedOutput = raw.output || `Practicing: ${title}`;

  return {
    id,
    dayNumber,
    title,
    estimatedMinutes: raw.minutes || 12,
    objectives: raw.objectives || [
      `Understand what ${title} is and why frontend developers use it`,
      `Write clean, bug-free code applying ${title} in real browser scenarios`,
      `Avoid common pitfalls and explain ${title} confidently in interviews`,
    ],
    prerequisites: raw.prerequisites || (dayNumber === 1 ? ['Basic computer literacy', 'Modern web browser'] : [`Previous concepts from Day ${dayNumber - 1}`]),
    beginnerContent: {
      definition: beginnerDef,
      whyItExists:
        raw.beginner?.whyItExists ||
        `Without ${title}, managing data, user interactions, and UI updates in ${dayTitle} quickly becomes repetitive and error-prone.`,
      analogy: beginnerAnalogy,
      syntax,
      lineByLine,
      dryRun:
        raw.beginner?.dryRun ||
        `1. JavaScript reads the declaration for ${title}.\n2. Values are evaluated from right to left and bound in memory.\n3. The statement executes and logs "${expectedOutput}".`,
      expectedOutput,
      commonMistakes: raw.beginner?.commonMistakes || [
        `Forgetting edge cases such as null, undefined, or empty values when using ${title}.`,
        `Mutating shared state accidentally instead of creating clean copies or scoped bindings.`,
      ],
    },
    internalWorking: {
      summary:
        raw.internalWorking?.summary ||
        `At runtime, the JavaScript engine parses ${title} into an Abstract Syntax Tree (AST), allocates the required bindings in the current Execution Context's Lexical Environment, and executes bytecode sequentially (or schedules async callbacks via Web APIs / React Fiber reconciliation when applicable).`,
      flow: raw.internalWorking?.flow || [
        'Parse & Compile: Syntax validation and scope creation during creation phase.',
        'Execution: Statement evaluation on the Call Stack (or component render phase).',
        'Commit / Output: Updated memory bindings, DOM mutations, or console output.',
      ],
      diagram:
        raw.internalWorking?.diagram ||
        `Source Code (${title}) ──▶ AST / Scope Binding ──▶ Execution Context / Fiber ──▶ Output`,
    },
    intermediateContent: {
      summary:
        raw.intermediate?.summary ||
        `In production frontend apps, ${title} is combined with modular helper functions, defensive validation, and clean error handling so components remain predictable.`,
      approaches: raw.intermediate?.approaches || [
        {
          label: 'Recommended Pattern',
          detail: `Keep ${title} pure, explicit, and easy to trace with clear variable names and early returns.`,
        },
        {
          label: 'Debugging Strategy',
          detail: `Inspect intermediate values in the Playground Console or Chrome DevTools breakpoints to verify assumptions.`,
        },
      ],
      edgeCases: raw.intermediate?.edgeCases || [
        'Empty inputs, unexpected data types, and rapid repeated user triggers.',
        'Browser compatibility and strict mode behavior.',
      ],
      bestPractices: raw.intermediate?.bestPractices || [
        `Prefer readable, self-documenting ${title} usage over clever one-liners.`,
        'Handle invalid or missing data gracefully before updating the DOM or React state.',
      ],
    },
    advancedContent: {
      summary:
        raw.advanced?.summary ||
        `At scale, mastering ${title} requires understanding memory allocation, engine optimization (hidden classes / inline caches in V8 or Fiber bailouts in React), and architectural boundaries.`,
      performanceNotes:
        raw.advanced?.performance ||
        `Avoid unnecessary allocations or synchronous layout thrashing inside hot paths; keep ${title} operations O(1) or O(n) with clean separation of concerns.`,
      architecturePattern:
        raw.advanced?.architecture ||
        `Encapsulate ${title} behind reusable utilities or custom hooks so UI components stay declarative and testable.`,
      productionCode:
        raw.advanced?.code ||
        `// Production-grade pattern for ${title}\nexport function createSafeHandler(input) {\n  if (input == null) throw new TypeError("Invalid input for ${title}");\n  return Object.freeze({ topic: "${title}", value: input, timestamp: Date.now() });\n}`,
    },
    examples: raw.examples || [
      {
        title: `${title} in Action`,
        problem: raw.problem || `Demonstrate ${title} cleanly and observe its runtime output.`,
        logic:
          raw.logic ||
          `Initialize clear inputs, apply ${title}, and inspect the resulting value in the console.`,
        code: codeSample,
        explanation:
          raw.exampleExplanation ||
          `This example isolates ${title} so you can modify values directly in the Playground and verify how the runtime reacts.`,
        dryRun:
          raw.dryRun ||
          `Step 1: Initialize inputs -> Step 2: Evaluate ${title} -> Step 3: Output "${expectedOutput}".`,
        output: expectedOutput,
        timeComplexity: raw.timeComplexity || 'O(1)',
        spaceComplexity: raw.spaceComplexity || 'O(1)',
        interviewExplanation:
          raw.interviewExplanation ||
          `Explain ${title} by starting with its purpose, showing a concise example, and highlighting one key edge case or internal detail.`,
      },
    ],
    playgroundStarter: raw.playground || {
      html: `<div class="demo-box">\n  <h2>${title}</h2>\n  <p id="out">Open Console or click Run to test.</p>\n</div>`,
      css: `body { font-family: Inter, sans-serif; padding: 20px; }\n.demo-box { padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; }`,
      js: codeSample,
      mode: dayNumber >= 15 && dayNumber <= 37 ? 'react' : 'js',
    },
    exercises: raw.exercises || [
      {
        id: `${id}-ex-1`,
        difficulty: 'Beginner',
        title: `Practice: ${title}`,
        prompt: `Write a small JavaScript snippet demonstrating ${title} and log a clear result to the console.`,
        constraints: 'Must run cleanly without runtime errors.',
        hints: [`Start from the syntax block in Beginner Mode for ${title}.`],
        starterCode: codeSample,
        solution: codeSample,
        explanation: `Logs the evaluated outcome of ${title} cleanly.`,
      },
    ],
    realWorldExamples: raw.realWorldExamples || [
      {
        domain: 'E-commerce',
        usage: `Used when formatting prices, filtering catalog items, or updating cart state cleanly (${title}).`,
      },
      {
        domain: 'Dashboards & SaaS',
        usage: `Powers interactive charts, form validation, and live UI updates across analytics views.`,
      },
    ],
    interviewQuestions: raw.interviewQuestions || [
      {
        level: 'Beginner',
        question: `What is ${title} and when should you use it?`,
        answer: `${title} is used in ${dayTitle} to structure behavior clearly. Use it whenever you need predictable ${title.toLowerCase()} semantics without side effects.`,
        followUp: `What happens if an invalid or unexpected value is passed?`,
      },
      {
        level: 'Advanced',
        question: `How does ${title} behave internally or impact performance in larger applications?`,
        answer: `Internally it relies on the runtime's scope/execution model (or React reconciliation). Keeping references minimal and avoiding redundant work keeps performance predictable.`,
        followUp: `How would you refactor a buggy real-world snippet using ${title}?`,
      },
    ],
    quiz: raw.quiz || {
      question: `Which statement best describes ${title}?`,
      options: [
        `A core concept in ${dayTitle} used to structure logic or UI behavior reliably`,
        `A deprecated SQL database engine command`,
        `A CSS-only print media rule`,
        `A server-side kernel driver`,
      ],
      correctIndex: 0,
      explanation: `${title} is a fundamental concept taught in Day ${dayNumber}: ${dayTitle}.`,
    },
    summary: {
      keyPoints: raw.summary?.keyPoints || [
        `${title} plays a central role in ${dayTitle}.`,
        `Always test edge cases and inspect outputs in the live Playground Console.`,
        `Combine clean syntax with clear naming so teammates can read your intent immediately.`,
      ],
      syntaxRef: syntax,
      commonMistake:
        raw.summary?.commonMistake ||
        `Relying on implicit coercion or unverified inputs instead of explicit checks with ${title}.`,
      interviewTip:
        raw.summary?.interviewTip ||
        `Always mention both the practical use case of ${title} and how it behaves under edge cases.`,
    },
  };
}
