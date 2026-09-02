# Chapter 7: The z-Transform

This chapter develops the discrete-time counterpart of the Laplace transform: the definition of the z-transform and its relationship to the Laplace transform and the DTFT, the region of convergence, inversion by partial-fraction and power-series expansion, the transform properties, the unilateral z-transform, and the use of $H(z)$ to characterise causality, stability and the frequency response of discrete-time LTI systems.

## Introduction

the z-transform is the discrete-time counterpart of the Laplace transform

the z-transform extends the range of applications in which Fourier analysis can be used

## 7.1 The z-Transform

### Definition

the z-transform of a general discrete-time signal $x[n]$ is defined as

$$
X(z) = \sum_{n=-\infty}^{\infty}{x[n]z^{-n}}
$$

Expressing the complex variable $z$ in polar form as $z = re^{j\omega}$

$$
X(re^{j\omega})= \sum_{n = -\infty}^{+\infty}{{x[n]}(re^{j\omega})^{-n}}=\sum_{n=-\infty}^{+\infty}(x[n]r^{-n})e^{-j\omega n}
$$

$X(re^{j\omega})$ is the Fourier transform of $x[n]$ multiplied by a real exponential $r^{-n}$

for $r = 1$, or equivalently, $\lvert z\rvert = 1$, z-transform equation reduces to the Fourier transform

$$
X(z)\rvert_{z=e^{j\omega}} = X(e^{j\omega})=\mathcal{F}\lbrace x[n]\rbrace
$$

the z-transform reduces to the Fourier transform for values of z on the unit circle

<div align="center"><img src="../assets/Ch_7_figure_1.png" alt="z-plane with the unit circle on which the z-transform reduces to the Fourier transform"></div>

### The Relationship of Laplace Transform and z-Transform

$$
x_s(t) = x(t)\cdot\delta_T(t) = x(t)\sum_{n= - \infty}^{\infty}{\delta(t-nT)}= \sum_{n= -\infty}^{\infty}{x(nT)\delta(t-nT)}
$$

$$
\begin{aligned}
    X(s) &= \int_{-\infty}^{\infty}{\sum_{n=-\infty}^{\infty}{x(nT)\delta(t-nT)e^{-st}\mathrm{d}t}}\\
    &= \sum_{n=-\infty}^{\infty}{x(nT)\int_{-\infty}^{\infty}{\delta(t-nT)e^{-st}\mathrm{d}t}} = \sum_{n=-\infty}^{\infty}{x(nT)e^{-snT}}
\end{aligned}
$$

Let $z = e^{sT}$ and $x(nT)\to x[n]$

$$
X(s)\rvert_{z=e^{sT}}=\sum_{n=-\infty}^{\infty}{x[n]z^{-n}} = X(z)
$$

### Polar Coordinates

since $s = \sigma+j\omega$ and $z = e^{sT}$

$$
\begin{gathered}
z = e^{(\sigma+j\omega)T}=e^{\sigma T}\cdot e^{j\omega T}\\
z = r e^{j\theta}\Rightarrow
\begin{cases}
    \text{radius:}\quad r = e^{\sigma T}\\
    \text{angle:}\quad \theta = \omega T = 2\pi \frac{\omega}{\omega_s}
\end{cases}
\end{gathered}
$$

where $\omega_s$ is the sampling frequency

<div align="center"><img src="../assets/Ch_7_figure_2.png" alt="Mapping between the s-plane and the z-plane under z equals e to the sT"></div>

$$
\begin{gathered}
\sigma = 0 \longleftrightarrow r = 1\\
\sigma \lt  0 \longleftrightarrow r \lt  1\\
\sigma \gt  0 \longleftrightarrow r \gt  1\\
\sigma:-\infty\to\infty \longleftrightarrow r: 0 \to \infty\\
\sigma = 0 ,\quad  \omega = 0 \longleftrightarrow r= 1 ,\quad  \theta=0\\
\omega = 0\longleftrightarrow \theta= 0\\
\omega = \pm\frac{\omega_s}{2}\longleftrightarrow \theta= \pi
\end{gathered}
$$

