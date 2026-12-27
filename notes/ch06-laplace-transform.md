# Chapter 6: The Laplace Transform

This chapter generalises the Fourier transform to complex frequency $s=\sigma+j\omega$: it defines the bilateral and unilateral Laplace transforms, the region of convergence and the pole-zero plot, the inverse transform by partial-fraction expansion, the transform properties, the s-domain representation of circuits, and the use of the system function $H(s)$ to characterise causality and stability of LTI systems.

## 6.1 The Laplace Transform

For some signals which have no Fourier transforms, we can preprocess them like

$$
X(\sigma+j\omega) = \int_{-\infty}^{\infty}{\Big[x(t)e^{-\sigma t}\Big]e^{-j\omega t}\mathrm{d}t}
$$

define $s = \sigma+j\omega$, and using $X(s)$ to denote this integral

$$
X(s) = \int_{-\infty}^{\infty}{x(t)e^{-st}\mathrm{d}t}
$$

which is a two-sided (bilateral) Laplace Transform

And we can say that the Laplace Transform is an extension of the Fourier transform

> **The Fourier transform is a special case of the Laplace transform when $\sigma = 0$**

$$
X(s) = \int_{0^-}^{\infty}{x(t)e^{-st}\mathrm{d}t}
$$

which is a one-sided (unilateral) Laplace Transform

some useful LT pairs

> $\cos(\omega t)u(t)\overset{\mathcal{L}}{\longleftrightarrow}\frac{s}{s^2+\omega^2}$, $\Re\lbrace s\rbrace \gt 0$
> $\sin(\omega t)u(t)\overset{\mathcal{L}}{\longleftrightarrow}\frac{\omega}{s^2+\omega^2}$, $\Re\lbrace s\rbrace \gt 0$

Generally, the Laplace transform is rational

$$
X(s) = \frac{N(s)}{D(s)}
$$

- the roots of $N(s)$ are defined as the zeros
- the roots of $D(s)$ are defined as the poles

the representation of $X(s)$ through its poles and zeros in the s-plane is referred to as the pole-zero plot of $X(s)$

## 6.2 Region of Convergence for Laplace Transform

- The ROC of $X(s)$ consists of strips parallel to the $j\omega$-axis in the s-plane
- For rational Laplace transforms, the ROC does not contain any poles
- If $x(t)$ is of finite duration and is absolutely integrable, then the ROC is the entire s-plane

the line $\Re\lbrace s\rbrace =\sigma_0$ is in the ROC

<div align="center"><img src="../assets/Ch_6_figure_1.png" alt="s-plane with a vertical line at abscissa sigma_0 lying inside the region of convergence"></div>

- If $x(t)$ is **right sided**, then all values of s for which $\Re\lbrace s\rbrace \gt \sigma_0$ will also be in the ROC; and the ROC of a right-sided signal is a right-half plane
- If $x(t)$ is **left sided**, then all values of s for which $\Re\lbrace s\rbrace \lt \sigma_0$ will also be in the ROC; and the ROC of a left-sided signal is a left-half plane
- If $x(t)$ is **two sided**, then the ROC will consist of a strip in the s-plane that includes the line $\Re\lbrace s\rbrace =\sigma_0$

<div align="center"><img src="../assets/Ch_6_figure_2.png" alt="Regions of convergence for right-sided, left-sided and two-sided signals in the s-plane"></div>

- If the Laplace transform $X(s)$ of $x(t)$ is rational, then its ROC is bounded by poles or extends to infinity. In addition, no poles of $X(s)$ are contained in the ROC
- If the Laplace transform $X(s)$ of $x(t)$ is rational, then if $x(t)$ is right sided, the ROC is the region in the s-plane to the right of the rightmost pole. If $x(t)$ is left sided, the ROC is the region in the s-plane to the left of the leftmost pole

## 6.3 The Inverse Laplace Transform

from the inverse Fourier transform, we could conclude that

$$
x(t)e^{-\sigma t}=\mathcal{F}^{-1}\lbrace X(s)\rbrace =\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(s)e^{j\omega t}\mathrm{d}\omega}
$$

multiplying both sides both by $e^{\sigma t}$, we can obtain

$$
x(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(s)e^{st}\mathrm{d}\omega}
$$

and obtain that $\mathrm{d}s=j\mathrm{d}\omega$

$$
x(t)=\frac{1}{2\pi j}\int_{\sigma-j\infty}^{\sigma+j\infty}{X(s)e^{st}\mathrm{d}s}
$$

we only discuss the class of **rational transforms**, the inverse Laplace transform can be determined by using the technique of **partial-fraction expansion**

