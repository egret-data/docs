#!/usr/bin/env node
// Checks the Vietnamese translations of platform/start-here and platform/get-started.
// Usage: node scripts/check-vi-start-here.mjs [--repo <docs repo root>]
//
// Fails when:
// - docusaurus.config.ts does not enable the `vi` locale (or the locale switch)
// - the "Trang này chưa có bản tiếng Việt" fallback banner is missing from src/
// - the banner display condition is wrong (unit cases over locale, source and category title)
// - the doc and generated category swizzles do not use the banner condition
// - any planned vi page is missing (or an extra vi page exists)
// - the sidebar category translation for get-started is missing
// - a relative link in a vi page resolves to no English or Vietnamese doc
// - an image path is not /img/... or does not exist under static/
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
const viRoot = path.join(repo, 'i18n/vi/docusaurus-plugin-content-docs/current');
const roles = ['analyst', 'data-engineer', 'governance-admin', 'business-user', 'contributor'];
const startHereFiles = ['index.md', ...roles.map((r) => `${r}.md`)].sort();
const getStartedFiles = [
  'concepts.md',
  'first-dashboard.md',
  'first-dbt-run.md',
  'first-login-tour.md',
  'overview.md',
  'quick-start.md',
  'run-the-demo-stack.md',
].sort();
const sections = [
  {
    name: 'start-here',
    enDir: path.join(repo, 'platform/start-here'),
    viDir: path.join(viRoot, 'start-here'),
    expectedFiles: startHereFiles,
  },
  {
    name: 'get-started',
    enDir: path.join(repo, 'platform/get-started'),
    viDir: path.join(viRoot, 'get-started'),
    expectedFiles: getStartedFiles,
  },
];
const pendingBranch = 'docs/r4-contribute';
const bannerText = 'Trang này chưa có bản tiếng Việt';
const categoryLabelKey = 'sidebar.platformSidebar.category.Get started';
const categoryDescriptionKey = `${categoryLabelKey}.link.generated-index.description`;

const errors = [];
const fallbackLinks = [];
let checkedLinks = 0;
let translatedLinks = 0;
let checkedImages = 0;
let categoryTranslationsFound = 0;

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
      label: 'translated vi get-started doc',
      locale: 'vi',
      source: '@site/i18n/vi/docusaurus-plugin-content-docs/current/get-started/overview.md',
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
      label: 'vi generated category page (no source, English title)',
      locale: 'vi',
      source: undefined,
      generatedTitle: 'Explore',
      expected: true,
    },
    {
      label: 'vi generated category page with translated title',
      locale: 'vi',
      source: undefined,
      generatedTitle: 'Bắt đầu',
      expected: false,
    },
    {
      label: 'en generated category page (no source)',
      locale: 'en',
      source: undefined,
      expected: false,
    },
    {
      label: 'en generated category page with translated title',
      locale: 'en',
      source: undefined,
      generatedTitle: 'Bắt đầu',
      expected: false,
    },
  ];
  let passed = 0;
  for (const c of cases) {
    const got = shouldShow(c.locale, c.source, c.generatedTitle);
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
    else {
      const content = readFileSync(file, 'utf8');
      if (!content.includes('shouldShowViFallbackBanner')) {
        errors.push(`${rel}: does not use shouldShowViFallbackBanner`);
      }
      if (rel.endsWith('DocCategoryGeneratedIndexPage/index.tsx') && !content.includes('categoryGeneratedIndex.title')) {
        errors.push(`${rel}: does not pass the category title to shouldShowViFallbackBanner`);
      }
    }
  }
}

function checkCategoryTranslations() {
  const file = path.join(repo, 'i18n/vi/docusaurus-plugin-content-docs/current.json');
  if (!existsSync(file)) {
    errors.push(`missing vi sidebar translation file: ${path.relative(repo, file)}`);
    return;
  }
  let content;
  try {
    content = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    errors.push(`invalid JSON in ${path.relative(repo, file)}: ${e.message}`);
    return;
  }
  for (const key of [categoryLabelKey, categoryDescriptionKey]) {
    const message = content?.[key]?.message;
    if (typeof message !== 'string' || !/[\u00C0-\u1EF9]/.test(message)) {
      errors.push(`${path.relative(repo, file)}: missing Vietnamese message for ${key}`);
    }
  }
  if (content?.[categoryLabelKey]?.message && content?.[categoryDescriptionKey]?.message) {
    categoryTranslationsFound = 1;
  }
}

function checkDir(section) {
  const exists = existsSync(section.viDir);
  if (!exists) {
    errors.push(`missing vi directory: ${path.relative(repo, section.viDir)}`);
  }
  const actual = exists
    ? readdirSync(section.viDir)
        .filter((f) => f.endsWith('.md'))
        .sort()
    : [];
  for (const name of section.expectedFiles) {
    if (!actual.includes(name)) errors.push(`missing vi page: ${section.name}/${name}`);
  }
  for (const name of actual) {
    if (!section.expectedFiles.includes(name)) errors.push(`unexpected vi page: ${section.name}/${name}`);
  }
}

