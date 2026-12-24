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
E("Problem 3","",String.raw`<p>\(y_{tt}=c^2y_{xx}-At\), zero data, \(y(0,t)=0\).</p>`,[String.raw`<p>Particular \(-\frac A{s^4}\); \(Y=\frac A{s^4}(e^{-sx/c}-1)\).</p>`],String.raw`\(y=\frac A6\big(t-\frac xc\big)^3H\big(t-\frac xc\big)-\frac A6t^3\)`),
E("Problem 5","",String.raw`<p>\(y_{tt}=c^2y_{xx}-Axt\), zero data, \(y(0,t)=f(t)\).</p>`,[String.raw`<p>Particular \(-\frac{Ax}{s^4}\) (zero at \(x=0\)).</p>`],String.raw`\(y=f\big(t-\frac xc\big)H\big(t-\frac xc\big)-\frac A6xt^3\)`),
E("Problem 6","",String.raw`<p>\(u_t=ku_{xx}\), \(u(x,0)=0\), \(u(0,t)=t^2\).</p>`,[String.raw`<p>Same as 9.1.2 with \(f=t^2\).</p>`],String.raw`\(u=\int_0^t(t-\tau)^2\frac x{2\sqrt{\pi k}\,\tau^{3/2}}e^{-x^2/4k\tau}d\tau\)`),
E("Problem 7","",String.raw`<p>\(u_t=ku_{xx}\), \(u(x,0)=e^{-x}\), \(u(0,t)=0\).</p>`,[String.raw`<p>\(U''-\frac skU=-\frac{e^{-x}}k\): particular \(\frac{e^{-x}}{s-k}\).</p>`,String.raw`<p>\(U=\frac1{s-k}\big(e^{-x}-e^{-\sqrt{s/k}x}\big)\).</p>`],String.raw`\(u=e^{kt-x}-e^{kt}*\frac x{2\sqrt{\pi k}t^{3/2}}e^{-x^2/4kt}\)`)],
mistakes:[String.raw`Forgetting \(-u(x,0)\) in the transform of \(u_t\).`,String.raw`Keeping the \(e^{+\sqrt sx}\) term.`],
check:[{q:String.raw`\(\mathcal L^{-1}\big[\frac1{s^2}e^{-3s}\big]=\)`,o:["(t−3)H(t−3)","t−3","e^{−3t}t","H(t−3)"],a:0,why:""}]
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
E("Problem 11","",String.raw`<p>Half-plane, \(u(x,0)=-1\) on \([-4,0)\), 1 on \([0,4)\), 0 elsewhere.</p>`,[],String.raw`\(u=\frac1\pi\Big[2\arctan\frac xy-\arctan\frac{4+x}y+\arctan\frac{4-x}y\Big]\)`)],
mistakes:[String.raw`Writing \(e^{-\omega y}\) for all \(\omega\): it blows up for \(\omega\lt0\). Use \(e^{-|\omega|y}\).`],
check:[{q:String.raw`\(\mathcal F[u_{xx}]=\)`,o:["−ω² û","ω² û","iω û","−iω û"],a:0,why:""}]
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
check:[{q:String.raw`Given \(u_x(0,t)\) on a half-line. Use…`,o:["sine transform","cosine transform","Laplace in x","full Fourier transform"],a:1,why:""}]}
}
});
})();
