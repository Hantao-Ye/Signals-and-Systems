# Chapter 5: The Continuous-Time Fourier Transform

This chapter extends the Fourier series to aperiodic signals: the transform is obtained as the limit of the Fourier series of a periodic extension whose period grows without bound, it is then reconciled with periodic signals through impulses in frequency, and its properties, the convolution property and the multiplication property give the tools used for LTI system analysis in the frequency domain.

## 5.1 Representation of Aperiodic Signals: The Continuous-Time Fourier Transform

We think of _an aperiodic signal_ as the limit of _a periodic signal_ as the period **becomes arbitrarily large**, and we examine the limiting behavior of the Fourier series representation for the signal

<div align="center"><img src="../assets/Ch_5_figure_1.png" alt="Periodic extension of a pulse repeated with period T, one pulse supported between minus T_1 and T_1"></div>

$$
\begin{gathered}
a_k = \frac{1}{T}\int_{-T/2}^{T/2}{\tilde{x}(t)e^{-jk\omega_0t}\mathrm{d}t}\\
Ta_k = \int_{-T/2}^{T/2}{\tilde{x}(t)e^{-jk\omega_0t}\mathrm{d}t}
\end{gathered}
$$

<div align="center"><img src="../assets/Ch_5_figure_2.png" alt="The single aperiodic pulse x(t) obtained from the periodic extension as the period grows without bound" width="800" height="250"></div>

$$
T\rightarrow \infty
$$

### Fourier Transform of x(t)

$$
\begin{aligned}
    X(j\omega)&=\int_{-\infty}^{\infty}{x(t)e^{-j\omega t}\mathrm{d}t}\\
    X(j\omega)&=\lim_{T\to\infty}{Ta_k}=\lim_{\omega_0\to 0}{2\pi \frac{a_k}{\omega_0}}
\end{aligned}\tag{5.1}
$$

$X(j\omega)$ is a spectral density function and is different from $a_k$, which is the spectrum of periodic signals

$$
\begin{aligned}
    \tilde{x}(t) &= \sum_{k = -\infty}^{\infty}{a_k e^{jk\omega_0t}}=\sum_{k = -\infty}^{\infty}{[\frac{1}{T}\int_{-T/2}^{T/2}{\tilde{x}(t)e^{-jk\omega_0t}\mathrm{d}t}]e^{jk\omega_0t}}\\
                 &= \frac{\omega_0}{2\pi}\sum_{k = -\infty}^{\infty}{[\int_{-T/2}^{T/2}{\tilde{x}(t)e^{-jk\omega_0t}\mathrm{d}t}]e^{jk\omega_0t}}\\
    x(t) &=\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(j\omega)e^{j\omega t}\mathrm{d}\omega}
\end{aligned}\tag{5.2}
$$

the _equation 5.2_ is also called the **inverse Fourier transform**

and the pair of _equation 5.1_ and _equation 5.2_ is called the **Fourier transform pair**

> A useful relationship
> $a_k=\frac{1}{T}X(j\omega)\rvert_{\omega = k \omega_0}$

### Fourier Transform Pair

$$
\begin{aligned}
    X(j\omega)&=\int_{-\infty}^{\infty}{x(t)e^{-j\omega t}\mathrm{d}t}= \mathcal{F}\lbrace x(t)\rbrace \\
    x(t)&=\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(j\omega)e^{j\omega t}\mathrm{d}\omega}= \mathcal{F}^{-1}\lbrace X(j\omega)\rbrace
\end{aligned}
$$

**Fourier Transform**: $X(j\omega)=\langle x, e^{j\omega t}\rangle$

### Dirichlet Conditions

- must be absolutely integrable
- bounded variation
- finite number of discontinuities

## 5.2 The Fourier Transform For Periodic Signals

