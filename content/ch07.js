(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(7,{
intro:String.raw`<p>Laplace's equation \(\nabla^2u=u_{xx}+u_{yy}=0\) is the heat or wave equation once nothing changes in time: steady temperature, electrostatic potential, groundwater pressure. There is no initial condition, only boundary data. Solutions are called harmonic.</p>`,
map:String.raw`<ul><li>7.1: rectangle (one nonzero side at a time, \(\sinh\) in the other direction).</li><li>7.2–7.3: disk (Fourier series in \(\theta\) times \(r^n\); Poisson's integral).</li><li>7.4: half-plane and quarter-plane.</li><li>7.5: a box.</li><li>7.6: Neumann problems (normal derivative given).</li><li>7.7: Poisson's equation \(\nabla^2u=P\).</li></ul>`,
sections:{
"7.1":{pages:"212–216",
idea:String.raw`<p>Separate \(u=X(x)Y(y)\): \(X''+\lambda X=0\) and \(Y''-\lambda Y=0\). The sides where \(u=0\) give sines in one direction, and the other direction gets \(\sinh\). If more than one side is nonzero, solve one side at a time and add.</p>`,
body:String.raw`
<div class="def"><span class="lab">Dirichlet problem</span><p>Find \(u\) harmonic in \(0\lt x\lt L\), \(0\lt y\lt K\) with given values on the four sides.</p></div>
<div class="key"><span class="lab">Data \(f(x)\) on the top \(y=K\), zero elsewhere</span><p>
\[u=\sum_{n=1}^\infty c_n\sin\frac{n\pi x}L\,\frac{\sinh(n\pi y/L)}{\sinh(n\pi K/L)}\]
\[c_n=\frac2L\int_0^Lf\sin\frac{n\pi\xi}Ld\xi.\]</p></div>
<p>Dividing by \(\sinh(n\pi K/L)\) makes the \(\sinh\) factor equal 1 on the top, so \(c_n\) are just the sine coefficients of \(f\).</p>
<div class="note"><span class="lab">Other sides, same pattern</span><ul>
<li>Bottom \(y=0\): replace \(\sinh(n\pi y/L)\) by \(\sinh(n\pi(K-y)/L)\).</li>
<li>Right \(x=L\), data \(g(y)\): \(\sin\frac{n\pi y}K\frac{\sinh(n\pi x/K)}{\sinh(n\pi L/K)}\).</li>
<li>Left \(x=0\): \(\sinh(n\pi(L-x)/K)\).</li></ul></div>
<p>Four nonzero sides: four problems, add the four solutions. Each is zero on three sides, so the sum takes the right value on every side.</p>
<p>Steady heat: \(u_t=k\nabla^2u\) with \(u_t=0\) is Laplace's equation, so the long-time temperature of a plate solves a Dirichlet problem.</p>`,
formulas:[["Top side","\\(\\sum c_n\\sin\\frac{n\\pi x}L\\frac{\\sinh(n\\pi y/L)}{\\sinh(n\\pi K/L)}\\)"],["Bottom side","\\(\\sinh(n\\pi(K-y)/L)\\)"],["Right side","\\(\\sin\\frac{n\\pi y}K\\frac{\\sinh(n\\pi x/K)}{\\sinh(n\\pi L/K)}\\)"]],
examples:[
E("7.1","Square with a parabola on top",String.raw`<p>\(L=K=\pi\), \(u(x,\pi)=x(\pi-x)\), zero on other sides.</p>`,
[String.raw`<p>\(c_n=\frac2\pi\int_0^\pi\xi(\pi-\xi)\sin n\xi=\frac{4(1-(-1)^n)}{\pi n^3}\).</p>`],String.raw`\(u=\sum\frac{4(1-(-1)^n)}{\pi n^3}\sin nx\frac{\sinh ny}{\sinh n\pi}\)`),
E("Split","Two nonzero sides",String.raw`<p>\(L=K=\pi\): \(u(0,y)=\sin y\), \(u(x,0)=x(\pi-x)\), zero on the right and top (Problem 4).</p>`,
[String.raw`<p>Left side: \(\sin y\) is already one mode: \(u_1=\sin y\frac{\sinh(\pi-x)}{\sinh\pi}\).</p>`,String.raw`<p>Bottom: \(u_2=\sum\frac{4(1-(-1)^n)}{\pi n^3}\sin nx\frac{\sinh n(\pi-y)}{\sinh n\pi}\).</p>`],String.raw`\(u=u_1+u_2\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(0\lt x\lt1\), \(0\lt y\lt\pi\); \(u(x,0)=\sin\pi x\), zero on the other sides.</p>`,[String.raw`<p>One mode, on the bottom.</p>`],String.raw`\(u=\sin\pi x\,\frac{\sinh\pi(\pi-y)}{\sinh\pi^2}\)`),
E("Problem 2","",String.raw`<p>\(0\lt x\lt3\), \(0\lt y\lt2\); \(u(3,y)=y(2-y)\), zero elsewhere.</p>`,[String.raw`<p>Sine coefficients of \(y(2-y)\) on \([0,2]\): \(\frac{16(1-(-1)^n)}{n^3\pi^3}\).</p>`],String.raw`\(u=\sum\frac{16(1-(-1)^n)}{n^3\pi^3}\sin\frac{n\pi y}2\frac{\sinh(n\pi x/2)}{\sinh(3n\pi/2)}\)`),
E("Problem 3","",String.raw`<p>\(0\lt x\lt1\), \(0\lt y\lt4\); \(u(x,4)=x\cos\frac{\pi x}2\), zero elsewhere.</p>`,[String.raw`<p>Coefficients as in Example 5.1: \(\frac{32(-1)^{n+1}n}{\pi^2(4n^2-1)^2}\).</p>`],String.raw`\(u=\sum\frac{32(-1)^{n+1}n}{\pi^2(4n^2-1)^2}\sin n\pi x\frac{\sinh n\pi y}{\sinh4n\pi}\)`),
E("Problem 5","",String.raw`<p>\(0\lt x\lt2\), \(0\lt y\lt\pi\); \(u(2,y)=\sin y\), \(u(x,\pi)=x\sin\pi x\), zero on the other two.</p>`,[String.raw`<p>Right: \(\sin y\frac{\sinh x}{\sinh2}\).</p>`,String.raw`<p>Top: sine coefficients of \(x\sin\pi x\) on \([0,2]\): \(c_2=1\), \(c_n=\frac{16n((-1)^n-1)}{\pi^2(n^2-4)^2}\) otherwise.</p>`],String.raw`\(u=\sin y\frac{\sinh x}{\sinh2}+\sum c_n\sin\frac{n\pi x}2\frac{\sinh(n\pi y/2)}{\sinh(n\pi^2/2)}\)`),
E("Problem 8","",String.raw`<p>Plate \(0\le x\le a\), \(0\le y\le b\); top at \(x(x-a)^2\), other sides at 0.</p>`,[],String.raw`\(c_n=\frac{4a^3(2+(-1)^n)}{n^3\pi^3}\); \(u=\sum c_n\sin\frac{n\pi x}a\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)}\)`),
E("Problem 9","",String.raw`<p>\(0\le x\le4\), \(0\le y\le1\); left side \(\sin\pi y\), right side \(y(1-y)\), top and bottom 0.</p>`,[],String.raw`\(u=\sin\pi y\frac{\sinh\pi(4-x)}{\sinh4\pi}+\sum\frac{4(1-(-1)^n)}{n^3\pi^3}\sin n\pi y\frac{\sinh n\pi x}{\sinh4n\pi}\)`),
E("Problem 6","Mixed conditions",String.raw`<p>\(\nabla^2u=0\) on \(0\lt x\lt a\), \(0\lt y\lt b\): \(u(x,0)=0\), \(u_y(x,b)=0\), \(u(0,y)=0\), \(u(a,y)=g(y)\).</p>`,[String.raw`<p>\(Y(0)=0\), \(Y'(b)=0\): \(Y=\sin\frac{(2n-1)\pi y}{2b}\).</p>`,String.raw`<p>\(X(0)=0\): \(X=\sinh\frac{(2n-1)\pi x}{2b}\). Match at \(x=a\).</p>`],String.raw`\(u=\sum c_n\sin\frac{(2n-1)\pi y}{2b}\frac{\sinh((2n-1)\pi x/2b)}{\sinh((2n-1)\pi a/2b)}\), \(c_n=\frac2b\int_0^bg\sin\frac{(2n-1)\pi\eta}{2b}d\eta\)`),
E("Problem 7","Insulated side",String.raw`<p>\(u(x,0)=0\), \(u(x,b)=f(x)\), \(u(0,y)=0\), \(u_x(a,y)=0\).</p>`,[String.raw`<p>\(X(0)=0\), \(X'(a)=0\): \(X=\sin\frac{(2n-1)\pi x}{2a}\); \(Y=\sinh\frac{(2n-1)\pi y}{2a}\).</p>`],String.raw`\(u=\sum c_n\sin\frac{(2n-1)\pi x}{2a}\frac{\sinh((2n-1)\pi y/2a)}{\sinh((2n-1)\pi b/2a)}\), \(c_n=\frac2a\int_0^af\sin\frac{(2n-1)\pi\xi}{2a}d\xi\)`)],
mistakes:[String.raw`Using sines in the direction where data is nonzero. The sines go along the side that carries the data.`,String.raw`Forgetting to divide by \(\sinh(n\pi K/L)\).`],
check:[{q:String.raw`Data only on the side \(x=0\). Which factor in \(x\)?`,o:["sinh(nπx/K)","sinh(nπ(L−x)/K)","sin(nπx/L)","e^{−nπx}"],a:1,why:"It must vanish at x = L."},
{q:"Four nonzero sides: you…",o:["solve four one-side problems and add", "use one double series", "cannot solve it", "average the data"],a:0,why:""},
{q:"Dividing by sinh(nπK/L) in the top-side solution makes…",o:["the sinh factor equal 1 on the top", "the series converge faster", "u vanish on top", "the answer complex"],a:0,why:""}]
},
"7.2":{pages:"217–220",
idea:String.raw`<p>In polar coordinates the harmonic building blocks are \(1\), \(r^n\cos n\theta\), \(r^n\sin n\theta\). On the circle \(r=R\) they become a Fourier series, so expand the boundary data and attach \((r/R)^n\).</p>`,
body:String.raw`
<div class="def"><span class="lab">Laplacian in polar form</span><p>\(U_{rr}+\frac1rU_r+\frac1{r^2}U_{\theta\theta}=0\), \(0\le r\lt R\), boundary \(U(R,\theta)=f(\theta)\).</p></div>
<div class="key"><span class="lab">Disk solution</span><p>
\[U(r,\theta)=\frac{a_0}2+\sum_{n=1}^\infty\Big(\frac rR\Big)^n\big(a_n\cos n\theta+b_n\sin n\theta\big),\]
where \(a_n,b_n\) are the Fourier coefficients of \(f\) on \([-\pi,\pi]\).</p></div>
<p>The \(r^{-n}\) and \(\ln r\) solutions are dropped because they blow up at the centre. The centre value is \(\frac{a_0}2\), the average of \(f\) (mean value property).</p>
<div class="w" data-w="diskheat"></div>
<div class="note"><span class="lab">Data given in \(x,y\)</span><p>Put \(x=R\cos\theta\), \(y=R\sin\theta\), expand, solve, then convert back using \(r^n\cos n\theta=\Re(x+iy)^n\). If the data is already a harmonic polynomial (like \(x-y\), \(x^2-y^2\), \(xy\)), it is the answer.</p></div>`,
formulas:[["Disk","\\(\\frac{a_0}2+\\sum(r/R)^n(a_n\\cos n\\theta+b_n\\sin n\\theta)\\)"],["Centre value","\\(\\frac1{2\\pi}\\int_{-\\pi}^\\pi f\\)"],["Harmonic","\\(r^n\\cos n\\theta=\\Re(x+iy)^n\\)"]],
examples:[
E("Example 7.1","\\(f=\\theta^2\\), \\(R=4\\)",String.raw`<p>Solve with \(U(4,\theta)=\theta^2\).</p>`,
[String.raw`<p>Even: \(\frac{a_0}2=\frac{\pi^2}3\), \(a_n=\frac{4(-1)^n}{n^2}\), \(b_n=0\).</p>`],String.raw`\(U=\frac{\pi^2}3+\sum\frac{4(-1)^n}{n^2}\big(\frac r4\big)^n\cos n\theta\)`),
E("Example 7.2","\\(x^2y^2\\) on \\(r=3\\)",String.raw`<p>\(u=x^2y^2\) on \(x^2+y^2=9\).</p>`,
[String.raw`<p>\(f=81\cos^2\theta\sin^2\theta=\frac{81}8(1-\cos4\theta)\).</p>`,String.raw`<p>\(U=\frac{81}8-\frac{81}8\big(\frac r3\big)^4\cos4\theta=\frac{81}8-\frac18r^4\cos4\theta\).</p>`,String.raw`<p>\(r^4\cos4\theta=\Re(x+iy)^4=x^4-6x^2y^2+y^4\).</p>`],String.raw`\(u=\frac{81}8-\frac18(x^4-6x^2y^2+y^4)\)`)],
problems:[
E("Problem 2","",String.raw`<p>\(R=3\), \(f=8\cos4\theta\).</p>`,[],String.raw`\(U=8\big(\frac r3\big)^4\cos4\theta\)`),
E("Problem 3","",String.raw`<p>\(R=2\), \(f=\theta^2-\theta\).</p>`,[String.raw`<p>From \(\theta^2\): \(\frac{\pi^2}3\), \(\frac{4(-1)^n}{n^2}\). From \(-\theta\): \(b_n=\frac{2(-1)^n}n\).</p>`],String.raw`\(U=\frac{\pi^2}3+\sum\big(\frac r2\big)^n\Big[\frac{4(-1)^n}{n^2}\cos n\theta+\frac{2(-1)^n}n\sin n\theta\Big]\)`),
E("Problem 4","",String.raw`<p>\(R=5\), \(f=\theta\cos\theta\).</p>`,[String.raw`<p>Odd: only sines. \(b_1=-\frac12\), \(b_n=\frac{2(-1)^nn}{n^2-1}\) for \(n\ge2\).</p>`],String.raw`\(U=-\frac r{10}\sin\theta+\sum_{n\ge2}\frac{2(-1)^nn}{n^2-1}\big(\frac r5\big)^n\sin n\theta\)`),
E("Problem 5","",String.raw`<p>\(R=4\), \(f=e^{-\theta}\).</p>`,[],String.raw`\(U=\frac{\sinh\pi}\pi+\frac{2\sinh\pi}\pi\sum\frac{(-1)^n}{n^2+1}\big(\frac r4\big)^n(\cos n\theta+n\sin n\theta)\)`),
E("Problem 6","",String.raw`<p>\(R=1\), \(f=\sin^2\theta\).</p>`,[String.raw`<p>\(\sin^2\theta=\frac12-\frac12\cos2\theta\).</p>`],String.raw`\(U=\frac12-\frac12r^2\cos2\theta=\frac12-\frac12(x^2-y^2)\)`),
E("Problem 7","",String.raw`<p>\(R=8\), \(f=1-\theta^2\).</p>`,[],String.raw`\(U=1-\frac{\pi^2}3-\sum\frac{4(-1)^n}{n^2}\big(\frac r8\big)^n\cos n\theta\)`),
E("Problem 9","",String.raw`<p>\(u=x^2\) on \(x^2+y^2=16\).</p>`,[String.raw`<p>\(16\cos^2\theta=8+8\cos2\theta\). So \(U=8+8\frac{r^2}{16}\cos2\theta\).</p>`],String.raw`\(u=8+\frac12(x^2-y^2)\)`),
E("Problem 10","",String.raw`<p>\(u=x-y\) on \(x^2+y^2=9\).</p>`,[String.raw`<p>\(x-y\) is already harmonic.</p>`],String.raw`\(u=x-y\)`),
E("Problem 12","",String.raw`<p>\(u=xy\) on \(x^2+y^2=25\).</p>`,[],String.raw`\(u=xy\) (harmonic already)`),
E("Problem 1","",String.raw`<p>\(R=3\), \(f=1\).</p>`,[],String.raw`\(U=1\)`),
E("Problem 8","",String.raw`<p>\(R=4\), \(f=\theta e^{2\theta}\).</p>`,[String.raw`<p>Fourier coefficients by parts twice (or software); then attach \((r/4)^n\).</p>`],String.raw`\(U=\frac{a_0}2+\sum\big(\frac r4\big)^n(a_n\cos n\theta+b_n\sin n\theta)\), \(a_n=\frac1\pi\int_{-\pi}^\pi\xi e^{2\xi}\cos n\xi\,d\xi\), \(b_n=\frac1\pi\int_{-\pi}^\pi\xi e^{2\xi}\sin n\xi\,d\xi\)`),
E("Problem 11","",String.raw`<p>\(u=x^2-y^2\) on \(x^2+y^2=4\).</p>`,[],String.raw`\(u=x^2-y^2\) (already harmonic)`)],
mistakes:[String.raw`Writing \(r^n\) instead of \((r/R)^n\).`,String.raw`Keeping \(r^{-n}\) terms inside the disk.`],
check:[{q:"Temperature at the centre of a disk equals…",o:["the average of the boundary values","the maximum on the boundary","0","f(0)"],a:0,why:"Mean value property."},
{q:"Disk solution terms are…",o:["(r/R)ⁿ(aₙ cos nθ + bₙ sin nθ)", "rⁿ⁻¹ cos nθ", "e^{−nr}", "ln r"],a:0,why:""},
{q:"u = x² − y² on a circle. The harmonic extension is…",o:["x² − y² itself", "(x² − y²)/R²", "0", "x² + y²"],a:0,why:"It is already harmonic."}]
},
"7.3":{pages:"220–222",
idea:String.raw`<p>The disk series can be summed in closed form. The result writes \(U\) as a weighted average of the boundary data, with the weight (Poisson kernel) concentrated near the boundary point closest to \((r,\theta)\).</p>`,
body:String.raw`
<p>Using \(1+2\sum r^n\cos n\xi=\Re\frac{1+re^{i\xi}}{1-re^{i\xi}}=\frac{1-r^2}{1+r^2-2r\cos\xi}\):</p>
<div class="key"><span class="lab">Poisson's integral formula</span><p>
\[U(r,\theta)=\frac1{2\pi}\int_{-\pi}^\pi\frac{R^2-r^2}{R^2+r^2-2rR\cos(\xi-\theta)}f(\xi)\,d\xi.\]</p></div>
<p>At \(r=0\) the kernel is 1, giving the average of \(f\). This is the same formula as Chapter 23's Poisson formula for a disk in the complex plane.</p>
<p>The integral form is easier to evaluate numerically than the series, especially near the boundary where the series converges slowly.</p>`,
formulas:[["Poisson","\\(\\frac1{2\\pi}\\int\\frac{R^2-r^2}{R^2+r^2-2rR\\cos(\\xi-\\theta)}f\\,d\\xi\\)"]],
examples:[
E("Example 7.3","Integral form",String.raw`<p>Write the solution of Example 7.1 (\(R=4\), \(f=\theta^2\)) as an integral.</p>`,
[String.raw`<p>\(R^2=16\).</p>`],String.raw`\(U=\frac{16-r^2}{2\pi}\int_{-\pi}^\pi\frac{\xi^2}{16+r^2-8r\cos(\xi-\theta)}d\xi\)`),
E("Check","Constant data",String.raw`<p>Show the Poisson formula gives \(U=1\) when \(f=1\).</p>`,
[String.raw`<p>The kernel is \(1+2\sum r^n\cos n\xi\) (with \(R=1\)); integrating over \([-\pi,\pi]\) kills every cosine and leaves \(2\pi\).</p>`],String.raw`\(\frac1{2\pi}\cdot2\pi=1\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(R=1\), \(f=\theta\). Integral formula and \(U(\frac12,\pi)\).</p>`,[String.raw`<p>\(U=\frac{1-r^2}{2\pi}\int\frac{\xi\,d\xi}{1+r^2-2r\cos(\xi-\theta)}\). At \(\theta=\pi\): the series \(\sum\frac{2(-1)^{n+1}}nr^n\sin n\theta\) is 0.</p>`],String.raw`\(U(\frac12,\pi)=0\)`),
E("Problem 2","",String.raw`<p>\(R=4\), \(f=\sin4\theta\).</p>`,[String.raw`<p>One mode: \(U=(r/4)^4\sin4\theta\).</p>`],String.raw`\(U(1,\frac\pi6)=\frac1{256}\sin\frac{2\pi}3\approx0.00338\)`),
E("Problem 4","",String.raw`<p>\(R=6\), \(f=\theta^2\). Find \(U(1,\pi)\).</p>`,[String.raw`<p>\(U(1,\pi)=\frac{35}{2\pi}\int_{-\pi}^\pi\frac{\xi^2}{37-12\cos(\xi-\pi)}d\xi\).</p>`,String.raw`<p>Check with the series \(\frac{\pi^2}3+\sum\frac4{n^2}\big(\frac16\big)^n\).</p>`],String.raw`\(U(1,\pi)\approx3.987\)`)],
check:[{q:"At r = 0 the Poisson kernel equals…",o:["1","0","R²","∞"],a:0,why:"At r = 0 the kernel is (R²−0)/(R²+0−0) = 1, so U(0) is the average of f."},
{q:"Poisson's formula writes U as…",o:["a weighted average of f", "a derivative of f", "a series in r⁻ⁿ", "f at the nearest point"],a:0,why:""},
{q:"As r → R the Poisson kernel concentrates at…",o:["ξ = θ", "ξ = 0", "ξ = π", "everywhere equally"],a:0,why:""}]
},
"7.4":{pages:"222–225",
idea:String.raw`<p>For the upper half-plane with \(u(x,0)=f(x)\), separate and keep \(e^{-\omega y}\) (bounded as \(y\to\infty\)). Summing over \(\omega\) gives a Fourier integral, and doing the \(\omega\) integral gives a single clean formula.</p>`,
body:String.raw`
<div class="key"><span class="lab">Upper half-plane</span><p>
\[u(x,y)=\int_0^\infty(a_\omega\cos\omega x+b_\omega\sin\omega x)e^{-\omega y}d\omega=\frac y\pi\int_{-\infty}^\infty\frac{f(\xi)}{y^2+(\xi-x)^2}d\xi.\]</p></div>
<p>For a piecewise constant \(f\), the integrals are arctangents: \(\frac y\pi\int_a^b\frac{d\xi}{y^2+(\xi-x)^2}=\frac1\pi\Big[\arctan\frac{b-x}y-\arctan\frac{a-x}y\Big]\). This is the angle at \((x,y)\) subtended by \([a,b]\), divided by \(\pi\).</p>
<div class="key"><span class="lab">Quarter-plane \(x,y\gt0\), \(u(0,y)=0\), \(u(x,0)=f\)</span><p>Use a sine integral in \(x\): \(u=\int_0^\infty b_\omega\sin(\omega x)e^{-\omega y}d\omega\), \(b_\omega=\frac2\pi\int_0^\infty f\sin\omega\xi\).</p></div>`,
formulas:[["Half-plane","\\(\\frac y\\pi\\int\\frac{f(\\xi)}{y^2+(\\xi-x)^2}d\\xi\\)"],["Strip of data","\\(\\frac1\\pi[\\arctan\\frac{b-x}y-\\arctan\\frac{a-x}y]\\)"]],
examples:[
E("Example 7.4","Step data",String.raw`<p>\(f=-1\) on \([-1,0)\), 1 on \([0,1]\), 0 elsewhere.</p>`,
[String.raw`<p>Use the arctan form on each piece.</p>`,String.raw`<p>Combine: \(-\frac1\pi[\arctan\frac{-x}y-\arctan\frac{-1-x}y]+\frac1\pi[\arctan\frac{1-x}y-\arctan\frac{-x}y]\).</p>`],String.raw`\(u=\frac1\pi\Big[2\arctan\frac xy-\arctan\frac{x+1}y-\arctan\frac{x-1}y\Big]\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(u(x,0)=K\).</p>`,[String.raw`<p>A constant is harmonic and bounded; no integral needed.</p>`],String.raw`\(u=K\)`),
E("Problem 3","",String.raw`<p>\(u(x,0)=x\).</p>`,[],String.raw`\(u=x\) (harmonic and matches the data)`),
E("Problem 4","",String.raw`<p>\(f=1\) on \([-k,k]\), 0 elsewhere.</p>`,[],String.raw`\(u=\frac1\pi\Big[\arctan\frac{k-x}y+\arctan\frac{k+x}y\Big]\)`),
E("Problem 5","",String.raw`<p>Lower half-plane \(y\lt0\), \(u(x,0)=f\).</p>`,[String.raw`<p>Keep \(e^{\omega y}\) instead; the kernel becomes \(\frac{-y}{y^2+(\xi-x)^2}\).</p>`],String.raw`\(u=-\frac y\pi\int\frac{f(\xi)}{y^2+(\xi-x)^2}d\xi\)`),
E("Problem 8","",String.raw`<p>Quarter-plane, \(u(x,0)=e^{-3x}\), \(u(0,y)=0\).</p>`,[],String.raw`\(u=\frac2\pi\int_0^\infty\frac{\omega}{9+\omega^2}\sin(\omega x)e^{-\omega y}d\omega\)`),
E("Problem 2","",String.raw`<p>Upper half-plane, \(u(x,0)=e^{-|x|}\).</p>`,[],String.raw`\(u=\frac y\pi\int_{-\infty}^\infty\frac{e^{-|\xi|}}{y^2+(\xi-x)^2}d\xi=\frac2\pi\int_0^\infty\frac{\cos\omega x}{1+\omega^2}e^{-\omega y}d\omega\)`),
E("Problem 6","",String.raw`<p>Lower half-plane with the data of Example 7.4. Relation to the upper solution?</p>`,[String.raw`<p>The lower solution is \(-\frac y\pi\int\frac{f}{y^2+(\xi-x)^2}\), the mirror image.</p>`],String.raw`\(u_{\text{lower}}(x,y)=u_{\text{upper}}(x,-y)\)`),
E("Problem 9","",String.raw`<p>Quarter-plane: \(u(x,0)=0\), \(u(0,y)=g(y)\).</p>`,[String.raw`<p>Swap roles: sine integral in \(y\), \(e^{-\omega x}\) in \(x\).</p>`],String.raw`\(u=\int_0^\infty b_\omega\sin(\omega y)e^{-\omega x}d\omega\), \(b_\omega=\frac2\pi\int_0^\infty g\sin\omega\eta\,d\eta\)`),
E("Problem 10","",String.raw`<p>Plate in the quarter-plane: vertical side at \(e^{-y}\), horizontal side at 0.</p>`,[],String.raw`\(u=\frac2\pi\int_0^\infty\frac\omega{1+\omega^2}\sin(\omega y)e^{-\omega x}d\omega\)`)],
check:[{q:"Why keep e^{−ωy} and not e^{ωy}?",o:["u must stay bounded as y → ∞","It satisfies the boundary condition","It is the only harmonic choice","No reason"],a:0,why:"e^{ωy} grows without bound as y → ∞ for ω > 0."},
{q:"Upper half-plane solution: u(x,y) = (y/π)∫ f(ξ)/(…) dξ with denominator…",o:["y² + (ξ−x)²", "y + ξ", "x² + y²", "(ξ−x)²"],a:0,why:""},
{q:"Quarter-plane with u(0,y)=0 uses…",o:["a sine integral in x", "a cosine integral in x", "a Fourier series", "Bessel functions"],a:0,why:""}]
},
"7.5":{pages:"225–227",
idea:String.raw`<p>A box works like a rectangle with one more direction: sines in the two directions along the face carrying data, and \(\sinh\) in the third.</p>`,
body:String.raw`
<div class="key"><span class="lab">Box \(0\lt x\lt A\), \(0\lt y\lt B\), \(0\lt z\lt C\), data \(f(x,z)\) on \(y=B\)</span><p>
\[u=\sum_{n,m}c_{nm}\sin\frac{n\pi x}A\sin\frac{m\pi z}C\sinh(\beta_{nm}y)\]
\[\beta_{nm}=\pi\sqrt{\tfrac{n^2}{A^2}+\tfrac{m^2}{C^2}}\]
\[c_{nm}=\frac4{AC\sinh(\beta_{nm}B)}\int_0^A\!\!\int_0^Cf\sin\frac{n\pi\xi}A\sin\frac{m\pi\eta}C\,d\eta\,d\xi.\]</p></div>
<p>Data on several faces: one problem per face, then add. This is how you get the potential between capacitor plates.</p>`,
formulas:[["\\(\\beta_{nm}\\)","\\(\\pi\\sqrt{n^2/A^2+m^2/C^2}\\)"]],
examples:[
E("7.5","Unit cube",String.raw`<p>Cube \([0,1]^3\), \(u(x,y,1)=1\), zero on other faces. Coefficient form.</p>`,
[String.raw`<p>Data on \(z=1\): sines in \(x,y\), \(\sinh(\pi\sqrt{n^2+m^2}z)\).</p>`,String.raw`<p>\(4\int_0^1\int_0^1\sin n\pi\xi\sin m\pi\eta=\frac{16}{nm\pi^2}\) for \(n,m\) odd.</p>`],String.raw`\(u=\sum_{n,m\text{ odd}}\frac{16}{nm\pi^2}\sin n\pi x\sin m\pi y\frac{\sinh(\pi\sqrt{n^2+m^2}z)}{\sinh(\pi\sqrt{n^2+m^2})}\)`)],
problems:[
E("Problem 1","",String.raw`<p>Unit cube, \(u(x,y,1)=xy\), zero on other faces.</p>`,[String.raw`<p>\(\int_0^1\xi\sin n\pi\xi=\frac{(-1)^{n+1}}{n\pi}\).</p>`],String.raw`\(u=\sum\frac{4(-1)^{n+m}}{nm\pi^2}\sin n\pi x\sin m\pi y\frac{\sinh(\pi\sqrt{n^2+m^2}z)}{\sinh(\pi\sqrt{n^2+m^2})}\)`),
E("Problem 2","",String.raw`<p>\(0\lt x,y\lt2\pi\), \(0\lt z\lt1\); zero on all faces except \(u(2\pi,y,z)=z\).</p>`,[String.raw`<p>Data on \(x=2\pi\): sines in \(y,z\): \(\sin\frac{ny}2\sin m\pi z\); \(\sinh(\beta x)\), \(\beta=\sqrt{\frac{n^2}4+m^2\pi^2}\).</p>`,String.raw`<p>\(\frac4{2\pi}\int_0^{2\pi}\int_0^1\zeta\sin\frac{n\eta}2\sin m\pi\zeta=\frac2\pi\cdot\frac{2(1-(-1)^n)}n\cdot\frac{(-1)^{m+1}}{m\pi}\).</p>`],String.raw`\(u=\sum\frac{4(1-(-1)^n)(-1)^{m+1}}{nm\pi^2}\sin\frac{ny}2\sin m\pi z\frac{\sinh\beta_{nm}x}{\sinh2\pi\beta_{nm}}\)`),
E("Problem 3","",String.raw`<p>\(0\lt x\lt1\), \(0\lt y\lt2\pi\), \(0\lt z\lt\pi\): \(u(x,y,\pi)=1\), \(u(x,2\pi,z)=xz^2\), others 0.</p>`,[String.raw`<p>Two problems. Face \(z=\pi\): \(\sin n\pi x\sin\frac{my}2\sinh(\beta z)\), \(\beta=\sqrt{n^2\pi^2+m^2/4}\).</p>`,String.raw`<p>Face \(y=2\pi\): \(\sin n\pi x\sin mz\sinh(\gamma y)\), \(\gamma=\sqrt{n^2\pi^2+m^2}\).</p>`],String.raw`\(u=\sum\frac{2}{\pi\sinh\beta\pi}\Big(\int_0^1\!\!\int_0^{2\pi}\sin n\pi\xi\sin\tfrac{m\eta}2\Big)\sin n\pi x\sin\tfrac{my}2\sinh\beta z+\sum\frac4{\pi\sinh2\pi\gamma}\Big(\int_0^1\!\!\int_0^\pi\xi\zeta^2\sin n\pi\xi\sin m\zeta\Big)\sin n\pi x\sin mz\sinh\gamma y\)`)],
check:[{q:String.raw`Data on the face \(y=B\). Which factor in \(y\)?`,o:["sin","sinh(βy)","cosh(βy)","e^{−βy}"],a:1,why:"Zero at y = 0."},
{q:"For a box with data on y = B, the y-factor is…",o:["sinh(β y)", "sin(β y)", "cosh(β y)", "e^{βy}"],a:0,why:""},
{q:"β_nm is…",o:["π√(n²/A²+m²/C²)", "nπ/A", "mπ/C", "π(n+m)"],a:0,why:""}]
},
"7.6":{pages:"227–234",
idea:String.raw`<p>A Neumann problem gives \(\partial u/\partial n\) (flux) on the boundary. Two differences from Dirichlet: the total flux must be zero (or no steady state exists), and the answer is only fixed up to an added constant.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Theorem 7.1</span><p>If \(\nabla^2u=0\) in \(D\) and \(\partial u/\partial n=g\) on \(C\), then \(\oint_Cg\,ds=0\). (Green's theorem: \(\oint u_n\,ds=\iint\nabla^2u\,dA\).)</p></div>
<p>Physically: steady heat with prescribed boundary flux needs as much heat in as out.</p>
<h3>Rectangle</h3>
<p>With \(u_y=0\) on top and bottom, \(u_x=0\) on the left and \(u_x(a,y)=g(y)\): cosines in \(y\), \(\cosh\) in \(x\).</p>
<div class="key"><span class="lab">Solution</span><p>\(u=c+\sum c_n\cosh\frac{n\pi x}b\cos\frac{n\pi y}b\), \(c_n=\frac2{n\pi\sinh(n\pi a/b)}\int_0^bg\cos\frac{n\pi\eta}bd\eta\). The \(n=0\) term needs \(\int_0^bg=0\).</p></div>
<h3>Disk</h3>
<div class="key"><span class="lab">\(u_r(R,\theta)=f(\theta)\), \(\int f=0\)</span><p>\[u=c+\sum_{n=1}^\infty\frac{r^n}{nR^{n-1}}(\alpha_n\cos n\theta+\beta_n\sin n\theta),\]
\(\alpha_n,\beta_n\) the Fourier coefficients of \(f\).</p></div>
<h3>Upper half-plane</h3>
<p>\(v=u_y\) is harmonic with \(v(x,0)=f\): solve that Dirichlet problem, then \(u=\int v\,dy\): \(u=\frac1{2\pi}\int f(\xi)\ln\big((x-\xi)^2+y^2\big)d\xi+c\).</p>`,
formulas:[["Compatibility","\\(\\oint g\\,ds=0\\)"],["Disk","\\(c+\\sum\\frac{r^n}{nR^{n-1}}(\\alpha_n\\cos n\\theta+\\beta_n\\sin n\\theta)\\)"],["Half-plane","\\(\\frac1{2\\pi}\\int f\\ln((x-\\xi)^2+y^2)d\\xi+c\\)"]],
examples:[
E("Example 7.6","Unit disk",String.raw`<p>\(\partial u/\partial n=xy^2\) on \(x^2+y^2=1\).</p>`,
[String.raw`<p>\(f=\cos\theta\sin^2\theta=\frac14\cos\theta-\frac14\cos3\theta\). Its integral is 0, so a solution exists.</p>`,String.raw`<p>\(u=c+\frac14r\cos\theta-\frac1{12}r^3\cos3\theta\).</p>`,String.raw`<p>\(r^3\cos3\theta=x^3-3xy^2\).</p>`],String.raw`\(u=c+\frac x4-\frac1{12}(x^3-3xy^2)\)`),
E("Fail","No solution",String.raw`<p>Unit disk with \(u_r(1,\theta)=1\). Solve?</p>`,
[String.raw`<p>\(\int_{-\pi}^\pi1\,d\theta=2\pi\ne0\).</p>`],"No solution: heat flows in everywhere and never reaches steady state.")],
problems:[
E("Problem 1","",String.raw`<p>Unit square: \(u_y(x,0)=4\cos\pi x\), \(u_y(x,1)=0\), \(u_x=0\) on both sides.</p>`,[String.raw`<p>Try \(u=A\cos\pi x\cosh\pi(1-y)\): \(u_y(x,1)=0\) automatically.</p>`,String.raw`<p>\(u_y(x,0)=-A\pi\sinh\pi\cos\pi x=4\cos\pi x\).</p>`],String.raw`\(u=c-\frac{4\cos\pi x\cosh\pi(1-y)}{\pi\sinh\pi}\)`),
E("Problem 3","",String.raw`<p>\([0,\pi]^2\): \(u_y(x,0)=\cos3x\), \(u_y(x,\pi)=6x-3\pi\), \(u_x=0\) on the sides.</p>`,[String.raw`<p>Bottom piece: \(-\frac{\cos3x\cosh3(\pi-y)}{3\sinh3\pi}\).</p>`,String.raw`<p>Top piece: cosine coefficients of \(6x-3\pi\): \(a_0=0\), \(a_n=\frac{12((-1)^n-1)}{\pi n^2}\); term \(a_n\frac{\cos nx\cosh ny}{n\sinh n\pi}\).</p>`],String.raw`\(u=c-\frac{\cos3x\cosh3(\pi-y)}{3\sinh3\pi}+\sum\frac{12((-1)^n-1)}{\pi n^3}\frac{\cos nx\cosh ny}{\sinh n\pi}\)`),
E("Problem 4","",String.raw`<p>Mixed: \(u(x,0)=f\), \(u(x,\pi)=0\), \(u_x(0,y)=u_x(\pi,y)=0\). Unique?</p>`,[String.raw`<p>Cosines in \(x\) (including \(n=0\)), \(\sinh n(\pi-y)\) in \(y\); \(n=0\) term is \(a_0\frac{\pi-y}{\pi}\).</p>`],String.raw`\(u=\frac{a_0}2\frac{\pi-y}\pi+\sum a_n\cos nx\frac{\sinh n(\pi-y)}{\sinh n\pi}\); unique, since \(u\) itself is given on part of the boundary`),
E("Problem 6","",String.raw`<p>Disk: \(u_r(R,\theta)=\sin3\theta\).</p>`,[String.raw`<p>Only \(\beta_3=1\): term \(\frac{r^3}{3R^2}\sin3\theta\).</p>`],String.raw`\(u=c+\frac{r^3}{3R^2}\sin3\theta\)`),
E("Problem 7","",String.raw`<p>Disk: \(u_r(R,\theta)=\cos2\theta\).</p>`,[],String.raw`\(u=c+\frac{r^2}{2R}\cos2\theta\)`),
E("Problem 8","",String.raw`<p>Upper half-plane: \(u_y(x,0)=xe^{-|x|}\).</p>`,[String.raw`<p>\(\int xe^{-|x|}dx=0\) (odd), so a solution exists.</p>`],String.raw`\(u=\frac1{2\pi}\int_{-\infty}^\infty\xi e^{-|\xi|}\ln\big((x-\xi)^2+y^2\big)d\xi+c\)`),
E("Problem 10","",String.raw`<p>Lower half-plane: \(u_y(x,0)=f(x)\).</p>`,[String.raw`<p>\(v=u_y\) solves the lower Dirichlet problem; integrating in \(y\) flips the sign.</p>`],String.raw`\(u=-\frac1{2\pi}\int f(\xi)\ln\big((x-\xi)^2+y^2\big)d\xi+c\)`),
E("Problem 11","",String.raw`<p>Quarter-plane: \(u_x(0,y)=0\), \(u_y(x,0)=f(x)\).</p>`,[String.raw`<p>Extend \(f\) evenly to the whole line (that makes \(u_x=0\) on \(x=0\)), then use the half-plane formula.</p>`],String.raw`\(u=\frac1{2\pi}\int_0^\infty f(\xi)\Big[\ln\big((x-\xi)^2+y^2\big)+\ln\big((x+\xi)^2+y^2\big)\Big]d\xi+c\)`),
E("Problem 12","",String.raw`<p>Quarter-plane: \(u(0,y)=0\), \(u_y(x,0)=f(x)\).</p>`,[String.raw`<p>Extend \(f\) oddly; the odd extension integrates to 0, and the log terms cancel on \(x=0\).</p>`],String.raw`\(u=\frac1{2\pi}\int_0^\infty f(\xi)\ln\frac{(x-\xi)^2+y^2}{(x+\xi)^2+y^2}d\xi\)`)],
mistakes:[String.raw`Not checking \(\oint g=0\) first.`,String.raw`Leaving out the arbitrary constant.`],
check:[{q:"Neumann solutions are unique up to…",o:["an added constant","a multiple","nothing, they are unique","a linear function"],a:0,why:"Only derivatives are given, and adding a constant changes no derivative."},
{q:"A Neumann problem on a disk with u_r = 1 on the rim…",o:["has no solution", "has u = r", "has u = 1", "has u = ln r"],a:0,why:"The flux integral is 2π ≠ 0."},
{q:"For a rectangle with insulated top and bottom, the y-functions are…",o:["cos(nπy/b), n ≥ 0", "sin(nπy/b)", "e^{ny}", "sinh(nπy/b)"],a:0,why:""}]
},
"7.7":{pages:"234–240",
idea:String.raw`<p>\(\nabla^2u=P(x,y)\) with boundary data: split \(u=v+w\). \(v\) is harmonic with the boundary data (Section 7.1). \(w\) solves \(\nabla^2w=P\) with zero boundary data, and a double sine series does it.</p>`,
body:String.raw`
<div class="key"><span class="lab">The \(w\) part on a rectangle</span><p>Try \(w=\sum k_{nm}\sin\frac{n\pi x}L\sin\frac{m\pi y}K\). Then \(\nabla^2w=-\sum k_{nm}\pi^2\big(\frac{n^2}{L^2}+\frac{m^2}{K^2}\big)\sin\sin\), so
\[k_{nm}=-\frac{4}{LK\,\pi^2\big(\frac{n^2}{L^2}+\frac{m^2}{K^2}\big)}\int_0^L\!\!\int_0^KP\sin\frac{n\pi\xi}L\sin\frac{m\pi\eta}Kd\eta\,d\xi.\]</p></div>
<p>The minus sign matters: a positive heat source \(-P\gt0\) gives positive \(w\).</p>`,
formulas:[["Split","\\(u=v+w\\)"],["\\(k_{nm}\\)","\\(-\\frac{4}{LK\\pi^2(n^2/L^2+m^2/K^2)}\\iint P\\sin\\sin\\)"]],
examples:[
E("Example 7.7","\\(\\nabla^2u=xy^2\\)",String.raw`<p>\(0\lt x\lt2\), \(0\lt y\lt5\); \(u(x,5)=e^{-x}\), zero on the other sides.</p>`,
[String.raw`<p>\(v=\sum b_n\sin\frac{n\pi x}2\frac{\sinh(n\pi y/2)}{\sinh(5n\pi/2)}\), \(b_n=\frac{2n\pi(1-(-1)^ne^{-2})}{n^2\pi^2+4}\).</p>`,String.raw`<p>\(w\): \(k_{nm}=-\frac{4}{10\pi^2(n^2/4+m^2/25)}\int_0^2\int_0^5\xi\eta^2\sin\frac{n\pi\xi}2\sin\frac{m\pi\eta}5\).</p>`],String.raw`\(u=v+w\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(\nabla^2u=xy\) on the unit square; \(u(0,y)=y\), zero on the other sides.</p>`,[String.raw`<p>\(v=\sum\frac{2(-1)^{n+1}}{n\pi}\sin n\pi y\frac{\sinh n\pi(1-x)}{\sinh n\pi}\).</p>`,String.raw`<p>\(k_{nm}=-\frac{4(-1)^{n+m}}{\pi^4nm(n^2+m^2)}\).</p>`],String.raw`\(u=v+\sum k_{nm}\sin n\pi x\sin m\pi y\)`),
E("Problem 2","",String.raw`<p>\(\nabla^2u=x\sin y\) on \([0,1]\times[0,2]\); \(u(x,0)=x^2\), zero on the other sides.</p>`,[String.raw`<p>\(v=\sum c_n\sin n\pi x\frac{\sinh n\pi(2-y)}{\sinh2n\pi}\), \(c_n=\frac{4((-1)^n-1)-2(-1)^n\pi^2n^2}{\pi^3n^3}\).</p>`],String.raw`\(k_{nm}=-\frac{16(-1)^{n+m}m\sin2}{\pi^2n(m^2+4n^2)(\pi^2m^2-4)}\); \(u=v+\sum k_{nm}\sin n\pi x\sin\frac{m\pi y}2\)`),
E("Problem 3","",String.raw`<p>\(\nabla^2u=x^2y^2\) on \([0,\pi]^2\); \(u(0,y)=1\), \(u(\pi,y)=y\), top and bottom 0.</p>`,[String.raw`<p>\(v\): left \(\sum\frac{2(1-(-1)^n)}{n\pi}\sin ny\frac{\sinh n(\pi-x)}{\sinh n\pi}\), right \(\sum\frac{2(-1)^{n+1}}n\sin ny\frac{\sinh nx}{\sinh n\pi}\).</p>`],String.raw`\(u=v+w\), \(w=\sum k_{nm}\sin nx\sin my\) with \(k_{nm}=-\frac{4}{\pi^4(n^2+m^2)}\int_0^\pi\!\!\int_0^\pi\xi^2\eta^2\sin n\xi\sin m\eta\)`)],
mistakes:[String.raw`Dropping the minus sign in \(k_{nm}\).`,String.raw`Putting the boundary data into \(w\) as well as \(v\).`],
check:[{q:"In u = v + w, which part carries the boundary data?",o:["v","w","both","neither"],a:0,why:"v takes the boundary values; w is zero on the boundary and handles the source P."},
{q:"k_nm has a minus sign because…",o:["∇² of a sine product is negative", "P is negative", "the data is negative", "of a convention only"],a:0,why:""},
{q:"If P = 0, the Poisson problem is…",o:["a Dirichlet problem", "a Neumann problem", "the heat equation", "unsolvable"],a:0,why:""}]}
}
});
})();
