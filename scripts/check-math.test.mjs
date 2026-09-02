import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractMarkdown, lintSnippet, lintDocument } from './lib/extract.mjs';
import { compileKatex, compileMathjax } from './lib/compile.mjs';

const rules = (issues) => issues.map((i) => i.rule);
const lintAll = (md) => {
  const { snippets, issues } = extractMarkdown(md);
  return [...issues, ...snippets.flatMap(lintSnippet)];
};
const fsOk = { fileDir: '/x', existsSync: (p) => p.endsWith('ok.png'), resolve: (...p) => p.join('/') };

test('good document produces no issues', () => {
  const md = [
    '# Chapter 1: Signals', '', 'Inline $x(t)=e^{t}$ and $a_1$.', '',
    '$$', '\\begin{aligned}', 'x &= y\\\\', 'z &= w', '\\end{aligned}\\tag{1}', '$$', '',
    '$$', '\\begin{gathered}', 'a=1\\\\', 'b=2', '\\end{gathered}', '$$', '',
    '| Signal | Transform |', '| :--: | :--: |', '| $x(at)$ | $\\frac{1}{\\lvert a\\rvert}X(\\frac{s}{a})$ |', '',
    '<div align="center"><img src="../assets/ok.png" alt="fig" height="200"></div>', '',
    '## 1.1 Next', '', 'Done.', '',
  ].join('\n');
  const { snippets, issues, lines } = extractMarkdown(md);
  assert.equal(snippets.length, 6);
  assert.deepEqual(issues, []);
  assert.deepEqual(snippets.flatMap(lintSnippet), []);
  assert.deepEqual(lintDocument(lines, fsOk), []);
  snippets.forEach((s) => {
    assert.deepEqual(compileKatex(s.tex, s.display).errors, []);
    assert.deepEqual(compileMathjax(s.tex, s.display).errors, []);
  });
});

test('display block extraction keeps line numbers and body', () => {
  const { snippets } = extractMarkdown('a\n\n$$\nx=1\n$$\n');
  assert.equal(snippets[0].line, 4);
  assert.equal(snippets[0].tex, 'x=1');
  assert.equal(snippets[0].kind, 'block');
});

const cases = [
  ['E-BS-PUNCT', 'Inline $\\{x\\}$'],
  ['E-BS-PUNCT', '$a\\;b$'],
  ['E-BS-PUNCT', '| a | $\\|x\\|$ |\n| :-: | :-: |\n| b | c |'],
  ['E-LINEBREAK-MIDLINE', '$$\n\\begin{aligned}\na&=b\\\\[2ex]\nc&=d\n\\end{aligned}\n$$'],
  ['E-TOPLEVEL-LINEBREAK', '$$\na=b\\\\\nc=d\n$$'],
  ['E-TRAILING-LINEBREAK', '$$\n\\begin{aligned}\na&=b\\\\\n\\end{aligned}\n$$'],
  ['E-ENV-CHAIN', '$$\n\\begin{aligned}\na&=b\n\\end{aligned}\n\\begin{aligned}\nc&=d\n\\end{aligned}\n$$'],
  ['E-TAG-PLACE', '$x\\tag{1}$'],
  ['E-TAG-PLACE', '$$\n\\begin{aligned}\na&=b\\tag{1}\n\\end{aligned}\n$$'],
  ['E-POD', '$\\pod{z-z_r}$'],
  ['E-NONASCII-MATH', '$\\phi(\\omega）$'],
  ['E-INLINE-SPACE', 'see $ x $ here'],
  ['E-INLINE-DIGIT', 'costs $x$5 now'],
  ['E-INLINE-DOUBLE', '- Addition: $$z[n]=x[n]+y[n]$$'],
  ['E-DOLLAR-UNBALANCED', 'lonely $x here'],
  ['E-BLOCK-INDENT', '- item\n\n  $$\n  x=1\n  $$\n'],
  ['E-BLOCK-NOBLANK', 'text\n$$\nx=1\n$$\n'],
  ['E-BLOCK-NOBLANK', '$$\nx=1\n$$\ntext\n'],
  ['E-BLOCK-IN-QUOTE', '> $$\n> x\n> $$'],
  ['E-BLOCK-UNCLOSED', '$$\nx=1\n'],
  ['E-TABLE-PIPE', '| a | b |\n| :-: | :-: |\n| $|x|$ | c |'],
  ['W-SPLIT-ENV', '$$\n\\begin{split}\na&=b\\\\\nc&=d\n\\end{split}\n$$'],
];
for (const [rule, md] of cases) {
  test(`${rule} is reported for ${JSON.stringify(md).slice(0, 50)}`, () => {
    assert.ok(rules(lintAll(md)).includes(rule), `expected ${rule}, got ${rules(lintAll(md))}`);
  });
}

test('valid line breaks inside aligned are not flagged', () => {
  const md = '$$\n\\begin{aligned}\na&=b\\\\\nc&=d\n\\end{aligned}\n$$';
  assert.deepEqual(lintAll(md), []);
});