> if the ROC includes the unit circle, then the Fourier transform also converges

## 7.2 The Region of Convergence for the z-Transform

### Properties

1. The ROC of $X(z)$ consists of a ring in the z-plane centered about the origin
2. The ROC does not contain any poles
3. if $x[n]$ is of finite duration, then the ROC is the entire z-plane, except possibly $z=0$ and/or $z = \infty$
4. if $x[n]$ is a right-sided sequence, and if the circle $\lvert z\rvert = r_0$ is in the ROC, then all finite values of z for which $\lvert z\rvert\gt r_0$ will also be in the ROC
5. if $x[n]$ is a left-sided sequence, and if the circle $\lvert z\rvert = r_0$ is in the ROC, then all values of z for which $0\lt \lvert z\rvert\lt r_0$ will also be in the ROC
6. if $x[n]$ is two sided, and if the circle $\lvert z\rvert = r_0$ is in the ROC, then the ROC will consist of a ring in the z-plane that includes the circle $\lvert z\rvert=r_0$
7. if the z-transform $X(z)$ of $x[n]$ is rational, then its ROC is bounded by poles or extends to infinity
8. if the z-transform $X(z)$ of $x[n]$ is rational, and if $x[n]$ is right sided, then the ROC is the region in the z-plane outside the outermost pole
9. if the z-transform $X(z)$ of $x[n]$ is rational, and if $x[n]$ is left sided, then the ROC is the region in the z-plane inside the innermost nonzero pole

## 7.3 The Inverse z-Transform

### Partial-Fraction Expansion

$$
X(z) = \sum_{i=1}^{m} \frac{A_i}{1-a_iz^{-1}}
$$

- ROC outside the pole ($\lvert z\rvert\gt\lvert a_i\rvert$): $\frac{A_i}{1-a_iz^{-1}}\overset{\mathcal{Z}}{\longleftrightarrow} A_i a_i^nu[n]$
- ROC inside the pole ($\lvert z\rvert\lt\lvert a_i\rvert$): $\frac{A_i}{1-a_iz^{-1}}\overset{\mathcal{Z}}{\longleftrightarrow} -A_i a_i^nu[-n-1]$

### Power-series Expansion

$$
X(z) = \sum_{n=-\infty}^{\infty}{x[n]z^{-n}}
$$

The coefficients in this power series are the sequence values $x[n]$ since $\delta[n+n_0]\overset{\mathcal{Z}}{\longleftrightarrow} z^{n_0}$

## 7.4 Geometric Evaluation of Fourier Transform from the Pole-Zero Plot

$$
\begin{gathered}
H(z)=\frac{\prod_{r=1}^{M}{(z-z_r)}}{\prod_{k=1}^{N}{(z-p_k)}}\\
H(e^{j\omega})=\frac{\prod_{r=1}^{M}{(e^{j\omega}-z_r)}}{\prod_{k=1}^{N}{(e^{j\omega}-p_k)}}
\end{gathered}
$$

Let $e^{j\omega}-z_r = A_r e^{j\psi_r}$, $e^{j\omega}-p_k=B_ke^{j\theta_k}$

- Magnitude Response: $\lvert H(e^{j\omega})\rvert=\frac{\prod_{r=1}^M{A_r}}{\prod_{k=1}^N{B_k}}$
- Phase Response: $\phi(\omega) = \sum_{r=1}^{M}\psi_r-\sum_{k=1}^N{\theta_k}$

<div align="center"><img src="../assets/Ch_7_figure_3.png" alt="Pole-zero plot in the z-plane with vectors drawn from the poles and zeros to a point on the unit circle" width="450" height="400"></div>

## 7.5 Properties of the z-Transform

### Linearity

$$
ax_1[n]+bx_2[n] \overset{\mathcal{Z}}{\longleftrightarrow} aX_1(z)+bX_2(z)
$$

with the ROC containing $R_1\cap R_2$

### Time Shifting

$$
x[n-n_0]\overset{\mathcal{Z}}{\longleftrightarrow} z^{-n_0}X(z)
$$

with ROC = R, except for the possible addition or deletion of the origin or infinity

