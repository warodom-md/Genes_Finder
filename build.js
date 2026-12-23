#!/usr/bin/env node
// Builds genes-finder.html from genes-finder-src/:
//   data.js + app.jsx -> plain JavaScript (Babel React preset), minified with terser
//   styles.css + tailwind.config.js -> static minified CSS (Tailwind 3)
//   shell.html -> single self-contained offline-capable HTML file

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, execSync } = require('child_process');
process.env.BROWSERSLIST_IGNORE_OLD_DATA = '1';

const ROOT = __dirname;
const SRC = path.join(ROOT, 'genes-finder-src');
const OUT = path.join(ROOT, 'genes-finder.html');
const TOOLS = path.join(process.env.LOCALAPPDATA || os.homedir(), 'med-apps-build');
const DEPS = { tailwindcss: '3.4.17', '@babel/standalone': '7.26.4', react: '18.3.1', 'react-dom': '18.3.1', terser: '5.36.0' };
const VENDOR = ['react/umd/react.production.min.js', 'react-dom/umd/react-dom.production.min.js'];

function ensureTools() {
  const missing = Object.keys(DEPS).filter(d => !fs.existsSync(path.join(TOOLS, 'node_modules', d, 'package.json')));
  if (!missing.length) return;
  console.log(`Installing build tools into ${TOOLS} ...`);
  fs.mkdirSync(TOOLS, { recursive: true });
  if (!fs.existsSync(path.join(TOOLS, 'package.json'))) {
    fs.writeFileSync(path.join(TOOLS, 'package.json'), JSON.stringify({ name: 'med-apps-build', private: true }, null, 2));
  }
  const pkgs = Object.entries(DEPS).map(([n, v]) => `${n}@${v}`).join(' ');
  execSync(`npm install --no-audit --no-fund ${pkgs}`, { cwd: TOOLS, stdio: 'inherit' });
}

function buildCss() {
  const tmp = path.join(os.tmpdir(), `genes-finder-${process.pid}.css`);
  const cli = path.join(TOOLS, 'node_modules', 'tailwindcss', 'lib', 'cli.js');
  execFileSync(process.execPath, [cli, '-c', path.join(SRC, 'tailwind.config.js'), '-i', path.join(SRC, 'styles.css'), '-o', tmp, '--minify'], { stdio: 'inherit', env: process.env });
  const css = fs.readFileSync(tmp, 'utf8');
  fs.unlinkSync(tmp);
  return css;
}

async function buildJs(filename, isJsx) {
  const code = fs.readFileSync(path.join(SRC, filename), 'utf8');
  let plain = code;
  if (isJsx) {
    const Babel = require(path.join(TOOLS, 'node_modules', '@babel/standalone'));
    plain = Babel.transform(code, { presets: ['react'], filename, compact: false }).code;
  }
  if (process.argv.includes('--no-minify')) return plain;
  const { minify } = require(path.join(TOOLS, 'node_modules', 'terser'));
  const out = await minify(plain, { compress: { passes: 2 }, mangle: true, toplevel: false, format: { comments: false } });
  if (!out.code) throw new Error(`terser produced no output for ${filename}`);
  return out.code;
}

(async () => {
  ensureTools();
  const started = Date.now();
  const css = buildCss();
  const dataJs = await buildJs('data.js', false);
  const appJs = await buildJs('app.jsx', true);
  const shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');
  const read = (v) => fs.readFileSync(path.join(TOOLS, 'node_modules', v), 'utf8').replace(/<\/script/gi, '<\\/script');
  const vendor = VENDOR.map(v => `<script>\n${read(v)}\n</script>`).join('\n');
  if (/<\/script/i.test(dataJs) || /<\/script/i.test(appJs)) throw new Error('Code contains literal </script');
  const html = shell
    .replace('<!--__VENDOR__-->', () => vendor)
    .replace('/*__CSS__*/', () => css)
    .replace('/*__DATA__*/', () => dataJs)
    .replace('/*__JS__*/', () => appJs);
  fs.writeFileSync(OUT, html);
  const gz = require('zlib').gzipSync(html).length;
  console.log(`Built ${path.relative(ROOT, OUT)}: ${(html.length / 1024).toFixed(0)} KB (${(gz / 1024).toFixed(0)} KB gzipped; CSS ${(css.length / 1024).toFixed(0)} KB, Data ${(dataJs.length / 1024).toFixed(0)} KB, App ${(appJs.length / 1024).toFixed(0)} KB) in ${Date.now() - started} ms`);
})().catch((e) => { console.error('Build failed:', e); process.exit(1); });
