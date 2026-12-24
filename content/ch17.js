(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(17,{
intro:String.raw`<p>A Fourier series writes a function on an interval as a sum of sines and cosines. Every separation-of-variables solution in the PDE unit ends with one, so the skill to drill here is computing coefficients fast and knowing what the series converges to.</p>`,
map:String.raw`<ul><li>17.1: full series on \([-L,L]\); convergence to the midpoint at jumps; even/odd shortcuts; Gibbs.</li><li>17.2: sine and cosine series on \([0,L]\) (the ones PDEs use).</li><li>17.3: when you may integrate or differentiate a series term by term.</li><li>17.4: Bessel, Parseval, least squares.</li><li>17.5: phase-angle form and amplitude spectrum.</li><li>17.6: complex form \(\sum d_ne^{in\pi x/L}\).</li><li>17.7: filters (Cesàro, Hamming, Gauss) that tame Gibbs.</li></ul>`,
sections:{
"17.1":{pages:"577–596",
idea:String.raw`<p>The functions \(1,\cos\frac{n\pi x}L,\sin\frac{n\pi x}L\) are orthogonal on \([-L,L]\): the integral of a product of two different ones is 0. So to get a coefficient, multiply \(f\) by that function and integrate. Everything else kills itself.</p>`,
body:String.raw`
<div class="key"><span class="lab">Fourier series on \([-L,L]\)</span>
<p>\[f(x)\sim\frac12a_0+\sum_{n=1}^\infty\Big[a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\Big]\]
\[a_n=\frac1L\int_{-L}^Lf(x)\cos\frac{n\pi x}L\,dx\ (n\ge0),\qquad b_n=\frac1L\int_{-L}^Lf(x)\sin\frac{n\pi x}L\,dx.\]
The \(\frac12\) on \(a_0\) lets one formula cover \(n=0\). \(\frac12a_0\) is the average of \(f\).</p></div>
<div class="w" data-w="fourier" data-o='{"f":"square","n":7}'></div>
<div class="thm"><span class="lab">Theorem 17.1, convergence</span>
<p>If \(f\) is piecewise smooth on \([-L,L]\), then for \(-L\lt x\lt L\) the series converges to
\[\tfrac12\big(f(x+)+f(x-)\big),\]
which is \(f(x)\) where \(f\) is continuous and the midpoint of the jump where it isn't. At \(x=\pm L\) it converges to \(\frac12\big(f(-L+)+f(L-)\big)\): the series sees the periodic extension, so the two ends are treated as one point.</p></div>
<div class="note"><span class="lab">Integrals you will use constantly (\(n\ge1\))</span>
<p>\(\sin n\pi=0\), \(\cos n\pi=(-1)^n\), \(\cos\frac{n\pi}2\) and \(\sin\frac{n\pi}2\) cycle \(0,-1,0,1\) and \(1,0,-1,0\).
\[\int x\cos ax\,dx=\frac{\cos ax}{a^2}+\frac{x\sin ax}a,\qquad\int x\sin ax\,dx=\frac{\sin ax}{a^2}-\frac{x\cos ax}a.\]
For \(x^2\) and higher, integrate by parts repeatedly (or use tabular integration).</p></div>
<h3>Even and odd functions</h3>
<p>If \(f\) is even (\(f(-x)=f(x)\)), every \(b_n=0\) and \(a_n=\frac2L\int_0^Lf\cos\frac{n\pi x}L\). If \(f\) is odd, every \(a_n=0\) and \(b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\). Check symmetry first: it halves the work.</p>
<h3>Gibbs phenomenon</h3>
<p>Near a jump, partial sums overshoot by about 9% of the jump, and the overshoot does not shrink as \(N\to\infty\); it only moves closer to the jump. The series still converges at every point. Drag \(N\) in the plot to see it.</p>`,
formulas:[["Series","\\(\\frac12a_0+\\sum(a_n\\cos\\frac{n\\pi x}L+b_n\\sin\\frac{n\\pi x}L)\\)"],["a_n","\\(\\frac1L\\int_{-L}^Lf\\cos\\frac{n\\pi x}Ldx\\)"],["b_n","\\(\\frac1L\\int_{-L}^Lf\\sin\\frac{n\\pi x}Ldx\\)"],["At a jump","converges to \\(\\frac12(f(x+)+f(x-))\\)"],["Endpoints","\\(\\frac12(f(-L+)+f(L-))\\)"]],
examples:[
E("Example 17.1","A jump at 0",String.raw`<p>\(f(x)=x-1\) on \([-2,0)\), \(x+1\) on \([0,2]\). Series and its sum.</p>`,
[String.raw`<p>\(f\) is odd except at 0 (\(f(-x)=-x-1=-f(x)\)), so \(a_n=0\) for all \(n\).</p>`,String.raw`<p>\(b_n=\frac22\int_0^2(x+1)\sin\frac{n\pi x}2dx\). By parts: \(=\frac{2}{n\pi}\big(1-3(-1)^n\big)\).</p>`,String.raw`<p>Sum: \(f(x)\) on \((-2,0)\cup(0,2)\); at 0 the midpoint of \(-1\) and \(1\) is 0; at \(\pm2\) the midpoint of \(f(-2+)=-3\) and \(f(2-)=3\) is 0.</p>`],String.raw`\(\sum\frac{2}{n\pi}(1-3(-1)^n)\sin\frac{n\pi x}{2}\); sum 0 at \(x=0,\pm2\), else \(f(x)\)`),
E("Example 17.2","",String.raw`<p>\(e^{-x}\) on \([-1,1]\).</p>`,
[String.raw`<p>\(a_0=\int_{-1}^1e^{-x}dx=2\sinh1\).</p>`,String.raw`<p>\(a_n=\int_{-1}^1e^{-x}\cos n\pi x\,dx=\frac{2(-1)^n\sinh1}{1+n^2\pi^2}\), \(b_n=\frac{2n\pi(-1)^n\sinh1}{1+n^2\pi^2}\).</p>`,String.raw`<p>At \(\pm1\) the sum is \(\frac12(e+e^{-1})=\cosh1\).</p>`],String.raw`\(\sinh1+2\sinh1\sum\frac{(-1)^n}{1+n^2\pi^2}(\cos n\pi x+n\pi\sin n\pi x)\)`),
E("Example 17.3","Even function",String.raw`<p>\(x^2\) on \([-3,3]\).</p>`,
[String.raw`<p>Even, so \(b_n=0\). \(a_0=\frac23\int_0^3x^2dx=6\).</p>`,String.raw`<p>\(a_n=\frac23\int_0^3x^2\cos\frac{n\pi x}3dx=\frac{36(-1)^n}{n^2\pi^2}\).</p>`],String.raw`\(3+\frac{36}{\pi^2}\sum\frac{(-1)^n}{n^2}\cos\frac{n\pi x}3\), equal to \(x^2\) on all of \([-3,3]\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=4\) on \([-3,3]\).</p>`,[String.raw`<p>A constant is its own Fourier series: \(a_0=8\), everything else 0.</p>`],"\\(4\\)"),
E("Problem 2","",String.raw`<p>\(-x\) on \([-1,1]\).</p>`,[String.raw`<p>Odd: \(b_n=2\int_0^1(-x)\sin n\pi x\,dx=\frac{2(-1)^n}{n\pi}\).</p>`],String.raw`\(\sum\frac{2(-1)^n}{n\pi}\sin n\pi x\); \(-x\) on \((-1,1)\), 0 at \(\pm1\)`),
E("Problem 3","",String.raw`<p>\(\cosh\pi x\) on \([-1,1]\).</p>`,[String.raw`<p>Even. \(a_0=\frac{2\sinh\pi}{\pi}\), \(a_n=\frac{2(-1)^n\sinh\pi}{\pi(n^2+1)}\).</p>`],String.raw`\(\frac{\sinh\pi}{\pi}+\frac{2\sinh\pi}{\pi}\sum\frac{(-1)^n}{n^2+1}\cos n\pi x\); converges to \(\cosh\pi x\) on \([-1,1]\)`),
E("Problem 4","",String.raw`<p>\(1-|x|\) on \([-2,2]\).</p>`,[String.raw`<p>Even, \(a_0=0\) (average 0). \(a_n=\frac22\int_0^2(1-x)\cos\frac{n\pi x}2dx=\frac{4(1-(-1)^n)}{n^2\pi^2}\).</p>`],String.raw`\(\sum_{n\ \text{odd}}\frac{8}{n^2\pi^2}\cos\frac{n\pi x}2\), equal to \(1-|x|\) on \([-2,2]\)`),
E("Problem 5","Square wave",String.raw`<p>\(-4\) on \([-\pi,0]\), \(4\) on \((0,\pi]\).</p>`,[String.raw`<p>Odd: \(b_n=\frac2\pi\int_0^\pi4\sin nx\,dx=\frac{8(1-(-1)^n)}{n\pi}\).</p>`],String.raw`\(\frac{16}{\pi}\sum_{n\ \text{odd}}\frac{\sin nx}{n}\); 0 at \(0,\pm\pi\)`),
E("Problem 6","",String.raw`<p>\(\sin2x\) on \([-\pi,\pi]\).</p>`,[String.raw`<p>Already a single term of the series. Orthogonality gives \(b_2=1\), all else 0.</p>`],"\\(\\sin 2x\\)"),
E("Problem 7","",String.raw`<p>\(x^2-x+3\) on \([-2,2]\).</p>`,[String.raw`<p>Even part \(x^2+3\), odd part \(-x\). \(a_0=\frac{26}3\), \(a_n=\frac{16(-1)^n}{n^2\pi^2}\), \(b_n=\frac{4(-1)^n}{n\pi}\).</p>`],String.raw`\(\frac{13}3+\sum\Big[\frac{16(-1)^n}{n^2\pi^2}\cos\frac{n\pi x}2+\frac{4(-1)^n}{n\pi}\sin\frac{n\pi x}2\Big]\); at \(\pm2\) the sum is \(7\)`),
E("Problem 9","",String.raw`<p>\(1\) on \([-\pi,0)\), \(2\) on \([0,\pi]\).</p>`,[String.raw`<p>\(a_0=3\), \(a_n=0\), \(b_n=\frac{1-(-1)^n}{n\pi}\).</p>`],String.raw`\(\frac32+\frac2\pi\sum_{n\ \text{odd}}\frac{\sin nx}n\); \(\frac32\) at \(0,\pm\pi\)`),
E("Problem 10","",String.raw`<p>\(\cos(x/2)-\sin x\) on \([-\pi,\pi]\).</p>`,[String.raw`<p>\(-\sin x\) is one term. For \(\cos(x/2)\) (even): \(a_0=\frac4\pi\), \(a_n=\frac{-4(-1)^n}{\pi(4n^2-1)}\).</p>`],String.raw`\(\frac2\pi+\frac4\pi\sum\frac{(-1)^{n+1}}{4n^2-1}\cos nx-\sin x\)`),
E("Problem 11","",String.raw`<p>\(\cos x\) on \([-3,3]\).</p>`,[String.raw`<p>Not a term of this series (period 6, not \(2\pi\)). Even: \(a_0=\frac{2\sin3}3\), \(a_n=\frac{6(-1)^{n}\sin3}{9-n^2\pi^2}\).</p>`],String.raw`\(\frac{\sin3}3+\sum\frac{6(-1)^n\sin3}{9-n^2\pi^2}\cos\frac{n\pi x}3\); equals \(\cos x\) on \([-3,3]\)`),
E("Problem 12","",String.raw`<p>\(1-x\) on \([-1,0]\), \(0\) on \((0,1]\).</p>`,[String.raw`<p>\(a_0=\frac32\), \(a_n=\frac{(-1)^n-1}{n^2\pi^2}\), \(b_n=\frac{2(-1)^n-1}{n\pi}\).</p>`,String.raw`<p>Jump at 0 from 1 to 0; at \(\pm1\): \(f(-1+)=2\), \(f(1-)=0\).</p>`],String.raw`\(\frac34+\sum\Big[\frac{(-1)^n-1}{n^2\pi^2}\cos n\pi x+\frac{2(-1)^n-1}{n\pi}\sin n\pi x\Big]\); sum \(\frac12\) at 0 and 1 at \(\pm1\)`),
E("Problem 14","Sum without the series",String.raw`<p>\(f=2x-2\) on \([-\pi,1)\), \(3\) on \((1,\pi]\). What does the series converge to?</p>`,[String.raw`<p>At 1: midpoint of \(0\) and \(3\). At \(\pm\pi\): midpoint of \(f(-\pi+)=-2\pi-2\) and \(f(\pi-)=3\).</p>`],String.raw`\(f(x)\) elsewhere in \((-\pi,\pi)\); \(\frac32\) at 1; \(\frac{1-2\pi}{2}\) at \(\pm\pi\)`)],
more:"Problem 8 (two pieces on [−5,5]) and Problems 13 to 19 follow the same pattern. For 'sum of the series' questions you never need the coefficients: list the jump points and the endpoints, and average the one-sided limits.",
mistakes:[String.raw`Dividing \(a_0\) by 2 twice: the series has \(\frac12a_0\), and \(a_0=\frac1L\int f\).`,String.raw`Saying the series equals \(f(\pm L)\) at the ends. It is the average of \(f(-L+)\) and \(f(L-)\).`,String.raw`Using \(\sin nx\) on \([-L,L]\) with \(L\ne\pi\). The argument is \(n\pi x/L\).`],
check:[{q:String.raw`The Fourier series of \(x\) on \([-1,1]\) at \(x=1\) converges to`,o:["1","0","−1","1/2"],a:1,why:String.raw`Average of \(f(-1+)=-1\) and \(f(1-)=1\).`},{q:"For an odd function, which coefficients vanish?",o:["all bₙ","all aₙ including a₀","only a₀","none"],a:1,why:"Cosines are even; f·cos is odd and integrates to 0."}]
},
"17.2":{pages:"596–602",
idea:String.raw`<p>A function given only on \([0,L]\) can be extended to \([-L,L]\) as odd (gives a sine series) or as even (gives a cosine series). Which one you want depends on the boundary conditions of the PDE: sine for ends held at 0, cosine for insulated ends.</p>`,
body:String.raw`
<div class="key"><span class="lab">Sine series</span><p>\[f(x)\sim\sum_{n=1}^\infty B_n\sin\frac{n\pi x}L,\qquad B_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi x}L\,dx.\]
Converges to \(\frac12(f(x+)+f(x-))\) on \((0,L)\) and to 0 at \(x=0\) and \(x=L\) (Theorem 17.2).</p></div>
<div class="key"><span class="lab">Cosine series</span><p>\[f(x)\sim\frac12A_0+\sum_{n=1}^\infty A_n\cos\frac{n\pi x}L,\qquad A_n=\frac2L\int_0^Lf(x)\cos\frac{n\pi x}L\,dx.\]
Converges to \(\frac12(f(x+)+f(x-))\) on \((0,L)\), to \(f(0+)\) at 0 and \(f(L-)\) at \(L\) (Theorem 17.3).</p></div>
<p>The cosine series usually converges faster (the even extension has no jump at 0 or \(L\)), so its coefficients fall like \(1/n^2\) instead of \(1/n\).</p>
<h3>Even and odd extensions</h3>
<p>Given \(f\) on \([0,L]\), the <b>odd extension</b> sets \(f_o(x)=-f(-x)\) on \([-L,0)\). Its full Fourier series has only sines, with \(b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\): that is the sine series (Problem 12). The <b>even extension</b> \(f_e(x)=f(-x)\) gives only cosines: the cosine series (Problem 13).</p>
<div class="note"><span class="lab">Which one to use</span><ul><li>Asked for "the sine series" or the PDE has \(u=0\) at both ends: sine.</li><li>Asked for "the cosine series" or the ends are insulated: cosine.</li><li>Just approximating \(f\) on \([0,L]\): cosine, since it converges faster and gets the end values right.</li></ul></div>
<p>To find the sum of a half-range series at a point, sketch the extension on \([-L,L]\), repeat it with period \(2L\), then take the average of left and right limits.</p>`,
formulas:[["B_n","\\(\\frac2L\\int_0^Lf\\sin\\frac{n\\pi x}L\\)"],["A_n","\\(\\frac2L\\int_0^Lf\\cos\\frac{n\\pi x}L\\)"],["Sine series at ends","0"],["Cosine series at ends","f(0+), f(L−)"]],
examples:[
E("Example 17.4","Sine series",String.raw`<p>\(e^{2x}\) on \([0,1]\).</p>`,[String.raw`<p>\(B_n=2\int_0^1e^{2x}\sin n\pi x\,dx=\frac{2n\pi\big(1-(-1)^ne^2\big)}{4+n^2\pi^2}\).</p>`],String.raw`\(\sum\frac{2n\pi(1-(-1)^ne^2)}{4+n^2\pi^2}\sin n\pi x\); \(e^{2x}\) on \((0,1)\), 0 at the ends`),
E("Example 17.5","Cosine series",String.raw`<p>\(e^{2x}\) on \([0,1]\).</p>`,[String.raw`<p>\(A_0=e^2-1\), \(A_n=2\int_0^1e^{2x}\cos n\pi x\,dx=\frac{4\big((-1)^ne^2-1\big)}{4+n^2\pi^2}\).</p>`],String.raw`\(\frac{e^2-1}2+\sum\frac{4((-1)^ne^2-1)}{4+n^2\pi^2}\cos n\pi x\), equal to \(e^{2x}\) on \([0,1]\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=4\) on \([0,3]\): cosine and sine series.</p>`,[String.raw`<p>Cosine: just 4. Sine: \(B_n=\frac23\int_0^34\sin\frac{n\pi x}3dx=\frac{8(1-(-1)^n)}{n\pi}\).</p>`],String.raw`Cosine: \(4\). Sine: \(\frac{16}\pi\sum_{n\ \text{odd}}\frac1n\sin\frac{n\pi x}3\), equal to 4 on \((0,3)\), 0 at the ends`),
E("Problem 2","",String.raw`<p>\(1\) on \([0,1]\), \(-1\) on \((1,2]\).</p>`,[String.raw`<p>\(A_0=0\), \(A_n=\frac{4\sin(n\pi/2)}{n\pi}\). \(B_n=\frac{2}{n\pi}\big(1+(-1)^n-2\cos\frac{n\pi}2\big)\).</p>`],String.raw`Cosine: \(\sum\frac{4\sin(n\pi/2)}{n\pi}\cos\frac{n\pi x}2\). Sine: \(\sum\frac{2(1+(-1)^n-2\cos(n\pi/2))}{n\pi}\sin\frac{n\pi x}2\). Both give 0 at \(x=1\).`),
E("Problem 4","",String.raw`<p>\(2x\) on \([0,1]\).</p>`,[String.raw`<p>\(A_0=2\), \(A_n=\frac{4((-1)^n-1)}{n^2\pi^2}\). \(B_n=\frac{4(-1)^{n+1}}{n\pi}\).</p>`],String.raw`Cosine: \(1-\frac8{\pi^2}\sum_{n\ \text{odd}}\frac{\cos n\pi x}{n^2}\) (equals \(2x\) on \([0,1]\)). Sine: \(\frac4\pi\sum\frac{(-1)^{n+1}}n\sin n\pi x\) (0 at \(x=1\))`),
E("Problem 5","",String.raw`<p>\(x^2\) on \([0,2]\).</p>`,[String.raw`<p>\(A_0=\frac83\), \(A_n=\frac{16(-1)^n}{n^2\pi^2}\).</p>`,String.raw`<p>\(B_n=\frac{8}{n^3\pi^3}\big(2(-1)^n-2-(-1)^nn^2\pi^2\big)\).</p>`],String.raw`Cosine: \(\frac43+\frac{16}{\pi^2}\sum\frac{(-1)^n}{n^2}\cos\frac{n\pi x}2\). Sine: \(\sum B_n\sin\frac{n\pi x}2\) with \(B_n\) above; 0 at \(x=2\)`),
E("Problem 6","",String.raw`<p>\(e^{-x}\) on \([0,1]\).</p>`,[String.raw`<p>\(A_0=2(1-e^{-1})\), \(A_n=\frac{2(1-(-1)^ne^{-1})}{1+n^2\pi^2}\), \(B_n=\frac{2n\pi(1-(-1)^ne^{-1})}{1+n^2\pi^2}\).</p>`],String.raw`Cosine: \(1-e^{-1}+\sum A_n\cos n\pi x\). Sine: \(\sum B_n\sin n\pi x\)`),
E("Problem 10","",String.raw`<p>\(1-x^3\) on \([0,2]\).</p>`,[String.raw`<p>\(A_0=-2\), \(A_n=\frac{48}{n^4\pi^4}\big(2(-1)^n-2-(-1)^nn^2\pi^2\big)\).</p>`,String.raw`<p>\(B_n=\frac{2+14(-1)^n}{n\pi}-\frac{96(-1)^n}{n^3\pi^3}\).</p>`],String.raw`Cosine: \(-1+\sum A_n\cos\frac{n\pi x}2\). Sine: \(\sum B_n\sin\frac{n\pi x}2\); at \(x=0,2\) the sine series gives 0`),
E("Problem 11","Summing a series",String.raw`<p>Find \(\sum_{n\ge1}\frac{(-1)^n}{4n^2-1}\).</p>`,
[String.raw`<p>Cosine series of \(\sin x\) on \([0,\pi]\): \(A_0=\frac4\pi\), \(A_n=\frac{2(1+(-1)^n)}{\pi(1-n^2)}\) (0 for odd \(n\)). With \(n=2k\): \(\sin x=\frac2\pi-\frac4\pi\sum\frac{\cos2kx}{4k^2-1}\).</p>`,String.raw`<p>Put \(x=\frac\pi2\): \(\cos k\pi=(-1)^k\), so \(1=\frac2\pi-\frac4\pi\sum\frac{(-1)^k}{4k^2-1}\).</p>`],String.raw`\(\frac12-\frac\pi4\)`),
E("Problem 3","",String.raw`<p>\(f=0\) on \([0,\pi]\), \(\cos x\) on \((\pi,2\pi]\). Cosine and sine series on \([0,2\pi]\).</p>`,[String.raw`<p>\(L=2\pi\), eigenfunctions \(\cos\frac{nx}2\), \(\sin\frac{nx}2\).</p>`,String.raw`<p>Cosine: \(A_0=0\), \(A_2=\frac12\), \(A_n=\frac{2n\sin(n\pi/2)}{\pi(n^2-4)}\) otherwise.</p>`,String.raw`<p>Sine: \(B_2=0\), \(B_n=-\frac{2n((-1)^n+\cos(n\pi/2))}{\pi(n^2-4)}\) otherwise.</p>`],String.raw`Cosine series converges to \(f\) on \([0,2\pi]\) except \(\frac12\cdot(0+(-1))=-\frac12\) at \(x=\pi\). Sine series: the same inside, 0 at \(0\) and \(2\pi\)`),
E("Problem 7","",String.raw`<p>\(f=x\) on \([0,2]\), \(2-x\) on \((2,3]\).</p>`,[],String.raw`Cosine: \(\frac12+\sum\frac{2\big(2n\pi\sin\frac{2n\pi}3+6\cos\frac{2n\pi}3-3(-1)^n-3\big)}{n^2\pi^2}\cos\frac{n\pi x}3\), sum \(f\) on \([0,3]\). Sine: \(\sum\frac{2\big(n\pi((-1)^n-2\cos\frac{2n\pi}3)+6\sin\frac{2n\pi}3\big)}{n^2\pi^2}\sin\frac{n\pi x}3\), sum \(f\) on \([0,3)\), 0 at 3`),
E("Problem 8","",String.raw`<p>\(f=1\) on \([0,1)\), 0 on \([1,3]\), \(-1\) on \((3,5]\).</p>`,[],String.raw`Cosine: \(-\frac15+\sum\frac{2(\sin\frac{n\pi}5+\sin\frac{3n\pi}5)}{n\pi}\cos\frac{n\pi x}5\). Sine: \(\sum\frac{2(1+(-1)^n-\cos\frac{n\pi}5-\cos\frac{3n\pi}5)}{n\pi}\sin\frac{n\pi x}5\). Both give \(\frac12\) at 1 and \(-\frac12\) at 3; cosine gives 1 at 0 and \(-1\) at 5, sine gives 0 there`),
E("Problem 9","",String.raw`<p>\(f=x^2\) on \([0,1)\), 1 on \([1,4]\).</p>`,[],String.raw`Cosine: \(\frac56+\sum\frac{16(n\pi\cos\frac{n\pi}4-4\sin\frac{n\pi}4)}{n^3\pi^3}\cos\frac{n\pi x}4\), sum \(f\) on \([0,4]\) (continuous). Sine coefficients \(\frac{2(32\cos\frac{n\pi}4+8n\pi\sin\frac{n\pi}4-(-1)^nn^2\pi^2-32)}{n^3\pi^3}\), sum 0 at \(x=4\)`),
E("Problem 12","",String.raw`<p>Show the Fourier series of the odd extension of \(g\) on \([-L,L]\) is the sine series of \(g\).</p>`,[String.raw`<p>\(G_o\) is odd, so \(a_n=0\). \(b_n=\frac1L\int_{-L}^LG_o\sin=\frac2L\int_0^Lg\sin\) because \(G_o\sin\) is even.</p>`],"Only sines, with the half-range sine coefficients.")],
mistakes:[String.raw`Using \(\frac1L\) instead of \(\frac2L\) for half-range series.`,String.raw`Expecting the sine series to equal \(f\) at the ends. It is 0 there whatever \(f\) is.`],
check:[{q:String.raw`The sine series of \(f(x)=1\) on \([0,\pi]\) at \(x=\pi\) equals`,o:["1","0","1/2","π"],a:1,why:"Every sin(nπ) is 0."},
{q:"The cosine series of f on [0,L] is the Fourier series of…",o:["the even extension", "the odd extension", "f itself on [−L,L]", "the periodic extension of f′"],a:0,why:"Problem 13."},
{q:"Cosine series of x on [0,π] at x = π gives…",o:["π", "0", "π/2", "−π"],a:0,why:"The cosine series takes f(L−) at L."}]
},
"17.3":{pages:"602–610",
idea:String.raw`<p>You may always integrate a Fourier series term by term. Differentiating is risky: the derivative series of \(x\) on \([-\pi,\pi]\) diverges. It works when \(f\) is continuous, \(f(-L)=f(L)\), and \(f'\) is piecewise smooth.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Theorem 17.4, integration</span><p>If \(f\) is piecewise continuous on \([-L,L]\) with series \(\frac12a_0+\sum(a_n\cos+b_n\sin)\), then for \(x\) in \([-L,L]\)
\[\int_{-L}^xf(t)\,dt=\tfrac12a_0(x+L)+\sum\frac L{n\pi}\Big[a_n\sin\frac{n\pi x}L-b_n\Big(\cos\frac{n\pi x}L-(-1)^n\Big)\Big].\]
The original series need not converge to \(f\) for this to hold.</p></div>
<div class="thm"><span class="lab">Theorem 17.5, differentiation</span><p>If \(f\) is continuous on \([-L,L]\), \(f(-L)=f(L)\), and \(f'\) is piecewise continuous, then at every \(x\) in \((-L,L)\) where \(f''\) exists, the term-by-term derivative of the series converges to \(f'(x)\).</p></div>
<p>The extra condition \(f(-L)=f(L)\) says the periodic extension has no jump. \(x^2\) on \([-2,2]\) qualifies; \(x\) does not.</p>
<p>Theorem 17.6: under the same conditions the Fourier series converges absolutely and uniformly.</p>
<h3>How to use integration</h3>
<p>Integrating a known series gives new series for free. From \(x=\sum\frac{2(-1)^{n+1}}n\sin nx\) on \((-\pi,\pi)\): \(\int_0^xt\,dt=\frac{x^2}2=\sum\frac{2(-1)^{n+1}}{n^2}(1-\cos nx)\), so \(x^2=\frac{\pi^2}3+\sum\frac{4(-1)^n}{n^2}\cos nx\) once you use \(\sum\frac{(-1)^{n+1}}{n^2}=\frac{\pi^2}{12}\).</p>
<p>The integrated series has no constant-free guarantee: the term \(\frac12a_0(x+L)\) is not a Fourier term, so if \(a_0\ne0\) the result is "linear plus a Fourier series".</p>
<h3>Why differentiation can fail</h3>
<p>Differentiating multiplies \(a_n,b_n\) by \(\frac{n\pi}L\). If \(b_n\sim\frac1n\) (a jump in the periodic extension), the new coefficients do not go to 0, so the series cannot converge. Coefficients like \(\frac1{n^2}\) (no jump) survive one differentiation.</p>`,
formulas:[["Integration","always allowed term by term"],["Differentiation","needs f continuous, f(−L) = f(L), f′ piecewise smooth"]],
examples:[
E("Example 17.6","Differentiation fails",String.raw`<p>\(x=\sum\frac{2(-1)^{n+1}}n\sin nx\) on \((-\pi,\pi)\). Differentiate term by term.</p>`,[String.raw`<p>\(\sum2(-1)^{n+1}\cos nx\). The terms don't tend to 0, so this diverges everywhere; it is not the series of \(f'=1\).</p>`,String.raw`<p>Reason: \(f(-\pi)\ne f(\pi)\).</p>`],"divergent series"),
E("Example 17.7","Integration works",String.raw`<p>Integrate the series of \(x\) to get one for \(x^2\).</p>`,
[String.raw`<p>\(\int_{-\pi}^xt\,dt=\frac{x^2-\pi^2}2=\sum\frac{2(-1)^{n+1}}n\int_{-\pi}^x\sin nt\,dt=\sum\frac{2(-1)^{n+1}}{n^2}\big((-1)^n-\cos nx\big)\).</p>`,String.raw`<p>\(\sum\frac{2(-1)^{n+1}(-1)^n}{n^2}=-2\sum\frac1{n^2}=-\frac{\pi^2}3\). Rearrange.</p>`],String.raw`\(x^2=\frac{\pi^2}3+4\sum\frac{(-1)^n}{n^2}\cos nx\)`),
E("Example 17.8","Differentiation works",String.raw`<p>\(x^2=\frac43+\frac{16}{\pi^2}\sum\frac{(-1)^n}{n^2}\cos\frac{n\pi x}2\) on \([-2,2]\). Differentiate.</p>`,[String.raw`<p>\(x^2\) is continuous with equal end values. Term by term: \(2x=\frac8\pi\sum\frac{(-1)^{n+1}}n\sin\frac{n\pi x}2\), which is the correct series of \(2x\).</p>`],String.raw`\(2x=\frac{8}{\pi}\sum\frac{(-1)^{n+1}}{n}\sin\frac{n\pi x}{2}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=0\) on \([-\pi,0]\), \(x\) on \((0,\pi]\). Series.</p>`,[String.raw`<p>\(a_0=\frac\pi2\), \(a_n=\frac{(-1)^n-1}{\pi n^2}\), \(b_n=\frac{(-1)^{n+1}}n\).</p>`],String.raw`\(\frac\pi4+\sum\Big[\frac{(-1)^n-1}{\pi n^2}\cos nx+\frac{(-1)^{n+1}}n\sin nx\Big]\)`),
E("Problem 2","",String.raw`<p>\(|x|\) on \([-1,1]\): series, and differentiate.</p>`,[String.raw`<p>\(a_0=1\), \(a_n=\frac{2((-1)^n-1)}{n^2\pi^2}\). \(|x|\) is continuous with \(f(-1)=f(1)\), so term-by-term differentiation is justified.</p>`],String.raw`\(|x|=\frac12-\frac4{\pi^2}\sum_{n\ \text{odd}}\frac{\cos n\pi x}{n^2}\); derivative \(\frac4\pi\sum_{n\ \text{odd}}\frac{\sin n\pi x}n\), the square wave \(\operatorname{sgn}x\)`),
E("Problem 3","",String.raw`<p>\(x\sin x\) on \([-\pi,\pi]\).</p>`,[String.raw`<p>Even. \(a_0=2\), \(a_1=-\frac12\), \(a_n=\frac{2(-1)^{n+1}}{n^2-1}\) for \(n\ge2\). Continuous with equal ends, so its derivative series is the series of \(\sin x+x\cos x\).</p>`],String.raw`\(1-\frac12\cos x+\sum_{n\ge2}\frac{2(-1)^{n+1}}{n^2-1}\cos nx\)`),
E("Problem 4","",String.raw`<p>\(x^2\) on \([-3,3]\), differentiate.</p>`,[String.raw`<p>Example 17.3: \(3+\frac{36}{\pi^2}\sum\frac{(-1)^n}{n^2}\cos\frac{n\pi x}3\). Differentiate.</p>`],String.raw`\(2x=\frac{12}\pi\sum\frac{(-1)^{n+1}}n\sin\frac{n\pi x}3\)`),
E("Check","Integrate the series of x",String.raw`<p>Use \(x=\sum_{n\ge1}\frac{2(-1)^{n+1}}n\sin nx\) on \((-\pi,\pi)\) to get the Fourier series of \(x^2\).</p>`,[String.raw`<p>Integrate from 0 to \(x\): \(\frac{x^2}2=\sum\frac{2(-1)^{n+1}}{n^2}-\sum\frac{2(-1)^{n+1}}{n^2}\cos nx\).</p>`,String.raw`<p>The constant is \(2\cdot\frac{\pi^2}{12}=\frac{\pi^2}6\) (it must equal \(\frac12\cdot\) the average of \(x^2\), i.e. \(\frac{\pi^2}6\)).</p>`],String.raw`\(x^2=\frac{\pi^2}3+\sum\frac{4(-1)^n}{n^2}\cos nx\) on \([-\pi,\pi]\)`)],
mistakes:[String.raw`Differentiating the sawtooth series. Check \(f(-L)=f(L)\) first.`],
check:[{q:String.raw`Which series may be differentiated term by term on \([-\pi,\pi]\)?`,o:["x","x²","a square wave","e^x"],a:1,why:"Only x² is continuous with equal end values."},
{q:"Term-by-term differentiation of the series of x on [−π,π]…",o:["diverges", "gives 1", "gives 0", "gives cos x"],a:0,why:"Σ2(−1)^{n+1}cos nx does not converge."},
{q:"Term-by-term integration of a Fourier series is…",o:["always allowed for piecewise continuous f", "never allowed", "allowed only if f is even", "allowed only if a₀ = 0"],a:0,why:"Theorem 17.4."}]
},
"17.4":{pages:"610–616",
idea:String.raw`<p>The coefficients measure how much of each frequency is in \(f\). Parseval says the energy of \(f\) equals the sum of the energies of its components. That gives exact sums of series like \(\sum1/n^4\), and it says the partial Fourier sum is the best least-squares approximation of its size.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Bessel and Parseval (Theorems 17.7, 17.8)</span>
<p>For \(f\) square integrable on \([-L,L]\):
\[\frac12a_0^2+\sum_{n=1}^N(a_n^2+b_n^2)\le\frac1L\int_{-L}^Lf^2\,dx\quad\text{(Bessel)},\]
and for piecewise smooth \(f\) equality holds as \(N\to\infty\) (Parseval):
\[\frac12a_0^2+\sum_{n=1}^\infty(a_n^2+b_n^2)=\frac1L\int_{-L}^Lf(x)^2\,dx.\]
Consequence: \(a_n,b_n\to0\) (Riemann's lemma).</p></div>
<div class="note"><span class="lab">Least squares (17.4.1)</span><p>Among all trigonometric polynomials of degree \(N\), the one that minimizes \(\int_{-L}^L(f-T_N)^2dx\) is the \(N\)th partial sum of the Fourier series. The minimum error is \(\int f^2-L\big[\frac12a_0^2+\sum_1^N(a_n^2+b_n^2)\big]\).</p></div>`,
formulas:[["Parseval","\\(\\frac12a_0^2+\\sum(a_n^2+b_n^2)=\\frac1L\\int_{-L}^Lf^2\\)"],["Basel","\\(\\sum\\frac1{n^2}=\\frac{\\pi^2}6\\)"],["From x²","\\(\\sum\\frac1{n^4}=\\frac{\\pi^4}{90}\\)"]],
examples:[
E("Example 17.9","Sum of 1/n⁴",String.raw`<p>Use \(x^2=\frac{\pi^2}3+\sum\frac{4(-1)^n}{n^2}\cos nx\) on \([-\pi,\pi]\).</p>`,
[String.raw`<p>\(a_0=\frac{2\pi^2}3\), \(a_n=\frac{4(-1)^n}{n^2}\), \(b_n=0\).</p>`,String.raw`<p>Parseval: \(\frac{2\pi^4}9+\sum\frac{16}{n^4}=\frac1\pi\int_{-\pi}^\pi x^4dx=\frac{2\pi^4}5\).</p>`,String.raw`<p>\(16\sum\frac1{n^4}=\frac{2\pi^4}5-\frac{2\pi^4}9=\frac{8\pi^4}{45}\).</p>`],String.raw`\(\sum\frac1{n^4}=\frac{\pi^4}{90}\)`),
E("Example 17.10","",String.raw`<p>\(\cos(x/2)\) on \([-\pi,\pi]\). Use Parseval to sum \(\sum\frac1{(4n^2-1)^2}\).</p>`,
[String.raw`<p>\(a_0=\frac4\pi\), \(a_n=\frac{4(-1)^{n+1}}{\pi(4n^2-1)}\).</p>`,String.raw`<p>\(\frac1\pi\int_{-\pi}^\pi\cos^2\frac x2dx=1\). So \(\frac8{\pi^2}+\frac{16}{\pi^2}\sum\frac1{(4n^2-1)^2}=1\).</p>`],String.raw`\(\sum\frac{1}{(4n^2-1)^2}=\frac{\pi^2-8}{16}\)`)],
problems:[E("Problem 2","Riemann's lemma",String.raw`<p>For piecewise smooth \(f\), show \(\int_{-L}^Lf\cos\frac{n\pi x}L\to0\) and \(\int_{-L}^Lf\sin\frac{n\pi x}L\to0\).</p>`,[String.raw`<p>Those integrals are \(La_n\) and \(Lb_n\).</p>`,String.raw`<p>Bessel's inequality says \(\sum(a_n^2+b_n^2)\) converges, so its terms go to 0.</p>`],String.raw`\(a_n\to0\) and \(b_n\to0\)`),
E("Problem 1","Bessel for cosine series",String.raw`<p>Derive Bessel's inequality for the cosine series of \(f\) on \([0,L]\).</p>`,[String.raw`<p>Expand \(0\le\int_0^L\big(f-\frac{a_0}2-\sum_1^Na_n\cos\frac{n\pi x}L\big)^2dx\) using orthogonality: \(\int_0^L\cos^2=\frac L2\).</p>`,String.raw`<p>You get \(0\le\int_0^Lf^2-\frac L2\big[\frac{a_0^2}2+\sum_1^Na_n^2\big]\).</p>`],String.raw`\(\frac{a_0^2}2+\sum_{n=1}^\infty a_n^2\le\frac2L\int_0^Lf^2\,dx\)`),
E("Parseval","Sum of 1/n² from x",String.raw`<p>Apply Parseval to \(f=x\) on \([-\pi,\pi]\).</p>`,[String.raw`<p>\(a_n=0\), \(b_n=\frac{2(-1)^{n+1}}n\), so \(\sum b_n^2=4\sum\frac1{n^2}\).</p>`,String.raw`<p>\(\frac1\pi\int_{-\pi}^\pi x^2dx=\frac{2\pi^2}3\).</p>`],String.raw`\(\sum\frac1{n^2}=\frac{\pi^2}6\)`),
E("Problem 3","Best cosine approximation",String.raw`<p>On \([0,L]\), which combination \(\sum_{n=0}^Nk_n\sqrt{2/L}\cos\frac{n\pi x}L\) is closest to \(f\) in mean square?</p>`,[String.raw`<p>Same completing-the-square argument as 17.4.1 (these functions are orthonormal for \(n\ge1\); use \(\sqrt{1/L}\) for \(n=0\)).</p>`],"The one whose k_n are the cosine coefficients of f in that normalised basis, i.e. the Nth partial cosine sum.")],
more:"The book's Problems 1 to 4 here are derivations (Bessel for cosine series, Riemann's lemma, least squares on [0, L]).",
mistakes:[String.raw`Forgetting the \(\frac12\) on \(a_0^2\), or the \(\frac1L\) on the integral.`],
check:[{q:"Parseval's identity says the Fourier coefficients",o:["sum to f(0)","are square summable, with sum of squares tied to ∫f²","alternate in sign","are all positive"],a:1,why:"½a₀² + Σ(aₙ²+bₙ²) = (1/L)∫f², so the squares must sum to something finite."},
{q:"Bessel's inequality bounds ½a₀² + Σ(aₙ²+bₙ²) by…",o:["(1/L)∫f²", "∫|f|", "max |f|", "f(0)²"],a:0,why:"Theorem 17.7."},
{q:"Among trigonometric polynomials of degree N, the best mean-square approximation of f is…",o:["its Nth Fourier partial sum", "its Taylor polynomial", "the Cesàro sum", "the interpolating polynomial"],a:0,why:"Least-squares property."}]
},
"17.5":{pages:"616–620",
idea:String.raw`<p>Combine each \(a_n\cos+b_n\sin\) pair into one cosine with an amplitude and a phase shift: \(c_n\cos(n\omega_0x+\delta_n)\). Plotting \(c_n\) against \(n\omega_0\) is the amplitude spectrum: it shows which frequencies the signal contains.</p>`,
body:String.raw`
<p>For \(f\) of fundamental period \(p\), let \(\omega_0=2\pi/p\). Coefficients can be computed over any interval of length \(p\), for example \([0,p]\):
\[a_n=\frac2p\int_0^pf(x)\cos n\omega_0x\,dx,\qquad b_n=\frac2p\int_0^pf(x)\sin n\omega_0x\,dx.\]</p>
<div class="key"><span class="lab">Phase angle form</span>
<p>\[f(x)\sim\frac12a_0+\sum_{n=1}^\infty c_n\cos(n\omega_0x+\delta_n),\qquad c_n=\sqrt{a_n^2+b_n^2},\quad\tan\delta_n=-\frac{b_n}{a_n}.\]
Choose \(\delta_n\) by the signs: \(\cos\delta_n=a_n/c_n\), \(\sin\delta_n=-b_n/c_n\). Then \(c_n\) is the amplitude and \(\delta_n\) the phase of the \(n\)th harmonic. If \(a_n=0\) and \(b_n\gt0\), \(\delta_n=-\pi/2\).</p></div>
<h3>Reading a spectrum</h3>
<p>The amplitude spectrum is a set of vertical lines at \(\omega=0,\omega_0,2\omega_0,\dots\) with heights \(\frac12|a_0|,c_1,c_2,\dots\). Large \(c_n\) at high \(n\) means sharp features (jumps, corners). A function with a jump has \(c_n\sim\frac1n\); a continuous function with a corner has \(c_n\sim\frac1{n^2}\).</p>
<div class="note"><span class="lab">Getting \(\delta_n\) right</span><p>\(a_n\cos\theta+b_n\sin\theta=c_n\cos(\theta+\delta_n)\) needs \(c_n\cos\delta_n=a_n\) and \(-c_n\sin\delta_n=b_n\). Use both signs (or atan2), not only \(\arctan(-b_n/a_n)\), which loses a quadrant.</p></div>`,
formulas:[["Fundamental frequency","\\(\\omega_0=2\\pi/p\\)"],["Amplitude","\\(c_n=\\sqrt{a_n^2+b_n^2}\\)"],["Phase","\\(\\cos\\delta_n=a_n/c_n,\\ \\sin\\delta_n=-b_n/c_n\\)"]],
examples:[
E("Example 17.11","",String.raw`<p>\(f(x)=x^2\) on \([0,3)\), period 3.</p>`,
[String.raw`<p>\(\omega_0=\frac{2\pi}3\). \(a_0=\frac23\int_0^3x^2dx=6\), \(a_n=\frac{9}{n^2\pi^2}\), \(b_n=-\frac{9}{n\pi}\).</p>`,String.raw`<p>\(c_n=\frac9{n^2\pi^2}\sqrt{1+n^2\pi^2}\). \(\tan\delta_n=n\pi\), with \(\cos\delta_n\gt0\), \(\sin\delta_n\gt0\): \(\delta_n=\arctan(n\pi)\).</p>`],String.raw`\(3+\sum\frac{9\sqrt{1+n^2\pi^2}}{n^2\pi^2}\cos\big(\frac{2n\pi x}3+\arctan n\pi\big)\)`)],
problems:[
E("Problem 4","",String.raw`<p>\(f=x\) on \([0,2)\), period 2.</p>`,[String.raw`<p>\(\omega_0=\pi\). \(a_0=2\), \(a_n=0\), \(b_n=-\frac2{n\pi}\).</p>`,String.raw`<p>\(c_n=\frac2{n\pi}\); \(\cos\delta_n=0\), \(\sin\delta_n=1\): \(\delta_n=\frac\pi2\).</p>`],String.raw`\(1+\sum\frac2{n\pi}\cos\big(n\pi x+\frac\pi2\big)\)`),
E("Problem 5","",String.raw`<p>\(1\) on \([0,1)\), \(0\) on \([1,2)\), period 2.</p>`,[String.raw`<p>\(a_0=1\), \(a_n=0\), \(b_n=\frac{1-(-1)^n}{n\pi}\).</p>`],String.raw`\(\frac12+\sum_{n\ \text{odd}}\frac2{n\pi}\cos\big(n\pi x-\frac\pi2\big)\)`),
E("Problem 6","",String.raw`<p>\(3x^2\) on \([0,4)\), period 4.</p>`,[String.raw`<p>\(\omega_0=\frac\pi2\). \(a_0=32\), \(a_n=\frac{48}{n^2\pi^2}\), \(b_n=-\frac{48}{n\pi}\).</p>`],String.raw`\(16+\sum\frac{48\sqrt{1+n^2\pi^2}}{n^2\pi^2}\cos\big(\frac{n\pi x}2+\arctan n\pi\big)\)`),
E("Problem 8","",String.raw`<p>\(\cos\pi x\) on \([0,1)\), period 1.</p>`,[String.raw`<p>\(\omega_0=2\pi\). \(a_n=0\) for all \(n\), \(b_n=\frac{8n}{\pi(4n^2-1)}\).</p>`],String.raw`\(\sum\frac{8n}{\pi(4n^2-1)}\cos\big(2n\pi x-\frac\pi2\big)\)`)],
mistakes:[String.raw`Taking \(\delta_n=\arctan(-b_n/a_n)\) without checking the quadrant.`],
check:[{q:String.raw`If \(a_n=3\), \(b_n=4\), the amplitude \(c_n\) is`,o:["7","5","1","12"],a:1,why:"√(9+16)."},
{q:"Amplitude of the nth harmonic is…",o:["√(aₙ²+bₙ²)", "aₙ + bₙ", "aₙbₙ", "|aₙ|"],a:0,why:"cₙ = √(aₙ²+bₙ²)."},
{q:"For period p, the fundamental frequency ω₀ is…",o:["2π/p", "p/2π", "π/p", "p"],a:0,why:""}]
},
"17.6":{pages:"620–623",
idea:String.raw`<p>Write \(\cos\) and \(\sin\) with exponentials and the series becomes \(\sum_{n=-\infty}^\infty d_ne^{in\pi x/L}\). One coefficient formula instead of three, and \(|d_n|\) is half the amplitude.</p>`,
body:String.raw`
<div class="key"><span class="lab">Complex Fourier series</span>
<p>For \(f\) of period \(2L\) (\(\omega_0=\pi/L\)):
\[f(x)\sim\sum_{n=-\infty}^\infty d_ne^{in\omega_0x},\qquad d_n=\frac1{2L}\int_{-L}^Lf(x)e^{-in\omega_0x}\,dx\]
(any interval of length \(2L\) works).</p>
<p>Links to the real form: \(d_0=\frac12a_0\), \(d_n=\frac12(a_n-ib_n)\), \(d_{-n}=\overline{d_n}\) for real \(f\). So \(|d_n|=\frac12c_n\).</p></div>
<p>The frequency spectrum is the plot of \(|d_n|\) at the frequencies \(n\omega_0\), for both positive and negative \(n\).</p>
<h3>Computing \(d_n\) directly</h3>
<p>Example: \(f=x\) on \([-\pi,\pi]\). \(d_0=0\); for \(n\ne0\), integrate by parts: \(d_n=\frac1{2\pi}\int_{-\pi}^\pi xe^{-inx}dx=\frac{(-1)^ni}n\). Check with the real form: \(\frac12(a_n-ib_n)=\frac12\big(0-i\frac{2(-1)^{n+1}}n\big)=\frac{(-1)^ni}n\).</p>
<p>Always compute \(d_0\) separately: the general formula usually has \(n\) in a denominator.</p>
<div class="key"><span class="lab">Parseval in complex form</span><p>\(\sum_{n=-\infty}^\infty|d_n|^2=\frac1{2L}\int_{-L}^L|f|^2dx\).</p></div>`,
formulas:[["Series","\\(\\sum d_ne^{in\\omega_0x}\\)"],["Coefficients","\\(d_n=\\frac1{2L}\\int f e^{-in\\omega_0x}dx\\)"],["Real link","\\(d_n=\\frac12(a_n-ib_n)\\)"]],
examples:[
E("Example 17.12","",String.raw`<p>\(f=x\) on \([-1,1)\), period 2.</p>`,
[String.raw`<p>\(\omega_0=\pi\), \(d_0=0\) (odd). For \(n\ne0\): \(d_n=\frac12\int_{-1}^1xe^{-in\pi x}dx=\frac{i(-1)^n}{n\pi}\).</p>`,String.raw`<p>Check with the real form: \(b_n=\frac{2(-1)^{n+1}}{n\pi}\), \(d_n=-\frac i2b_n\). Same.</p>`],String.raw`\(\sum_{n\ne0}\frac{i(-1)^n}{n\pi}e^{in\pi x}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(2x\) on \([0,3)\), period 3.</p>`,[String.raw`<p>\(\omega_0=\frac{2\pi}3\). \(d_0=\frac13\int_0^32x\,dx=3\). \(d_n=\frac13\int_0^32xe^{-2in\pi x/3}dx=\frac{3i}{n\pi}\).</p>`],String.raw`\(3+\sum_{n\ne0}\frac{3i}{n\pi}e^{2in\pi x/3}\); 3 at the jumps \(x=3k\)`),
E("Problem 2","",String.raw`<p>\(x^2\) on \([0,2)\), period 2.</p>`,[],String.raw`\(d_0=\frac43\), \(d_n=\frac{2(1+in\pi)}{n^2\pi^2}\); series \(\sum d_ne^{in\pi x}\), equal to 2 at \(x=2k\)`),
E("Problem 3","",String.raw`<p>\(0\) on \([0,1)\), \(1\) on \([1,4)\), period 4.</p>`,[],String.raw`\(d_0=\frac34\), \(d_n=\frac{i}{2n\pi}\big(1-e^{-in\pi/2}\big)\)`),
E("Problem 4","",String.raw`<p>\(1-x\) on \([0,6)\), period 6.</p>`,[],String.raw`\(d_0=-2\), \(d_n=-\frac{3i}{n\pi}\)`),
E("Problem 5","",String.raw`<p>\(-1\) on \([0,2)\), \(2\) on \([2,4)\), period 4.</p>`,[String.raw`<p>\(f=\frac12-\frac32s(x)\), where \(s\) is the \(\pm1\) square wave with \(d_n=-\frac{2i}{n\pi}\) for odd \(n\).</p>`],String.raw`\(d_0=\frac12\), \(d_n=\frac{3i}{n\pi}\) for odd \(n\), 0 for even \(n\ne0\)`),
E("Problem 6","",String.raw`<p>\(e^{-x}\) on \([0,5)\), period 5.</p>`,[String.raw`<p>\(d_n=\frac15\int_0^5e^{-x(1+2in\pi/5)}dx=\frac{1-e^{-5}}{5+2in\pi}\).</p>`],String.raw`\(\sum_{-\infty}^{\infty}\frac{1-e^{-5}}{5+2n\pi i}e^{2in\pi x/5}\)`),
E("Problem 7","Triangle wave",String.raw`<p>\(x\) on \([0,1)\), \(2-x\) on \([1,2)\), period 2.</p>`,[],String.raw`\(d_0=\frac12\), \(d_n=-\frac2{n^2\pi^2}\) for odd \(n\), 0 for even \(n\ne0\)`)],
mistakes:[String.raw`Using \(\frac1L\) instead of \(\frac1{2L}\).`,String.raw`Forgetting the minus sign in \(e^{-in\omega_0x}\) in the coefficient integral.`],
check:[{q:String.raw`For real \(f\), \(d_{-n}\) equals`,o:["dₙ","−dₙ","the conjugate of dₙ","0"],a:2,why:"d₋ₙ uses e^{+inω₀x}, the conjugate of e^{−inω₀x}, and f is real."},
{q:"|dₙ| equals…",o:["half the amplitude cₙ", "cₙ", "2cₙ", "aₙ"],a:0,why:"dₙ = ½(aₙ − ibₙ)."},
{q:"d₀ equals…",o:["½a₀, the average of f", "a₀", "0 always", "b₀"],a:0,why:""}]
},
"17.7":{pages:"623–628",
idea:String.raw`<p>Multiply the \(j\)th coefficient by a weight \(Z(j/N)\) that tapers to small values near \(|j|=N\). The high frequencies, which cause the Gibbs ringing, are damped. Averaging the partial sums (Cesàro) is the simplest such filter.</p>`,
body:String.raw`
<p>A filtered partial sum is \(\sum_{j=-N}^NZ\big(\frac jN\big)d_je^{ij\pi t/L}\), with \(Z\) even and continuous on \([-1,1]\), \(Z(0)=1\).</p>
<ul><li><b>Cesàro</b>: \(\sigma_N=\frac1N\sum_{k=0}^{N-1}S_k\), which is the filter \(Z(t)=1-|t|\). For a \(2\pi\)-periodic integrable \(f\), \(\sigma_N(t)\to f(t)\) wherever \(f\) is continuous (Fejér), and there is no overshoot.</li>
<li><b>Hamming</b>: \(Z(t)=0.54+0.46\cos\pi t\).</li>
<li><b>Gauss</b>: \(Z(t)=e^{-\alpha\pi^2t^2}\).</li></ul>
<div class="w" data-w="fourier" data-o='{"f":"square","n":15,"filter":true,"title":"Filtered partial sums"}'></div>
<p>Switch the filter in the plot: the Cesàro sum loses the overshoot but rounds the corner more; Hamming is a compromise.</p>
<h3>Why Cesàro removes the overshoot</h3>
<p>Averaging \(S_0,\dots,S_{N-1}\) gives
\[\sigma_N=\frac{a_0}2+\sum_{n=1}^{N-1}\Big(1-\frac nN\Big)(a_n\cos+b_n\sin).\]
Equivalently \(\sigma_N=\frac1{2\pi}\int f(t)F_N(x-t)dt\) with the Fejér kernel \(F_N\ge0\). A positive kernel is an average of \(f\), so \(\sigma_N\) stays between the minimum and maximum of \(f\): no Gibbs spike. The price is slower convergence (error \(\sim\frac1N\)).</p>
<p>Filters are used in audio and broadcasting: a Gaussian band-stop filter centred on a frequency (and its multiples) suppresses that tone, like the World Cup vuvuzelas.</p>`,
formulas:[["Filtered sum","\\(\\sum_{-N}^NZ(j/N)d_je^{ij\\pi t/L}\\)"],["Cesàro","\\(Z(t)=1-|t|\\)"],["Hamming","\\(Z=0.54+0.46\\cos\\pi t\\)"],["Gauss","\\(Z=e^{-\\alpha\\pi^2t^2}\\)"]],
examples:[
E("Text","Cesàro as a filter",String.raw`<p>Show \(\sigma_N=\sum_{|j|\lt N}\big(1-\frac{|j|}N\big)d_je^{ij\pi t/L}\).</p>`,
[String.raw`<p>\(\sigma_N=\frac1N\sum_{k=0}^{N-1}\sum_{|j|\le k}d_je^{\cdots}\). The term \(j\) appears in \(S_k\) for \(k=|j|,\dots,N-1\): that's \(N-|j|\) times.</p>`],String.raw`weight \(\frac{N-|j|}{N}=1-\frac{|j|}N\)`)],
problems:[E("Problem 1","",String.raw`<p>\(f=-1\) on \([-2,0)\), \(1\) on \([0,2)\). Write the 5th partial sum and the 5th Cesàro sum.</p>`,[String.raw`<p>Odd: \(b_n=\frac{2(1-(-1)^n)}{n\pi}\), so \(b_1=\frac4\pi\), \(b_3=\frac4{3\pi}\), even \(b_n=0\).</p>`,String.raw`<p>\(S_5\) uses \(n\le5\); \(\sigma_5\) uses \(n\le4\) with weights \(1-\frac n5\): \(\frac45\) on \(n=1\), \(\frac25\) on \(n=3\).</p>`],String.raw`\(S_5=\frac4\pi\big(\sin\frac{\pi x}2+\frac13\sin\frac{3\pi x}2+\frac15\sin\frac{5\pi x}2\big)\), \(\sigma_5=\frac4\pi\big(\frac45\sin\frac{\pi x}2+\frac2{15}\sin\frac{3\pi x}2\big)\)`),
E("Problem 3","",String.raw`<p>\(f=-1\) on \([-1,-\frac12)\), 0 on \([-\frac12,\frac12)\), 1 on \([\frac12,1)\). Coefficients.</p>`,[],String.raw`Odd, \(b_n=\frac{2(\cos\frac{n\pi}2-(-1)^n)}{n\pi}\); Cesàro weight \(1-\frac nN\) on each`),
E("Problem 5","",String.raw`<p>\(f=2+t\) on \([-1,0)\), 7 on \([0,1)\). Coefficients.</p>`,[],String.raw`\(\frac{a_0}2=\frac{17}4\), \(a_n=\frac{1-(-1)^n}{n^2\pi^2}\), \(b_n=\frac{5-6(-1)^n}{n\pi}\)`),
E("Problem 7","",String.raw`<p>\(f=t\) on \([-2,0)\), \(2+t\) on \([0,2)\): partial, Cesàro, Hamming and Gauss sums (\(N=5\), \(\alpha=1\)).</p>`,[String.raw`<p>\(f=t+2H(t)\): \(\frac{a_0}2=1\), \(a_n=0\), \(b_n=\frac{2-6(-1)^n}{n\pi}\).</p>`,String.raw`<p>Multiply \(b_n\) by \(Z(\frac n5)\): Cesàro \(1-\frac n5\), Hamming \(0.54+0.46\cos\frac{n\pi}5\), Gauss \(e^{-\pi^2n^2/25}\).</p>`],String.raw`\(1+\sum_{n\le5}Z(\tfrac n5)\frac{2-6(-1)^n}{n\pi}\sin\frac{n\pi t}2\)`)],
more:"The book's problems here are plotting exercises; the widget above does the square wave case with all three filters.",
check:[{q:"The Cesàro filter weights the j-th term by",o:["1","1 − |j|/N","e^(−j²)","cos(πj/N)"],a:1,why:"Averaging S₀…S_{N−1} counts the j-th term in N−|j| of the N sums."},
{q:"The Cesàro sum avoids the Gibbs overshoot because…",o:["its kernel is nonnegative", "it uses more terms", "it drops the constant term", "it uses sines only"],a:0,why:"A nonnegative kernel averages f."},
{q:"The Hamming filter is Z(t) =…",o:["0.54 + 0.46 cos πt", "1 − |t|", "e^{−απ²t²}", "cos πt"],a:0,why:""}]}
}
});
})();
