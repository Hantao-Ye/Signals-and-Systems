#!/usr/bin/env node
// Verify that GitHub's own Markdown renderer sees exactly the math we wrote.
//
//   node scripts/check-github.mjs                          # POST each file to /markdown (mode=gfm)
//   node scripts/check-github.mjs notes/ch05-fourier-transform.md
//   node scripts/check-github.mjs --mode=contents --ref=my-branch   # the live website pipeline
//
// GitHub runs its CommonMark escape pass BEFORE MathJax, so `\{`, `\|`, `\;` and `\\[2ex]`
// inside math are silently corrupted. This script catches that by comparing the TeX that
// comes back inside each <math-renderer> with the TeX in the source, byte for byte.
//
// Requires the `gh` CLI, authenticated. Exit status 1 when any file mismatches.

import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { parseArgs } from 'node:util';
import { parse as parseHtml } from 'node-html-parser';
import { extractMarkdown } from './lib/extract.mjs';
import { defaultFiles } from './check-math.mjs';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const REPO = 'Hantao-Ye/Signals-and-Systems';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };
const decodeOnce = (s) => s.replace(/&(#?\w+);/g, (m, e) => ENTITIES[e] ?? (e.startsWith('#') ? String.fromCodePoint(Number(e.slice(1))) : m));

/** Decode until stable. `passes > 1` means GitHub double-escaped (how it treats < and > in math). */
function decodeEntities(s) {
  let text = s;
  let passes = 0;
  for (let i = 0; i < 4; i += 1) {
    const next = decodeOnce(text);
    if (next === text) break;
    text = next;
    passes += 1;
  }
  return { text, passes };
}

/** TeX comparison ignores per-line indentation, which GitHub strips inside $$ blocks. */
const normalizeTex = (t) => t.split('\n').map((l) => l.trim()).filter((l, i, a) => l !== '' || (i > 0 && i < a.length - 1)).join('\n').trim();

/** Render one file through GitHub. */
function renderOnGitHub(file, { mode, ref }) {
  if (mode === 'contents') {
    const path = relative(ROOT, file);
    return execFileSync('gh', ['api', '-H', 'Accept: application/vnd.github.html',
      `repos/${REPO}/contents/${path}${ref ? `?ref=${ref}` : ''}`], { encoding: 'utf8', maxBuffer: 64 << 20 });
  }
  return execFileSync('gh', ['api', '-X', 'POST', '/markdown', '-f', 'mode=gfm', '-F', `text=@${file}`],
    { encoding: 'utf8', maxBuffer: 64 << 20 });
}

/** Pull the math out of GitHub's HTML, in document order. */
function mathFromHtml(html) {
  const root = parseHtml(html, { blockTextElements: { script: true, style: true } });
  return root.querySelectorAll('math-renderer').map((el) => {
    const cls = el.getAttribute('class') ?? '';
    const { text, passes } = decodeEntities(el.innerHTML);
    const raw = text.trim();
    const display = /js-display-math/.test(cls);
    const tex = raw.startsWith('$$') && raw.endsWith('$$') ? raw.slice(2, -2)
      : raw.startsWith('$') && raw.endsWith('$') ? raw.slice(1, -1) : raw;
    return Object.freeze({ tex: tex.replace(/^\n|\n$/g, ''), display, doubleEscaped: passes > 1 });
  });
}

/** Anything that still contains a `$` outside math/code means the block was not recognised. */
function residualIssues(html) {
  const root = parseHtml(html);
  root.querySelectorAll('math-renderer, code, pre').forEach((el) => el.remove());
  const { text } = decodeEntities(root.textContent);
  const out = [];
  text.split('\n').forEach((line) => {
    if (line.includes('$')) out.push(`unrendered "$" outside math: ${line.trim().slice(0, 100)}`);
    if (/\[TOC\]/i.test(line)) out.push('[TOC] renders literally on GitHub');
  });
  return out;
}

function checkFile(file, opts) {
  const html = renderOnGitHub(file, opts);
  const rendered = mathFromHtml(html);
  const { snippets } = extractMarkdown(readFileSync(file, 'utf8'));
  const problems = [];

  if (rendered.length !== snippets.length) {
    // Counts differ, so a pairwise diff would just report drift: point at the
    // unrendered blocks (the residual scan below) instead.
    problems.push(`GitHub rendered ${rendered.length} math elements, source has ${snippets.length}`);
  } else {
    for (let i = 0; i < snippets.length; i += 1) {
      const want = normalizeTex(snippets[i].tex);
      const got = normalizeTex(rendered[i].tex);
      if (want !== got) {
        const at = firstDiff(want, got);
        problems.push(`line ${snippets[i].line}: GitHub changed the TeX at offset ${at}\n    source: ${excerpt(want, at)}\n    github: ${excerpt(got, at)}`);
      }
      if (rendered[i].doubleEscaped) {
        problems.push(`line ${snippets[i].line}: GitHub HTML-escaped characters in this snippet (use \\lt / \\gt instead of < and >)`);
      }
      const wantDisplay = snippets[i].kind === 'block';
      if (wantDisplay !== rendered[i].display) {
        problems.push(`line ${snippets[i].line}: expected ${wantDisplay ? 'display' : 'inline'} math, GitHub made it ${rendered[i].display ? 'display' : 'inline'}`);
      }
    }
  }
  problems.push(...residualIssues(html));
  return Object.freeze({ file, problems: Object.freeze(problems) });
}

const firstDiff = (a, b) => {
  const max = Math.min(a.length, b.length);
  for (let i = 0; i < max; i += 1) if (a[i] !== b[i]) return i;
  return max;
};
const excerpt = (s, at) => JSON.stringify(s.slice(Math.max(0, at - 25), at + 35));

function main() {
  const { values, positionals } = parseArgs({
    options: { mode: { type: 'string', default: 'markdown' }, ref: { type: 'string' } },
    allowPositionals: true,
  });
  const files = positionals.length ? positionals.map((p) => resolve(p)) : defaultFiles(ROOT);
  files.forEach((f) => { if (!existsSync(f)) throw new Error(`no such file: ${f}`); });

  const results = files.map((f) => checkFile(f, values));
  results.forEach((r) => {
    const rel = relative(ROOT, r.file);
    if (r.problems.length === 0) {
      process.stdout.write(`ok    ${rel}\n`);
    } else {
      process.stdout.write(`FAIL  ${rel}\n`);
      r.problems.forEach((p) => process.stdout.write(`      ${p}\n`));
    }
  });
  const failed = results.filter((r) => r.problems.length > 0).length;
  process.stdout.write(`\n${results.length - failed}/${results.length} files render identically on GitHub\n`);
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  try {
    main();
  } catch (err) {
    process.stderr.write(`check-github failed: ${err.message}\n`);
    process.exit(2);
  }
}
