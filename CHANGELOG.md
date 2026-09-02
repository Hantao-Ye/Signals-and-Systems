# Changelog

Every correction made to the original 2020 notes while reorganizing them, so the changes can be
reviewed against the source. Pure syntax normalization (portable LaTeX delimiters, blank lines
around display math, quoted HTML attributes) is not listed here; see the commit history for that.

The files were renamed in the same pass: `CH_n.md` became `notes/chNN-<topic>.md`, `EX_n.md`
became `exercises/exNN-<topic>.md`, and `Notes-PDF/`, `Exercises-PDF/` became `pdf/`.

## Corrections

| File | Was | Now | Why |
| :--- | :--- | :--- | :--- |
| notes/ch01-signals-and-systems.md | `# CH_1` | `# Chapter 1: Signals and Systems` + one-paragraph chapter summary | file had no real title or opening paragraph |
| notes/ch01-signals-and-systems.md | `determinate and random signals` / `a determinate signal` | `Deterministic and Random Signals` / `a deterministic signal` | correct technical term |
| notes/ch01-signals-and-systems.md | `E.g.: noise, speech` indented 8 spaces | `_E.g.: noise, speech_` | 8-space indent rendered as a code block; now matches the other E.g. lines |
| notes/ch01-signals-and-systems.md | `**First Scaling, Second Shift**` + `**先尺缩，再平移**` | `**Scale first, then shift.**` | Chinese line duplicated the English; English only |
| notes/ch01-signals-and-systems.md | `## 1.4 Some Useful Signal Modes` | `## 1.4 Some Useful Signal Models` | typo: models, not modes |
| notes/ch01-signals-and-systems.md | `### Sampling Signals` | `### Sampling Function` + sentence "The sampling function is the sinc-type function" | $Sa(t)=\frac{\sin t}{t}$ is the sampling function, not a class of signals |
| notes/ch01-signals-and-systems.md | `x(t)=\delta'(t-t_0)&=x(t_0)\delta'(t-t_0)-x'(t_0)\delta(t-t_0)` | `x(t)\delta'(t-t_0)&=x(t_0)\delta'(t-t_0)-x'(t_0)\delta(t-t_0)` | the identity is for the product $x(t)\delta'(t-t_0)$; as written it asserted $x(t)=\delta'(t-t_0)$ |
| notes/ch01-signals-and-systems.md | `\int_{-\infty}^{\infty}{x(t_0)\delta'(t-t_0)\mathrm{d}t}=-x'(t_0)` | `\int_{-\infty}^{\infty}{x(t)\delta'(t-t_0)\mathrm{d}t}=-x'(t_0)` | the integrand must be $x(t)$; integrating the constant $x(t_0)$ does not give $-x'(t_0)$ |
| notes/ch01-signals-and-systems.md | `N-order linear differential equation` | `Nth-order linear differential equation` | ordinal form |
| notes/ch01-signals-and-systems.md | `about input values at time other than the current time` | `about input values at times other than the current time` | grammar |
| notes/ch01-signals-and-systems.md | `casual system` / `non-casual system` / `All memoryless systems are casual systems` | `causal system` / `non-causal system` / `All memoryless systems are causal systems` | spelling of the technical term |
| notes/ch01-signals-and-systems.md | `distinct input lead to distinct output` | `Distinct inputs lead to distinct outputs.` | grammar; made a full sentence |
| notes/ch01-signals-and-systems.md | `### Time-Invariant` | `### Time-Invariance` | heading names the property, matching the other property headings |
| notes/ch01-signals-and-systems.md | `complicated connection which combine the former two` | `complicated connection which combines the former two` | grammar |
| notes/ch01-signals-and-systems.md | `When r = 0` / `r > 0` / `r < 0` (plain text) | `When $r=0$` / `$r\gt 0$` / `$r\lt 0$` | variables set as math; bare `<`/`>` avoided |
| notes/ch01-signals-and-systems.md | `a function conveys information...` / `quantity exhibiting variation...` / `a process in which...` (bare fragments) | full sentences ("A signal is a function that conveys...", "A system is a process in which...") | sentence fragments under headings |
| notes/ch02-continuous-time-lti-systems.md | `# CH_2` | `# Chapter 2: Continuous-Time LTI Systems` + one-paragraph chapter summary | file had no real title or opening paragraph |
| notes/ch02-continuous-time-lti-systems.md | `the mathematical repression of a continuous-time LTI system` | `the mathematical representation of a continuous-time LTI system` | typo |
| notes/ch02-continuous-time-lti-systems.md | `\frac{d^nr(t)}{dt^n}` etc. (italic `d`) | `\frac{\mathrm{d}^nr(t)}{\mathrm{d}t^n}` etc. | differentials upright, matching the rest of the file (eqs. 1, 2 and the auxiliary-condition list) |
| notes/ch02-continuous-time-lti-systems.md | `satisfy tje characteristic equation` | `satisfy the characteristic equation` | typo |
| notes/ch02-continuous-time-lti-systems.md | `_If $\alpha_1$ is the k-th repeated roots, then there will be k number of $\alpha_1$:_$\sum_{i=1}^{k}{A_i t^{k-i}}e^{\alpha_1t}$` | `If $\alpha_1$ is a repeated root of multiplicity $k$, its contribution is $\sum_{i=1}^{k}{A_i t^{k-i}}e^{\alpha_1 t}$.` | garbled sentence; emphasis markers were glued to the `$` delimiters |
| notes/ch02-continuous-time-lti-systems.md | table header `Exciting $e(t)$` | `Excitation $e(t)$` | correct noun |
| notes/ch02-continuous-time-lti-systems.md | `B_1t^p+B_2t^{p-1}+L+B_pt+B_{p+1}` (3x in the particular-solution table) and `\frac{d^2r(t_0)}{dt^2},L,` | `\cdots` in place of each `L` | literal `L` was a stand-in for an ellipsis (4 occurrences) |
| notes/ch02-continuous-time-lti-systems.md | `X(s)=\int_{0}^{\infty}{x(t)e^{-st}\mathrm{d}t}` | `X(s)=\int_{0^-}^{\infty}{x(t)e^{-st}\mathrm{d}t}` | unilateral Laplace transform is defined from $0^-$ (as in chapter 6), which is the point of the section |
| notes/ch02-continuous-time-lti-systems.md | `**零输入响应**: 求系统的通解，由非零的$0_-$状态值决定的初始值（$0_+$状态值）求出待定系数` | `**Zero-input response**: solve the homogeneous equation; the undetermined coefficients follow from the initial values at $0_+$, which are fixed by the non-zero $0_-$ state.` | English only |
| notes/ch02-continuous-time-lti-systems.md | `**零状态响应**: 在激励信号作用下求系统方程的全解，由$0_-$状态值为零决定的初始值（$0_+$状态值）求待定系数` | `**Zero-state response**: solve the complete equation under the excitation; the undetermined coefficients follow from the initial values at $0_+$ obtained with the $0_-$ state set to zero.` | English only |
| notes/ch02-continuous-time-lti-systems.md | `_Steady-state Response_: when $t\to\infty$, the response that keeps` | `... the response that remains` | wording |
| notes/ch02-continuous-time-lti-systems.md | `\text{Total Response }&=\\ & = \text{Natural Response}+...` | `\text{Total Response}&=\text{Natural Response}+\text{Forced Response}\\ &=...` | first line had an empty right-hand side, rendering a blank row |
| notes/ch02-continuous-time-lti-systems.md | `\sum_{k=1}^{n}{A_{zik}e^{\alpha_kt}+\sum_{k=1}^n{A_{zsk}e^{\alpha_kt}+B(t)}}` | `\sum_{k=1}^{n}{A_{zik}e^{\alpha_kt}}+\sum_{k=1}^n{A_{zsk}e^{\alpha_kt}}+B(t)` | the braces put the second sum and $B(t)$ inside the first summand, so $B(t)$ was added $n$ times |
| notes/ch02-continuous-time-lti-systems.md | `Output\quad Signal = Input\quad Signal * Impulse\quad Signal` | `\text{Output Signal} = \text{Input Signal} * \text{Impulse Response}` | words set with `\text{}`, and the convolution is with the impulse *response*, not an "impulse signal" |
| notes/ch02-continuous-time-lti-systems.md | `\text{If }\lvert y(t)\rvert\lt\infty\text{, then }\int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\mathrm{d}\tau}\lt\infty` | `\text{Hence if }\int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\mathrm{d}\tau}\lt \infty\text{, then }\lvert y(t)\rvert\leq B\int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\mathrm{d}\tau}\lt \infty\text{, so the output is bounded.}` | the chain of inequalities proves absolute integrability $\Rightarrow$ bounded output; the old last line stated the converse |
| notes/ch02-continuous-time-lti-systems.md | `## Intro Linear Time-invariant system` | `## Introduction` with a lead-in sentence | unnumbered heading was not a sentence; matches `## Introduction` in ch03 |
| notes/ch02-continuous-time-lti-systems.md | `|h(t)|`, `|y(t)|`, `|x(t)|` (bare pipes) | `\lvert h(t)\rvert` etc. | proper delimiters; bare `\|` in math is fragile on GitHub |
| notes/ch01-signals-and-systems.md, notes/ch02-continuous-time-lti-systems.md | `|C|`, `|k|` (bare pipes) | `\lvert C\rvert`, `\lvert k\rvert` | same |
| notes/ch03-discrete-time-signals-and-systems.md | `-\infty\leq n\leq \infty` | `-\infty\lt n\lt\infty` | n is never equal to infinity; the two-sided range is open |
| notes/ch03-discrete-time-signals-and-systems.md | **Limited Sequence** | **Finite-length Sequence** | standard English term for a sequence supported on $n_1\leq n\leq n_2$ |
| notes/ch03-discrete-time-signals-and-systems.md | `z[n]=\sum_{k=\infty}^{\infty}{x[k]}` | `z[n]=\sum_{k=-\infty}^{n}{x[k]}` | missing minus sign on the lower limit; accumulator upper limit must be n, otherwise z[n] does not depend on n |
| notes/ch03-discrete-time-signals-and-systems.md | heading "Some Useful Modes" | "Some Useful Sequences" | these are sequences, not modes |
| notes/ch03-discrete-time-signals-and-systems.md | `\delta[n-t]`, `n\neq t`, `n=t` | `\delta[n-n_0]`, `n\neq n_0`, `n=n_0` | `t` is the continuous-time variable; a discrete-time impulse is shifted by an integer $n_0$ |
| notes/ch03-discrete-time-signals-and-systems.md | heading "General Nth-order Linear Constant-coefficient Difference Solution" | "... Difference Equation" | the displayed object is the equation, not its solution |
| notes/ch03-discrete-time-signals-and-systems.md | "Eigen Equation" | "characteristic equation" | matches the terminology used in chapter 2 for the same idea |
| notes/ch03-discrete-time-signals-and-systems.md | "Eigenvalue" | "characteristic roots" | matches the terminology used in chapter 2 for the same idea |
| notes/ch03-discrete-time-signals-and-systems.md | "Zero-input Solution + Zero-state Response" | "Zero-input Response + Zero-state Response" | both terms are responses; "solution" was inconsistent |
| notes/ch03-discrete-time-signals-and-systems.md | `解出齐次解` | "Solve for the homogeneous solution." | translated to English; Chinese source line deleted |
| notes/ch03-discrete-time-signals-and-systems.md | `利用回溯法和$0_-$条件解出每个冲激函数的常系数` | "Use backward recursion together with the $0_-$ conditions to find the constant coefficient of each impulse term." | translated to English; Chinese source line deleted |
| notes/ch03-discrete-time-signals-and-systems.md | `x[-1]\delta[n-1]` | `x[-1]\delta[n+1]` | the sample at n=-1 is selected by delta[n+1]; as written delta[n-1] appeared twice in the same expansion |
| notes/ch03-discrete-time-signals-and-systems.md | `\sum_{m=\infty}^{\infty}{x[m]\delta[n-m]}` | `\sum_{m=-\infty}^{\infty}{x[m]\delta[n-m]}` | missing minus sign on the lower limit (impulse representation) |
| notes/ch03-discrete-time-signals-and-systems.md | `\sum_{m=\infty}^{\infty}{x[m]h[n-m]}` | `\sum_{m=-\infty}^{\infty}{x[m]h[n-m]}` | missing minus sign on the lower limit (convolution sum) |
| notes/ch03-discrete-time-signals-and-systems.md | `x[n]*h_1[n]*h_2[n]=x[n]*(h_1[n]*h_2[n])` | `(x[n]*h_1[n])*h_2[n]=x[n]*(h_1[n]*h_2[n])` | associativity needs the left grouping shown explicitly, otherwise the statement is vacuous |
| notes/ch03-discrete-time-signals-and-systems.md | "Upright Formula Method" | "Long-multiplication (tabular) method" | literal translation of 竖式; the English name is long multiplication |
| notes/ch03-discrete-time-signals-and-systems.md | `\sum{\lvert h[n]\rvert}=P\lt\infty` | `\sum_{n=-\infty}^{\infty}{\lvert h[n]\rvert}\lt\infty` | summation index and limits were missing; P was never defined |
| notes/ch03-discrete-time-signals-and-systems.md | `C_1\alpha_1^n+\cdots+C_N\alpha_N^n` (bare expression) | `y_h[n]=C_1\alpha_1^n+\cdots+C_N\alpha_N^n` | the homogeneous solution was an expression with no left-hand side once the aligned "labels" column was removed |
| notes/ch03-discrete-time-signals-and-systems.md | `x[n]\rightarrow x[an]\qquad x[n]\rightarrow x[\frac{n}{a}]` | `z[n]=x[an]` or `z[n]=x[n/a]` | plain `\rightarrow` is reserved for input-to-output maps; time scaling is an operation like the other bullets |
| exercises/ex05-fourier-transform.md | "showed in the following figure" | "shown in the following figure" | grammar |
| exercises/ex05-fourier-transform.md | "Given the Fourier transform , evaluate ..." | "Given the Fourier transform $X(j\omega)$ shown in the figure, evaluate ..." | the transform was never named; sentence had a dangling comma |
| exercises/ex04-fourier-series.md | `> fix: $a_k$ is purely imaginary and odd` | `> Correction: $a_k$ is purely imaginary and odd.` | rendered as a proper blockquote sentence instead of an editing note |
| exercises/ex04-fourier-series.md | `x(t)`, `T = 2`, `A`, `B`, `C` in prose | `$x(t)$`, `$T = 2$`, `$A$`, `$B$`, `$C$` | symbols in prose were plain text in some problems and math in others |
| notes/ch04-fourier-series.md | `\sum_{-\infty}^{\infty}{\lvert a_k\rvert^2}` (2 occurrences: summary block and 4.3) | `\sum_{k=-\infty}^{\infty}` | summation index was missing |
| notes/ch04-fourier-series.md | fundamental period/frequency written $T_1,\omega_1$ in the trigonometric half of the chapter | $T$, $\omega_0=\frac{2\pi}{T}$ throughout, defined once where the trigonometric series is introduced | the exponential half of ch04 and all of ch05 already use $T,\omega_0$; $T_1$ is reserved for the pulse half-width elsewhere in the notes |
| notes/ch04-fourier-series.md | (no cross-textbook note) | added one sentence: $F(n\omega_0)$ in Zheng Junli is Oppenheim's $a_n$ of the complex exponential series, not the trigonometric cosine coefficient $a_n$ | the two books' symbols collide in the same section |
| notes/ch04-fourier-series.md | `x(t)=c_0+\sum_{n=0}^{\infty}{c_n\cos(n\omega_0t+\phi_n)}` | `\sum_{n=1}^{\infty}` | with a separate $c_0$ the DC term is counted twice |
| notes/ch04-fourier-series.md | `a_n = c_n \cos(\phi)` | `a_n = c_n \cos(\phi_n)` | missing subscript; the neighbouring $b_n=-c_n\sin(\phi_n)$ already has it |
| notes/ch04-fourier-series.md | real and even $x(t)$: `c_n=a_n` | `c_n=\lvert a_n\rvert` | $c_n=\sqrt{a_n^2+b_n^2}=\lvert a_n\rvert$; the $\phi_n=\pm\pi$ case for $a_n\lt 0$ only makes sense with the absolute value |
| notes/ch04-fourier-series.md | heading "Complex Exponentially Fourier Series" | "Complex Exponential Fourier Series" | grammar |
| notes/ch04-fourier-series.md | `\sum_{n=-1}^{-\infty}{F(n\omega_0)e^{jn\omega_0t}}` | `\sum_{n=-\infty}^{-1}` | reversed summation limits |
| notes/ch04-fourier-series.md | "$a_1e^{\pm j\omega_0t}$: fundamental components" | `$a_{\pm1}e^{\pm j\omega_0t}$` | the negative-frequency term carries the coefficient $a_{-1}$, not $a_1$ |
| notes/ch04-fourier-series.md | "$a_ne^{\pm jn\omega_0t}$: Nth harmonic components" | `$a_{\pm n}e^{\pm jn\omega_0t}$: nth harmonic components` | same sign issue; index is lowercase $n$, not $N$ |
| notes/ch04-fourier-series.md | "and $F(n\omega)$ is the **real function**" | "and $F(n\omega_0)$ is a **real function**" | inconsistent subscript on the frequency argument |
| notes/ch04-fourier-series.md | "$F(n\omega_1)$ is the **virtual function**" | "$F(n\omega_0)$ is **purely imaginary**" | mistranslation of 虚函数 |
| notes/ch04-fourier-series.md | `\int_0^{\frac{T}{2}}{x(t)\cos(n\omega_0t)}` and the matching `\sin` integral | added `\mathrm{d}t` to both | integrand had no differential |
| notes/ch04-fourier-series.md | Dirichlet condition "must be integrable" | "must be absolutely integrable over one period" | the condition is absolute integrability on a period, not mere integrability |
| notes/ch05-fourier-transform.md | "(how to check $X^*$: $j = -j$)" | "(to form $X^*$, replace $j$ by $-j$)" | "$j=-j$" is a false equation; it is a substitution rule |
| notes/ch05-fourier-transform.md | pairs table `\sum_{k=-\infty}^{\infty}{a_ke^{j\omega_0 t}}` | `\sum_{k=-\infty}^{\infty}{a_ke^{jk\omega_0 t}}` | the exponent lost its summation index $k$; as written every term has the same frequency |
| notes/ch05-fourier-transform.md | pairs table `$a_1=-a_{-1}=1/2j\quad a_k=0$` | `\frac{1}{2j}` | "1/2j" is ambiguous between $\frac{1}{2j}$ and $\frac{1}{2}j$ |
| notes/ch05-fourier-transform.md | properties table `\int_{-\infty}^t{x(t)\mathrm{d}t}` | `\int_{-\infty}^t{x(\tau)\mathrm{d}\tau}` | the upper limit was reused as the integration variable (the body of 5.3 already had it right) |
| notes/ch05-fourier-transform.md | pairs table `$\delta(t-t_0)$` -> `$e^{j\omega t_0}$` | `e^{-j\omega t_0}` | sign error; contradicts the time-shift property in the properties table |
| notes/ch05-fourier-transform.md | table entry "$X(j)\omega$ is real and even" | `$X(j\omega)$ is real and even` | misplaced parenthesis |
| notes/ch05-fourier-transform.md | table column header "Fourier Signal" | "Fourier Transform" | the column holds transforms, not signals |
| notes/ch05-fourier-transform.md | heading "5.1 ... The Continuous-Time Fourier Time Transform" | "5.1 ... The Continuous-Time Fourier Transform" | stray "Time" |
| notes/ch05-fourier-transform.md | `X(j\omega)=\lim_{T\to\infty}{Ta_k}=\lim_{\omega_0}{2\pi \frac{a_k}{\omega_0}}` | `\lim_{\omega_0\to 0}` | the second limit had no target; $T\to\infty$ is $\omega_0\to 0$ |
| notes/ch05-fourier-transform.md | "$X(j\omega)$ is actually spectrum-density function" | "is a spectral density function" | terminology and grammar |
| notes/ch05-fourier-transform.md | "is also called as the **inverse fourier transform**" / "is called as the **fourier transform pair**" | "is also called the **inverse Fourier transform**" / "is called the **Fourier transform pair**" | grammar; Fourier is a proper name |
| notes/ch05-fourier-transform.md | "An useful relationship" | "A useful relationship" | grammar |
| notes/ch05-fourier-transform.md | Dirichlet condition "must be integrable" | "must be absolutely integrable" | the transform's existence condition is absolute integrability |
| notes/ch05-fourier-transform.md | `x^*(t)\overset{\mathcal{F}}{\longleftrightarrow}X^*(j\omega)` | `X^*(-j\omega)` | conjugation reflects the frequency axis; the pairs table already had the correct form |
| notes/ch05-fourier-transform.md | "if $x(t)$ is real, then $X(j\omega)=X^*(j\omega)$" | `X(-j\omega)=X^*(j\omega)` | as written it forces $X$ to be real for every real signal; conjugate symmetry relates $\omega$ to $-\omega$ |
| notes/ch05-fourier-transform.md | `X(j\omega)=\lvert X(j\omega)\rvert e^{j\phi(\omega)}=Re(\omega)+jIm(\omega)` and `x_e(t)\leftrightarrow Re(\omega)`, `x_o(t)\leftrightarrow jIm(\omega)` | `\operatorname{Re}\lbrace X(j\omega)\rbrace` / `\operatorname{Im}\lbrace X(j\omega)\rbrace`, with an added sentence that the even/odd decomposition result holds for real $x(t)$ | Re and Im are operators applied to $X(j\omega)$, not separate functions of $\omega$; the decomposition property is stated only for real signals |
| notes/ch05-fourier-transform.md | `**Fourier Transform**: $X(j\omega)=\lt x,e^{j\omega t}\gt$` | `$X(j\omega)=\langle x, e^{j\omega t}\rangle$` | angle brackets, not less-than/greater-than signs |
| notes/ch06-laplace-transform.md | `## CH_6` | `# Chapter 6: The Laplace Transform` + intro paragraph | first heading must be an H1 and name the chapter |
| notes/ch06-laplace-transform.md | `## Tables and Equations` at the top of the file | `## Summary: Key Equations and Tables` at the end of the file | cheat sheet belongs after the material it summarises, so the chapter reads in teaching order |
| notes/ch06-laplace-transform.md | `X(j\omega) = \int[x(t)e^{-\sigma t}]e^{-j\omega t}\mathrm{d}t` | `X(\sigma+j\omega) = \int[x(t)e^{-\sigma t}]e^{-j\omega t}\mathrm{d}t` | the left side is the Fourier transform of the damped signal, not of $x(t)$ |
| notes/ch06-laplace-transform.md | `an extension of the Fourier` | `an extension of the Fourier transform` | dangling noun |
| notes/ch06-laplace-transform.md | one blockquote line with a stray `>` between the two LT pairs | two separate blockquote lines | the stray `>` rendered inline instead of starting a new quote line |
| notes/ch06-laplace-transform.md | `the roots of $S(s)$ are defined as the poles` | `the roots of $D(s)$ are defined as the poles` | the denominator was named $D(s)$ just above |
| notes/ch06-laplace-transform.md | `poles an zeros` | `poles and zeros` | typo |
| notes/ch06-laplace-transform.md | `referred to a as` | `referred to as` | typo |
| notes/ch06-laplace-transform.md | `consists of stripes parallel to the $j\omega$-axis` | `consists of strips parallel to the $j\omega$-axis` | a ROC is a vertical strip, not a stripe |
| notes/ch06-laplace-transform.md | `the the ROC id the entire s-plane` | `then the ROC is the entire s-plane` | typo |
| notes/ch06-laplace-transform.md | `can be determine by` | `can be determined by` | typo |
| notes/ch06-laplace-transform.md | `\int^{\sigma+j\omega}_{\sigma-j\omega}{X(s)e^{st}\mathrm{d}s}` | `\int_{\sigma-j\infty}^{\sigma+j\infty}{X(s)e^{st}\mathrm{d}s}` | the contour runs the full vertical line; limits must not contain the integration variable's own value |
| notes/ch06-laplace-transform.md | `a_{m-1}s^{m-a}` | `a_{m-1}s^{m-1}` | exponent typo in the partial-fraction numerator |
| notes/ch06-laplace-transform.md | `X(s)=\sum_{i=1}^{n}{\frac{A_i}{s+a_i}}` | `X(s)=\sum_{i=1}^{n}{\frac{A_i}{s-p_i}}` | the poles were named $p_i$; $a_i$ already denotes numerator coefficients |
| notes/ch06-laplace-transform.md | `j\omega -p_j = B_j e^{j\phi_i}` | `j\omega -p_j = B_j e^{j\theta_j}` | copy-paste of the zero-vector angle; the phase formula below uses $\theta_j$ |
| notes/ch06-laplace-transform.md | `\|X(j\omega)\| = M \frac{\prod_{i=1}^R(j\omega-z_i)}{\prod_{j=1}^R(j\omega-p_j)}` | `\lvert X(j\omega)\rvert = \lvert M\rvert\frac{\prod_{i=1}^{R}A_i}{\prod_{j=1}^{P}B_j}` | a magnitude must be built from the magnitudes $A_i,B_j$; the pole product runs to $P$, not $R$; the gain must be $\lvert M\rvert$ |
| notes/ch06-laplace-transform.md | `x_1(t)*bx_2(t)\longleftrightarrow X_1(s)X_2(s)` | `x_1(t)*x_2(t)\overset{\mathcal{L}}{\longleftrightarrow} X_1(s)X_2(s)` | stray coefficient $b$ left over from the linearity property |
| notes/ch06-laplace-transform.md | `the unilateral transform of a casual signal` | `... of a causal signal` | typo |
| notes/ch06-laplace-transform.md | `#### Conductor` | `#### Capacitor` | the equations in the section are the capacitor's |
| notes/ch06-laplace-transform.md | `i_c(t) = C\frac{\mathrm{d}v_c(t)}{\mathrm{d}t}` | `i_C(t) = C\frac{\mathrm{d}v_C(t)}{\mathrm{d}t}` | subscript case must match $I_C$, $V_C$ on the following lines |
| notes/ch06-laplace-transform.md | `### $H(s)$ Poles` | `### Poles of the System Function` | math in a heading breaks anchors and the TOC |
| notes/ch06-laplace-transform.md | `- Conjugation Poles` | `- Complex-conjugate Poles` | "conjugation" is the operation; the poles are a complex-conjugate pair |
| notes/ch06-laplace-transform.md | `Constant amplitude shock` / `Shock increase` / `Shock decrease` | `Constant-amplitude oscillation` / `Growing oscillation` / `Decaying oscillation` | mistranslation of 振荡 (oscillation) |
| notes/ch06-laplace-transform.md | `Poles on Right Part of ROC` / `Poles on Left Part of ROC` | `Poles in the right half of the s-plane` / `Poles in the left half of the s-plane` | poles are never inside the ROC |
| notes/ch06-laplace-transform.md | summary table headers `Aperiodic Signal \| Fourier Signal` | `Signal \| Laplace Transform` | headers copied from the Fourier chapter |
| notes/ch06-laplace-transform.md | ROC column `$s\gt0$`, `$s\lt0$`, `$s\gt-\alpha$`, `$s\lt-\alpha$` | `$\Re\lbrace s\rbrace\gt0$` etc. | inequalities must be on the real part of the complex variable $s$ |
| notes/ch06-laplace-transform.md | ROC `$s\gt\alpha$` for $[e^{-\alpha t}\cos\omega_0 t]u(t)$ and $[e^{-\alpha t}\sin\omega_0 t]u(t)$ | `$\Re\lbrace s\rbrace\gt-\alpha$` | the poles are at $s=-\alpha\pm j\omega_0$, so the ROC lies to the right of $-\alpha$ |
| notes/ch06-laplace-transform.md | property row `$\int_{-\infty}^t{x(t)\mathrm{d}t}$` | `$\int_{-\infty}^t{x(\tau)\mathrm{d}\tau}$` | the upper limit was reused as the dummy variable |
| notes/ch07-z-transform.md | `# CH_7` | `# Chapter 7: The z-Transform` + intro paragraph | heading must name the chapter |
| notes/ch07-z-transform.md | `the z-transform expand the application in which Fourier analysis can be used` | `the z-transform extends the range of applications in which Fourier analysis can be used` | grammar and meaning |
| notes/ch07-z-transform.md | `\int_{-\infty}^{\infty}{\delta(t-nT)e^{st}\mathrm{d}t}` | `\int_{-\infty}^{\infty}{\delta(t-nT)e^{-st}\mathrm{d}t}` | dropped minus sign; the result $e^{-snT}$ on the same line requires it |
| notes/ch07-z-transform.md | both partial-fraction bullets read `ROC outside the pole` | `ROC outside the pole ($\lvert z\rvert\gt\lvert a_i\rvert$)` and `ROC inside the pole ($\lvert z\rvert\lt\lvert a_i\rvert$)` | the second bullet, whose inverse is $-A_i a_i^n u[-n-1]$, is the left-sided (inside) case |
| notes/ch07-z-transform.md | `\pod{z-z_r}`, `\pod{e^{j\omega}-z_r}`, `\pod{z-p_k}`, `\pod{e^{j\omega}-p_k}` | `(z-z_r)`, `(e^{j\omega}-z_r)`, `(z-p_k)`, `(e^{j\omega}-p_k)` | `\pod` is the amsmath "(mod ...)" macro, not parentheses |
| notes/ch07-z-transform.md | `e^{j\omega}-z_r = A-r e^{j\psi_r}` | `e^{j\omega}-z_r = A_r e^{j\psi_r}` | subscript typed as a minus sign |
| notes/ch07-z-transform.md | `\phi(\omega） = \sum_{r=1}^{M}{}\psi_r-...` | `\phi(\omega) = \sum_{r=1}^{M}\psi_r-...` | full-width CJK `）` (U+FF09) broke the math; also dropped the empty group |
| notes/ch07-z-transform.md | `z[n-n_0]\longleftrightarrow z^{-n_0}Z(z)` | `x[n-n_0]\overset{\mathcal{Z}}{\longleftrightarrow} z^{-n_0}X(z)` | the signal is $x[n]$ and its transform $X(z)$; $z$ is the transform variable |
| notes/ch07-z-transform.md | `Special Case: when z = $e^{j\omega_0}$` | `Special Case: when $z_0 = e^{j\omega_0}$` | it is the scaling constant $z_0$ that is set, not the transform variable |
| notes/ch07-z-transform.md | `casual` (3 occurrences: causal sequence, causal system function, causal and stable system) | `causal` | typo |
| notes/ch07-z-transform.md | `A system with rational system with rational system function $H(z)$` | `A system with rational system function $H(z)$` | duplicated phrase |
| notes/ch07-z-transform.md | `x[n+1] \longleftrightarrow z[X(z)-x(0)]` in the initial-value block | `x[n+1] \overset{\mathcal{Z}}{\longleftrightarrow} z[X(z)-x[0]]`, split out with a note that it is a unilateral-transform property ($m=1$ of the time-advance property in 7.8) | $x(0)$ used round brackets for a discrete-time sample, and the relation is not part of the initial-value theorem |
| notes/ch07-z-transform.md | `all of the poles of $H(z)$ lie inside the i=unit circle` | `... inside the unit circle` | typo |
| notes/ch07-z-transform.md | pole-behaviour table written entirely in Chinese (极点位置 / 等辐 / 减幅 / 增幅 ...) | English 4-column table (s-plane pole location, Behaviour of $h(t)$, z-plane pole location, Behaviour of $h[n]$) | notes are English-only; 辐 in the source is a typo for 幅 (amplitude) |
| notes/ch07-z-transform.md | `H(e^{j\omega}) = \sum h[n]e^{-jn\omega}` and `h[n] = \frac{1}{2\pi}\int H(e^{j\omega})e^{jn\omega}\mathrm{d}\omega` | `e^{-j\omega n}` / `e^{j\omega n}` | exponent ordering must match the rest of the chapter |
| notes/ch07-z-transform.md | body text `need more examples` under "Solving Difference Equations Using the Unilateral z-Transform" | `> TODO: add worked examples.` | marks the gap clearly instead of reading as prose |
## Noted but not changed

