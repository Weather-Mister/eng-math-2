(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(22,{
intro:String.raw`<p>The payoff of complex analysis. Classify each singularity, compute its residue (the coefficient of \(1/(z-z_0)\)), and then any closed contour integral is \(2\pi i\) times the sum of the residues inside. The same machine evaluates real integrals that resist every calculus trick.</p>`,
map:String.raw`<ul><li>22.1: removable, pole of order \(m\), essential. Orders of zeros subtract.</li><li>22.2: residue theorem and the residue formulas.</li><li>22.3: three families of real integrals: rational functions on \((-\infty,\infty)\), rational times \(\cos\) or \(\sin\), and rational functions of \(\cos\theta,\sin\theta\) on \([0,2\pi]\).</li></ul>`,
sections:{
"22.1":{pages:"713–717",
idea:String.raw`<p>Look at the negative powers in the Laurent series about the bad point. None: the hole can be filled (removable). Finitely many, the last being \((z-z_0)^{-m}\): pole of order \(m\). Infinitely many: essential singularity.</p>`,
body:String.raw`
<div class="def"><span class="lab">Classification</span>
<p>Let \(f\) be analytic on \(0\lt|z-z_0|\lt R\), with Laurent series \(\sum c_n(z-z_0)^n\).</p>
<ul><li><b>Removable</b>: \(c_n=0\) for all \(n\lt0\). Defining \(f(z_0)=c_0\) makes \(f\) analytic. Example: \(\frac{1-\cos z}{z}\).</li>
<li><b>Pole of order \(m\)</b>: \(c_{-m}\ne0\) and \(c_n=0\) for \(n\lt-m\). Order 1 is a <b>simple pole</b>. \(|f|\to\infty\) as \(z\to z_0\).</li>
<li><b>Essential</b>: infinitely many \(c_n\ne0\) with \(n\lt0\). Example: \(e^{1/z}\). Near such a point \(f\) takes nearly every value.</li></ul></div>
<div class="thm"><span class="lab">Theorem 22.1</span><p>\(f\) has a pole of order \(m\) at \(z_0\) exactly when \(\lim_{z\to z_0}(z-z_0)^mf(z)\) exists and is nonzero.</p></div>
<div class="key"><span class="lab">Quotients (Theorems 22.2 and 22.3)</span>
<p>For \(f=g/h\) with \(g,h\) analytic, if \(g\) has a zero of order \(j\) at \(z_0\) (\(j=0\) if \(g(z_0)\ne0\)) and \(h\) a zero of order \(k\):</p>
<ul><li>\(k\gt j\): pole of order \(k-j\);</li><li>\(k\le j\): removable.</li></ul>
<p>So \(\frac{\sin z}{z^5}\) has a pole of order 4, and \(\frac{\tan^3z}{z^9}\) a pole of order 6.</p></div>`,
formulas:[["Pole of order m","\\(\\lim(z-z_0)^mf\\ne0,\\infty\\)"],["Quotient","order(h) − order(g) if positive"]],
examples:[
E("Example 22.1","Removable",String.raw`<p>\(\frac{1-\cos z}z\) at 0.</p>`,[String.raw`<p>\(\frac1z\big(\frac{z^2}2-\frac{z^4}{24}+\cdots\big)=\frac z2-\cdots\). No negative powers.</p>`],"removable (set f(0) = 0)"),
E("Example 22.3","",String.raw`<p>\(\sin z/z^5\) at 0.</p>`,[String.raw`<p>\(\frac{1}{z^4}-\frac1{6z^2}+\frac1{120}-\cdots\). Lowest power \(z^{-4}\).</p>`],"pole of order 4"),
E("Example 22.4","",String.raw`<p>\(e^{1/z}\) at 0.</p>`,[String.raw`<p>\(\sum\frac1{n!z^n}\) has every negative power.</p>`],"essential"),
E("Example 22.7","Orders subtract",String.raw`<p>\(\frac{(z-3\pi/2)^4}{\cos^7z}\) at \(3\pi/2\).</p>`,[String.raw`<p>Numerator zero of order 4, denominator order 7 (\(\cos\) has simple zeros).</p>`],"pole of order 3"),
E("Example 22.9","",String.raw`<p>\(\frac1{\cos^4z\,(z-\pi/2)^3}\).</p>`,[String.raw`<p>At \(\pi/2\) the denominator has a zero of order \(4+3\). At other odd multiples of \(\pi/2\), order 4.</p>`],String.raw`pole of order 7 at \(\pi/2\); order 4 at \((2n+1)\pi/2\), \(n\ne0\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(\cos z/z^2\).</p>`,[],"pole of order 2 at 0"),
E("Problem 2","",String.raw`<p>\(\frac{4\sin(z+2)}{(z+i)^2(z-i)}\).</p>`,[String.raw`<p>\(\sin(z+2)\ne0\) at \(\pm i\).</p>`],String.raw`pole of order 2 at \(-i\), simple pole at \(i\)`),
E("Problem 3","",String.raw`<p>\(e^{1/z}(z+2i)\).</p>`,[],"essential singularity at 0"),
E("Problem 4","",String.raw`<p>\(\sin z/(z-\pi)\).</p>`,[String.raw`<p>Both vanish to order 1 at \(\pi\).</p>`],String.raw`removable at \(\pi\)`),
E("Problem 5","",String.raw`<p>\(\frac{\cos2z}{(z-1)^2(z^2+1)}\).</p>`,[],String.raw`pole of order 2 at 1, simple poles at \(\pm i\)`),
E("Problem 6","",String.raw`<p>\(z/(z+1)^2\).</p>`,[],String.raw`pole of order 2 at \(-1\)`),
E("Problem 7","",String.raw`<p>\((z-i)/(z^2+1)\).</p>`,[String.raw`<p>\(=\frac1{z+i}\) for \(z\ne i\).</p>`],String.raw`removable at \(i\), simple pole at \(-i\)`),
E("Problem 8","",String.raw`<p>\(\sin z/\sinh z\).</p>`,[String.raw`<p>\(\sinh z=0\) at \(z=n\pi i\). At 0 both have simple zeros. At \(n\pi i\), \(n\ne0\): \(\sin(n\pi i)=i\sinh(n\pi)\ne0\).</p>`],String.raw`removable at 0, simple poles at \(n\pi i\), \(n\ne0\)`),
E("Problem 9","",String.raw`<p>\(z/(z^4-1)\).</p>`,[],String.raw`simple poles at \(\pm1,\pm i\)`),
E("Problem 10","",String.raw`<p>\(\tan z\).</p>`,[],String.raw`simple poles at \((2n+1)\pi/2\)`),
E("Problem 11","",String.raw`<p>\(\sec z\).</p>`,[],String.raw`simple poles at \((2n+1)\pi/2\)`),
E("Problem 12","",String.raw`<p>\(e^{1/(z(z+1))}\).</p>`,[],String.raw`essential singularities at 0 and \(-1\)`)],
mistakes:[String.raw`Calling \(\sin z/z\) a pole. Check the numerator at the point first.`],
check:[{q:String.raw`\(\frac{z^2}{\sin^3 z}\) at 0 has`,o:["a pole of order 3","a simple pole","a removable singularity","an essential singularity"],a:1,why:"3 − 2 = 1."},
{q:"sin z / z⁵ at 0 has…",o:["a pole of order 4", "a pole of order 5", "a removable singularity", "an essential singularity"],a:0,why:"Zero of order 1 over zero of order 5."},
{q:"e^{1/z} at 0 has…",o:["an essential singularity", "a simple pole", "a removable singularity", "a pole of order 2"],a:0,why:"Infinitely many negative powers."}]
},
"22.2":{pages:"717–725",
idea:String.raw`<p>Integrating a Laurent series term by term around a circle kills every term except \(c_{-1}/(z-z_0)\), which gives \(2\pi ic_{-1}\). With several singularities, add their contributions. So you never parametrize: you compute residues.</p>`,
body:String.raw`
<div class="def"><span class="lab">Residue</span><p>\(\operatorname{Res}(f,z_0)=c_{-1}\), the coefficient of \(\frac1{z-z_0}\) in the Laurent series about \(z_0\).</p></div>
<div class="thm"><span class="lab">Theorem 22.4, residue theorem</span>
<p>If \(f\) is analytic on and inside the closed path \(\gamma\) except at \(z_1,\dots,z_n\) inside \(\gamma\), then
\[\oint_\gamma f(z)\,dz=2\pi i\sum_{j=1}^n\operatorname{Res}(f,z_j).\]
Singularities outside \(\gamma\) don't count.</p></div>
<div class="key"><span class="lab">Residue formulas</span>
<ul><li><b>Simple pole</b>: \(\operatorname{Res}(f,z_0)=\lim_{z\to z_0}(z-z_0)f(z)\).</li>
<li><b>Simple pole of \(g/h\)</b> with \(g(z_0)\ne0\), \(h(z_0)=0\), \(h'(z_0)\ne0\): \(\operatorname{Res}=\dfrac{g(z_0)}{h'(z_0)}\). The fastest formula in the chapter.</li>
<li><b>Pole of order \(m\)</b> (Theorem 22.6): \(\operatorname{Res}=\dfrac1{(m-1)!}\lim_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}\big[(z-z_0)^mf(z)\big]\).</li>
<li><b>Essential</b> (or anything awkward): read \(c_{-1}\) off the Laurent series.</li></ul></div>
<div class="note"><span class="lab">The routine</span><ol><li>Find every singularity.</li><li>Keep only those inside \(\gamma\) (compare distances to the circle's center, or check the square's sides).</li><li>Classify each and use the matching residue formula.</li><li>Multiply the sum by \(2\pi i\).</li></ol></div>`,
formulas:[["Residue theorem","\\(\\oint_\\gamma f\\,dz=2\\pi i\\sum\\operatorname{Res}(f,z_j)\\)"],["Simple pole","\\(\\operatorname{Res}=\\lim(z-z_0)f\\)"],["g/h","\\(\\operatorname{Res}=g(z_0)/h'(z_0)\\)"],["Order m","\\(\\frac1{(m-1)!}\\lim\\frac{d^{m-1}}{dz^{m-1}}[(z-z_0)^mf]\\)"]],
examples:[
E("Example 22.10","",String.raw`<p>\(\oint_\gamma\frac{\sin z}{z^2}dz\), \(\gamma\) enclosing 0.</p>`,[String.raw`<p>Simple pole: \(\lim z\cdot\frac{\sin z}{z^2}=1\).</p>`],"\\(2\\pi i\\)"),
E("Example 22.12","Many poles",String.raw`<p>\(\oint_\gamma\frac{4iz-1}{\sin z}dz\), \(\gamma\) enclosing \(-\pi,0,\pi,2\pi,3\pi\) only.</p>`,
[String.raw`<p>Simple poles at \(n\pi\). By \(g/h'\): \(\operatorname{Res}=\frac{4in\pi-1}{\cos n\pi}=(-1)^n(4in\pi-1)\).</p>`,String.raw`<p>\(n=-1,0,1,2,3\): \(1+4\pi i,\ -1,\ 1-4\pi i,\ -1+8\pi i,\ 1-12\pi i\). Sum \(1-4\pi i\).</p>`,String.raw`<p>\(2\pi i(1-4\pi i)\).</p>`],String.raw`\(8\pi^2+2\pi i\)`),
E("Example 22.13","Order 3",String.raw`<p>\(\operatorname{Res}\big(\frac{\cos z}{(z+i)^3},-i\big)\).</p>`,[String.raw`<p>\(m=3\): \(\frac12\frac{d^2}{dz^2}\cos z\big|_{-i}=-\frac12\cos(-i)\).</p>`],String.raw`\(-\frac12\cosh1\)`),
E("Example 22.14","Depends on the path",String.raw`<p>\(\oint_\gamma\frac{2iz-\cos z}{z^3+z}dz\).</p>`,
[String.raw`<p>Simple poles at \(0,\pm i\). \(g/h'\) with \(h'=3z^2+1\).</p>`,String.raw`<p>\(\operatorname{Res}_0=-1\); \(\operatorname{Res}_i=\frac{-2-\cosh1}{-2}=1+\frac12\cosh1\); \(\operatorname{Res}_{-i}=\frac{2-\cosh1}{-2}=-1+\frac12\cosh1\).</p>`,String.raw`<p>Add the ones \(\gamma\) encloses, times \(2\pi i\). All three: \(2\pi i(\cosh1-1)\).</p>`],String.raw`\(2\pi i\times\)(sum of enclosed residues); all three gives \(2\pi i(\cosh1-1)\)`),
E("Example 22.15","",String.raw`<p>\(\oint_\gamma\frac{\sin z}{z^2(z^2+4)}dz\), \(\gamma\) enclosing \(0\) and \(2i\) but not \(-2i\).</p>`,
[String.raw`<p>At 0: simple pole (\(\sin z/z^2\sim1/z\)); \(\lim z f=\lim\frac{\sin z}{z}\frac1{z^2+4}=\frac14\).</p>`,String.raw`<p>At \(2i\): \(\frac{\sin2i}{(2i)^2(4i)}=\frac{i\sinh2}{-16i}=-\frac{\sinh2}{16}\).</p>`],String.raw`\(2\pi i\big(\frac14-\frac{\sinh2}{16}\big)\)`),
E("Example 22.16","Essential",String.raw`<p>\(\oint_\gamma e^{1/z}dz\), \(\gamma\) enclosing 0.</p>`,[String.raw`<p>\(e^{1/z}=1+\frac1z+\cdots\), so \(c_{-1}=1\).</p>`],"\\(2\\pi i\\)")],
problems:[
E("Problem 1","",String.raw`<p>\(\oint\frac{1+z^2}{(z-1)^2(z+2i)}dz\), circle radius 7 about \(-i\).</p>`,[String.raw`<p>Both poles inside. At \(-2i\): \(\frac{1-4}{(-2i-1)^2}=\frac{-3}{-3+4i}\). At 1 (order 2): \(\frac{d}{dz}\frac{1+z^2}{z+2i}\big|_1=\frac{2(1+2i)-2}{(1+2i)^2}=\frac{4i}{-3+4i}\).</p>`,String.raw`<p>Sum \(\frac{-3+4i}{-3+4i}=1\).</p>`],"\\(2\\pi i\\)"),
E("Problem 2","",String.raw`<p>\(\oint\frac{2z}{(z-i)^2}dz\), circle radius 3 about 1.</p>`,[String.raw`<p>Order 2 at \(i\) (inside): \((2z)'=2\).</p>`],"\\(4\\pi i\\)"),
E("Problem 3","",String.raw`<p>\(\oint\frac{e^z}zdz\), circle radius 2 about \(-3i\).</p>`,[String.raw`<p>0 is at distance 3: outside.</p>`],"\\(0\\)"),
E("Problem 4","",String.raw`<p>\(\oint\frac{\cos z}{4+z^2}dz\), square of side 3 centered at \(-2i\).</p>`,[String.raw`<p>Only \(-2i\) inside. \(\frac{\cos(-2i)}{2(-2i)}=\frac{\cosh2}{-4i}\).</p>`],String.raw`\(-\frac{\pi}{2}\cosh2\)`),
E("Problem 5","",String.raw`<p>\(\oint\frac{z+i}{z^2+6}dz\), square of side 8 centered at 0.</p>`,[String.raw`<p>Poles \(\pm i\sqrt6\), both inside. \(\frac{z+i}{2z}\) at each: sum \(\frac{\sqrt6+1}{2\sqrt6}+\frac{\sqrt6-1}{2\sqrt6}=1\).</p>`],"\\(2\\pi i\\)"),
E("Problem 6","",String.raw`<p>\(\oint\frac{z-i}{2z+1}dz\), unit circle.</p>`,[String.raw`<p>\(\operatorname{Res}_{-1/2}=\frac{-\frac12-i}{2}\).</p>`],String.raw`\(\pi-\frac{\pi i}2\)`),
E("Problem 7","",String.raw`<p>\(\oint\frac{z}{\sinh^2z}dz\), circle radius 1 about \(\tfrac12\).</p>`,[String.raw`<p>Only 0 inside (\(\pm\pi i\) far away). \(\sinh^2z=z^2(1+\frac{z^2}3+\cdots)\), so \(\frac z{\sinh^2z}=\frac1z(1-\frac{z^2}3+\cdots)\): residue 1.</p>`],"\\(2\\pi i\\)"),
E("Problem 8","",String.raw`<p>\(\oint\frac{\cos z}{ze^z}dz\), circle radius \(\tfrac12\) about \(i/8\).</p>`,[String.raw`<p>Simple pole at 0, residue \(\frac{\cos0}{e^0}=1\).</p>`],"\\(2\\pi i\\)"),
E("Problem 9","",String.raw`<p>\(\oint\frac{iz}{(z^2+9)(z-i)}dz\), circle radius 2 about \(-3i\).</p>`,[String.raw`<p>Only \(-3i\) inside. \(\frac{i(-3i)}{(-6i)(-4i)}=\frac{3}{-24}\).</p>`],String.raw`\(-\frac{\pi i}4\)`),
E("Problem 10","",String.raw`<p>\(\oint e^{2/z^2}dz\), square of side 3 centered at \(-i\).</p>`,[String.raw`<p>0 is inside, essential. \(e^{2/z^2}=\sum\frac{2^n}{n!z^{2n}}\): only even powers, so \(c_{-1}=0\).</p>`],"\\(0\\)"),
E("Problem 11","",String.raw`<p>\(\oint\frac{8z-4i+1}{z+4i}dz\), circle radius 2 about \(-i\).</p>`,[String.raw`<p>\(-4i\) is at distance 3: outside.</p>`],"\\(0\\)"),
E("Problem 12","",String.raw`<p>\(\oint\frac{z^2}{z-1+2i}dz\), square of side 4 centered at \(1-2i\).</p>`,[String.raw`<p>Residue \((1-2i)^2=-3-4i\).</p>`],String.raw`\(8\pi-6\pi i\)`),
E("Problem 13","",String.raw`<p>\(\oint\coth z\,dz\), circle radius 2 about \(i\).</p>`,[String.raw`<p>\(\coth z=\cosh z/\sinh z\), poles at \(n\pi i\). Inside: only 0 (\(\pi i\) is at distance \(\pi-1\gt2\)). \(g/h'=\cosh0/\cosh0=1\).</p>`],"\\(2\\pi i\\)"),
E("Problem 14","",String.raw`<p>\(\oint\frac{(1-z)^2}{z^3-8}dz\), circle radius 2 about 2.</p>`,[String.raw`<p>Roots \(2,-1\pm i\sqrt3\); the complex ones are \(\sqrt{12}\) from 2, outside. \(\operatorname{Res}_2=\frac{1}{3\cdot4}\).</p>`],String.raw`\(\frac{\pi i}6\)`),
E("Problem 15","",String.raw`<p>\(\oint\frac{e^{2z}}{z(z-4i)}dz\), \(\gamma\) enclosing 0 and \(4i\).</p>`,[String.raw`<p>\(\operatorname{Res}_0=\frac1{-4i}\), \(\operatorname{Res}_{4i}=\frac{e^{8i}}{4i}\).</p>`],String.raw`\(\frac\pi2(e^{8i}-1)=\frac\pi2(\cos8-1+i\sin8)\)`),
E("Problem 16","",String.raw`<p>\(\oint\big(\frac{z}{z-1}\big)^2dz\), \(\gamma\) enclosing 1.</p>`,[String.raw`<p>Order 2: \((z^2)'|_1=2\).</p>`],"\\(4\\pi i\\)")],
more:"Problem 18 is the argument principle: \\(\\frac1{2\\pi i}\\oint f'/f\\,dz\\) counts zeros minus poles inside.",
mistakes:[String.raw`Including a pole that lies outside the contour.`,String.raw`Using the simple-pole formula at a double pole.`,String.raw`Using \(g/h'\) when \(g(z_0)=0\) too: then the point may be removable or the pole order is lower.`],
check:[{q:String.raw`\(\operatorname{Res}\big(\frac{e^z}{z^2},0\big)\)`,o:["0","1","1/2","e"],a:1,why:String.raw`\((e^z)'|_0=1\).`},{q:String.raw`\(\operatorname{Res}(\tan z,\pi/2)\)`,o:["1","−1","0","π/2"],a:1,why:String.raw`\(\sin(\pi/2)/(-\sin(\pi/2))\).`}]
},
"22.3":{pages:"725–731",
idea:String.raw`<p>Turn a real integral into a contour integral, apply the residue theorem, and show the extra piece of contour contributes nothing. Three standard setups cover most exam problems.</p>`,
body:String.raw`
<h3>1. \(\displaystyle\int_{-\infty}^{\infty}\frac{p(x)}{q(x)}dx\)</h3>
<p>Conditions: \(\deg q\ge\deg p+2\) and \(q\) has no real zeros. Close the segment \([-R,R]\) with a big upper semicircle. On the arc \(|p/q|\sim C/R^2\) and the length is \(\pi R\), so by ML the arc integral \(\to0\).</p>
<div class="key"><span class="lab">Formula</span><p>\[\int_{-\infty}^{\infty}\frac{p(x)}{q(x)}dx=2\pi i\sum_{\operatorname{Im}z_j\gt0}\operatorname{Res}\Big(\frac pq,z_j\Big).\]</p></div>
<h3>2. \(\displaystyle\int_{-\infty}^{\infty}\frac{p(x)}{q(x)}\cos cx\,dx\) and \(\sin cx\), \(c\gt0\)</h3>
<p>Use \(e^{icz}\) instead of \(\cos cz\) (which blows up off the real axis). On the upper arc \(|e^{icz}|=e^{-cy}\le1\). With \(\deg q\ge\deg p+1\) (Jordan's lemma does the case \(+1\)):</p>
<div class="key"><span class="lab">Formula</span><p>\[\int_{-\infty}^{\infty}\frac{p}{q}e^{icx}dx=2\pi i\sum_{\operatorname{Im}z_j\gt0}\operatorname{Res}\Big(\frac{p(z)}{q(z)}e^{icz},z_j\Big),\]
then take the real part for \(\cos\) and the imaginary part for \(\sin\).</p></div>
<h3>3. \(\displaystyle\int_0^{2\pi}K(\cos\theta,\sin\theta)\,d\theta\)</h3>
<p>Put \(z=e^{i\theta}\) on the unit circle:
\[\cos\theta=\frac12\Big(z+\frac1z\Big),\quad\sin\theta=\frac1{2i}\Big(z-\frac1z\Big),\quad d\theta=\frac{dz}{iz}.\]
The integral becomes \(\oint_{|z|=1}f(z)\,dz\) with \(f\) rational; sum the residues inside the unit circle.</p>
<div class="warn"><span class="lab">Watch</span><p>Method 1: only upper half-plane poles. Method 3: only poles with \(|z|\lt1\). For a quadratic with roots \(z_1z_2=1\), exactly one is inside.</p></div>`,
formulas:[["Rational","\\(\\int_{-\\infty}^\\infty\\frac pq=2\\pi i\\sum_{\\text{UHP}}\\operatorname{Res}\\)"],["Fourier type","\\(\\int\\frac pqe^{icx}=2\\pi i\\sum_{\\text{UHP}}\\operatorname{Res}(\\frac pqe^{icz})\\)"],["Trig substitution","\\(\\cos\\theta=\\frac{z+z^{-1}}2,\\ \\sin\\theta=\\frac{z-z^{-1}}{2i},\\ d\\theta=\\frac{dz}{iz}\\)"],["Useful result","\\(\\int_0^{2\\pi}\\frac{d\\theta}{\\alpha+\\beta\\cos\\theta}=\\frac{2\\pi}{\\sqrt{\\alpha^2-\\beta^2}}\\)"]],
examples:[
E("Example 22.17","Rational",String.raw`<p>\(\displaystyle\int_{-\infty}^\infty\frac{dx}{x^6+64}\).</p>`,
[String.raw`<p>Roots of \(z^6=-64\): \(2e^{i(\pi+2n\pi)/6}\). Upper half: \(z_1=2e^{i\pi/6}\), \(z_2=2i\), \(z_3=2e^{5i\pi/6}\).</p>`,String.raw`<p>Simple poles: \(\operatorname{Res}=\frac1{6z_j^5}=\frac{z_j}{6z_j^6}=-\frac{z_j}{384}\).</p>`,String.raw`<p>\(z_1+z_2+z_3=2(\cos\frac\pi6+\cos\frac{5\pi}6)+i(2\sin\tfrac\pi6+2+2\sin\tfrac{5\pi}6)=4i\).</p>`,String.raw`<p>\(2\pi i\cdot\big(-\frac{4i}{384}\big)=\frac{8\pi}{384}\).</p>`],String.raw`\(\frac{\pi}{48}\)`,"Trick: \\(1/z^5=z/z^6=-z/64\\) at each root."),
E("Example 22.18","Cosine",String.raw`<p>\(\displaystyle\int_{-\infty}^\infty\frac{\cos cx}{(x^2+\alpha^2)(x^2+\beta^2)}dx\), \(c,\alpha,\beta\gt0\), \(\alpha\ne\beta\).</p>`,
[String.raw`<p>\(f=\frac{e^{icz}}{(z^2+\alpha^2)(z^2+\beta^2)}\), upper poles \(i\alpha,i\beta\).</p>`,String.raw`<p>\(\operatorname{Res}_{i\alpha}=\frac{e^{-c\alpha}}{2i\alpha(\beta^2-\alpha^2)}\), \(\operatorname{Res}_{i\beta}=\frac{e^{-c\beta}}{2i\beta(\alpha^2-\beta^2)}\).</p>`,String.raw`<p>Times \(2\pi i\) (already real, so that is the cosine integral).</p>`],String.raw`\(\frac{\pi}{\alpha^2-\beta^2}\Big(\frac{e^{-c\beta}}{\beta}-\frac{e^{-c\alpha}}{\alpha}\Big)\)`),
E("Example 22.19","Trig",String.raw`<p>\(\displaystyle\int_0^{2\pi}\frac{\sin^2\theta}{2+\cos\theta}d\theta\).</p>`,
[String.raw`<p>Substitute: \(\sin^2\theta=-\frac14(z-z^{-1})^2\), \(2+\cos\theta=\frac{z^2+4z+1}{2z}\), \(d\theta=\frac{dz}{iz}\). Get \(f=\frac{i(z^2-1)^2}{2z^2(z^2+4z+1)}\).</p>`,String.raw`<p>Inside: \(z=0\) (order 2) and \(z=-2+\sqrt3\) (the other root \(-2-\sqrt3\) is outside).</p>`,String.raw`<p>\(\operatorname{Res}_0=-2i\), \(\operatorname{Res}_{-2+\sqrt3}=i\sqrt3\). Sum \(i(\sqrt3-2)\), times \(2\pi i\).</p>`],String.raw`\(2\pi(2-\sqrt3)\)`),
E("Example 22.20","",String.raw`<p>\(\displaystyle\int_0^{2\pi}\frac{d\theta}{\alpha+\beta\cos\theta}\), \(0\lt\beta\lt\alpha\).</p>`,
[String.raw`<p>\(f=\frac{2}{i(\beta z^2+2\alpha z+\beta)}\). Roots \(z_\pm=\frac{-\alpha\pm\sqrt{\alpha^2-\beta^2}}{\beta}\), product 1, so \(z_+\) is inside.</p>`,String.raw`<p>\(\operatorname{Res}_{z_+}=\frac{2}{i\beta(z_+-z_-)}=\frac{1}{i\sqrt{\alpha^2-\beta^2}}\).</p>`],String.raw`\(\frac{2\pi}{\sqrt{\alpha^2-\beta^2}}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(\int_0^{2\pi}\frac{d\theta}{2-\cos\theta}\).</p>`,[String.raw`<p>Example 22.20 with \(\alpha=2\), \(\beta=-1\): only \(\beta^2\) matters (or redo with \(\beta=1\) after \(\theta\to\theta+\pi\)).</p>`],String.raw`\(\frac{2\pi}{\sqrt3}\)`),
E("Problem 2","",String.raw`<p>\(\int_{-\infty}^\infty\frac{dx}{x^4+1}\).</p>`,[String.raw`<p>Upper poles \(e^{i\pi/4},e^{3i\pi/4}\). \(\operatorname{Res}=\frac1{4z^3}=-\frac z4\). Sum \(-\frac14(i\sqrt2)\). Times \(2\pi i\).</p>`],String.raw`\(\frac{\pi}{\sqrt2}\)`),
E("Problem 3","",String.raw`<p>\(\int_{-\infty}^\infty\frac{dx}{x^6+1}\).</p>`,[String.raw`<p>As in Example 22.17 with \(a=1\): upper roots \(e^{i\pi/6},i,e^{5i\pi/6}\) sum to \(2i\); residues \(-z/6\).</p>`,String.raw`<p>\(2\pi i\cdot(-\frac{2i}6)\). (The answer key prints \(\pi/3\), which is off by a factor 2; a numeric check gives 2.0944.)</p>`],String.raw`\(\frac{2\pi}{3}\)`),
E("Problem 4","",String.raw`<p>\(\int_0^{2\pi}\frac{d\theta}{6+\sin\theta}\).</p>`,[String.raw`<p>Same answer as with \(\cos\) (shift \(\theta\)): \(\frac{2\pi}{\sqrt{36-1}}\).</p>`],String.raw`\(\frac{2\pi}{\sqrt{35}}\)`),
E("Problem 5","",String.raw`<p>\(\int_{-\infty}^\infty\frac{x\sin2x}{x^4+16}dx\).</p>`,[String.raw`<p>Imaginary part of \(2\pi i\sum\operatorname{Res}\frac{ze^{2iz}}{z^4+16}\) at \(\sqrt2(\pm1+i)\). \(\operatorname{Res}=\frac{e^{2iz}}{4z^2}\).</p>`,String.raw`<p>At \(\sqrt2(1+i)\): \(z^2=4i\); at \(\sqrt2(-1+i)\): \(z^2=-4i\). Sum \(\frac{e^{-2\sqrt2}}{16i}(e^{2\sqrt2i}-e^{-2\sqrt2i})=\frac{e^{-2\sqrt2}\sin2\sqrt2}{8}\).</p>`],String.raw`\(\frac\pi4e^{-2\sqrt2}\sin(2\sqrt2)\)`),
E("Problem 6","",String.raw`<p>\(\int_{-\infty}^\infty\frac{dx}{x^2-2x+6}\).</p>`,[String.raw`<p>Upper pole \(1+i\sqrt5\), residue \(\frac1{2i\sqrt5}\).</p>`],String.raw`\(\frac{\pi}{\sqrt5}\)`),
E("Problem 7","",String.raw`<p>\(\int_{-\infty}^\infty\frac{\cos^2x}{(x^2+4)^2}dx\).</p>`,[String.raw`<p>\(\cos^2x=\frac{1+\cos2x}2\). \(\int\frac{dx}{(x^2+4)^2}=\frac\pi{16}\), \(\int\frac{\cos2x}{(x^2+4)^2}=\frac{5\pi e^{-4}}{16}\) (Problem 10 with \(\alpha=\beta=2\)).</p>`],String.raw`\(\frac{\pi}{32}(1+5e^{-4})\)`),
E("Problem 8","",String.raw`<p>\(\int_0^{2\pi}\frac{2\sin\theta}{2+\sin^2\theta}d\theta\).</p>`,[String.raw`<p>The substitution \(\theta\to2\pi-\theta\) flips the sign of the integrand.</p>`],"\\(0\\)"),
E("Problem 9","",String.raw`<p>\(\int_{-\infty}^\infty\frac{x^2}{(x^2+4)^2}dx\).</p>`,[String.raw`<p>Double pole at \(2i\): \(\frac{d}{dz}\frac{z^2}{(z+2i)^2}\big|_{2i}=\frac{2z(z+2i)-2z^2}{(z+2i)^3}\big|_{2i}=\frac{4iz}{(z+2i)^3}=\frac{-8}{-64i}\).</p>`],String.raw`\(\frac\pi4\)`),
E("Problem 10","",String.raw`<p>\(\int_{-\infty}^\infty\frac{\cos\beta x}{(x^2+\alpha^2)^2}dx\).</p>`,[String.raw`<p>Double pole at \(i\alpha\): \(\frac{d}{dz}\frac{e^{i\beta z}}{(z+i\alpha)^2}\big|_{i\alpha}=\frac{e^{-\alpha\beta}(i\beta\cdot2i\alpha-2)}{(2i\alpha)^3}\).</p>`,String.raw`<p>\(=\frac{-2(1+\alpha\beta)e^{-\alpha\beta}}{-8i\alpha^3}\). Times \(2\pi i\).</p>`],String.raw`\(\frac{\pi(1+\alpha\beta)e^{-\alpha\beta}}{2\alpha^3}\)`),
E("Problem 11","",String.raw`<p>Show \(\int_{-\infty}^\infty\frac{\cos\alpha x}{x^2+1}dx=\pi e^{-\alpha}\).</p>`,[String.raw`<p>\(\operatorname{Res}\big(\frac{e^{i\alpha z}}{z^2+1},i\big)=\frac{e^{-\alpha}}{2i}\). Times \(2\pi i\).</p>`],String.raw`\(\pi e^{-\alpha}\)`)],
more:"Problems 15 and 16 (Gaussian with cosine, Fresnel integrals) use Cauchy's theorem on a rectangle and a sector instead of residues.",
mistakes:[String.raw`Using \(\cos cz\) instead of \(e^{icz}\): \(\cos\) grows exponentially on the upper arc.`,String.raw`Taking poles in the lower half plane, or outside the unit circle in method 3.`,String.raw`Forgetting the \(\frac1{iz}\) from \(d\theta\).`],
check:[{q:String.raw`For \(\int_{-\infty}^{\infty}\frac{dx}{x^2+9}\), which pole do you use?`,o:["3i","−3i","both","3"],a:0,why:"Upper half plane only. Answer π/3."},
{q:"For ∫_{−∞}^{∞} p/q dx by residues, you need deg q ≥ …",o:["deg p + 2", "deg p + 1", "deg p", "2"],a:0,why:"So the big semicircle contributes 0."},
{q:"For ∫₀^{2π} K(cos θ, sin θ) dθ, substitute…",o:["z = e^{iθ}", "z = θ", "z = cos θ", "z = tan(θ/2)"],a:0,why:"Then the integral is over the unit circle."}]}
}
});
})();
