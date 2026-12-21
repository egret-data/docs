#!/usr/bin/env node
// Checks the Vietnamese translations of platform/start-here.
// Usage: node scripts/check-vi-start-here.mjs [--repo <docs repo root>]
// Requires Node >=22.18 (native TypeScript type stripping to import src/theme/viFallback.ts).
//
// Fails when:
// - docusaurus.config.ts does not enable the `vi` locale (or the locale switch)
// - the "Trang này chưa có bản tiếng Việt" fallback banner is missing from src/
// - the banner display condition is wrong (unit cases over locale and source)
// - the built site (run npm run build first) shows the fallback banner text on
//   a translated vi page or an English page, or hides it on an untranslated vi page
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
const buildDir = path.join(repo, 'build');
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
      label: 'vi doc whose source is localized for another locale',
      locale: 'vi',
      source: '@site/i18n/fr/docusaurus-plugin-content-docs/current/start-here/index.md',
      expected: true,
    },
    {
      label: 'vi doc whose source is localized for a locale starting with vi',
      locale: 'vi',
      source: '@site/i18n/vi-other/docusaurus-plugin-content-docs/current/start-here/index.md',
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
}

function docRouteBases() {
  const configPath = path.join(repo, 'docusaurus.config.ts');
  if (!existsSync(configPath)) return ['platform'];
  const config = readFileSync(configPath, 'utf8');
  const bases = [...config.matchAll(/routeBasePath:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  return bases.length ? bases : ['platform'];
}
const routeBases = docRouteBases();

function walkFiles(dir, predicate, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walkFiles(full, predicate, out);
    else if (predicate(full)) out.push(full);
  }
  return out;
}

function normalizeRoute(route) {
  let r = `/${route.replace(/\\/g, '/').replace(/^\/+/, '')}`;
  r = r.replace(/\/+/g, '/');
  if (r.length > 1 && r.endsWith('/')) r = r.slice(0, -1);
  return r;
}

function builtPageRoute(file, localeRoot) {
  let rel = path.relative(localeRoot, file).split(path.sep).join('/');
  rel = rel.replace(/\.html$/, '');
  if (rel === 'index') rel = '';
  else if (rel.endsWith('/index')) rel = rel.slice(0, -'/index'.length);
  return normalizeRoute(rel);
}

function isDocRoute(route) {
  return routeBases.some((base) => route === `/${base}` || route.startsWith(`/${base}/`));
}

function translatedViRoutes() {
  const i18nVi = path.join(repo, 'i18n/vi');
  const routes = new Set();
  if (!existsSync(i18nVi)) return routes;
  const configText = readFileSync(path.join(repo, 'docusaurus.config.ts'), 'utf8');
  const defaultBase = routeBases[0];
  for (const pluginDir of readdirSync(i18nVi)) {
    if (!pluginDir.startsWith('docusaurus-plugin-content-docs')) continue;
    const contentRoot = path.join(i18nVi, pluginDir, 'current');
    if (!existsSync(contentRoot)) continue;
    let base = defaultBase;
    if (pluginDir !== 'docusaurus-plugin-content-docs') {
      const pluginId = pluginDir.slice('docusaurus-plugin-content-docs-'.length);
      const at = configText.search(new RegExp(`id:\\s*['"]${pluginId}['"]`));
      const match = at >= 0 ? configText.slice(at).match(/routeBasePath:\s*['"]([^'"]+)['"]/) : null;
      if (!match) continue;
      base = match[1];
    }
    for (const file of walkFiles(contentRoot, (f) => f.endsWith('.md'))) {
      const rel = path.relative(contentRoot, file).split(path.sep).join('/');
      const text = readFileSync(file, 'utf8');
      const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      const slugMatch = frontmatter?.[1].match(/^slug:\s*['"]?([^'"\n]+?)['"]?\s*$/m);
      const slug = slugMatch?.[1].trim();
      let docPath;
      if (slug) {
        docPath = slug.startsWith('/')
          ? path.posix.join(base, slug)
          : path.posix.join(base, path.posix.dirname(rel), slug);
      } else {
        let relNoExt = rel.replace(/\.md$/, '');
        if (relNoExt === 'index') relNoExt = '';
        else if (relNoExt.endsWith('/index')) relNoExt = relNoExt.slice(0, -'/index'.length);
        docPath = path.posix.join(base, relNoExt);
      }
      routes.add(normalizeRoute(docPath));
    }
  }
  return routes;
}

function checkBuiltBanner() {
  if (!existsSync(buildDir)) {
    errors.push(`missing build output: ${path.relative(repo, buildDir)} (run npm run build first)`);
    return;
  }
  const translatedRoutes = translatedViRoutes();
  const seenTranslated = new Set();
  let viBannerPages = 0;
  let enBannerPages = 0;
  let viDocPages = 0;
  let translatedBuilt = 0;
  let untranslatedWithBanner = 0;
  const htmlFiles = walkFiles(buildDir, (f) => f.endsWith('.html'));
  for (const file of htmlFiles) {
    const relFromBuild = path.relative(buildDir, file).split(path.sep).join('/');
    const isVi = relFromBuild === 'vi' || relFromBuild.startsWith('vi/');
    const localeRoot = isVi ? path.join(buildDir, 'vi') : buildDir;
    const route = builtPageRoute(file, localeRoot);
    const rel = path.relative(repo, file);
    const hasBanner = readFileSync(file, 'utf8').includes(bannerText);
    if (hasBanner) {
      if (isVi) viBannerPages++;
      else enBannerPages++;
    }
    if (!isVi) {
      if (hasBanner) errors.push(`en page contains the vi fallback banner: ${rel}`);
      continue;
    }
    if (!isDocRoute(route)) continue;
    viDocPages++;
    if (translatedRoutes.has(route)) {
      translatedBuilt++;
      seenTranslated.add(route);
      if (hasBanner) errors.push(`translated vi page shows the fallback banner: ${route} (${rel})`);
    } else if (hasBanner) {
      untranslatedWithBanner++;
    } else {
      errors.push(`untranslated vi page is missing the fallback banner: ${route} (${rel})`);
    }
  }
  for (const route of translatedRoutes) {
    if (!seenTranslated.has(route)) errors.push(`translated vi page was not built: ${route}`);
  }
  console.log(
    `built banner pages: vi ${viBannerPages}, en ${enBannerPages} (must be 0); vi doc pages ${viDocPages}: ${translatedBuilt} translated without banner, ${untranslatedWithBanner} untranslated with banner`,
  );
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
checkBuiltBanner();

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
