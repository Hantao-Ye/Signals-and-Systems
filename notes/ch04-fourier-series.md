# Chapter 4: Fourier Series

This chapter builds the Fourier series representation of continuous-time periodic signals: the trigonometric form and its amplitude-phase variant, the complex exponential form, how symmetry of the signal constrains the coefficients, the Dirichlet convergence conditions together with the Gibbs phenomenon, and Parseval's relation between average power and the harmonic coefficients.

## 4.1 Fourier Series Representation of Continuous-time Periodic Signals

### Trigonometric Fourier Series

Let $x(t)$ be a periodic signal with fundamental period $T$ and fundamental frequency $\omega_0=\frac{2\pi}{T}$. Throughout this chapter and the next, $T$ always denotes the fundamental period and $\omega_0$ the corresponding fundamental frequency.

$$
x(t)=a_0+\sum_{n=1}^{\infty}{a_n\cos{(n\omega_0t)}+b_n\sin{(n\omega_0t)}}
$$

- Constant Component: $a_0=\frac{1}{T}\int_{t_0}^{t_0+T}{x(t)\mathrm{d}t}$
- Cosine Coefficients: $a_n=\frac{2}{T}\int_{t_0}^{t_0+T}{x(t)\cos{(n\omega_0t)}\mathrm{d}t}$
- Sine Coefficients: $b_n=\frac{2}{T}\int_{t_0}^{t_0+T}{x(t)\sin{(n\omega_0t)}\mathrm{d}t}$

#### An Alternative Form for the Fourier Series

$$
x(t)=c_0+\sum_{n=1}^{\infty}{c_n\cos{(n\omega_0t+\phi_n)}}
$$

$$
\begin{gathered}
c_0 = a_0\qquad c_n=\sqrt{a_n^2+b_n^2}\qquad \phi_n=\arctan(-\frac{b_n}{a_n})\\
a_n = c_n \cos(\phi_n)\qquad b_n=-c_n\sin(\phi_n)
\end{gathered}
$$

<div align="center"><img src="../assets/Ch_4_figure_1.png" alt="Right triangle relating the cosine coefficient a_n, the sine coefficient b_n, the amplitude c_n and the phase angle phi_n" height="300"></div>

**When $x(t)$ is real and even:**

$$
\begin{gathered}
b_n=0\qquad c_n=\lvert a_n\rvert\\
\phi_n=
\begin{cases}
0 \quad &a_n\gt 0\\
\pm \pi \quad &a_n\lt 0
\end{cases}
\end{gathered}
$$

**When $x(t)$ is real and odd:**

$$
a_n= 0 \qquad \phi_n = \pm \frac{\pi}{2}
$$

### Complex Exponential Fourier Series

$$
\begin{aligned}
x(t)&=a_0+\sum_{n=1}^{\infty}{a_n\cos(n\omega_0t)+b_n\sin(n\omega_0t)}\\
    &= a_0+\sum_{n=1}^{\infty}{[\frac{a_n-jb_n}{2}e^{jn\omega_0t}+\frac{a_n+jb_n}{2}e^{-jn\omega_0t}]}
\end{aligned}
$$

Let

$$
\begin{aligned}
F(n\omega_0)&=\frac{a_n-jb_n}{2}\\
F(-n\omega_0)&=\frac{a_n+jb_n}{2}
\end{aligned}
$$

Since the negative-index terms can be re-indexed,

$$
\sum_{n=1}^{\infty}{F(-n\omega_0)e^{-jn\omega_0t}}=\sum_{n=-\infty}^{-1}{F(n\omega_0)e^{jn\omega_0t}}
$$

and therefore

$$
\begin{aligned}
&x(t)=\sum_{n=-\infty}^{\infty}{F(n\omega_0)e^{jn\omega_0t}}\\
&F(n\omega_0)=\frac{1}{T}\int_0^{T}{x(t)e^{-jn\omega_0t}\mathrm{d}t}
\end{aligned}
$$

The coefficient written $F(n\omega_0)$ in Zheng Junli's textbook is exactly the coefficient Oppenheim writes as $a_n$ in the complex exponential series below; it is not the trigonometric cosine coefficient $a_n$ used earlier in this section.

<div align="center"><img src="../assets/Ch_4_figure_2.png" alt="Phasor diagram in the complex plane showing the conjugate pair F_n and F_-n with real part a_n/2 and imaginary parts of magnitude b_n/2" height="300"></div>

$$
\begin{gathered}
F(n\omega_0)=\lvert F(n\omega_0)\rvert e^{j\phi_n}\\
\lvert F(n\omega_0)\rvert=\frac{1}{2}\sqrt{a_n^2+b_n^2}=\frac{1}{2}c_n\qquad \phi_n=\arctan(-\frac{b_n}{a_n})\\
\lvert F_n\rvert=\lvert F_{-n}\rvert=\frac{1}{2}c_n\quad \lvert F_n\rvert+\lvert F_{-n}\rvert=c_n\quad F_n+F_{-n}=a_n
\end{gathered}
$$

