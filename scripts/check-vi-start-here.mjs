#!/usr/bin/env node
// Checks the Vietnamese translations of platform/start-here.
// Usage: node scripts/check-vi-start-here.mjs [--repo <docs repo root>]
//
// Fails when:
// - docusaurus.config.ts does not enable the `vi` locale (or the locale switch)
// - the "Trang này chưa có bản tiếng Việt" fallback banner is missing from src/
// - the banner display condition is wrong (unit cases over locale and source)
// - the doc and generated category swizzles do not use the banner condition
// - any planned vi page is missing (or an extra vi page exists)
// - a relative link in a vi page resolves to no English or Vietnamese doc
// - a vi file is a stub (no list items mirroring English, no Vietnamese text)
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const args = process.argv.slice(2);
function arg(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(arg('--repo', path.join(scriptDir, '..')));
const enDir = path.join(repo, 'platform/start-here');
const viRoot = path.join(repo, 'i18n/vi/docusaurus-plugin-content-docs/current');
// Docusaurus localizes the contents of `platform/` directly under current/, without the `platform/` segment.
const viDir = path.join(viRoot, 'start-here');
const roles = ['analyst', 'data-engineer', 'governance-admin', 'business-user', 'contributor'];
const expectedFiles = ['index.md', ...roles.map((r) => `${r}.md`)].sort();
const pendingBranch = 'docs/r4-contribute';
const bannerText = 'Trang này chưa có bản tiếng Việt';

const errors = [];
const fallbackLinks = [];
let checkedLinks = 0;
let translatedLinks = 0;

function pendingTree() {
  try {
    const out = execFileSync('git', ['ls-tree', '-r', '--name-only', pendingBranch], {
      cwd: repo,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return new Set(out.split('\n').filter(Boolean));
  } catch {
    return new Set();
  }
}
const pending = pendingTree();

function candidateFiles(logicalPath) {
  const withoutExt = logicalPath.replace(/\.md$/, '');
  if (logicalPath.endsWith('.md')) return [logicalPath];
  return [`${withoutExt}.md`, `${withoutExt}/index.md`];
}

function checkSrcTree(dir) {
  if (!existsSync(dir)) return false;
  let found = false;
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (checkSrcTree(full)) found = true;
    } else if (/\.(tsx?|jsx?|css)$/.test(name) && readFileSync(full, 'utf8').includes(bannerText)) {
      found = true;
    }
  }
  return found;
}

function checkConfig() {
  const configPath = path.join(repo, 'docusaurus.config.ts');
  if (!existsSync(configPath)) {
    errors.push('missing docusaurus.config.ts');
    return;
  }
  const config = readFileSync(configPath, 'utf8');
  if (!/locales:\s*\[\s*'en'\s*,\s*'vi'\s*\]/.test(config)) {
    errors.push("docusaurus.config.ts: i18n locales does not list ['en', 'vi']");
  }
  if (!/type:\s*'localeDropdown'/.test(config)) {
    errors.push('docusaurus.config.ts: navbar has no localeDropdown (locale switch)');
  }
  if (!checkSrcTree(path.join(repo, 'src'))) {
    errors.push(`src/: no file contains the fallback banner text "${bannerText}"`);
  }
}

async function checkBannerCondition() {
  const modulePath = path.join(repo, 'src/theme/viFallback.ts');
  if (!existsSync(modulePath)) {
    errors.push(`missing banner condition module: ${path.relative(repo, modulePath)}`);
    return;
  }
  let shouldShow;
  try {
    const mod = await import(pathToFileURL(modulePath).href);
    shouldShow = mod.shouldShowViFallbackBanner;
  } catch (e) {
    errors.push(`banner condition module failed to load: ${e.message}`);
    return;
  }
  if (typeof shouldShow !== 'function') {
    errors.push('src/theme/viFallback.ts does not export shouldShowViFallbackBanner');
    return;
  }
  const cases = [
    {
      label: 'untranslated vi doc',
      locale: 'vi',
      source: '@site/platform/get-started/overview.md',
      expected: true,
    },
    {
      label: 'translated vi doc',
      locale: 'vi',
      source: '@site/i18n/vi/docusaurus-plugin-content-docs/current/start-here/index.md',
      expected: false,
    },
    {
      label: 'vi doc whose source path contains /i18n/ but not @site/i18n/',
      locale: 'vi',
      source: '@site/platform/i18n/example.md',
      expected: true,
    },
    {
      label: 'en doc',
      locale: 'en',
      source: '@site/platform/get-started/overview.md',
      expected: false,
    },
    {
      label: 'en page with a localized source',
      locale: 'en',
      source: '@site/i18n/vi/docusaurus-plugin-content-docs/current/start-here/index.md',
      expected: false,
    },
    {
      label: 'vi generated category page (no source)',
      locale: 'vi',
      source: undefined,
      expected: true,
    },
    {
      label: 'en generated category page (no source)',
      locale: 'en',
      source: undefined,
      expected: false,
    },
  ];
  let passed = 0;
  for (const c of cases) {
    const got = shouldShow(c.locale, c.source);
    if (got !== c.expected) {
      errors.push(`banner condition (${c.label}): got ${got}, expected ${c.expected}`);
    } else {
      passed++;
    }
  }
  console.log(`banner condition cases passed: ${passed}/${cases.length}`);
  for (const rel of [
    'src/theme/DocItem/Content/index.tsx',
    'src/theme/DocCategoryGeneratedIndexPage/index.tsx',
  ]) {
    const file = path.join(repo, rel);
    if (!existsSync(file)) errors.push(`missing swizzle: ${rel}`);
    else if (!readFileSync(file, 'utf8').includes('shouldShowViFallbackBanner')) {
      errors.push(`${rel}: does not use shouldShowViFallbackBanner`);
    }
  }
}

function checkDir() {
  if (!existsSync(viDir)) {
    errors.push(`missing vi directory: ${path.relative(repo, viDir)}`);
    return;
  }
  const actual = readdirSync(viDir)
    .filter((f) => f.endsWith('.md'))
    .sort();
  for (const name of expectedFiles) {
    if (!actual.includes(name)) errors.push(`missing vi page: ${name}`);
  }
  for (const name of actual) {
    if (!expectedFiles.includes(name)) errors.push(`unexpected vi page: ${name}`);
  }
}

function checkPage(name) {
  const viPath = path.join(viDir, name);
  const enPath = path.join(enDir, name);
  if (!existsSync(viPath)) return;
  const vi = readFileSync(viPath, 'utf8');
  const en = existsSync(enPath) ? readFileSync(enPath, 'utf8') : '';

  if (!/^---\n[\s\S]*?\n---\n/.test(vi)) errors.push(`${name}: missing frontmatter`);
  if (!/[\u00C0-\u1EF9]/.test(vi)) errors.push(`${name}: no Vietnamese diacritics found (stub?)`);

  if (name === 'index.md') {
    if (!/^slug:\s*\/start-here\s*$/m.test(vi)) {
      errors.push('index.md: frontmatter missing slug: /start-here');
    }
    for (const role of roles) {
      if (!vi.includes(`](start-here/${role}.md)`)) {
        errors.push(`index.md: does not link role page start-here/${role}.md`);
      }
    }
  } else {
    const enItems = (en.match(/^\d+\. /gm) ?? []).length;
    const viItems = (vi.match(/^\d+\. /gm) ?? []).length;
    if (enItems > 0 && viItems !== enItems) {
      errors.push(`${name}: ${viItems} numbered items, English has ${enItems}`);
    }
  }

  const linkRe = /\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = linkRe.exec(vi))) {
    const raw = m[1];
    if (/^(https?:|mailto:|#)/.test(raw)) continue;
    const [pathPart] = raw.split('#');
    if (!pathPart) continue;
    checkedLinks++;
    if (pathPart.startsWith('/')) {
      errors.push(`${name}: absolute local link drops the locale prefix: ${raw}`);
      continue;
    }
    if (pathPart.startsWith('./') || pathPart.startsWith('../')) {
      // Docusaurus resolves relative links against the localized file only.
      const logicalTarget = path.posix.normalize(path.posix.join('start-here', pathPart));
      let hit = null;
      for (const candidate of candidateFiles(logicalTarget)) {
        const vi = path.join(viRoot, candidate);
        if (existsSync(vi)) hit = {kind: 'vi', file: vi};
        if (hit) break;
      }
      if (!hit) errors.push(`${name}: relative link target has no vi page: ${raw}`);
      else translatedLinks++;
      continue;
    }
    // Docs-root links (`get-started/foo.md`) resolve in the vi locale via
    // contentPathLocalized first, then the English fallback, but Docusaurus
    // only rewrites links that carry the .md extension.
    if (!pathPart.endsWith('.md')) {
      errors.push(`${name}: links must end with .md to resolve in the vi locale: ${raw}`);
      continue;
    }
    const targetRel = path.posix.normalize(pathPart);
    if (targetRel.startsWith('..')) {
      errors.push(`${name}: link escapes the docs root: ${raw}`);
      continue;
    }
    const viHit = path.join(viRoot, targetRel);
    if (existsSync(viHit)) {
      translatedLinks++;
    } else if (existsSync(path.join(repo, 'platform', targetRel))) {
      fallbackLinks.push(`${name} -> ${raw} (en)`);
    } else if (pending.has(path.join('platform', targetRel))) {
      fallbackLinks.push(`${name} -> ${raw} (pending ${pendingBranch})`);
    } else {
      errors.push(`${name}: broken link ${raw}`);
    }
  }
}

checkConfig();
await checkBannerCondition();
checkDir();
for (const name of expectedFiles) checkPage(name);

console.log(`vi pages: ${expectedFiles.filter((f) => existsSync(path.join(viDir, f))).length}/${expectedFiles.length}`);
console.log(`checked ${checkedLinks} relative links: ${translatedLinks} translated, ${fallbackLinks.length} fallback`);
if (fallbackLinks.length) {
  console.log('links falling back to English:');
  for (const l of fallbackLinks) console.log(`  - ${l}`);
}
if (errors.length) {
  console.error(`FAIL: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('PASS: Vietnamese start-here pages, links and fallback banner are clean');