$$
\begin{aligned}
    X(j\omega)&=\int_{-\infty}^{\infty}{e^{j\omega_0t}e^{-j\omega t}\mathrm{d}t}=\frac{1}{j(\omega_0-\omega)}e^{j(\omega_0-\omega)t}\Bigg\rvert_{-\infty}^{\infty}\\
    \delta(t) &= \frac{1}{2\pi}\int_{-\infty}^{\infty}{1\cdot e^{j\omega t}\mathrm{d}\omega}\\
    2\pi \delta(t) &=\int_{-\infty}^{\infty}{e^{j\omega t}\mathrm{d}\omega}\qquad 2\pi \delta(-t) =\int_{-\infty}^{\infty}{e^{-j\omega t}\mathrm{d}\omega}\\
    2\pi\delta(-\omega) &=\int_{-\infty}^{\infty}{e^{-j\omega t}\mathrm{d}t}\\
    2\pi \delta(\omega_0-\omega)&=\int_{-\infty}^{\infty}{e^{-jt(\omega-\omega_0)}\mathrm{d}t}=\int_{-\infty}^{\infty}{e^{j\omega_0t}e^{-j\omega t}\mathrm{d}t}\\
    x(t)&=\sum_{k = -\infty}^{\infty}{a_ke^{jk\omega_0t}}\\
    X(j\omega)&=\sum_{k=-\infty}^{\infty}{a_k 2\pi \delta(\omega-k\omega_0)}=\sum_{k=-\infty}^{\infty}{2\pi a_k \delta(\omega - k\omega_0)}
\end{aligned}
$$

## 5.3 Properties of The Continuous-Time Fourier Transform

### Linearity

$$
ax(t)+by(t)\overset{\mathcal{F}}{\longleftrightarrow}aX(j\omega)+bY(j\omega)
$$

### Time Shifting

$$
x(t-t_0)\overset{\mathcal{F}}{\longleftrightarrow}e^{-j\omega t_0}X(j\omega)
$$

### Conjugation and Conjugate Symmetry

$$
\begin{aligned}
    \text{if}\qquad x(t)&\overset{\mathcal{F}}{\longleftrightarrow}X(j\omega)\\
    \text{then}\qquad x^\ast(t)&\overset{\mathcal{F}}{\longleftrightarrow}X^\ast(-j\omega)\\
    \text{if }x(t)\text{ is real, then}\qquad X(-j\omega)&=X^\ast(j\omega)
\end{aligned}
$$

For a real signal $x(t)$, write the transform in magnitude-phase form and in rectangular form; the even and odd parts of $x(t)$ then transform separately

$$
\begin{aligned}
    X(j\omega)&=\lvert X(j\omega)\rvert e^{j\phi(\omega)}=\operatorname{Re}\lbrace X(j\omega)\rbrace+j\operatorname{Im}\lbrace X(j\omega)\rbrace\\
    x(t)&=x_e(t)+x_o(t)\\
    x_e(t)&\overset{\mathcal{F}}{\longleftrightarrow}\operatorname{Re}\lbrace X(j\omega)\rbrace\\
    x_o(t)&\overset{\mathcal{F}}{\longleftrightarrow}j\operatorname{Im}\lbrace X(j\omega)\rbrace
\end{aligned}
$$

### Differentiation and Integration

$$
\begin{aligned}
    \frac{\mathrm{d}x(t)}{\mathrm{d}t}&\overset{\mathcal{F}}{\longleftrightarrow}j\omega X(j\omega)\\
    \frac{\mathrm{d}^nx(t)}{\mathrm{d}t^n}&\overset{\mathcal{F}}{\longleftrightarrow}(j\omega)^n X(j\omega)\\
    \int_{-\infty}^t{x(\tau)\mathrm{d}\tau}&\overset{\mathcal{F}}{\longleftrightarrow} \frac{1}{j\omega}X(j\omega)+\pi X(0)\delta(\omega)\\
    &=X(j\omega)\cdot \Big[\frac{1}{j\omega}+\pi \delta(\omega)\Big]
\end{aligned}
$$

### Time and Frequency Scaling

