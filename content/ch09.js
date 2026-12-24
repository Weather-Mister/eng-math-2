(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(9,{
intro:String.raw`<p>Instead of separating variables, apply a transform in one variable. Derivatives in that variable turn into multiplication, the PDE becomes an ODE in the other variable, you solve it, then invert. Choose the transform that matches the range of the variable and the data you are given.</p>`,
map:String.raw`<ul><li>9.1: Laplace transform in \(t\) (for \(t\gt0\), with initial data).</li><li>9.2: Fourier transform in \(x\) on the whole line.</li><li>9.3: Fourier sine or cosine transform in \(x\) on a half-line.</li></ul>`,
sections:{
"9.1":{pages:"291–298",
idea:String.raw`<p>Take the Laplace transform in \(t\). Then \(u_t\to sU-u(x,0)\), \(u_{tt}\to s^2U-su(x,0)-u_t(x,0)\), while \(x\)-derivatives pass straight through. You get an ODE in \(x\) with \(s\) as a parameter.</p>`,
body:String.raw`
<div class="key"><span class="lab">The rules you use</span><p>
\(\mathcal L[u_t]=sU-u(x,0)\), \(\mathcal L[u_{tt}]=s^2U-su(x,0)-u_t(x,0)\), \(\mathcal L[u_{xx}]=U''\) (prime is \(d/dx\)).<br>
Shift: \(\mathcal L^{-1}[e^{-as}F(s)]=f(t-a)H(t-a)\).<br>
Heat-type inverses: \(\mathcal L^{-1}\big[e^{-\alpha\sqrt s}\big]=\frac{\alpha}{2\sqrt\pi t^{3/2}}e^{-\alpha^2/4t}\), \(\mathcal L^{-1}\big[\frac1se^{-\alpha\sqrt s}\big]=\operatorname{erfc}\frac\alpha{2\sqrt t}\).</p></div>
<div class="note"><span class="lab">Choosing the variable</span><p>Transform the variable where you know the data at 0. For a half-line string with \(y(x,0),y_t(x,0)\) given but \(y_t(0,t)\) unknown, transforming in \(x\) gets stuck; transforming in \(t\) works.</p></div>
<h3>Recipe</h3>
<ol><li>Transform in \(t\), using the initial conditions.</li><li>Solve the ODE in \(x\): \(U=c_1e^{\sqrt{s/k}x}+c_2e^{-\sqrt{s/k}x}+U_p\) (heat) or \(e^{\pm sx/c}\) (wave).</li><li>Kill the growing exponential (bounded as \(x\to\infty\)), match the boundary condition at \(x=0\).</li><li>Invert, often with a shift or convolution.</li></ol>
<p>A wave solution containing \(e^{-sx/c}\) inverts to \(H(t-x/c)\): nothing happens at \(x\) until the signal from the end arrives.</p>`,
formulas:[["Time derivative","\\(\\mathcal L[u_t]=sU-u(x,0)\\)"],["Second","\\(\\mathcal L[u_{tt}]=s^2U-su(x,0)-u_t(x,0)\\)"],["Shift","\\(e^{-as}F\\to f(t-a)H(t-a)\\)"],["erfc","\\(\\frac1se^{-\\alpha\\sqrt s}\\to\\operatorname{erfc}\\frac\\alpha{2\\sqrt t}\\)"]],
examples:[
E("9.1.1","String pulled down by gravity",String.raw`<p>\(y_{tt}=c^2y_{xx}-A\), \(x\gt0\); \(y=y_t=0\) at \(t=0\); \(y(0,t)=0\); \(y_x\to0\) as \(x\to\infty\).</p>`,
[String.raw`<p>Transform: \(s^2Y=c^2Y''-\frac As\), so \(Y''-\frac{s^2}{c^2}Y=\frac A{c^2s}\). Particular: \(-\frac A{s^3}\).</p>`,String.raw`<p>\(Y=k_1e^{sx/c}+k_2e^{-sx/c}-\frac A{s^3}\). Boundedness: \(k_1=0\). \(Y(0,s)=0\): \(k_2=\frac A{s^3}\).</p>`,String.raw`<p>Invert \(\frac A{s^3}e^{-sx/c}\) with the shift: \(\frac A2(t-\frac xc)^2H(t-\frac xc)\).</p>`],String.raw`\(y=\frac A2\big(t-\frac xc\big)^2H\big(t-\frac xc\big)-\frac A2t^2\)`),
E("9.1.2","End temperature \\(f(t)\\)",String.raw`<p>\(u_t=ku_{xx}\), \(x\gt0\); \(u(x,0)=0\); \(u(0,t)=f(t)\); \(u\to0\) as \(x\to\infty\).</p>`,
[String.raw`<p>\(sU=kU''\Rightarrow U=c_2e^{-\sqrt{s/k}x}\), \(c_2=F(s)\).</p>`,String.raw`<p>Convolution: \(\mathcal L^{-1}[e^{-\sqrt{s/k}x}]=\frac x{2\sqrt{\pi k}t^{3/2}}e^{-x^2/4kt}\).</p>`],String.raw`\(u=f(t)*\frac x{2\sqrt{\pi k}\,t^{3/2}}e^{-x^2/4kt}\)`),
E("9.1.3","Initial \\(A\\), end at \\(B\\) then 0",String.raw`<p>\(u(x,0)=A\), \(u(0,t)=B\) for \(t\le t_0\), 0 after.</p>`,
[String.raw`<p>\(u(0,t)=B[1-H(t-t_0)]\). \(U=c_2e^{-\sqrt{s/k}x}+\frac As\).</p>`,String.raw`<p>\(c_2=\frac{B-A}s-\frac Bse^{-t_0s}\). Invert with erfc and the shift.</p>`],String.raw`\(u=A+(B-A)\operatorname{erfc}\frac x{2\sqrt{kt}}-B\operatorname{erfc}\frac x{2\sqrt{k(t-t_0)}}H(t-t_0)\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(y_{tt}=c^2y_{xx}+K\), zero initial data, \(y(0,t)=f(t)\), bounded.</p>`,[String.raw`<p>\(Y=\big(F(s)-\frac K{s^3}\big)e^{-sx/c}+\frac K{s^3}\).</p>`],String.raw`\(y=\Big[f\big(t-\frac xc\big)-\frac K2\big(t-\frac xc\big)^2\Big]H\big(t-\frac xc\big)+\frac K2t^2\)`),
E("Problem 3","",String.raw`<p>\(y_{tt}=c^2y_{xx}-At\), zero initial data, \(y(0,t)=f(t)\), \(y\to0\) as \(x\to\infty\).</p>`,[String.raw`<p>\(Y''-\frac{s^2}{c^2}Y=\frac A{c^2s^2}\): particular \(-\frac A{s^4}\).</p>`,String.raw`<p>\(Y=\big(F(s)+\frac A{s^4}\big)e^{-sx/c}-\frac A{s^4}\). Invert with the shift and \(\mathcal L^{-1}[s^{-4}]=\frac{t^3}6\).</p>`],String.raw`\(y=\Big[f\big(t-\frac xc\big)+\frac A6\big(t-\frac xc\big)^3\Big]H\big(t-\frac xc\big)-\frac A6t^3\)`),
E("Problem 4","",String.raw`<p>\(y_{tt}=c^2y_{xx}\), zero initial data, \(y(0,t)=f(t)\).</p>`,[String.raw`<p>\(Y=F(s)e^{-sx/c}\).</p>`],String.raw`\(y=f\big(t-\frac xc\big)H\big(t-\frac xc\big)\): the end motion travels down the string at speed \(c\)`),
E("Problem 5","",String.raw`<p>\(y_{tt}=c^2y_{xx}-Axt\), zero initial data, \(y(0,t)=e^{-t}\).</p>`,[String.raw`<p>Particular \(-\frac{Ax}{s^4}\) (it is zero at \(x=0\)). \(Y=\frac1{s+1}e^{-sx/c}-\frac{Ax}{s^4}\).</p>`],String.raw`\(y=e^{-(t-x/c)}H\big(t-\frac xc\big)-\frac A6xt^3\)`),
E("Problem 6","",String.raw`<p>\(u_t=ku_{xx}\), \(u(x,0)=0\), \(u(0,t)=t^2\).</p>`,[String.raw`<p>Same as 9.1.2 with \(f=t^2\).</p>`],String.raw`\(u=\int_0^t(t-\tau)^2\frac x{2\sqrt{\pi k}\,\tau^{3/2}}e^{-x^2/4k\tau}d\tau\)`),
E("Problem 7","",String.raw`<p>\(u_t=ku_{xx}\), \(u(x,0)=e^{-x}\), \(u(0,t)=0\).</p>`,[String.raw`<p>\(U''-\frac skU=-\frac{e^{-x}}k\): particular \(\frac{e^{-x}}{s-k}\).</p>`,String.raw`<p>\(U=\frac1{s-k}\big(e^{-x}-e^{-\sqrt{s/k}x}\big)\).</p>`],String.raw`\(u=e^{kt-x}-e^{kt}*\frac x{2\sqrt{\pi k}t^{3/2}}e^{-x^2/4kt}\)`)],
mistakes:[String.raw`Forgetting \(-u(x,0)\) in the transform of \(u_t\).`,String.raw`Keeping the \(e^{+\sqrt sx}\) term.`],
check:[{q:String.raw`\(\mathcal L^{-1}\big[\frac1{s^2}e^{-3s}\big]=\)`,o:["(t−3)H(t−3)","t−3","e^{−3t}t","H(t−3)"],a:0,why:"Second shifting theorem: L⁻¹[F(s)e^{−as}] = f(t−a)H(t−a) with f(t) = t."},
{q:"Transform in t, the wave term y_tt becomes…",o:["s²Y − s y(x,0) − y_t(x,0)", "sY", "Y″", "s²Y only"],a:0,why:""},
{q:"e^{−sx/c} in Y means the solution contains…",o:["H(t − x/c)", "e^{−x}", "sin(x/c)", "nothing special"],a:0,why:"Shift theorem."}]
},
"9.2":{pages:"299–305",
idea:String.raw`<p>On the whole line, the Fourier transform in \(x\) turns \(\partial_x^2\) into \(-\omega^2\). The heat equation becomes \(\hat u_t=-k\omega^2\hat u\), which is solved by one exponential.</p>`,
body:String.raw`
<div class="def"><span class="lab">Fourier transform</span><p>\(\hat f(\omega)=\int_{-\infty}^\infty f(x)e^{-i\omega x}dx\), \(f(x)=\frac1{2\pi}\int\hat f(\omega)e^{i\omega x}d\omega\). Rule: \(\widehat{f^{(n)}}=(i\omega)^n\hat f\). Same as Chapter 18.</p></div>
<div class="key"><span class="lab">Heat on the line</span><p>\(\hat u(\omega,t)=\hat f(\omega)e^{-k\omega^2t}\). Since \(\mathcal F^{-1}[e^{-k\omega^2t}]=\frac1{2\sqrt{\pi kt}}e^{-x^2/4kt}\), the convolution theorem gives
\[u=\frac1{2\sqrt{\pi kt}}\int f(\xi)e^{-(x-\xi)^2/4kt}d\xi,\]
the same heat-kernel formula as Section 5.3.</p></div>
<div class="key"><span class="lab">Wave on the line</span><p>\(\hat y=\hat f\cos(\omega ct)+\frac{\hat g}{\omega c}\sin(\omega ct)\); inverting gives d'Alembert.</p></div>
<div class="key"><span class="lab">Upper half-plane</span><p>\(\hat u_{yy}=\omega^2\hat u\), bounded: \(\hat u=\hat f(\omega)e^{-|\omega|y}\). Inverting gives \(\frac y\pi\int\frac{f(\xi)}{y^2+(\xi-x)^2}d\xi\) (Section 7.4).</p></div>
<p>Note the \(e^{-|\omega|y}\): one formula covers \(\omega\gt0\) and \(\omega\lt0\).</p>`,
formulas:[["Derivative","\\(\\widehat{u_{xx}}=-\\omega^2\\hat u\\)"],["Heat","\\(\\hat u=\\hat fe^{-k\\omega^2t}\\)"],["Half-plane","\\(\\hat u=\\hat fe^{-|\\omega|y}\\)"]],
examples:[
E("Example 9.1","A box",String.raw`<p>\(\hat f\) for \(f=k\) on \([-a,a]\), 0 outside.</p>`,
[String.raw`<p>\(\int_{-a}^ake^{-i\omega x}dx=\frac{k}{-i\omega}(e^{-i\omega a}-e^{i\omega a})\).</p>`],String.raw`\(\hat f=\frac{2k}\omega\sin a\omega\)`),
E("9.2.1","Heat with a box",String.raw`<p>Solve \(u_t=ku_{xx}\) with \(f=1\) on \([-1,1]\), 0 outside, by transform.</p>`,
[String.raw`<p>\(\hat u=\frac{2\sin\omega}\omega e^{-k\omega^2t}\).</p>`,String.raw`<p>Invert: \(u=\frac1{2\pi}\int\frac{2\sin\omega}\omega e^{-k\omega^2t}e^{i\omega x}d\omega=\frac1\pi\int_0^\infty\frac{2\sin\omega\cos\omega x}\omega e^{-k\omega^2t}d\omega\).</p>`],String.raw`\(u=\frac12\big[\operatorname{erf}\frac{1-x}{2\sqrt{kt}}+\operatorname{erf}\frac{1+x}{2\sqrt{kt}}\big]\)`)],
problems:[
E("Problem 1","",String.raw`<p>Heat, \(f=e^{-4|x|}\).</p>`,[],String.raw`\(u=\frac1{2\sqrt{\pi kt}}\int_{-\infty}^\infty e^{-4|\xi|}e^{-(x-\xi)^2/4kt}d\xi\)`),
E("Problem 3","",String.raw`<p>Heat, \(f=x\) on \([0,4]\), 0 outside.</p>`,[],String.raw`\(u=\frac1{2\sqrt{\pi kt}}\int_0^4\xi e^{-(x-\xi)^2/4kt}d\xi\)`),
E("Problem 5","",String.raw`<p>Wave, \(c=12\), \(f=e^{-5|x|}\), \(g=0\).</p>`,[String.raw`<p>\(\hat f=\frac{10}{25+\omega^2}\).</p>`],String.raw`\(y=\frac1\pi\int_0^\infty\frac{10}{25+\omega^2}\cos\omega x\cos12\omega t\,d\omega\)`),
E("Problem 7","",String.raw`<p>Wave, \(c=4\), \(f=0\), \(g=\sin x\) on \([-\pi,\pi]\).</p>`,[],String.raw`\(y=\int_0^\infty\frac{\sin\pi\omega}{2\pi\omega(1-\omega^2)}\sin\omega x\sin4\omega t\,d\omega\)`),
E("Problem 11","",String.raw`<p>Half-plane, \(u(x,0)=-1\) on \([-4,0)\), 1 on \([0,4)\), 0 elsewhere.</p>`,[],String.raw`\(u=\frac1\pi\Big[2\arctan\frac xy-\arctan\frac{4+x}y+\arctan\frac{4-x}y\Big]\)`),
E("Problem 2","",String.raw`<p>Heat on the line, \(f=\sin x\) for \(|x|\le\pi\), 0 otherwise.</p>`,[String.raw`<p>\(\hat f(\omega)=\int_{-\pi}^\pi\sin x\,e^{-i\omega x}dx=\frac{2i\sin\pi\omega}{\omega^2-1}\).</p>`],String.raw`\(u=\frac1{2\sqrt{\pi kt}}\int_{-\pi}^\pi\sin\xi\,e^{-(x-\xi)^2/4kt}d\xi=\frac2\pi\int_0^\infty\frac{\sin\pi\omega}{1-\omega^2}\sin\omega x\,e^{-\omega^2kt}d\omega\)`),
E("Problem 4","",String.raw`<p>Heat, \(f=e^{-x}\) for \(|x|\le1\).</p>`,[],String.raw`\(u=\frac1{2\sqrt{\pi kt}}\int_{-1}^1e^{-\xi}e^{-(x-\xi)^2/4kt}d\xi\)`),
E("Problem 8","",String.raw`<p>Wave, \(c=1\), \(g=0\), \(f=2-|x|\) on \([-2,2]\).</p>`,[String.raw`<p>\(\hat f=\frac{4\sin^2\omega}{\omega^2}\) and \(\hat y=\hat f\cos\omega t\).</p>`],String.raw`\(y=\frac12[f(x-t)+f(x+t)]=\frac1\pi\int_0^\infty\frac{4\sin^2\omega}{\omega^2}\cos\omega x\cos\omega t\,d\omega\)`),
E("Problem 9","",String.raw`<p>Wave, \(c=3\), \(f=0\), \(g=e^{-2x}\) for \(x\ge1\).</p>`,[],String.raw`\(y=\int_0^\infty\frac{e^{-2}}{3\pi\omega(4+\omega^2)}\Big[(2\cos\omega-\omega\sin\omega)\cos\omega x+(\omega\cos\omega+2\sin\omega)\sin\omega x\Big]\sin3\omega t\,d\omega\)`),
E("Problem 10","",String.raw`<p>Wave, \(c=2\), \(f=0\), \(g=1\) on \([0,2]\), \(-1\) on \([-2,0)\).</p>`,[String.raw`<p>d'Alembert is fastest: \(y=\frac14\int_{x-2t}^{x+2t}g\).</p>`],String.raw`\(y=\frac14\big[G(x+2t)-G(x-2t)\big]\) with \(G(w)=\int_0^wg=\min(|w|,2)\)`),
E("Problem 12","",String.raw`<p>Upper half-plane, \(u(x,0)=x\) on \([0,1]\), 0 elsewhere.</p>`,[String.raw`<p>\(\frac y\pi\int_0^1\frac{\xi\,d\xi}{y^2+(\xi-x)^2}\): write \(\xi=(\xi-x)+x\).</p>`],String.raw`\(u=\frac y{2\pi}\ln\frac{(1-x)^2+y^2}{x^2+y^2}+\frac x\pi\Big[\arctan\frac{1-x}y+\arctan\frac xy\Big]\)`)],
mistakes:[String.raw`Writing \(e^{-\omega y}\) for all \(\omega\): it blows up for \(\omega\lt0\). Use \(e^{-|\omega|y}\).`],
check:[{q:String.raw`\(\mathcal F[u_{xx}]=\)`,o:["−ω² û","ω² û","iω û","−iω û"],a:0,why:"Each x-derivative brings a factor iω, and (iω)² = −ω²."},
{q:"Fourier transform of the heat equation in x gives û(ω,t) =…",o:["f̂ e^{−kω²t}", "f̂ e^{kω²t}", "f̂ cos ωt", "f̂/(1+ω²)"],a:0,why:""},
{q:"In the half-plane, û(ω,y) = f̂ e^{…}",o:["−|ω|y", "−ωy", "ωy", "−ω²y"],a:0,why:"Bounded for both signs of ω."}]
},
"9.3":{pages:"305–309",
idea:String.raw`<p>On \(x\ge0\), use the sine transform when \(u(0,t)\) is given and the cosine transform when \(u_x(0,t)\) is given. The operational rule needs exactly that end value.</p>`,
body:String.raw`
<div class="key"><span class="lab">Transforms and rules</span><p>
\(\hat f_S=\int_0^\infty f\sin\omega\xi\,d\xi\), inverse \(f=\frac2\pi\int_0^\infty\hat f_S\sin\omega x\,d\omega\); \(\widehat{f''}_S=-\omega^2\hat f_S+\omega f(0)\).<br>
\(\hat f_C=\int_0^\infty f\cos\omega\xi\,d\xi\), inverse \(\frac2\pi\int_0^\infty\hat f_C\cos\omega x\,d\omega\); \(\widehat{f''}_C=-\omega^2\hat f_C-f'(0)\).</p></div>
<div class="key"><span class="lab">Half-line string, \(y(0,t)=0\)</span><p>\(\hat y_S''=-\omega^2c^2\hat y_S\Rightarrow\hat y_S=\hat f_S\cos\omega ct+\frac{\hat g_S}{\omega c}\sin\omega ct\).
\[y=\frac2\pi\int_0^\infty\Big[\hat f_S\cos\omega ct+\frac{\hat g_S}{\omega c}\sin\omega ct\Big]\sin\omega x\,d\omega.\]</p></div>
<p>Same answer as Section 6.2's sine-integral method. The transform route also handles extra terms like \(-tu\) easily (they just change the ODE).</p>`,
formulas:[["Sine rule","\\(\\widehat{f''}_S=-\\omega^2\\hat f_S+\\omega f(0)\\)"],["Cosine rule","\\(\\widehat{f''}_C=-\\omega^2\\hat f_C-f'(0)\\)"]],
examples:[
E("9.3.1","Hat shape and \\(e^{-x}\\) velocity",String.raw`<p>\(y(0,t)=0\); \(f=x\) on \([0,\frac12]\), \(1-x\) on \([\frac12,1]\), 0 beyond; \(g=e^{-x}\).</p>`,
[String.raw`<p>\(\hat f_S=\frac{2\sin(\omega/2)-\sin\omega}{\omega^2}\), \(\hat g_S=\frac\omega{1+\omega^2}\).</p>`],String.raw`\(y=\frac2\pi\int_0^\infty\Big[\frac{2\sin\frac\omega2-\sin\omega}{\omega^2}\cos\omega ct+\frac{\sin\omega ct}{c(1+\omega^2)}\Big]\sin\omega x\,d\omega\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(c=3\), \(g=0\), \(f=x(1-x)\) on \([0,1]\), 0 beyond.</p>`,[],String.raw`\(y=\frac2\pi\int_0^\infty\frac{2-2\cos\omega-\omega\sin\omega}{\omega^3}\sin\omega x\cos3\omega t\,d\omega\)`),
E("Problem 2","",String.raw`<p>\(c=3\), \(f=0\), \(g=2\) on \((4,11]\), 0 elsewhere.</p>`,[String.raw`<p>\(\hat g_S=\frac{2(\cos4\omega-\cos11\omega)}\omega\).</p>`],String.raw`\(y=\frac2\pi\int_0^\infty\frac{2(\cos4\omega-\cos11\omega)}{3\omega^2}\sin\omega x\sin3\omega t\,d\omega\)`),
E("Problem 4","",String.raw`<p>\(c=6\), \(f=-2e^{-x}\), \(g=0\).</p>`,[],String.raw`\(y=-\frac4\pi\int_0^\infty\frac{\omega}{1+\omega^2}\sin\omega x\cos6\omega t\,d\omega\)`),
E("Problem 6","",String.raw`<p>\(u_t=u_{xx}-tu\), \(u(0,t)=0\), \(u(x,0)=xe^{-x}\).</p>`,[String.raw`<p>Sine transform: \(\hat u'=-(\omega^2+t)\hat u\), so \(\hat u=\hat f_Se^{-\omega^2t-t^2/2}\), \(\hat f_S=\frac{2\omega}{(1+\omega^2)^2}\).</p>`],String.raw`\(u=\frac2\pi e^{-t^2/2}\int_0^\infty\frac{2\omega}{(1+\omega^2)^2}e^{-\omega^2t}\sin\omega x\,d\omega\)`),
E("Problem 7","",String.raw`<p>\(u_t=u_{xx}-u\), \(u(x,0)=0\), \(u_x(0,t)=f(t)\).</p>`,[String.raw`<p>Cosine transform: \(\hat u'=-(1+\omega^2)\hat u-f(t)\), \(\hat u(0)=0\).</p>`],String.raw`\(u=-\frac2\pi\int_0^\infty\Big[f(t)*e^{-(1+\omega^2)t}\Big]\cos\omega x\,d\omega\)`)],
mistakes:[String.raw`Choosing the cosine transform when \(u(0,t)\) is given: its rule needs \(u_x(0,t)\), which you don't have.`],
check:[{q:String.raw`Given \(u_x(0,t)\) on a half-line. Use…`,o:["sine transform","cosine transform","Laplace in x","full Fourier transform"],a:1,why:"The cosine rule contains f′(0), which is exactly the given data."},
{q:"F_S[f″] equals…",o:["−ω²f̂_S + ωf(0)", "−ω²f̂_S − f′(0)", "ω²f̂_S", "iωf̂"],a:0,why:""},
{q:"For u_t = u_xx − tu, the sine transform gives…",o:["û′ = −(ω² + t)û", "û′ = −ω²û", "û″ = −ω²û", "û = 0"],a:0,why:""}]}
}
});
})();