These need the author's judgement. Nothing in this section has been edited.

### Flagged, not changed (ch01, ch02)

- **ch01, section 1.3**: the annotation on `### Time Reversal _(left +, right -)_` looks like it belongs to **time shift**, not time reversal (a shift $x(t-t_0)$ moves the signal right for $t_0\gt0$ and left for $t_0\lt0$; a reversal has no such sign convention). Left exactly as it was — please confirm which heading it was meant for.
- **ch02, section 2.1**: the parenthetical `(**the basic solution to characteristic solutions**)` that was fenced off by a `***` rule is garbled. It probably meant "the basic form of the homogeneous solution". I did not invent a meaning: the words are kept verbatim, now folded into step 2 as ordinary prose ("... satisfy the characteristic equation, and give the basic solution to characteristic solutions"). Please supply the intended wording.
- **ch02, heading 2.2 "Partial Initial Conditions"**: probably a mistranslation of 起始点的跳变, i.e. "jumps at the initial instant" (the $0_-\to0_+$ transition, which is exactly what the three subsections cover). Heading left unchanged.
- **ch02, section 2.4**: the $h(t)$ table stops the singular part at $C\delta'(t)$ for the $n\lt m$ row. Strictly, for $n\lt m$ the singular part extends to $\delta^{(m-n)}(t)$, i.e. $\sum_{i=0}^{m-n}{B_i\delta^{(i)}(t)}$. Table left unchanged.