$$
\begin{aligned}
X(s)=\frac{N(s)}{D(s)}&=\frac{a_ms^m+a_{m-1}s^{m-1}+\cdots+a_1s+a_0}{b_ns^n+b_{n-1}s^{n-1}+\cdots+b_1s+b_0}\\
    &= \frac{a_m(s-z_1)(s-z_2)\cdots(s-z_m)}{b_n(s-p_1)(s-p_2)\cdots(s-p_n)}
\end{aligned}
$$

- $m\lt n$ and no repeated roots in poles: $X(s)=\sum_{i=1}^{n}{\frac{A_i}{s-p_i}}$

## 6.4 Geometric Evaluation of the Fourier Transform from the Pole-Zero Plot

a general rational Laplace transform has the form

$$
X(s) = \frac{N(s)}{D(s)}
$$

which can be factored into the form

$$
X(s) = M \frac{\prod_{i=1}^{R}(s-z_i)}{\prod_{j=1}^P(s-p_j)}
$$

where $z_i$, $p_j$ are zeros and poles of $X(s)$

then denote **zero vectors** and **pole vectors**:

$$
\begin{gathered}
j\omega -z_i = A_i e^{j\phi_i}\\
j\omega -p_j = B_j e^{j\theta_j}
\end{gathered}
$$

<div align="center"><img src="../assets/Ch_6_figure_3.png" alt="Pole-zero plot showing the zero vector and pole vector drawn from a point on the j-omega axis" height="200"></div>

**Magnitude**:

$$
\lvert X(j\omega)\rvert = \lvert M\rvert\frac{\prod_{i=1}^{R}A_i}{\prod_{j=1}^{P}B_j}
$$

**Phase**:

$$
\angle X(j\omega) = \sum_{i=1}^R{\phi_i}-\sum_{j=1}^P{\theta_j}
$$

## 6.5 Properties of the Laplace Transform

### Linearity

$$
ax_1(t)+bx_2(t)\overset{\mathcal{L}}{\longleftrightarrow} aX_1(s)+bX_2(s)\qquad \text{ROC} = R_1\cap R_2
$$

### Time shifting

$$
x(t-t_0)\overset{\mathcal{L}}{\longleftrightarrow} e^{-st_0}X(s)\qquad \text{ROC}=R
$$

### Shifting in the s-domain

$$
e^{s_0t}x(t)\overset{\mathcal{L}}{\longleftrightarrow} X(s-s_0)\qquad \text{ROC}=R+\Re\lbrace s_0\rbrace
$$

### Time scaling

$$
\begin{gathered}
x(\alpha t)\overset{\mathcal{L}}{\longleftrightarrow} \frac{1}{\lvert \alpha\rvert}X\Big(\frac{s}{\alpha}\Big)\qquad \text{ROC}=\alpha R\\
x(-t)\overset{\mathcal{L}}{\longleftrightarrow} X(-s)\qquad \text{ROC}=-R
\end{gathered}
$$

### Conjugation

$$
x^\ast(t)\overset{\mathcal{L}}{\longleftrightarrow} X^\ast(s^\ast)\qquad \text{ROC}=R
$$

when $x(t)$ is real: $X(s) = X^\ast(s^\ast)$

> if $x(t)$ is real and if $X(s)$ has a pole or zero at $s = s_0$ , then $X(s)$ also has a pole or zero at the complex conjugate point $s = s_0^\ast$.

### Convolution property

$$
x_1(t)\ast x_2(t)\overset{\mathcal{L}}{\longleftrightarrow} X_1(s)X_2(s)\qquad \text{ROC} = R_1\cap R_2
$$

### Differentiation in the time domain

$$
\frac{\mathrm{d}x(t)}{\mathrm{d}t}\overset{\mathcal{L}}{\longleftrightarrow} sX(s)\qquad \text{ROC} = R
$$

### Differentiation in the s-domain

$$
-tx(t)\overset{\mathcal{L}}{\longleftrightarrow} \frac{\mathrm{d}X(s)}{\mathrm{d}s}\qquad \text{ROC}=R
$$

### Integration in the time domain

$$
\int_{-\infty}^{t}{x(\tau)\mathrm{d}\tau}\overset{\mathcal{L}}{\longleftrightarrow}\frac{X(s)}{s} \qquad \text{ROC} = R\cap\lbrace \Re\lbrace s\rbrace \gt 0\rbrace
$$

### The initial-value and final-value theorems

#### Initial-value Theorem

If $x(t) = 0$ for $t \lt  0$ and $x(t)$ contains no impulses or higher-order singularities at $t = 0$

$$
x(0^+) =\lim_{s\to\infty}{sX(s)}
$$

#### Final-value Theorem

If $x(t) = 0$ for $t \lt  0$ and $x(t)$ has a finite limit as $t\to\infty$

$$
\lim_{t\to\infty}{x(t)} = \lim_{s\to 0}{sX(s)}
$$

## 6.6 The Unilateral Laplace Transform

