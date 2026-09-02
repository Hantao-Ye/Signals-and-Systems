# Chapter 1: Signals and Systems

This chapter introduces signals as mathematical functions, the classification of signals, the elementary transformations of the independent variable, the standard signal models used throughout the course (including the unit step and unit impulse), and the basic properties of the systems that act on signals.

## 1.1 Signals

### Communication System

A signal is a function that conveys information about the behavior or attributes of some phenomenon.

### Physical World

A signal is a quantity exhibiting variation in time or variation in space.

**Signals are mathematical functions**

- Independent variable = time

- Dependent variable = voltage, flow rate, sound pressure, ...

**Signals can be represented by a graph**

<div align="center"><img src="../assets/Ch_1_figure_1.png" alt="A signal drawn as a graph of amplitude against time"></div>

## 1.2 Classifications of Signals

### Continuous-Time and Discrete-Time Signals

- continuous-time signals' independent variable is continuous

$$
x(t)=e^t
$$

- discrete-time signals are defined only at discrete times:

$$
x[n]=2^n
$$

<div align="center"><img src="../assets/Ch_1_figure_2.png" alt="A discrete-time signal drawn as a stem plot over integer indices"></div>

- the independent variable is inherently discrete

<div align="center"><img src="../assets/Ch_1_figure_3.png" alt="A quantity that is inherently defined only at discrete indices"></div>

- sampling of continuous-time signals

<div align="center"><img src="../assets/Ch_1_figure_4.png" alt="A continuous-time signal and the discrete-time sequence obtained by sampling it"></div>

### Analog and Digital Signals

- analog signals: continuous in both time and amplitude
- digital signals: discrete in both time and amplitude

<div align="center"><img src="../assets/Ch_1_figure_5.png" alt="Comparison of an analog waveform with its digital counterpart"></div>

### Periodic and Aperiodic Signals

- for continuous-time

$$
x(t)=x(t+T)
$$

- for discrete-time

$$
x[n]=x[n+N]
$$

### Deterministic and Random Signals

- a **deterministic signal**: _x(t)_

- a random signal: cannot find a function to represent it

  _E.g.: noise, speech_

### Energy and Power Signals

- energy signals $0\lt E\lt \infty$, $P\to 0$

<div align="center"><img src="../assets/Ch_1_figure_6.png" alt="An energy signal that decays to zero"></div>

- power signals $0\lt P\lt \infty$, $E\to\infty$

<div align="center"><img src="../assets/Ch_1_figure_7.png" alt="A power signal of finite average power and infinite energy"></div>

- signals with neither finite E nor finite P $E\to\infty$, $P\to \infty$

<div align="center"><img src="../assets/Ch_1_figure_8.png" alt="A signal with neither finite energy nor finite average power" height="200"></div>

## 1.3 Transformations of the Independent Variable of Signals

### Time Shift

$$
x(t)\to x(t-t_0)
$$

### Time Reversal _(left +, right -)_

$$
x(t)\to x(-t)
$$

### Time Scaling

$$
x(t)\to x(k_0t)
$$

**Scale first, then shift.**

## 1.4 Some Useful Signal Models

### Real Exponential Signals

$$
x(t)=Ce^{at}
$$

<div align="center"><img src="../assets/Ch_1_figure_9.png" alt="Growing and decaying real exponential signals"></div>

### Periodic Complex Exponential and Sinusoidal Signals

$$
x(t)=Ce^{j\omega_0t}
$$

### General Complex Exponential Signals

$$
\begin{aligned}
  C&=\lvert C\rvert e^{j\theta},\quad a=r+j\omega_0\\
  Ce^{at}&=\lvert C\rvert e^{j\theta}e^{(r+j\omega_0)t}=\lvert C\rvert e^{rt}e^{j(\omega_0t+\theta)}\\
  Ce^{at}&=\lvert C\rvert e^{rt}(\cos(\omega_0t+\theta)+j\sin(\omega_0t+\theta))
\end{aligned}
$$

- When $r=0$, both parts are sinusoidal;
- When $r\gt 0$, both parts are growing sinusoidal;
- When $r\lt 0$, both parts are decaying sinusoidal (damped sinusoids).

### Sampling Function

The sampling function is the sinc-type function

$$
Sa(t)=\frac{\sin{t}}{t}
$$

<div align="center"><img src="../assets/Ch_1_figure_16.png" alt="The sampling function Sa(t), the sinc-type function sin(t) over t"></div>

## 1.5 The Unit Impulse and Unit Step Functions

### Unit Step Function

