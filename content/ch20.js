(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(20,{
intro:String.raw`<p>Complex integration is where analytic functions show their power. Cauchy's theorem says the integral of an analytic function around a closed path is 0. Everything else follows: path independence, deforming contours, and Cauchy's integral formula, which recovers a function inside a curve from its values on the curve.</p>`,
map:String.raw`<ul><li>20.1: \(\int_\gamma f(z)\,dz=\int_a^bf(z(t))z'(t)\,dt\). If \(f\) has an antiderivative \(F\), the answer is \(F(\text{end})-F(\text{start})\).</li><li>20.2: Cauchy's theorem.</li><li>20.3: deformation theorem, \(\oint\frac{dz}{z-a}=2\pi i\), Cauchy's integral formulas, mean value property, maximum principle, Liouville.</li></ul><p>Decision tree for \(\oint_\gamma f\,dz\): Is \(f\) analytic inside and on \(\gamma\)? Then 0. Is it of the form \(g(z)/(z-z_0)^{n+1}\) with \(g\) analytic and \(z_0\) inside? Use the integral formula. Several bad points? Split with partial fractions or circles around each (and in Chapter 22, use residues).</p>`,
sections:{
"20.1":{pages:"677–682",
idea:String.raw`<p>To integrate \(f\) along a curve, parametrize it as \(z(t)\), replace \(dz\) by \(z'(t)\,dt\), and integrate in \(t\). When \(f\) has an antiderivative, skip all of that: subtract its values at the endpoints.</p>`,
body:String.raw`
<p>A curve is written \(\gamma(t)=x(t)+iy(t)\), \(a\le t\le b\). Standard ones:</p>
<ul><li>Circle of radius \(r\) about \(z_0\), counterclockwise: \(z=z_0+re^{it}\), \(0\le t\le2\pi\), \(dz=ire^{it}dt\).</li><li>Segment from \(z_1\) to \(z_2\): \(z=z_1+t(z_2-z_1)\), \(0\le t\le1\), \(dz=(z_2-z_1)dt\).</li><li>Graph \(y=g(x)\): \(z=t+ig(t)\).</li></ul>
<div class="def"><span class="lab">Complex line integral</span>
<p>\[\int_\gamma f(z)\,dz=\int_a^bf\big(\gamma(t)\big)\gamma'(t)\,dt.\]
For a piecewise path \(\gamma_1\oplus\cdots\oplus\gamma_n\), add the integrals over the pieces.</p></div>
<h3>Properties</h3>
<ol class="steps-inline"><li>Linear; reversing orientation changes the sign.</li>
<li><b>Fundamental theorem:</b> if \(F'=f\) on an open set containing \(\gamma\), then \(\int_\gamma f\,dz=F(\gamma(b))-F(\gamma(a))\). So the integral is path independent, and 0 around closed paths. Works for polynomials, \(e^z\), \(\sin z\), \(\cos z\), and anything with an elementary antiderivative on the region.</li>
<li>Real form: \(\int_\gamma f\,dz=\int_\gamma u\,dx-v\,dy+i\int_\gamma v\,dx+u\,dy\).</li>
<li><b>ML-inequality:</b> if \(|f|\le M\) on \(\gamma\) and \(\gamma\) has length \(L\), then \(\big|\int_\gamma f\,dz\big|\le ML\). This is how integrals over big semicircles are shown to vanish in 22.3.</li></ol>
<div class="warn"><span class="lab">Non-analytic integrands</span><p>Functions like \(\bar z\), \(|z|^2\), \(\operatorname{Re}z\), \(\operatorname{Im}z\) have no antiderivative, so you must parametrize, and the answer depends on the path.</p></div>`,
formulas:[["Definition","\\(\\int_\\gamma f\\,dz=\\int_a^bf(\\gamma(t))\\gamma'(t)\\,dt\\)"],["Antiderivative","\\(\\int_\\gamma F'(z)\\,dz=F(\\text{end})-F(\\text{start})\\)"],["ML-inequality","\\(|\\int_\\gamma f\\,dz|\\le ML\\)"],["Circle","\\(z=z_0+re^{it},\\ dz=ire^{it}dt\\)"]],
examples:[
E("Example 20.3","",String.raw`<p>\(\int_\gamma\bar z\,dz\), \(\gamma(t)=e^{it}\), \(0\le t\le\pi\).</p>`,
[String.raw`<p>On the curve \(\bar z=e^{-it}\), \(dz=ie^{it}dt\). Integrand \(e^{-it}ie^{it}=i\).</p>`,String.raw`<p>\(\int_0^\pi i\,dt=\pi i\).</p>`],"\\(\\pi i\\)"),
E("Example 20.4","",String.raw`<p>\(\int_Kz^2dz\), \(K\) the segment from 0 to \(1+i\).</p>`,
[String.raw`<p>\(z=(1+i)t\), \(dz=(1+i)dt\): \((1+i)^3\int_0^1t^2dt=\tfrac13(1+i)^3\).</p>`,String.raw`<p>\((1+i)^3=(2i)(1+i)=-2+2i\). Check with the antiderivative: \(\frac{(1+i)^3}3-0\). Same.</p>`],String.raw`\(-\frac23(1-i)\)`),
E("Example 20.5","Non-analytic integrand",String.raw`<p>\(\int_\gamma z\operatorname{Re}(z)\,dz\), \(\gamma(t)=t-it^2\), \(0\le t\le2\).</p>`,
[String.raw`<p>\(dz=(1-2it)dt\), \(\operatorname{Re}z=t\). Integrand \((t-it^2)t(1-2it)=t^2-3it^3-2t^4\).</p>`,String.raw`<p>\(\int_0^2=\tfrac83-12i-\tfrac{64}5\).</p>`],String.raw`\(-\frac{152}{15}-12i\)`),
E("Example 20.6","Two pieces",String.raw`<p>\(\int_C\operatorname{Im}(z)\,dz\), \(C_1\): \(3e^{it}\), \(0\le t\le\pi/2\); \(C_2\): \(t^2+3(t+1)i\), \(0\le t\le1\).</p>`,
[String.raw`<p>\(C_1\): \(\int_0^{\pi/2}3\sin t(-3\sin t+3i\cos t)dt=-\tfrac{9\pi}4+\tfrac92i\).</p>`,String.raw`<p>\(C_2\): \(dz=(2t+3i)dt\), \(\int_0^13(t+1)(2t+3i)dt=5+\tfrac{27}2i\).</p>`],String.raw`\(5-\frac{9\pi}{4}+18i\)`),
E("Example 20.7","Using an antiderivative",String.raw`<p>\(\int_\gamma z^2dz\), \(\gamma\) any smooth curve from \(i\) to \(1-i\).</p>`,
[String.raw`<p>\(F=z^3/3\): \(\frac{(1-i)^3-i^3}3=\frac{(-2-2i)+i}3\).</p>`],String.raw`\(\frac{-2-i}{3}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(f=1\), \(\gamma(t)=t^2-it\), \(1\le t\le3\).</p>`,[String.raw`<p>\(\int_\gamma dz=\gamma(3)-\gamma(1)=(9-3i)-(1-i)\).</p>`],"\\(8-2i\\)"),
E("Problem 2","",String.raw`<p>\(f=z^2-iz\), quarter circle from 2 to \(2i\).</p>`,[String.raw`<p>\(F=\frac{z^3}3-\frac{iz^2}2\). \(F(2i)=-\frac{8i}3+2i\), \(F(2)=\frac83-2i\).</p>`],String.raw`\(-\frac83+\frac43i\)`),
E("Problem 3","",String.raw`<p>\(f=\operatorname{Re}z\), segment from 1 to \(2+i\).</p>`,[String.raw`<p>\(z=1+(1+i)t\), \(\operatorname{Re}z=1+t\), \(dz=(1+i)dt\).</p>`,String.raw`<p>\((1+i)\int_0^1(1+t)dt=\tfrac32(1+i)\).</p>`],String.raw`\(\frac32(1+i)\)`),
E("Problem 4","",String.raw`<p>\(f=1/z\), half circle of radius 4 from \(4i\) to \(-4i\) (through the left half plane).</p>`,[String.raw`<p>\(z=4e^{it}\), \(t\) from \(\pi/2\) to \(3\pi/2\): \(\int\frac{4ie^{it}}{4e^{it}}dt=i\pi\).</p>`],"\\(\\pi i\\)"),
E("Problem 5","",String.raw`<p>\(f=z-1\), any path from \(2i\) to \(1-4i\).</p>`,[String.raw`<p>\(F=\frac{z^2}2-z\). \(F(1-4i)=\frac{-15-8i}2-1+4i=-\frac{17}2\), \(F(2i)=-2-2i\).</p>`],String.raw`\(-\frac{13}{2}+2i\)`),
E("Problem 6","",String.raw`<p>\(f=iz^2\), segment from \(1+2i\) to \(3+i\).</p>`,[String.raw`<p>\(\frac i3\big[(3+i)^3-(1+2i)^3\big]=\frac i3\big[(18+26i)-(-11-2i)\big]=\frac i3(29+28i)\).</p>`],String.raw`\(-\frac{28}{3}+\frac{29}{3}i\)`),
E("Problem 7","",String.raw`<p>\(f=\sin2z\), segment from \(-i\) to \(-4i\).</p>`,[String.raw`<p>\(F=-\tfrac12\cos2z\). \(\cos(-8i)=\cosh8\), \(\cos(-2i)=\cosh2\).</p>`],String.raw`\(-\frac12(\cosh8-\cosh2)\)`),
E("Problem 8","",String.raw`<p>\(f=1+z^2\), arc of \(|z|=3\) from \(-3i\) to \(3i\).</p>`,[String.raw`<p>\(F=z+\frac{z^3}3\): \(F(3i)=3i-9i=-6i\), \(F(-3i)=6i\).</p>`],"\\(-12i\\)"),
E("Problem 9","",String.raw`<p>\(f=-i\cos z\), any curve from 0 to \(2+i\).</p>`,[String.raw`<p>\(-i\sin(2+i)=-i(\sin2\cosh1+i\cos2\sinh1)\).</p>`],String.raw`\(\cos2\sinh1-i\sin2\cosh1\)`),
E("Problem 10","",String.raw`<p>\(f=|z|^2\), segment from \(-4\) to \(i\).</p>`,[String.raw`<p>\(z=-4+(4+i)t\): \(|z|^2=(4t-4)^2+t^2=17t^2-32t+16\), \(dz=(4+i)dt\).</p>`,String.raw`<p>\(\int_0^1(17t^2-32t+16)dt=\tfrac{17}3-16+16=\tfrac{17}3\). Times \((4+i)\).</p>`],String.raw`\(\frac{68}{3}+\frac{17}{3}i\)`),
E("Problem 11","",String.raw`<p>\(f=(z-i)^3\), \(\gamma(t)=t-it^2\), \(0\le t\le2\).</p>`,[String.raw`<p>\(F=\frac{(z-i)^4}4\), endpoints \(0\) and \(2-4i\): \(\frac{(2-5i)^4-(-i)^4}4\).</p>`,String.raw`<p>\((2-5i)^2=-21-20i\), squared: \(41+840i\). Minus 1, over 4.</p>`],"\\(10+210i\\)"),
E("Problem 13","",String.raw`<p>\(f=i\bar z\), segment from 0 to \(-4+3i\).</p>`,[String.raw`<p>\(z=(-4+3i)t\), \(\bar z=(-4-3i)t\): \(i\int_0^1(-4-3i)(-4+3i)t\,dt=i\cdot25\cdot\tfrac12\).</p>`],String.raw`\(\frac{25}{2}i\)`),
E("Problem 14","",String.raw`<p>\(f=\operatorname{Im}z\), circle \(|z|=4\) counterclockwise.</p>`,[String.raw`<p>\(z=4e^{it}\): \(\int_0^{2\pi}4\sin t\cdot4ie^{it}dt=16i\int_0^{2\pi}(\sin t\cos t+i\sin^2t)dt=16i\cdot i\pi\).</p>`],"\\(-16\\pi\\)"),
E("Problem 15","",String.raw`<p>\(f=|z|^2\), segment from \(-i\) to 1.</p>`,[String.raw`<p>\(z=t+i(t-1)\), \(|z|^2=t^2+(t-1)^2\), \(dz=(1+i)dt\): \(\int_0^1(2t^2-2t+1)dt=\tfrac23\).</p>`],String.raw`\(\frac23(1+i)\)`),
E("Problem 16","ML bound",String.raw`<p>Bound \(\big|\oint_\gamma\cos(z^2)\,dz\big|\) for \(|z|=4\).</p>`,[String.raw`<p>Cauchy's theorem (20.2) gives exactly 0, since \(\cos z^2\) is entire. With only ML: \(|\cos(z^2)|\le\cosh(\operatorname{Im}z^2)\le\cosh16\) on the circle, \(L=8\pi\).</p>`],String.raw`The integral is 0; a crude ML bound is \(8\pi\cosh16\).`),
E("Problem 17","ML bound",String.raw`<p>Bound \(\big|\int_\gamma\frac{dz}{1+z}\big|\), \(\gamma\) the segment from \(2+i\) to \(4+2i\).</p>`,[String.raw`<p>On the segment \(|1+z|\ge|3+i|=\sqrt{10}\) (the closest point to \(-1\) is the start). So \(M=1/\sqrt{10}\).</p>`,String.raw`<p>\(L=|2+i|=\sqrt5\). \(ML=\sqrt5/\sqrt{10}=1/\sqrt2\).</p>`],String.raw`\(\frac{1}{\sqrt2}\) (any larger number also works)`)],
mistakes:[String.raw`Forgetting \(z'(t)\) (the \(dz\) part).`,String.raw`Using an antiderivative for \(\bar z\) or \(|z|^2\). They are not analytic.`,String.raw`Using \(\operatorname{Log}\) as an antiderivative of \(1/z\) along a path that crosses the branch cut.`],
check:[{q:String.raw`\(\int_\gamma e^z\,dz\) from 0 to \(i\pi\) along any path is`,o:["0","−2","2","iπ"],a:1,why:String.raw`\(e^{i\pi}-e^0=-1-1\).`},
{q:"If |f| ≤ M on a curve of length L, then |∫f dz| ≤ …",o:["ML", "M/L", "M + L", "L/M"],a:0,why:"The ML estimate."},
{q:"∮ dz/z over the unit circle counterclockwise is…",o:["2πi", "0", "πi", "2π"],a:0,why:"z = e^{it}, dz/z = i dt."}]
},
"20.2":{pages:"682–686",
idea:String.raw`<p>Cauchy's theorem: if \(f\) is analytic on and inside a closed path, its integral around the path is 0. Analytic functions have no "swirl" in the sense of Green's theorem, because the Cauchy–Riemann equations make the Green integrand vanish.</p>`,
body:String.raw`
<p>Vocabulary: a <b>path</b> is a simple piecewise smooth curve. A set is <b>connected</b> if any two points can be joined by a path in it; an open connected set is a <b>domain</b>. A domain is <b>simply connected</b> if every closed path in it encloses only points of it (no holes). Closed paths are counterclockwise unless said otherwise. The Jordan curve theorem: a simple closed curve splits the plane into its interior, its exterior and itself.</p>
<div class="thm"><span class="lab">Theorem 20.1, Cauchy</span><p>If \(f\) is differentiable on a simply connected domain \(G\), then \(\oint_\gamma f(z)\,dz=0\) for every closed path \(\gamma\) in \(G\).</p></div>
<p><b>Why</b> (with continuous partials): \(\oint f\,dz=\oint u\,dx-v\,dy+i\oint v\,dx+u\,dy\). By Green, these become \(\iint(-v_x-u_y)\,dA+i\iint(u_x-v_y)\,dA\), and both integrands vanish by Cauchy–Riemann.</p>
<div class="note"><span class="lab">When the theorem doesn't apply directly</span><p>If \(f\) has bad points inside \(\gamma\), use partial fractions to split \(f\) into pieces, each with one bad point. Pieces whose bad point is outside \(\gamma\) integrate to 0 by Cauchy; the others you evaluate directly or with the results of 20.3 (Example 20.9).</p></div>`,
formulas:[["Cauchy's theorem","\\(\\oint_\\gamma f(z)\\,dz=0\\) if f analytic on and inside γ"]],
examples:[
E("Example 20.8","",String.raw`<p>\(\oint_\gamma e^{z^2}dz\) for any closed path.</p>`,[String.raw`<p>\(e^{z^2}\) is entire (differentiable everywhere) and the plane is simply connected.</p>`],"\\(0\\)"),
E("Example 20.9","Partial fractions",String.raw`<p>\(\oint_\gamma\dfrac{2z+1}{z^2+3iz}dz\), \(\gamma\): \(|z+3i|=2\).</p>`,
[String.raw`<p>Bad points: \(0\) and \(-3i\). Only \(-3i\) is inside \(\gamma\) (0 is at distance 3).</p>`,String.raw`<p>Partial fractions: \(\dfrac{2z+1}{z(z+3i)}=\dfrac{1}{3i}\dfrac1z+\dfrac{6+i}3\dfrac1{z+3i}\).</p>`,String.raw`<p>\(\oint\frac{dz}z=0\) (Cauchy). \(\oint\frac{dz}{z+3i}\): with \(z=-3i+2e^{it}\), \(\int_0^{2\pi}\frac{2ie^{it}}{2e^{it}}dt=2\pi i\).</p>`,String.raw`<p>Total \(\frac{6+i}3\cdot2\pi i\).</p>`],String.raw`\(\big(-\frac23+4i\big)\pi\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(\oint\sin3z\,dz\), \(|z|=4\).</p>`,[String.raw`<p>Entire function.</p>`],"\\(0\\)"),
E("Problem 2","",String.raw`<p>\(\oint\frac{2z}{z-i}dz\), \(|z-i|=3\).</p>`,[String.raw`<p>\(\frac{2z}{z-i}=2+\frac{2i}{z-i}\). The 2 integrates to 0; \(\oint\frac{dz}{z-i}=2\pi i\).</p>`],"\\(2i\\cdot2\\pi i=-4\\pi\\)"),
E("Problem 3","",String.raw`<p>\(\oint\frac{dz}{(z-2i)^3}\), \(|z-2i|=2\).</p>`,[String.raw`<p>It has an antiderivative \(-\tfrac12(z-2i)^{-2}\) on the punctured plane, so the closed integral is 0. (Directly: \(\int_0^{2\pi}\frac{2ie^{it}}{8e^{3it}}dt=\frac i4\int e^{-2it}dt=0\).)</p>`],"\\(0\\)"),
E("Problem 5","",String.raw`<p>\(\oint\bar z\,dz\) on the unit circle.</p>`,[String.raw`<p>Not analytic, so parametrize: \(\bar z=e^{-it}\), \(dz=ie^{it}dt\), integrand \(i\).</p>`],"\\(2\\pi i\\)"),
E("Problem 6","",String.raw`<p>\(\oint\frac{dz}z\), \(|z|=5\).</p>`,[String.raw`<p>\(z=5e^{it}\): integrand \(i\).</p>`],"\\(2\\pi i\\)"),
E("Problem 7","",String.raw`<p>\(\oint ze^zdz\), \(|z-3i|=8\).</p>`,[],"\\(0\\) (entire)"),
E("Problem 9","",String.raw`<p>\(\oint|z|^2dz\), \(|z|=7\).</p>`,[String.raw`<p>Not analytic, but on this circle \(|z|^2=49\) is constant: \(49\oint dz=0\).</p>`],"\\(0\\)"),
E("Problem 10","",String.raw`<p>\(\oint\sin(1/z)\,dz\), \(|z-1+2i|=1\).</p>`,[String.raw`<p>The only bad point is 0, at distance \(\sqrt5>1\) from the center. Analytic on and inside the circle.</p>`],"\\(0\\)"),
E("Problem 11","",String.raw`<p>\(\oint\operatorname{Re}z\,dz\), \(|z|=2\).</p>`,[String.raw`<p>\(z=2e^{it}\): \(\int_0^{2\pi}2\cos t\cdot2ie^{it}dt=4i\int(\cos^2t+i\sin t\cos t)dt=4i\pi\).</p>`],"\\(4\\pi i\\)"),
E("Problem 12","",String.raw`<p>\(\oint(z^2+\operatorname{Im}z)\,dz\), square with vertices \(0,2,2-2i,-2i\).</p>`,[String.raw`<p>\(\oint z^2dz=0\). \(\oint\operatorname{Im}z\,dz=\oint y\,dx+i\oint y\,dy\).</p>`,String.raw`<p>\(\oint y\,dy=0\) (exact). By Green, \(\oint y\,dx=-\text{area}=-4\).</p>`],"\\(-4\\)")],
more:"Problems 4 and 8 are polynomials or entire functions times polynomials: both 0.",
mistakes:[String.raw`Applying Cauchy's theorem when the bad point is inside the curve. Always locate the singularities relative to the curve first.`],
check:[{q:String.raw`\(\oint_{|z|=1}\frac{dz}{z-2}\) equals`,o:["2πi","0","−2πi","πi"],a:1,why:"z = 2 lies outside the unit circle."},
{q:"Cauchy's theorem needs f to be…",o:["analytic on and inside the closed path", "continuous on the path only", "bounded", "real valued"],a:0,why:"Analytic on a simply connected domain containing the path."},
{q:"∮ e^z/(z−3) dz over |z| = 1 is…",o:["0", "2πi e³", "2πi", "e³"],a:0,why:"The bad point 3 is outside the circle."}]
},
"20.3":{pages:"686–696",
idea:String.raw`<p>Three tools follow from Cauchy's theorem. You may <b>deform</b> a contour freely as long as you don't cross a singularity. \(\oint\frac{dz}{z-a}=2\pi i\) around \(a\). And <b>Cauchy's integral formula</b>: \(\oint\frac{f(z)}{(z-z_0)^{n+1}}dz=\frac{2\pi i}{n!}f^{(n)}(z_0)\).</p>`,
body:String.raw`
<h3>Independence of path</h3>
<p>On a simply connected domain where \(f\) is analytic, \(\int_{z_0}^{z_1}f\,dz\) is the same for every path (apply Cauchy to \(\gamma_1\oplus(-\gamma_2)\)).</p>
<h3>Deformation</h3>
<div class="thm"><span class="lab">Theorem 20.2, deformation theorem</span><p>If \(\gamma\) lies inside \(\Gamma\) and \(f\) is analytic on both and everywhere between them, then \(\oint_\Gamma f\,dz=\oint_\gamma f\,dz\).</p></div>
<div class="key"><span class="lab">The basic integral (Example 20.10)</span><p>\[\oint_\Gamma\frac{dz}{z-a}=2\pi i\quad\text{for every closed path }\Gamma\text{ enclosing }a,\]
and 0 if \(a\) is outside. (Shrink \(\Gamma\) to a circle \(a+re^{it}\): integrand becomes \(i\).) More generally \(\oint\frac{dz}{(z-a)^n}=0\) for \(n\ge2\).</p></div>
<div class="thm"><span class="lab">Theorem 20.8, extended deformation</span><p>If \(\Gamma\) encloses non-overlapping closed paths \(\gamma_1,\dots,\gamma_n\) and \(f\) is analytic on all of them and in the region inside \(\Gamma\) but outside every \(\gamma_j\), then \(\oint_\Gamma f\,dz=\sum_j\oint_{\gamma_j}f\,dz\).</p></div>
<h3>Cauchy's integral formulas</h3>
<div class="thm"><span class="lab">Theorems 20.3 and 20.4</span>
<p>If \(f\) is analytic on and inside \(\gamma\) and \(z_0\) is inside \(\gamma\):
\[f(z_0)=\frac1{2\pi i}\oint_\gamma\frac{f(z)}{z-z_0}dz,\qquad f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_\gamma\frac{f(z)}{(z-z_0)^{n+1}}dz.\]</p></div>
<div class="note"><span class="lab">How to use the formula to evaluate an integral</span>
<ol><li>Write the integrand as \(\dfrac{f(z)}{(z-z_0)^{n+1}}\) with \(f\) analytic inside \(\gamma\). Everything except the bad factor goes into \(f\).</li>
<li>If \(z_0\) is outside \(\gamma\), the answer is 0.</li>
<li>Otherwise the answer is \(\dfrac{2\pi i}{n!}f^{(n)}(z_0)\). Note the exponent is \(n+1\): a cube in the denominator means a second derivative.</li></ol></div>
<p>Remarkable consequences: the values on a curve determine the values inside; an analytic function has derivatives of every order.</p>
<h3>Harmonic functions</h3>
<p><b>Mean value property</b> (Theorem 20.5): a harmonic \(u\) at the center of a circle equals its average over the circle, \(u(x_0,y_0)=\frac1{2\pi}\int_0^{2\pi}u(x_0+r\cos\theta,y_0+r\sin\theta)\,d\theta\).</p>
<p><b>Maximum principle</b> (Theorem 20.6): a harmonic function on a bounded domain, continuous up to the boundary, attains its maximum on the boundary. (Steady temperatures have no hot spot in the interior.)</p>
<h3>Bounds on derivatives and Liouville</h3>
<p>If \(|f|\le M\) on the circle \(|z-z_0|=r\), then \(|f^{(n)}(z_0)|\le\dfrac{Mn!}{r^n}\) (Theorem 20.7). Letting \(r\to\infty\) with \(n=1\): a bounded entire function has \(f'=0\), so it is constant (<b>Liouville</b>). Corollary: every nonconstant polynomial has a root (otherwise \(1/p\) would be bounded and entire).</p>`,
formulas:[["Basic integral","\\(\\oint\\frac{dz}{z-a}=2\\pi i\\) (a inside), \\(\\oint\\frac{dz}{(z-a)^n}=0\\ (n\\ge2)\\)"],["Integral formula","\\(\\oint_\\gamma\\frac{f(z)}{z-z_0}dz=2\\pi if(z_0)\\)"],["Derivative formula","\\(\\oint_\\gamma\\frac{f(z)}{(z-z_0)^{n+1}}dz=\\frac{2\\pi i}{n!}f^{(n)}(z_0)\\)"],["Derivative bound","\\(|f^{(n)}(z_0)|\\le Mn!/r^n\\)"]],
examples:[
E("Example 20.11","",String.raw`<p>\(\oint_\gamma\dfrac{e^{z^2}}{z-i}dz\) for closed paths not through \(i\).</p>`,
[String.raw`<p>\(f=e^{z^2}\) is entire. If \(i\) is outside \(\gamma\): 0.</p>`,String.raw`<p>If inside: \(2\pi if(i)=2\pi ie^{-1}\).</p>`],String.raw`\(0\) or \(2\pi ie^{-1}\)`),
E("Example 20.12","",String.raw`<p>\(\oint_\gamma\dfrac{e^{2z}\sin z^2}{z-2}dz\).</p>`,[String.raw`<p>\(f=e^{2z}\sin z^2\). Inside: \(2\pi if(2)\).</p>`],String.raw`\(0\) or \(2\pi ie^4\sin4\)`),
E("Example 20.13","Higher derivative",String.raw`<p>\(\oint_\gamma\dfrac{e^{z^3}}{(z-i)^3}dz\), \(\gamma\) enclosing \(i\).</p>`,
[String.raw`<p>Cube in the denominator: \(n=2\). \(f=e^{z^3}\), \(f'=3z^2e^{z^3}\), \(f''=(6z+9z^4)e^{z^3}\).</p>`,String.raw`<p>\(f''(i)=(6i+9)e^{-i}\) (since \(i^3=-i\), \(i^4=1\)).</p>`,String.raw`<p>\(\frac{2\pi i}{2!}f''(i)=\pi i(9+6i)e^{-i}\).</p>`],String.raw`\((-6+9i)\pi e^{-i}\)`),
E("Example 20.14","Two singularities",String.raw`<p>\(\oint_\Gamma\dfrac{z}{(z+2)(z-4i)}dz\), \(\Gamma\) enclosing \(-2\) and \(4i\).</p>`,
[String.raw`<p>\(\dfrac{z}{(z+2)(z-4i)}=\dfrac{1-2i}5\dfrac1{z+2}+\dfrac{4+2i}5\dfrac1{z-4i}\).</p>`,String.raw`<p>Each piece gives \(2\pi i\) times its coefficient: \(2\pi i\cdot\frac{(1-2i)+(4+2i)}5\).</p>`],"\\(2\\pi i\\)")],
problems:[
E("Problem 1","",String.raw`<p>\(\oint\frac{z^4}{z-2i}dz\), \(\gamma\) enclosing \(2i\).</p>`,[String.raw`<p>\(2\pi i(2i)^4=2\pi i\cdot16\).</p>`],"\\(32\\pi i\\)"),
E("Problem 2","",String.raw`<p>\(\oint\frac{\sin z^2}{z-5}dz\), \(\gamma\) enclosing 5.</p>`,[],String.raw`\(2\pi i\sin25\)`),
E("Problem 3","",String.raw`<p>\(\oint\frac{z^2-5z+i}{z-1+2i}dz\), \(|z|=3\).</p>`,[String.raw`<p>\(z_0=1-2i\), \(|z_0|=\sqrt5\lt3\), inside. \(f(z_0)=(1-2i)^2-5(1-2i)+i=(-3-4i)-5+10i+i=-8+7i\).</p>`],String.raw`\(2\pi i(-8+7i)=-14\pi-16\pi i\)`),
E("Problem 4","",String.raw`<p>\(\oint\frac{2z^3}{(z-2)^2}dz\), rectangle with vertices \(4\pm i,-4\pm i\).</p>`,[String.raw`<p>2 is inside. Square power: \(n=1\). \(f=2z^3\), \(f'(2)=6\cdot4=24\).</p>`],String.raw`\(2\pi i\cdot24=48\pi i\)`),
E("Problem 5","",String.raw`<p>\(\oint\frac{ie^z}{(z-2+i)^2}dz\), \(|z-1|=4\).</p>`,[String.raw`<p>\(2-i\) is inside (distance \(\sqrt2\)). \(f=ie^z\), \(f'(2-i)=ie^{2-i}\).</p>`],String.raw`\(2\pi i\cdot ie^{2-i}=-2\pi e^{2-i}=-2\pi e^2(\cos1-i\sin1)\)`),
E("Problem 6","",String.raw`<p>\(\oint\frac{\cos(z-i)}{(z+2i)^3}dz\), \(\gamma\) enclosing \(-2i\).</p>`,[String.raw`<p>\(n=2\): \(\pi if''(-2i)\), \(f''=-\cos(z-i)\), \(f''(-2i)=-\cos(-3i)=-\cosh3\).</p>`],String.raw`\(-\pi i\cosh3\)`),
E("Problem 7","",String.raw`<p>\(\oint\frac{z\sin3z}{(z+4)^3}dz\), \(|z-2i|=9\).</p>`,[String.raw`<p>\(-4\) is inside (\(|-4-2i|=\sqrt{20}\)). \(f=z\sin3z\), \(f''=6\cos3z-9z\sin3z\), \(f''(-4)=6\cos12-36\sin12\).</p>`],String.raw`\(\pi i(6\cos12-36\sin12)\)`),
E("Problem 9","",String.raw`<p>\(\oint\frac{-(2+i)\sin z^4}{(z+4)^2}dz\), \(\gamma\) enclosing \(-4\).</p>`,[String.raw`<p>\(f'=-(2+i)4z^3\cos z^4\), \(f'(-4)=256(2+i)\cos256\).</p>`],String.raw`\(512\pi i(2+i)\cos256=-512\pi(1-2i)\cos256\)`),
E("Problem 10","",String.raw`<p>\(\int(z-i)^2dz\) over the semicircle of radius 1 from \(i\) to \(-i\).</p>`,[String.raw`<p>Antiderivative \(\frac{(z-i)^3}3\): \(\frac{(-2i)^3-0}3=\frac{8i}3\).</p>`],String.raw`\(\frac{8i}{3}\)`),
E("Problem 11","",String.raw`<p>\(\int\operatorname{Re}(z+4)\,dz\), segment from \(3+i\) to \(2-5i\).</p>`,[String.raw`<p>\(z=3+i+t(-1-6i)\), \(\operatorname{Re}(z+4)=7-t\), \(dz=(-1-6i)dt\): \((-1-6i)\int_0^1(7-t)dt=(-1-6i)\tfrac{13}2\).</p>`],String.raw`\(-\frac{13}{2}-39i\)`),
E("Problem 12","",String.raw`<p>\(\oint\frac{3z^2\cosh z}{(z+2i)^2}dz\), circle of radius 8 about 1.</p>`,[String.raw`<p>\(f'=6z\cosh z+3z^2\sinh z\). At \(-2i\): \(-12i\cos2+3(-4)(-i\sin2)=12i(\sin2-\cos2)\).</p>`,String.raw`<p>\(2\pi i\cdot12i(\sin2-\cos2)\).</p>`],String.raw`\(24\pi(\cos2-\sin2)\)`),
E("Problem 13","A real integral",String.raw`<p>Evaluate \(\int_0^{2\pi}e^{\cos\theta}\cos(\sin\theta)\,d\theta\) using \(\oint_{|z|=1}\frac{e^z}zdz\).</p>`,
[String.raw`<p>Integral formula: \(\oint\frac{e^z}zdz=2\pi ie^0=2\pi i\).</p>`,String.raw`<p>Directly with \(z=e^{i\theta}\): \(\int_0^{2\pi}e^{e^{i\theta}}i\,d\theta=i\int_0^{2\pi}e^{\cos\theta}[\cos(\sin\theta)+i\sin(\sin\theta)]d\theta\).</p>`,String.raw`<p>Compare imaginary parts (after dividing by \(i\)): the real part of the bracket integral is \(2\pi\).</p>`],"\\(2\\pi\\)"),
E("Problem 14","",String.raw`<p>\(\oint\frac{z-4i}{z^3+4z}dz\), \(\gamma\) enclosing \(0,\pm2i\).</p>`,
[String.raw`<p>\(\frac{z-4i}{z(z-2i)(z+2i)}=\frac{A}z+\frac B{z-2i}+\frac C{z+2i}\) with \(A=\frac{-4i}{4}=-i\), \(B=\frac{-2i}{(2i)(4i)}=\frac i4\), \(C=\frac{-6i}{(-2i)(-4i)}=\frac{3i}4\).</p>`,String.raw`<p>\(2\pi i(A+B+C)=2\pi i\cdot0\).</p>`],"\\(0\\)")],
more:"Problem 8 (\\(2iz|z|\\) along a segment) has to be parametrized because \\(|z|\\) is not analytic.",
mistakes:[String.raw`Using \(n\) instead of \(n+1\): \(\frac{f}{(z-z_0)^3}\) needs \(f''\), with the factor \(\frac{2\pi i}{2!}\).`,String.raw`Leaving part of the analytic factor out of \(f\), or putting a factor that vanishes inside the curve into \(f\).`],
check:[{q:String.raw`\(\oint_{|z|=2}\frac{e^z}{(z-1)^2}dz\) equals`,o:["2πi e","πi e","0","2πi"],a:0,why:String.raw`\(\frac{2\pi i}{1!}(e^z)'|_{z=1}\).`},{q:"A bounded function analytic on the whole plane must be",o:["zero","constant","a polynomial","periodic"],a:1,why:"Liouville's theorem."}]}
}
});
})();
