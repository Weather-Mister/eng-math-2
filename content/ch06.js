(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(6,{
intro:String.raw`<p>The wave equation \(y_{tt}=c^2y_{xx}\) models a vibrating string, sound in a pipe, or a pile being driven. It has two time derivatives, so you need an initial position \(f\) and an initial velocity \(g\), and the time factor oscillates instead of decaying.</p>`,
map:String.raw`<ul><li>6.1: a string with fixed ends, and a forcing term \(F(x)\).</li><li>6.2: the infinite and half-infinite string (Fourier integrals).</li><li>6.3: d'Alembert's formula, forward and backward waves.</li><li>6.4: a forcing term \(K(x,t)\) on the line.</li><li>6.5: a rectangular membrane.</li></ul>`,
sections:{
"6.1":{pages:"175–186",
idea:String.raw`<p>Same separation as the heat equation, but \(T''+\lambda c^2T=0\) gives \(\cos\) and \(\sin\) in time. Each mode \(\sin\frac{n\pi x}L\) vibrates at its own frequency \(\frac{n\pi c}L\): a string sounds a fundamental and its overtones.</p>`,
body:String.raw`
<div class="def"><span class="lab">Fixed-end string</span><p>\(y_{tt}=c^2y_{xx}\), \(0\lt x\lt L\); \(y(0,t)=y(L,t)=0\); \(y(x,0)=f(x)\), \(y_t(x,0)=g(x)\). Here \(c^2=T/\rho\) (tension over density).</p></div>
<div class="key"><span class="lab">Solution</span><p>
\[y=\sum_{n=1}^\infty\Big[a_n\cos\frac{n\pi ct}L+b_n\sin\frac{n\pi ct}L\Big]\sin\frac{n\pi x}L\]
\[a_n=\frac2L\int_0^Lf\sin\frac{n\pi\xi}L\,d\xi,\qquad b_n=\frac2{n\pi c}\int_0^Lg\sin\frac{n\pi\xi}L\,d\xi.\]</p></div>
<p>\(a_n\) are the sine coefficients of \(f\). \(b_n\) are the sine coefficients of \(g\) divided by the frequency \(\frac{n\pi c}L\) (because differentiating \(\sin\) in time brings that factor out).</p>
<div class="w" data-w="wave"></div>
<p>Larger \(c\) means faster oscillation; it does not change the shape of each mode. Period of the fundamental: \(\frac{2L}c\).</p>
<h3>A forcing term \(F(x)\)</h3>
<div class="key"><span class="lab">\(y_{tt}=c^2y_{xx}+F(x)\)</span><p>Write \(y=Y+\psi(x)\) with \(c^2\psi''=-F\), \(\psi(0)=\psi(L)=0\). Then \(Y\) solves the plain problem with \(Y(x,0)=f-\psi\), \(Y_t(x,0)=g\). The string vibrates about the bent shape \(\psi\) instead of the straight line.</p></div>`,
formulas:[["Solution","\\(\\sum[a_n\\cos\\frac{n\\pi ct}L+b_n\\sin\\frac{n\\pi ct}L]\\sin\\frac{n\\pi x}L\\)"],["\\(a_n\\)","\\(\\frac2L\\int_0^Lf\\sin\\frac{n\\pi\\xi}L\\)"],["\\(b_n\\)","\\(\\frac2{n\\pi c}\\int_0^Lg\\sin\\frac{n\\pi\\xi}L\\)"],["Forcing","\\(c^2\\psi''=-F,\\ \\psi(0)=\\psi(L)=0\\)"]],
examples:[
E("Example 6.1","Plucked and pushed",String.raw`<p>\(c=1\), \(L=\pi\), \(f=x\) on \([0,\frac\pi2]\), \(\pi-x\) on \([\frac\pi2,\pi]\), \(g=x(1+\cos x)\).</p>`,
[String.raw`<p>\(a_n=\frac2\pi\int_0^\pi f\sin n\xi=\frac{4\sin(n\pi/2)}{\pi n^2}\).</p>`,String.raw`<p>\(\frac2\pi\int_0^\pi\xi(1+\cos\xi)\sin n\xi\,d\xi\) is \(\frac32\) for \(n=1\) and \(\frac{2(-1)^n}{n^2-1}\) for \(n\ge2\). Divide by \(n\): \(b_1=\frac32\), \(b_n=\frac{2(-1)^n}{n^2(n^2-1)}\).</p>`],String.raw`\(y=\sum\big[\frac{4\sin(n\pi/2)}{\pi n^2}\cos nt+b_n\sin nt\big]\sin nx\), \(b_1=\frac32\), \(b_n=\frac{2(-1)^n}{n^2(n^2-1)}\)`),
E("6.1.2","Forcing \\(F=x\\)",String.raw`<p>\(y_{tt}=c^2y_{xx}+x\), fixed ends on \([0,L]\). Find \(\psi\).</p>`,
[String.raw`<p>\(c^2\psi''=-x\Rightarrow\psi=-\frac{x^3}{6c^2}+\alpha x+\beta\).</p>`,String.raw`<p>\(\psi(0)=0\Rightarrow\beta=0\); \(\psi(L)=0\Rightarrow\alpha=\frac{L^2}{6c^2}\).</p>`],String.raw`\(\psi=\frac{x(L^2-x^2)}{6c^2}\); then solve for \(Y\) with \(Y(x,0)=f-\psi\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(c=1\), \(L=2\), \(f=0\), \(g=2x\) on \([0,1]\), 0 on \((1,2]\).</p>`,[String.raw`<p>\(a_n=0\). \(b_n=\frac2{n\pi}\int_0^12\xi\sin\frac{n\pi\xi}2d\xi\).</p>`],String.raw`\(y=\sum\frac{8(2\sin\frac{n\pi}2-n\pi\cos\frac{n\pi}2)}{n^3\pi^3}\sin\frac{n\pi t}2\sin\frac{n\pi x}2\)`),
E("Problem 2","",String.raw`<p>\(c=3\), \(L=4\), \(f=2\sin\pi x\), \(g=0\).</p>`,[String.raw`<p>\(f\) is already the \(n=4\) mode: \(\sin\pi x=\sin\frac{4\pi x}4\).</p>`],String.raw`\(y=2\sin(\pi x)\cos(3\pi t)\)`),
E("Problem 3","",String.raw`<p>\(c=2\), \(L=3\), \(f=0\), \(g=x(3-x)\).</p>`,[],String.raw`\(y=\sum\frac{54(1-(-1)^n)}{\pi^4n^4}\sin\frac{2n\pi t}3\sin\frac{n\pi x}3\)`),
E("Problem 4","",String.raw`<p>\(c=3\), \(L=\pi\), \(f=\sin x\), \(g=1\).</p>`,[String.raw`<p>\(a_1=1\), other \(a_n=0\). Sine coefficients of 1 are \(\frac{2(1-(-1)^n)}{n\pi}\); divide by the frequency \(3n\).</p>`],String.raw`\(y=\sin x\cos3t+\sum\frac{2(1-(-1)^n)}{3\pi n^2}\sin(3nt)\sin(nx)\)`),
E("Problem 5","",String.raw`<p>\(c=2\sqrt2\), \(L=2\pi\), \(g=0\), \(f=3x\) on \([0,\pi]\), \(6\pi-3x\) on \((\pi,2\pi]\).</p>`,[],String.raw`\(y=\sum\frac{24\sin(n\pi/2)}{\pi n^2}\sin\frac{nx}2\cos(\sqrt2nt)\)`),
E("Problem 6","",String.raw`<p>\(c=2\), \(L=5\), \(f=0\), \(g=5-x\) on \([4,5]\), 0 before.</p>`,[],String.raw`\(b_n=\frac{5\big(n\pi\cos\frac{4n\pi}5+5\sin\frac{4n\pi}5\big)}{n^3\pi^3}\); \(y=\sum b_n\sin\frac{2n\pi t}5\sin\frac{n\pi x}5\)`),
E("Problem 7","",String.raw`<p>\(c=3\), \(L=2\), \(f=x(x-2)\), \(g=3\) on \([\frac12,1]\), 0 elsewhere.</p>`,[],String.raw`\(a_n=\frac{16((-1)^n-1)}{\pi^3n^3}\), \(b_n=\frac{4(\cos\frac{n\pi}4-\cos\frac{n\pi}2)}{\pi^2n^2}\); \(y=\sum[a_n\cos\frac{3n\pi t}2+b_n\sin\frac{3n\pi t}2]\sin\frac{n\pi x}2\)`),
E("Problem 8","",String.raw`<p>\(c=5\), \(L=\pi\), \(f=\sin2x\), \(g=\pi-x\).</p>`,[String.raw`<p>Sine coefficients of \(\pi-x\): \(\frac2n\). Divide by \(5n\).</p>`],String.raw`\(y=\sin2x\cos10t+\sum\frac2{5n^2}\sin(5nt)\sin(nx)\)`),
E("Problem 9","",String.raw`<p>\(y_{tt}=3y_{xx}+2x\), \(0\lt x\lt2\), fixed ends, \(y(x,0)=y_t(x,0)=0\).</p>`,[String.raw`<p>\(3\psi''=-2x\Rightarrow\psi=\frac{4x-x^3}9\).</p>`,String.raw`<p>\(Y(x,0)=-\psi\): \(a_n=\frac{32(-1)^n}{3\pi^3n^3}\); \(Y_t=0\).</p>`],String.raw`\(y=\frac{4x-x^3}9+\sum\frac{32(-1)^n}{3\pi^3n^3}\cos\frac{\sqrt3n\pi t}2\sin\frac{n\pi x}2\)`),
E("Problem 11","",String.raw`<p>\(y_{tt}=y_{xx}-\cos x\), \(0\lt x\lt2\pi\), fixed ends, \(y(x,0)=0\), \(y_t(x,0)=x\).</p>`,[String.raw`<p>\(\psi''=\cos x\Rightarrow\psi=1-\cos x\).</p>`,String.raw`<p>\(a_n\) from \(-\psi\): \(\frac{8(1-(-1)^n)}{\pi n(n^2-4)}\) (\(a_2=0\)). \(b_n=-\frac{8(-1)^n}{n^2}\).</p>`],String.raw`\(y=1-\cos x+\sum\big[a_n\cos\frac{nt}2-\frac{8(-1)^n}{n^2}\sin\frac{nt}2\big]\sin\frac{nx}2\)`)],
mistakes:[String.raw`Forgetting to divide \(b_n\) by \(\frac{n\pi c}L\).`,String.raw`With a forcing term, expanding \(f\) instead of \(f-\psi\).`],
check:[{q:"Doubling c does what to the motion?",o:["Doubles every frequency","Changes the mode shapes","Halves the amplitude","Nothing"],a:0,why:"Frequencies are nπc/L."}]
},
"6.2":{pages:"186–193",
idea:String.raw`<p>On an infinite or half-infinite string, every \(\omega\gt0\) is allowed, so the sum becomes an integral. Fit \(f\) with the Fourier (or sine) integral, and \(g\) with the same integral divided by \(\omega c\).</p>`,
body:String.raw`
<div class="key"><span class="lab">Whole line</span><p>
\[y=\int_0^\infty\big[(a_\omega\cos\omega x+b_\omega\sin\omega x)\cos\omega ct+(\alpha_\omega\cos\omega x+\beta_\omega\sin\omega x)\sin\omega ct\big]d\omega\]
\(a_\omega,b_\omega\): Fourier integral coefficients of \(f\). \(\alpha_\omega,\beta_\omega\): those of \(g\), divided by \(\omega c\).</p></div>
<div class="key"><span class="lab">Half-line, fixed end \(y(0,t)=0\)</span><p>
\[y=\int_0^\infty\big[A_\omega\cos\omega ct+B_\omega\sin\omega ct\big]\sin\omega x\,d\omega\]
\[A_\omega=\frac2\pi\int_0^\infty f\sin\omega\xi\,d\xi,\qquad B_\omega=\frac2{\pi\omega c}\int_0^\infty g\sin\omega\xi\,d\xi.\]</p></div>
<p>In practice d'Alembert (6.3) is usually quicker for the whole line. The integral form is useful when you want the frequency content.</p>`,
formulas:[["\\(a_\\omega\\)","\\(\\frac1\\pi\\int f\\cos\\omega\\xi\\)"],["\\(\\alpha_\\omega\\)","\\(\\frac1{\\pi\\omega c}\\int g\\cos\\omega\\xi\\)"],["Half-line \\(A_\\omega\\)","\\(\\frac2\\pi\\int_0^\\infty f\\sin\\omega\\xi\\)"]],
examples:[
E("Example 6.2","\\(f=e^{-|x|}\\), at rest",String.raw`<p>Solve on the line with \(f=e^{-|x|}\), \(g=0\).</p>`,
[String.raw`<p>Even: \(a_\omega=\frac2{\pi(1+\omega^2)}\), \(b_\omega=0\).</p>`],String.raw`\(y=\frac2\pi\int_0^\infty\frac{\cos\omega x\cos\omega ct}{1+\omega^2}d\omega\) (which equals \(\frac12(e^{-|x-ct|}+e^{-|x+ct|})\))`),
E("Example 6.4","Half-line",String.raw`<p>Fixed end at 0, \(f=\sin\pi x\) on \([0,1]\), 0 beyond, \(g=0\).</p>`,
[String.raw`<p>\(A_\omega=\frac2\pi\int_0^1\sin\pi\xi\sin\omega\xi\,d\xi=\frac{2\sin\omega}{\pi^2-\omega^2}\).</p>`],String.raw`\(y=\int_0^\infty\frac{2\sin\omega}{\pi^2-\omega^2}\cos(\omega ct)\sin(\omega x)\,d\omega\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(c=12\), \(f=e^{-5|x|}\), \(g=0\).</p>`,[],String.raw`\(y=\frac{10}\pi\int_0^\infty\frac{\cos\omega x\cos12\omega t}{25+\omega^2}d\omega=\frac12\big(e^{-5|x-12t|}+e^{-5|x+12t|}\big)\)`),
E("Problem 2","",String.raw`<p>\(c=8\), \(g=0\), \(f=8-x\) on \([0,8]\), 0 elsewhere.</p>`,[],String.raw`\(a_\omega=\frac{1-\cos8\omega}{\pi\omega^2}\), \(b_\omega=\frac{8\omega-\sin8\omega}{\pi\omega^2}\); \(y=\int_0^\infty(a_\omega\cos\omega x+b_\omega\sin\omega x)\cos8\omega t\,d\omega\)`),
E("Problem 3","",String.raw`<p>\(c=4\), \(f=0\), \(g=\sin x\) on \([-\pi,\pi]\), 0 elsewhere.</p>`,[String.raw`<p>\(g\) odd: \(\frac2\pi\int_0^\pi\sin\xi\sin\omega\xi=\frac{2\sin\pi\omega}{\pi(1-\omega^2)}\). Divide by \(4\omega\).</p>`],String.raw`\(y=\int_0^\infty\frac{\sin\pi\omega}{2\pi\omega(1-\omega^2)}\sin\omega x\sin4\omega t\,d\omega\)`),
E("Problem 4","",String.raw`<p>\(c=1\), \(g=0\), \(f=2-|x|\) for \(|x|\le2\).</p>`,[],String.raw`\(a_\omega=\frac{4\sin^2\omega}{\pi\omega^2}\); \(y=\int_0^\infty\frac{4\sin^2\omega}{\pi\omega^2}\cos\omega x\cos\omega t\,d\omega\)`),
E("Problem 6","",String.raw`<p>\(c=2\), \(f=0\), \(g=1\) on \([0,2]\), \(-1\) on \([-2,0)\), 0 beyond.</p>`,[String.raw`<p>Odd: \(\frac2\pi\int_0^2\sin\omega\xi=\frac{4\sin^2\omega}{\pi\omega}\). Divide by \(2\omega\).</p>`],String.raw`\(y=\int_0^\infty\frac{2\sin^2\omega}{\pi\omega^2}\sin\omega x\sin2\omega t\,d\omega\)`)],
mistakes:[String.raw`Forgetting the \(\frac1{\omega c}\) on the velocity coefficients.`],
check:[{q:"Fixed end at x = 0 on a half-line calls for…",o:["cosine integral","sine integral","full Fourier integral","a Fourier series"],a:1,why:""}]
},
"6.3":{pages:"194–203",
idea:String.raw`<p>On the whole line every solution is a right-moving wave plus a left-moving wave, \(F(x-ct)+G(x+ct)\). Fitting \(f\) and \(g\) gives d'Alembert's formula, no series needed.</p>`,
body:String.raw`
<div class="key"><span class="lab">d'Alembert's formula</span><p>
\[y(x,t)=\frac12\big[f(x-ct)+f(x+ct)\big]+\frac1{2c}\int_{x-ct}^{x+ct}g(\xi)\,d\xi.\]</p></div>
<p>Why: with \(\xi=x-ct\), \(\eta=x+ct\), the wave equation becomes \(Y_{\xi\eta}=0\), so \(Y=F(\xi)+G(\eta)\).</p>
<div class="key"><span class="lab">Forward and backward waves</span><p>
\(y=F(x-ct)+B(x+ct)\) with
\[F(w)=\frac12f(w)-\frac1{2c}\int_0^wg,\qquad B(w)=\frac12f(w)+\frac1{2c}\int_0^wg.\]
Released from rest (\(g=0\)): \(f\) splits into two half-height copies moving apart at speed \(c\).</p></div>
<h3>Characteristics</h3>
<p>The lines \(x-ct=\text{const}\) and \(x+ct=\text{const}\) are the characteristics. \(y(x_0,t_0)\) depends only on initial data in \([x_0-ct_0,\,x_0+ct_0]\) (the interval of dependence). A disturbance at \(x_1\) reaches \(x\) only after time \(|x-x_1|/c\): finite speed, unlike heat.</p>
<h3>Half-line by reflection</h3>
<p>For \(y(0,t)=0\) on \(x\ge0\), extend \(f\) and \(g\) as odd functions and use d'Alembert. A pulse hitting the fixed end comes back upside down.</p>`,
formulas:[["d'Alembert","\\(\\frac12[f(x-ct)+f(x+ct)]+\\frac1{2c}\\int_{x-ct}^{x+ct}g\\)"],["Forward wave","\\(F(w)=\\frac12f(w)-\\frac1{2c}\\int_0^wg\\)"],["Backward wave","\\(B(w)=\\frac12f(w)+\\frac1{2c}\\int_0^wg\\)"]],
examples:[
E("Example 6.5","d'Alembert",String.raw`<p>\(c=2\), \(f=e^{-|x|}\), \(g=\cos4x\).</p>`,
[String.raw`<p>\(\frac12[e^{-|x-2t|}+e^{-|x+2t|}]\).</p>`,String.raw`<p>\(\frac14\int_{x-2t}^{x+2t}\cos4\xi\,d\xi=\frac1{16}[\sin(4x+8t)-\sin(4x-8t)]=\frac18\cos4x\sin8t\).</p>`],String.raw`\(y=\frac12\big[e^{-|x-2t|}+e^{-|x+2t|}\big]+\frac18\cos4x\sin8t\)`),
E("Example 6.6","Pulse from rest",String.raw`<p>\(c=1\), \(g=0\), \(f=x\cos3x\) on \([-\pi,\pi]\), 0 outside. Describe \(y\).</p>`,
[String.raw`<p>\(y=\frac12f(x-t)+\frac12f(x+t)\).</p>`,String.raw`<p>For \(t\gt\pi\) the two halves no longer overlap: one is centred at \(x=t\), the other at \(x=-t\).</p>`],"Two half-height copies of f, moving right and left at speed 1.")],
problems:[
E("Problem 1","",String.raw`<p>\(c=1\), \(f=x^2\), \(g=-x\).</p>`,[String.raw`<p>\(\frac12[(x-t)^2+(x+t)^2]=x^2+t^2\). \(\frac12\int_{x-t}^{x+t}(-\xi)d\xi=-xt\).</p>`],String.raw`\(y=x^2+t^2-xt\)`),
E("Problem 2","",String.raw`<p>\(c=4\), \(f=x^2-2x\), \(g=\cos x\).</p>`,[],String.raw`\(y=x^2-2x+16t^2+\frac14\cos x\sin4t\)`),
E("Problem 3","",String.raw`<p>\(c=7\), \(f=\cos\pi x\), \(g=1-x^2\).</p>`,[String.raw`<p>\(\frac1{14}\int_{x-7t}^{x+7t}(1-\xi^2)d\xi=t-x^2t-\frac{49}3t^3\).</p>`],String.raw`\(y=\cos\pi x\cos7\pi t+t-x^2t-\frac{49}3t^3\)`),
E("Problem 4","",String.raw`<p>\(c=5\), \(f=\sin2x\), \(g=x^3\).</p>`,[],String.raw`\(y=\sin2x\cos10t+x^3t+25xt^3\)`),
E("Problem 5","",String.raw`<p>\(c=14\), \(f=e^x\), \(g=x\).</p>`,[],String.raw`\(y=e^x\cosh14t+xt\)`),
E("Problem 6","",String.raw`<p>\(c=12\), \(f=-5x+x^2\), \(g=3\).</p>`,[],String.raw`\(y=x^2-5x+144t^2+3t\)`),
E("Problem 8","",String.raw`<p>\(c=9\), \(f=1-\cos x\), \(g=e^{-x}\sin x\).</p>`,[String.raw`<p>\(\int e^{-\xi}\sin\xi\,d\xi=-\frac12e^{-\xi}(\sin\xi+\cos\xi)\).</p>`],String.raw`\(y=1-\cos x\cos9t+\frac1{36}\Big[e^{-(x-9t)}(\sin(x-9t)+\cos(x-9t))-e^{-(x+9t)}(\sin(x+9t)+\cos(x+9t))\Big]\)`),
E("Problem 9","",String.raw`<p>\(c=1\), \(g=0\): compare \(f=\sin x\) with \(f=\sin x+\epsilon\).</p>`,[String.raw`<p>Solutions \(\sin x\cos t\) and \(\sin x\cos t+\epsilon\).</p>`],String.raw`They differ by exactly \(\epsilon\) everywhere: small changes in data give small changes in the solution.`)],
mistakes:[String.raw`Writing \(\frac1c\) instead of \(\frac1{2c}\) in front of the integral.`,String.raw`Forgetting that the \(f\) part has a \(\frac12\) on each term.`],
check:[{q:"y(x₀, t₀) depends on initial data on…",o:["the whole line","[x₀−ct₀, x₀+ct₀]","[0, x₀]","only x₀"],a:1,why:""}]
},
"6.4":{pages:"203–207",
idea:String.raw`<p>A forcing term \(K(x,t)\) on the whole line adds the integral of \(K\) over the characteristic triangle below the point \((x,t)\), divided by \(2c\). Green's theorem on that triangle gives the formula.</p>`,
body:String.raw`
<div class="key"><span class="lab">Forced d'Alembert</span><p>
\[y=\frac12[f(x-ct)+f(x+ct)]+\frac1{2c}\int_{x-ct}^{x+ct}g\,d\xi+\frac1{2c}\int_0^t\!\!\int_{x-c(t-T)}^{x+c(t-T)}K(X,T)\,dX\,dT.\]</p></div>
<p>The double integral is over the triangle with apex \((x,t)\) and base \([x-ct,x+ct]\) on the \(x\)-axis. Integrate in \(X\) first (limits depend on \(T\)), then in \(T\).</p>`,
formulas:[["Source term","\\(\\frac1{2c}\\int_0^t\\int_{x-c(t-T)}^{x+c(t-T)}K\\,dX\\,dT\\)"]],
examples:[
E("Example 6.7","\\(K=x^2t^2\\)",String.raw`<p>\(y_{tt}=4y_{xx}+x^2t^2\), \(f\) a triangle of height 1 on \([-1,1]\), \(g=0\).</p>`,
[String.raw`<p>\(c=2\). Inner: \(\int_{x-2(t-T)}^{x+2(t-T)}X^2dX\).</p>`,String.raw`<p>Multiply by \(T^2\), integrate \(T\) from 0 to \(t\), divide by 4: \(\frac{t^4x^2}{12}+\frac{t^6}{45}\).</p>`],String.raw`\(y=\frac12[f(x-2t)+f(x+2t)]+\frac{x^2t^4}{12}+\frac{t^6}{45}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(c=4\), \(f=x\), \(g=e^{-x}\), \(K=x+t\).</p>`,[String.raw`<p>Source: \(\frac18\int_0^t8(t-T)(x+T)dT=\frac{xt^2}2+\frac{t^3}6\).</p>`],String.raw`\(y=x+\frac14e^{-x}\sinh4t+\frac{xt^2}2+\frac{t^3}6\)`),
E("Problem 2","",String.raw`<p>\(c=2\), \(f=\sin x\), \(g=2x\), \(K=2xt\).</p>`,[],String.raw`\(y=\sin x\cos2t+2xt+\frac{xt^3}3\)`),
E("Problem 3","",String.raw`<p>\(c=8\), \(f=x^2-x\), \(g=\cos2x\), \(K=xt^2\).</p>`,[],String.raw`\(y=x^2-x+64t^2+\frac1{16}\cos2x\sin16t+\frac{xt^4}{12}\)`),
E("Problem 6","",String.raw`<p>\(c=7\), \(f=1+x\), \(g=0\), \(K=x-\cos t\).</p>`,[String.raw`<p>Source: \(\frac{xt^2}2+\cos t-1\).</p>`],String.raw`\(y=x+\cos t+\frac{xt^2}2\)`)],
mistakes:[String.raw`Using \(\int_0^t\int_{x-ct}^{x+ct}\) (a rectangle) instead of the shrinking triangle.`],
check:[{q:String.raw`Region of the source integral for \(y(x,t)\)?`,o:["A rectangle","The characteristic triangle below (x,t)","The whole half-plane","The line t = 0"],a:1,why:""}]
},
"6.5":{pages:"207–210",
idea:String.raw`<p>A rectangular membrane separates into \(X(x)Y(y)T(t)\) like the 2D heat problem, but \(T\) oscillates. The frequencies \(c\pi\sqrt{n^2/L^2+m^2/K^2}\) are not multiples of one base frequency.</p>`,
body:String.raw`
<div class="def"><span class="lab">Problem</span><p>\(z_{tt}=c^2(z_{xx}+z_{yy})\) on \(0\le x\le L\), \(0\le y\le K\), edges fixed, \(z(x,y,0)=f\), \(z_t(x,y,0)=g\).</p></div>
<div class="key"><span class="lab">Solution</span><p>
\[z=\sum_{n,m}\big[a_{nm}\cos\omega_{nm}t+b_{nm}\sin\omega_{nm}t\big]\sin\frac{n\pi x}L\sin\frac{m\pi y}K,\quad\omega_{nm}=c\pi\sqrt{\tfrac{n^2}{L^2}+\tfrac{m^2}{K^2}}\]
\[a_{nm}=\frac4{LK}\iint f\sin\frac{n\pi\xi}L\sin\frac{m\pi\eta}K,\qquad b_{nm}=\frac1{\omega_{nm}}\cdot\frac4{LK}\iint g\sin\frac{n\pi\xi}L\sin\frac{m\pi\eta}K.\]</p></div>
<p>On a square, different \((n,m)\) can share a frequency, e.g. \((1,2)\) and \((2,1)\): their combinations give the varied nodal patterns (Chladni figures).</p>`,
formulas:[["Frequency","\\(\\omega_{nm}=c\\pi\\sqrt{n^2/L^2+m^2/K^2}\\)"],["\\(a_{nm}\\)","\\(\\frac4{LK}\\iint f\\sin\\sin\\)"],["\\(b_{nm}\\)","\\(\\frac1{\\omega_{nm}}\\frac4{LK}\\iint g\\sin\\sin\\)"]],
examples:[
E("Example 6.8","Product data",String.raw`<p>Membrane released from rest (\(g=0\)) with \(f=p(x)q(y)\). Find \(a_{nm}\).</p>`,
[String.raw`<p>\(a_{nm}=\Big(\frac2L\int_0^Lp\sin\frac{n\pi\xi}L\Big)\Big(\frac2K\int_0^Kq\sin\frac{m\pi\eta}K\Big)\).</p>`],String.raw`\(z=\sum a_{nm}\cos(\omega_{nm}t)\sin\frac{n\pi x}L\sin\frac{m\pi y}K\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(c=1\), \(L=K=2\pi\), \(f=x^2y\), \(g=0\).</p>`,[String.raw`<p>\(\omega_{nm}=\frac12\sqrt{n^2+m^2}\).</p>`],String.raw`\(a_{nm}=\frac{32(-1)^m\big[(-1)^n(\pi^2n^2-2)+2\big]}{\pi mn^3}\); \(z=\sum a_{nm}\cos\frac{\sqrt{n^2+m^2}t}2\sin\frac{nx}2\sin\frac{my}2\)`),
E("Problem 5","",String.raw`<p>\(c=3\), \(L=K=\pi\), \(f=0\), \(g=xy\).</p>`,[String.raw`<p>\(\frac4{\pi^2}\iint xy\sin nx\sin my=\frac{4(-1)^{n+m}}{nm}\). \(\omega=3\sqrt{n^2+m^2}\).</p>`],String.raw`\(z=\sum\frac{4(-1)^{n+m}}{3nm\sqrt{n^2+m^2}}\sin(3\sqrt{n^2+m^2}\,t)\sin nx\sin my\)`),
E("Problem 6","",String.raw`<p>\(c=2\), \(L=K=2\pi\), \(f=0\), \(g=1\).</p>`,[String.raw`<p>\(\frac{4}{4\pi^2}\iint\sin\frac{n\xi}2\sin\frac{m\eta}2=\frac{16}{\pi^2nm}\) for \(n,m\) both odd. \(\omega=\sqrt{n^2+m^2}\).</p>`],String.raw`\(z=\sum_{n,m\text{ odd}}\frac{16}{\pi^2nm\sqrt{n^2+m^2}}\sin(\sqrt{n^2+m^2}\,t)\sin\frac{nx}2\sin\frac{my}2\)`)],
mistakes:[String.raw`Dividing \(b_{nm}\) by \(n\pi c/L\) (the 1D frequency) instead of \(\omega_{nm}\).`],
check:[{q:"On a square membrane, modes (1,2) and (2,1) have…",o:["the same frequency","frequencies in ratio 2:1","no motion","different shapes and frequencies"],a:0,why:"ω depends on n²+m²."}]}
}
});
})();