function checkPage(section, name) {
  const viPath = path.join(section.viDir, name);
  const enPath = path.join(section.enDir, name);
  if (!existsSync(viPath)) return;
  const vi = readFileSync(viPath, 'utf8');
  const en = existsSync(enPath) ? readFileSync(enPath, 'utf8') : '';
  const pageLabel = `${section.name}/${name}`;

  if (!/^---\n[\s\S]*?\n---\n/.test(vi)) errors.push(`${pageLabel}: missing frontmatter`);
  if (!/[\u00C0-\u1EF9]/.test(vi)) errors.push(`${pageLabel}: no Vietnamese diacritics found (stub?)`);

  if (section.name === 'start-here' && name === 'index.md') {
    if (!/^slug:\s*\/start-here\s*$/m.test(vi)) {
      errors.push('start-here/index.md: frontmatter missing slug: /start-here');
    }
    for (const role of roles) {
      if (!vi.includes(`](start-here/${role}.md)`)) {
        errors.push(`start-here/index.md: does not link role page start-here/${role}.md`);
      }
    }
  } else {
    const enItems = (en.match(/^\d+\. /gm) ?? []).length;
    const viItems = (vi.match(/^\d+\. /gm) ?? []).length;
    if (enItems > 0 && viItems !== enItems) {
      errors.push(`${pageLabel}: ${viItems} numbered items, English has ${enItems}`);
    }
  }

  const linkRe = /(!?)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = linkRe.exec(vi))) {
    const isImage = m[1] === '!';
    const raw = m[2];
    if (isImage) {
      if (/^https?:/.test(raw)) continue;
      if (!raw.startsWith('/img/')) {
        errors.push(`${pageLabel}: image path must be /img/...: ${raw}`);
        continue;
      }
      const staticPath = path.join(repo, 'static', raw.replace(/^\/+/, ''));
      if (!existsSync(staticPath)) errors.push(`${pageLabel}: broken image ${raw}`);
      else checkedImages++;
      continue;
    }
    if (/^(https?:|mailto:|#)/.test(raw)) continue;
    const [pathPart] = raw.split('#');
    if (!pathPart) continue;
    checkedLinks++;
    if (pathPart.startsWith('/')) {
      errors.push(`${pageLabel}: absolute local link drops the locale prefix: ${raw}`);
      continue;
    }
    if (pathPart.startsWith('./') || pathPart.startsWith('../')) {
      // Docusaurus resolves relative links against the localized file only.
      const logicalTarget = path.posix.normalize(path.posix.join(section.name, pathPart));
      let hit = null;
      for (const candidate of candidateFiles(logicalTarget)) {
        const viCandidate = path.join(viRoot, candidate);
        if (existsSync(viCandidate)) hit = {kind: 'vi', file: viCandidate};
        if (hit) break;
      }
      if (!hit) errors.push(`${pageLabel}: relative link target has no vi page: ${raw}`);
      else translatedLinks++;
      continue;
    }
    // Docs-root links (`get-started/foo.md`) resolve in the vi locale via
    // contentPathLocalized first, then the English fallback, but Docusaurus
    // only rewrites links that carry the .md extension.
    if (!pathPart.endsWith('.md')) {
      errors.push(`${pageLabel}: links must end with .md to resolve in the vi locale: ${raw}`);
      continue;
    }
    const targetRel = path.posix.normalize(pathPart);
    if (targetRel.startsWith('..')) {
      errors.push(`${pageLabel}: link escapes the docs root: ${raw}`);
      continue;
    }
    const viHit = path.join(viRoot, targetRel);
    if (existsSync(viHit)) {
      translatedLinks++;
    } else if (existsSync(path.join(repo, 'platform', targetRel))) {
      fallbackLinks.push(`${pageLabel} -> ${raw} (en)`);
    } else if (pending.has(path.join('platform', targetRel))) {
      fallbackLinks.push(`${pageLabel} -> ${raw} (pending ${pendingBranch})`);
    } else {
      errors.push(`${pageLabel}: broken link ${raw}`);
    }
  }
}

checkConfig();
await checkBannerCondition();
checkCategoryTranslations();
for (const section of sections) {
  checkDir(section);
  for (const name of section.expectedFiles) checkPage(section, name);
}

const totalExpected = sections.reduce((n, s) => n + s.expectedFiles.length, 0);
const totalFound = sections.reduce(
  (n, s) => n + s.expectedFiles.filter((f) => existsSync(path.join(s.viDir, f))).length,
  0,
);
const perSection = sections
  .map((s) => `${s.name} ${s.expectedFiles.filter((f) => existsSync(path.join(s.viDir, f))).length}/${s.expectedFiles.length}`)
  .join(', ');
console.log(`vi pages: ${totalFound}/${totalExpected} (${perSection})`);
console.log(`sidebar category translations: ${categoryTranslationsFound}/1`);
console.log(`checked ${checkedLinks} relative links and ${checkedImages} images: ${translatedLinks} translated, ${fallbackLinks.length} fallback`);
if (fallbackLinks.length) {
  console.log('links falling back to English:');
  for (const l of fallbackLinks) console.log(`  - ${l}`);
}
if (errors.length) {
  console.error(`FAIL: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('PASS: Vietnamese start-here and get-started pages, links and fallback banner are clean');
