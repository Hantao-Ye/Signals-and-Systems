# Chapter 3: Discrete-Time Signals and Systems

This chapter introduces discrete-time sequences and the operations defined on them, the standard sequences used as building blocks, block diagram representations of discrete-time systems, linear constant-coefficient difference equations and their solutions, the convolution sum, and the stability and causality conditions for discrete-time LTI systems.

## Introduction

- Linear Constant-Coefficient Difference Equation Representations
- Block Diagram Representations
- Advantages of Discrete-Time System

## 3.1 Discrete-Time Signal/Sequence

### Representation

- Function Representation
- Graphical Representation

### Classifications

- **One-sided Sequence**: $n\geq 0$
- **Two-sided Sequence**: $-\infty\lt n\lt\infty$
- **Finite-length Sequence**: $n_1\leq n\leq n_2$

### Operations

- **Addition**: $z[n]=x[n]+y[n]$
- **Multiplication**: $z[n]=x[n]\cdot y[n]$
- **Scalar Multiplication**: $z[n]=\alpha x[n]$
- **Time Shift**: $z[n]=x[n-m]$ (right shift), $z[n]=x[n+m]$ (left shift)
- **Time Reversal**: $z[n]=x[-n]$
- **Difference**: $\Delta x[n]=x[n+1]-x[n]$ (forward), $\nabla x[n]=x[n]-x[n-1]$ (backward)
- **Accumulation**: $z[n]=\sum_{k=-\infty}^{n}{x[k]}$
- **Time Scaling** (decimation and interpolation): $z[n]=x[an]$ or $z[n]=x[n/a]$
- **Energy**: $E = \sum_{n=-\infty}^{\infty}{\lvert x[n]\rvert^2}$

### Some Useful Sequences

#### Unit Impulse (Unit Sample)

$$
\delta[n]=
\begin{cases}
    0\qquad n\neq 0\\
    1\qquad n=0
\end{cases}
$$

Shifting the impulse by an integer $n_0$ moves the single non-zero sample to $n=n_0$.

$$
\delta[n-n_0]=
\begin{cases}
    0\qquad n\neq n_0\\
    1\qquad n=n_0
\end{cases}
$$

Any sequence can therefore be written as a weighted sum of shifted impulses.

$$
x[n]=\sum_{m=-\infty}^{\infty}{x[m]\delta[n-m]}
$$

#### Unit Step

$$
u[n]=
\begin{cases}
    1\qquad n\geq 0\\
    0\qquad n\lt 0
\end{cases}
$$

The unit step is the running sum of the unit impulse.

$$
u[n]=\sum_{k=0}^{\infty}{\delta[n-k]}=\sum_{k=-\infty}^{n}{\delta[k]}
$$

Conversely, the unit impulse is the first backward difference of the unit step.

$$
\delta[n]=u[n]-u[n-1]
$$

#### Rectangular Sequence

$$
R_N[n]=
\begin{cases}
    1\qquad 0\leq n\leq N-1\\
    0\qquad \text{otherwise}
\end{cases}
$$

It is the difference of two shifted unit steps, or equivalently a sum of $N$ shifted impulses.

$$
R_N[n]=u[n]-u[n-N]=\sum_{m=0}^{N-1}{\delta[n-m]}
$$

#### Ramp Sequence

$$
r[n]=nu[n]
$$

<div align="center"><img src="../assets/Ch_3_figure_1.png" alt="ramp sequence n u[n] plotted against n"></div>

#### Real Exponential Sequence

$$
x[n]=a^n u[n]
$$

<div align="center"><img src="../assets/Ch_3_figure_2.png" alt="real exponential sequence a^n u[n] for several values of a"></div>

#### Sinusoidal Sequence

$$
x[n]=\sin{n\omega_0}
$$

#### Complex Exponential Sequence

$$
x[n]=e^{j\omega_0n}=\cos{\omega_0n}+j\sin{\omega_0n}
$$

## 3.2 Discrete-Time System Block Diagram Representations

<div align="center"><img src="../assets/Ch_3_figure_3.png" alt="block diagram elements for discrete-time systems: adder, scalar multiplier and unit delay"></div>

## 3.3 Linear Constant-Coefficient Difference Equation