$$
x(at)\overset{\mathcal{F}}{\longleftrightarrow}\frac{1}{\lvert a\rvert}X(\frac{j\omega}{a})
$$

### Duality

$$
X(jt)\overset{\mathcal{F}}{\longleftrightarrow}2\pi x(-\omega)
$$

#### Frequency Shifting

$$
e^{j\omega_0 t}x(t)\overset{\mathcal{F}}{\longleftrightarrow}X(j(\omega-\omega_0))
$$

#### Differentiation in Frequency-Domain

$$
-jtx(t)\overset{\mathcal{F}}{\longleftrightarrow}\frac{\mathrm{d}X(j\omega)}{\mathrm{d}\omega}
$$

### Parseval's Relation

$$
\int_{-\infty}^{\infty}{\lvert x(t)\rvert^2\mathrm{d}t}=\frac{1}{2\pi}\int_{-\infty}^{\infty}\Big\lvert X(j\omega)\Big\rvert^2\mathrm{d}\omega
$$

### Zero Point

$$
\begin{aligned}
    X(0)&=\int_{-\infty}^{\infty}{x(t)\mathrm{d}t}\\
    x(0)&=\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(j\omega)\mathrm{d}\omega}
\end{aligned}
$$

### Real or Imaginary

- Real: $X(j\omega)=X^\ast(-j\omega)$
- Imaginary: $X(j\omega)=-X^\ast(-j\omega)$

### Even and Odd

- Even: $X(j\omega)=X(-j\omega)$
- Odd: $X(j\omega)=-X(-j\omega)$

## 5.4 The Convolution Property

$$
\begin{aligned}
    Y(j\omega)&=\int_{-\infty}^{\infty}{\Bigg[\int_{-\infty}^{\infty}{x(\tau)h(t-\tau)\mathrm{d}\tau}\Bigg]e^{-j\omega t}\mathrm{d}t}\\
              &=\int_{-\infty}^{\infty}{x(\tau)\Bigg[\int_{-\infty}^{\infty}{e^{-j\omega t}h(t-\tau)\mathrm{d}t}\Bigg]\mathrm{d}\tau}\\
              &= H(j\omega)\int_{-\infty}^{\infty}{e^{-j\omega \tau}x(\tau)\mathrm{d}\tau}\\
              &= H(j\omega)X(j\omega)\\
    y(t)=h(t)\ast x(t)&\overset{\mathcal{F}}{\longleftrightarrow}Y(j\omega)=H(j\omega)X(j\omega)
\end{aligned}
$$

## 5.5 The Multiplication Property

$$
r(t)=s(t)p(t)\overset{\mathcal{F}}{\longleftrightarrow}R(j\omega)=\frac{1}{2\pi}[S(j\omega)\ast P(j\omega)]
$$

## Summary: Key Equations and Tables

$$
\begin{gathered}
X(j\omega)=\int_{-\infty}^{\infty}{x(t)e^{-j\omega t}\mathrm{d}t}\\
x(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(j\omega)e^{j\omega t}\mathrm{d}\omega}\\
X(0)=\int_{-\infty}^{\infty}{x(t)\mathrm{d}t}\\
x(0)=\frac{1}{2\pi}\int_{-\infty}^{\infty}{X(j\omega)\mathrm{d}\omega}\\
\int_{-\infty}^{\infty}{\lvert x(t)\rvert^2\mathrm{d}t}=\frac{1}{2\pi}\int_{-\infty}^{\infty}\Big\lvert X(j\omega)\Big\rvert^2\mathrm{d}\omega\\
y(t)=h(t)\ast x(t)\overset{\mathcal{F}}{\longleftrightarrow}Y(j\omega)=H(j\omega)X(j\omega)
\end{gathered}
$$

check real or imaginary, even or odd