**Since the complex exponential Fourier series is**

$$
x(t)=\sum_{k=-\infty}^{\infty}{a_ke^{jk\omega_0t}}\qquad \omega_0= \frac{2\pi}{T}
$$

- $a_{\pm1}e^{\pm j\omega_0t}$: fundamental components (first harmonic components)
- $a_{\pm n}e^{\pm jn\omega_0t}$: nth harmonic components

#### Names of the Equations and Coefficients

Given that $\omega_0=\frac{2\pi}{T}$

**Synthesis Equation:**

$$
x(t)=\sum_{k=-\infty}^{\infty}{a_ke^{jk\omega_0t}}
$$

**Analysis Equation:**

$$
a_k = \frac{1}{T}\int_T{x(t)e^{-jk\omega_0t}\mathrm{d}t}
$$

- Fourier Series Coefficients (Spectral Coefficients): $\lbrace a_k\rbrace$
- Magnitude Spectrum: $\lvert a_k\rvert$
- Phase Spectrum: $\angle{a_k}$

> the magnitude spectrum and phase spectrum all have **discrete property**, **harmonic property** and **convergence property**

**Constant Component:**

$$
a_0=\frac{1}{T}\int_T{x(t)\mathrm{d}t}
$$

### The Effect of Symmetry

#### Even Function

The Fourier series only contains **constant coefficients** and **cosine coefficients**, and $F(n\omega_0)$ is a **real function**

$$
\begin{gathered}
b_n= 0\qquad a_n \neq 0\\
F_n = \frac{1}{2}a_n \qquad \phi_n = 0
\end{gathered}
$$

#### Odd Function

The Fourier series only contains **sine coefficients**, and $F(n\omega_0)$ is **purely imaginary**

$$
\begin{gathered}
a_0= 0\qquad a_n = 0\\
b_n \neq 0 \qquad F_n = -\frac{1}{2}jb_n
\end{gathered}
$$

#### Odd Harmonic Function

$$
x(t)=-x(t\pm\frac{T}{2})
$$

$$
\begin{cases}
a_0 = 0\\
a_n=b_n=0
\end{cases}
\quad n=2k
$$

$$
\begin{cases}
a_n = \frac{4}{T}\int_0^{\frac{T}{2}}{x(t)\cos(n\omega_0t)\mathrm{d}t}\\
b_n = \frac{4}{T}\int_0^{\frac{T}{2}}{x(t)\sin(n\omega_0t)\mathrm{d}t}
\end{cases}
\quad n=2k-1
$$

## 4.2 Convergence of the Fourier Series

### Dirichlet Conditions

- must be absolutely integrable over one period
- bounded variation
- finite number of discontinuities

### Gibbs Phenomenon

the truncated Fourier series approximation $x_N(t)$ of a discontinuous signal $x(t)$ will in general exhibit high-frequency ripples and overshoot $x(t)$ near the discontinuities

<div align="center"><img src="../assets/Ch_4_figure_3.png" alt="Partial-sum approximations of a periodic square wave for N of 1, 3, 7, 19 and 79, showing ripples and a persistent overshoot near the discontinuities"></div>

## 4.3 Parseval's Relation

the **total average power** in a periodic signal equals the sum of the average powers in **all of its harmonic components**

$$
\frac{1}{T}\int_0^T {\lvert x(t)\rvert^2\mathrm{d}t}= \frac{1}{T}\int_{-\frac{T}{2}}^{\frac{T}{2}} {\lvert x(t)\rvert^2\mathrm{d}t} = \sum_{k=-\infty}^{\infty}{\lvert a_k\rvert^2}
$$

## Summary: Key Equations and Tables

$$
\begin{gathered}
x(t)=\sum_{k=-\infty}^{\infty}{a_ke^{jk\omega_0t}}\\
a_k = \frac{1}{T}\int_T{x(t)e^{-jk\omega_0t}\mathrm{d}t}\\
\frac{1}{T}\int_T {\lvert x(t)\rvert^2\mathrm{d}t} = \sum_{k=-\infty}^{\infty}{\lvert a_k\rvert^2}
\end{gathered}
$$

|                Periodic Signal                |         Fourier Series Coefficients         |
| :-------------------------------------------: | :-----------------------------------------: |
| $x(t)$ is half-wave symmetry $x(t)=-x(t-T/2)$ |                $a_{2k}  = 0$                |
|                $x(t)$ is real                 | $a_k=a^\ast_{-k}$ and $\lvert a_k\rvert = \lvert a_{-k}\rvert$ |
|            $x(t)$ is real and even            |           $a_k$ is real and even            |
|            $x(t)$ is real and odd             |      $a_k$ is purely imaginary and odd      |