### General Nth-order Linear Constant-coefficient Difference Equation

$$
\sum_{k=0}^{N}{a_ky[n-k]}=\sum_{k=0}^{M}{b_kx[n-k]}
$$

### Solution of Difference Equations

- Recursive Method
- Homogeneous Solution + Particular Solution
- Zero-input Response + Zero-state Response
- Z-Transform Method

#### Homogeneous Solution + Particular Solution

The natural response is obtained from the homogeneous equation.

$$
\sum_{k=0}^{N}{a_ky[n-k]}=0
$$

For the first-order case the ratio of successive samples is constant.

$$
\begin{aligned}
    y[n]-&\alpha y[n-1]=0\\
    \alpha &= \frac{y[n]}{y[n-1]}
\end{aligned}
$$

This suggests the trial solution below.

$$
y[n]=C\alpha^n
$$

Substituting the trial solution into the Nth-order homogeneous equation and dividing by $C\alpha^{n-N}$ gives the characteristic equation.

$$
\begin{aligned}
    a_0C\alpha^n+a_1C\alpha^{n-1}+\cdots +a_{N-1}C\alpha^{n-(N-1)}+a_NC\alpha^{n-N}&=0\\
    a_0\alpha^n+a_1\alpha^{n-1}+\cdots +a_{N-1}\alpha^{n-(N-1)}+a_N\alpha^{n-N}&=0
\end{aligned}
$$

Its characteristic roots $\alpha_1,\alpha_2,\cdots,\alpha_N$ give the homogeneous solution.

$$
y_h[n]=C_1\alpha_1^n+C_2\alpha_2^n+\cdots+C_N\alpha_N^n
$$

The forced response is found by table look-up, matching the form of the input.

|Input: $x[n]$|Output: $y[n]$|
|:--:|:--:|
|$e^{an}$|$Ae^{an}$|
|$e^{j\omega n}$|$Ae^{j\omega n}$|
|$\cos{(\omega n)}$|$A\cos{(\omega n+\theta)}$|
|$\sin{(\omega n)}$|$A\sin{(\omega n+\theta)}$|
|$n^k$|$A_kn^k+A_{k-1}n^{k-1}+\cdots +A_1 n+ A_0$|
|$A$|$C$|
|$r^n$|$Cr^n$|

#### Zero-input Response + Zero-state Response

- Homogeneous solution
- Total solution
- Solve for the homogeneous solution.
- Use backward recursion together with the $0_-$ conditions to find the constant coefficient of each impulse term.

## 3.4 The Convolution Sum

### the Representation of Discrete-time Signals in Terms of Impulses

$$
\begin{aligned}
    x[n]&=\cdots+x[-1]\delta[n+1]+x[0]\delta[n]+x[1]\delta[n-1]+\\
        &\cdots+x[m]\delta[n-m]+\cdots\\
        &=\sum_{m=-\infty}^{\infty}{x[m]\delta[n-m]}
\end{aligned}
$$

for convolution sum $\delta[n]\rightarrow h[n]$

**Time-Invariant** $\delta[n-m]\rightarrow h[n-m]$

**Homogeneity** $x[m]\delta[n-m]\rightarrow x[m]h[n-m]$

**Additivity** $y[n]=\sum_{m=-\infty}^{\infty}{x[m]h[n-m]}=x[n]\ast h[n]$

### Properties of Convolution Sum

**Commutative Property**

$$
x[n]\ast h[n]=h[n]\ast x[n]
$$

**Distributive Property**

$$
x[n]\ast[h_1[n]+h_2[n]]=x[n]\ast h_1[n]+x[n]\ast h_2[n]
$$

**Associative Property**

$$
(x[n]\ast h_1[n])\ast h_2[n]=x[n]\ast(h_1[n]\ast h_2[n])
$$

### Calculation of Convolution Sum

- Analytic Method
- Graphic Method
- Properties Method
- Long-multiplication (tabular) method

## 3.5 Discrete-Time System Properties

### Stability

$$
\sum_{n=-\infty}^{\infty}{\lvert h[n]\rvert}\lt\infty
$$

### Causality

$$
\begin{gathered}
h[n] = 0\quad\text{for}\quad n\lt 0\\
h[n] = h[n]u[n]
\end{gathered}
$$