> For $n_0\gt 0$, poles will be introduced at $z=0$
> For $n_0\lt 0$, zeros will be introduced at $z=0$

### Scaling in the z-Domain

$$
z_0^nx[n]\overset{\mathcal{Z}}{\longleftrightarrow} X\Big(\frac{z}{z_0}\Big)
$$

with ROC = $\lvert z_0\rvert R$

> Special Case: when $z_0 = e^{j\omega_0}$, $e^{j\omega_0 n}x[n]\overset{\mathcal{Z}}{\longleftrightarrow} X(e^{-j\omega_0}z)$ with ROC = R

### Time Expansion

$$
x_{(k)}[n]=
\begin{cases}
    x[n/k]\qquad \text{if n is a multiple of k}\\
    0\qquad \text{if n is not multiple of k}
\end{cases}
$$

$$
x_{(k)}[n]\overset{\mathcal{Z}}{\longleftrightarrow} X(z^k)
$$

with ROC = $R^{1/k}$

### Conjugation

$$
x^\ast[n]\overset{\mathcal{Z}}{\longleftrightarrow} X^\ast(z^\ast)
$$

with ROC = R

> if $x[n]$ is real. $X(z)=X^\ast(z^\ast)$
> if X(z) has a pole (or zero) at $z = z_0$, it must also have a pole (or zero) at the complex conjugate point $z=z_0^\ast$

### Convolution Property

$$
x_1[n]\ast x_2[n]\overset{\mathcal{Z}}{\longleftrightarrow} X_1(z)X_2(z)
$$

with ROC containing $R_1\cap R_2$

> the ROC may be larger than $R_1\cap R_2$ if pole-zero cancellation occurs in the product

### Difference and Sum Property in Time Domain

$$
\begin{gathered}
x[n]-x[n-1]\overset{\mathcal{Z}}{\longleftrightarrow} (1-z^{-1})X(z)\\
\sum_{k=-\infty}^{n}{x[k]}\overset{\mathcal{Z}}{\longleftrightarrow} \frac{1}{1-z^{-1}}X(z)
\end{gathered}
$$

### Differentiation in the z-Domain

$$
nx[n]\overset{\mathcal{Z}}{\longleftrightarrow} -z\frac{\mathrm{d}X(z)}{\mathrm{d}z}
$$

with ROC = R

### Initial-Value and Final-Value Theorems

if $x[n]$ is a causal sequence, then

$$
x[0] = \lim_{z\to\infty}{X(z)}
$$

the companion relation below is a property of the **unilateral** z-transform (it is the $m=1$ case of the time-advance property in section 7.8)

$$
x[n+1] \overset{\mathcal{Z}}{\longleftrightarrow} z[X(z)-x[0]]
$$

## 7.6 Analysis and Characterization of LTI System Using z-Transform

$$
Y(z) = X(z)H(z)
$$

where $H(z)$ is the system function/transfer function

### Causality

**Definition**: if the ROC of its system function is the exterior of a circle, including infinity

A system with rational system function $H(z)$ is causal if and only if:

- the ROC is the exterior of a circle outside the outermost pole
- for $H(z)$, the order of numerator cannot be greater than the order of the denominator

### Stability

**Definition**: the ROC of its system function $H(z)$ includes the unit circle, $\lvert z\rvert=1$

A system with rational system function $H(z)$ is stable if and only if all of the poles of $H(z)$ lie inside the unit circle

### Linear Constant-Coefficient Difference Equations

$$
H(z) = \frac{Y(z)}{X(z)} = \frac{\sum_{k=0}^M{b_kz^{-k}}}{\sum_{k=0}^{N}{a_kz^{-k}}}
$$

### The Relationship between H(z)'s Poles and h[n] Waveform

