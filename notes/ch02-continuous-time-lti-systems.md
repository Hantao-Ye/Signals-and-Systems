# Chapter 2: Continuous-Time LTI Systems

This chapter describes continuous-time LTI systems by their linear constant-coefficient differential equations, works through the classical solution and the decomposition of the total response, introduces the unit impulse response, and develops the convolution integral together with its properties and the stability criterion.

## Introduction

A linear time-invariant (LTI) system is a system that is both

- linear
- time-invariant

## 2.1 Linear Constant-Coefficient Differential Equation

**Linear constant-coefficient differential equation** is the mathematical representation of a continuous-time LTI system.

### Classical Solution of Differential Equations

$$
\begin{aligned}
    &C_0\frac{\mathrm{d}^nr(t)}{\mathrm{d}t^n}+C_1\frac{\mathrm{d}^{n-1}r(t)}{\mathrm{d}t^{n-1}}+\cdots+C_{n-1}\frac{\mathrm{d}r(t)}{\mathrm{d}t}+C_nr(t)\\
    &=E_0\frac{\mathrm{d}^me(t)}{\mathrm{d}t^m}+E_1\frac{\mathrm{d}^{m-1}e(t)}{\mathrm{d}t^{m-1}}+\cdots+E_{m-1}\frac{\mathrm{d}e(t)}{\mathrm{d}t}+E_me(t)
\end{aligned}\tag{2.1}
$$

$$
C_0\frac{\mathrm{d}^nr(t)}{\mathrm{d}t^n}+C_1\frac{\mathrm{d}^{n-1}r(t)}{\mathrm{d}t^{n-1}}+\cdots+C_{n-1}\frac{\mathrm{d}r(t)}{\mathrm{d}t}+C_nr(t)=0\tag{2.2}
$$

#### Homogeneous Solution (Natural Response)

1. **Characteristic equation**

$$
C_0\alpha^n+C_1\alpha^{n-1}+\cdots+C_{n-1}\alpha+C_n=0\tag{2.3}
$$

2. **Characteristic roots** $\alpha_1,\alpha_2,\cdots,\alpha_n$ satisfy the characteristic equation, and give the basic solution to characteristic solutions.
3. **Homogeneous solution**

$$
r_h(t)=\sum_{i=1}^{n}{A_ie^{\alpha_it}}
$$

If $\alpha_1$ is a repeated root of multiplicity $k$, its contribution is $\sum_{i=1}^{k}{A_i t^{k-i}}e^{\alpha_1 t}$.

#### Particular Solution (Forced Response)

Table look-up:

| Excitation $e(t)$ | Response $r(t)$ |
| :-------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------: |
| $t^p$ | $B_1t^p+B_2t^{p-1}+\cdots+B_pt+B_{p+1}$ |
| $e^{\alpha t}$ | $Be^{\alpha t}$ |
| $\sin(\omega t)$ or $\cos(\omega t)$ | $B_1\sin(\omega t)+B_2\cos (\omega t)$ |
| $t^pe^{\alpha t}\sin(\omega t)$ or $t^pe^{\alpha t}\cos(\omega t)$ | $(B_1t^p+B_2t^{p-1}+\cdots+B_pt+B_{p+1})e^{\alpha t}\sin(\omega t)+(D_1t^p+D_2t^{p-1}+\cdots+D_pt+D_{p+1})e^{\alpha t}\cos(\omega t)$ |

#### Auxiliary Conditions (Initial Conditions)

The undetermined coefficients are found from

$$
r(t_0),\frac{\mathrm{d}r(t_0)}{\mathrm{d}t},\frac{\mathrm{d}^2r(t_0)}{\mathrm{d}t^2},\cdots,
\frac{\mathrm{d}^{n-1}r(t_0)}{\mathrm{d}t^{n-1}}
$$

## 2.2 Partial Initial Conditions

### The Law of Switching

