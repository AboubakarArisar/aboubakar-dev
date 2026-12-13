const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const html = fs.readFileSync('index.html', 'utf8');
JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const tags = new Map();
const document = {
  title: '',
  querySelector(selector) {
    const attributes = tags.get(selector) ?? {};
    tags.set(selector, attributes);
    return {
      setAttribute: (key, value) => { attributes[key] = value; },
      removeAttribute: key => { delete attributes[key]; },
    };
  },
};
let pathname = '/';
const context = {
  exports: {}, document,
  require: name => name === 'react'
    ? { useEffect: callback => callback() }
    : { useLocation: () => ({ pathname }) },
};
const { outputText } = ts.transpileModule(fs.readFileSync('src/components/Seo.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
vm.runInNewContext(outputText, context);
for (pathname of ['/', '/projects', '/about', '/experience', '/contact', '/missing', '/projects/']) {
  context.exports.default();
  const known = pathname !== '/missing';
  assert.equal(tags.get('meta[name="robots"]').content.startsWith('noindex'), !known);
  assert.equal(tags.get('meta[property="og:title"]').content, document.title);
  assert.equal(tags.get('link[rel="canonical"]').href, known
    ? `https://www.aboubakarisar.tech${pathname.replace(/\/+$/, '') || '/'}` : undefined);
  assert(document.title.includes('Abou Bakar Arisar'));
  if (known) assert(fs.readFileSync('public/sitemap.xml', 'utf8').includes(tags.get('link[rel="canonical"]').href));
}
console.log('SEO route metadata, canonical URLs, noindex recovery, sitemap and structured data checks passed.');