### Additional findings (not in the brief, not changed)

- **ch02 equation numbering**: `\tag{1}`, `\tag{2}`, `\tag{3}` appear in 2.1, then 2.4 re-uses `\tag{1}` for the same equation and jumps to `\tag{4}`. Tag (1) is therefore duplicated in the file and there is no equation (4)'s predecessor in between. Consider renumbering per chapter.
- **ch01 section 1.2**: "signals with neither finite E nor finite P" uses bare `E` and `P` in prose while the two bullets above use `$0\lt E\lt\infty$`. Consistent, but the labels `E` and `P` are never defined in the chapter (no energy/power integrals are given).
- **ch01 section 1.7**: `N first-order differential equations` uses `N` where 1.7's other bullet now says "Nth-order"; both are plain text, not math, throughout the chapter.

### Flagged, not changed (ch03, exercises)

- **Homework numbering oddity.** In `exercises/ex04-fourier-series.md` the last three problems are `## Homework 3.1`, `## Homework 3.2`, `## Homework 3.3` — chapter-3 numbering inside the chapter-4 exercise file. The numbering comes from the original assignment sheet and was kept as-is per instruction, but the mismatch between the file (Fourier series, chapter 4 material) and the "3.x" labels will look like a typo to a reader. Worth renumbering to 4.1/4.2/4.3 once someone confirms the assignment source.
- **Exercise solutions are scanned handwriting.** Every solution in `ex04` and `ex05` is a JPEG scan (`assets/EX_4_*.jpg`, `assets/EX_5_*.jpg`), not text. The solutions are therefore not searchable, not selectable, not accessible to screen readers beyond the `alt` text I added, and cannot be checked by `scripts/check-math.mjs`. Any future math corrections to solutions require re-scanning or transcribing them.
- **`assets/EX_5_1.jpg` does not exist.** The `ex05` figures start at `EX_5_2.jpg` and run to `EX_5_11.jpg` with no gap otherwise. Either the first scan was never committed or the numbering simply starts at 2. No image is missing from the document as written (the checker reports no `E-IMG-MISSING`), so I left it alone.
- **Homework 3.2 has no problem statement.** "Determine the Fourier series representations for the following signals" is followed directly by the two solution scans — the signals themselves appear only inside the handwritten images. A reader cannot tell what the problem is without squinting at the scan.
- **Example 5.7 is likewise incomplete without the scan.** The problem says "shown in the figure" and the figure (`EX_5_10.jpg`) is a scan; the spectrum is never described in text.
- **ch03 forced-response table overloads `$A$`.** The row `|$A$|$C$|` uses `A` for a constant input, while the rows above use `A` for the unknown output amplitude. Renaming the constant input (e.g. to `$K$`) would remove the clash, but I did not change it because it is a verbatim copy of the course table.
- **ch03 sinusoidal sequence has no periodicity condition.** `$x[n]=\sin{n\omega_0}$` is given with no note that it is periodic only when `$\omega_0/2\pi$` is rational — one of the classic discrete-time gotchas and the main thing that distinguishes it from the continuous-time case. Adding a sentence would be a content addition, not a fix, so I left it out.
- **ch03 heading capitalization is inconsistent.** `### the Representation of Discrete-time Signals in Terms of Impulses` starts lowercase, and "Discrete-time" / "Discrete-Time" both appear across headings. Left as-is to avoid churning anchors that other files may link to.
- **`assets/Ch_3_figure_*.png` have no captions.** I added `alt` text based on what each figure plots (ramp sequence, real exponential, block-diagram elements), but the figures are unnumbered and unreferenced from the prose.

