export const COURSES = [
  {
    id: 'html',
    slug: 'html',
    title: 'HTML5 Foundations',
    shortTitle: 'HTML',
    level: 'Beginner',
    duration: '4.5 hours',
    badgeTone: 'html',
    accentColor: 'orange',
    description:
      'Master semantic document structure, accessible forms, media elements, tables, and modern HTML5 browser APIs.',
    chapters: [
      {
        id: 'html-ch-1',
        title: 'Document Core & Content',
        lessons: [
          {
            id: 'html-intro',
            title: 'HTML Introduction & Document Structure',
            duration: '12 min',
            objectives: [
              'Understand the role of HTML as the structural skeleton of every web page',
              'Use <!DOCTYPE html>, <html>, <head>, and <body> correctly',
              'Add essential metadata and page titles',
            ],
            sections: [
              {
                heading: 'What is HTML?',
                body: 'HTML (HyperText Markup Language) defines the meaning and structure of web content. Elements wrap text and media using opening and closing tags so browsers and assistive technologies know how to render each piece.',
              },
              {
                heading: 'Anatomy of an HTML5 Document',
                body: 'Every modern webpage begins with <!DOCTYPE html> to trigger standards mode, followed by the root <html> element containing <head> (metadata, title, styles) and <body> (visible content).',
              },
            ],
            example: {
              title: 'Basic HTML5 Boilerplate',
              language: 'html',
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My First Webpage</title>
  </head>
  <body>
    <h1>Hello, CodeMaster!</h1>
    <p>HTML gives structure to every site on the web.</p>
  </body>
</html>`,
              playground: {
                html: `<h1>Hello, CodeMaster!</h1>\n<p>HTML gives structure to every site on the web.</p>\n<button id="greetBtn">Say Hello</button>`,
                css: `body {\n  font-family: Inter, sans-serif;\n  padding: 24px;\n}\nh1 {\n  color: #6d28d9;\n}\nbutton {\n  background: #3b82f6;\n  color: white;\n  border: none;\n  padding: 10px 16px;\n  border-radius: 8px;\n  cursor: pointer;\n}`,
                js: `document.getElementById('greetBtn').addEventListener('click', () => {\n  console.log('Welcome to HTML5!');\n});`,
              },
            },
            exercise: {
              prompt: 'Add an <h2> subheading and a <p> introducing yourself, then click Run to inspect the live preview.',
              hint: 'Use <h2>About Me</h2> followed by <p>I am learning frontend engineering.</p>.',
            },
            quiz: {
              question: 'Which declaration tells the browser to render the page in HTML5 standards mode?',
              options: ['<html version="5">', '<!DOCTYPE html>', '<meta html="5">', '<head type="html5">'],
              correctIndex: 1,
            },
          },
          {
            id: 'html-headings',
            title: 'Headings, Paragraphs & Formatting',
            duration: '15 min',
            objectives: [
              'Structure content hierarchically with <h1> through <h6>',
              'Distinguish semantic emphasis (<strong>, <em>) from visual styling',
              'Use <pre>, <code>, and <blockquote> appropriately',
            ],
            sections: [
              {
                heading: 'Heading Hierarchy',
                body: 'Use a single <h1> for the primary page title, then nest <h2> and <h3> in logical order without skipping levels. Screen readers rely on headings as an outline.',
              },
              {
                heading: 'Inline Semantic Formatting',
                body: 'Prefer <strong> for strong importance and <em> for stressed emphasis rather than purely visual <b> and <i> tags. Wrap inline snippets with <code>.',
              },
            ],
            example: {
              title: 'Semantic Headings & Text',
              language: 'html',
              code: `<article>
  <h1>Building Accessible Articles</h1>
  <p>Good typography starts with <strong>clear hierarchy</strong> and <em>readable rhythm</em>.</p>
  <h2>Code Example</h2>
  <p>Use the <code>&lt;code&gt;</code> tag for inline identifiers.</p>
</article>`,
              playground: {
                html: `<article>\n  <h1>Building Accessible Articles</h1>\n  <p>Good typography starts with <strong>clear hierarchy</strong> and <em>readable rhythm</em>.</p>\n  <h2>Code Example</h2>\n  <p>Use the <code>&lt;code&gt;</code> tag for inline identifiers.</p>\n</article>`,
                css: `article {\n  max-width: 560px;\n}\nh1 {\n  color: #1e293b;\n  margin-bottom: 8px;\n}\ncode {\n  background: #f1f5f9;\n  padding: 2px 6px;\n  border-radius: 4px;\n  color: #7c3aed;\n}`,
                js: `console.log('Article headings loaded:', document.querySelectorAll('h1, h2').length);`,
              },
            },
            exercise: {
              prompt: 'Wrap a key phrase inside <strong> and add a <blockquote> with a short developer quote.',
              hint: '<blockquote>"First, solve the problem. Then, write the code."</blockquote>',
            },
            quiz: {
              question: 'Which HTML element conveys strong semantic importance rather than just bold styling?',
              options: ['<bold>', '<strong>', '<mark>', '<span>'],
              correctIndex: 1,
            },
          },
          {
            id: 'html-links-images',
            title: 'Links, Anchors & Images',
            duration: '15 min',
            objectives: [
              'Create external, internal, and same-page anchor links with <a>',
              'Open external links safely with rel="noopener noreferrer"',
              'Write descriptive alt attributes for <img> elements',
            ],
            sections: [
              {
                heading: 'Hyperlinks with <a>',
                body: 'The href attribute sets the destination URL or fragment (#section-id). When using target="_blank", always pair it with rel="noopener noreferrer" for security.',
              },
              {
                heading: 'Responsive & Accessible Images',
                body: 'Every <img> requires src and alt. Descriptive alt text helps visually impaired users and displays if the image fails to load.',
              },
            ],
            example: {
              title: 'Links & Figure Card',
              language: 'html',
              code: `<figure>
  <img src="https://picsum.photos/seed/codemaster/480/220" alt="Developer coding setup" />
  <figcaption>Practice daily in the live workspace.</figcaption>
</figure>
<a href="#top" class="cta-link">Back to top</a>`,
              playground: {
                html: `<div class="card">\n  <img src="https://picsum.photos/seed/codemaster/480/220" alt="Developer coding setup" />\n  <h3>CodeMaster Playground</h3>\n  <p>Write HTML, CSS, and JS side by side.</p>\n  <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">Read MDN Docs →</a>\n</div>`,
                css: `.card {\n  max-width: 360px;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  overflow: hidden;\n  padding-bottom: 16px;\n}\n.card img {\n  width: 100%;\n  display: block;\n}\n.card h3, .card p, .card a {\n  margin: 12px 16px 0;\n  display: block;\n}\na {\n  color: #6d28d9;\n  font-weight: 600;\n  text-decoration: none;\n}`,
                js: `console.log('Image alt text:', document.querySelector('img').alt);`,
              },
            },
            exercise: {
              prompt: 'Add a second link pointing to "#summary" and verify its href in the console.',
              hint: '<a href="#summary">Jump to summary</a>',
            },
            quiz: {
              question: 'Why is the alt attribute essential on <img> tags?',
              options: [
                'It speeds up PNG compression',
                'It provides accessible descriptions for screen readers and broken-image fallback',
                'It automatically resizes the image',
                'It is required for CSS Flexbox',
              ],
              correctIndex: 1,
            },
          },
        ],
      },
      {
        id: 'html-ch-2',
        title: 'Tables, Forms & Semantic HTML5',
        lessons: [
          {
            id: 'html-lists-tables',
            title: 'Lists & Structured Tables',
            duration: '16 min',
            objectives: [
              'Choose between <ul>, <ol>, and <dl> lists',
              'Build accessible data tables using <thead>, <tbody>, <th>, and scope',
            ],
            sections: [
              {
                heading: 'Ordered vs. Unordered Lists',
                body: 'Use <ul> when item order does not matter (navigation, feature bullets) and <ol> when sequence matters (steps in a tutorial or leaderboard rankings).',
              },
              {
                heading: 'Semantic Data Tables',
                body: 'Never use tables for page layout. Reserve <table> for tabular datasets, grouping header cells inside <thead> with <th scope="col">.',
              },
            ],
            example: {
              title: 'Course Schedule Table',
              language: 'html',
              code: `<table>
  <thead>
    <tr>
      <th scope="col">Module</th>
      <th scope="col">Topic</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML5</td>
      <td>Semantic Tables</td>
      <td>Completed</td>
    </tr>
  </tbody>
</table>`,
              playground: {
                html: `<h3>Frontend Track Progress</h3>\n<table>\n  <thead>\n    <tr>\n      <th scope="col">Course</th>\n      <th scope="col">Lessons</th>\n      <th scope="col">Status</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr><td>HTML5</td><td>7</td><td>Active</td></tr>\n    <tr><td>CSS3</td><td>8</td><td>Next</td></tr>\n    <tr><td>JavaScript</td><td>10</td><td>Queued</td></tr>\n  </tbody>\n</table>`,
                css: `table {\n  width: 100%;\n  border-collapse: collapse;\n  margin-top: 12px;\n}\nth, td {\n  text-align: left;\n  padding: 10px 12px;\n  border-bottom: 1px solid #e2e8f0;\n}\nth {\n  background: #f8fafc;\n  color: #475569;\n  font-size: 13px;\n}`,
                js: `console.log('Total rows:', document.querySelectorAll('tbody tr').length);`,
              },
            },
            exercise: {
              prompt: 'Add a fourth row to the table for "Practical Projects" and style alternating rows.',
              hint: 'Use tr:nth-child(even) { background: #f8fafc; } in CSS.',
            },
            quiz: {
              question: 'Which HTML element groups table column header rows semantically?',
              options: ['<tgroup>', '<thead>', '<tcaption>', '<header>'],
              correctIndex: 1,
            },
          },
          {
            id: 'html-forms',
            title: 'Forms, Labels & Input Validation',
            duration: '20 min',
            objectives: [
              'Connect <label> elements to inputs using for/id pairs',
              'Use specialized HTML5 input types (email, password, number, date)',
              'Leverage native validation attributes like required and minlength',
            ],
            sections: [
              {
                heading: 'Accessible Form Controls',
                body: 'Always pair each input with a visible <label for="...">. Clicking the label focuses the input and announces its purpose to assistive tools.',
              },
              {
                heading: 'Built-in HTML5 Validation',
                body: 'Attributes such as required, type="email", min, max, and pattern validate user input before JavaScript even runs.',
              },
            ],
            example: {
              title: 'Accessible Signup Form',
              language: 'html',
              code: `<form id="signupForm">
  <label for="email">Developer Email</label>
  <input id="email" type="email" required placeholder="alex@dev.io" />
  <button type="submit">Create Account</button>
</form>`,
              playground: {
                html: `<form id="signupForm" class="form-box">\n  <h2>Join CodeMaster</h2>\n  <label for="name">Full Name</label>\n  <input id="name" type="text" required minlength="2" placeholder="Alex Rivera" />\n  <label for="email">Email</label>\n  <input id="email" type="email" required placeholder="alex@codemaster.dev" />\n  <button type="submit">Register</button>\n  <p id="status"></p>\n</form>`,
                css: `.form-box {\n  max-width: 340px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\ninput {\n  padding: 9px 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n}\nbutton {\n  margin-top: 6px;\n  padding: 10px;\n  background: #7c3aed;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}`,
                js: `document.getElementById('signupForm').addEventListener('submit', (e) => {\n  e.preventDefault();\n  const name = document.getElementById('name').value;\n  document.getElementById('status').textContent = 'Welcome aboard, ' + name + '!';\n  console.log('Form submitted for:', name);\n});`,
              },
            },
            exercise: {
              prompt: 'Add a password input with minlength="8" and required validation.',
              hint: '<input id="password" type="password" minlength="8" required />',
            },
            quiz: {
              question: 'How do you explicitly associate a <label> with an <input> element?',
              options: [
                'Match the label "name" with input "class"',
                'Match the label "for" attribute with the input "id" attribute',
                'Place the label after the form closing tag',
                'Use the placeholder attribute',
              ],
              correctIndex: 1,
            },
          },
          {
            id: 'html-semantic',
            title: 'Semantic HTML5 & Landmarks',
            duration: '15 min',
            objectives: [
              'Replace generic <div> soup with <header>, <nav>, <main>, <article>, <aside>, and <footer>',
              'Understand how semantic landmarks boost accessibility and SEO',
            ],
            sections: [
              {
                heading: 'Why Semantics Matter',
                body: 'Semantic elements carry built-in meaning. Search engines index <main> and <article> content accurately, while screen-reader users can jump directly to <nav> or <main>.',
              },
            ],
            example: {
              title: 'Semantic Page Layout',
              language: 'html',
              code: `<header>
  <nav>CodeMaster Navigation</nav>
</header>
<main>
  <article>
    <h1>Semantic Web Design</h1>
    <p>Meaningful tags improve accessibility.</p>
  </article>
  <aside>Related Lessons</aside>
</main>
<footer>© 2026 CodeMaster Academy</footer>`,
              playground: {
                html: `<header class="site-header">\n  <strong>CodeMaster</strong>\n  <nav><a href="#docs">Docs</a> · <a href="#labs">Labs</a></nav>\n</header>\n<main class="layout">\n  <article>\n    <h1>Semantic HTML5 Landmarks</h1>\n    <p>Screen readers and search engines rely on landmarks like &lt;main&gt; and &lt;article&gt;.</p>\n  </article>\n  <aside>Tip: Keep only one &lt;main&gt; per page.</aside>\n</main>\n<footer>Built with semantic HTML5</footer>`,
                css: `.site-header, footer {\n  background: #0f172a;\n  color: #f8fafc;\n  padding: 12px 16px;\n  border-radius: 8px;\n  display: flex;\n  justify-content: space-between;\n}\n.site-header a { color: #93c5fd; text-decoration: none; }\n.layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 12px;\n  margin: 12px 0;\n}\narticle, aside {\n  border: 1px solid #cbd5e1;\n  padding: 12px;\n  border-radius: 8px;\n}`,
                js: `console.log('Landmarks found:', document.querySelectorAll('header, nav, main, article, aside, footer').length);`,
              },
            },
            exercise: {
              prompt: 'Add a <section> inside <article> containing a key takeaway paragraph.',
              hint: '<section><h2>Key Takeaway</h2><p>Use semantic tags first.</p></section>',
            },
            quiz: {
              question: 'Which semantic element should wrap the dominant, unique content of a page?',
              options: ['<section>', '<div id="app">', '<main>', '<aside>'],
              correctIndex: 2,
            },
          },
          {
            id: 'html5-apis',
            title: 'HTML5 APIs & Practical Mini-Project',
            duration: '22 min',
            objectives: [
              'Persist data in the browser using localStorage',
              'Use data-* attributes and the <details>/<summary> disclosure widget',
            ],
            sections: [
              {
                heading: 'Modern HTML5 Capabilities',
                body: 'HTML5 ships with native interactive widgets (<details>, <dialog>) and browser APIs like Web Storage (localStorage) that work without external libraries.',
              },
            ],
            example: {
              title: 'Interactive Notes with localStorage',
              language: 'html',
              code: `<details open>
  <summary>Quick Scratchpad (HTML5 Disclosure)</summary>
  <textarea id="note" placeholder="Write a note..."></textarea>
</details>`,
              playground: {
                html: `<h2>HTML5 Scratchpad</h2>\n<details open>\n  <summary>Click to toggle notes</summary>\n  <textarea id="noteInput" rows="4" placeholder="Type a note and save..."></textarea>\n  <div style="margin-top:8px;">\n    <button id="saveBtn">Save Note</button>\n    <span id="msg"></span>\n  </div>\n</details>`,
                css: `details {\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  padding: 12px;\n  max-width: 420px;\n}\nsummary {\n  font-weight: 600;\n  cursor: pointer;\n  margin-bottom: 10px;\n}\ntextarea {\n  width: 100%;\n  padding: 8px;\n  border-radius: 6px;\n  border: 1px solid #cbd5e1;\n}\nbutton {\n  background: #2563eb;\n  color: white;\n  border: none;\n  padding: 8px 14px;\n  border-radius: 6px;\n  cursor: pointer;\n}`,
                js: `const input = document.getElementById('noteInput');\nconst msg = document.getElementById('msg');\ninput.value = localStorage.getItem('demo_note') || '';\ndocument.getElementById('saveBtn').addEventListener('click', () => {\n  localStorage.setItem('demo_note', input.value);\n  msg.textContent = ' Saved!';\n  console.log('Saved note:', input.value);\n});`,
              },
            },
            exercise: {
              prompt: 'Add a Clear button that resets the textarea and removes the saved localStorage item.',
              hint: 'localStorage.removeItem("demo_note");',
            },
            quiz: {
              question: 'Which native HTML5 pair creates a collapsible accordion without JavaScript?',
              options: ['<collapse> & <title>', '<details> & <summary>', '<accordion> & <head>', '<menu> & <item>'],
              correctIndex: 1,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'css',
    slug: 'css',
    title: 'CSS3 & Modern Layouts',
    shortTitle: 'CSS',
    level: 'Beginner',
    duration: '6 hours',
    badgeTone: 'css',
    accentColor: 'blue',
    description:
      'Style polished interfaces with selectors, the box model, Flexbox, CSS Grid, responsive media queries, and smooth animations.',
    chapters: [
      {
        id: 'css-ch-1',
        title: 'Core Styling & Box Model',
        lessons: [
          {
            id: 'css-selectors',
            title: 'Selectors, Specificity & Properties',
            duration: '15 min',
            objectives: [
              'Target elements with class, ID, attribute, and pseudo-class selectors',
              'Understand CSS cascade and specificity order',
            ],
            sections: [
              {
                heading: 'Selectors & Cascade',
                body: 'CSS selectors determine which DOM elements receive a rule block. Classes (.btn) are reusable and preferred over IDs (#header) for maintainable styling.',
              },
            ],
            example: {
              title: 'Class & Hover Pseudo-Class',
              language: 'css',
              code: `.pill-btn {
  background: #8b5cf6;
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 8px;
  transition: transform 150ms ease, background 150ms ease;
}
.pill-btn:hover {
  background: #7c3aed;
  transform: translateY(-1px);
}`,
              playground: {
                html: `<button class="pill-btn">Primary Action</button>\n<button class="pill-btn outline">Secondary</button>`,
                css: `.pill-btn {\n  background: #8b5cf6;\n  color: #ffffff;\n  border: 1px solid #8b5cf6;\n  padding: 10px 18px;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  margin-right: 8px;\n  transition: all 150ms ease;\n}\n.pill-btn:hover {\n  background: #7c3aed;\n  transform: translateY(-1px);\n}\n.pill-btn.outline {\n  background: transparent;\n  color: #7c3aed;\n}`,
                js: `document.querySelectorAll('.pill-btn').forEach((btn) => {\n  btn.addEventListener('click', () => console.log('Clicked:', btn.textContent));\n});`,
              },
            },
            exercise: {
              prompt: 'Add a :focus-visible outline rule so keyboard users see a clear focus ring.',
              hint: '.pill-btn:focus-visible { outline: 3px solid #3b82f6; outline-offset: 2px; }',
            },
            quiz: {
              question: 'Which selector has higher specificity in CSS?',
              options: ['div p', '.card-title', '#hero-title', '*'],
              correctIndex: 2,
            },
          },
          {
            id: 'css-colors-borders',
            title: 'Colors, Backgrounds & Borders',
            duration: '14 min',
            objectives: [
              'Apply hex, rgb/rgba, and hsl colors for accessible contrast',
              'Style borders, border-radius, and subtle elevation shadows',
            ],
            sections: [
              {
                heading: 'Modern Surface Design',
                body: 'Subtle 1px borders combined with restrained box-shadow values create crisp, developer-friendly SaaS cards without overwhelming gradients.',
              },
            ],
            example: {
              title: 'Dark SaaS Feature Card',
              language: 'css',
              code: `.saas-card {
  background: #172033;
  color: #f8fafc;
  border: 1px solid #273449;
  border-radius: 14px;
  padding: 20px;
}`,
              playground: {
                html: `<div class="saas-card">\n  <span class="tag">PRO MODULE</span>\n  <h3>Dark Developer Card</h3>\n  <p>Clean borders and contrast make UI effortless to scan.</p>\n</div>`,
                css: `body { background: #0b1020; }\n.saas-card {\n  background: #172033;\n  color: #f8fafc;\n  border: 1px solid #273449;\n  border-radius: 14px;\n  padding: 20px;\n  max-width: 340px;\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.35);\n}\n.tag {\n  font-size: 11px;\n  font-weight: 700;\n  color: #c4b5fd;\n  background: rgba(139, 92, 246, 0.2);\n  padding: 4px 8px;\n  border-radius: 999px;\n}`,
                js: `console.log('Surface theme applied');`,
              },
            },
            exercise: {
              prompt: 'Change the card border color on :hover to #8b5cf6.',
              hint: '.saas-card:hover { border-color: #8b5cf6; }',
            },
            quiz: {
              question: 'Which CSS property rounds the corners of a card container?',
              options: ['corner-style', 'border-radius', 'box-round', 'edge-curve'],
              correctIndex: 1,
            },
          },
          {
            id: 'css-box-model',
            title: 'The CSS Box Model',
            duration: '18 min',
            objectives: [
              'Differentiate content, padding, border, and margin',
              'Use box-sizing: border-box to keep element dimensions predictable',
            ],
            sections: [
              {
                heading: 'Content, Padding, Border, Margin',
                body: 'Every HTML element is a rectangular box. Padding adds inner breathing room inside the border, while margin creates outer spacing between neighboring boxes.',
              },
            ],
            example: {
              title: 'Predictable Box Sizing',
              language: 'css',
              code: `* {
  box-sizing: border-box;
}
.box {
  width: 240px;
  padding: 20px;
  border: 2px solid #3b82f6;
  margin: 16px;
}`,
              playground: {
                html: `<div class="box">Box 1 (240px total width)</div>\n<div class="box alt">Box 2 (with margin spacing)</div>`,
                css: `* { box-sizing: border-box; }\n.box {\n  width: 260px;\n  padding: 18px;\n  border: 2px solid #3b82f6;\n  margin-bottom: 16px;\n  border-radius: 10px;\n  background: #eff6ff;\n  font-weight: 600;\n}\n.box.alt {\n  border-color: #8b5cf6;\n  background: #f5f3ff;\n}`,
                js: `const b = document.querySelector('.box');\nconsole.log('Rendered width:', b.getBoundingClientRect().width + 'px');`,
              },
            },
            exercise: {
              prompt: 'Adjust padding to 24px and verify via console.log that getBoundingClientRect().width stays 260px.',
              hint: 'Because box-sizing: border-box includes padding and border inside width.',
            },
            quiz: {
              question: 'Which property makes width and height include padding and border?',
              options: [
                'box-sizing: content-box',
                'box-sizing: border-box',
                'display: inline-box',
                'overflow: contain',
              ],
              correctIndex: 1,
            },
          },
        ],
      },
      {
        id: 'css-ch-2',
        title: 'Flexbox, Grid, Responsive & Motion',
        lessons: [
          {
            id: 'css-positioning',
            title: 'Display & Positioning',
            duration: '16 min',
            objectives: [
              'Contrast block, inline, inline-block, and none',
              'Use relative, absolute, fixed, and sticky positioning cleanly',
            ],
            sections: [
              {
                heading: 'Positioning Context',
                body: 'An element with position: absolute positions itself relative to its nearest ancestor with position: relative (or anything other than static).',
              },
            ],
            example: {
              title: 'Notification Badge Overlay',
              language: 'css',
              code: `.avatar-wrap {
  position: relative;
  display: inline-block;
}
.status-dot {
  position: absolute;
  bottom: 2px;
  right: 2px;
}`,
              playground: {
                html: `<div class="avatar-wrap">\n  <div class="avatar">CM</div>\n  <span class="status-dot" title="Online"></span>\n</div>`,
                css: `.avatar-wrap { position: relative; display: inline-block; }\n.avatar {\n  width: 56px; height: 56px;\n  border-radius: 50%;\n  background: #8b5cf6;\n  color: white;\n  display: grid; place-items: center;\n  font-weight: 700;\n}\n.status-dot {\n  position: absolute;\n  bottom: 2px; right: 2px;\n  width: 14px; height: 14px;\n  background: #22c55e;\n  border: 2px solid #ffffff;\n  border-radius: 50%;\n}`,
                js: `console.log('Badge positioned with relative + absolute');`,
              },
            },
            exercise: {
              prompt: 'Move the status dot to the top-right corner instead of bottom-right.',
              hint: 'Replace bottom: 2px; with top: 2px;.',
            },
            quiz: {
              question: 'Which position value keeps a header pinned to the top during scroll once reached?',
              options: ['position: static', 'position: sticky', 'position: float', 'position: relative'],
              correctIndex: 1,
            },
          },
          {
            id: 'css-flexbox',
            title: 'Flexbox Layouts',
            duration: '20 min',
            objectives: [
              'Align items across main and cross axes using justify-content and align-items',
              'Use gap and flex-wrap to build responsive toolbars and navbars',
            ],
            sections: [
              {
                heading: 'One-Dimensional Alignment',
                body: 'Flexbox excels at rows or columns: navigation bars, button groups, and centered cards. Always prefer gap over awkward child margins.',
              },
            ],
            example: {
              title: 'Responsive Navbar with Flexbox',
              language: 'css',
              code: `.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}`,
              playground: {
                html: `<header class="navbar">\n  <div class="brand">CodeMaster</div>\n  <nav class="links">\n    <a href="#">Courses</a>\n    <a href="#">Playground</a>\n    <a href="#">Projects</a>\n  </nav>\n  <button class="cta">Start</button>\n</header>`,
                css: `.navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 12px 20px;\n  background: #0f172a;\n  color: #f8fafc;\n  border-radius: 10px;\n}\n.brand { font-weight: 700; color: #c4b5fd; }\n.links { display: flex; gap: 16px; }\n.links a { color: #cbd5e1; text-decoration: none; font-size: 14px; }\n.cta { background: #8b5cf6; color: white; border: none; padding: 8px 14px; border-radius: 8px; cursor: pointer; }`,
                js: `console.log('Navbar flex items:', document.querySelector('.navbar').children.length);`,
              },
            },
            exercise: {
              prompt: 'Add flex-wrap: wrap to .navbar so items wrap gracefully on narrow screens.',
              hint: 'Add flex-wrap: wrap; inside .navbar.',
            },
            quiz: {
              question: 'In a row flex container, which property spaces children horizontally along the main axis?',
              options: ['align-items', 'justify-content', 'place-self', 'flex-basis'],
              correctIndex: 1,
            },
          },
          {
            id: 'css-grid',
            title: 'CSS Grid Two-Dimensional Layouts',
            duration: '22 min',
            objectives: [
              'Define responsive multi-column grids using repeat(auto-fit, minmax(...))',
              'Combine Grid for page structure with Flexbox inside individual cards',
            ],
            sections: [
              {
                heading: 'Auto-Responsive Grids',
                body: 'CSS Grid lets you build multi-column dashboards and card galleries in just a couple of lines using fractional units (fr) and minmax().',
              },
            ],
            example: {
              title: 'Auto-Fit Course Card Grid',
              language: 'css',
              code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 14px;
}`,
              playground: {
                html: `<div class="grid">\n  <div class="tile">HTML5</div>\n  <div class="tile">CSS3</div>\n  <div class="tile">JavaScript</div>\n  <div class="tile">Projects</div>\n</div>`,
                css: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 12px;\n}\n.tile {\n  background: #172033;\n  color: #f8fafc;\n  border: 1px solid #273449;\n  border-radius: 12px;\n  padding: 20px;\n  text-align: center;\n  font-weight: 600;\n}`,
                js: `console.log('Grid tiles:', document.querySelectorAll('.tile').length);`,
              },
            },
            exercise: {
              prompt: 'Make the first .tile span 2 columns on wider views using grid-column: span 2.',
              hint: '.tile:first-child { grid-column: span 2; background: #8b5cf6; }',
            },
            quiz: {
              question: 'What does 1fr mean in grid-template-columns?',
              options: [
                '1 fixed pixel row',
                '1 fraction of the remaining available space in the grid container',
                '1 font root unit',
                '1 frame per second',
              ],
              correctIndex: 1,
            },
          },
          {
            id: 'css-responsive',
            title: 'Responsive Design & Media Queries',
            duration: '16 min',
            objectives: [
              'Adopt a mobile-first breakpoint workflow with @media (min-width: ...)',
              'Use fluid units (rem, %, clamp) for adaptable typography',
            ],
            sections: [
              {
                heading: 'Mobile-First Breakpoints',
                body: 'Start with clean single-column mobile rules, then layer multi-column enhancements inside @media (min-width: 768px) or 1024px.',
              },
            ],
            example: {
              title: 'Fluid Typography & Breakpoints',
              language: 'css',
              code: `h1 {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
}
@media (min-width: 640px) {
  .split { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
}`,
              playground: {
                html: `<h1 class="fluid-title">Responsive UI</h1>\n<div class="split">\n  <div class="panel">Panel A</div>\n  <div class="panel">Panel B</div>\n</div>`,
                css: `.fluid-title { font-size: clamp(1.4rem, 4vw, 2.4rem); margin-bottom: 12px; }\n.split { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 520px) {\n  .split { grid-template-columns: 1fr 1fr; }\n}\n.panel {\n  background: #f1f5f9;\n  padding: 20px;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n}`,
                js: `console.log('Viewport width:', window.innerWidth + 'px');`,
              },
            },
            exercise: {
              prompt: 'Test the Mobile / Tablet / Desktop preview toggle buttons in the Playground toolbar!',
              hint: 'Click the device width buttons above the live preview pane.',
            },
            quiz: {
              question: 'Which CSS function clamps a value between a minimum, preferred fluid size, and maximum?',
              options: ['range()', 'clamp()', 'minmax()', 'calc()'],
              correctIndex: 1,
            },
          },
          {
            id: 'css-animations',
            title: 'Animations & Transitions',
            duration: '16 min',
            objectives: [
              'Create smooth 150-200ms UI transitions for interactive states',
              'Animate transform and opacity cleanly with @keyframes',
            ],
            sections: [
              {
                heading: 'Performant Motion',
                body: 'Animate transform and opacity whenever possible so the browser composites changes on the GPU without expensive layout recalculations.',
              },
            ],
            example: {
              title: 'Pulse Status Indicator',
              language: 'css',
              code: `@keyframes pulseGlow {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.25); opacity: 0.65; }
}`,
              playground: {
                html: `<div class="live-pill">\n  <span class="dot"></span>\n  Live Preview Ready\n</div>`,
                css: `.live-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: #0f172a;\n  color: #f8fafc;\n  padding: 10px 16px;\n  border-radius: 999px;\n  font-weight: 600;\n}\n.dot {\n  width: 10px; height: 10px;\n  background: #22c55e;\n  border-radius: 50%;\n  animation: pulseGlow 1.6s infinite ease-in-out;\n}\n@keyframes pulseGlow {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.3); opacity: 0.55; }\n}`,
                js: `console.log('CSS keyframe animation running');`,
              },
            },
            exercise: {
              prompt: 'Speed up the pulse animation from 1.6s to 0.9s and inspect the visual rhythm.',
              hint: 'Change 1.6s to 0.9s in the animation property.',
            },
            quiz: {
              question: 'Which two CSS properties are cheapest for browsers to animate smoothly?',
              options: [
                'width and height',
                'transform and opacity',
                'margin and padding',
                'top and left',
              ],
              correctIndex: 1,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'javascript',
    slug: 'javascript',
    title: 'JavaScript & DOM Mastery',
    shortTitle: 'JavaScript',
    level: 'Beginner to Intermediate',
    duration: '8 hours',
    badgeTone: 'js',
    accentColor: 'amber',
    description:
      'Bring web apps to life with modern ES6+ JavaScript, DOM manipulation, event handling, async/await, and REST API integration.',
    chapters: [
      {
        id: 'js-ch-1',
        title: 'Language Fundamentals',
        lessons: [
          {
            id: 'js-variables',
            title: 'Variables, Data Types & Console',
            duration: '14 min',
            objectives: [
              'Choose const by default and let when reassignment is required',
              'Identify primitive types: string, number, boolean, null, undefined',
            ],
            sections: [
              {
                heading: 'Modern Declarations: const & let',
                body: 'Avoid var in modern JavaScript. Use const for values that should not be reassigned, and let for counters or changing state.',
              },
            ],
            example: {
              title: 'Variables & Template Literals',
              language: 'javascript',
              code: `const platform = 'CodeMaster Academy';
let completedLessons = 5;
completedLessons += 1;
console.log(\`\${platform}: \${completedLessons} lessons completed\`);`,
              playground: {
                html: `<div id="output" style="font-weight:600;">Check the Console below!</div>`,
                css: `body { font-family: Inter, sans-serif; }`,
                js: `const platform = 'CodeMaster Academy';\nlet completedLessons = 5;\ncompletedLessons += 1;\nconst summary = \`\${platform}: \${completedLessons} lessons completed\`;\nconsole.log(summary);\ndocument.getElementById('output').textContent = summary;`,
              },
            },
            exercise: {
              prompt: 'Declare a const userName and log a personalized greeting to the console.',
              hint: 'const userName = "Alex"; console.log(`Hello, ${userName}!`);',
            },
            quiz: {
              question: 'Which keyword should you use by default when declaring a variable that will not be reassigned?',
              options: ['var', 'let', 'const', 'static'],
              correctIndex: 2,
            },
          },
          {
            id: 'js-conditions-loops',
            title: 'Operators, Conditions & Loops',
            duration: '18 min',
            objectives: [
              'Use strict equality (===) instead of loose equality (==)',
              'Iterate cleanly with for, for...of, and array methods',
            ],
            sections: [
              {
                heading: 'Strict Comparisons & Control Flow',
                body: 'Always prefer === and !== to prevent unexpected type coercion bugs like "5" == 5 returning true.',
              },
            ],
            example: {
              title: 'Streak Tier Evaluator',
              language: 'javascript',
              code: `const streakDays = 7;
if (streakDays >= 7) {
  console.log('Badge unlocked: Weekly Warrior!');
} else {
  console.log('Keep coding daily!');
}`,
              playground: {
                html: `<ul id="list"></ul>`,
                css: `li { margin: 6px 0; font-weight: 500; }`,
                js: `const topics = ['HTML', 'CSS', 'JavaScript'];\nconst list = document.getElementById('list');\nfor (const topic of topics) {\n  const li = document.createElement('li');\n  li.textContent = 'Mastered: ' + topic;\n  list.appendChild(li);\n  console.log('Added:', topic);\n}`,
              },
            },
            exercise: {
              prompt: 'Add "APIs" to the topics array and run the loop again.',
              hint: `const topics = ['HTML', 'CSS', 'JavaScript', 'APIs'];`,
            },
            quiz: {
              question: 'What does 5 === "5" evaluate to in JavaScript?',
              options: ['true', 'false', 'undefined', 'NaN'],
              correctIndex: 1,
            },
          },
          {
            id: 'js-functions-arrays',
            title: 'Functions, Arrays & Objects',
            duration: '22 min',
            objectives: [
              'Write pure functions and arrow functions',
              'Transform arrays with map, filter, and reduce',
            ],
            sections: [
              {
                heading: 'Declarative Array Methods',
                body: 'Instead of mutating arrays in manual loops, use .filter() to select matching items and .map() to transform each item into a new array.',
              },
            ],
            example: {
              title: 'Filtering Completed Challenges',
              language: 'javascript',
              code: `const challenges = [
  { title: 'Sum Array', passed: true, points: 20 },
  { title: 'Debounce', passed: false, points: 50 },
];
const score = challenges
  .filter((c) => c.passed)
  .reduce((total, c) => total + c.points, 0);
console.log('Total score:', score);`,
              playground: {
                html: `<div id="scoreCard"></div>`,
                css: `#scoreCard { font-size: 18px; font-weight: 700; color: #6d28d9; }`,
                js: `const challenges = [\n  { title: 'Sum Array', passed: true, points: 20 },\n  { title: 'Palindrome', passed: true, points: 30 },\n  { title: 'Debounce', passed: false, points: 50 },\n];\nconst passed = challenges.filter((c) => c.passed);\nconst score = passed.reduce((sum, c) => sum + c.points, 0);\nconsole.log('Passed challenges:', passed.map((c) => c.title));\ndocument.getElementById('scoreCard').textContent = \`Earned \${score} XP across \${passed.length} challenges\`;`,
              },
            },
            exercise: {
              prompt: 'Mark "Debounce" as passed: true and check the updated total XP.',
              hint: 'Change passed: false to passed: true on the third object.',
            },
            quiz: {
              question: 'Which array method creates a new array containing only elements that pass a test function?',
              options: ['.map()', '.filter()', '.forEach()', '.push()'],
              correctIndex: 1,
            },
          },
        ],
      },
      {
        id: 'js-ch-2',
        title: 'DOM, Events, ES6+ & Async APIs',
        lessons: [
          {
            id: 'js-dom-events',
            title: 'DOM Manipulation & Events',
            duration: '20 min',
            objectives: [
              'Select and update DOM nodes with querySelector and textContent',
              'Attach interactive click and input event listeners',
            ],
            sections: [
              {
                heading: 'Event-Driven Interfaces',
                body: 'Use addEventListener to respond to clicks, keystrokes, and form submissions without mixing inline onclick attributes into your HTML.',
              },
            ],
            example: {
              title: 'Interactive Click Counter',
              language: 'javascript',
              code: `let count = 0;
document.querySelector('#inc').addEventListener('click', () => {
  count += 1;
  document.querySelector('#count').textContent = count;
});`,
              playground: {
                html: `<div class="counter">\n  <h2>Live Counter: <span id="count">0</span></h2>\n  <button id="dec">-1</button>\n  <button id="inc">+1</button>\n</div>`,
                css: `.counter { font-family: Inter, sans-serif; }\nbutton { padding: 8px 16px; border-radius: 8px; border: none; background: #8b5cf6; color: white; font-weight: 600; cursor: pointer; margin-right: 6px; }`,
                js: `let count = 0;\nconst display = document.getElementById('count');\ndocument.getElementById('inc').addEventListener('click', () => {\n  count += 1;\n  display.textContent = count;\n  console.log('Incremented to', count);\n});\ndocument.getElementById('dec').addEventListener('click', () => {\n  count -= 1;\n  display.textContent = count;\n  console.log('Decremented to', count);\n});`,
              },
            },
            exercise: {
              prompt: 'Add a Reset button that sets count back to 0.',
              hint: 'Add <button id="reset">Reset</button> and attach a click listener.',
            },
            quiz: {
              question: 'Which property is safer for inserting plain user text into an element without executing HTML?',
              options: ['innerHTML', 'textContent', 'outerHTML', 'document.write'],
              correctIndex: 1,
            },
          },
          {
            id: 'js-es6',
            title: 'ES6+ Destructuring, Spread & Modules',
            duration: '18 min',
            objectives: [
              'Extract properties cleanly with object and array destructuring',
              'Clone and merge immutable state with the spread (...) operator',
            ],
            sections: [
              {
                heading: 'Immutable Updates with Spread',
                body: 'Destructuring and spread syntax make React and modern vanilla JavaScript concise and predictable.',
              },
            ],
            example: {
              title: 'Destructuring & Spread',
              language: 'javascript',
              code: `const user = { name: 'Priya', track: 'Frontend', xp: 420 };
const { name, xp } = user;
const updated = { ...user, xp: xp + 80 };
console.log(name, updated);`,
              playground: {
                html: `<pre id="jsonOut"></pre>`,
                css: `pre { background: #0f172a; color: #93c5fd; padding: 14px; border-radius: 10px; }`,
                js: `const user = { name: 'Priya', track: 'Frontend', xp: 420 };\nconst { name, xp } = user;\nconst updated = { ...user, xp: xp + 80, badge: 'ES6 Pro' };\nconsole.log('Updated profile for', name, updated);\ndocument.getElementById('jsonOut').textContent = JSON.stringify(updated, null, 2);`,
              },
            },
            exercise: {
              prompt: 'Destructure badge from updated and log it to the console.',
              hint: 'const { badge } = updated; console.log(badge);',
            },
            quiz: {
              question: 'What does { ...obj, role: "admin" } do?',
              options: [
                'Deletes all properties from obj',
                'Creates a shallow copy of obj with role set to "admin"',
                'Converts obj to an array',
                'Throws a syntax error',
              ],
              correctIndex: 1,
            },
          },
          {
            id: 'js-async-api',
            title: 'Promises, Async/Await & API Integration',
            duration: '24 min',
            objectives: [
              'Handle asynchronous tasks cleanly using async/await and try/catch',
              'Simulate and inspect JSON API responses in the browser',
            ],
            sections: [
              {
                heading: 'Writing Clean Async Code',
                body: 'Always wrap await calls in try/catch blocks so network failures or invalid responses display clear user-friendly error states.',
              },
            ],
            example: {
              title: 'Async Data Loader with Error Handling',
              language: 'javascript',
              code: `async function loadLessons() {
  try {
    const data = await Promise.resolve(['HTML', 'CSS', 'JS']);
    console.log('Loaded:', data);
  } catch (err) {
    console.error(err);
  }
}
loadLessons();`,
              playground: {
                html: `<button id="loadBtn">Fetch Mock Weather</button>\n<div id="weatherBox" style="margin-top:12px;"></div>`,
                css: `button { background: #3b82f6; color: white; border: none; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; }\n#weatherBox { padding: 12px; border-radius: 8px; background: #f8fafc; border: 1px solid #cbd5e1; }`,
                js: `function mockWeatherApi(city) {\n  return new Promise((resolve) => {\n    setTimeout(() => resolve({ city, tempC: 28, condition: 'Clear Sky' }), 350);\n  });\n}\n\ndocument.getElementById('loadBtn').addEventListener('click', async () => {\n  const box = document.getElementById('weatherBox');\n  box.textContent = 'Loading...';\n  try {\n    const data = await mockWeatherApi('Hyderabad');\n    box.textContent = \`\${data.city}: \${data.tempC}°C — \${data.condition}\`;\n    console.log('API response:', data);\n  } catch (err) {\n    console.error('Failed:', err);\n  }\n});`,
              },
            },
            exercise: {
              prompt: 'Change the city passed to mockWeatherApi and include humidity in the returned object.',
              hint: 'resolve({ city, tempC: 28, condition: "Clear Sky", humidity: "45%" })',
            },
            quiz: {
              question: 'Which statement handles errors thrown inside an async function using await?',
              options: ['if / else', 'try / catch', 'switch / case', 'return / break'],
              correctIndex: 1,
            },
          },
        ],
      },
    ],
  },
];

export function getAllLessonsFlat() {
  const list = [];
  for (const course of COURSES) {
    for (const chapter of course.chapters) {
      for (const lesson of chapter.lessons) {
        list.push({
          ...lesson,
          courseId: course.id,
          courseTitle: course.title,
          courseShort: course.shortTitle,
          chapterTitle: chapter.title,
        });
      }
    }
  }
  return list;
}
