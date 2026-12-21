#!/usr/bin/env node
// Checks the Vietnamese translations of platform/start-here and platform/get-started.
// Usage: node scripts/check-vi-start-here.mjs [--repo <docs repo root>]
// Requires Node >=22.18 (native TypeScript type stripping to import src/theme/viFallback.ts).
//
// Fails when:
// - docusaurus.config.ts does not enable the `vi` locale (or the locale switch)
// - the "Trang này chưa có bản tiếng Việt" fallback banner is missing from src/
// - the banner display condition is wrong (unit cases over locale, source and category title)
// - the doc and generated category swizzles do not use the banner condition
// - the built site (run npm run build first) shows the fallback banner text on
//   a translated vi page or an English page, or hides it on an untranslated vi page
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
// Docusaurus localizes the contents of `platform/` directly under current/, without the `platform/` segment.
const buildDir = path.join(repo, 'build');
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

function docRouteBases() {
  const configPath = path.join(repo, 'docusaurus.config.ts');
  if (!existsSync(configPath)) return ['platform'];
  const config = readFileSync(configPath, 'utf8');
  const bases = [...config.matchAll(/routeBasePath:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  return bases.length ? bases : ['platform'];
}
const routeBases = docRouteBases();

function docRoots() {
  const configPath = path.join(repo, 'docusaurus.config.ts');
  if (!existsSync(configPath)) return ['platform'];
  const config = readFileSync(configPath, 'utf8');
  const roots = [...config.matchAll(/\bpath:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  return roots.length ? roots : ['platform'];
}
const docsRoots = docRoots();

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

function translatedGeneratedCategoryRoutes() {
  const routes = new Set();
  const translationFile = path.join(repo, 'i18n/vi/docusaurus-plugin-content-docs/current.json');
  if (!existsSync(translationFile)) return routes;
  let translations;
  try {
    translations = JSON.parse(readFileSync(translationFile, 'utf8'));
  } catch {
    return routes;
  }
  const translatedLabels = new Set();
  for (const [key, value] of Object.entries(translations)) {
    const match = key.match(/^sidebar\.platformSidebar\.category\.(.+)$/);
    if (match && typeof value?.message === 'string' && /[\u00C0-\u1EF9]/.test(value.message)) {
      translatedLabels.add(match[1]);
    }
  }
  if (!translatedLabels.size) return routes;
  const platformRoot = path.join(repo, 'platform');
  const base = routeBases[0];
  for (const file of walkFiles(platformRoot, (f) => path.basename(f) === '_category_.json')) {
    let category;
    try {
      category = JSON.parse(readFileSync(file, 'utf8'));
    } catch {
      continue;
    }
    if (category?.link?.type !== 'generated-index') continue;
    if (!translatedLabels.has(category.label)) continue;
    const dirRel = path.relative(platformRoot, path.dirname(file)).split(path.sep).join('/');
    const slug = category.link.slug;
    let docPath;
    if (slug) {
      docPath = slug.startsWith('/') ? path.posix.join(base, slug) : path.posix.join(base, dirRel, slug);
    } else {
      docPath = path.posix.join(base, dirRel);
    }
    routes.add(normalizeRoute(docPath));
  }
  return routes;
}

function checkBuiltBanner() {
  if (!existsSync(buildDir)) {
    errors.push(`missing build output: ${path.relative(repo, buildDir)} (run npm run build first)`);
    return;
  }
  const translatedRoutes = translatedViRoutes();
  const translatedGeneratedRoutes = translatedGeneratedCategoryRoutes();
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
    } else if (translatedGeneratedRoutes.has(route)) {
      if (hasBanner) {
        errors.push(`translated generated category page shows the fallback banner: ${route} (${rel})`);
      }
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
      // Docusaurus resolves relative links against the localized page route:
      // ./ and ../ stay in the platform docs plugin and need a vi page, while
      // ../../ can cross into another docs plugin (e.g. engine).
      const logicalTarget = path.posix.normalize(path.posix.join(section.name, pathPart));
      let hit = null;
      for (const candidate of candidateFiles(logicalTarget)) {
        const viCandidate = path.join(viRoot, candidate);
        if (existsSync(viCandidate)) hit = {kind: 'vi', file: viCandidate};
        if (hit) break;
      }
      if (!hit && logicalTarget.startsWith('..')) {
        const docsRel = path.posix.normalize(path.posix.join('platform', logicalTarget));
        const root = docsRoots.find(
          (r) => r !== 'platform' && (docsRel === r || docsRel.startsWith(`${r}/`)),
        );
        if (root) {
          for (const candidate of candidateFiles(docsRel)) {
            if (existsSync(path.join(repo, candidate))) hit = {kind: 'en', root};
            if (hit) break;
          }
        }
      }
      if (!hit) errors.push(`${pageLabel}: relative link target has no vi page: ${raw}`);
      else if (hit.kind === 'vi') translatedLinks++;
      else fallbackLinks.push(`${pageLabel} -> ${raw} (en)`);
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
checkBuiltBanner();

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