### Flagged, not changed (ch04, ch05)

- **ch04, effect of symmetry.** For an even $x(t)$ the file asserts $a_n \neq 0$ and for an odd $x(t)$ it asserts $b_n \neq 0$. Individual coefficients can still vanish (e.g. a square wave has $a_n=0$ for all even $n$); the claim is only that these are the coefficients that are *not required* to vanish. "in general nonzero" would be safer wording.
- **ch04, even function.** The same block gives $\phi_n = 0$ for an even signal. That holds only when $a_n \gt 0$; when $a_n \lt 0$ the phase is $\pm\pi$, exactly as the earlier alternative-form block states. The two statements are inconsistent as written.
- **ch05, section 5.2.** The derivation opens with $\int_{-\infty}^{\infty}{e^{j\omega_0 t}e^{-j\omega t}\mathrm{d}t}=\frac{1}{j(\omega_0-\omega)}e^{j(\omega_0-\omega)t}\big|_{-\infty}^{\infty}$. That integral does not converge and the boundary term has no limit; the line is presumably there to motivate the impulse result that follows, but the text never says so.
- **ch05, section 5.1, inner-product line.** $X(j\omega)=\langle x, e^{j\omega t}\rangle$ is only correct if the inner product conjugates its *second* argument, $\langle x,y\rangle=\int x(t)y^*(t)\mathrm{d}t$. With the physics convention (conjugate in the first argument) the line would give the inverse transform's kernel. The convention is never stated.

