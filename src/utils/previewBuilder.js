/**
 * Builds an isolated HTML document for the sandboxed preview iframe.
 * Supports both vanilla HTML/CSS/JS and React/JSX mode.
 * Captures console logs and runtime errors and posts them back via postMessage.
 */
export function buildPreviewSrcDoc({
  html = '',
  css = '',
  js = '',
  mode = 'js',
  runId = 'default',
}) {
  const safeRunId = JSON.stringify(String(runId));
  const escapedJs = String(js).replace(/<\/script>/gi, '<\\/script>');
  const isReact = mode === 'react' || /\bReact\b|<[A-Z][A-Za-z0-9]*[\s/>]/.test(js);

  const consoleBridge = `
      (function () {
        var RUN_ID = ${safeRunId};
        function serialize(arg) {
          if (arg === undefined) return 'undefined';
          if (arg === null) return 'null';
          if (typeof arg === 'string') return arg;
          if (arg instanceof Error) return arg.name + ': ' + arg.message;
          try {
            return JSON.stringify(arg, null, 2);
          } catch (e) {
            return String(arg);
          }
        }
        function emit(level, args) {
          try {
            window.parent.postMessage({
              source: 'codemaster-preview',
              runId: RUN_ID,
              level: level,
              message: Array.prototype.slice.call(args).map(serialize).join(' '),
              timestamp: new Date().toLocaleTimeString()
            }, '*');
          } catch (e) {}
        }
        ['log', 'info', 'warn', 'error'].forEach(function (method) {
          var original = console[method];
          console[method] = function () {
            emit(method, arguments);
            if (original) return original.apply(console, arguments);
          };
        });
        window.addEventListener('error', function (event) {
          var loc = event.lineno ? ' (line ' + event.lineno + ')' : '';
          emit('error', [(event.message || 'Runtime Error') + loc]);
        });
        window.addEventListener('unhandledrejection', function (event) {
          emit('error', ['Unhandled Promise Rejection: ' + serialize(event.reason)]);
        });
      })();`;

  if (isReact) {
    const reactBootstrap = `
      if (typeof window.React === 'undefined' || typeof window.ReactDOM === 'undefined' || typeof window.Babel === 'undefined') {
        var rootEl = document.getElementById('root') || document.body;
        rootEl.innerHTML = '<div style="padding:12px;border:1px solid #f59e0b;border-radius:8px;background:#fffbeb;color:#92400e;font-size:13px;">React/Babel CDN could not be reached in offline mode. Standard JS/HTML/CSS exercises continue to run locally.</div>';
        console.warn('React/Babel runtime requires network CDN access in browser preview.');
      } else {
        try {
          var codeToRun = ${JSON.stringify(js)} + "\\n;if (typeof App !== 'undefined') { const _r = document.getElementById('root') || document.body.appendChild(Object.assign(document.createElement('div'), {id:'root'})); ReactDOM.createRoot(_r).render(React.createElement(App)); }";
          var compiled = Babel.transform(codeToRun, { presets: ['react'] }).code;
          eval(compiled);
        } catch (err) {
          console.error(err);
        }
      }
    `;

    return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 16px;
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #0f172a;
        background: #ffffff;
        line-height: 1.5;
      }
      ${css}
    </style>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  </head>
  <body>
    ${html || '<div id="root"></div>'}
    <script>${consoleBridge}</script>
    <script>${reactBootstrap}</script>
  </body>
</html>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 16px;
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #0f172a;
        background: #ffffff;
        line-height: 1.5;
      }
      ${css}
    </style>
  </head>
  <body>
    ${html}
    <script>${consoleBridge}</script>
    <script>
      try {
        ${escapedJs}
      } catch (err) {
        console.error(err);
      }
    </script>
  </body>
</html>`;
}

export function buildDownloadableHtml({ title = 'CodeMaster Project', html = '', css = '', js = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
${css}
  </style>
</head>
<body>
${html}
  <script>
${js}
  </script>
</body>
</html>
`;
}