$$
v_c(0_-)=v_c(0_+),\quad i_L(0_-)=i_L(0_+)
$$

### Impulse Function Matching Method

$$
\delta(t)\quad\delta'(t)\quad\delta''(t)\quad\cdots
$$

### The Laplace Transform

$$
X(s)=\int_{0^-}^{\infty}{x(t)e^{-st}\mathrm{d}t}
$$

## 2.3 System Response

$$
\begin{aligned}
  \text{Total Response}&=\text{Natural Response}+\text{Forced Response}\\
  &=\text{Zero-input Response}+\text{Zero-state Response}\\
  &=\text{Transient Response}+\text{Steady-state Response}
\end{aligned}
$$

---

- **Zero-input Response**: results only from the initial state (_energy storage_)
- **Zero-state Response**: results only from the external inputs
- **Zero-input response**: solve the homogeneous equation; the undetermined coefficients follow from the initial values at $0_+$, which are fixed by the non-zero $0_-$ state.
- **Zero-state response**: solve the complete equation under the excitation; the undetermined coefficients follow from the initial values at $0_+$ obtained with the $0_-$ state set to zero.

---

- _Transient Response_: when $t\to\infty$, the response that approaches to 0
- _Steady-state Response_: when $t\to\infty$, the response that remains

---

$$
\begin{aligned}
r(t)=r_{zi}(t)+r_{zs}(t)&=\sum_{k=1}^{n}{A_{zik}e^{\alpha_kt}}+\sum_{k=1}^n{A_{zsk}e^{\alpha_kt}}+B(t)\\
&=\text{Zero-input Response}+\text{Zero-state Response}\\
&=\sum_{k=1}^{n}{A_{k}e^{\alpha_kt}}+B(t)\\
&=\text{Natural Response}+\text{Forced Response}
\end{aligned}
$$

## 2.4 The Unit Impulse Response

$$
\begin{aligned}
&C_0\frac{\mathrm{d}^nr(t)}{\mathrm{d}t^n}+C_1\frac{\mathrm{d}^{n-1}r(t)}{\mathrm{d}t^{n-1}}+\cdots+C_{n-1}\frac{\mathrm{d}r(t)}{\mathrm{d}t}+C_nr(t)\\
&= E_0\frac{\mathrm{d}^me(t)}{\mathrm{d}t^m}+E_1\frac{\mathrm{d}^{m-1}e(t)}{\mathrm{d}t^{m-1}}+\cdots+E_{m-1}\frac{\mathrm{d}e(t)}{\mathrm{d}t}+E_me(t)
\end{aligned}\tag{2.4}
$$

if $e(t)=\delta(t)$, then $r(t)=h(t)$

$$
\begin{aligned}
  &C_0h^{(n)}(t)+C_1h^{(n-1)}(t)+\cdots+C_{n-1}h^{(1)}(t)+C_nh(t)\\
  &=E_0\delta^{(m)}(t)+E_1\delta^{(m-1)}(t)+\cdots+E_{m-1}\delta^{(1)}(t)+E_m\delta(t)
\end{aligned}\tag{2.5}
$$

| Conditions |                             $h(t)$                              |
| :--------: | :-------------------------------------------------------------: |
|   $n\gt m$    |            $[\sum_{i=1}^{n}{A_ie^{\alpha_it}}]u(t)$             |
|   $n=m$    |       $[\sum_{i=1}^{n}{A_ie^{\alpha_it}}]u(t)+B\delta(t)$       |
|   $n\lt m$    | $[\sum_{i=1}^{n}{A_ie^{\alpha_it}}]u(t)+B\delta(t)+C\delta'(t)$ |

## 2.5 The Convolution Integral

$$
y(t)=x(t)\ast h(t)=\int_{-\infty}^{\infty}{x(\tau)h(t-\tau)\mathrm{d}\tau}
$$