### Flagged, not changed (ch06, ch07)

- **ch06, "The Fourier transform is a special case of the Laplace transform when $\sigma=0$"** — true only when the ROC of $X(s)$ contains the $j\omega$-axis. For a signal such as $e^{t}u(t)$ the Laplace transform exists (ROC $\Re\lbrace s\rbrace\gt1$) but setting $\sigma=0$ evaluates $X(s)$ outside its ROC and the Fourier transform does not converge. The blockquote should be qualified.
- **ch06, ROC statements of the form "ROC $=R_1\cap R_2$"** (linearity and convolution properties, and the corresponding summary rows) — strictly these should read "ROC contains at least $R_1\cap R_2$", since pole-zero cancellation between the two transforms can enlarge the region. Chapter 7 already states it in the "containing" form for the same two properties, so the two chapters are inconsistent.
- **ch07, promised Final-Value Theorem is missing.** Section 7.5 is titled "Initial-Value and Final-Value Theorems" but only the initial-value result $x[0]=\lim_{z\to\infty}X(z)$ is given. The discrete-time final-value theorem is $\lim_{n\to\infty}x[n]=\lim_{z\to1}(1-z^{-1})X(z)$ (valid when the limit exists).
- **ch07, `X(s)|_{z=e^{sT}}` in section 7.1** substitutes into the wrong variable: the left-hand side is a function of $s$, so the evaluation bar should constrain $s$ (or the line should simply read $X(s)=X(z)$ under the change of variable $z=e^{sT}$).
- **ch07, "Definition" labels on causality and stability in section 7.6** are not definitions. Causality and stability are defined in the time domain ($h[n]=0$ for $n\lt0$; $\sum\lvert h[n]\rvert\lt\infty$); the statements given are the equivalent ROC characterisations and should be labelled as such.
- **ch07, the feedback formula $H(z)=H_1(z)/(1+H_1(z)H_2(z))$** assumes *negative* feedback at the summing junction. The figure should be stated (or captioned) as a negative-feedback interconnection; with positive feedback the denominator is $1-H_1H_2$.
### Equation numbering

Chapter 2 used `\tag{1}` twice and then jumped to `\tag{4}`. The tags are now chapter-prefixed and
sequential, `(2.1)` through `(2.5)`, matching the `(5.1)`/`(5.2)` style already used in chapter 5.
Equation (2.4) restates (2.1) in a new section and keeps its own number.

### Removed files

- `CH_*.html`, `EX_*.html`: Typora HTML exports, 3.3 MB, regenerated by `npm run build`.
- `assets/EX_5_1.jpg`: never referenced, and an earlier partial draft of the solution in
  `EX_5_2.jpg` (same problem, worked one step less far).