|      s-plane pole location      |                    Behaviour of $h(t)$                    |          z-plane pole location           |                          Behaviour of $h[n]$                          |
| :-----------------------------: | :-------------------------------------------------------: | :--------------------------------------: | :-------------------------------------------------------------------: |
|       On the imaginary axis     |                     Constant amplitude                    |            On the unit circle            |                          Constant amplitude                           |
|          At the origin          | $u(t)\overset{\mathcal{L}}{\longleftrightarrow}\frac{1}{s}$ |    $\theta = 0,\quad z = 1$              | $u[n]\overset{\mathcal{Z}}{\longleftrightarrow}\frac{1}{1-z^{-1}}$    |
|         Left half-plane         |                     Decaying amplitude                    |          Inside the unit circle          |                          Decaying amplitude                           |
|        Right half-plane         |                     Growing amplitude                     |         Outside the unit circle          |                          Growing amplitude                            |

## 7.7 System Function Algebra and Block Diagram Representations

<div align="center"><img src="../assets/Ch_7_figure_4.png" alt="Two systems connected in parallel" height="150"></div>

$$
H(z) =H_1(z)+H_2(z)
$$

<div align="center"><img src="../assets/Ch_7_figure_5.png" alt="Two systems connected in cascade" height="60"></div>

$$
H(z) = H_1(z)\cdot H_2(z)
$$

<div align="center"><img src="../assets/Ch_7_figure_6.png" alt="Feedback interconnection with forward system H1 and feedback system H2" height="175"></div>

$$
H(z) = \frac{H_1(z)}{1+H_1(z)\cdot H_2(z)}
$$

## 7.8 The Unilateral z-Transform

### Definition

$$
X(z) = \sum_{n=0}^{\infty}{x[n]z^{-n}}
$$

which could be also thought as the bilateral z-transform of $x[n]u[n]$

> the ROC must always be the exterior of a circle

### Properties of the Unilateral z-Transform

- time delay

$$
x[n-m]\overset{\mathcal{Z}}{\longleftrightarrow} z^{-m}\Big(X(z)+\sum_{n=-m}^{-1}{x[n]z^{-n}}\Big)
$$

- time advance

$$
x[n+m]\overset{\mathcal{Z}}{\longleftrightarrow} z^{m}\Big(X(z)-\sum_{n=0}^{m-1}{x[n]z^{-n}}\Big)
$$

### Solving Difference Equations Using the Unilateral z-Transform

> TODO: add worked examples.

## 7.9 The Discrete-Time Fourier Transform

### Definition

$$
\begin{gathered}
X(e^{j\omega}) = \sum_{n=-\infty}^{\infty}{x[n]e^{-j\omega n}}\\
x[n] = \frac{1}{2\pi} \int_{-\pi}^{\pi}{X(e^{j\omega})e^{j\omega n}\mathrm{d}\omega}
\end{gathered}
$$

### Relationship between DTFT and z-Transform

$$
X(e^{j\omega}) = X(z)\rvert_{z=e^{j\omega}}
$$

periodic with period $2\pi$

## 7.10 Frequency Response of a Discrete-time System

### Definition

$$
\begin{gathered}
H(e^{j\omega}) = \sum_{n=-\infty}^{\infty}{h[n]e^{-j\omega n}}\\
h[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi}{H(e^{j\omega})e^{j\omega n}\mathrm{d}\omega}
\end{gathered}
$$

For a causal and stable system, let $x[n]=e^{j\omega n}$

$$
\begin{gathered}
y[n] = x[n]\ast h[n] = \sum_{k=-\infty}^{\infty}{h[k]x[n-k]} = \sum_{k=-\infty}^{\infty}{h[k]e^{j\omega(n-k)}}\\
= e^{j\omega n}\sum_{k=-\infty}^{\infty}{h[k]e^{-j\omega k}}
\end{gathered}
$$

Let $H(e^{j\omega})=\sum_{n=-\infty}^{\infty}{h[n]e^{-j\omega n}}$

then it comes to

$$
\begin{gathered}
y[n] = e^{j\omega n}H(e^{j\omega})\\
H(e^{j\omega}) = H(z)\rvert_{z=e^{j\omega}}=\lvert H(e^{j\omega})\rvert\cdot e^{j\phi(\omega)}
\end{gathered}
$$

- Magnitude Response: $\lvert H(e^{j\omega})\rvert\sim\omega$
- Phase Response: $\phi(\omega)\sim\omega$
