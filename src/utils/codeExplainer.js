/**
 * Client-side static analyzer for the "Explain My Code" interactive helper.
 * Produces clear, line-by-line explanations for HTML, CSS, and JavaScript snippets.
 */
export function explainCodeSnippet({ language = 'javascript', code = '' }) {
  const trimmed = code.trim();
  if (!trimmed) {
    return [
      {
        line: '-',
        code: '(empty)',
        explanation: 'Write some HTML, CSS, or JavaScript in the active editor tab, then click Explain My Code.',
      },
    ];
  }

  const lines = trimmed.split('\n');
  const explanations = [];

  lines.forEach((rawLine, index) => {
    const lineNum = index + 1;
    const line = rawLine.trim();
    if (!line) return;

    let explanation = '';

    if (language === 'html') {
      if (/^<!DOCTYPE/i.test(line)) {
        explanation = 'Declares the HTML5 document type so browsers render in standards mode.';
      } else if (/^<h[1-6]\b/i.test(line)) {
        const level = line.match(/^<h([1-6])/i)?.[1] || '1';
        explanation = `Defines a level-${level} heading for semantic page hierarchy.`;
      } else if (/^<p\b/i.test(line)) {
        explanation = 'Creates a paragraph block for readable body copy.';
      } else if (/^<button\b/i.test(line)) {
        explanation = 'Renders an interactive button element users can click or focus via keyboard.';
      } else if (/^<a\b/i.test(line)) {
        explanation = 'Creates a hyperlink using the href attribute to navigate to another resource.';
      } else if (/^<img\b/i.test(line)) {
        explanation = 'Embeds an image element; alt text ensures accessibility and fallback context.';
      } else if (/^<(ul|ol|li)\b/i.test(line)) {
        explanation = 'Structures list items inside an unordered (ul) or ordered (ol) list.';
      } else if (/^<(form|input|label|select|textarea)\b/i.test(line)) {
        explanation = 'Builds accessible form controls to capture and validate user input.';
      } else if (/^<(header|nav|main|section|article|aside|footer)\b/i.test(line)) {
        explanation = 'Uses a semantic HTML5 landmark to improve SEO and screen-reader navigation.';
      } else if (/^<\/[a-z0-9-]+>/i.test(line)) {
        explanation = `Closes the ${line.replace(/[<>/]/g, '')} element.`;
      } else if (/^<[a-z0-9-]+/i.test(line)) {
        const tag = line.match(/^<([a-z0-9-]+)/i)?.[1] || 'element';
        explanation = `Opens a <${tag}> container or element in the DOM tree.`;
      } else {
        explanation = 'Text content rendered inside its surrounding HTML element.';
      }
    } else if (language === 'css') {
      if (line.startsWith('/*') || line.startsWith('*')) {
        explanation = 'CSS comment used to document styles without affecting rendering.';
      } else if (line.includes('@media')) {
        explanation = 'Media query applying responsive styles when viewport conditions match.';
      } else if (line.includes('@keyframes')) {
        explanation = 'Defines named animation keyframes for CSS transitions and motion.';
      } else if (line.endsWith('{')) {
        const selector = line.slice(0, -1).trim();
        explanation = `Targets elements matching the "${selector}" selector to apply the rules inside.`;
      } else if (line === '}') {
        explanation = 'Closes the current CSS rule block.';
      } else if (line.includes('display:') && line.includes('flex')) {
        explanation = 'Enables Flexbox layout for one-dimensional alignment and spacing.';
      } else if (line.includes('display:') && line.includes('grid')) {
        explanation = 'Enables CSS Grid layout for two-dimensional rows and columns.';
      } else if (line.includes(':')) {
        const [prop, val] = line.replace(/;$/, '').split(':').map((s) => s.trim());
        explanation = `Sets the CSS "${prop}" property to "${val}".`;
      } else {
        explanation = 'CSS styling rule.';
      }
    } else {
      if (line.startsWith('//') || line.startsWith('/*')) {
        explanation = 'Developer comment ignored by the JavaScript engine.';
      } else if (/^(const|let|var)\s+/.test(line)) {
        const match = line.match(/^(const|let|var)\s+([a-zA-Z_$][\w$]*)\s*=\s*(.+?);?$/);
        if (match) {
          const [, kw, name, val] = match;
          explanation = `Declares "${name}" with ${kw} and assigns it ${val}.`;
        } else {
          explanation = 'Declares a variable in the current block or function scope.';
        }
      } else if (/console\.(log|info|warn|error)\s*\(/.test(line)) {
        explanation = 'Prints output or diagnostic values to the Playground Console panel.';
      } else if (/document\.querySelector/.test(line)) {
        explanation = 'Queries the DOM for the first element matching the given CSS selector.';
      } else if (/addEventListener\s*\(/.test(line)) {
        explanation = 'Registers an event listener to react when a user triggers an interaction.';
      } else if (/^(async\s+)?function\s+/.test(line) || /=>\s*\{?/.test(line)) {
        explanation = 'Defines a reusable function or arrow callback.';
      } else if (/^if\s*\(/.test(line) || /^else/.test(line)) {
        explanation = 'Conditional branch that executes code depending on a boolean condition.';
      } else if (/^(for|while)\s*\(/.test(line)) {
        explanation = 'Loop structure that repeats a block of code over items or conditions.';
      } else if (/^return\b/.test(line)) {
        explanation = 'Returns a value from the current function back to its caller.';
      } else if (/fetch\s*\(/.test(line) || /\bawait\b/.test(line)) {
        explanation = 'Performs or awaits an asynchronous operation without blocking the UI thread.';
      } else if (line === '}' || line === '});' || line === '};') {
        explanation = 'Closes the current code block or callback.';
      } else {
        explanation = 'Executes a JavaScript statement in the sandboxed browser runtime.';
      }
    }

    explanations.push({
      line: lineNum,
      code: rawLine.trim(),
      explanation,
    });
  });

  return explanations;
}
