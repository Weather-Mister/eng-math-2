(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(18,{
intro:String.raw`<p>A Fourier series handles periodic functions. For a signal on the whole line you need a continuum of frequencies: the Fourier transform. It turns derivatives into multiplication by \(i\omega\), which is why it solves ODEs and (in Chapter 9) PDEs on infinite domains.</p>`,
map:String.raw`<ul><li>18.1: the transform, its inverse, the rules (shifts, scaling, derivatives, convolution), Parseval, the delta function, windowed transforms, sampling and filters.</li><li>18.2: cosine and sine transforms for functions on \([0,\infty)\).</li></ul>`,
sections:{
"18.1":{pages:"625–645",
idea:String.raw`<p>The Fourier transform \(\hat f(\omega)=\int_{-\infty}^{\infty}f(x)e^{-i\omega x}dx\) measures how much of the frequency \(\omega\) is in \(f\). You rarely integrate from scratch: you combine a short table of known transforms with shift, scaling and derivative rules.</p>`,
body:String.raw`
<div class="def"><span class="lab">Fourier transform (O'Neil's convention)</span>
<p>\[\hat f(\omega)=\mathcal F[f](\omega)=\int_{-\infty}^{\infty}f(x)e^{-i\omega x}\,dx,\qquad f(x)=\mathcal F^{-1}[\hat f](x)=\frac1{2\pi}\int_{-\infty}^{\infty}\hat f(\omega)e^{i\omega x}\,d\omega.\]
It exists when \(f\) is piecewise smooth and \(\int|f|\,dx\) converges. At a jump the inverse gives the midpoint.</p></div>
<div class="w" data-w="ftpulse"></div>
<h3>Transforms to know</h3>
<div class="tablewrap"><table class="t"><tr><th>\(f(x)\)</th><th>\(\hat f(\omega)\)</th></tr>
<tr><td>\(e^{-c|x|}\), \(c\gt0\)</td><td>\(\dfrac{2c}{c^2+\omega^2}\)</td></tr>
<tr><td>\(H(x)e^{-cx}\)</td><td>\(\dfrac1{c+i\omega}\)</td></tr>
<tr><td>pulse: \(k\) on \(|x|\lt a\)</td><td>\(\dfrac{2k\sin a\omega}{\omega}\)</td></tr>
<tr><td>\(e^{-kx^2}\)</td><td>\(\sqrt{\pi/k}\,e^{-\omega^2/4k}\)</td></tr>
<tr><td>\(\dfrac1{k^2+x^2}\)</td><td>\(\dfrac\pi ke^{-k|\omega|}\)</td></tr>
<tr><td>\(\delta(x-a)\)</td><td>\(e^{-ia\omega}\)</td></tr></table></div>
<h3>Rules</h3>
<ul>
<li><b>Time shift</b>: \(\mathcal F[f(x-x_0)]=e^{-i\omega x_0}\hat f(\omega)\).</li>
<li><b>Frequency shift</b>: \(\mathcal F[e^{i\omega_0x}f(x)]=\hat f(\omega-\omega_0)\).</li>
<li><b>Scaling</b>: \(\mathcal F[f(ax)]=\frac1{|a|}\hat f(\omega/a)\); reversal \(\mathcal F[f(-x)]=\hat f(-\omega)\).</li>
<li><b>Symmetry</b>: \(\mathcal F[\hat f(x)]=2\pi f(-\omega)\).</li>
<li><b>Modulation</b>: \(\mathcal F[f(x)\cos\omega_0x]=\frac12[\hat f(\omega+\omega_0)+\hat f(\omega-\omega_0)]\).</li>
<li><b>Derivatives</b>: \(\mathcal F[f^{(n)}]=(i\omega)^n\hat f\) (if \(f,\dots,f^{(n-1)}\to0\) at \(\pm\infty\)). Also \(\mathcal F[x^nf(x)]=i^n\hat f^{(n)}(\omega)\).</li>
<li><b>Convolution</b>: \((f*g)(x)=\int_{-\infty}^\infty f(x-t)g(t)\,dt\) has \(\mathcal F[f*g]=\hat f\hat g\).</li>
<li><b>Parseval</b>: \(\int|f|^2dx=\frac1{2\pi}\int|\hat f|^2d\omega\) (total energy).</li></ul>
<div class="note"><span class="lab">Inverse transforms in practice</span><p>Factor the denominator in terms of \(s=i\omega\), split into partial fractions, then read each piece off the table: \(\frac1{c+i\omega}\leftrightarrow H(x)e^{-cx}\), \(\frac1{(c+i\omega)^2}\leftrightarrow H(x)xe^{-cx}\). Exponential factors \(e^{-i\omega x_0}\) are time shifts.</p></div>
<h3>The delta function and filtering</h3>
<p>\(\delta(x)\) is the limit of tall narrow pulses of area 1. Its key property (Theorem 18.1, filtering) is \(\int_{-\infty}^\infty f(x)\delta(x-a)\,dx=f(a)\). So \(\mathcal F[\delta(x-a)]=e^{-ia\omega}\).</p>
<h3>Windowed transforms, sampling, filters</h3>
<p>A <b>windowed</b> transform \(\int f(x)w(x-t)e^{-i\omega x}dx\) looks at \(f\) only near \(t\), trading frequency detail for time detail. The <b>Shannon sampling theorem</b>: if \(\hat f(\omega)=0\) for \(|\omega|\gt L\) (band-limited), then \(f\) is fully determined by its samples at spacing \(\pi/L\):
\[f(x)=\sum_n f\Big(\frac{n\pi}L\Big)\frac{\sin(Lx-n\pi)}{Lx-n\pi}.\]
A <b>low-pass filter</b> multiplies \(\hat f\) by a window that is 1 for \(|\omega|\le\omega_c\) and 0 beyond; a band-pass filter keeps a band \(\omega_1\le|\omega|\le\omega_2\).</p>`,
formulas:[["Transform","\\(\\hat f(\\omega)=\\int_{-\\infty}^\\infty f(x)e^{-i\\omega x}dx\\)"],["Inverse","\\(f=\\frac1{2\\pi}\\int\\hat f(\\omega)e^{i\\omega x}d\\omega\\)"],["Time shift","\\(f(x-x_0)\\to e^{-i\\omega x_0}\\hat f\\)"],["Frequency shift","\\(e^{i\\omega_0x}f\\to\\hat f(\\omega-\\omega_0)\\)"],["Derivative","\\(f^{(n)}\\to(i\\omega)^n\\hat f\\)"],["Convolution","\\(f*g\\to\\hat f\\hat g\\)"],["Parseval","\\(\\int|f|^2=\\frac1{2\\pi}\\int|\\hat f|^2\\)"],["Pairs","\\(e^{-c|x|}\\to\\frac{2c}{c^2+\\omega^2},\\ H(x)e^{-cx}\\to\\frac1{c+i\\omega}\\)"]],
examples:[
E("Example 18.1","",String.raw`<p>Transform of \(e^{-c|x|}\), \(c\gt0\).</p>`,
[String.raw`<p>Split at 0: \(\int_{-\infty}^0e^{cx}e^{-i\omega x}dx+\int_0^\infty e^{-cx}e^{-i\omega x}dx=\frac1{c-i\omega}+\frac1{c+i\omega}\).</p>`,String.raw`<p>Common denominator \(c^2+\omega^2\).</p>`],String.raw`\(\frac{2c}{c^2+\omega^2}\)`),
E("Example 18.2","",String.raw`<p>Transform of \(H(x)e^{-5x}\).</p>`,[String.raw`<p>\(\int_0^\infty e^{-(5+i\omega)x}dx\).</p>`],String.raw`\(\frac1{5+i\omega}\)`),
E("Example 18.3","Pulse",String.raw`<p>\(f=k\) on \([-a,a)\), 0 elsewhere.</p>`,[String.raw`<p>\(k\int_{-a}^ae^{-i\omega x}dx=k\frac{e^{ia\omega}-e^{-ia\omega}}{i\omega}\).</p>`],String.raw`\(\frac{2k\sin a\omega}{\omega}\)`),
E("Example 18.4","Triangle",String.raw`<p>\(f=1-|x|\) on \([-1,1]\), 0 outside.</p>`,[String.raw`<p>Even, so \(\hat f=2\int_0^1(1-x)\cos\omega x\,dx\). By parts.</p>`],String.raw`\(\frac{2(1-\cos\omega)}{\omega^2}\)`),
E("Example 18.6","Inverse with a shift",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac{e^{2i\omega}}{5+i\omega}\Big]\).</p>`,[String.raw`<p>\(\frac1{5+i\omega}\leftrightarrow H(x)e^{-5x}\). \(e^{2i\omega}=e^{-i\omega(-2)}\): shift by \(x_0=-2\).</p>`],String.raw`\(H(x+2)e^{-5(x+2)}\)`),
E("Example 18.7","Solving an ODE",String.raw`<p>\(y'-4y=H(x)e^{-4x}\) on the whole line (bounded solution).</p>`,
[String.raw`<p>Transform: \((i\omega-4)\hat y=\frac1{4+i\omega}\), so \(\hat y=\frac1{(i\omega-4)(i\omega+4)}=\frac{-1}{16+\omega^2}\).</p>`,String.raw`<p>\(\frac{8}{16+\omega^2}\leftrightarrow e^{-4|x|}\), so \(\hat y=-\frac18\cdot\frac{8}{16+\omega^2}\).</p>`],String.raw`\(y=-\frac18e^{-4|x|}\)`),
E("Example 18.8","Partial fractions",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac1{(4+\omega^2)(9+\omega^2)}\Big]\).</p>`,
[String.raw`<p>\(\frac1{(4+\omega^2)(9+\omega^2)}=\frac15\Big[\frac1{4+\omega^2}-\frac1{9+\omega^2}\Big]\).</p>`,String.raw`<p>\(\frac1{c^2+\omega^2}\leftrightarrow\frac1{2c}e^{-c|x|}\).</p>`],String.raw`\(\frac1{20}e^{-2|x|}-\frac1{30}e^{-3|x|}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=1\) on \([0,1]\), \(-1\) on \([-1,0)\), 0 for \(|x|\gt1\).</p>`,[String.raw`<p>\(\int_0^1e^{-i\omega x}dx-\int_{-1}^0e^{-i\omega x}dx=\frac{1-e^{-i\omega}}{i\omega}-\frac{e^{i\omega}-1}{i\omega}=\frac{2-2\cos\omega}{i\omega}\).</p>`],String.raw`\(\hat f=-\frac{2i(1-\cos\omega)}{\omega}\)`),
E("Problem 2","",String.raw`<p>\(f=\sin x\) on \([-k,k]\), 0 outside.</p>`,[String.raw`<p>Odd, so \(\hat f=-2i\int_0^k\sin x\sin\omega x\,dx\). Use \(\sin A\sin B=\frac12[\cos(A-B)-\cos(A+B)]\).</p>`],String.raw`\(-i\Big[\frac{\sin((1-\omega)k)}{1-\omega}-\frac{\sin((1+\omega)k)}{1+\omega}\Big]\)`),
E("Problem 3","",String.raw`<p>\(5[H(x-3)-H(x-11)]\).</p>`,[String.raw`<p>\(5\int_3^{11}e^{-i\omega x}dx\).</p>`],String.raw`\(\frac{5}{i\omega}\big(e^{-3i\omega}-e^{-11i\omega}\big)\)`),
E("Problem 4","",String.raw`<p>\(5e^{-3(x-5)^2}\).</p>`,[String.raw`<p>\(\mathcal F[e^{-3x^2}]=\sqrt{\pi/3}\,e^{-\omega^2/12}\); shift by 5.</p>`],String.raw`\(5\sqrt{\frac\pi3}\,e^{-5i\omega}e^{-\omega^2/12}\)`),
E("Problem 5","",String.raw`<p>\(H(x-k)e^{-x/4}\).</p>`,[String.raw`<p>\(\int_k^\infty e^{-x(\frac14+i\omega)}dx\).</p>`],String.raw`\(\frac{4e^{-k/4}e^{-ik\omega}}{1+4i\omega}\)`),
E("Problem 6","",String.raw`<p>\(H(x-k)x^2\).</p>`,[String.raw`<p>\(\int_k^\infty x^2dx\) diverges, so \(f\) is not absolutely integrable.</p>`],"No transform in the ordinary sense."),
E("Problem 7","",String.raw`<p>\(\frac1{1+x^2}\).</p>`,[String.raw`<p>Table with \(k=1\).</p>`],String.raw`\(\pi e^{-|\omega|}\)`),
E("Problem 8","",String.raw`<p>\(3H(x-2)e^{-3x}\).</p>`,[String.raw`<p>\(3\int_2^\infty e^{-(3+i\omega)x}dx\).</p>`],String.raw`\(\frac{3e^{-2(3+i\omega)}}{3+i\omega}\)`),
E("Problem 9","",String.raw`<p>\(3e^{-4|x+2|}\).</p>`,[String.raw`<p>\(3e^{-4|x|}\to\frac{24}{16+\omega^2}\); shift by \(x_0=-2\): factor \(e^{2i\omega}\).</p>`],String.raw`\(\frac{24e^{2i\omega}}{16+\omega^2}\)`),
E("Problem 10","",String.raw`<p>\(H(x-3)e^{-2x}\).</p>`,[],String.raw`\(\frac{e^{-3(2+i\omega)}}{2+i\omega}\)`),
E("Problem 11","Inverse",String.raw`<p>\(\mathcal F^{-1}\big[9e^{-(\omega+4)^2/32}\big]\).</p>`,[String.raw`<p>Match \(e^{-\omega^2/4k}\) with \(e^{-\omega^2/32}\): \(k=8\), so \(e^{-8x^2}\leftrightarrow\sqrt{\pi/8}\,e^{-\omega^2/32}\).</p>`,String.raw`<p>\(\hat g(\omega+4)\leftrightarrow e^{-4ix}g(x)\) (frequency shift with \(\omega_0=-4\)). The constant is \(9\sqrt{8/\pi}\).</p>`],String.raw`\(18\sqrt{\frac2\pi}\,e^{-8x^2}e^{-4ix}\)`),
E("Problem 12","Inverse",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac{e^{(20-4\omega)i}}{3-(5-\omega)i}\Big]\).</p>`,[String.raw`<p>Denominator \(3+i(\omega-5)\); numerator \(e^{20i}e^{-4i\omega}=e^{-4i(\omega-5)}\). So the whole thing is \(h(\omega-5)\) with \(h=\frac{e^{-4i\omega}}{3+i\omega}\leftrightarrow H(x-4)e^{-3(x-4)}\).</p>`,String.raw`<p>Frequency shift by 5 multiplies by \(e^{5ix}\).</p>`],String.raw`\(e^{5ix}H(x-4)e^{-3(x-4)}\)`),
E("Problem 13","Inverse",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac{e^{(2\omega-6)i}}{5-(3-\omega)i}\Big]\).</p>`,[String.raw`<p>Same pattern: \(\frac{e^{2i(\omega-3)}}{5+i(\omega-3)}\), and \(\frac{e^{2i\omega}}{5+i\omega}\leftrightarrow H(x+2)e^{-5(x+2)}\).</p>`],String.raw`\(e^{3ix}H(x+2)e^{-5(x+2)}\)`),
E("Problem 14","Inverse",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac{10\sin3\omega}{\omega+\pi}\Big]\).</p>`,[String.raw`<p>\(\sin3\omega=\sin(3(\omega+\pi)-3\pi)=-\sin3(\omega+\pi)\). So it is \(-5\cdot\frac{2\sin3u}{u}\) at \(u=\omega+\pi\).</p>`,String.raw`<p>\(\frac{2\sin3u}u\leftrightarrow\) pulse of height 1 on \(|x|\lt3\); shift \(\omega\to\omega+\pi\) gives \(e^{-i\pi x}\).</p>`],String.raw`\(-5e^{-i\pi x}\big[H(x+3)-H(x-3)\big]\)`),
E("Problem 15","Inverse",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac{1+i\omega}{6-\omega^2+5i\omega}\Big]\).</p>`,[String.raw`<p>With \(s=i\omega\): \(6+5s+s^2=(2+s)(3+s)\). \(\frac{1+s}{(2+s)(3+s)}=\frac{-1}{2+s}+\frac{2}{3+s}\).</p>`],String.raw`\(H(x)\big(2e^{-3x}-e^{-2x}\big)\)`),
E("Problem 16","Convolution",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac1{(1+i\omega)(2+i\omega)}\Big]\).</p>`,[String.raw`<p>Product of transforms of \(H e^{-x}\) and \(He^{-2x}\): \(\int_0^xe^{-(x-t)}e^{-2t}dt=e^{-x}(1-e^{-x})\) for \(x\gt0\).</p>`],String.raw`\(H(x)\big(e^{-x}-e^{-2x}\big)\)`),
E("Problem 17","Convolution",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac1{(1+i\omega)^2}\Big]\).</p>`,[String.raw`<p>\(\int_0^xe^{-(x-t)}e^{-t}dt=xe^{-x}\).</p>`],String.raw`\(H(x)\,xe^{-x}\)`),
E("Problem 18","Convolution",String.raw`<p>\(\mathcal F^{-1}\Big[\dfrac{\sin3\omega}{\omega(2+i\omega)}\Big]\).</p>`,[String.raw`<p>\(\frac{\sin3\omega}\omega\leftrightarrow\frac12\) on \(|x|\lt3\); \(\frac1{2+i\omega}\leftrightarrow H(x)e^{-2x}\). Convolve: \(\frac12\int_{-3}^{\min(x,3)}e^{-2(x-t)}dt\).</p>`],String.raw`\(0\) for \(x\lt-3\); \(\frac14\big(1-e^{-2(x+3)}\big)\) for \(-3\le x\le3\); \(\frac14\big(e^{-2(x-3)}-e^{-2(x+3)}\big)\) for \(x\gt3\)`),
E("Problem 20","Energy",String.raw`<p>Total energy of \(H(x)e^{-2x}\).</p>`,[String.raw`<p>\(\int_0^\infty e^{-4x}dx\).</p>`],String.raw`\(\frac14\)`),
E("Problem 21","Energy via Parseval",String.raw`<p>Total energy of \(\frac{\sin3x}x\).</p>`,[String.raw`<p>By symmetry, \(\frac{\sin3x}x\) has transform \(\pi\) on \(|\omega|\lt3\), 0 outside.</p>`,String.raw`<p>\(\frac1{2\pi}\int_{-3}^3\pi^2d\omega=3\pi\).</p>`],String.raw`\(3\pi\)`),
E("Problem 22","ODE with a delta",String.raw`<p>\(y''+6y'+5y=\delta(x-3)\).</p>`,[String.raw`<p>\(\hat y=\frac{e^{-3i\omega}}{(1+i\omega)(5+i\omega)}=\frac{e^{-3i\omega}}4\Big[\frac1{1+i\omega}-\frac1{5+i\omega}\Big]\).</p>`],String.raw`\(y=\frac14H(x-3)\big(e^{-(x-3)}-e^{-5(x-3)}\big)\)`)],
more:"Problems 23 to 28 (windowed transforms) are direct integrals over the window; the center of a window is its first moment and the RMS bandwidth its spread.",
mistakes:[String.raw`Mixing conventions: in O'Neil the \(\frac1{2\pi}\) sits on the inverse, and the forward kernel is \(e^{-i\omega x}\).`,String.raw`Shifting in the wrong direction: \(e^{-i\omega x_0}\) means \(f(x-x_0)\).`,String.raw`Forgetting the Heaviside factor in inverses like \(\frac1{c+i\omega}\).`],
check:[{q:String.raw`\(\mathcal F[f'(x)]\) equals`,o:["iω f̂","−iω f̂","f̂/(iω)","ω f̂"],a:0,why:"Integrate by parts: ∫f′e^{−iωx} = iω∫f e^{−iωx} when f → 0 at ±∞."},{q:String.raw`\(\mathcal F^{-1}\big[\frac{1}{3+i\omega}\big]\) is`,o:["e^{−3|x|}","H(x)e^{−3x}","H(x)e^{3x}","e^{−3x}"],a:1,why:"From Example 18.2."}]
},
"18.2":{pages:"645–648",
idea:String.raw`<p>For a function on \([0,\infty)\), extend it evenly to get the cosine transform, or oddly to get the sine transform. These match boundary conditions on a half line, the way sine and cosine series match conditions on \([0,L]\).</p>`,
body:String.raw`
<div class="def"><span class="lab">Cosine and sine transforms</span>
<p>\[\hat f_C(\omega)=\int_0^\infty f(x)\cos\omega x\,dx,\qquad \hat f_S(\omega)=\int_0^\infty f(x)\sin\omega x\,dx,\]
with inverses \(f(x)=\frac2\pi\int_0^\infty\hat f_C(\omega)\cos\omega x\,d\omega\) and \(f(x)=\frac2\pi\int_0^\infty\hat f_S(\omega)\sin\omega x\,d\omega\).</p></div>
<div class="key"><span class="lab">Operational formulas</span>
<p>\[\mathcal F_C[f''](\omega)=-\omega^2\hat f_C(\omega)-f'(0),\qquad\mathcal F_S[f''](\omega)=-\omega^2\hat f_S(\omega)+\omega f(0).\]
So use the <b>sine</b> transform when \(f(0)\) is given and the <b>cosine</b> transform when \(f'(0)\) is given (Chapter 9).</p></div>
<h3>Where they come from</h3>
<p>For \(f\) on \([0,\infty)\), the even extension has Fourier transform \(2\hat f_C\) and the odd extension has \(-2i\hat f_S\). So the cosine and sine transforms are the Fourier transform of an extension, the same idea as cosine and sine series on \([0,L]\).</p>
<h3>Why the operational formulas hold</h3>
<p>Integrate by parts twice, using \(f,f'\to0\) at infinity:
\(\int_0^\infty f''\sin\omega x\,dx=\big[f'\sin\omega x\big]_0^\infty-\omega\int_0^\infty f'\cos\omega x\,dx=-\omega\Big(\big[f\cos\omega x\big]_0^\infty+\omega\int_0^\infty f\sin\omega x\Big)=\omega f(0)-\omega^2\hat f_S.\)
The cosine version picks up \(-f'(0)\) instead. First derivatives mix the two: \(\mathcal F_S[f']=-\omega\hat f_C\), \(\mathcal F_C[f']=\omega\hat f_S-f(0)\).</p>
<div class="note"><span class="lab">Use the tables</span><p>Common pairs: \(\mathcal F_C[e^{-ax}]=\frac a{a^2+\omega^2}\), \(\mathcal F_S[e^{-ax}]=\frac\omega{a^2+\omega^2}\), \(\mathcal F_C[e^{-a^2x^2}]=\frac{\sqrt\pi}{2a}e^{-\omega^2/4a^2}\), \(\mathcal F_C\big[\frac1{a^2+x^2}\big]=\frac\pi{2a}e^{-a\omega}\).</p></div>`,
formulas:[["Cosine transform","\\(\\hat f_C=\\int_0^\\infty f\\cos\\omega x\\,dx\\)"],["Sine transform","\\(\\hat f_S=\\int_0^\\infty f\\sin\\omega x\\,dx\\)"],["Second derivative (C)","\\(\\mathcal F_C[f'']=-\\omega^2\\hat f_C-f'(0)\\)"],["Second derivative (S)","\\(\\mathcal F_S[f'']=-\\omega^2\\hat f_S+\\omega f(0)\\)"]],
examples:[
E("Example 18.10","",String.raw`<p>Cosine transform of \(f=1\) on \([0,K]\), 0 beyond.</p>`,[String.raw`<p>\(\int_0^K\cos\omega x\,dx\).</p>`],String.raw`\(\frac{\sin K\omega}{\omega}\)`),
E("Example 18.11","",String.raw`<p>Sine transform of the same \(f\).</p>`,[String.raw`<p>\(\int_0^K\sin\omega x\,dx\).</p>`],String.raw`\(\frac{1-\cos K\omega}{\omega}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(e^{-x}\).</p>`,[String.raw`<p>Real and imaginary parts of \(\int_0^\infty e^{-(1-i\omega)x}dx=\frac1{1-i\omega}=\frac{1+i\omega}{1+\omega^2}\).</p>`],String.raw`\(\hat f_C=\frac1{1+\omega^2}\), \(\hat f_S=\frac{\omega}{1+\omega^2}\)`),
E("Problem 2","",String.raw`<p>\(xe^{-ax}\), \(a\gt0\).</p>`,[String.raw`<p>\(\int_0^\infty xe^{-(a-i\omega)x}dx=\frac1{(a-i\omega)^2}=\frac{(a+i\omega)^2}{(a^2+\omega^2)^2}\).</p>`],String.raw`\(\hat f_C=\frac{a^2-\omega^2}{(a^2+\omega^2)^2}\), \(\hat f_S=\frac{2a\omega}{(a^2+\omega^2)^2}\)`),
E("Problem 3","",String.raw`<p>\(\cos x\) on \([0,K]\), 0 beyond.</p>`,[],String.raw`\(\hat f_C=\frac{\omega\sin K\omega\cos K-\sin K\cos K\omega}{\omega^2-1}\), \(\hat f_S=\frac{\omega-\omega\cos K\cos K\omega-\sin K\sin K\omega}{\omega^2-1}\)`),
E("Problem 4","",String.raw`<p>\(1\) on \([0,K)\), \(-1\) on \([K,2K)\), 0 beyond.</p>`,[],String.raw`\(\hat f_C=\frac{2\sin K\omega-\sin2K\omega}{\omega}\), \(\hat f_S=\frac{1-2\cos K\omega+\cos2K\omega}{\omega}\)`),
E("Problem 5","",String.raw`<p>\(e^{-x}\cos x\).</p>`,[],String.raw`\(\hat f_C=\frac{2+\omega^2}{4+\omega^4}\), \(\hat f_S=\frac{\omega^3}{4+\omega^4}\)`),
E("Problem 6","",String.raw`<p>\(f=\sinh x\) on \([K,2K)\), 0 elsewhere.</p>`,[String.raw`<p>\(\int\sinh x\cos\omega x\,dx=\frac{\cosh x\cos\omega x+\omega\sinh x\sin\omega x}{1+\omega^2}\) (differentiate to check).</p>`,String.raw`<p>\(\int\sinh x\sin\omega x\,dx=\frac{\cosh x\sin\omega x-\omega\sinh x\cos\omega x}{1+\omega^2}\).</p>`],String.raw`\(\hat f_C=\frac{\big[\cosh x\cos\omega x+\omega\sinh x\sin\omega x\big]_K^{2K}}{1+\omega^2}\), \(\hat f_S=\frac{\big[\cosh x\sin\omega x-\omega\sinh x\cos\omega x\big]_K^{2K}}{1+\omega^2}\)`),
E("Problem 7","",String.raw`<p>Show \(\mathcal F_S[f^{(4)}]=\omega^4\hat f_S-\omega^3f(0)+\omega f''(0)\).</p>`,[String.raw`<p>Apply the sine rule to \(g=f''\): \(\mathcal F_S[g'']=-\omega^2\hat g_S+\omega g(0)\).</p>`,String.raw`<p>\(\hat g_S=-\omega^2\hat f_S+\omega f(0)\). Substitute.</p>`],String.raw`\(\omega^4\hat f_S-\omega^3f(0)+\omega f''(0)\)`),
E("Problem 8","",String.raw`<p>Show \(\mathcal F_C[f^{(4)}]=\omega^4\hat f_C+\omega^2f'(0)-f'''(0)\).</p>`,[String.raw`<p>Cosine rule on \(g=f''\): \(-\omega^2\hat g_C-g'(0)\) with \(\hat g_C=-\omega^2\hat f_C-f'(0)\).</p>`],String.raw`\(\omega^4\hat f_C+\omega^2f'(0)-f'''(0)\)`)],
more:"Problems 7 and 8 extend the operational formulas to fourth derivatives by applying the second-derivative rule twice.",
mistakes:[String.raw`Using the cosine transform when the problem gives \(f(0)\) (that needs the sine transform).`],
check:[{q:"For u(0, t) given on a half line, use the",o:["cosine transform","sine transform","Laplace transform in x","complex Fourier series"],a:1,why:"The sine transform of u_xx brings in u(0)."},
{q:"For a half-line problem with u(0,t) given, use the…",o:["sine transform", "cosine transform", "Laplace transform in x", "complex Fourier transform"],a:0,why:"The sine rule contains f(0)."},
{q:"F_C[e^{−ax}] equals…",o:["a/(a²+ω²)", "ω/(a²+ω²)", "1/(a+iω)", "e^{−aω}"],a:0,why:""}]}
}
});
})();
