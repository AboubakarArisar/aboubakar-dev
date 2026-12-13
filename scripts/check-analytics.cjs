const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const { outputText } = ts.transpileModule(fs.readFileSync('src/components/Analytics.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
});
let pathname = '/';
const state = [];
let cursor = 0;
const ref = { current: null };
const scripts = [];
const window = {};
const location = { hostname: 'www.aboubakarisar.tech', origin: 'https://www.aboubakarisar.tech' };
const context = {
  exports: {}, window, location, console,
  document: { title: 'Portfolio', referrer: 'https://example.com/?private=value', createElement: () => ({}), head: { append: script => scripts.push(script) } },
  localStorage: { getItem: () => null, setItem: () => {} },
  require: name => name === 'react' ? {
    useEffect: callback => callback(),
    useRef: () => ref,
    useState: initial => { const i = cursor++; if (!(i in state)) state[i] = typeof initial === 'function' ? initial() : initial; return [state[i], value => { state[i] = value; }]; },
  } : name === 'react-router-dom' ? { useLocation: () => ({ pathname }) } : require(name),
};
vm.runInNewContext(outputText, context);
const render = () => { cursor = 0; context.exports.default(); };
render();
assert.equal(scripts.length, 0, 'No Google script before consent');
state[0] = 'accepted';
render(); render();
assert.equal(scripts.length, 1);
const views = () => window.dataLayer.filter(command => command[1] === 'page_view');
assert.equal(views().length, 1, 'Repeated effects must not duplicate pageviews');
assert.equal(views()[0][2].page_referrer, 'https://example.com/');
pathname = '/projects'; render();
assert.equal(views().length, 2);
assert.equal(views()[1][2].page_referrer, 'https://www.aboubakarisar.tech/');
state[0] = 'declined'; render();
assert.equal(window['ga-disable-G-DSFY6LQH7Z'], true);
pathname = '/contact'; render();
assert.equal(views().length, 2, 'Declined visits must not be measured');
location.hostname = 'localhost'; state[0] = 'accepted'; render();
assert.equal(views().length, 2, 'Local visits must not be measured');
console.log('Analytics consent, opt-out, route views, deduplication, referrer sanitization and local exclusion passed.');
