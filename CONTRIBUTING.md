# Contributing

These notes are plain Markdown with LaTeX math. They have to render in three places at once:
GitHub (MathJax 3), the VS Code preview (KaTeX) and Typora (KaTeX). Each renderer breaks on
something different, so the notes follow one portable subset. `npm run check` enforces it.

## Before you push

```sh
npm ci          # once
npm test        # the checker's own tests
npm run check   # every equation, compiled with KaTeX and MathJax 3
npm run build   # regenerate build/html and pdf/
```

`npm run check` must report zero errors and zero warnings.

## The rules

The awkward ones exist because GitHub runs its Markdown escape pass **before** MathJax sees the
text, so some characters never reach the renderer.

1. **Display math** is `$$` alone on its own line at column 0, with a blank line before and after.
   It cannot be indented inside a list item, sit in a blockquote, or follow a `<div>` directly:
   GitHub returns those as literal text. End the list, put the block at column 0, start a new list.
2. **Inline math** is `$x$` with no spaces inside the delimiters, on one line, and the closing `$`
   is never followed by a digit.
3. **Multi-line display math** always lives in an environment: `aligned` when you need `&`
   alignment, `gathered` otherwise. Every `\\` is the last thing on its line. No `\\` immediately
   before `\end{...}` or the closing `$$` — it renders an empty row.
4. **One environment per block.** Do not chain two environments with a top-level `\\`; use two
   `$$` blocks.
5. **No backslash followed by ASCII punctuation inside math.** GitHub eats the backslash, so
   `\{` arrives as `{` and `\\[2ex]` as `\[2ex]`. Use `\lbrace \rbrace`, `\lvert … \rvert`,
   `\quad`, `\thinspace`.
6. **No bare `<` or `>` inside math** — GitHub HTML-escapes them. Use `\lt` and `\gt`, and
   `\langle … \rangle` for inner products.
7. **No bare `*` inside math — write `\ast`.** A `*` is Markdown emphasis. Two of them anywhere
   on the same line, even in two separate math spans and even inside a `$$` block, become an
   `<em>` and the math is destroyed. Convolution is `x[n]\ast h[n]`.
8. **No bare `|` inside math.** Use `\lvert … \rvert`, `\mid`, or `\Bigg\rvert` for an
   evaluation bar. Besides splitting table cells, `|_{` is an emphasis opener: it pairs with a
   later `_` and silently mangles the whole block.
9. **No `](` inside math.** It is Markdown link syntax and the block vanishes. Brace the
   bracketed part instead: `{x[n]}(re^{j\omega})`.
10. **No environment inside inline math.** GitHub renders no `\begin{...}` in a `$…$` span, in a
    table cell or anywhere else. Use a display block, or write the cases out in words:
    `$x(t)=1$ for $\lvert t\rvert\lt T_1$, $x(t)=0$ otherwise`.
11. `\tag{n}` at most once per block, after `\end{aligned}`, right before the closing `$$`.
12. **ASCII only inside math.** No full-width brackets, no CJK. Words go in `\text{...}`,
   differentials are `\mathrm{d}`.
13. **Figures** are one line: `<div align="center"><img src="../assets/NAME.png" alt="..." height="200"></div>`
    followed by a blank line. Quote every attribute; `height="200"`, not `height="200px"`.
14. **One H1 per file**, as the first line, and no heading-level jumps. No math in headings —
    it breaks the anchor and the generated table of contents.
15. **No `[TOC]`.** It is Typora-only and renders literally on GitHub. The build script generates
    a table of contents for the HTML and PDF; GitHub shows its own outline.

## Notation

| Meaning | Write |
| :-- | :-- |
| Fourier pair | `\overset{\mathcal{F}}{\longleftrightarrow}` |
| Laplace pair | `\overset{\mathcal{L}}{\longleftrightarrow}` |
| z-transform pair | `\overset{\mathcal{Z}}{\longleftrightarrow}` |
| Input to output | `\rightarrow` |
| Differential | `\mathrm{d}t` |
| Real / imaginary part | `\Re\lbrace s\rbrace`, `\operatorname{Re}\lbrace X(j\omega)\rbrace` |
| Absolute value | `\lvert x\rvert` |

Fundamental period and frequency are `T` and `\omega_0=\frac{2\pi}{T}` throughout.

## How the checker works

- `scripts/lib/extract.mjs` splits a file into math snippets the way GitHub does, and lints each
  one. Every rule has an id (`E-BS-PUNCT`, `E-LT-GT`, …) that appears in the output.
- `scripts/check-math.mjs` compiles every snippet with KaTeX **and** MathJax 3 and reports
  anything either one rejects, plus the structural rules above.
- `scripts/check-github.mjs` sends each file to GitHub's own renderer and compares the TeX that
  comes back, byte for byte, with the source. This is what catches a character GitHub silently
  changed. It needs the `gh` CLI, authenticated.
- `scripts/build.mjs` renders each file to a self-contained HTML page and prints it to `pdf/`
  with headless Chromium.

If you add a rule, add a failing and a passing fixture to `scripts/check-math.test.mjs`.
