(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(5,{
intro:String.raw`<p>The heat equation \(u_t=ku_{xx}\) describes temperature in a bar (or any diffusing quantity). Every problem in this chapter is solved the same way: separate variables, solve a Sturm–Liouville problem in \(x\) (Chapter 4), get \(e^{-\lambda kt}\) in time, then fit the initial temperature with a Fourier series or Fourier integral.</p>`,
map:String.raw`<ul><li>5.1: bounded bar, four kinds of ends, nonzero end temperatures, convection terms.</li><li>5.2: a heat source \(F(x,t)\).</li><li>5.3: the whole real line (Fourier integral, heat kernel).</li><li>5.4: a half-line (sine and cosine integrals).</li><li>5.5: a rectangular plate (double series).</li></ul>`,
sections:{
"5.1":{pages:"141–155",
idea:String.raw`<p>Put \(u=X(x)T(t)\). Then \(X''+\lambda X=0\) with the end conditions, and \(T'+\lambda kT=0\), so \(T=e^{-\lambda kt}\). The ends decide the eigenfunctions; the initial temperature decides the coefficients.</p>`,
body:String.raw`
<div class="def"><span class="lab">The model</span><p>\(u_t=ku_{xx}\) on \(0\lt x\lt L\), \(t\gt0\), with \(u(x,0)=f(x)\) and a condition at each end. \(k\gt0\) is the diffusivity.</p></div>
<div class="key"><span class="lab">The recipe</span><ol>
<li>Separate: \(\frac{T'}{kT}=\frac{X''}X=-\lambda\).</li>
<li>Solve \(X''+\lambda X=0\) with the end conditions (Chapter 4 table).</li>
<li>\(T_n=e^{-\lambda_nkt}\).</li>
<li>Superpose \(u=\sum c_nX_n(x)e^{-\lambda_nkt}\) and pick \(c_n\) so \(u(x,0)=f\).</li></ol></div>
<h3>Ends held at zero</h3>
<div class="key"><span class="lab">\(u(0,t)=u(L,t)=0\)</span><p>\[u=\sum_{n=1}^\infty b_n\sin\frac{n\pi x}Le^{-n^2\pi^2kt/L^2}\]
\[b_n=\frac2L\int_0^Lf(\xi)\sin\frac{n\pi\xi}Ld\xi.\]</p></div>
<div class="w" data-w="heat"></div>
<p>High modes die fastest (rate \(\propto n^2\)), so the profile smooths out quickly and then decays like the first mode.</p>
<h3>Insulated ends</h3>
<div class="key"><span class="lab">\(u_x(0,t)=u_x(L,t)=0\)</span><p>\[u=\frac12a_0+\sum_{n=1}^\infty a_n\cos\frac{n\pi x}Le^{-n^2\pi^2kt/L^2}\]
\[a_n=\frac2L\int_0^Lf\cos\frac{n\pi\xi}L.\]
As \(t\to\infty\), \(u\to\frac12a_0\), the average of \(f\): no heat escapes.</p></div>
<h3>Other ends</h3>
<ul><li>\(u(0,t)=0\), \(u_x(L,t)=0\): eigenfunctions \(\sin\frac{(2n-1)\pi x}{2L}\).</li>
<li>Radiating end \(u_x(L,t)=-Au(L,t)\): \(\sin\frac{z_nx}L\) with \(\tan z=-\frac z{AL}\); coefficients \(c_n=\frac{\int_0^Lf\sin(z_n\xi/L)}{\int_0^L\sin^2(z_n\xi/L)}\).</li></ul>
<h3>Ends at nonzero temperatures</h3>
<div class="key"><span class="lab">\(u(0,t)=T_1\), \(u(L,t)=T_2\)</span><p>Write \(u=v+\psi(x)\) with the steady state \(\psi=T_1+\frac{T_2-T_1}Lx\). Then \(v\) has zero ends and initial data \(f-\psi\). Solve for \(v\) as above.</p></div>
<p>This trick fails for two insulated ends with nonzero flux: \(\psi\) would need two different slopes.</p>
<h3>Convection and loss terms</h3>
<div class="key"><span class="lab">\(u_t=k(u_{xx}+Au_x+Bu)\)</span><p>Put \(u=e^{\alpha x+\beta t}v\) with \(\alpha=-\frac A2\), \(\beta=k\big(B-\frac{A^2}4\big)\). Then \(v_t=kv_{xx}\), same zero ends, \(v(x,0)=e^{-\alpha x}f(x)\).</p></div>`,
formulas:[["Zero ends","\\(\\sum b_n\\sin\\frac{n\\pi x}Le^{-n^2\\pi^2kt/L^2}\\)"],["Insulated","\\(\\frac{a_0}2+\\sum a_n\\cos\\frac{n\\pi x}Le^{-n^2\\pi^2kt/L^2}\\)"],["Steady state","\\(\\psi=T_1+\\frac{T_2-T_1}Lx\\)"],["Convection","\\(u=e^{-Ax/2+k(B-A^2/4)t}v\\)"]],
examples:[
E("Example 5.1","Zero ends",String.raw`<p>\(u_t=\frac14u_{xx}\), \(0\lt x\lt1\), zero ends, \(u(x,0)=x\cos\frac{\pi x}2\).</p>`,
[String.raw`<p>\(b_n=2\int_0^1\xi\cos\frac{\pi\xi}2\sin n\pi\xi\,d\xi=\frac{32(-1)^{n+1}n}{\pi^2(4n^2-1)^2}\).</p>`,String.raw`<p>\(\lambda_nk=\frac{n^2\pi^2}4\).</p>`],String.raw`\(u=\sum\frac{32(-1)^{n+1}n}{\pi^2(4n^2-1)^2}\sin(n\pi x)e^{-n^2\pi^2t/4}\)`),
E("Example 5.2","Insulated ends, hot left half",String.raw`<p>Insulated ends, \(f=T\) on \([0,\frac L2]\), 0 on \((\frac L2,L]\).</p>`,
[String.raw`<p>\(a_0=\frac2L\int_0^{L/2}T=T\).</p>`,String.raw`<p>\(a_n=\frac2L\int_0^{L/2}T\cos\frac{n\pi\xi}L=\frac{2T}{n\pi}\sin\frac{n\pi}2\).</p>`,String.raw`<p>As \(t\to\infty\) only \(\frac T2\) is left.</p>`],String.raw`\(u=\frac T2+\frac{2T}\pi\sum\frac1n\sin\frac{n\pi}2\cos\frac{n\pi x}Le^{-n^2\pi^2kt/L^2}\to\frac T2\)`),
E("Example 5.4","Ends at 1 and 5",String.raw`<p>\(u_t=7u_{xx}\), \(0\lt x\lt1\), \(u(0,t)=1\), \(u(1,t)=5\), \(u(x,0)=x^2+3x+1\).</p>`,
[String.raw`<p>\(\psi=1+4x\). Then \(v(x,0)=x^2+3x+1-1-4x=x(x-1)\).</p>`,String.raw`<p>\(b_n=2\int_0^1\xi(\xi-1)\sin n\pi\xi\,d\xi=\frac{4((-1)^n-1)}{n^3\pi^3}\).</p>`],String.raw`\(u=1+4x+\sum\frac{4((-1)^n-1)}{n^3\pi^3}\sin(n\pi x)e^{-7n^2\pi^2t}\)`),
E("Example 5.5","Convection term",String.raw`<p>\(u_t=4(u_{xx}+2u_x+2u)\), \(0\lt x\lt\pi\), zero ends, \(u(x,0)=\sin3x\).</p>`,
[String.raw`<p>\(A=B=2\): \(\alpha=-1\), \(\beta=4(2-1)=4\). \(u=e^{-x+4t}v\).</p>`,String.raw`<p>\(v_t=4v_{xx}\), \(v(x,0)=e^x\sin3x\). \(b_n=\frac2\pi\int_0^\pi e^\xi\sin3\xi\sin n\xi\,d\xi=-\frac{12n(1+e^\pi(-1)^n)}{\pi(n^4+16n^2+100)}\).</p>`],String.raw`\(u=e^{-x+4t}\sum b_n\sin(nx)e^{-4n^2t}\)`),
E("5.1.3","Radiating end",String.raw`<p>\(u_t=ku_{xx}\), \(0\lt x\lt1\), \(u(0,t)=0\), \(u_x(1,t)=-u(1,t)\), \(u(x,0)=1\).</p>`,
[String.raw`<p>\(X''+\lambda X=0\), \(X(0)=0\), \(X'(1)+X(1)=0\): \(X=\sin zx\) with \(\tan z=-z\) (Example 4.4 with \(A=L=1\)).</p>`,String.raw`<p>Roots: \(z_1\approx2.0288\), \(z_2\approx4.9132\), \(z_3\approx7.9787\), each a bit above \(\frac{(2n-1)\pi}2\).</p>`,String.raw`<p>\(c_n=\frac{\int_0^1\sin z_nx\,dx}{\int_0^1\sin^2z_nx\,dx}\): \(c_1\approx1.189\), \(c_2\approx0.313\).</p>`],String.raw`\(u=\sum c_n\sin(z_nx)e^{-z_n^2kt}\approx1.189\sin(2.029x)e^{-4.116kt}+0.313\sin(4.913x)e^{-24.14kt}+\cdots\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(u_t=ku_{xx}\), zero ends on \([0,L]\), \(f=x(L-x)\).</p>`,[String.raw`<p>\(b_n=\frac{4L^2(1-(-1)^n)}{n^3\pi^3}\): only odd \(n\).</p>`],String.raw`\(u=\sum\frac{8L^2}{(2n-1)^3\pi^3}\sin\frac{(2n-1)\pi x}Le^{-(2n-1)^2\pi^2kt/L^2}\)`),
E("Problem 2","",String.raw`<p>\(u_t=4u_{xx}\), zero ends, \(f=x^2(L-x)\).</p>`,[],String.raw`\(b_n=-\frac{4L^3(1+2(-1)^n)}{n^3\pi^3}\); \(u=\sum b_n\sin\frac{n\pi x}Le^{-4n^2\pi^2t/L^2}\)`),
E("Problem 3","",String.raw`<p>\(u_t=3u_{xx}\), zero ends, \(f=L\big(1-\cos\frac{2\pi x}L\big)\).</p>`,[String.raw`<p>\(b_n=\frac{8L((-1)^n-1)}{\pi n(n^2-4)}\) for \(n\ne2\), \(b_2=0\). Only odd \(n\) survive.</p>`],String.raw`\(u=\sum\frac{-16L}{(2n-1)\pi((2n-1)^2-4)}\sin\frac{(2n-1)\pi x}Le^{-3(2n-1)^2\pi^2t/L^2}\)`),
E("Problem 4","",String.raw`<p>\(u_t=u_{xx}\), insulated ends on \([0,\pi]\), \(f=\sin x\).</p>`,[String.raw`<p>\(a_0=\frac4\pi\) (so \(\frac{a_0}2=\frac2\pi\)), \(a_1=0\), \(a_n=\frac{2(-1-(-1)^n)}{\pi(n^2-1)}\): nonzero for even \(n\).</p>`],String.raw`\(u=\frac2\pi-\frac4\pi\sum_{n\ge1}\frac{\cos2nx}{4n^2-1}e^{-4n^2t}\)`),
E("Problem 5","",String.raw`<p>\(u_t=4ku_{xx}\), insulated ends on \([0,2\pi]\), \(f=x(2\pi-x)^2\).</p>`,[String.raw`<p>Eigenfunctions \(\cos\frac{nx}2\); decay \(e^{-4k(n/2)^2t}=e^{-kn^2t}\).</p>`],String.raw`\(u=\frac{2\pi^3}3+\sum\frac{16(6-6(-1)^n-\pi^2n^2)}{\pi n^4}\cos\frac{nx}2e^{-kn^2t}\)`),
E("Problem 6","",String.raw`<p>\(u_t=4u_{xx}\), insulated ends on \([0,3]\), \(f=x\sin\pi x\).</p>`,[String.raw`<p>\(\cos\frac{n\pi x}3\): \(\frac{a_0}2=\frac1\pi\), \(a_3=-\frac1{2\pi}\), otherwise \(a_n=\frac{-18(-1)^n}{\pi(n^2-9)}\).</p>`],String.raw`\(u=\frac1\pi+\sum a_n\cos\frac{n\pi x}3e^{-4n^2\pi^2t/9}\)`),
E("Problem 8","",String.raw`<p>Insulated bar with initial temperature \(B\).</p>`,[String.raw`<p>All \(a_n=0\) for \(n\ge1\). No heat moves.</p>`],String.raw`\(u(x,t)=B\)`),
E("Problem 9","",String.raw`<p>\(f=Bx/L\), left end at 0, right end insulated.</p>`,[String.raw`<p>Eigenfunctions \(\sin\frac{(2n-1)\pi x}{2L}\), norm \(\frac L2\).</p>`],String.raw`\(u=\sum\frac{8B(-1)^{n+1}}{\pi^2(2n-1)^2}\sin\frac{(2n-1)\pi x}{2L}e^{-(2n-1)^2\pi^2kt/4L^2}\)`),
E("Problem 11","",String.raw`<p>\(u_t=u_{xx}+4u_x+2u\), \(0\lt x\lt\pi\), zero ends, \(f=x(\pi-x)\).</p>`,[String.raw`<p>\(k=1\), \(A=4\), \(B=2\): \(\alpha=-2\), \(\beta=2-4=-2\). \(u=e^{-2x-2t}v\).</p>`,String.raw`<p>\(v_t=v_{xx}\), \(v(x,0)=e^{2x}x(\pi-x)\), \(c_n=\frac2\pi\int_0^\pi e^{2\xi}\xi(\pi-\xi)\sin n\xi\,d\xi\).</p>`],String.raw`\(u=e^{-2x-2t}\sum c_n\sin(nx)e^{-n^2t}\)`),
E("Problem 12","",String.raw`<p>\(u_t=u_{xx}+6u_x\), \(0\lt x\lt4\), zero ends, \(f=1\).</p>`,[String.raw`<p>\(A=6\), \(B=0\): \(\alpha=-3\), \(\beta=-9\). \(v(x,0)=e^{3x}\).</p>`,String.raw`<p>\(c_n=\frac24\int_0^4e^{3\xi}\sin\frac{n\pi\xi}4d\xi=\frac{2\pi n(1-(-1)^ne^{12})}{n^2\pi^2+144}\).</p>`],String.raw`\(u=e^{-3x-9t}\sum c_n\sin\frac{n\pi x}4e^{-n^2\pi^2t/16}\)`),
E("Problem 14","",String.raw`<p>\(u_t=16u_{xx}\), \(u(0,t)=2\), \(u(1,t)=5\), \(f=\sin\pi x\).</p>`,[String.raw`<p>\(\psi=2+3x\). \(v(x,0)=\sin\pi x-2-3x\).</p>`,String.raw`<p>\(b_n=2\int_0^1(\sin\pi\xi-2-3\xi)\sin n\pi\xi\,d\xi\) gives \(b_1=\frac{\pi-14}\pi\), \(b_n=\frac{2(5(-1)^n-2)}{n\pi}\) for \(n\ge2\).</p>`],String.raw`\(u=2+3x+\sum b_n\sin(n\pi x)e^{-16n^2\pi^2t}\)`),
E("Problem 17","",String.raw`<p>\(u_t=9u_{xx}\), \(u(0,t)=T\), \(u(L,t)=0\), \(f=0\).</p>`,[String.raw`<p>\(\psi=T(1-\frac xL)\), \(v(x,0)=-\psi\).</p>`,String.raw`<p>\(b_n=-\frac2L\int_0^LT(1-\frac\xi L)\sin\frac{n\pi\xi}L=-\frac{2T}{n\pi}\).</p>`],String.raw`\(u=T\big(1-\frac xL\big)-\frac{2T}\pi\sum\frac1n\sin\frac{n\pi x}Le^{-9n^2\pi^2t/L^2}\)`),
E("Problem 10","",String.raw`<p>Bar of length 2, diffusivity 9, left end at 0, right end insulated, initial temperature \(f(x)\). Find \(u\) and \(\lim_{t\to\infty}u\).</p>`,[String.raw`<p>Eigenfunctions \(\sin\frac{(2n-1)\pi x}4\), \(\lambda_n=\frac{(2n-1)^2\pi^2}{16}\).</p>`],String.raw`\(u=\sum c_n\sin\frac{(2n-1)\pi x}4e^{-9(2n-1)^2\pi^2t/16}\), \(c_n=\int_0^2f\sin\frac{(2n-1)\pi\xi}4d\xi\); \(u\to0\) (heat leaves through the cold end)`),
E("Problem 13","",String.raw`<p>\(u_t=u_{xx}-6u_x\), \(0\lt x\lt\pi\), zero ends, \(f=x(\pi-x)\).</p>`,[String.raw`<p>\(A=-6\), \(B=0\): \(\alpha=3\), \(\beta=-9\). \(u=e^{3x-9t}v\), \(v(x,0)=e^{-3x}x(\pi-x)\).</p>`],String.raw`\(u=e^{3x-9t}\sum c_n\sin(nx)e^{-n^2t}\), \(c_n=\frac2\pi\int_0^\pi\xi(\pi-\xi)e^{-3\xi}\sin n\xi\,d\xi\)`),
E("Problem 15","",String.raw`<p>\(u_t=ku_{xx}\), \(u(0,t)=T\), \(u(L,t)=0\), \(f=x(L-x)^2\).</p>`,[String.raw`<p>\(\psi=T(1-\frac xL)\); expand \(f-\psi\).</p>`],String.raw`\(u=T\big(1-\frac xL\big)+\sum\frac{2(4L^3+2L^3(-1)^n-\pi^2n^2T)}{\pi^3n^3}\sin\frac{n\pi x}Le^{-n^2\pi^2kt/L^2}\)`),
E("Problem 16","",String.raw`<p>\(u_t=4u_{xx}-Au\), \(0\lt x\lt9\), zero ends, \(f=x\sin((9-x)\pi)\).</p>`,[String.raw`<p>\(u=e^{-At}v\) removes the loss term. Also \(\sin(9\pi-\pi x)=\sin\pi x\), so \(f=x\sin\pi x\).</p>`,String.raw`<p>Sine coefficients on \([0,9]\): \(b_9=\frac92\), \(b_n=-\frac{648n}{\pi^2(n^2-81)^2}\) for even \(n\), 0 for other odd \(n\).</p>`],String.raw`\(u=e^{-At}\sum b_n\sin\frac{n\pi x}9e^{-4n^2\pi^2t/81}\)`)],
mistakes:[String.raw`Forgetting the constant term with insulated ends.`,String.raw`Expanding \(f\) instead of \(f-\psi\) when the ends are not at 0.`,String.raw`In the convection trick, expanding \(f\) instead of \(e^{-\alpha x}f\).`],
check:[{q:"Insulated bar, long time. The temperature tends to…",o:["0","the average of f","f(0)","f(L)"],a:1,why:"Only the constant term survives."},{q:String.raw`Which mode decays fastest?`,o:["n = 1","the largest n","all the same","the constant"],a:1,why:String.raw`Rate \(\propto n^2\).`}]
},
"5.2":{pages:"155–159",
idea:String.raw`<p>With a source \(F(x,t)\), separation fails, so expand everything in the eigenfunctions with time-dependent coefficients: \(u=\sum T_n(t)\sin\frac{n\pi x}L\). Each \(T_n\) then solves a first-order linear ODE.</p>`,
body:String.raw`
<div class="def"><span class="lab">Problem</span><p>\(u_t=ku_{xx}+F(x,t)\), \(u(0,t)=u(L,t)=0\), \(u(x,0)=f(x)\).</p></div>
<ol><li>Expand \(F(x,t)=\sum B_n(t)\sin\frac{n\pi x}L\), \(B_n(t)=\frac2L\int_0^LF(\xi,t)\sin\frac{n\pi\xi}Ld\xi\).</li>
<li>Substituting: \(T_n'+\frac{n^2\pi^2k}{L^2}T_n=B_n(t)\), \(T_n(0)=b_n\) (sine coefficients of \(f\)).</li>
<li>Solve with an integrating factor.</li></ol>
<div class="key"><span class="lab">Solution</span><p>\[u=\sum_{n=1}^\infty\Big[\int_0^te^{-n^2\pi^2k(t-\tau)/L^2}B_n(\tau)\,d\tau\Big]\sin\frac{n\pi x}L+\sum_{n=1}^\infty b_n\sin\frac{n\pi x}Le^{-n^2\pi^2kt/L^2}.\]
The second sum is the unforced solution; the first is the effect of the source starting from zero.</p></div>`,
formulas:[["Source coefficients","\\(B_n(t)=\\frac2L\\int_0^LF\\sin\\frac{n\\pi\\xi}L\\)"],["ODE","\\(T_n'+\\frac{n^2\\pi^2k}{L^2}T_n=B_n\\)"],["Forced part","\\(\\int_0^te^{-n^2\\pi^2k(t-\\tau)/L^2}B_n(\\tau)d\\tau\\)"]],
examples:[
E("Example 5.6","Source \\(xt\\)",String.raw`<p>\(u_t=4u_{xx}+xt\), \(0\lt x\lt\pi\), zero ends, \(f=x(\pi-x)\).</p>`,
[String.raw`<p>\(B_n=\frac2\pi\int_0^\pi\xi t\sin n\xi\,d\xi=\frac{2(-1)^{n+1}}nt\).</p>`,String.raw`<p>\(\int_0^te^{-4n^2(t-\tau)}\frac{2(-1)^{n+1}}n\tau\,d\tau=\frac{(-1)^{n+1}}{8n^5}\big(4n^2t-1+e^{-4n^2t}\big)\).</p>`,String.raw`<p>\(b_n=\frac4{\pi n^3}(1-(-1)^n)\).</p>`],String.raw`\(u=\sum\frac4{\pi n^3}(1-(-1)^n)\sin(nx)e^{-4n^2t}+\sum\frac{(-1)^{n+1}}{8n^5}(4n^2t-1+e^{-4n^2t})\sin nx\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(k=4\), \(L=\pi\), \(F=t\), \(f=x(\pi-x)\).</p>`,[String.raw`<p>\(B_n=\frac{2(1-(-1)^n)}{n\pi}t\). Forced part: \(\frac{1-(-1)^n}{8\pi n^5}(4n^2t-1+e^{-4n^2t})\).</p>`],String.raw`\(u=\sum\frac{1-(-1)^n}{8\pi n^5}(4n^2t-1+e^{-4n^2t})\sin nx+\sum\frac{4(1-(-1)^n)}{\pi n^3}\sin(nx)e^{-4n^2t}\)`),
E("Problem 2","",String.raw`<p>\(k=1\), \(L=4\), \(F=x\sin t\), \(f=1\).</p>`,[String.raw`<p>\(B_n=\frac{8(-1)^{n+1}}{n\pi}\sin t\). With \(a=\frac{n^2\pi^2}{16}\): \(\int_0^te^{-a(t-\tau)}\sin\tau\,d\tau=\frac{a\sin t-\cos t+e^{-at}}{1+a^2}\).</p>`,String.raw`<p>\(b_n=\frac{2(1-(-1)^n)}{n\pi}\).</p>`],String.raw`\(u=\sum\Big[\frac{8(-1)^{n+1}}{n\pi}\frac{a\sin t-\cos t+e^{-at}}{1+a^2}+b_ne^{-at}\Big]\sin\frac{n\pi x}4\), \(a=\frac{n^2\pi^2}{16}\)`),
E("Problem 5","",String.raw`<p>\(k=16\), \(L=3\), \(F=xt\), \(f=K\).</p>`,[String.raw`<p>\(B_n=\frac{6(-1)^{n+1}}{n\pi}t\), rate \(\frac{16n^2\pi^2}9\).</p>`],String.raw`\(u=\sum\frac{27(-1)^{n+1}}{128n^5\pi^5}\big(16n^2\pi^2t-9+9e^{-16n^2\pi^2t/9}\big)\sin\frac{n\pi x}3+\sum\frac{2K(1-(-1)^n)}{n\pi}\sin\frac{n\pi x}3e^{-16n^2\pi^2t/9}\)`)],
mistakes:[String.raw`Forgetting the unforced part (the response to \(f\)).`,String.raw`Using \(e^{-c\tau}\) instead of \(e^{-c(t-\tau)}\) inside the integral.`],
check:[{q:String.raw`If \(f=0\), which part of the solution is left?`,o:["Only the forced integral","Only the sine series of f","Nothing","The steady state ψ"],a:0,why:"The unforced sine series is zero when f = 0; only the response to the source remains."},
{q:"With a source F(x,t), each coefficient Tₙ(t) solves…",o:["a first-order linear ODE", "a second-order ODE", "an algebraic equation", "the heat equation"],a:0,why:"Tₙ′ + (n²π²k/L²)Tₙ = Bₙ(t)."},
{q:"Bₙ(t) is…",o:["the sine coefficient of F(·,t)", "F(0,t)", "the cosine coefficient of f", "∫F dt"],a:0,why:""}]
},
"5.3":{pages:"159–164",
idea:String.raw`<p>On the whole line there are no ends, only the requirement that \(X\) stays bounded. Every \(\omega\ge0\) works, so the sum over \(n\) becomes an integral over \(\omega\): the Fourier integral.</p>`,
body:String.raw`
<div class="key"><span class="lab">Fourier integral solution</span><p>
\[u=\int_0^\infty\big[a_\omega\cos\omega x+b_\omega\sin\omega x\big]e^{-\omega^2kt}d\omega,\]
\[a_\omega=\frac1\pi\int_{-\infty}^\infty f(\xi)\cos\omega\xi\,d\xi\]
\[b_\omega=\frac1\pi\int_{-\infty}^\infty f(\xi)\sin\omega\xi\,d\xi.\]</p></div>
<p>Even \(f\): \(b_\omega=0\) and \(a_\omega=\frac2\pi\int_0^\infty f\cos\omega\xi\). Odd \(f\): the reverse.</p>
<h3>The heat kernel form</h3>
<div class="key"><span class="lab">Same solution, one integral</span><p>
\[u(x,t)=\frac1{2\sqrt{\pi kt}}\int_{-\infty}^\infty f(\xi)e^{-(x-\xi)^2/4kt}\,d\xi.\]
Each point of the initial data spreads as a bell curve of width \(\sim\sqrt{kt}\).</p></div>
<p>The key integral: \(\int_{-\infty}^\infty e^{-\zeta^2}\cos\frac{\alpha\zeta}\beta d\zeta=\sqrt\pi e^{-\alpha^2/4\beta^2}\) (Problem 9).</p>`,
formulas:[["Solution","\\(\\int_0^\\infty(a_\\omega\\cos\\omega x+b_\\omega\\sin\\omega x)e^{-\\omega^2kt}d\\omega\\)"],["\\(a_\\omega\\)","\\(\\frac1\\pi\\int f\\cos\\omega\\xi\\)"],["Heat kernel","\\(\\frac1{2\\sqrt{\\pi kt}}\\int f(\\xi)e^{-(x-\\xi)^2/4kt}d\\xi\\)"]],
examples:[
E("Example 5.7","\\(f=e^{-|x|}\\)",String.raw`<p>Solve on the line with \(u(x,0)=e^{-|x|}\).</p>`,
[String.raw`<p>Even, so \(b_\omega=0\). \(a_\omega=\frac2\pi\int_0^\infty e^{-\xi}\cos\omega\xi\,d\xi=\frac2\pi\frac1{1+\omega^2}\).</p>`],String.raw`\(u=\frac2\pi\int_0^\infty\frac{\cos\omega x}{1+\omega^2}e^{-\omega^2kt}d\omega=\frac1{2\sqrt{\pi kt}}\int e^{-|\xi|-(x-\xi)^2/4kt}d\xi\)`),
E("Kernel","A hot slab",String.raw`<p>\(f=1\) for \(|x|\le1\), 0 otherwise. Write \(u\) with error functions.</p>`,
[String.raw`<p>\(u=\frac1{2\sqrt{\pi kt}}\int_{-1}^1e^{-(x-\xi)^2/4kt}d\xi\). Let \(s=\frac{\xi-x}{2\sqrt{kt}}\).</p>`,String.raw`<p>\(u=\frac1{\sqrt\pi}\int_{(-1-x)/2\sqrt{kt}}^{(1-x)/2\sqrt{kt}}e^{-s^2}ds\).</p>`],String.raw`\(u=\frac12\Big[\operatorname{erf}\frac{1-x}{2\sqrt{kt}}+\operatorname{erf}\frac{1+x}{2\sqrt{kt}}\Big]\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=e^{-4|x|}\).</p>`,[String.raw`<p>Even: \(a_\omega=\frac2\pi\int_0^\infty e^{-4\xi}\cos\omega\xi=\frac8{\pi(16+\omega^2)}\).</p>`],String.raw`\(u=\frac8\pi\int_0^\infty\frac{\cos\omega x}{16+\omega^2}e^{-\omega^2kt}d\omega\)`),
E("Problem 3","",String.raw`<p>\(f=x\) on \([0,4]\), 0 elsewhere.</p>`,[],String.raw`\(a_\omega=\frac{4\omega\sin4\omega+\cos4\omega-1}{\pi\omega^2}\), \(b_\omega=\frac{\sin4\omega-4\omega\cos4\omega}{\pi\omega^2}\)`),
E("Problem 5","",String.raw`<p>\(f=-1\) on \([-1,0)\), \(1\) on \([0,1]\), 0 elsewhere.</p>`,[String.raw`<p>Odd: \(a_\omega=0\), \(b_\omega=\frac2\pi\int_0^1\sin\omega\xi=\frac{2(1-\cos\omega)}{\pi\omega}\).</p>`],String.raw`\(u=\frac2\pi\int_0^\infty\frac{1-\cos\omega}\omega\sin(\omega x)e^{-\omega^2kt}d\omega\)`),
E("Problem 2","",String.raw`<p>\(f=\sin x\) for \(|x|\le\pi\), 0 otherwise.</p>`,[String.raw`<p>Odd: \(b_\omega=\frac2\pi\int_0^\pi\sin\xi\sin\omega\xi=\frac{2\sin\pi\omega}{\pi(1-\omega^2)}\).</p>`],String.raw`\(u=\frac2\pi\int_0^\infty\frac{\sin\pi\omega}{1-\omega^2}\sin(\omega x)e^{-\omega^2kt}d\omega\)`),
E("Problem 7","",String.raw`<p>\(f=\cos x\) for \(|x|\le\frac\pi2\), 0 otherwise.</p>`,[],String.raw`\(a_\omega=\frac{2\cos(\pi\omega/2)}{\pi(1-\omega^2)}\), \(b_\omega=0\)`),
E("Problem 4","",String.raw`<p>\(f=e^{-x}\) for \(|x|\le1\), 0 otherwise.</p>`,[String.raw`<p>Neither even nor odd: use \(\frac1\pi\int_{-1}^1\) for both coefficients.</p>`],String.raw`\(a_\omega=\frac{(e-e^{-1})\cos\omega+(e+e^{-1})\omega\sin\omega}{\pi(1+\omega^2)}\), \(b_\omega=\frac{(e-e^{-1})\omega\cos\omega-(e+e^{-1})\sin\omega}{\pi(1+\omega^2)}\); kernel form \(u=\frac1{2\sqrt{\pi kt}}\int_{-1}^1e^{-\xi}e^{-(x-\xi)^2/4kt}d\xi\)`),
E("Problem 6","",String.raw`<p>\(f=2\) on \([0,1)\), 4 on \([1,3)\), 7 on \([3,9]\), 0 elsewhere.</p>`,[String.raw`<p>Add the three boxes: \(\frac1\pi\int_a^bc\cos\omega\xi=\frac{c(\sin b\omega-\sin a\omega)}{\pi\omega}\).</p>`],String.raw`\(a_\omega=\frac{7\sin9\omega-3\sin3\omega-2\sin\omega}{\pi\omega}\), \(b_\omega=\frac{2+2\cos\omega+3\cos3\omega-7\cos9\omega}{\pi\omega}\); or \(u=\frac12\sum c\big[\operatorname{erf}\frac{b-x}{2\sqrt{kt}}-\operatorname{erf}\frac{a-x}{2\sqrt{kt}}\big]\) over the three boxes`),
E("Problem 8","",String.raw`<p>\(f=1-x\) on \([-1,0]\), \(1+x\) on \([1,2]\), 0 elsewhere.</p>`,[],String.raw`\(a_\omega=\frac{3\omega\sin2\omega+\cos2\omega-1}{\pi\omega^2}\), \(b_\omega=\frac{\omega(4\cos\omega-3\cos2\omega-1)-2\sin\omega+\sin2\omega}{\pi\omega^2}\)`),
E("Problem 9","",String.raw`<p>Derive \(\int_{-\infty}^\infty e^{-\zeta^2}\cos\frac{\alpha\zeta}\beta d\zeta=\sqrt\pi e^{-\alpha^2/4\beta^2}\).</p>`,[String.raw`<p>Let \(F(x)=\int_0^\infty e^{-\zeta^2}\cos x\zeta\,d\zeta\). Differentiate under the integral and integrate by parts: \(F'=-\int\zeta e^{-\zeta^2}\sin x\zeta=-\frac x2F\).</p>`,String.raw`<p>So \(F=F(0)e^{-x^2/4}\), \(F(0)=\frac{\sqrt\pi}2\). Double for \((-\infty,\infty)\) and put \(x=\alpha/\beta\).</p>`],String.raw`\(\sqrt\pi\,e^{-\alpha^2/4\beta^2}\)`)],
mistakes:[String.raw`Using \(\frac2\pi\) for a function that is neither even nor odd: then use \(\frac1\pi\int_{-\infty}^\infty\) for both.`],
check:[{q:"Width of the heat kernel at time t grows like…",o:["t","√(kt)","kt²","e^{kt}"],a:1,why:"The kernel e^{−x²/4kt} has spread 2√(kt)."},
{q:"On the whole line the separation constant can be…",o:["any ω² ≥ 0", "only n²π²/L²", "only 0", "negative"],a:0,why:"Bounded X needs ω real."},
{q:"u(x,t) at a fixed x for large t, for integrable f, tends to…",o:["0", "f(x)", "∫f", "∞"],a:0,why:"The kernel spreads and flattens."}]
},
"5.4":{pages:"164–170",
idea:String.raw`<p>On \(x\ge0\) the end condition picks the half of the Fourier integral you need: \(u(0,t)=0\) keeps sines, \(u_x(0,t)=0\) keeps cosines. It is the integral version of choosing a sine or cosine series.</p>`,
body:String.raw`
<div class="key"><span class="lab">End held at 0: sine integral</span><p>\[u=\int_0^\infty b_\omega\sin(\omega x)e^{-\omega^2kt}d\omega\]
\[b_\omega=\frac2\pi\int_0^\infty f(\xi)\sin\omega\xi\,d\xi.\]</p></div>
<div class="key"><span class="lab">Insulated end: cosine integral</span><p>\[u=\int_0^\infty a_\omega\cos(\omega x)e^{-\omega^2kt}d\omega\]
\[a_\omega=\frac2\pi\int_0^\infty f(\xi)\cos\omega\xi\,d\xi.\]</p></div>
<p>Diffusion from a surface held at concentration \(c_0\) into a half-space gives the classic \(c=c_0\operatorname{erfc}\frac x{2\sqrt{Dt}}\), used for doping silicon.</p>
<p>Kelvin used this model (a cooling half-space) to estimate the age of the Earth and got tens of millions of years, far too short, because he did not know about radioactive heating.</p>`,
formulas:[["Sine integral","\\(b_\\omega=\\frac2\\pi\\int_0^\\infty f\\sin\\omega\\xi\\)"],["Cosine integral","\\(a_\\omega=\\frac2\\pi\\int_0^\\infty f\\cos\\omega\\xi\\)"]],
examples:[
E("Example 5.8","End at 0",String.raw`<p>\(u(0,t)=0\), \(f=\pi-x\) on \([0,\pi]\), 0 beyond.</p>`,
[String.raw`<p>\(b_\omega=\frac2\pi\int_0^\pi(\pi-\xi)\sin\omega\xi\,d\xi=\frac2{\pi\omega^2}(\pi\omega-\sin\pi\omega)\).</p>`],String.raw`\(u=\frac2\pi\int_0^\infty\frac{\pi\omega-\sin\pi\omega}{\omega^2}\sin(\omega x)e^{-\omega^2kt}d\omega\)`),
E("Example 5.9","Insulated end",String.raw`<p>\(u_x(0,t)=0\), \(f=1\) on \([0,2]\), 3 on \((2,9]\), 0 beyond.</p>`,
[String.raw`<p>\(a_\omega=\frac2\pi\Big[\int_0^2\cos\omega\xi+3\int_2^9\cos\omega\xi\Big]=\frac2{\pi\omega}(3\sin9\omega-2\sin2\omega)\).</p>`],String.raw`\(u=\frac2\pi\int_0^\infty\frac{3\sin9\omega-2\sin2\omega}\omega\cos(\omega x)e^{-\omega^2kt}d\omega\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(u(0,t)=0\), \(f=e^{-\alpha x}\).</p>`,[],String.raw`\(b_\omega=\frac{2\omega}{\pi(\alpha^2+\omega^2)}\); \(u=\frac2\pi\int_0^\infty\frac{\omega\sin\omega x}{\alpha^2+\omega^2}e^{-\omega^2kt}d\omega\)`),
E("Problem 2","",String.raw`<p>\(u(0,t)=0\), \(f=xe^{-\alpha x}\).</p>`,[],String.raw`\(b_\omega=\frac{4\alpha\omega}{\pi(\alpha^2+\omega^2)^2}\)`),
E("Problem 3","",String.raw`<p>\(u(0,t)=0\), \(f=1\) on \([0,h]\), 0 beyond.</p>`,[],String.raw`\(b_\omega=\frac{2(1-\cos h\omega)}{\pi\omega}\)`),
E("Problem 4","",String.raw`<p>\(u(0,t)=0\), \(f=x\) on \([0,2]\), 0 beyond.</p>`,[],String.raw`\(b_\omega=\frac{2(\sin2\omega-2\omega\cos2\omega)}{\pi\omega^2}\)`),
E("Problem 6","",String.raw`<p>\(u_t=u_{xx}\), \(u_x(0,t)=0\), \(f=x^2\) on \([0,\pi]\), 0 beyond.</p>`,[],String.raw`\(a_\omega=\frac2\pi\Big[\frac{\pi^2\sin\pi\omega}\omega+\frac{2\pi\cos\pi\omega}{\omega^2}-\frac{2\sin\pi\omega}{\omega^3}\Big]\); \(u=\int_0^\infty a_\omega\cos(\omega x)e^{-\omega^2t}d\omega\)`),
E("Problem 7","",String.raw`<p>\(u_x(0,t)=0\), \(f=4\) on \([5,9]\), 0 elsewhere.</p>`,[],String.raw`\(a_\omega=\frac{8(\sin9\omega-\sin5\omega)}{\pi\omega}\)`),
E("Problem 8","",String.raw`<p>\(u_x(0,t)=0\), \(f=e^{-x}\sin x\).</p>`,[],String.raw`\(a_\omega=\frac{2(2-\omega^2)}{\pi(4+\omega^4)}\)`)],
mistakes:[String.raw`Using the sine integral with an insulated end (it forces \(u=0\), not \(u_x=0\)).`],
check:[{q:String.raw`End condition \(u_x(0,t)=0\) on \(x\ge0\) calls for…`,o:["sine integral","cosine integral","full Fourier integral","Laplace transform only"],a:1,why:"The cosine rule needs u_x(0,t), which is given; the sine rule needs u(0,t), which is not."},
{q:"End held at 0 on x ≥ 0: the solution uses…",o:["sin ωx", "cos ωx", "e^{−ωx}", "both sin and cos"],a:0,why:""},
{q:"bω in the sine-integral solution is…",o:["(2/π)∫₀^∞ f sin ωξ dξ", "(1/π)∫ f cos ωξ dξ", "∫ f dξ", "f(ω)"],a:0,why:""}]
},
"5.5":{pages:"170–173",
idea:String.raw`<p>On a rectangle, separate three ways: \(u=X(x)Y(y)T(t)\). You get a sine series in \(x\), another in \(y\), and the time factor decays at the sum of the two rates. The initial data needs a double sine series.</p>`,
body:String.raw`
<div class="def"><span class="lab">Problem</span><p>\(u_t=k(u_{xx}+u_{yy})\) on \(0\le x\le L\), \(0\le y\le K\), all sides at 0, \(u(x,y,0)=f(x,y)\).</p></div>
<div class="key"><span class="lab">Solution</span><p>
\[u=\sum_{n=1}^\infty\sum_{m=1}^\infty c_{nm}\sin\frac{n\pi x}L\sin\frac{m\pi y}Ke^{-\big(\frac{n^2}{L^2}+\frac{m^2}{K^2}\big)\pi^2kt}\]
\[c_{nm}=\frac4{LK}\int_0^L\int_0^Kf(\xi,\eta)\sin\frac{n\pi\xi}L\sin\frac{m\pi\eta}K\,d\eta\,d\xi.\]</p></div>
<p>If \(f=g(x)h(y)\), the double integral is a product: \(c_{nm}=(\text{sine coeff. of }g)\times(\text{sine coeff. of }h)\).</p>`,
formulas:[["Double sine","\\(c_{nm}=\\frac4{LK}\\iint f\\sin\\frac{n\\pi\\xi}L\\sin\\frac{m\\pi\\eta}K\\)"],["Decay","\\(e^{-(n^2/L^2+m^2/K^2)\\pi^2kt}\\)"]],
examples:[
E("Example 5.10","Product initial data",String.raw`<p>\(f=x(L^2-x^2)\,y(K-y)\).</p>`,
[String.raw`<p>\(\frac2L\int_0^L\xi(L^2-\xi^2)\sin\frac{n\pi\xi}L=\frac{12L^3(-1)^{n+1}}{n^3\pi^3}\).</p>`,String.raw`<p>\(\frac2K\int_0^K\eta(K-\eta)\sin\frac{m\pi\eta}K=\frac{4K^2(1-(-1)^m)}{m^3\pi^3}\).</p>`],String.raw`\(c_{nm}=\frac{48L^3K^2(-1)^{n+1}(1-(-1)^m)}{n^3m^3\pi^6}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(k=1\), \(f=x(L-x)y^2(K-y)\).</p>`,[String.raw`<p>\(x\)-part: \(\frac{4L^2(1-(-1)^n)}{n^3\pi^3}\). \(y\)-part: \(-\frac{4K^3(1+2(-1)^m)}{m^3\pi^3}\).</p>`],String.raw`\(c_{nm}=-\frac{16L^2K^3(1-(-1)^n)(1+2(-1)^m)}{n^3m^3\pi^6}\)`),
E("Problem 2","",String.raw`<p>\(k=4\), \(L=2\), \(K=3\), \(f=x^2(2-x)\sin(y)(3-y)\).</p>`,[String.raw`<p>\(x\)-part: \(\int_0^2\xi^2(2-\xi)\sin\frac{n\pi\xi}2d\xi=-\frac{32(1+2(-1)^n)}{n^3\pi^3}\).</p>`,String.raw`<p>\(y\)-part: \(\frac23\int_0^3\sin\eta\,(3-\eta)\sin\frac{m\pi\eta}3d\eta=\frac{36\pi m(1-(-1)^m\cos3)}{(\pi^2m^2-9)^2}\).</p>`],String.raw`\(c_{nm}=-\frac{32(1+2(-1)^n)}{n^3\pi^3}\cdot\frac{36\pi m(1-(-1)^m\cos3)}{(\pi^2m^2-9)^2}\), decay \(e^{-4\pi^2(n^2/4+m^2/9)t}\)`),
E("Problem 3","",String.raw`<p>\(k=1\), \(L=K=\pi\), \(f=\sin x\cdot y\cos\frac y2\).</p>`,[String.raw`<p>\(x\)-part: only \(n=1\), coefficient 1.</p>`,String.raw`<p>\(y\)-part: \(\frac2\pi\int_0^\pi\eta\cos\frac\eta2\sin m\eta\,d\eta=\frac{32(-1)^{m+1}m}{\pi(4m^2-1)^2}\).</p>`],String.raw`\(u=\sin x\sum_m\frac{32(-1)^{m+1}m}{\pi(4m^2-1)^2}\sin(my)e^{-(1+m^2)t}\)`)],
mistakes:[String.raw`Using \(\frac2L\) instead of \(\frac4{LK}\) for the double coefficient.`],
check:[{q:"Slowest-decaying mode on a square of side π?",o:["n=m=1","n=1, m=2","n=m=2","all equal"],a:0,why:String.raw`Rate \(n^2+m^2\) is smallest at (1,1).`},
{q:"The (n,m) mode on an L×K plate decays at rate…",o:["kπ²(n²/L²+m²/K²)", "kπ²nm", "k(n+m)", "kπ(n/L+m/K)"],a:0,why:""},
{q:"For f = g(x)h(y), c_nm is…",o:["product of the two sine coefficients", "sum of them", "g(0)h(0)", "always 0"],a:0,why:"The double integral factors."}]}
}
});
})();
