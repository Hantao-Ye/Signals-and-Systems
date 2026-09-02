# Exercises 4: Fourier Series

Worked examples and homework problems on the continuous-time Fourier series: reading coefficients off a series, magnitude and phase spectra, the periodic square wave, and reconstructing a signal from properties of its Fourier coefficients. Each solution is a scan of the handwritten work.

## Example 4.1

Consider a real periodic signal $x(t)$, with fundamental frequency $2\pi$, that is expressed in the complex exponential Fourier series as

$$
x(t) =\sum_{k=-3}^{3}{a_k e^{jk2\pi t}}
$$

where $a_0 = 1$, $a_1=a_{-1} = 1/4$, $a_2=a_{-2}=1/2$, $a_3=a_{-3}=1/3$

<div align="center"><img src="../assets/EX_4_1.jpg" alt="handwritten solution to Example 4.1"></div>

## Example 4.2

Consider the signal

$$
x(t) = 1+\sin{\omega_0 t}+2\cos{\omega_0 t}+\cos{(2\omega_0t+\frac{\pi}{4})}
$$

Plot the magnitude spectrum and phase spectrum of $x(t)$

<div align="center"><img src="../assets/EX_4_2.jpg" alt="handwritten solution to Example 4.2 with magnitude and phase spectra"></div>

## Example 4.3

The periodic square wave is defined over one period as:

$$
x(t) =
\begin{cases}
    1\qquad \lvert t\rvert\lt T_1\\
    0\qquad T_1\lt \lvert t\rvert\lt T/2
\end{cases}
$$

<div align="center"><img height="150" src="../assets/EX_4_3.jpg" alt="periodic square wave of period T with pulses of half-width T_1"></div>

Represent it in Fourier series

<div align="center"><img src="../assets/EX_4_4.jpg" alt="handwritten solution to Example 4.3"></div>

## Homework 3.1

Suppose we are given the following information about a signal $x(t)$:

1. $x(t)$ is real and odd
2. $x(t)$ is periodic with period $T = 2$ and has Fourier coefficients $a_k$
3. $a_k = 0$ for $\lvert k\rvert\gt 1$
4. $\frac{1}{2}\int_0^2{\lvert x(t)\rvert^2\mathrm{d}t}=1$

Specify two different signals that satisfy these conditions

<div align="center"><img src="../assets/EX_4_5.jpg" alt="handwritten solution to Homework 3.1"></div>

## Homework 3.2

Determine the Fourier series representations for the following signals

<div align="center"><img src="../assets/EX_4_6.jpg" alt="handwritten solution to Homework 3.2, first page"></div>

<div align="center"><img src="../assets/EX_4_7.jpg" alt="handwritten solution to Homework 3.2, second page"></div>

> Correction: $a_k$ is purely imaginary and odd.

## Homework 3.3

Suppose we are given the following information about a signal $x(t)$:

1. $x(t)$ is a real signal
2. $x(t)$ is periodic with period $T = 6$ and has Fourier coefficients $a_k$
3. $a_k = 0$ for $k = 0$ and $k\gt 2$
4. $x(t)=-x(t-3)$
5. $\frac{1}{6}\int_{-3}^3{\lvert x(t)\rvert^2\mathrm{d}t}=\frac{1}{2}$
6. $a_1$ is a positive real number

Show that $x(t)=A\cos(Bt+C)$, and determine the values of the constants $A$, $B$ and $C$

<div align="center"><img src="../assets/EX_4_8.jpg" alt="handwritten solution to Homework 3.3"></div>