> the bilateral transform and the unilateral transform of a causal signal are identical
> the ROC for the unilateral transform is always a right-half plane
> unilateral transform can be recognized as the bilateral transform of $x(t)u(t)$

### Differentiation in the Time Domain

$$
\begin{gathered}
\frac{\mathrm{d}}{\mathrm{d}t}x(t)\overset{\mathcal{L}}{\longleftrightarrow} sX(s)-x(0^{-})\\
\frac{\mathrm{d}^n}{\mathrm{d}t^n}x(t)\overset{\mathcal{L}}{\longleftrightarrow} s^nX(s)-\sum_{k=0}^{n-1}{s^{n-k-1}x^{(k)}(0^-)}
\end{gathered}
$$

### Solving Differential Equations Using the Unilateral Laplace Transform

$$
\begin{gathered}
\sum_{k=0}^{N}{a_k \frac{\mathrm{d}^k y(t)}{\mathrm{d}t^k}}=\sum_{k=0}^{M}{b_k \frac{\mathrm{d}^k x(t)}{\mathrm{d}t^k}}\\
H(s) = \frac{\sum_{k=0}^{M}{b_k s^k}}{\sum_{k=0}^{N}{a_k s^k}}
\end{gathered}
$$

### Representation of Circuits in s-domain

#### Resistor

<div align="center"><img src="../assets/Ch_6_figure_4.png" alt="s-domain equivalent of a resistor" height="200"></div>

$$
\begin{gathered}
v_R(t) = Ri_R(t)\\
V_R(s) = RI_R(s)
\end{gathered}
$$

#### Inductor

<div align="center"><img src="../assets/Ch_6_figure_5.png" alt="s-domain series equivalent of an inductor with an initial-current voltage source" height="200"></div>

<div align="center"><img src="../assets/Ch_6_figure_6.png" alt="s-domain parallel equivalent of an inductor with an initial-current source" height="200"></div>

$$
\begin{gathered}
v_L(t) = L\frac{\mathrm{d}i_L(t)}{\mathrm{d}t}\\
V_L(s) = sLI_L(s) - Li_L(0^-)\\
I_L(s) = \frac{1}{sL}V_L(s)+\frac{1}{s}i_L(0^-)
\end{gathered}
$$

#### Capacitor

<div align="center"><img src="../assets/Ch_6_figure_7.png" alt="s-domain series and parallel equivalents of a capacitor with its initial voltage" height="400"></div>

$$
\begin{gathered}
i_C(t) = C\frac{\mathrm{d}v_C(t)}{\mathrm{d}t}\\
V_C(s) = \frac{1}{sC}I_C(s)+\frac{1}{s}v_C(0^-)\\
I_C(s) = sCV_C(s)-Cv_C(0^-)
\end{gathered}
$$

## 6.7 System Function

<div align="center"><img src="../assets/Ch_6_figure_8.png" alt="Block diagram of an LTI system with input E(s), impulse response H(s) and output R(s)" width="400" height="100"></div>

$$
\begin{gathered}
r(t) = e(t)\ast h(t)\overset{\mathcal{L}}{\longleftrightarrow} R(s)= E(s)\cdot H(s)\\
H(s) = \frac{R(s)}{E(s)}
\end{gathered}
$$

### Poles of the System Function

- Single Pole

<div align="center"><img src="../assets/Ch_6_figure_9.png" alt="Single real poles in the s-plane and the corresponding exponential impulse responses" width="800" height="450"></div>

- **Positive Real Number**: increase exponentially
- **Negative Real Number**: decrease exponentially

---

- Complex-conjugate Poles

<div align="center"><img src="../assets/Ch_6_figure_10.png" alt="Complex-conjugate pole pairs in the s-plane and the corresponding oscillatory impulse responses" width="800" height="500"></div>

- **Poles on Imaginary Axis**: Constant-amplitude oscillation
- **Poles in the right half of the s-plane**: Growing oscillation
- **Poles in the left half of the s-plane**: Decaying oscillation

## 6.8 Analysis and Characterization of LTI System Using the Laplace Transform

### Causality

> **The ROC associated with the system function for a causal system is a right-half plane**

### Stability

> **An LTI system is stable if and only if the ROC of its system function $H(s)$ includes the $j\omega$-axis**

> A causal system with rational system function $H(s)$ is stable if and only if all of the poles of $H(s)$ lie in the left-half of the s-plane — i.e. all of the poles have negative real parts.

## Summary: Key Equations and Tables