test('an environment in a table cell is rejected whichever row separator is used', () => {
  // GitHub renders no \begin{...} inside inline math, so \cr is not a workaround:
  // the cell has to be written without an environment.
  const withBackslashes = '| a | b |\n| :-: | :-: |\n| $\\begin{cases}1\\\\0\\end{cases}$ | c |';
  assert.ok(rules(lintAll(withBackslashes)).includes('E-ENV-IN-INLINE'));
  const withCr = '| a | b |\n| :-: | :-: |\n| $\\begin{cases}1\\cr 0\\end{cases}$ | c |';
  assert.ok(rules(lintAll(withCr)).includes('E-ENV-IN-INLINE'));
  const rewritten = '| a | b |\n| :-: | :-: |\n| $1$ for $\\lvert t\\rvert\\lt T$, $0$ otherwise | c |';
  assert.deepEqual(lintAll(rewritten), []);
});

test('inline code is skipped', () => {
  assert.deepEqual(lintAll('use `$HOME` and `a $ b`'), []);
});

const docCases = [
  ['E-TOC', '# T\n\n[TOC]\n'],
  ['E-HEADING-FIRST', '## T\n'],
  ['E-HEADING-MULTI-H1', '# A\n\n# B\n'],
  ['E-HEADING-JUMP', '# A\n\n### C\n'],
  ['E-IMG-MISSING', '# A\n\n![x](../assets/missing.png)\n'],
  ['E-IMG-MISSING', '# A\n\n<div align="center"><img src="../assets/missing.png"></div>\n'],
  ['E-TABLE-RAGGED', '# A\n\n| a | b | c |\n| :-: | :-: | :-: |\n| 1 | 2 |\n'],
  ['W-IMG-PX', '# A\n\n<img height="200px" src="../assets/ok.png">\n'],
  ['W-HTML-UNQUOTED', '# A\n\n<div align = center><img src = "../assets/ok.png"></div>\n'],
  ['W-INDENTED-CODE', '# A\n\ntext\n\n        E.g. noise\n'],
  ['W-HEADING-MATH', '# A\n\n## $H(s)$ Poles\n'],
  ['W-TRAILING-WS', '# A\n\ntext   \n'],
  ['W-TABS', '# A\n\n\ttext\n'],
  ['W-DASH', '# A\n\nleft ― right\n'],
];
for (const [rule, md] of docCases) {
  test(`${rule} is reported by lintDocument`, () => {
    const got = rules(lintDocument(md.split('\n'), fsOk));
    assert.ok(got.includes(rule), `expected ${rule}, got ${got}`);
  });
}

test('compilers reject unknown macros', () => {
  assert.ok(compileKatex('\\foo', false).errors.length > 0);
  assert.ok(compileMathjax('\\foo', false).errors.length > 0);
});

test('KaTeX top-level newline in display mode is a fatal warning', () => {
  const r = compileKatex('a\\\\b', true);
  assert.ok(r.warnings.some((w) => w.code === 'newLineInDisplayMode' && w.fatal));
});

test('E-LT-GT is reported for bare < and > inside math', () => {
  assert.ok(rules(lintAll('energy $0<E<\\infty$')).includes('E-LT-GT'));
  assert.ok(rules(lintAll('roc $s>0$')).includes('E-LT-GT'));
  assert.deepEqual(lintAll('energy $0\\lt E\\lt\\infty$'), []);
  assert.deepEqual(compileKatex('0\\lt E\\lt\\infty', false).errors, []);
  assert.deepEqual(compileMathjax('0\\lt E\\lt\\infty', false).errors, []);
});

test('an "=" inside quoted alt text is not an unquoted attribute', () => {
  const md = '# A\n\n<div align="center"><img src="../assets/ok.png" alt="ramp r[n] = n u[n]" height="200"></div>\n';
  assert.deepEqual(rules(lintDocument(md.split('\n'), fsOk)), []);
});

test('E-STAR-IN-MATH is reported for a bare * in math', () => {
  assert.ok(rules(lintAll('$y=x*h$')).includes('E-STAR-IN-MATH'));
  assert.ok(rules(lintAll('$$\ny[n]=(x[n]*h_1[n])*h_2[n]\n$$')).includes('E-STAR-IN-MATH'));
  assert.deepEqual(lintAll('$y=x\\ast h$'), []);
  assert.deepEqual(compileKatex('y=x\\ast h', false).errors, []);
  assert.deepEqual(compileMathjax('y=x\\ast h', false).errors, []);
});

test('E-ENV-IN-INLINE is reported for an environment in inline math', () => {
  assert.ok(rules(lintAll('see $\\begin{cases}1\\cr 0\\end{cases}$ here')).includes('E-ENV-IN-INLINE'));
  assert.deepEqual(rules(lintAll('$$\n\\begin{cases}\n1\\\\\n0\n\\end{cases}\n$$')).filter((r) => r === 'E-ENV-IN-INLINE'), []);
});

test('E-MD-LINK is reported for Markdown link syntax inside math', () => {
  assert.ok(rules(lintAll('$$\nx[n](re^{j\\omega})^{-n}\n$$')).includes('E-MD-LINK'));
  assert.deepEqual(lintAll('$$\n{x[n]}(re^{j\\omega})^{-n}\n$$'), []);
});

test('E-BARE-PIPE is reported for a bare pipe in display math', () => {
  assert.ok(rules(lintAll('$$\nX(z)|_{z=e^{j\\omega}}\n$$')).includes('E-BARE-PIPE'));
  assert.deepEqual(lintAll('$$\nX(z)\\rvert_{z=e^{j\\omega}}\n$$'), []);
  assert.deepEqual(compileKatex('X(z)\\rvert_{z=1}', true).errors, []);
  assert.deepEqual(compileMathjax('\\Bigg\\rvert_{-\\infty}^{\\infty}', true).errors, []);
});
