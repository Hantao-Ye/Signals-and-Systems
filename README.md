# Signals and Systems

## 北京交通大学-信号与系统（20L750Q）

Lecture notes and worked exercises for an undergraduate Signals and Systems course, following
Oppenheim & Willsky together with 郑君里《信号与系统》. Written in Markdown with LaTeX math that
renders on GitHub, in the VS Code preview and in Typora.

## Notes

| Chapter | Topic | Notes | PDF |
| :-- | :-- | :-- | :-- |
| 1 | Signals and systems, basic signal models, system properties | [ch01](notes/ch01-signals-and-systems.md) | [PDF](pdf/ch01-signals-and-systems.pdf) |
| 2 | Continuous-time LTI systems, impulse response, convolution | [ch02](notes/ch02-continuous-time-lti-systems.md) | [PDF](pdf/ch02-continuous-time-lti-systems.pdf) |
| 3 | Discrete-time signals and systems, difference equations, convolution sum | [ch03](notes/ch03-discrete-time-signals-and-systems.md) | [PDF](pdf/ch03-discrete-time-signals-and-systems.pdf) |
| 4 | Fourier series for periodic signals | [ch04](notes/ch04-fourier-series.md) | [PDF](pdf/ch04-fourier-series.pdf) |
| 5 | The continuous-time Fourier transform | [ch05](notes/ch05-fourier-transform.md) | [PDF](pdf/ch05-fourier-transform.pdf) |
| 6 | The Laplace transform, ROC, system function | [ch06](notes/ch06-laplace-transform.md) | [PDF](pdf/ch06-laplace-transform.pdf) |
| 7 | The z-transform and the discrete-time Fourier transform | [ch07](notes/ch07-z-transform.md) | [PDF](pdf/ch07-z-transform.pdf) |

## Exercises

Worked problems; the solutions are scans of handwritten work.

| Set | Topic | Problems | PDF |
| :-- | :-- | :-- | :-- |
| 4 | Fourier series | [ex04](exercises/ex04-fourier-series.md) | [PDF](pdf/ex04-fourier-series.pdf) |
| 5 | Fourier transform | [ex05](exercises/ex05-fourier-transform.md) | [PDF](pdf/ex05-fourier-transform.pdf) |

## Building

The PDFs and the standalone HTML pages are generated, not hand-exported.

```sh
npm ci          # install the pinned toolchain
npm run check   # compile every equation with KaTeX and MathJax 3, lint the Markdown
npm run build   # write build/html/*.html and pdf/*.pdf
```

Requires Node 20+ and, for the PDFs, Chromium at `/usr/bin/chromium-browser`.
`npm run check:github` additionally re-renders each file through GitHub's own Markdown API and
verifies that the TeX survives it unchanged (needs the `gh` CLI).

## Contributing

The math follows a portable subset that renders identically in all three viewers.
[CONTRIBUTING.md](CONTRIBUTING.md) has the rules and the reasons behind them; `npm run check`
enforces them. Corrections and additional worked problems are welcome by pull request.

[CHANGELOG.md](CHANGELOG.md) records every correction made to the original 2020 notes.

Licensed under Apache 2.0; see [LICENSE](LICENSE).