$$
\begin{gathered}
X(s) = \int_{-\infty}^{\infty}{x(t)e^{-st}\mathrm{d}t}\\
X(s) = \int_{0^-}^{\infty}{x(t)e^{-st}\mathrm{d}t}\\
x(0^+) =\lim_{s\to\infty}{sX(s)}\\
\lim_{t\to\infty}{x(t)} = \lim_{s\to 0}{sX(s)}\\
\frac{\mathrm{d}}{\mathrm{d}t}x(t)\overset{\mathcal{L}}{\longleftrightarrow} sX(s)-x(0^{-})\\
\frac{\mathrm{d}^2}{\mathrm{d}t^2}x(t)\overset{\mathcal{L}}{\longleftrightarrow} s^2X(s)-sx(0^-)-x'(0^{-})\\
\frac{\mathrm{d}^n}{\mathrm{d}t^n}x(t)\overset{\mathcal{L}}{\longleftrightarrow} s^nX(s)-\sum_{k=0}^{n-1}{s^{n-k-1}x^{(k)}(0^-)}\\
X(s) = M \frac{\prod_{i=1}^{R}(s-z_i)}{\prod_{j=1}^P(s-p_j)}\\
V_L(s) = sLI_L(s) - Li_L(0^-)\\
I_L(s) = \frac{1}{sL}V_L(s)+\frac{1}{s}i_L(0^-)\\
V_C(s) = \frac{1}{sC}I_C(s)+\frac{1}{s}v_C(0^-)\\
I_C(s) = sCV_C(s)-Cv_C(0^-)\\
r(t) = e(t)\ast h(t)\overset{\mathcal{L}}{\longleftrightarrow} R(s)= E(s)\cdot H(s)\\
H(s) = \frac{R(s)}{E(s)}
\end{gathered}
$$

### Properties

| Signal | Laplace Transform |
| :--: | :--: |
| $ax(t)+by(t)$ | $aX(s)+bY(s)$ |
| $x(t-t_0)$ | $e^{-s t_0}X(s)$ |
| $e^{s_0 t}x(t)$ | $X(s-s_0)$ |
| $x^\ast(t)$ | $X^\ast(s^\ast)$ |
| $x(at)$ | $\frac{1}{\lvert a\rvert}X(\frac{s}{a})$ |
| $x(-t)$ | $X(-s)$ |
| $x(t)\ast y(t)$ | $X(s)Y(s)$ |
| $\frac{\mathrm{d}}{\mathrm{d}t}x(t)$ | $s X(s)$ |
| $\int_{-\infty}^t{x(\tau)\mathrm{d}\tau}$ | $\frac{1}{s}X(s)$ |
| $-tx(t)$ | $\frac{\mathrm{d}}{\mathrm{d}s}X(s)$ |

### Common Transform Pairs

| Signal | Transform | ROC |
| :--: | :--: | :--: |
| $\delta (t)$ | 1 | All $s$ |
| $u(t)$ | $\frac{1}{s}$ | $\Re\lbrace s\rbrace\gt 0$ |
| $-u(-t)$ | $\frac{1}{s}$ | $\Re\lbrace s\rbrace\lt 0$ |
| $\frac{t^{n-1}}{(n-1)!}u(t)$ | $\frac{1}{s^n}$ | $\Re\lbrace s\rbrace\gt 0$ |
| $-\frac{t^{n-1}}{(n-1)!}u(-t)$ | $\frac{1}{s^n}$ | $\Re\lbrace s\rbrace\lt 0$ |
| $e^{-\alpha t}u(t)$ | $\frac{1}{s+\alpha}$ | $\Re\lbrace s\rbrace\gt -\alpha$ |
| $-e^{-\alpha t}u(-t)$ | $\frac{1}{s+\alpha}$ | $\Re\lbrace s\rbrace\lt -\alpha$ |
| $\frac{t^{n-1}}{(n-1)!}e^{-\alpha t}u(t)$ | $\frac{1}{(s+\alpha)^n}$ | $\Re\lbrace s\rbrace\gt -\alpha$ |
| $-\frac{t^{n-1}}{(n-1)!}e^{-\alpha t}u(-t)$ | $\frac{1}{(s+\alpha)^n}$ | $\Re\lbrace s\rbrace\lt -\alpha$ |
| $\delta(t-T)$ | $e^{-sT}$ | All $s$ |
| $[\cos\omega_0 t]u(t)$ | $\frac{s}{s^2+\omega_0^2}$ | $\Re\lbrace s\rbrace\gt 0$ |
| $[\sin\omega_0 t]u(t)$ | $\frac{\omega_0}{s^2+\omega_0^2}$ | $\Re\lbrace s\rbrace\gt 0$ |
| $[e^{-\alpha t}\cos\omega_0 t]u(t)$ | $\frac{s+\alpha}{(s+\alpha)^2+\omega_0^2}$ | $\Re\lbrace s\rbrace\gt -\alpha$ |
| $[e^{-\alpha t}\sin\omega_0 t]u(t)$ | $\frac{\omega_0}{(s+\alpha)^2+\omega_0^2}$ | $\Re\lbrace s\rbrace\gt -\alpha$ |