- Real: $X(j\omega)=X^\ast(-j\omega)$
- Imaginary: $X(j\omega)=-X^\ast(-j\omega)$ (to form $X^\ast$, replace $j$ by $-j$)
- Even: $X(j\omega)=X(-j\omega)$
- Odd: $X(j\omega)=-X(-j\omega)$

### Properties

|           Aperiodic Signal           |                  Fourier Transform                   |
| :----------------------------------: | :--------------------------------------------------: |
|            $ax(t)+by(t)$             |              $aX(j\omega)+bY(j\omega)$               |
|              $x(t-t_0)$              |             $e^{-j\omega t_0}X(j\omega)$             |
|        $e^{j\omega_0 t}x(t)$         |               $X(j(\omega-\omega_0))$                |
|               $x^\ast(t)$               |                   $X^\ast(-j\omega)$                    |
|               $x(-t)$                |                    $X(-j\omega)$                     |
|               $x(at)$                | $\frac{1}{\lvert a\rvert}X(\frac{j\omega}{a})$       |
|             $x(t)\ast y(t)$              |                $X(j\omega)Y(j\omega)$                |
|              $x(t)y(t)$              |        $\frac{1}{2\pi}X(j\omega)\ast Y(j\omega)$         |
| $\frac{\mathrm{d}}{\mathrm{d}t}x(t)$ |                 $j\omega X(j\omega)$                 |
| $\int_{-\infty}^t{x(\tau)\mathrm{d}\tau}$ | $\frac{1}{j\omega}X(j\omega)+\pi X(0)\delta(\omega)$ |
|               $tx(t)$                |   $j\frac{\mathrm{d}}{\mathrm{d}\omega}X(j\omega)$   |
|               $X(jt)$                |                  $2\pi x(-\omega)$                   |
|       $x(t)$ is real and even        |            $X(j\omega)$ is real and even             |
|        $x(t)$ is real and odd        |       $X(j\omega)$ is purely imaginary and odd       |

### Common Transform Pairs

|                              Signal                               |                               Fourier Transform                               | Fourier series coefficients |
| :---------------------------------------------------------------: | :---------------------------------------------------------------------------: | :-------------------------: |
|         $\sum_{k=-\infty}^{\infty}{a_ke^{jk\omega_0 t}}$          |         $2\pi \sum_{k=-\infty}^{\infty}{a_k\delta(\omega-k\omega_0)}$         |            $a_k$            |
|                         $e^{j\omega_0 t}$                         |                        $2\pi \delta (\omega-\omega_0)$                        |    $a_1=1\quad a_k = 0$     |
|                          $\cos\omega_0t$                          |            $\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$             | $a_1=a_{-1}=1/2\quad a_k=0$ |
|                          $\sin\omega_0t$                          |       $\frac{\pi}{j}[\delta(\omega-\omega_0)-\delta(\omega+\omega_0)]$        | $a_1=-a_{-1}=\frac{1}{2j}\quad a_k=0$ |
|                             $x(t)=1$                              |                             $2\pi\delta(\omega)$                              |    $a_0=1\quad a_k=0$       |
| $x(t)=1$ for $\lvert t\rvert\lt T_1$, $x(t)=0$ for $\lvert t\rvert\gt T_1$ |                       $\frac{2\sin\omega T_1}{\omega}$                        |              —              |
|                      $\frac{\sin Wt}{\pi t}$                      | $X(j\omega)=1$ for $\lvert\omega\rvert\lt W$, $X(j\omega)=0$ for $\lvert\omega\rvert\gt W$ |              —              |
|                           $\delta (t)$                            |                                      $1$                                      |              —              |
|                              $u(t)$                               |                     $\frac{1}{j\omega}+\pi\delta(\omega)$                     |              —              |
|                          $\delta(t-t_0)$                          |                              $e^{-j\omega t_0}$                               |              —              |
|                           $e^{-at}u(t)$                           |                             $\frac{1}{a+j\omega}$                             |              —              |
|                          $te^{-at}u(t)$                           |                           $\frac{1}{(a+j\omega)^2}$                           |              —              |