<div align="center"><img src="../assets/Ch_1_figure_10.png" alt="The unit step function u(t)" height="150"></div>

### Unit Impulse Function

<div align="center"><img src="../assets/Ch_1_figure_11.png" alt="The unit impulse function as the limit of a narrowing rectangular pulse of unit area" height="360" width="600"></div>

1. **Sampling Property**

<div align="center"><img src="../assets/Ch_1_figure_12.png" alt="The sifting property of the unit impulse" height="200"></div>

2. **Even Function**

$$
\delta(t)=\delta(-t)
$$

3. **Time Scaling**

$$
\delta(kt)=\frac{1}{\lvert k\rvert}\delta(t)
$$

4. **Relationship to Unit Step Function**

$$
\begin{aligned}
  u(t)&=\int_{-\infty}^{t}{\delta(\tau)\mathrm{d}\tau}\\
  \delta(t)&=\frac{\mathrm{d}u(t)}{\mathrm{d}t}
\end{aligned}
$$

### Impulse Doublet Signal

<div align="center"><img src="../assets/Ch_1_figure_13.png" alt="The impulse doublet as the derivative of the unit impulse" height="200"></div>

1. **Sampling Property**

$$
\begin{aligned}
x(t)\delta'(t-t_0)&=x(t_0)\delta'(t-t_0)-x'(t_0)\delta(t-t_0)\\
\int_{-\infty}^{\infty}{x(t)\delta'(t-t_0)\mathrm{d}t}&=-x'(t_0)
\end{aligned}
$$

2. **Scaling**

$$
\delta'(kt)=\frac{1}{k\lvert k\rvert}\delta'(t),\quad k\neq0
$$

3. **Odd Function**

$$
\delta'(t)=-\delta'(-t)
$$

## 1.6 Signal Decompositions and Components of a Signal

### Even and Odd Components

<div align="center"><img src="../assets/Ch_1_figure_14.png" alt="Decomposition of a signal into its even and odd components" height="200"></div>

### Real and Imaginary Components

<div align="center"><img src="../assets/Ch_1_figure_15.png" alt="Decomposition of a complex signal into its real and imaginary components" height="200"></div>

## 1.7 Systems

A system is a process in which **input signals** are transformed by the system, or cause the system to respond in some way, resulting in other signals as **outputs**.

### Descriptions

- input and output description
  Nth-order linear differential equation
- state-space description
  N first-order differential equations

### Interconnections

- series interconnection

  <div align="center"><img src="../assets/Ch_1_figure_17.png" alt="Two systems connected in series" height="150"></div>

- parallel interconnection

  <div align="center"><img src="../assets/Ch_1_figure_18.png" alt="Two systems connected in parallel" height="180"></div>

- feedback connection

  <div align="center"><img src="../assets/Ch_1_figure_19.png" alt="A feedback connection of two systems"></div>

- complicated connection which combines the former two interconnections

  <div align="center"><img src="../assets/Ch_1_figure_20.png" alt="A composite interconnection combining series and parallel connections"></div>

## 1.8 Basic System Properties

### Linearity

- additivity

<div align="center"><img src="../assets/Ch_1_figure_21.png" alt="Additivity: the response to a sum of inputs is the sum of the responses" height="100"></div>

- homogeneity

<div align="center"><img src="../assets/Ch_1_figure_22.png" alt="Homogeneity: scaling the input scales the response by the same factor" height="80"></div>
<div align="center"><img src="../assets/Ch_1_figure_23.png" alt="The superposition property combining additivity and homogeneity" height="160"></div>

### Time-Invariance

<div align="center"><img src="../assets/Ch_1_figure_24.png" alt="Time invariance: a shift of the input produces the same shift of the output" height="120"></div>

<div align="center"><img src="../assets/Ch_1_figure_25.png" alt="Example checking a system for time invariance" height="200"></div>

### With Memory

- memoryless

  its output for each value of the independent variable at a given time is dependent **only on the input at that same time**

- system with memory

  it **retains or stores information** about input values at times other than the current time
  _E.g.: Accumulator, Delay;_

### Causality

- causal system

  output depends **only on the input at present time** and in the past

  _All memoryless systems are causal systems_

- non-causal system
  _E.g.: Data Smoothing_

### Invertibility

Distinct inputs lead to distinct outputs.

<div align="center"><img src="../assets/Ch_1_figure_26.png" alt="An invertible system followed by its inverse system" height="100"></div>

### Stability

If the input to a stable system is bounded, then the output must also be bounded.

<div align="center"><img src="../assets/Ch_1_figure_27.png" alt="A bounded input producing a bounded output"></div>
