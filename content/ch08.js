(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(8,{
intro:String.raw`<p>Separate variables in spherical coordinates and you get Legendre's equation; in polar or cylindrical coordinates you get Bessel's equation. Their solutions, \(P_n(x)\) and \(J_\nu(x)\), play the role that \(\sin\) and \(\cos\) play on an interval: you expand the boundary or initial data in them.</p>`,
map:String.raw`<ul><li>8.1: Legendre polynomials, generating function, recurrence, Rodrigues, Fourier–Legendre series, temperature in a sphere.</li><li>8.2: Bessel functions, recurrences, zeros, Fourier–Bessel series, the "Problem 16" trick.</li><li>8.3: drums, heat in a cylinder, a hanging chain, the critical length of a rod.</li></ul>`,
sections:{
"8.1":{pages:"241–260",
idea:String.raw`<p>Legendre's equation \((1-x^2)y''-2xy'+\lambda y=0\) on \([-1,1]\) has a bounded solution only when \(\lambda=n(n+1)\). That solution is a polynomial \(P_n(x)\) of degree \(n\). The \(P_n\) are orthogonal on \([-1,1]\) with weight 1.</p>`,
body:String.raw`
<div class="def"><span class="lab">Legendre's equation</span><p>\[\big((1-x^2)y'\big)'+\lambda y=0,\qquad -1\le x\le1.\]
\(r=1-x^2\) vanishes at both ends, so this is singular: the only "boundary condition" is that \(y\) stays bounded. Eigenvalues \(\lambda_n=n(n+1)\), eigenfunctions \(P_n\), normalised so \(P_n(1)=1\).</p></div>
<div class="tablewrap"><table class="t"><tr><th>\(n\)</th><th>\(P_n(x)\)</th></tr>
<tr><td>0</td><td>\(1\)</td></tr><tr><td>1</td><td>\(x\)</td></tr><tr><td>2</td><td>\(\frac12(3x^2-1)\)</td></tr><tr><td>3</td><td>\(\frac12(5x^3-3x)\)</td></tr><tr><td>4</td><td>\(\frac18(35x^4-30x^2+3)\)</td></tr><tr><td>5</td><td>\(\frac18(63x^5-70x^3+15x)\)</td></tr></table></div>
<p>Even \(n\): only even powers. Odd \(n\): only odd powers. That halves your work: an odd \(f\) has only odd-\(n\) coefficients.</p>
<div class="w" data-w="special" data-o='{"kind":"legendre"}'></div><p>Why only \(\lambda=n(n+1)\)? A power series solution \(\sum a_kx^k\) gives \(a_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}a_k\). In general the series diverges at \(x=\pm1\); it is bounded only if it stops, which happens when \(\lambda=n(n+1)\) makes \(a_{n+2}=0\). The surviving polynomial, scaled so its value at 1 is 1, is \(P_n\).</p>
<div class="thm"><span class="lab">Theorem 8.2, leading coefficient</span><p>The coefficient of \(x^n\) in \(P_n\) is \(\frac{1\cdot3\cdot5\cdots(2n-1)}{n!}=\frac{(2n)!}{2^n(n!)^2}\). Check: \(P_2\) has \(\frac32\), \(P_3\) has \(\frac52\).</p></div>
<p>Closed form (Problem 7): \(P_n(x)=\frac1{2^n}\sum_{k=0}^{[n/2]}(-1)^k\frac{(2n-2k)!}{k!(n-k)!(n-2k)!}x^{n-2k}\).</p>

<h3>Three ways to get \(P_n\)</h3>
<div class="key"><span class="lab">Generating function</span><p>\[\frac1{\sqrt{1-2xt+t^2}}=\sum_{n=0}^\infty P_n(x)t^n.\]</p></div>
<div class="key"><span class="lab">Recurrence (Theorem 8.1)</span><p>\[(n+1)P_{n+1}(x)-(2n+1)xP_n(x)+nP_{n-1}(x)=0.\]
Start from \(P_0=1\), \(P_1=x\) and climb.</p></div>
<div class="key"><span class="lab">Rodrigues's formula</span><p>\[P_n(x)=\frac1{2^nn!}\frac{d^n}{dx^n}(x^2-1)^n.\]</p></div>
<p>Useful values: \(P_n(1)=1\), \(P_n(-1)=(-1)^n\), \(P_{2n+1}(0)=0\), \(P_{2n}(0)=(-1)^n\frac{(2n)!}{2^{2n}(n!)^2}\). \(P_n\) has exactly \(n\) simple zeros, all in \((-1,1)\) (Theorem 8.4).</p>
<h3>Fourier–Legendre series</h3>
<div class="key"><span class="lab">Expansion on \([-1,1]\)</span><p>\[f(x)=\sum_{n=0}^\infty c_nP_n(x)\]
\[c_n=\frac{2n+1}2\int_{-1}^1f(x)P_n(x)\,dx,\]
because \(\int_{-1}^1P_nP_m\,dx=0\) for \(n\ne m\) and \(\int_{-1}^1P_n^2\,dx=\frac2{2n+1}\).</p></div>
<div class="thm"><span class="lab">Theorem 8.3</span><p>If \(q\) is a polynomial of degree \(m\lt n\), then \(\int_{-1}^1q\,P_n\,dx=0\). In particular \(\int_{-1}^1P_n\,dx=0\) for \(n\ge1\).</p></div>
<p>So a polynomial of degree \(m\) has a <b>finite</b> Legendre series, with terms up to \(P_m\). Find it by matching coefficients, no integrals needed.</p>
<h3>Where the zeros sit: charged beads (8.1.6)</h3>
<p>Put \(N\) beads of charge \(+2\) on a wire from \(-1\) to \(1\), with charge \(+1\) fixed at each end and force \(\propto q_1q_2/r\). The beads settle exactly at the \(N\) zeros of \(P_N\). Reason: equilibrium needs \(\sum_{i\ne k}\frac2{x_k-x_i}=\frac{2x_k}{1-x_k^2}\), and Legendre's equation at a zero of \(P_N\) gives \(\frac{P_N''(x_k)}{P_N'(x_k)}=\frac{2x_k}{1-x_k^2}\), while for a polynomial with simple zeros \(\frac{P''}{P'}(x_k)=\sum_{i\ne k}\frac2{x_k-x_i}\).</p>
<h3>Steady temperature in a sphere</h3>
<p>Laplace's equation in spherical coordinates, with no \(\theta\) dependence, separates as \(u=X(\rho)\Phi(\varphi)\). With \(x=\cos\varphi\) the angle equation becomes Legendre's equation, so \(\Phi=P_n(\cos\varphi)\). The radial equation \(\rho^2X''+2\rho X'-n(n+1)X=0\) is Euler: \(X=\rho^n\) or \(\rho^{-n-1}\). Inside the ball keep \(\rho^n\) (bounded at the centre).</p>
<div class="key"><span class="lab">Sphere of radius \(R\), surface temperature \(f(\varphi)\)</span>
<p>\[u(\rho,\varphi)=\sum_{n=0}^\infty a_n\Big(\frac\rho R\Big)^nP_n(\cos\varphi)\]
\[a_n=\frac{2n+1}2\int_0^\pi f(\varphi)P_n(\cos\varphi)\sin\varphi\,d\varphi.\]</p></div>
<p>The centre temperature is \(a_0\), the average of \(f\) over the surface.</p>`,
formulas:[["Eigenvalues","\\(\\lambda_n=n(n+1)\\)"],["Generating fn","\\((1-2xt+t^2)^{-1/2}=\\sum P_nt^n\\)"],["Recurrence","\\((n+1)P_{n+1}=(2n+1)xP_n-nP_{n-1}\\)"],["Rodrigues","\\(P_n=\\frac1{2^nn!}\\frac{d^n}{dx^n}(x^2-1)^n\\)"],["Norm","\\(\\int_{-1}^1P_n^2=\\frac2{2n+1}\\)"],["Coefficient","\\(c_n=\\frac{2n+1}2\\int_{-1}^1fP_n\\)"],["Sphere","\\(u=\\sum a_n(\\rho/R)^nP_n(\\cos\\varphi)\\)"]],
examples:[
E("Recurrence","Build \\(P_2\\) and \\(P_3\\)",String.raw`<p>Use the recurrence with \(P_0=1\), \(P_1=x\).</p>`,
[String.raw`<p>\(n=1\): \(2P_2=3x\cdot x-1\cdot1\), so \(P_2=\frac12(3x^2-1)\).</p>`,String.raw`<p>\(n=2\): \(3P_3=5x\cdot\frac12(3x^2-1)-2x=\frac{15x^3-9x}2\), so \(P_3=\frac12(5x^3-3x)\).</p>`],String.raw`\(P_2=\frac12(3x^2-1)\), \(P_3=\frac12(5x^3-3x)\)`),
E("Rodrigues","\\(P_2\\) from Rodrigues",String.raw`<p>Compute \(P_2\) from \(\frac1{8}\frac{d^2}{dx^2}(x^2-1)^2\).</p>`,
[String.raw`<p>\((x^2-1)^2=x^4-2x^2+1\). Second derivative: \(12x^2-4\).</p>`,String.raw`<p>Divide by \(2^2\cdot2!=8\).</p>`],String.raw`\(\frac{12x^2-4}8=\frac12(3x^2-1)\)`),
E("Polynomial","A finite Legendre series",String.raw`<p>Write \(x^3\) as a combination of Legendre polynomials.</p>`,
[String.raw`<p>Only \(P_3\) and \(P_1\) can appear (odd, degree 3).</p>`,String.raw`<p>\(P_3=\frac52x^3-\frac32x\), so \(x^3=\frac25P_3+\frac35x=\frac25P_3+\frac35P_1\).</p>`],String.raw`\(x^3=\frac35P_1(x)+\frac25P_3(x)\)`),
E("Example 8.1","Fourier–Legendre series of \\(\\cos(\\pi x/2)\\)",String.raw`<p>Find \(c_0,\dots,c_5\) for \(f=\cos\frac{\pi x}2\) on \([-1,1]\).</p>`,
[String.raw`<p>\(f\) is even, so \(c_1=c_3=c_5=0\).</p>`,String.raw`<p>\(c_0=\frac12\int_{-1}^1\cos\frac{\pi x}2dx=\frac2\pi\approx0.6366\).</p>`,String.raw`<p>\(c_2=\frac52\int_{-1}^1\cos\frac{\pi x}2\cdot\frac12(3x^2-1)dx=\frac{10(\pi^2-12)}{\pi^3}\approx-0.6871\).</p>`,String.raw`<p>\(c_4=\frac{18(\pi^4-180\pi^2+1680)}{\pi^5}\approx0.0518\).</p>`],String.raw`\(\cos\frac{\pi x}2\approx0.6366-0.6871P_2(x)+0.0518P_4(x)\); already very close on \([-1,1]\)`),
E("Example 8.2","A jump",String.raw`<p>\(f=2\) on \([-1,0)\), \(7\) on \([0,1]\). What does the Legendre series give at \(x=0\)?</p>`,
[String.raw`<p>The series converges to the average of the one-sided limits at a jump, like a Fourier series.</p>`,String.raw`<p>Convergence is slow here: you need many terms (dozens) to look like the step.</p>`],String.raw`\(\frac{2+7}2=\frac92\)`),
E("8.1.6","Two beads",String.raw`<p>Two beads (charge 2) between end charges (charge 1) at \(\pm1\). Find the equilibrium positions.</p>`,
[String.raw`<p>By symmetry \(x_2=-x_1\). The force on the left bead: \(\frac1{x_1+1}+\frac1{x_1-1}+\frac{2}{x_1-x_2}=0\) (times \(2k\)).</p>`,String.raw`<p>With \(x_2=-x_1\): \(\frac{2x_1}{x_1^2-1}+\frac1{x_1}=0\Rightarrow3x_1^2-1=0\).</p>`],String.raw`\(x=\pm\frac1{\sqrt3}\), the zeros of \(P_2=\frac12(3x^2-1)\)`),
E("8.1.7","Sphere with \\(f=\\cos^2\\varphi\\)",String.raw`<p>Steady temperature in a ball of radius \(R\) with surface temperature \(\cos^2\varphi\).</p>`,
[String.raw`<p>With \(x=\cos\varphi\), \(f=x^2\). Since \(P_2=\frac12(3x^2-1)\): \(x^2=\frac13P_0+\frac23P_2\).</p>`,String.raw`<p>So \(a_0=\frac13\), \(a_2=\frac23\), all others 0.</p>`],String.raw`\(u=\frac13+\frac23\big(\frac\rho R\big)^2P_2(\cos\varphi)=\frac13+\frac{\rho^2}{3R^2}(3\cos^2\varphi-1)\)`)],
problems:[
E("Problem 1","",String.raw`<p>First six Fourier–Legendre coefficients of \(f=\sin\frac{\pi x}2\).</p>`,[String.raw`<p>Odd function: \(c_0=c_2=c_4=0\). Use software for the rest.</p>`],String.raw`\(c_1\approx1.2159\), \(c_3\approx-0.2249\), \(c_5\approx0.0092\)`),
E("Problem 2","",String.raw`<p>\(f=e^{-x}\): \(c_0,\dots,c_5\).</p>`,[String.raw`<p>\(c_0=\frac12\int_{-1}^1e^{-x}dx=\sinh1\).</p>`],String.raw`\(c_0\approx1.1752\), \(c_1\approx-1.1036\), \(c_2\approx0.3578\), \(c_3\approx-0.0705\), \(c_4\approx0.0100\), \(c_5\approx-0.0011\)`),
E("Problem 3","",String.raw`<p>\(f=\sin^2x\).</p>`,[String.raw`<p>Even, so odd coefficients vanish.</p>`],String.raw`\(c_0\approx0.2727\), \(c_2\approx0.4961\), \(c_4\approx-0.0634\)`),
E("Problem 4","",String.raw`<p>\(f=\cos x-\sin x\).</p>`,[String.raw`<p>Even part \(\cos x\) gives even \(n\), odd part \(-\sin x\) gives odd \(n\).</p>`],String.raw`\(c_0\approx0.8415\), \(c_1\approx-0.9035\), \(c_2\approx-0.3102\), \(c_3\approx0.0630\), \(c_4\approx0.0091\), \(c_5\approx-0.0010\)`),
E("Problem 5","",String.raw`<p>\(f=-1\) on \([-1,0]\), \(1\) on \((0,1]\).</p>`,[String.raw`<p>Odd. \(c_1=\frac32\cdot2\int_0^1x\,dx=\frac32\).</p>`,String.raw`<p>\(c_3=\frac72\cdot2\int_0^1\frac12(5x^3-3x)dx=7\big(\frac58-\frac34\big)=-\frac78\).</p>`],String.raw`\(c_1=1.5\), \(c_3=-0.875\), \(c_5=0.6875\); the series gives 0 at \(x=0\)`),
E("Problem 6","",String.raw`<p>\(f=(x+1)\cos x\).</p>`,[],String.raw`\(c_0\approx0.8415\), \(c_1\approx0.7174\), \(c_2\approx-0.3102\), \(c_3\approx-0.1821\), \(c_4\approx0.0091\), \(c_5\approx0.0050\)`),
E("Problem 7","",String.raw`<p>Use the closed-form sum to get \(P_7\).</p>`,[String.raw`<p>\(n=7\), \(k=0..3\): coefficients \(\frac{(14-2k)!}{2^7k!(7-k)!(7-2k)!}(-1)^k\).</p>`],String.raw`\(P_7=\frac1{16}(429x^7-693x^5+315x^3-35x)\)`),
E("Problem 13","",String.raw`<p>Expand the potential \(\frac1R\) of a unit mass at distance \(d\) from the origin, at a point at distance \(r\lt d\), angle \(\theta\) between them.</p>`,[String.raw`<p>Law of cosines: \(R^2=d^2-2rd\cos\theta+r^2\), so \(\frac1R=\frac1d\big(1-2\frac rd\cos\theta+\frac{r^2}{d^2}\big)^{-1/2}\).</p>`,String.raw`<p>That is the generating function with \(x=\cos\theta\), \(t=\frac rd\).</p>`],String.raw`\(\frac1R=\sum_{n=0}^\infty\frac{r^n}{d^{n+1}}P_n(\cos\theta)\) for \(r\lt d\); for \(r\gt d\), \(\sum\frac{d^n}{r^{n+1}}P_n(\cos\theta)\)`),
E("Problem 11","",String.raw`<p>Show \(\sum_{n=0}^\infty\frac1{2^{n+1}}P_n\big(\frac12\big)=\frac1{\sqrt3}\).</p>`,[String.raw`<p>Put \(x=\frac12\), \(t=\frac12\) in the generating function: \(\frac1{\sqrt{1-\frac12+\frac14}}=\frac2{\sqrt3}=\sum P_n(\frac12)\frac1{2^n}\).</p>`,String.raw`<p>Divide by 2.</p>`],String.raw`\(\frac1{\sqrt3}\)`),
E("Problem 12","",String.raw`<p>Show \(P_{2n+1}(0)=0\) and \(P_{2n}(0)=(-1)^n\frac{(2n)!}{2^{2n}(n!)^2}\).</p>`,[String.raw`<p>\(x=0\) in the generating function: \((1+t^2)^{-1/2}=\sum P_n(0)t^n\). Only even powers appear, so odd ones vanish.</p>`,String.raw`<p>Binomial series: \((1+t^2)^{-1/2}=\sum_n\binom{-1/2}{n}t^{2n}\) and \(\binom{-1/2}n=(-1)^n\frac{(2n)!}{2^{2n}(n!)^2}\).</p>`],String.raw`\(P_0(0)=1,\ P_2(0)=-\frac12,\ P_4(0)=\frac38,\ P_6(0)=-\frac5{16},\dots\)`),
E("Problem 14","",String.raw`<p>Sphere temperature with \(f(\varphi)=\varphi^2\), \(R=1\).</p>`,[String.raw`<p>\(a_n=\frac{2n+1}2\int_{-1}^1(\arccos\xi)^2P_n(\xi)d\xi\).</p>`],String.raw`\(u\approx2.935-3.701\rho P_1(\cos\varphi)+1.111\rho^2P_2(\cos\varphi)-0.540\rho^3P_3(\cos\varphi)+\cdots\)`),
E("Problem 15","",String.raw`<p>Sphere temperature with \(f(\varphi)=\sin\varphi\).</p>`,[String.raw`<p>\(f(\pi-\varphi)=f(\varphi)\), so only even \(n\).</p>`,String.raw`<p>\(a_0=\frac12\int_0^\pi\sin^2\varphi\,d\varphi=\frac\pi4\).</p>`],String.raw`\(u\approx\frac\pi4-0.491\big(\frac\rho R\big)^2P_2(\cos\varphi)-0.110\big(\frac\rho R\big)^4P_4(\cos\varphi)-\cdots\)`),
E("Problem 17","",String.raw`<p>Sphere temperature with \(f(\varphi)=2-\varphi^2\), \(R=1\).</p>`,[String.raw`<p>Linear in Problem 14's \(f\): \(a_0=2-2.935\), and \(a_n=-(\text{Problem 14's } a_n)\) for \(n\ge1\).</p>`],String.raw`\(u\approx-0.935+3.701\rho P_1-1.111\rho^2P_2+0.540\rho^3P_3-\cdots\)`),
E("Problem 19","",String.raw`<p>Hollow sphere \(R_1\le\rho\le R_2\), inner surface at \(T\), outer at 0.</p>`,[String.raw`<p>No \(\varphi\) dependence, so only \(n=0\): \(u=A+B/\rho\).</p>`,String.raw`<p>\(A+B/R_2=0\), \(A+B/R_1=T\).</p>`],String.raw`\(u(\rho)=\frac{TR_1R_2}{R_2-R_1}\Big(\frac1\rho-\frac1{R_2}\Big)\)`)],
mistakes:[String.raw`Using norm 1 instead of \(\frac2{2n+1}\): the coefficient has the factor \(\frac{2n+1}2\).`,String.raw`In the sphere, forgetting \(\sin\varphi\,d\varphi\) when integrating over \(\varphi\) (it is \(dx\) after \(x=\cos\varphi\)).`,String.raw`Integrating to expand a polynomial: just match coefficients.`],
check:[{q:String.raw`\(\int_{-1}^1x^2P_5(x)\,dx=\)`,o:["0","2/11","1","2/5"],a:0,why:"Degree 2 < 5 (Theorem 8.3)."},{q:String.raw`The centre temperature of a ball equals`,o:["a₀, the average of f over the surface","f at the north pole","0","a₁"],a:0,why:String.raw`At \(\rho=0\) only the \(n=0\) term survives.`}]
},
"8.2":{pages:"260–274",
idea:String.raw`<p>Bessel's equation \(x^2y''+xy'+(x^2-\nu^2)y=0\) has one solution \(J_\nu\) that is finite at 0 and one, \(Y_\nu\), that blows up there. In any physical problem that includes the centre of a disk or cylinder, keep \(J_\nu\) only. Its zeros play the role of \(n\pi\).</p>`,
body:String.raw`
<div class="def"><span class="lab">Bessel function of the first kind</span><p>Frobenius with \(r=\nu\) gives
\[J_\nu(x)=\sum_{n=0}^\infty\frac{(-1)^n}{n!\,\Gamma(n+\nu+1)}\Big(\frac x2\Big)^{2n+\nu}.\]
\(J_0(0)=1\), \(J_\nu(0)=0\) for \(\nu\gt0\).</p></div>
<div class="note"><span class="lab">Gamma function</span><p>\(\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}dt\). Key facts: \(\Gamma(x+1)=x\Gamma(x)\), \(\Gamma(n+1)=n!\), \(\Gamma(\frac12)=\sqrt\pi\). It is what lets the series work for non-integer \(\nu\). The Frobenius recurrence is \(c_n=-\frac{c_{n-2}}{n(n+2\nu)}\), odd terms vanish, and choosing \(c_0=\frac1{2^\nu\Gamma(1+\nu)}\) gives \(J_\nu\).</p></div>
<ul><li>If \(\nu\) is not an integer, \(J_\nu\) and \(J_{-\nu}\) are independent: \(y=c_1J_\nu+c_2J_{-\nu}\).</li>
<li>If \(\nu=n\) is an integer, \(J_{-n}=(-1)^nJ_n\), so you need the second kind \(Y_n\). For example \(Y_0=\frac2\pi\big[J_0(x)\big(\ln\frac x2+\gamma\big)+\cdots\big]\) with Euler's constant \(\gamma\approx0.5772\): the \(\ln x\) makes \(Y_n\to-\infty\) as \(x\to0^+\).</li>
<li>\(J_{1/2}=\sqrt{\frac2{\pi x}}\sin x\), \(J_{-1/2}=\sqrt{\frac2{\pi x}}\cos x\).</li></ul>
<div class="w" data-w="special" data-o='{"kind":"bessel"}'></div>
<h3>Generating function and recurrences</h3>
<div class="key"><span class="lab">Generating function</span><p>\(e^{\frac x2(t-1/t)}=\sum_{n=-\infty}^\infty J_n(x)t^n\).</p></div>
<div class="key"><span class="lab">Recurrences</span><p>
\[\big(x^\nu J_\nu\big)'=x^\nu J_{\nu-1}\]
\[\big(x^{-\nu}J_\nu\big)'=-x^{-\nu}J_{\nu+1}\]
\[J_{\nu-1}+J_{\nu+1}=\frac{2\nu}xJ_\nu,\qquad J_{\nu-1}-J_{\nu+1}=2J_\nu'.\]
Special case: \(J_0'=-J_1\). The first pair gives integrals: \(\int x^\nu J_{\nu-1}dx=x^\nu J_\nu+C\).</p></div>
<h3>Zeros and Fourier–Bessel series</h3>
<p>\(J_\nu\) has infinitely many positive zeros \(j_1\lt j_2\lt\cdots\), spaced about \(\pi\) apart for large \(x\). For \(J_0\): 2.4048, 5.5201, 8.6537, 11.7915. For \(J_1\): 3.8317, 7.0156, 10.1735.</p>
<div class="thm"><span class="lab">Theorem 8.5, zeros</span><p>\(J_\nu\) has infinitely many positive zeros, all simple. \(J_\nu\) and \(J_{\nu+1}\) have no common zero, and their zeros interlace: between two zeros of one lies exactly one zero of the other. This is why \(J_{\nu+1}(j_n)\ne0\) in the coefficient formula below.</p></div>
<p>The singular Sturm–Liouville problem \((xy')'+\big(\lambda x-\frac{\nu^2}x\big)y=0\), \(y(1)=0\), has eigenfunctions \(J_\nu(j_nx)\), weight \(x\).</p>
<div class="key"><span class="lab">Fourier–Bessel expansion on \((0,1)\)</span><p>
\[f(x)=\sum_{n=1}^\infty c_nJ_\nu(j_nx)\]
\[c_n=\frac2{J_{\nu+1}(j_n)^2}\int_0^1\xi f(\xi)J_\nu(j_n\xi)\,d\xi,\]
\(j_n\) the zeros of \(J_\nu\). Converges to \(\frac12(f(x+)+f(x-))\). On \((0,R)\) use \(J_\nu(j_nr/R)\) and \(s=r/R\).</p></div>
<div class="note"><span class="lab">Theorem 8.6</span><p>\(\int_0^1x\,J_\nu(j_nx)^2dx=\frac12J_{\nu+1}(j_n)^2\). That is where the "2 over \(J_{\nu+1}^2\)" comes from.</p></div>
<h3>The Problem 16 trick</h3>
<div class="key"><span class="lab">Recognising a disguised Bessel equation</span><p>\(y=x^aJ_\nu(bx^c)\) solves
\[y''-\frac{2a-1}xy'+\Big(b^2c^2x^{2c-2}+\frac{a^2-\nu^2c^2}{x^2}\Big)y=0.\]
Match the \(y'\) coefficient to get \(a\), the power of \(x\) to get \(c\), its coefficient to get \(b\), the \(1/x^2\) term to get \(\nu\). General solution: \(x^a\big(c_1J_\nu(bx^c)+c_2J_{-\nu}(bx^c)\big)\), with \(Y_\nu\) in place of \(J_{-\nu}\) if \(\nu\) is an integer.</p></div>`,
formulas:[["Bessel's eq.","\\(x^2y''+xy'+(x^2-\\nu^2)y=0\\)"],["Recurrence","\\((x^\\nu J_\\nu)'=x^\\nu J_{\\nu-1}\\)"],["Recurrence","\\((x^{-\\nu}J_\\nu)'=-x^{-\\nu}J_{\\nu+1}\\)"],["Three-term","\\(J_{\\nu-1}+J_{\\nu+1}=\\frac{2\\nu}xJ_\\nu\\)"],["\\(J_0'\\)","\\(J_0'=-J_1\\)"],["Coefficient","\\(c_n=\\frac2{J_{\\nu+1}(j_n)^2}\\int_0^1\\xi fJ_\\nu(j_n\\xi)\\)"],["Problem 16","\\(x^aJ_\\nu(bx^c)\\)"]],
examples:[
E("Series","First terms of \\(J_0\\) and \\(J_1\\)",String.raw`<p>Write the first three terms of \(J_0\) and \(J_1\).</p>`,
[String.raw`<p>\(\nu=0\): \(\Gamma(n+1)=n!\), so terms \(\frac{(-1)^n}{(n!)^2}(x/2)^{2n}\).</p>`,String.raw`<p>\(\nu=1\): \(\frac{(-1)^n}{n!(n+1)!}(x/2)^{2n+1}\).</p>`],String.raw`\(J_0=1-\frac{x^2}4+\frac{x^4}{64}-\cdots\), \(J_1=\frac x2-\frac{x^3}{16}+\frac{x^5}{384}-\cdots\)`),
E("Recurrence","\\(J_2\\) from \\(J_0\\) and \\(J_1\\)",String.raw`<p>Express \(J_2\) using \(J_0,J_1\).</p>`,
[String.raw`<p>Three-term recurrence with \(\nu=1\): \(J_0+J_2=\frac2xJ_1\).</p>`],String.raw`\(J_2=\frac2xJ_1-J_0\)`),
E("Integral","Using a recurrence to integrate",String.raw`<p>Find \(\int x^3J_0(x)\,dx\).</p>`,
[String.raw`<p>Write \(x^3J_0=x^2\cdot xJ_0\). Since \((xJ_1)'=xJ_0\), integrate by parts with \(u=x^2\), \(dv=xJ_0dx\), \(v=xJ_1\).</p>`,String.raw`<p>\(=x^3J_1-\int2x^2J_1dx\), and \((x^2J_2)'=x^2J_1\).</p>`],String.raw`\(x^3J_1(x)-2x^2J_2(x)+C\)`),
E("Example 8.3","Fourier–Bessel series of \\(x(1-x)\\)",String.raw`<p>Expand \(f=x(1-x)\) in \(J_1(j_nx)\), \(j_n\) zeros of \(J_1\).</p>`,
[String.raw`<p>\(c_n=\frac2{J_2(j_n)^2}\int_0^1\xi^2(1-\xi)J_1(j_n\xi)d\xi\). Numerically: \(c_1\approx0.4522\), \(c_2\approx-0.0315\), \(c_3\approx0.0320\), \(c_4\approx-0.0077\).</p>`,String.raw`<p>Four terms already match the parabola well, because \(f\) is smooth and \(f(1)=0\).</p>`],String.raw`\(x(1-x)\approx0.452J_1(3.832x)-0.032J_1(7.016x)+0.032J_1(10.17x)-\cdots\)`),
E("Problem 16","Spotting a Bessel equation",String.raw`<p>Solve \(y''-\frac3xy'+9x^4y=0\) (Problem 21).</p>`,
[String.raw`<p>\(2a-1=3\Rightarrow a=2\). \(2c-2=4\Rightarrow c=3\). \(b^2c^2=9\Rightarrow b=1\).</p>`,String.raw`<p>\(a^2-\nu^2c^2=0\Rightarrow4=9\nu^2\Rightarrow\nu=\frac23\).</p>`],String.raw`\(y=c_1x^2J_{2/3}(x^3)+c_2x^2J_{-2/3}(x^3)\)`)],
problems:[
E("Problem 1","",String.raw`<p>Fourier–Bessel coefficients of \(e^{-x}\), \(\nu=0\).</p>`,[String.raw`<p>\(c_n=\frac2{J_1(j_n)^2}\int_0^1\xi e^{-\xi}J_0(j_n\xi)d\xi\), \(j_n\) zeros of \(J_0\).</p>`],String.raw`\(c_1\approx0.985\), \(c_2\approx-0.293\), \(c_3\approx0.354\)`),
E("Problem 2","",String.raw`<p>\(f=x\), \(\nu=2\).</p>`,[String.raw`<p>\(c_n=\frac2{J_3(j_n)^2}\int_0^1\xi^2J_2(j_n\xi)d\xi\), \(j_n\) zeros of \(J_2\) (5.1356, 8.4172, ...).</p>`],String.raw`\(c_1\approx1.674\), \(c_2\approx-0.778\), \(c_3\approx0.828\)`),
E("Problem 3","",String.raw`<p>\(f=x^2e^{-2x}\), \(\nu=1\).</p>`,[],String.raw`\(c_n=\frac2{J_2(j_n)^2}\int_0^1\xi^3e^{-2\xi}J_1(j_n\xi)d\xi\): \(c_1\approx0.220\), \(c_2\approx-0.151\)`),
E("Problem 5","",String.raw`<p>\(f=\sin3x\), \(\nu=4\).</p>`,[],String.raw`\(c_n=\frac2{J_5(j_n)^2}\int_0^1\xi\sin(3\xi)J_4(j_n\xi)d\xi\), \(j_n\) zeros of \(J_4\): \(c_1\approx2.516\)`),
E("Problem 7","",String.raw`<p>Show \(J_{1/2}=\sqrt{\frac2{\pi x}}\sin x\).</p>`,[String.raw`<p>Series with \(\nu=\frac12\): \(\Gamma(n+\frac32)=\frac{(2n+1)!}{2^{2n+1}n!}\sqrt\pi\).</p>`,String.raw`<p>Each term becomes \(\sqrt{\frac2{\pi x}}\frac{(-1)^nx^{2n+1}}{(2n+1)!}\): the sine series.</p>`],String.raw`\(J_{1/2}(x)=\sqrt{2/(\pi x)}\,\sin x\)`),
E("Problem 8","",String.raw`<p>Find \(J_{3/2}\) and \(J_{-3/2}\) in elementary functions.</p>`,[String.raw`<p>Three-term recurrence with \(\nu=\frac12\): \(J_{3/2}=\frac1xJ_{1/2}-J_{-1/2}\).</p>`,String.raw`<p>With \(\nu=-\frac12\): \(J_{-3/2}=-\frac1xJ_{-1/2}-J_{1/2}\).</p>`],String.raw`\(J_{3/2}=\sqrt{\frac2{\pi x}}\big(\frac{\sin x}x-\cos x\big)\), \(J_{-3/2}=-\sqrt{\frac2{\pi x}}\big(\frac{\cos x}x+\sin x\big)\)`),
E("Problem 9","",String.raw`<p>If \(J_0(\alpha)=0\), show \(\int_0^1J_1(\alpha x)dx=\frac1\alpha\).</p>`,[String.raw`<p>\(J_1=-J_0'\), so \(\int_0^\alpha J_1(s)ds=J_0(0)-J_0(\alpha)=1\).</p>`,String.raw`<p>Substitute \(s=\alpha x\).</p>`],String.raw`\(\frac1\alpha\)`),
E("Problem 11","",String.raw`<p>Show \(\int x^nJ_{n-1}dx=x^nJ_n\) and \(\int x^{-n}J_{n+1}dx=-x^{-n}J_n\).</p>`,[String.raw`<p>These are the two derivative recurrences read backwards.</p>`],"Integrate (x^ν J_ν)′ = x^ν J_{ν−1} and (x^{−ν}J_ν)′ = −x^{−ν}J_{ν+1}."),
E("Problem 12","",String.raw`<p>Show \(\int x^nJ_{n-1}(\alpha x)dx=\frac1\alpha x^nJ_n(\alpha x)\).</p>`,[String.raw`<p>Let \(s=\alpha x\): \(\int x^nJ_{n-1}(\alpha x)dx=\frac1{\alpha^{n+1}}\int s^nJ_{n-1}(s)ds=\frac{s^nJ_n(s)}{\alpha^{n+1}}\).</p>`],String.raw`\(\frac1\alpha x^nJ_n(\alpha x)+C\); similarly \(\int x^{-n}J_{n+1}(\alpha x)dx=-\frac1\alpha x^{-n}J_n(\alpha x)+C\)`),
E("Problem 10","",String.raw`<p>Lommel's integral: for \(u=J_0(\alpha x)\), \(v=J_0(\beta x)\), show \((\beta^2-\alpha^2)\int xuv\,dx=x(u'v-v'u)\).</p>`,[String.raw`<p>\(xu''+u'+\alpha^2xu=0\), i.e. \((xu')'=-\alpha^2xu\); same for \(v\) with \(\beta\).</p>`,String.raw`<p>\(v(xu')'-u(xv')'=(\beta^2-\alpha^2)xuv\), and the left side is \(\big[x(u'v-v'u)\big]'\).</p>`],String.raw`\(\int xJ_0(\alpha x)J_0(\beta x)dx=\frac{x[\alpha J_0'(\alpha x)J_0(\beta x)-\beta J_0'(\beta x)J_0(\alpha x)]}{\beta^2-\alpha^2}\); this proves orthogonality when \(\alpha,\beta\) are zeros of \(J_0\)`),
E("Problem 17","",String.raw`<p>\(y''+\frac1{3x}y'+\big(1+\frac7{144x^2}\big)y=0\).</p>`,[String.raw`<p>\(2a-1=-\frac13\Rightarrow a=\frac13\); \(c=1\), \(b=1\); \(\frac19-\nu^2=\frac7{144}\Rightarrow\nu=\frac14\).</p>`],String.raw`\(y=c_1x^{1/3}J_{1/4}(x)+c_2x^{1/3}J_{-1/4}(x)\)`),
E("Problem 18","",String.raw`<p>\(y''+\frac1xy'+\big(4x^2-\frac4{9x^2}\big)y=0\).</p>`,[String.raw`<p>\(a=0\); \(2c-2=2\Rightarrow c=2\), \(4b^2=4\Rightarrow b=1\); \(-4\nu^2=-\frac49\Rightarrow\nu=\frac13\).</p>`],String.raw`\(y=c_1J_{1/3}(x^2)+c_2J_{-1/3}(x^2)\)`),
E("Problem 19","",String.raw`<p>\(y''-\frac5xy'+\big(64x^6+\frac5{x^2}\big)y=0\).</p>`,[String.raw`<p>\(a=3\), \(c=4\), \(16b^2=64\Rightarrow b=2\), \(9-16\nu^2=5\Rightarrow\nu=\frac12\).</p>`],String.raw`\(y=c_1x^3J_{1/2}(2x^4)+c_2x^3J_{-1/2}(2x^4)\)`),
E("Problem 20","",String.raw`<p>\(y''+\frac3xy'+\big(16x^2-\frac5{4x^2}\big)y=0\).</p>`,[String.raw`<p>\(a=-1\), \(c=2\), \(b=2\), \(1-4\nu^2=-\frac54\Rightarrow\nu=\frac34\).</p>`],String.raw`\(y=x^{-1}\big(c_1J_{3/4}(2x^2)+c_2J_{-3/4}(2x^2)\big)\)`),
E("Problem 22","",String.raw`<p>\(y''-\frac7xy'+\big(36x^4+\frac{175}{16x^2}\big)y=0\).</p>`,[String.raw`<p>\(a=4\), \(c=3\), \(9b^2=36\Rightarrow b=2\), \(16-9\nu^2=\frac{175}{16}\Rightarrow\nu=\frac34\).</p>`],String.raw`\(y=x^4\big(c_1J_{3/4}(2x^3)+c_2J_{-3/4}(2x^3)\big)\)`),
E("Problem 23","",String.raw`<p>\(y''+\frac1xy'-\frac1{16x^2}y=0\).</p>`,[String.raw`<p>No \(x^{2c-2}\) term, so \(b=0\) and the trick gives nothing. It is an Euler equation: \(y=x^m\), \(m^2=\frac1{16}\).</p>`],String.raw`\(y=c_1x^{1/4}+c_2x^{-1/4}\)`),
E("Problem 24","",String.raw`<p>\(y''+\frac5xy'+\big(81x^4+\frac7{4x^2}\big)y=0\).</p>`,[String.raw`<p>\(a=-2\), \(c=3\), \(b=3\), \(4-9\nu^2=\frac74\Rightarrow\nu=\frac12\).</p>`],String.raw`\(y=x^{-2}\big(c_1J_{1/2}(3x^3)+c_2J_{-1/2}(3x^3)\big)\)`)],
mistakes:[String.raw`Keeping \(Y_\nu\) in a problem that includes \(r=0\). It is infinite there.`,String.raw`Using \(J_\nu(j_n)^2\) in the denominator: it is \(J_{\nu+1}(j_n)^2\), and \(J_\nu(j_n)=0\).`,String.raw`Dropping the weight \(\xi\) in the coefficient integral.`],
check:[{q:String.raw`\(\frac{d}{dx}J_0(x)=\)`,o:["J₁(x)","−J₁(x)","J₀(x)/x","−J₀(x)"],a:1,why:String.raw`Second recurrence with \(\nu=0\).`},{q:String.raw`Weight function for Fourier–Bessel series?`,o:["1","x","x²","1/x"],a:1,why:String.raw`From \((xy')'\), \(p=x\).`}]
},
"8.3":{pages:"274–289",
idea:String.raw`<p>Every application here is the same recipe: separate variables, recognise Bessel's equation in the \(r\) (or disguised) variable, drop \(Y_0\) because the solution must stay finite, and use the boundary condition to force \(J_0(\cdot)=0\), which picks out the zeros \(j_n\).</p>`,
body:String.raw`
<h3>Vibrating circular drum</h3>
<p>\(z_{tt}=c^2\big(z_{rr}+\frac1rz_r\big)\) on \(0\le r\lt R\), \(z(R,t)=0\), \(z(r,0)=f\), \(z_t(r,0)=g\). With \(z=F(r)T(t)\): \(F''+\frac1rF'+\frac{\omega^2}{c^2}F=0\), so \(F=J_0(\omega r/c)\), and \(J_0(\omega R/c)=0\) gives \(\omega_n=\frac{j_nc}R\).</p>
<div class="key"><span class="lab">Radially symmetric drum</span><p>
\[z=\sum_{n=1}^\infty\Big[a_n\cos\frac{j_nct}R+b_n\sin\frac{j_nct}R\Big]J_0\Big(\frac{j_nr}R\Big)\]
\[a_n=\frac2{J_1(j_n)^2}\int_0^1sf(Rs)J_0(j_ns)ds\]
\[b_n=\frac{2R}{j_ncJ_1(j_n)^2}\int_0^1sg(Rs)J_0(j_ns)ds.\]</p></div>
<p>The \(n\)th mode has \(n-1\) nodal circles at \(r=\frac{j_k}{j_n}R\). Frequencies \(j_nc/R\) are not whole-number multiples of each other, so a drum has no clear pitch.</p>
<div class="w" data-w="drum"></div>
<h3>Heat in an infinite cylinder</h3>
<p>\(u_t=k\big(u_{rr}+\frac1ru_r\big)\), \(u(R,t)=0\), \(u(r,0)=f(r)\). The same separation gives \(T=e^{-k\omega^2t}\), \(F=J_0(\omega r)\), \(\omega=j_n/R\).</p>
<div class="key"><span class="lab">Cylinder</span><p>\[u=\sum a_nJ_0\Big(\frac{j_nr}R\Big)e^{-kj_n^2t/R^2}\]
\[a_n=\frac2{J_1(j_n)^2}\int_0^1sf(Rs)J_0(j_ns)ds.\]</p></div>
<h3>Hanging chain</h3>
<p>A chain of length \(L\) fixed at the top: \(y_{tt}=g\big((L-x)y_x\big)_x\). With \(z=L-x\) and \(u=f(z)\cos(\omega t-\delta)\): \(f''+\frac1zf'+\frac{\omega^2}{gz}f=0\). Problem 16 gives \(f=J_0\big(2\omega\sqrt{z/g}\big)\). The fixed top needs \(J_0\big(2\omega\sqrt{L/g}\big)=0\).</p>
<div class="key"><span class="lab">Frequencies</span><p>\(\omega_n=\frac{j_n}2\sqrt{\frac gL}\); periods \(\frac{4\pi}{j_n}\sqrt{\frac Lg}\).</p></div>
<h3>Critical length of a vertical rod</h3>
<p>Weight \(w\) per length, stiffness \(EI\), clamped at the bottom. With \(u=y'\): \(u''+\frac w{EI}xu=0\), a Problem 16 equation with \(a=\frac12\), \(c=\frac32\), \(\nu=\frac13\). No moment at the top kills the \(J_{1/3}\) term; the clamp \(u(L)=0\) needs \(J_{-1/3}\big(\frac23\sqrt{\frac w{EI}}L^{3/2}\big)=0\).</p>
<div class="key"><span class="lab">Critical length</span><p>\(L_C=\Big(\frac{9j_1^2EI}{4w}\Big)^{1/3}\approx1.9863\Big(\frac{EI}w\Big)^{1/3}\), \(j_1\approx1.8663\) the first zero of \(J_{-1/3}\). Taller than this, the rod stays bent under its own weight.</p></div>`,
formulas:[["Drum freq.","\\(\\omega_n=j_nc/R\\)"],["Drum \\(a_n\\)","\\(\\frac2{J_1(j_n)^2}\\int_0^1sf(Rs)J_0(j_ns)ds\\)"],["Drum \\(b_n\\)","\\(\\frac{2R}{j_ncJ_1(j_n)^2}\\int_0^1sg(Rs)J_0(j_ns)ds\\)"],["Cylinder","\\(\\sum a_nJ_0(j_nr/R)e^{-kj_n^2t/R^2}\\)"],["Chain","\\(\\omega_n=\\frac{j_n}2\\sqrt{g/L}\\)"],["Rod","\\(L_C\\approx1.9863(EI/w)^{1/3}\\)"]],
examples:[
E("8.3.1","Drum: nodal circles",String.raw`<p>Where are the nodal circles of the third mode of a drum of radius \(R\)?</p>`,
[String.raw`<p>Mode 3 is \(J_0(j_3r/R)\). It vanishes when \(j_3r/R=j_1\) or \(j_2\).</p>`,String.raw`<p>\(j_1/j_3=2.4048/8.6537\approx0.278\), \(j_2/j_3=5.5201/8.6537\approx0.638\).</p>`],String.raw`\(r\approx0.278R\) and \(r\approx0.638R\)`),
E("8.3.1 b","Drum: pitch ratios",String.raw`<p>Ratio of the second and third frequencies to the first.</p>`,
[String.raw`<p>\(\omega_n\propto j_n\): \(\frac{5.5201}{2.4048}\), \(\frac{8.6537}{2.4048}\).</p>`],String.raw`about 2.30 and 3.60 (a string would give 2 and 3)`),
E("8.3.2","Cylinder: slowest decay",String.raw`<p>Cylinder of radius 1, \(k=2\). How fast does the first term decay, and how much faster is the second?</p>`,
[String.raw`<p>Rate \(kj_n^2\): \(2(2.4048)^2\approx11.57\), \(2(5.5201)^2\approx60.94\).</p>`],String.raw`\(e^{-11.57t}\) and \(e^{-60.94t}\); after a short time only the first term matters`),
E("8.3.3","Chain period",String.raw`<p>Lowest-mode period of a 1 m chain, \(g=9.81\).</p>`,
[String.raw`<p>\(T_1=\frac{4\pi}{j_1}\sqrt{\frac Lg}=\frac{4\pi}{2.4048}\sqrt{0.1019}\).</p>`],String.raw`about 1.67 s`)],
problems:[
E("Problem 1","",String.raw`<p>Drum, \(R=1\), \(c=2\), \(f=r(1-r)\), \(g=r^2\). Write \(z(r,t)\).</p>`,[String.raw`<p>\(z=\sum[a_n\cos2j_nt+b_n\sin2j_nt]J_0(j_nr)\).</p>`,String.raw`<p>\(a_n=\frac2{J_1(j_n)^2}\int_0^1s^2(1-s)J_0(j_ns)ds\), \(b_n=\frac1{j_nJ_1(j_n)^2}\int_0^1s^3J_0(j_ns)ds\).</p>`],String.raw`\(a_1\approx0.324\), \(a_2\approx-0.209\); \(b_1\approx0.103\), \(b_2\approx-0.084\)`),
E("Problem 3","",String.raw`<p>Drum, \(R=1\), \(c=2\), \(f=r^2(1-r)\), \(g=r+r^2\).</p>`,[],String.raw`\(a_n=\frac2{J_1(j_n)^2}\int_0^1s^3(1-s)J_0(j_ns)ds\), \(b_n=\frac1{j_nJ_1(j_n)^2}\int_0^1(s^2+s^3)J_0(j_ns)ds\)`),
E("Problem 5","",String.raw`<p>Cylinder, \(k=2\), \(R=1\), \(f=1+\cos\pi r\).</p>`,[String.raw`<p>\(u=\sum a_nJ_0(j_nr)e^{-2j_n^2t}\).</p>`],String.raw`\(a_n=\frac2{J_1(j_n)^2}\int_0^1\xi(1+\cos\pi\xi)J_0(j_n\xi)d\xi\): \(a_1\approx1.559\), \(a_2\approx0.535\), \(a_3\approx-0.131\)`),
E("Problem 6","",String.raw`<p>Cylinder, \(k=2\), \(R=1\), \(f=1-r^2\).</p>`,[String.raw`<p>This one has a closed form: \(\int_0^1\xi(1-\xi^2)J_0(j\xi)d\xi=\frac{2J_2(j)}{j^2}\), so \(a_n=\frac{4J_2(j_n)}{j_n^2J_1(j_n)^2}=\frac8{j_n^3J_1(j_n)}\).</p>`],String.raw`\(a_n=\frac8{j_n^3J_1(j_n)}\): \(a_1\approx1.108\), \(a_2\approx-0.140\), \(a_3\approx0.046\)`),
E("Problem 7","",String.raw`<p>Cylinder, \(k=2\), \(R=1\), \(f=r\cos\frac{3\pi r}2\).</p>`,[],String.raw`\(a_n=\frac2{J_1(j_n)^2}\int_0^1\xi^2\cos\frac{3\pi\xi}2J_0(j_n\xi)d\xi\): \(a_1\approx-0.508\), \(a_2\approx1.061\)`),
E("Problem 8","",String.raw`<p>Cylinder, \(k=2\), \(R=1\), \(f=2r^3-r-1\).</p>`,[],String.raw`\(a_1\approx-1.760\), \(a_2\approx0.738\), \(a_3\approx-0.139\)`)],
mistakes:[String.raw`Using the zeros of \(J_1\) for a radially symmetric drum: the mode shape is \(J_0\), so use zeros of \(J_0\).`,String.raw`Forgetting the factor \(R/(j_nc)\) in \(b_n\) (from differentiating \(\sin\) in time).`],
check:[{q:"A drum's second mode has how many nodal circles inside the rim?",o:["0","1","2","3"],a:1,why:String.raw`\(J_0(j_2r/R)\) vanishes once inside, at \(r=j_1R/j_2\).`},
{q:"Frequencies of a radially symmetric drum are…",o:["jₙc/R with jₙ zeros of J₀", "nπc/R", "n c/R", "jₙ²c/R²"],a:0,why:"J₀(ωR/c)=0."},
{q:"In the infinite cylinder, the slowest-decaying mode decays like…",o:["e^{−k j₁² t/R²}", "e^{−kt}", "e^{−j₁t}", "it does not decay"],a:0,why:"The smallest zero gives the smallest rate."}]}
}
});
})();