- time reversal: $h(\tau)\rightarrow h(-\tau)$
- time shift: $h(-\tau)\rightarrow h(t-\tau)$
- multiplication: $x(\tau)h(t-\tau)$
- integrating: $y(t)=\int_{-\infty}^{\infty}{x(\tau)h(t-\tau)\mathrm{d}\tau}$

## 2.6 Properties of Convolution

### The Commutative Property

$$
x(t)\ast h(t)=h(t)\ast x(t)
$$

### The Distributive Property

$$
x(t)\ast[h_1(t)+h_2(t)]=x(t)\ast h_1(t)+x(t)\ast h_2(t)
$$

### The Associative Property

$$
[x(t)\ast h_1(t)]\ast h_2(t)=x(t)\ast[h_1(t)\ast h_2(t)]
$$

### The Differential and Integral Property

**Differentiation**

$$
\begin{aligned}
y'(t)&=x(t)\ast h'(t)=x'(t)\ast h(t)\\
y^{(n)}(t)&=x(t)\ast h^{(n)}(t)=x^{(n)}(t)\ast h(t)
\end{aligned}
$$

**Integration**

$$
\begin{aligned}
y^{(-1)}(t)&=x(t)\ast h^{(-1)}(t)=x^{(-1)}(t)\ast h(t)\\
y^{(-m)}(t)&=x(t)\ast h^{(-m)}(t)=x^{(-m)}(t)\ast h(t)
\end{aligned}
$$

**General case**

$$
y^{(n-m)}(t)=x^{(n)}(t)\ast h^{(-m)}(t)=x^{(-m)}(t)\ast h^{(n)}(t)
$$

In particular, for $n=1$ and $m=1$,

$$
y(t)=x^{(-1)}(t)\ast h'(t)=x'(t)\ast h^{(-1)}(t)
$$

### Convolution with Unit Impulse Signal

$$
\begin{aligned}
  &f(t)\ast\delta(t)=\int_{-\infty}^{\infty}{f(\tau)\delta(t-\tau)\mathrm{d}\tau}=\int_{-\infty}^{\infty}{f(t)\delta(\tau-t)\mathrm{d}\tau}=f(t)\\
  &f(t)\ast\delta(t-t_0)=f(t-t_0)\\
  &f(t-t_1)\ast\delta(t-t_2)=f(t-t_1-t_2)\\
  &f(t)\ast\delta'(t)=f'(t)\\
  &f(t)\ast u(t)=\int_{-\infty}^{t}{f(\lambda)\mathrm{d}\lambda}\\
  &f(t)\ast\delta^{(k)}(t)=f^{(k)}(t)\\
  &f(t)\ast\delta^{(k)}(t-t_0)=f^{(k)}(t-t_0)
\end{aligned}
$$

## 2.7 System Properties

### Output Function

$$
\text{Output Signal} = \text{Input Signal} \ast\text{Impulse Response}
$$

### Stability

**Bounded Input Bounded Output (BIBO)**

$$
\int_{-\infty}^{\infty}{\lvert h(t)\rvert\mathrm{d}t}\lt \infty
$$

_Proof:_

$$
\begin{aligned}
&y(t)=x(t)\ast h(t)=h(t)\ast x(t)\\
&\text{Let }\lvert x(t)\rvert\leq B\\
&\lvert y(t)\rvert=\lvert h(t)\ast x(t)\rvert=\left\lvert\int_{-\infty}^{\infty}{h(\tau)\cdot x(t-\tau)\mathrm{d}\tau}\right\rvert\\
&\leq \int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\cdot \lvert x(t-\tau)\rvert\mathrm{d}\tau}\leq B\int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\mathrm{d}\tau}\\
&\text{Hence if }\int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\mathrm{d}\tau}\lt \infty\text{, then }\lvert y(t)\rvert\leq B\int_{-\infty}^{\infty}{\lvert h(\tau)\rvert\mathrm{d}\tau}\lt \infty\text{, so the output is bounded.}
\end{aligned}
$$
