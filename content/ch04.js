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
check:[{q:String.raw`Eigenfunctions of \(y''+\lambda y=0\), \(y(0)=0\), \(y'(\pi)=0\):`,o:["sin nx","cos nx","sin((2n−1)x/2)","cos((2n−1)x/2)"],a:2,why:"cos(kπ) = 0 needs kπ = (2n−1)π/2."}]
},
"4.2":{pages:"115–125",
idea:String.raw`<p>Eigenfunctions of one Sturm–Liouville problem are orthogonal with respect to the weight \(p(x)\). So, like Fourier coefficients, the coefficient of \(\varphi_n\) in an expansion of \(f\) is "multiply by \(p\varphi_n\), integrate, divide by the norm".</p>`,
body:String.raw`
<div class="thm"><span class="lab">Theorem 4.2, weighted orthogonality</span><p>If \(\varphi,\psi\) are eigenfunctions for different eigenvalues, then \(\int_a^bp(x)\varphi(x)\psi(x)\,dx=0\).</p>
<p>Why: \(\frac{d}{dx}\big[r(\varphi\psi'-\psi\varphi')\big]=(\lambda-\mu)p\varphi\psi\). Integrate; the boundary conditions make the left side vanish at both ends.</p></div>
<div class="key"><span class="lab">Eigenfunction expansion</span>
<p>\[f(x)=\sum c_n\varphi_n(x),\qquad c_n=\frac{\int_a^bp\,f\,\varphi_n\,dx}{\int_a^bp\,\varphi_n^2\,dx}.\]</p></div>
<div class="thm"><span class="lab">Theorem 4.3, convergence</span><p>For piecewise smooth \(f\) and a complete set of eigenfunctions, the expansion converges to \(\frac12(f(x+)+f(x-))\) on \((a,b)\).</p></div>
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
E("Problem 6","",String.raw`<p>\(f=0\) on \([0,\frac12]\), 1 on \((\frac12,1]\); eigenfunctions of \(y''+2y'+(1+\lambda)y=0\), \(y(0)=y(1)=0\).</p>`,[String.raw`<p>\(\varphi_n=e^{-x}\sin n\pi x\), weight \(p=e^{2x}\). \(c_n=\frac{\int_{1/2}^1e^{x}\sin n\pi x\,dx}{\int_0^1\sin^2n\pi x\,dx}\).</p>`],String.raw`\(c_n=\frac{2}{1+n^2\pi^2}\Big[e^{1/2}\big(n\pi\cos\frac{n\pi}2-\sin\frac{n\pi}2\big)-(-1)^ne\,n\pi\Big]\); converges to \(\frac12\) at \(x=\frac12\)`)],
mistakes:[String.raw`Dropping the weight \(p\) from both integrals.`,String.raw`Forgetting to divide by \(\int p\varphi_n^2\) (it is \(L/2\) for sines and cosines on \([0,L]\), not 1).`],
check:[{q:String.raw`Weight function for \(y''+2y'+\lambda y=0\)?`,o:["1","e^{x}","e^{2x}","e^{−2x}"],a:2,why:String.raw`Multiply by \(e^{\int2}=e^{2x}\).`}]
},
"4.3":{pages:"125–136",
idea:String.raw`<p>Fourier series, sine series and cosine series are the eigenfunction expansions for the periodic, Dirichlet and Neumann problems for \(y''+\lambda y=0\). Chapter 17 treats them in full; this section ties them to Sturm–Liouville theory.</p>`,
body:String.raw`
<ul><li>Periodic on \([-L,L]\) gives \(1,\cos\frac{n\pi x}L,\sin\frac{n\pi x}L\): the Fourier series.</li>
<li>\(y'(0)=y'(L)=0\) gives \(\cos\frac{n\pi x}L\): the cosine series.</li>
<li>\(y(0)=y(L)=0\) gives \(\sin\frac{n\pi x}L\): the sine series.</li></ul>
<p>The coefficient formula \(\frac{\int f\varphi_n}{\int\varphi_n^2}\) becomes \(\frac1L\int_{-L}^L\) for the full series and \(\frac2L\int_0^L\) for the half-range series. Work through Sections 17.1 and 17.2 for examples and book problems.</p>`,
formulas:[["Full series","\\(a_n=\\frac1L\\int_{-L}^Lf\\cos\\frac{n\\pi x}L\\)"],["Half range","\\(\\frac2L\\int_0^L\\)"]],
examples:[],problems:[],
check:[{q:"The cosine series on [0, L] is the eigenfunction expansion for which boundary conditions?",o:["y(0)=y(L)=0","y′(0)=y′(L)=0","periodic","y(0)=y′(L)=0"],a:1,why:""}]}
}
});
})();
