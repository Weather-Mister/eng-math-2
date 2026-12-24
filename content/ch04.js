(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(4,{
intro:String.raw`<p>Separation of variables turns a PDE into an ODE in \(x\) with boundary conditions and an unknown constant \(\lambda\). Only special values of \(\lambda\) give a nonzero solution. Finding them (eigenvalues) and their solutions (eigenfunctions), then writing a given function as a sum of eigenfunctions, is the core of every PDE solution in Chapters 5 to 7.</p>`,
map:String.raw`<ul><li>4.1: Sturm–Liouville problems; the three-case method for \(y''+\lambda y=0\).</li><li>4.2: weighted orthogonality and eigenfunction expansions.</li><li>4.3: Fourier, sine and cosine series as special cases (details in Chapter 17).</li></ul>`,
sections:{
"4.1":{pages:"109–115",
idea:String.raw`<p>An eigenvalue problem asks: for which \(\lambda\) does the ODE have a solution that is not identically zero and still meets both boundary conditions? Check \(\lambda=0\), \(\lambda\lt0\) and \(\lambda\gt0\) one at a time.</p>`,
body:String.raw`
<div class="def"><span class="lab">Sturm–Liouville equation</span>
<p>\(y''+R(x)y'+(Q(x)+\lambda P(x))y=0\). Multiply by \(r=e^{\int R\,dx}\) to get the standard form
\[(ry')'+(q+\lambda p)y=0,\qquad r\gt0,\ p\gt0.\]
\(p\) (the coefficient of \(\lambda\)) is the <b>weight function</b>.</p></div>
<ul><li><b>Regular</b> problem on \([a,b]\): \(A_1y(a)+A_2y'(a)=0\), \(B_1y(b)+B_2y'(b)=0\).</li>
<li><b>Periodic</b>: \(r(a)=r(b)\), \(y(a)=y(b)\), \(y'(a)=y'(b)\).</li>
<li><b>Singular</b>: \(r\) vanishes at one end; only one boundary condition, at the other end.</li></ul>
<div class="thm"><span class="lab">Theorem 4.1</span><p>Regular and periodic problems have infinitely many real eigenvalues \(\lambda_1\lt\lambda_2\lt\cdots\to\infty\). Multiples of an eigenfunction are eigenfunctions. In a regular problem each eigenvalue has only one independent eigenfunction.</p></div>
<h3>The three-case method for \(y''+\lambda y=0\)</h3>
<div class="note"><span class="lab">Do this every time</span>
<ol><li>\(\lambda=0\): \(y=c x+d\). Apply both conditions.</li>
<li>\(\lambda=-k^2\lt0\): \(y=c_1\cosh kx+c_2\sinh kx\) (easier than exponentials). Usually forces \(y=0\).</li>
<li>\(\lambda=k^2\gt0\): \(y=c_1\cos kx+c_2\sin kx\). The conditions give an equation for \(k\) such as \(\sin kL=0\).</li></ol></div>
<div class="key"><span class="lab">The four results you will reuse in every PDE</span>
<div class="tablewrap"><table class="t"><tr><th>Conditions on \([0,L]\)</th><th>\(\lambda_n\)</th><th>\(\varphi_n\)</th></tr>
<tr><td>\(y(0)=y(L)=0\)</td><td>\(\big(\frac{n\pi}L\big)^2,\ n\ge1\)</td><td>\(\sin\frac{n\pi x}L\)</td></tr>
<tr><td>\(y'(0)=y'(L)=0\)</td><td>\(\big(\frac{n\pi}L\big)^2,\ n\ge0\)</td><td>\(\cos\frac{n\pi x}L\)</td></tr>
<tr><td>\(y(0)=y'(L)=0\)</td><td>\(\big(\frac{(2n-1)\pi}{2L}\big)^2\)</td><td>\(\sin\frac{(2n-1)\pi x}{2L}\)</td></tr>
<tr><td>\(y'(0)=y(L)=0\)</td><td>\(\big(\frac{(2n-1)\pi}{2L}\big)^2\)</td><td>\(\cos\frac{(2n-1)\pi x}{2L}\)</td></tr>
<tr><td>periodic on \([-L,L]\)</td><td>\(\big(\frac{n\pi}L\big)^2,\ n\ge0\)</td><td>\(\cos\frac{n\pi x}L,\ \sin\frac{n\pi x}L\)</td></tr></table></div></div>
<p>With a Robin condition like \(y'(L)+Ay(L)=0\) you get a transcendental equation, for example \(\tan kL=-k/A\): infinitely many roots, found numerically (Example 4.4).</p>
<p>For \(y''+2\alpha y'+(\beta+\lambda)y=0\), substitute \(y=e^{-\alpha x}u\): \(u''+(\lambda+\beta-\alpha^2)u=0\), which is the basic problem again.</p>`,
formulas:[["Standard form","\\((ry')'+(q+\\lambda p)y=0\\), weight \\(p\\)"],["Integrating factor","\\(r=e^{\\int R\\,dx}\\)"],["Dirichlet","\\(\\lambda_n=(n\\pi/L)^2,\\ \\sin(n\\pi x/L)\\)"],["Neumann","\\(\\lambda_n=(n\\pi/L)^2,\\ \\cos(n\\pi x/L),\\ n\\ge0\\)"],["Mixed","\\(\\lambda_n=((2n-1)\\pi/2L)^2\\)"]],
examples:[
E("Example 4.1","Both ends fixed",String.raw`<p>\(y''+\lambda y=0\), \(y(0)=y(L)=0\).</p>`,
[String.raw`<p>\(\lambda=0\): \(y=cx+d\), \(d=0\), \(cL=0\). Trivial.</p>`,String.raw`<p>\(\lambda=-k^2\): \(y=c_2\sinh kx\) after \(y(0)=0\); \(\sinh kL\ne0\), so trivial.</p>`,String.raw`<p>\(\lambda=k^2\): \(y=c_2\sin kx\); need \(\sin kL=0\), \(k=n\pi/L\).</p>`],String.raw`\(\lambda_n=\frac{n^2\pi^2}{L^2}\), \(\varphi_n=\sin\frac{n\pi x}L\), \(n=1,2,\dots\)`),
E("Example 4.2","Periodic",String.raw`<p>\(y''+\lambda y=0\), \(y(-L)=y(L)\), \(y'(-L)=y'(L)\).</p>`,
[String.raw`<p>\(\lambda=0\): constants work, so 0 is an eigenvalue.</p>`,String.raw`<p>\(\lambda\lt0\): only trivial.</p>`,String.raw`<p>\(\lambda=k^2\): the conditions give \(c_2\sin kL=0\) and \(c_1\sin kL=0\); nontrivial needs \(\sin kL=0\), and then both \(c_1,c_2\) are free.</p>`],String.raw`\(\lambda_n=\frac{n^2\pi^2}{L^2}\), \(n\ge0\); eigenfunctions \(1,\cos\frac{n\pi x}L,\sin\frac{n\pi x}L\) (two per \(n\ge1\))`),
E("Example 4.3","Insulated ends",String.raw`<p>\(y''+\lambda y=0\), \(y'(0)=y'(L)=0\).</p>`,
[String.raw`<p>\(\lambda=0\): \(y=d\) works. \(\lambda\lt0\): trivial.</p>`,String.raw`<p>\(\lambda=k^2\): \(y'(0)=0\Rightarrow y=c_1\cos kx\); \(y'(L)=-kc_1\sin kL=0\Rightarrow k=n\pi/L\).</p>`],String.raw`\(\lambda_n=\frac{n^2\pi^2}{L^2}\), \(\varphi_n=\cos\frac{n\pi x}L\), \(n=0,1,2,\dots\)`),
E("Example 4.4","A radiating end",String.raw`<p>\(y''+\lambda y=0\), \(y(0)=0\), \(y'(L)+Ay(L)=0\), \(A\gt0\).</p>`,
[String.raw`<p>\(\lambda=k^2\): \(y=\sin kx\). The second condition: \(k\cos kL+A\sin kL=0\).</p>`,String.raw`<p>So \(\tan kL=-k/A\). With \(z=kL\): \(\tan z=-z/(AL)\), which has one root in each interval \(\big(\frac{(2n-1)\pi}2,n\pi\big)\).</p>`],String.raw`\(\lambda_n=k_n^2\) with \(\tan k_nL=-k_n/A\); \(\varphi_n=\sin k_nx\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(y''+\lambda y=0\); \(y(0)=y'(L)=0\).</p>`,[String.raw`<p>\(\lambda=0\), \(\lambda\lt0\): trivial. \(\lambda=k^2\): \(y=\sin kx\), \(\cos kL=0\Rightarrow kL=\frac{(2n-1)\pi}2\).</p>`],String.raw`\(\lambda_n=\frac{(2n-1)^2\pi^2}{4L^2}\), \(\varphi_n=\sin\frac{(2n-1)\pi x}{2L}\)`),
E("Problem 2","",String.raw`<p>\(y''+\lambda y=0\); \(y'(0)=y'(L)=0\).</p>`,[],String.raw`\(\lambda_n=\frac{n^2\pi^2}{L^2}\), \(\varphi_n=\cos\frac{n\pi x}L\), \(n\ge0\)`),
E("Problem 3","",String.raw`<p>\(y''+\lambda y=0\); \(y'(0)=y(4)=0\).</p>`,[String.raw`<p>\(y=\cos kx\), \(\cos4k=0\Rightarrow4k=\frac{(2n-1)\pi}2\).</p>`],String.raw`\(\lambda_n=\frac{(2n-1)^2\pi^2}{64}\), \(\varphi_n=\cos\frac{(2n-1)\pi x}8\)`),
E("Problem 4","",String.raw`<p>\(y''+\lambda y=0\); \(y(0)=y(\pi)\), \(y'(0)=y'(\pi)\).</p>`,[String.raw`<p>Periodic with period \(\pi\): need \(k\pi=2n\pi\).</p>`],String.raw`\(\lambda_n=4n^2\), \(n\ge0\); eigenfunctions \(1,\cos2nx,\sin2nx\)`),
E("Problem 5","",String.raw`<p>\(y''+\lambda y=0\); \(y(-3\pi)=y(3\pi)\), \(y'(-3\pi)=y'(3\pi)\).</p>`,[String.raw`<p>Example 4.2 with \(L=3\pi\).</p>`],String.raw`\(\lambda_n=\frac{n^2}9\), \(n\ge0\); \(1,\cos\frac{nx}3,\sin\frac{nx}3\)`),
E("Problem 6","",String.raw`<p>\(y''+\lambda y=0\); \(y(0)=0\), \(y(\pi)+2y'(\pi)=0\).</p>`,[String.raw`<p>\(\lambda=0\): \(y=cx\), \(c(\pi+2)=0\): trivial. \(\lambda\lt0\): \(\sinh k\pi+2k\cosh k\pi\gt0\): trivial.</p>`,String.raw`<p>\(\lambda=k^2\): \(\sin k\pi+2k\cos k\pi=0\).</p>`],String.raw`\(\lambda_n=k_n^2\) with \(\tan k_n\pi=-2k_n\); \(\varphi_n=\sin k_nx\)`),
E("Problem 7","",String.raw`<p>\(y''+\lambda y=0\); \(y(0)-2y'(0)=0\), \(y'(1)=0\).</p>`,[String.raw`<p>\(\lambda=k^2\): the first condition gives \(y=2k\cos kx+\sin kx\). Then \(y'(1)=-2k^2\sin k+k\cos k=0\).</p>`,String.raw`<p>\(\lambda=0\) and \(\lambda\lt0\) give only the zero solution.</p>`],String.raw`\(\lambda_n=k_n^2\) with \(\tan k_n=\frac1{2k_n}\); \(\varphi_n=2k_n\cos k_nx+\sin k_nx\)`),
E("Problem 8","",String.raw`<p>\(y''+2y'+(1+\lambda)y=0\); \(y(0)=y(1)=0\).</p>`,[String.raw`<p>\(y=e^{-x}u\) gives \(u''+\lambda u=0\), \(u(0)=u(1)=0\).</p>`],String.raw`\(\lambda_n=n^2\pi^2\), \(\varphi_n=e^{-x}\sin n\pi x\)`),
E("Problem 9","",String.raw`<p>\((e^{2x}y')'+\lambda e^{2x}y=0\); \(y(0)=y(\pi)=0\).</p>`,[String.raw`<p>Expand: \(y''+2y'+\lambda y=0\). \(y=e^{-x}u\): \(u''+(\lambda-1)u=0\), so \(\lambda-1=n^2\).</p>`],String.raw`\(\lambda_n=1+n^2\), \(\varphi_n=e^{-x}\sin nx\)`),
E("Problem 10","",String.raw`<p>\((e^{-6x}y')'+(1+\lambda)e^{-6x}y=0\); \(y(0)=y(8)=0\).</p>`,[String.raw`<p>\(y''-6y'+(1+\lambda)y=0\). \(y=e^{3x}u\): \(u''+(\lambda-8)u=0\), \(u(0)=u(8)=0\).</p>`],String.raw`\(\lambda_n=8+\frac{n^2\pi^2}{64}\), \(\varphi_n=e^{3x}\sin\frac{n\pi x}8\)`),
E("Problem 11","",String.raw`<p>Why can't \(1-\frac1n\) be the eigenvalues of a regular or periodic problem?</p>`,[String.raw`<p>Theorem 4.1 says the eigenvalues tend to \(\infty\). These tend to 1.</p>`],"They are bounded, but the eigenvalues must go to infinity.")],
mistakes:[String.raw`Skipping \(\lambda=0\). For insulated or periodic ends it is an eigenvalue (constant eigenfunction).`,String.raw`Writing the eigenvalue as \(k\) instead of \(k^2\).`,String.raw`Using \(e^{kx}\) for \(\lambda\lt0\) and getting lost in algebra: \(\cosh\) and \(\sinh\) make the boundary conditions easy.`],
check:[{q:String.raw`Eigenfunctions of \(y''+\lambda y=0\), \(y(0)=0\), \(y'(\pi)=0\):`,o:["sin nx","cos nx","sin((2n−1)x/2)","cos((2n−1)x/2)"],a:2,why:"cos(kπ) = 0 needs kπ = (2n−1)π/2."},
{q:"Eigenvalues of y″+λy=0, y′(0)=y′(L)=0 include…",o:["0", "no zero eigenvalue", "only negative values", "only λ = 1"],a:0,why:"Constants satisfy both conditions."},
{q:"For y″+2αy′+(β+λ)y=0, the substitution y = e^{−αx}u gives…",o:["u″+(λ+β−α²)u=0", "u″+λu=0", "u″−αu=0", "u′=0"],a:0,why:""}]
},
"4.2":{pages:"115–125",
idea:String.raw`<p>Eigenfunctions of one Sturm–Liouville problem are orthogonal with respect to the weight \(p(x)\). So, like Fourier coefficients, the coefficient of \(\varphi_n\) in an expansion of \(f\) is "multiply by \(p\varphi_n\), integrate, divide by the norm".</p>`,
body:String.raw`
<div class="thm"><span class="lab">Theorem 4.2, weighted orthogonality</span><p>If \(\varphi,\psi\) are eigenfunctions for different eigenvalues, then \(\int_a^bp(x)\varphi(x)\psi(x)\,dx=0\).</p>
<p>Why: \(\frac{d}{dx}\big[r(\varphi\psi'-\psi\varphi')\big]=(\lambda-\mu)p\varphi\psi\). Integrate; the boundary conditions make the left side vanish at both ends.</p></div>
<div class="key"><span class="lab">Eigenfunction expansion</span>
<p>\[f(x)=\sum c_n\varphi_n(x)\]
\[c_n=\frac{\int_a^bp\,f\,\varphi_n\,dx}{\int_a^bp\,\varphi_n^2\,dx}.\]</p></div>
<div class="thm"><span class="lab">Theorem 4.3, convergence</span><p>For piecewise smooth \(f\) and a complete set of eigenfunctions, the expansion converges to \(\frac12(f(x+)+f(x-))\) on \((a,b)\).</p></div>
<h3>Normalised eigenfunctions and best approximation (4.2.1)</h3>
<p>Divide each \(\varphi_n\) by \(\sqrt{\int_ap\varphi_n^2}\) to get normalised \(\Phi_n\) with \(\int_a^bp\Phi_n^2=1\). Then the coefficient is simply \(c_n=\int_a^bpf\Phi_n\).</p>
<div class="thm"><span class="lab">Best least-squares approximation</span><p>Among all sums \(\sum_{n=1}^Nd_n\Phi_n\), the one that minimises \(\int_a^bp\big(f-\sum d_n\Phi_n\big)^2dx\) has \(d_n=c_n\). So a partial sum of the eigenfunction expansion is the best you can do with \(N\) terms.</p></div>
<div class="key"><span class="lab">Bessel's inequality and Parseval's equality</span><p>\[\sum_{n=1}^\infty c_n^2\le\int_a^bp\,f^2\,dx\]
(normalised eigenfunctions). If \(f\) is continuous and \(f'\) piecewise continuous, equality holds (Parseval). In particular \(c_n\to0\).</p></div>
<p>With unnormalised \(\varphi_n\) Parseval reads \(\sum c_n^2\int p\varphi_n^2=\int pf^2\).</p>
<div class="warn"><span class="lab">Find the weight first</span><p>If the ODE is not in standard form, multiply by \(e^{\int R}\) first. For \(y''+4y'+(3+\lambda)y=0\) that is \(e^{4x}\), so \(p=e^{4x}\), not 1.</p></div>`,
formulas:[["Orthogonality","\\(\\int_a^bp\\varphi_n\\varphi_m\\,dx=0\\ (n\\ne m)\\)"],["Coefficient","\\(c_n=\\frac{\\int pf\\varphi_n}{\\int p\\varphi_n^2}\\)"],["Convergence","\\(\\frac12(f(x+)+f(x-))\\)"]],
examples:[
E("Example 4.5","Cosine eigenfunctions",String.raw`<p>Expand \(f=x\) on \([0,2)\), \(6\) on \([2,2\pi]\) in the eigenfunctions of \(y''+\lambda y=0\), \(y'(0)=y'(2\pi)=0\).</p>`,
[String.raw`<p>Eigenfunctions \(\cos\frac{nx}2\), \(n\ge0\), weight 1.</p>`,String.raw`<p>\(c_0=\frac1{2\pi}\int_0^{2\pi}f\,dx=\frac{2+6(2\pi-2)}{2\pi}=6-\frac5\pi\).</p>`,String.raw`<p>\(c_n=\frac1\pi\int_0^{2\pi}f\cos\frac{nx}2dx=\frac{4(\cos n-1-2n\sin n)}{n^2\pi}\).</p>`,String.raw`<p>At the jump \(x=2\) the series gives \(\frac12(2+6)=4\).</p>`],String.raw`\(6-\frac5\pi+\sum\frac{4(\cos n-1-2n\sin n)}{n^2\pi}\cos\frac{nx}2\)`),
E("Example 4.6","Nontrivial weight",String.raw`<p>Expand \(f=x\) in the eigenfunctions of \(y''+4y'+(3+\lambda)y=0\), \(y(0)=y(1)=0\).</p>`,
[String.raw`<p>\(r^2+4r+3+\lambda=0\), \(r=-2\pm\sqrt{1-\lambda}\). Only \(1-\lambda=-k^2\) works: \(y=e^{-2x}\sin kx\), \(k=n\pi\).</p>`,String.raw`<p>\(\lambda_n=1+n^2\pi^2\), \(\varphi_n=e^{-2x}\sin n\pi x\). Standard form needs \(e^{4x}\): \(p=e^{4x}\).</p>`,String.raw`<p>\(c_n=\frac{\int_0^1e^{2x}x\sin n\pi x\,dx}{\int_0^1\sin^2n\pi x\,dx}=\frac{-8n\pi-2e^2n^3\pi^3(-1)^n}{(4+n^2\pi^2)^2}\).</p>`],String.raw`\(x=\sum c_ne^{-2x}\sin n\pi x\) on \((0,1)\) with \(c_n\) above`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=1-x\) on \([0,2]\) in eigenfunctions of \(y(0)=y(2)=0\).</p>`,[String.raw`<p>\(\varphi_n=\sin\frac{n\pi x}2\), \(c_n=\int_0^2(1-x)\sin\frac{n\pi x}2dx\).</p>`],String.raw`\(c_n=\frac{2(1+(-1)^n)}{n\pi}\) (only even \(n\)); converges to \(1-x\) on \((0,2)\)`),
E("Problem 2","",String.raw`<p>\(f=x\) on \([0,\pi]\), eigenfunctions of \(y(0)=y'(\pi)=0\).</p>`,[String.raw`<p>\(\varphi_n=\sin\frac{(2n-1)x}2\), \(\int_0^\pi\varphi_n^2=\frac\pi2\).</p>`],String.raw`\(c_n=\frac{8(-1)^{n+1}}{\pi(2n-1)^2}\); converges to \(x\) on \((0,\pi)\)`),
E("Problem 3","",String.raw`<p>\(f=-1\) on \([0,2]\), \(1\) on \((2,4]\), eigenfunctions of \(y'(0)=y(4)=0\).</p>`,[String.raw`<p>\(\varphi_n=\cos\frac{(2n-1)\pi x}8\), norm 2.</p>`],String.raw`\(c_n=\frac{4}{(2n-1)\pi}\Big[(-1)^{n+1}-2\sin\frac{(2n-1)\pi}4\Big]\); converges to 0 at \(x=2\)`),
E("Problem 4","",String.raw`<p>\(f=\sin2x\) on \([0,\pi]\), eigenfunctions of \(y'(0)=y'(\pi)=0\).</p>`,[String.raw`<p>\(\cos nx\): \(c_0=\frac1\pi\int\sin2x=0\), \(c_n=\frac2\pi\int_0^\pi\sin2x\cos nx\,dx\).</p>`],String.raw`\(c_n=\frac{8}{\pi(4-n^2)}\) for odd \(n\), 0 for even \(n\)`),
E("Problem 5","",String.raw`<p>\(f=x^2\) on \([-3\pi,3\pi]\), periodic eigenfunctions.</p>`,[String.raw`<p>Even, so only cosines \(\cos\frac{nx}3\).</p>`],String.raw`\(3\pi^2+\sum\frac{36(-1)^n}{n^2}\cos\frac{nx}3\)`),
E("Problem 6","",String.raw`<p>\(f=0\) on \([0,\frac12]\), 1 on \((\frac12,1]\); eigenfunctions of \(y''+2y'+(1+\lambda)y=0\), \(y(0)=y(1)=0\).</p>`,[String.raw`<p>\(\varphi_n=e^{-x}\sin n\pi x\), weight \(p=e^{2x}\). \(c_n=\frac{\int_{1/2}^1e^{x}\sin n\pi x\,dx}{\int_0^1\sin^2n\pi x\,dx}\).</p>`],String.raw`\(c_n=\frac{2}{1+n^2\pi^2}\Big[e^{1/2}\big(n\pi\cos\frac{n\pi}2-\sin\frac{n\pi}2\big)-(-1)^ne\,n\pi\Big]\); converges to \(\frac12\) at \(x=\frac12\)`),
E("Problem 7","",String.raw`<p>Show the eigenvalues of a Sturm–Liouville problem are real.</p>`,[String.raw`<p>Suppose \(\lambda\) is complex with eigenfunction \(\varphi\). The equation and boundary conditions have real coefficients, so conjugating shows \(\bar\lambda\) is an eigenvalue with eigenfunction \(\bar\varphi\).</p>`,String.raw`<p>If \(\lambda\ne\bar\lambda\), weighted orthogonality gives \(\int_ap\varphi\bar\varphi\,dx=\int_ap|\varphi|^2dx=0\).</p>`,String.raw`<p>But \(p\gt0\) and \(\varphi\not\equiv0\), so the integral is positive. Contradiction.</p>`],String.raw`\(\lambda=\bar\lambda\), so every eigenvalue is real`)],
mistakes:[String.raw`Dropping the weight \(p\) from both integrals.`,String.raw`Forgetting to divide by \(\int p\varphi_n^2\) (it is \(L/2\) for sines and cosines on \([0,L]\), not 1).`],
check:[{q:String.raw`Weight function for \(y''+2y'+\lambda y=0\)?`,o:["1","e^{x}","e^{2x}","e^{−2x}"],a:2,why:String.raw`Multiply by \(e^{\int2}=e^{2x}\).`},{q:"With N terms, which choice of coefficients gives the smallest weighted mean-square error?",o:["The eigenfunction-expansion coefficients","Values of f at N points","Any choice with the same sum","Taylor coefficients"],a:0,why:"That is the best least-squares property."}]
},
"4.3":{pages:"126–135",
idea:String.raw`<p>Fourier series, cosine series and sine series are eigenfunction expansions for \(y''+\lambda y=0\) with periodic, insulated and fixed ends. So everything from 4.2 applies: orthogonality, the coefficient formula, and convergence to the midpoint of a jump.</p>`,
body:String.raw`
<h3>Fourier series on \([-L,L]\) (4.3.1)</h3>
<p>Periodic conditions on \([-L,L]\) give eigenfunctions \(1,\cos\frac{n\pi x}L,\sin\frac{n\pi x}L\), weight 1.</p>
<div class="key"><span class="lab">Fourier series</span><p>\[f(x)\sim\frac{a_0}2+\sum_{n=1}^\infty\Big(a_n\cos\frac{n\pi x}L+b_n\sin\frac{n\pi x}L\Big)\]
\[a_n=\frac1L\int_{-L}^Lf\cos\frac{n\pi x}Ldx\ (n\ge0)\]
\[b_n=\frac1L\int_{-L}^Lf\sin\frac{n\pi x}Ldx.\]</p></div>
<div class="thm"><span class="lab">Theorem 4.4, convergence</span><p>For piecewise smooth \(f\): on \((-L,L)\) the series converges to \(\frac12(f(x+)+f(x-))\). At \(x=\pm L\) it converges to \(\frac12(f(-L+)+f(L-))\), the average of the two end values, because the series is \(2L\)-periodic.</p></div>
<p>Shortcuts: even \(f\) has \(b_n=0\) and \(a_n=\frac2L\int_0^Lf\cos\); odd \(f\) has \(a_n=0\) and \(b_n=\frac2L\int_0^Lf\sin\) (Problems 16, 17). Every \(f\) is even part plus odd part: \(\frac{f(x)+f(-x)}2+\frac{f(x)-f(-x)}2\).</p>
<h3>Cosine series on \([0,L]\) (4.3.2)</h3>
<div class="key"><span class="lab">From \(y'(0)=y'(L)=0\)</span><p>\(\frac{a_0}2+\sum a_n\cos\frac{n\pi x}L\), \(a_n=\frac2L\int_0^Lf\cos\frac{n\pi x}L\). Theorem 4.5: converges to \(\frac12(f(x+)+f(x-))\) inside, to \(f(0+)\) at 0 and \(f(L-)\) at \(L\).</p></div>
<h3>Sine series on \([0,L]\) (4.3.3)</h3>
<div class="key"><span class="lab">From \(y(0)=y(L)=0\)</span><p>\(\sum b_n\sin\frac{n\pi x}L\), \(b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\). Theorem 4.6: converges to \(\frac12(f(x+)+f(x-))\) inside and to 0 at both ends, whatever \(f\) is there.</p></div>
<p>The cosine series is the Fourier series of the even extension of \(f\); the sine series is that of the odd extension. A cosine series of a smooth \(f\) usually converges faster, because the even extension has no jump at 0. Chapter 17 goes further (complex form, Gibbs, differentiation).</p>`,
formulas:[["Full series","\\(a_n=\\frac1L\\int_{-L}^Lf\\cos\\frac{n\\pi x}L,\\ b_n=\\frac1L\\int_{-L}^Lf\\sin\\frac{n\\pi x}L\\)"],["Cosine series","\\(a_n=\\frac2L\\int_0^Lf\\cos\\frac{n\\pi x}L\\)"],["Sine series","\\(b_n=\\frac2L\\int_0^Lf\\sin\\frac{n\\pi x}L\\)"],["At ±L","\\(\\frac12(f(-L+)+f(L-))\\)"]],
examples:[
E("Example 4.7","A jump inside",String.raw`<p>\(f=x\) on \([-3,1)\), \(-2+x\) on \([1,3]\). Fourier series on \([-3,3]\) and its sum.</p>`,
[String.raw`<p>\(a_0=\frac13\int_{-3}^3f=-\frac43\), so the constant term is \(-\frac23\).</p>`,String.raw`<p>\(a_n=\frac13\int f\cos\frac{n\pi x}3=\frac2{n\pi}\sin\frac{n\pi}3\).</p>`,String.raw`<p>\(b_n=\frac13\int f\sin\frac{n\pi x}3=-\frac2{n\pi}\Big(2(-1)^n+\cos\frac{n\pi}3\Big)\).</p>`,String.raw`<p>At \(x=1\): \(\frac12(1+(-1))=0\). At \(x=\pm3\): \(\frac12(f(-3+)+f(3-))=\frac12(-3+1)=-1\).</p>`],String.raw`\(-\frac23+\sum\Big[\frac2{n\pi}\sin\frac{n\pi}3\cos\frac{n\pi x}3-\frac2{n\pi}\big(2(-1)^n+\cos\frac{n\pi}3\big)\sin\frac{n\pi x}3\Big]\); sum 0 at \(x=1\), \(-1\) at \(x=\pm3\), \(f(x)\) elsewhere`),
E("Example 4.8","Cosine series of \\(e^x\\)",String.raw`<p>Cosine series of \(e^x\) on \([0,1]\).</p>`,
[String.raw`<p>\(a_0=2\int_0^1e^x=2(e-1)\).</p>`,String.raw`<p>\(a_n=2\int_0^1e^x\cos n\pi x\,dx=\frac{2(e(-1)^n-1)}{1+n^2\pi^2}\).</p>`],String.raw`\(e-1+\sum\frac{2(e(-1)^n-1)}{1+n^2\pi^2}\cos n\pi x\), converging to \(e^x\) on all of \([0,1]\)`),
E("Example 4.9","Sine series of \\(e^x\\)",String.raw`<p>Sine series of \(e^x\) on \([0,1]\). Compare with Example 4.8.</p>`,
[String.raw`<p>\(b_n=2\int_0^1e^x\sin n\pi x\,dx=\frac{2n\pi(1-e(-1)^n)}{1+n^2\pi^2}\).</p>`,String.raw`<p>\(b_n\sim\frac1n\) (slow) versus \(a_n\sim\frac1{n^2}\) for the cosine series: the odd extension jumps at 0 and 1.</p>`],String.raw`\(\sum\frac{2n\pi(1-e(-1)^n)}{1+n^2\pi^2}\sin n\pi x\); sum is \(e^x\) on \((0,1)\) and 0 at \(x=0,1\)`)],
problems:[
E("Problem 2","",String.raw`<p>Fourier series of \(f=-x\) on \([-1,1]\) and its sum.</p>`,[String.raw`<p>Odd: \(a_n=0\), \(b_n=2\int_0^1(-x)\sin n\pi x=\frac{2(-1)^n}{n\pi}\).</p>`],String.raw`\(\sum\frac{2(-1)^n}{n\pi}\sin n\pi x\); sum \(-x\) on \((-1,1)\), 0 at \(\pm1\)`),
E("Problem 3","",String.raw`<p>\(f=\cosh\pi x\) on \([-1,1]\).</p>`,[String.raw`<p>Even. \(\frac{a_0}2=\frac{\sinh\pi}\pi\), \(a_n=\frac{2(-1)^n\sinh\pi}{\pi(n^2+1)}\).</p>`],String.raw`\(\frac{\sinh\pi}\pi+\frac{2\sinh\pi}\pi\sum\frac{(-1)^n}{n^2+1}\cos n\pi x\); sum \(\cosh\pi x\) on \([-1,1]\)`),
E("Problem 4","",String.raw`<p>\(f=1-|x|\) on \([-2,2]\).</p>`,[String.raw`<p>Even, average 0. \(a_n=\int_0^2(1-x)\cos\frac{n\pi x}2dx=\frac{4(1-(-1)^n)}{n^2\pi^2}\).</p>`],String.raw`\(\sum\frac{8}{(2k-1)^2\pi^2}\cos\frac{(2k-1)\pi x}2\); sum \(1-|x|\) on \([-2,2]\)`),
E("Problem 5","",String.raw`<p>\(f=-4\) on \([-\pi,0]\), \(4\) on \((0,\pi]\).</p>`,[String.raw`<p>Odd: \(b_n=\frac{8(1-(-1)^n)}{n\pi}\).</p>`],String.raw`\(\frac{16}\pi\sum\frac{\sin(2k-1)x}{2k-1}\); sum 0 at \(0\) and \(\pm\pi\), \(f\) elsewhere`),
E("Problem 7","",String.raw`<p>\(f=x^2-x+3\) on \([-2,2]\).</p>`,[String.raw`<p>\(\frac{a_0}2=\frac{13}3\), \(a_n=\frac{16(-1)^n}{n^2\pi^2}\), \(b_n=\frac{4(-1)^n}{n\pi}\).</p>`,String.raw`<p>At \(\pm2\): \(\frac12(f(-2)+f(2))=\frac12(9+5)=7\).</p>`],String.raw`\(\frac{13}3+\sum\Big[\frac{16(-1)^n}{n^2\pi^2}\cos\frac{n\pi x}2+\frac{4(-1)^n}{n\pi}\sin\frac{n\pi x}2\Big]\); sum \(f\) inside, 7 at \(\pm2\)`),
E("Problem 8","",String.raw`<p>\(f=-x\) on \([-5,0)\), \(1+x^2\) on \([0,5]\). Sum of the series.</p>`,[String.raw`<p>Jump at 0: \(\frac12(0+1)=\frac12\). Ends: \(\frac12(f(-5+)+f(5-))=\frac12(5+26)\).</p>`,String.raw`<p>\(\frac{a_0}2=\frac{71}{12}\), \(a_n=\frac{5(11(-1)^n-1)}{n^2\pi^2}\).</p>`],String.raw`Sum: \(\frac12\) at 0, \(\frac{31}2\) at \(\pm5\), \(f(x)\) elsewhere`),
E("Problem 9","",String.raw`<p>\(f=1\) on \([-\pi,0)\), \(2\) on \([0,\pi]\).</p>`,[],String.raw`\(\frac32+\sum\frac{1-(-1)^n}{n\pi}\sin nx\); sum \(\frac32\) at \(0,\pm\pi\)`),
E("Problem 12","",String.raw`<p>\(f=1-x\) on \([-1,0]\), 0 on \((0,1]\).</p>`,[],String.raw`\(\frac34+\sum\Big[\frac{(-1)^n-1}{n^2\pi^2}\cos n\pi x+\frac{2(-1)^n-1}{n\pi}\sin n\pi x\Big]\); sum \(\frac12\) at 0, 1 at \(\pm1\)`),
E("Problem 13","",String.raw`<p>Sum of the Fourier series of \(f=2x\) on \([-3,-2)\), 0 on \([-2,1)\), \(x^2\) on \([1,3]\).</p>`,[String.raw`<p>Jumps: \(x=-2\): \(\frac12(-4+0)\); \(x=1\): \(\frac12(0+1)\). Ends: \(\frac12(-6+9)\).</p>`],String.raw`\(-2\) at \(x=-2\), \(\frac12\) at \(x=1\), \(\frac32\) at \(\pm3\), \(f(x)\) elsewhere`),
E("Problem 15","",String.raw`<p>Sum for \(f=-2\) on \([-4,-2]\), \(1+x^2\) on \((-2,2]\), 0 on \((2,4]\).</p>`,[],String.raw`\(\frac32\) at \(-2\), \(\frac52\) at \(2\), \(-1\) at \(\pm4\), \(f(x)\) elsewhere`),
E("Problem 18","",String.raw`<p>Show every \(f\) on \([-L,L]\) is even plus odd.</p>`,[],String.raw`\(f=\frac{f(x)+f(-x)}2+\frac{f(x)-f(-x)}2\), first part even, second odd`),
E("Problem 19","",String.raw`<p>Which functions are both even and odd?</p>`,[String.raw`<p>\(f(-x)=f(x)\) and \(f(-x)=-f(x)\) give \(f=-f\).</p>`],String.raw`Only \(f\equiv0\)`),
E("Problem 20","",String.raw`<p>Sine and cosine series of \(f=4\) on \([0,3]\).</p>`,[],String.raw`Cosine series: just 4. Sine series: \(\sum\frac{8(1-(-1)^n)}{n\pi}\sin\frac{n\pi x}3\), sum 0 at \(0\) and \(3\)`),
E("Problem 21","",String.raw`<p>\(f=1\) on \([0,1]\), \(-1\) on \((1,2]\).</p>`,[],String.raw`Cosine: \(\sum\frac{4\sin(n\pi/2)}{n\pi}\cos\frac{n\pi x}2\). Sine: \(\sum\frac{2(1+(-1)^n-2\cos(n\pi/2))}{n\pi}\sin\frac{n\pi x}2\). Both give 0 at \(x=1\)`),
E("Problem 23","",String.raw`<p>\(f=2x\) on \([0,1]\).</p>`,[],String.raw`Cosine: \(1+\sum\frac{4((-1)^n-1)}{n^2\pi^2}\cos n\pi x\) (sum \(2x\) on \([0,1]\)). Sine: \(\sum\frac{4(-1)^{n+1}}{n\pi}\sin n\pi x\) (sum 0 at \(x=1\))`),
E("Problem 24","",String.raw`<p>\(f=x^2\) on \([0,2]\).</p>`,[],String.raw`Cosine: \(\frac43+\sum\frac{16(-1)^n}{n^2\pi^2}\cos\frac{n\pi x}2\). Sine: \(\sum\frac{8\big(2(-1)^n-2-(-1)^nn^2\pi^2\big)}{n^3\pi^3}\sin\frac{n\pi x}2\)`),
E("Problem 25","",String.raw`<p>\(f=e^{-x}\) on \([0,1]\).</p>`,[],String.raw`Cosine: \(1-e^{-1}+\sum\frac{2(1-(-1)^ne^{-1})}{1+n^2\pi^2}\cos n\pi x\). Sine: \(\sum\frac{2n\pi(1-(-1)^ne^{-1})}{1+n^2\pi^2}\sin n\pi x\)`),
E("Problem 30","",String.raw`<p>Sum \(\sum_{n\ge1}\frac{(-1)^n}{4n^2-1}\) using the cosine series of \(\sin x\) on \([0,\pi]\).</p>`,[String.raw`<p>\(a_0=\frac4\pi\), odd \(a_n=0\), \(a_{2n}=-\frac{4}{\pi(4n^2-1)}\): \(\sin x=\frac2\pi-\frac4\pi\sum\frac{\cos2nx}{4n^2-1}\).</p>`,String.raw`<p>Put \(x=\frac\pi2\): \(\cos n\pi=(-1)^n\), so \(1=\frac2\pi-\frac4\pi\sum\frac{(-1)^n}{4n^2-1}\).</p>`],String.raw`\(\sum\frac{(-1)^n}{4n^2-1}=\frac12-\frac\pi4\)`)],
mistakes:[String.raw`Saying the series equals \(f(\pm L)\) at the ends. It equals the average of the two end values.`,String.raw`Using \(\frac1L\) on a half-range series: it is \(\frac2L\).`],
check:[{q:"The cosine series on [0, L] is the eigenfunction expansion for which boundary conditions?",o:["y(0)=y(L)=0","y′(0)=y′(L)=0","periodic","y(0)=y′(L)=0"],a:1,why:"Cosines have zero slope at 0 and L, so they match y′(0)=y′(L)=0."},{q:"A sine series on [0, L] at x = 0 always gives…",o:["f(0)","0","f(L)","the average of f"],a:1,why:"Every sin(nπx/L) is 0 there."}]}
}
});
})();
