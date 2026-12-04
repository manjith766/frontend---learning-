export const PRACTICAL_PROJECTS = [
  {
    id: 'proj-portfolio',
    title: 'Developer Portfolio Website',
    category: 'HTML & CSS',
    difficulty: 'Beginner',
    estimatedTime: '45 min',
    technologies: ['HTML5', 'CSS Grid', 'Flexbox'],
    accent: 'from-[#8B5CF6]/20 to-[#3B82F6]/20',
    description:
      'Build a responsive personal developer portfolio featuring a hero bio, skill badges, project cards, and a clean contact section.',
    objectives: [
      'Structure semantic <header>, <main>, <section>, and <footer> landmarks',
      'Create a responsive two-column hero and auto-fit skill grid',
      'Style accessible focus states and hover transitions',
    ],
    starterCode: {
      html: `<header class="hero">
  <span class="badge">Frontend Developer</span>
  <h1>Hi, I'm Alex Rivera</h1>
  <p>I build fast, accessible web interfaces with HTML, CSS, and JavaScript.</p>
  <a href="#contact" class="btn">Contact Me</a>
</header>

<section class="skills">
  <h2>Core Skills</h2>
  <div class="skill-grid">
    <div class="card">Semantic HTML5</div>
    <div class="card">Flexbox & Grid</div>
    <div class="card">Modern ES6+ JS</div>
  </div>
</section>

<section id="contact" class="contact">
  <h2>Get in Touch</h2>
  <p>Email: alex@codemaster.dev</p>
</section>`,
      css: `body { background: #0f172a; color: #f8fafc; padding: 24px; }
.hero { max-width: 680px; margin-bottom: 32px; }
.badge { background: #8b5cf6; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.btn { display: inline-block; margin-top: 12px; background: #3b82f6; color: #fff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 600; }
.skill-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-top: 12px; }
.card { background: #1e293b; border: 1px solid #334155; padding: 16px; border-radius: 10px; font-weight: 500; }
.contact { margin-top: 32px; padding-top: 20px; border-top: 1px solid #334155; }`,
      js: `console.log('Portfolio loaded with', document.querySelectorAll('.card').length, 'skills');`,
    },
  },
  {
    id: 'proj-login',
    title: 'Interactive Login & Signup Page',
    category: 'HTML, CSS & JS',
    difficulty: 'Beginner',
    estimatedTime: '60 min',
    technologies: ['HTML Forms', 'CSS', 'JS Validation'],
    accent: 'from-[#3B82F6]/20 to-[#22C55E]/20',
    description:
      'Design an authentication card with tab switching between Login and Register, password visibility toggle, and client-side validation.',
    objectives: [
      'Build accessible form labels and required input states',
      'Toggle password visibility dynamically with JavaScript',
      'Show clear inline validation errors before submission',
    ],
    starterCode: {
      html: `<div class="auth-card">
  <h2>Welcome Back</h2>
  <form id="loginForm" novalidate>
    <label for="email">Email Address</label>
    <input id="email" type="email" placeholder="you@example.com" />
    <label for="pwd">Password</label>
    <div class="pwd-row">
      <input id="pwd" type="password" placeholder="Min 6 characters" />
      <button type="button" id="togglePwd">Show</button>
    </div>
    <p id="errorMsg" class="error"></p>
    <button type="submit" class="submit-btn">Sign In</button>
  </form>
</div>`,
      css: `body { background: #0b1020; color: #f8fafc; display: grid; place-items: center; min-height: 90vh; }
.auth-card { width: 100%; max-width: 340px; background: #172033; border: 1px solid #273449; border-radius: 14px; padding: 24px; }
label { display: block; font-size: 13px; color: #94a3b8; margin: 12px 0 6px; }
input { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #273449; background: #0b1020; color: #fff; }
.pwd-row { display: flex; gap: 6px; }
#togglePwd { background: #1e293b; color: #cbd5e1; border: 1px solid #273449; border-radius: 8px; padding: 0 12px; cursor: pointer; }
.submit-btn { width: 100%; margin-top: 16px; padding: 10px; border: none; border-radius: 8px; background: #8b5cf6; color: #fff; font-weight: 600; cursor: pointer; }
.error { color: #fca5a5; font-size: 12px; min-height: 18px; margin-top: 8px; }`,
      js: `const pwd = document.getElementById('pwd');
const toggle = document.getElementById('togglePwd');
toggle.addEventListener('click', () => {
  const hidden = pwd.type === 'password';
  pwd.type = hidden ? 'text' : 'password';
  toggle.textContent = hidden ? 'Hide' : 'Show';
});
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const error = document.getElementById('errorMsg');
  if (!email.includes('@') || pwd.value.length < 6) {
    error.textContent = 'Enter a valid email and 6+ char password.';
    return;
  }
  error.textContent = '';
  console.log('Signed in:', email);
});`,
    },
  },
  {
    id: 'proj-calculator',
    title: 'Interactive JavaScript Calculator',
    category: 'JavaScript',
    difficulty: 'Intermediate',
    estimatedTime: '60 min',
    technologies: ['CSS Grid', 'JavaScript', 'Event Delegation'],
    accent: 'from-amber-500/20 to-[#8B5CF6]/20',
    description:
      'Implement a crisp dark-mode calculator supporting addition, subtraction, multiplication, division, and clear/reset actions.',
    objectives: [
      'Arrange keypad buttons cleanly using CSS Grid',
      'Use event delegation on the button container',
      'Safely compute arithmetic operations without eval()',
    ],
    starterCode: {
      html: `<div class="calc">
  <div id="display" class="display">0</div>
  <div class="keys" id="keys">
    <button data-op="C" class="span-2 muted">Clear</button>
    <button data-op="/">÷</button>
    <button data-op="*">×</button>
    <button data-num="7">7</button><button data-num="8">8</button><button data-num="9">9</button><button data-op="-">−</button>
    <button data-num="4">4</button><button data-num="5">5</button><button data-num="6">6</button><button data-op="+">+</button>
    <button data-num="1">1</button><button data-num="2">2</button><button data-num="3">3</button><button data-op="=" class="eq">=</button>
    <button data-num="0" class="span-2">0</button><button data-num=".">.</button>
  </div>
</div>`,
      css: `body { background: #0b1020; display: grid; place-items: center; min-height: 90vh; }
.calc { width: 260px; background: #172033; border: 1px solid #273449; border-radius: 16px; padding: 16px; }
.display { background: #0b1020; color: #f8fafc; font-family: monospace; font-size: 26px; text-align: right; padding: 14px; border-radius: 10px; margin-bottom: 12px; }
.keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
button { padding: 14px 0; border-radius: 8px; border: none; background: #1e293b; color: #f8fafc; font-weight: 600; cursor: pointer; }
button:hover { background: #334155; }
.span-2 { grid-column: span 2; }
.eq { background: #8b5cf6; }
.muted { background: #334155; }`,
      js: `let current = '0', prev = '', operator = '';
const display = document.getElementById('display');
function compute(a, op, b) {
  const x = parseFloat(a), y = parseFloat(b);
  if (op === '+') return x + y;
  if (op === '-') return x - y;
  if (op === '*') return x * y;
  if (op === '/') return y === 0 ? 'Err' : x / y;
  return y;
}
document.getElementById('keys').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.num) {
    current = current === '0' ? btn.dataset.num : current + btn.dataset.num;
  } else if (btn.dataset.op === 'C') {
    current = '0'; prev = ''; operator = '';
  } else if (btn.dataset.op === '=') {
    if (prev && operator) {
      current = String(compute(prev, operator, current));
      prev = ''; operator = '';
    }
  } else if (btn.dataset.op) {
    prev = current; operator = btn.dataset.op; current = '0';
  }
  display.textContent = current;
});`,
    },
  },
  {
    id: 'proj-weather',
    title: 'Weather Dashboard App',
    category: 'HTML, CSS, JS & API',
    difficulty: 'Intermediate',
    estimatedTime: '75 min',
    technologies: ['Async/Await', 'JSON', 'DOM UI'],
    accent: 'from-[#3B82F6]/20 to-cyan-500/20',
    description:
      'Build an interactive city weather dashboard with async state loading, temperature metrics, and forecast cards.',
    objectives: [
      'Handle loading, success, and empty city states cleanly',
      'Render structured JSON weather payloads into DOM cards',
      'Support instant city switching without page reloads',
    ],
    starterCode: {
      html: `<div class="weather-app">
  <h2>City Weather</h2>
  <div class="search-row">
    <select id="citySelect">
      <option value="Hyderabad">Hyderabad</option>
      <option value="Bengaluru">Bengaluru</option>
      <option value="San Francisco">San Francisco</option>
      <option value="London">London</option>
    </select>
    <button id="refreshBtn">Check</button>
  </div>
  <div id="result" class="result-card">Select a city and click Check.</div>
</div>`,
      css: `body { background: #0b1020; color: #f8fafc; padding: 24px; }
.weather-app { max-width: 380px; background: #172033; border: 1px solid #273449; border-radius: 14px; padding: 20px; }
.search-row { display: flex; gap: 8px; margin: 12px 0; }
select { flex: 1; padding: 9px; border-radius: 8px; background: #0b1020; color: #fff; border: 1px solid #273449; }
button { padding: 9px 16px; border-radius: 8px; border: none; background: #3b82f6; color: #fff; font-weight: 600; cursor: pointer; }
.result-card { background: #111827; border: 1px solid #273449; padding: 16px; border-radius: 10px; }`,
      js: `const WEATHER_DATA = {
  Hyderabad: { temp: 31, condition: 'Sunny', humidity: '42%' },
  Bengaluru: { temp: 24, condition: 'Partly Cloudy', humidity: '58%' },
  'San Francisco': { temp: 17, condition: 'Coastal Breeze', humidity: '66%' },
  London: { temp: 14, condition: 'Light Rain', humidity: '74%' },
};
document.getElementById('refreshBtn').addEventListener('click', async () => {
  const city = document.getElementById('citySelect').value;
  const box = document.getElementById('result');
  box.textContent = 'Fetching forecast...';
  await new Promise((r) => setTimeout(r, 250));
  const w = WEATHER_DATA[city];
  box.innerHTML = \`<strong>\${city}</strong><div style="font-size:28px;margin:6px 0;">\${w.temp}°C</div><div>\${w.condition} · Humidity \${w.humidity}</div>\`;
  console.log('Loaded weather for', city, w);
});`,
    },
  },
  {
    id: 'proj-todo',
    title: 'Todo App with Local Storage',
    category: 'JavaScript',
    difficulty: 'Intermediate',
    estimatedTime: '65 min',
    technologies: ['JavaScript', 'LocalStorage', 'DOM'],
    accent: 'from-[#22C55E]/20 to-[#3B82F6]/20',
    description:
      'Create a persistent task manager where learners can add, complete, filter, and delete tasks stored in localStorage.',
    objectives: [
      'Persist structured arrays using JSON.stringify and localStorage',
      'Toggle task completion status and filter active tasks',
      'Update the DOM efficiently after state mutations',
    ],
    starterCode: {
      html: `<div class="todo-wrap">
  <h2>Sprint Tasks</h2>
  <form id="todoForm" class="row">
    <input id="taskInput" placeholder="Add a coding task..." required />
    <button type="submit">Add</button>
  </form>
  <ul id="taskList"></ul>
</div>`,
      css: `body { background: #0b1020; color: #f8fafc; padding: 24px; }
.todo-wrap { max-width: 400px; background: #172033; border: 1px solid #273449; border-radius: 14px; padding: 20px; }
.row { display: flex; gap: 8px; margin-bottom: 14px; }
input { flex: 1; padding: 9px; border-radius: 8px; border: 1px solid #273449; background: #0b1020; color: #fff; }
button { background: #22c55e; color: #052e16; font-weight: 700; border: none; border-radius: 8px; padding: 0 14px; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
li { display: flex; justify-content: space-between; align-items: center; background: #111827; padding: 10px 12px; border-radius: 8px; border: 1px solid #273449; }
li.done span { text-decoration: line-through; color: #94a3b8; }`,
      js: `let tasks = JSON.parse(localStorage.getItem('cm_demo_todos') || '[{"id":1,"text":"Build Flexbox navbar","done":true}]');
const list = document.getElementById('taskList');
function render() {
  localStorage.setItem('cm_demo_todos', JSON.stringify(tasks));
  list.innerHTML = '';
  tasks.forEach((t) => {
    const li = document.createElement('li');
    if (t.done) li.className = 'done';
    li.innerHTML = \`<span style="cursor:pointer">\${t.text}</span><button style="background:#ef4444;color:#fff;padding:4px 8px;font-size:12px;">Del</button>\`;
    li.querySelector('span').onclick = () => { t.done = !t.done; render(); };
    li.querySelector('button').onclick = () => { tasks = tasks.filter((x) => x.id !== t.id); render(); };
    list.appendChild(li);
  });
}
document.getElementById('todoForm').onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById('taskInput');
  if (!inp.value.trim()) return;
  tasks.push({ id: Date.now(), text: inp.value.trim(), done: false });
  inp.value = '';
  render();
};
render();`,
    },
  },
  {
    id: 'proj-ecommerce',
    title: 'E-Commerce Product & Cart UI',
    category: 'Complete Frontend',
    difficulty: 'Advanced',
    estimatedTime: '90 min',
    technologies: ['HTML5', 'CSS Grid', 'JS State'],
    accent: 'from-[#8B5CF6]/20 to-pink-500/20',
    description:
      'Create a sleek storefront with category filters, responsive product cards, add-to-cart controls, and live subtotal calculation.',
    objectives: [
      'Render dynamic product grids from JavaScript data',
      'Implement category filtering and cart quantity state',
      'Compute live cart totals with formatted currency',
    ],
    starterCode: {
      html: `<div class="store">
  <div class="top">
    <h2>DevGear Store</h2>
    <div class="cart-pill">Cart: <span id="cartCount">0</span> ($<span id="cartTotal">0</span>)</div>
  </div>
  <div id="products" class="grid"></div>
</div>`,
      css: `body { background: #0b1020; color: #f8fafc; padding: 20px; }
.top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.cart-pill { background: #8b5cf6; padding: 6px 12px; border-radius: 999px; font-weight: 600; font-size: 13px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
.prod { background: #172033; border: 1px solid #273449; border-radius: 12px; padding: 14px; }
.prod button { width: 100%; margin-top: 10px; padding: 8px; border: none; border-radius: 8px; background: #3b82f6; color: #fff; font-weight: 600; cursor: pointer; }`,
      js: `const ITEMS = [
  { id: 1, name: 'Mechanical Keycap Set', price: 39 },
  { id: 2, name: 'USB-C Dock Pro', price: 79 },
  { id: 3, name: 'Desk Mat XL', price: 24 },
];
let cart = [];
const wrap = document.getElementById('products');
ITEMS.forEach((item) => {
  const card = document.createElement('div');
  card.className = 'prod';
  card.innerHTML = \`<strong>\${item.name}</strong><div style="color:#94a3b8;margin-top:4px;">$\${item.price}</div><button>Add to Cart</button>\`;
  card.querySelector('button').onclick = () => {
    cart.push(item);
    document.getElementById('cartCount').textContent = cart.length;
    document.getElementById('cartTotal').textContent = cart.reduce((s, i) => s + i.price, 0);
    console.log('Added to cart:', item.name);
  };
  wrap.appendChild(card);
});`,
    },
  },
];
