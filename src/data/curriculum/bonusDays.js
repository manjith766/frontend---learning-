import { buildTopic } from './topicBuilder.js';

function mapDayTopics(dayNumber, dayTitle, list) {
  return list.map((item) => buildTopic(dayNumber, dayTitle, item));
}

export const BONUS_DAYS = [
  {
    dayNumber: 31,
    week: 5,
    title: 'Advanced JavaScript Revision & Coding Challenges',
    subtitle: 'Deep dive into currying, deep cloning, promise pools, event emitters & algorithm patterns.',
    projectId: 'proj-kanban-board',
    projectTitle: 'JS Challenge Sprint',
    topics: mapDayTopics(31, 'Advanced JavaScript Revision', [
      { id: 'd31-currying', title: 'Currying and Partial Application', code: 'const curryAdd = a => b => a + b;\nconsole.log(curryAdd(10)(25));', output: '35' },
      { id: 'd31-event-emitter', title: 'Custom EventEmitter Pattern', code: 'class Emitter { constructor(){this.e={};} on(k,fn){(this.e[k]??=[]).push(fn);} emit(k,v){(this.e[k]||[]).forEach(f=>f(v));} }\nconst em = new Emitter(); em.on("ping", console.log); em.emit("ping", "OK");', output: 'OK' },
    ]),
  },
  {
    dayNumber: 32,
    week: 5,
    title: 'Advanced React Patterns & Component Architecture',
    subtitle: 'Compound components, render props, controlled/uncontrolled patterns, and headless hooks.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Compound UI Library',
    topics: mapDayTopics(32, 'Advanced React Patterns', [
      { id: 'd32-compound-components', title: 'Compound Components Pattern', code: 'function Tabs({ children }) { return <div>{children}</div>; }\nfunction App() { return <Tabs><span>Tab A</span> · <span>Tab B</span></Tabs>; }' },
      { id: 'd32-headless-hooks', title: 'Headless UI Hooks Pattern', code: 'function App() { return <p>Separate state/keyboard logic into hooks so consumers own 100% of styling.</p>; }' },
    ]),
  },
  {
    dayNumber: 33,
    week: 5,
    title: 'TypeScript for React Developers',
    subtitle: 'Interfaces vs types, generic components, discriminated unions for state & typed event handlers.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Typed React State Modeling',
    topics: mapDayTopics(33, 'TypeScript for React', [
      { id: 'd33-ts-props', title: 'Typing Props, Events & Generics', code: 'console.log("type AsyncState<T> = { status: \\"idle\\" } | { status: \\"ready\\"; data: T };");', output: 'type AsyncState<T> = { status: "idle" } | { status: "ready"; data: T };' },
      { id: 'd33-ts-discriminated', title: 'Discriminated Unions for UI State', code: 'console.log("Exhaustive switch checks prevent impossible loading + error combinations.");', output: 'Exhaustive switch checks prevent impossible loading + error combinations.' },
    ]),
  },
  {
    dayNumber: 34,
    week: 5,
    title: 'Advanced API Integration',
    subtitle: 'Retry with exponential backoff, request deduplication, pagination, and optimistic mutations.',
    projectId: 'proj-movie-explorer',
    projectTitle: 'Resilient API Client',
    topics: mapDayTopics(34, 'Advanced API Integration', [
      { id: 'd34-retry-backoff', title: 'Exponential Backoff & Retry', code: 'console.log("Retry transient 5xx/network errors with 200ms -> 400ms -> 800ms backoff.");', output: 'Retry transient 5xx/network errors with 200ms -> 400ms -> 800ms backoff.' },
      { id: 'd34-normalization', title: 'Response Normalization & DTO Mapping', code: 'console.log("Map external API fields cleanly at the service boundary so UI stays decoupled.");', output: 'Map external API fields cleanly at the service boundary so UI stays decoupled.' },
    ]),
  },
  {
    dayNumber: 35,
    week: 5,
    title: 'Frontend Architecture & Scalable Folder Structures',
    subtitle: 'Feature-based modules, barrel exports, state boundaries, and decoupling UI from data.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Feature-Sliced Architecture',
    topics: mapDayTopics(35, 'Frontend Architecture', [
      { id: 'd35-feature-folders', title: 'Feature-Based Folder Architecture', code: 'console.log("Group components, hooks, and tests by domain feature rather than huge flat folders.");', output: 'Group components, hooks, and tests by domain feature rather than huge flat folders.' },
    ]),
  },
  {
    dayNumber: 36,
    week: 5,
    title: 'Advanced Testing & Debugging',
    subtitle: 'Testing async flows, custom hooks, error boundaries, and Chrome DevTools memory/CPU profiling.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Test Suite Hardening',
    topics: mapDayTopics(36, 'Advanced Testing & Debugging', [
      { id: 'd36-async-testing', title: 'Testing Async UI Flows & Memory Leaks', code: 'console.log("Use findByRole for async assertions and verify timers/listeners clean up on unmount.");', output: 'Use findByRole for async assertions and verify timers/listeners clean up on unmount.' },
    ]),
  },
  {
    dayNumber: 37,
    week: 5,
    title: 'Performance Audits & Accessibility',
    subtitle: 'Core Web Vitals (LCP, INP, CLS), Lighthouse audits, bundle splitting & WCAG AA keyboard workflows.',
    projectId: 'proj-dashboard',
    projectTitle: 'Core Web Vitals Audit',
    topics: mapDayTopics(37, 'Performance & Accessibility', [
      { id: 'd37-cwv', title: 'Core Web Vitals & WCAG AA Audits', code: 'console.log("Optimize LCP images, keep INP < 200ms, reserve layout space for CLS = 0.");', output: 'Optimize LCP images, keep INP < 200ms, reserve layout space for CLS = 0.' },
    ]),
  },
  {
    dayNumber: 38,
    week: 5,
    title: 'Portfolio Projects & GitHub Preparation',
    subtitle: 'Writing clear READMEs, architecture diagrams, live demos & clean commit histories.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Portfolio Showcase Polish',
    topics: mapDayTopics(38, 'Portfolio & GitHub Prep', [
      { id: 'd38-portfolio', title: 'Documenting Projects & Case Studies', code: 'console.log("Include problem statement, architecture decisions, screenshots, and live demo link.");', output: 'Include problem statement, architecture decisions, screenshots, and live demo link.' },
    ]),
  },
  {
    dayNumber: 39,
    week: 5,
    title: 'JavaScript & React Mock Interviews',
    subtitle: 'Live coding walkthroughs, output prediction drills, system design & behavioral storytelling.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Mock Interview Practice',
    topics: mapDayTopics(39, 'JS & React Mock Interviews', [
      { id: 'd39-mock-interview', title: 'Frontend System Design & Coding Drills', code: 'console.log("Structure answers: Clarify requirements -> Data model -> Component tree -> Edge cases.");', output: 'Structure answers: Clarify requirements -> Data model -> Component tree -> Edge cases.' },
    ]),
  },
  {
    dayNumber: 40,
    week: 5,
    title: 'Final Project Review, Deployment & Skill Assessment',
    subtitle: 'Production Vite build checklist, static hosting (Vercel/Netlify/GitHub Pages) & final self-assessment.',
    projectId: 'proj-kanban-board',
    projectTitle: 'Production Deployment Checklist',
    topics: mapDayTopics(40, 'Final Review & Deployment', [
      { id: 'd40-deploy', title: 'Production Build & Static Frontend Deployment', code: 'console.log("Run npm run build, verify SPA fallback rewrites, and inspect bundle chunks.");', output: 'Run npm run build, verify SPA fallback rewrites, and inspect bundle chunks.' },
    ]),
  },
];
