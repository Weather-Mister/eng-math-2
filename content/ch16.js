(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(16,{
intro:String.raw`<p>Chapter 16 integrates fields over curves and surfaces, then proves the three big theorems that trade a boundary integral for an interior one: <b>Green</b> (plane), <b>Gauss</b> (closed surface and the solid inside), and <b>Stokes</b> (surface and its rim). They are all the same idea as \(\int_a^bf'(x)\,dx=f(b)-f(a)\).</p>`,
map:String.raw`<div class="tablewrap"><table class="t"><tr><th>Theorem</th><th>Boundary side</th><th>Interior side</th></tr>
<tr><td>Fundamental theorem for line integrals (16.3)</td><td>\(\varphi(P_1)-\varphi(P_0)\)</td><td>\(\int_C\nabla\varphi\cdot d\mathbf R\)</td></tr>
<tr><td>Green (16.2)</td><td>\(\oint_C f\,dx+g\,dy\)</td><td>\(\iint_D(g_x-f_y)\,dA\)</td></tr>
<tr><td>Stokes (16.7)</td><td>\(\oint_C\mathbf F\cdot d\mathbf R\)</td><td>\(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf n\,d\sigma\)</td></tr>
<tr><td>Gauss (16.6)</td><td>\(\iint_\Sigma\mathbf F\cdot\mathbf n\,d\sigma\)</td><td>\(\iiint_M\nabla\cdot\mathbf F\,dV\)</td></tr></table></div>
<p>Before you start a problem, ask: is the curve or surface closed? Is the field conservative? Would the other side of a theorem be easier? Those three questions decide most exam problems.</p>`,
sections:{
"16.1":{pages:"529–539",
idea:String.raw`<p>A line integral adds up a field along a curve. The recipe is always the same: describe the curve with a parameter \(t\), replace \(x,y,z\) and \(dx,dy,dz\) by functions of \(t\), and you are left with an ordinary integral in \(t\).</p>`,
body:String.raw`
<h3>Curves and their vocabulary</h3>
<p>A curve \(C\) is given by \(x=x(t),\ y=y(t),\ z=z(t)\), \(a\le t\le b\), or by its position vector \(\mathbf R(t)\). It has a direction: from the <b>initial point</b> \(\mathbf R(a)\) to the <b>terminal point</b> \(\mathbf R(b)\). It is</p>
<ul><li><b>closed</b> if the initial and terminal points coincide;</li><li><b>simple</b> if it never revisits a point (except that a closed curve ends where it started);</li><li><b>smooth</b> if it has a continuous nonzero tangent, and <b>piecewise smooth</b> (a <b>path</b>) if that fails at only finitely many corners.</li></ul>
<p>A curve is more than its picture. In Example 16.1 the unit circle traced once, twice, or one and a half times gives three different curves with the same graph. The second is closed but not simple, the third is neither.</p>
<div class="def"><span class="lab">Line integral</span>
<p>\[\begin{aligned}&\int_Cf\,dx+g\,dy+h\,dz\\&=\int_a^b\Big[f\big(\mathbf R(t)\big)x'(t)+g\big(\mathbf R(t)\big)y'(t)+h\big(\mathbf R(t)\big)z'(t)\Big]dt.\end{aligned}\]
With \(\mathbf F=f\mathbf i+g\mathbf j+h\mathbf k\) and \(d\mathbf R=dx\,\mathbf i+dy\,\mathbf j+dz\,\mathbf k\), this is written \(\int_C\mathbf F\cdot d\mathbf R\).</p></div>
<h3>Properties</h3>
<ol class="steps-inline"><li>Linear in the integrand, like any integral.</li><li><b>Reversing the direction changes the sign</b>: \(\int_{-C}=-\int_C\). You never need to reparametrize backwards; just flip the sign.</li><li>Additive over pieces: if \(C=C_1\oplus C_2\oplus\cdots\oplus C_n\) (each piece starts where the previous ended), \(\int_C=\sum\int_{C_j}\). Use a separate parameter for each piece.</li></ol>
<h3>Work</h3>
<p>If \(\mathbf F\) is a force, \(\mathbf F\cdot d\mathbf R\) is force times displacement along the path, so \(\text{work}=\int_C\mathbf F\cdot d\mathbf R\).</p>
<h3>Line integrals with respect to arc length</h3>
<p>For a scalar function \(\varphi\), integrate against arc length \(ds=\|\mathbf R'(t)\|\,dt\):
\[\int_C\varphi\,ds=\int_a^b\varphi\big(\mathbf R(t)\big)\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt.\]
This one does <b>not</b> change sign when you reverse the curve (length is positive both ways). Typical use: a wire with density \(\delta\) has mass \(m=\int_C\delta\,ds\) and center of mass \(\bar x=\frac1m\int_Cx\delta\,ds\), and similarly for \(\bar y,\bar z\).</p>
<div class="note"><span class="lab">Parametrizations you will use again and again</span>
<ul><li>Segment from \(P\) to \(Q\): \(\mathbf R(t)=P+t(Q-P)\), \(0\le t\le1\).</li><li>Circle of radius \(r\) centered at the origin, counterclockwise: \(x=r\cos t,\ y=r\sin t\), \(0\le t\le2\pi\).</li><li>Graph \(y=f(x)\) from \(x=a\) to \(b\): \(x=t,\ y=f(t)\).</li></ul></div>`,
formulas:[
["Line integral","\\(\\int_C\\mathbf F\\cdot d\\mathbf R=\\int_a^b\\mathbf F(\\mathbf R(t))\\cdot\\mathbf R'(t)\\,dt\\)"],
["Reversal","\\(\\int_{-C}\\mathbf F\\cdot d\\mathbf R=-\\int_C\\mathbf F\\cdot d\\mathbf R\\)"],
["Arc length element","\\(ds=\\|\\mathbf R'(t)\\|\\,dt\\)"],
["Wire mass and center","\\(m=\\int_C\\delta\\,ds,\\ \\ \\bar x=\\tfrac1m\\int_Cx\\delta\\,ds\\)"],
["Segment P to Q","\\(\\mathbf R(t)=P+t(Q-P),\\ 0\\le t\\le1\\)"]],
examples:[
E("Example 16.2","Parametric curve in space",String.raw`<p>Evaluate \(\int_Cx\,dx-yz\,dy+e^z\,dz\), where \(C\): \(x=t^3,\ y=-t,\ z=t^2\), \(1\le t\le2\).</p>`,[String.raw`<p>\(dx=3t^2dt,\ dy=-dt,\ dz=2t\,dt\).</p>`,
String.raw`<p>Substitute: \(t^3(3t^2)-(-t)(t^2)(-1)+e^{t^2}(2t)=3t^5-t^3+2te^{t^2}\).</p>`,
String.raw`<p>\(\int_1^2(3t^5-t^3+2te^{t^2})dt=\Big[\tfrac{t^6}2-\tfrac{t^4}4+e^{t^2}\Big]_1^2=\big(32-4+e^4\big)-\big(\tfrac12-\tfrac14+e\big)\).</p>`],String.raw`\(\frac{111}{4}+e^4-e\)`),
E("Example 16.3","Along a segment",String.raw`<p>Evaluate \(\int_Cxyz\,dx-\cos(yz)\,dy+xz\,dz\), where \(C\) is the straight segment from \((1,1,1)\) to \((-2,1,3)\).</p>`,[String.raw`<p>Segment: \(x=1-3t,\ y=1,\ z=1+2t\), \(0\le t\le1\), so \(dx=-3dt,\ dy=0,\ dz=2dt\).</p>`,
String.raw`<p>The \(dy\) term vanishes. Integrand: \((1-3t)(1+2t)(-3)+(1-3t)(1+2t)(2)=-(1-3t)(1+2t)=-1+t+6t^2\).</p>`,
String.raw`<p>\(\int_0^1(-1+t+6t^2)dt=-1+\tfrac12+2=\tfrac32\).</p>`],String.raw`\(\frac32\)`),
E("Example 16.4","In the plane",String.raw`<p>Evaluate \(\int_Cxy\,dx-y\sin x\,dy\), where \(C\) is \(x=t^2,\ y=t\), \(-1\le t\le2\).</p>`,[String.raw`<p>\(dx=2t\,dt,\ dy=dt\). Integrand: \(t^2\cdot t\cdot2t-t\sin(t^2)=2t^4-t\sin(t^2)\).</p>`,
String.raw`<p>\(\int_{-1}^22t^4dt=\tfrac25(32+1)=\tfrac{66}5\). \(\int_{-1}^2t\sin(t^2)dt=\big[-\tfrac12\cos t^2\big]_{-1}^2=-\tfrac12(\cos4-\cos1)\).</p>`],String.raw`\(\frac{66}{5}+\frac12(\cos4-\cos1)\)`),
E("Example 16.5","A curve in two pieces",String.raw`<p>\(\int_Cdx+y^2dy\), where \(C\) is the quarter circle from \((1,0)\) to \((0,1)\) followed by the segment from \((0,1)\) to \((2,1)\).</p>`,
[String.raw`<p>\(C_1\): \(x=\cos t,\ y=\sin t\), \(0\le t\le\pi/2\). \(\int_{C_1}=\int_0^{\pi/2}(-\sin t+\sin^2t\cos t)dt=-1+\tfrac13=-\tfrac23\).</p>`,
String.raw`<p>\(C_2\): \(x=p,\ y=1\), \(0\le p\le2\), so \(dy=0\): \(\int_{C_2}=\int_0^2dp=2\).</p>`,
String.raw`<p>Add: \(-\tfrac23+2\).</p>`],
String.raw`\(\frac43\)`),
E("Example 16.6","Work",String.raw`<p>Work done by \(\mathbf F=x^2\mathbf i-zy\mathbf j+x\cos z\,\mathbf k\) along \(x=t^2,\ y=t,\ z=\pi t\), \(0\le t\le3\).</p>`,
[String.raw`<p>\(dx=2t\,dt,\ dy=dt,\ dz=\pi\,dt\). Integrand: \(t^4(2t)-(\pi t)(t)+t^2\cos(\pi t)\pi=2t^5-\pi t^2+\pi t^2\cos\pi t\).</p>`,
String.raw`<p>\(\int_0^32t^5dt=243\), \(\int_0^3\pi t^2dt=9\pi\).</p>`,
String.raw`<p>\(\int_0^3\pi t^2\cos(\pi t)dt\): integrate by parts twice. The antiderivative of \(t^2\cos\pi t\) is \(\frac{t^2\sin\pi t}{\pi}+\frac{2t\cos\pi t}{\pi^2}-\frac{2\sin\pi t}{\pi^3}\). At 3: \(\frac{6(-1)}{\pi^2}\); at 0: 0. Times \(\pi\): \(-\frac6\pi\).</p>`],
String.raw`\(243-9\pi-\frac6\pi\)`),
E("Example 16.7","Mass and center of mass of a wire",String.raw`<p>A wire lies along \(x=2\cos t,\ y=2\sin t,\ z=3\), \(0\le t\le\pi/2\), with density \(\delta=xy^2\). Find its mass and center of mass.</p>`,[String.raw`<p>\(ds=\sqrt{4\sin^2t+4\cos^2t}\,dt=2\,dt\).</p>`,
String.raw`<p>\(m=\int_0^{\pi/2}(2\cos t)(4\sin^2t)(2)dt=16\int_0^{\pi/2}\sin^2t\cos t\,dt=\tfrac{16}3\).</p>`,
String.raw`<p>\(\bar x=\tfrac3{16}\int_0^{\pi/2}(2\cos t)^2(2\sin t)^2(2)dt=6\int_0^{\pi/2}\cos^2t\sin^2t\,dt=6\cdot\tfrac{\pi}{16}=\tfrac{3\pi}8\).</p>`,
String.raw`<p>\(\bar y=6\int_0^{\pi/2}\sin^3t\cos t\,dt=\tfrac64=\tfrac32\). \(\bar z=3\) since the wire lies in \(z=3\).</p>`],String.raw`\(m=\frac{16}3\), center \(\big(\frac{3\pi}8,\frac32,3\big)\)`)],
problems:[E("Problem 1","Line integral",String.raw`<p>Evaluate \(\int_Cx\,dx-dy+z\,dz\), where \(C\) is \(x=y=t,\ z=t^3\), \(0\le t\le1\).</p>`,[String.raw`<p>\(dx=dy=dt,\ dz=3t^2dt\). Integrand: \(t-1+t^3\cdot3t^2=t-1+3t^5\).</p>`,String.raw`<p>\(\int_0^1(t-1+3t^5)dt=\tfrac12-1+\tfrac12=0\).</p>`],"\\(0\\)"),
E("Problem 2","Line integral",String.raw`<p>Evaluate \(\int_C-4x\,dx+y^2dy-yz\,dz\), where \(C\) is \(x=-t^2,\ y=0,\ z=-3t\), \(0\le t\le1\).</p>`,[String.raw`<p>\(y=0\) kills the last two terms. \(dx=-2t\,dt\): \(-4(-t^2)(-2t)=-8t^3\).</p>`,String.raw`<p>\(\int_0^1-8t^3dt=-2\).</p>`],"\\(-2\\)"),
E("Problem 3","Arc length",String.raw`<p>Evaluate \(\int_C(x+y)\,ds\), where \(C\) is \(x=y=t,\ z=t^2\), \(0\le t\le2\).</p>`,[String.raw`<p>\(ds=\sqrt{1+1+4t^2}\,dt=\sqrt{2+4t^2}\,dt=\sqrt2\sqrt{1+2t^2}\,dt\).</p>`,
String.raw`<p>\(\int_0^22t\sqrt2\sqrt{1+2t^2}\,dt\). Let \(w=1+2t^2\), \(dw=4t\,dt\): \(\tfrac{\sqrt2}2\int_1^9\sqrt w\,dw=\tfrac{\sqrt2}2\cdot\tfrac23(27-1)\).</p>`],String.raw`\(\frac{26\sqrt2}{3}\)`),
E("Problem 4","With respect to arc length",String.raw`<p>Evaluate \(\int_Cx^2z\,ds\), where \(C\) is the segment from \((0,1,1)\) to \((1,2,-1)\).</p>`,[String.raw`<p>\(x=t,\ y=1+t,\ z=1-2t\), \(0\le t\le1\). \(ds=\sqrt{1+1+4}\,dt=\sqrt6\,dt\).</p>`,
String.raw`<p>\(\sqrt6\int_0^1t^2(1-2t)dt=\sqrt6\big(\tfrac13-\tfrac12\big)=-\tfrac{\sqrt6}6\).</p>`],String.raw`\(-\frac{\sqrt6}{6}\)`),
E("Problem 5","Vector form",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\cos x\,\mathbf i-y\mathbf j+xz\mathbf k\) along \(\mathbf R=t\mathbf i-t^2\mathbf j+\mathbf k\), \(0\le t\le3\).</p>`,[String.raw`<p>\(\mathbf R'=\mathbf i-2t\mathbf j\). On \(C\): \(\mathbf F=\cos t\,\mathbf i+t^2\mathbf j+t\mathbf k\).</p>`,
String.raw`<p>\(\mathbf F\cdot\mathbf R'=\cos t-2t^3\). \(\int_0^3=\sin3-\tfrac{81}2\).</p>`],String.raw`\(\sin 3-\frac{81}{2}\)`),
E("Problem 6","With respect to arc length",String.raw`<p>Evaluate \(\int_C4xy\,ds\), where \(C\) is \(x=y=t,\ z=2t\), \(1\le t\le2\).</p>`,[String.raw`<p>\(ds=\sqrt{x'^2+y'^2+z'^2}\,dt=\sqrt{1+1+4}\,dt=\sqrt6\,dt\).</p>`, String.raw`<p>On \(C\), \(4xy=4t^2\). So the integral is \(\int_1^24t^2\sqrt6\,dt=4\sqrt6\cdot\frac{8-1}3\).</p>`],String.raw`\(\frac{28\sqrt6}{3}\)`),
E("Problem 7","Around a circle",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=x\mathbf i+y\mathbf j-z\mathbf k\), where \(C\) is the circle \(x^2+y^2=4,\ z=0\), traversed once counterclockwise.</p>`,[String.raw`<p>\(x=2\cos t,\ y=2\sin t\): integrand \(2\cos t(-2\sin t)+2\sin t(2\cos t)=0\).</p>`,
String.raw`<p>So the integral is 0. (Section 16.3 explains why: \(\mathbf F=\nabla\big(\tfrac12(x^2+y^2-z^2)\big)\) is conservative, and conservative fields integrate to 0 around closed curves.)</p>`],"\\(0\\)"),
E("Problem 8","Arc length on a parabola",String.raw`<p>Evaluate \(\int_Cyz\,ds\), where \(C\) is \(x=1,\ z=y^2\), \(0\le y\le2\).</p>`,[String.raw`<p>Use \(y\) as the parameter. \(ds=\sqrt{0+1+(2y)^2}\,dy=\sqrt{1+4y^2}\,dy\), and \(yz=y^3\).</p>`, String.raw`<p>\(\int_0^2y^3\sqrt{1+4y^2}\,dy\). Put \(w=1+4y^2\): \(y^2=\frac{w-1}4\), \(y\,dy=\frac{dw}8\), and \(w\) runs from 1 to 17.</p>`, String.raw`<p>\(\frac1{32}\int_1^{17}(w-1)\sqrt w\,dw=\frac1{32}\Big[\tfrac25w^{5/2}-\tfrac23w^{3/2}\Big]_1^{17}\).</p>`, String.raw`<p>At 17: \(\sqrt{17}\big(\tfrac{578}5-\tfrac{34}3\big)=\tfrac{1564\sqrt{17}}{15}\). At 1: \(\tfrac25-\tfrac23=-\tfrac4{15}\). So the integral is \(\frac{1564\sqrt{17}+4}{480}\).</p>`],String.raw`\(\frac{391\sqrt{17}+1}{120}\approx13.44\)`),
E("Problem 9","z as the parameter",String.raw`<p>Evaluate \(\int_C-xyz\,dz\), where \(C\) is \(x=1,\ y=\sqrt z\), \(4\le z\le9\).</p>`,[String.raw`<p>Use \(z\) as the parameter: integrand \(-1\cdot\sqrt z\cdot z=-z^{3/2}\).</p>`,
String.raw`<p>\(\int_4^9-z^{3/2}dz=-\tfrac25(243-32)\).</p>`],String.raw`\(-\frac{422}{5}\)`),
E("Problem 10","With respect to y",String.raw`<p>Evaluate \(\int_Cxz\,dy\), where \(C\) is \(x=y=t,\ z=-4t^2\), \(1\le t\le3\).</p>`,[String.raw`<p>\(dy=dt\) and \(xz=-4t^3\).</p>`, String.raw`<p>\(\int_1^3-4t^3\,dt=-\big[t^4\big]_1^3=-(81-1)\).</p>`],String.raw`\(-80\)`),
E("Problem 11","Work",String.raw`<p>Work done by \(\mathbf F=x^2\mathbf i-2yz\mathbf j+z\mathbf k\) along the segment from \((1,1,1)\) to \((4,4,4)\).</p>`,
[String.raw`<p>\(x=y=z=1+3t\), \(0\le t\le1\), \(dx=dy=dz=3dt\).</p>`,
String.raw`<p>Integrand: \(3\big[(1+3t)^2-2(1+3t)^2+(1+3t)\big]=3\big[(1+3t)-(1+3t)^2\big]\).</p>`,
String.raw`<p>With \(w=1+3t\), \(dw=3dt\): \(\int_1^4(w-w^2)dw=\tfrac{15}2-21\).</p>`],
String.raw`\(-\frac{27}{2}\)`),
E("Problem 12","Wire",String.raw`<p>Find the mass and center of mass of a straight wire from the origin to \((3,3,3)\) with density \(\delta=x+y+z\) g/cm.</p>`,[String.raw`<p>\(x=y=z=t\), \(0\le t\le3\), \(ds=\sqrt3\,dt\), \(\delta=3t\).</p>`,
String.raw`<p>\(m=\int_0^33t\sqrt3\,dt=\tfrac{27\sqrt3}2\) g.</p>`,
String.raw`<p>\(\bar x=\tfrac1m\int_0^3t\cdot3t\sqrt3\,dt=\dfrac{27\sqrt3}{27\sqrt3/2}=2\). By symmetry \(\bar y=\bar z=2\). (The center is pulled past the midpoint 1.5 toward the denser end.)</p>`],String.raw`\(m=\frac{27\sqrt3}{2}\) g, center \((2,2,2)\)`),
E("Problem 13","Concept",String.raw`<p>Show every Riemann integral \(\int_a^bf(x)\,dx\) is a line integral \(\int_C\mathbf F\cdot d\mathbf R\).</p>`,
[String.raw`<p>Take \(C\): \(x=t,\ y=0\), \(a\le t\le b\) (the \(x\)-axis segment) and \(\mathbf F=f(x)\mathbf i\).</p>`,
String.raw`<p>Then \(\int_C\mathbf F\cdot d\mathbf R=\int_a^bf(t)\cdot1\,dt=\int_a^bf(x)\,dx\).</p>`],
String.raw`\(\mathbf F=f(x)\mathbf i\) along the \(x\)-axis from \(a\) to \(b\).`)],
mistakes:[String.raw`Forgetting to replace \(dx,dy,dz\) by \(x'(t)dt\) and so on. Substituting only \(x,y,z\) gives nonsense.`,String.raw`Using \(ds\) when the problem has \(dx,dy,dz\), or the other way round. \(\int f\,ds\) is a scalar-against-length integral; \(\int\mathbf F\cdot d\mathbf R\) is a field-along-direction integral.`,String.raw`Parametrizing a piecewise curve with one formula. Use one parametrization per smooth piece.`],
check:[{q:String.raw`Reversing the direction of \(C\) changes which integral's sign?`,o:["∫ φ ds only","∫ F·dR only","both","neither"],a:1,why:String.raw`\(d\mathbf R\) flips direction; \(ds\) is always positive.`},
{q:String.raw`A field is perpendicular to \(C\) at every point. Then \(\int_C\mathbf F\cdot d\mathbf R\) is`,o:["positive","zero","negative","the length of C"],a:1,why:"F · R′ = 0 everywhere along the curve."},
{q:String.raw`A thin wire with density \(\delta(x,y,z)\) lies along \(C\). Its mass is`,o:["\\(\\int_C\\delta\\,ds\\)", "\\(\\int_C\\delta\\,dx\\)", "\\(\\int_C\\delta\\,d\\mathbf R\\)", "\\(\\delta\\) times the length of \\(C\\), always"],a:0,why:String.raw`Each small piece has length \(ds\) and mass \(\delta\,ds\). Integrating against \(dx\) would only measure how much the wire moves in \(x\), and \(\delta\) times the length works only for constant density.`}]
},
"16.2":{pages:"539–546",
idea:String.raw`<p>Green's theorem says that the circulation of a plane field around a closed curve equals the total "swirl" \(g_x-f_y\) inside it. Use it to swap a hard line integral for an easy double integral, or the other way round.</p>`,
body:String.raw`
<p>A closed curve is <b>positively oriented</b> when it runs counterclockwise: walking along it, the enclosed region is on your left. \(\oint\) means an integral around a closed curve.</p>
<div class="thm"><span class="lab">Theorem 16.1, Green's theorem</span>
<p>Let \(C\) be a simple closed positively oriented path, \(D\) the region it encloses together with \(C\), and \(f,g,f_y,g_x\) continuous on \(D\). Then
\[\oint_Cf\,dx+g\,dy=\iint_D\Big(\frac{\partial g}{\partial x}-\frac{\partial f}{\partial y}\Big)dA.\]</p></div>
<figure class="figure"><svg viewBox="0 0 320 170" role="img" aria-label="Region D with counterclockwise boundary C">
<path d="M60 120 C 40 60, 120 20, 190 40 S 300 90, 250 135 S 90 160, 60 120 Z" fill="var(--u)" fill-opacity=".14" stroke="var(--u)" stroke-width="2.2"/>
<path d="M243.8 49.8 L232 52 L238.1 62.3" fill="none" stroke="var(--u)" stroke-width="2.2"/>
<path d="M78 149.6 L90 150 L86.3 138.6" fill="none" stroke="var(--u)" stroke-width="2.2"/>
<text x="150" y="98" font-size="16" fill="var(--ink)">D</text><text x="262" y="60" font-size="14" fill="var(--u)">C</text>
<text x="10" y="18" font-size="12" fill="var(--ink-3)">counterclockwise: D stays on your left</text></svg></figure>
<p><b>Why it is true</b> (Problem 14). For a region that is vertically simple, \(\iint_D\frac{\partial f}{\partial y}dA=\int_a^b[f(x,p(x))-f(x,q(x))]dx\), and going counterclockwise along the bottom \(y=q(x)\) and back along the top \(y=p(x)\) gives exactly \(-\oint f\,dx\). The \(g\) half works the same way with horizontal strips.</p>
<h3>Three ways to use it</h3>
<ol class="steps-inline"><li><b>Replace an ugly line integral.</b> If \(g_x-f_y\) is simple, integrate it over \(D\) instead (Example 16.8).</li>
<li><b>Show a closed-curve integral is zero.</b> If \(g_x=f_y\) everywhere inside, the integral vanishes for every such curve (Example 16.9).</li>
<li><b>Compute area.</b> Choosing \(g_x-f_y=1\):
\[\text{area}(D)=\oint_Cx\,dy=-\oint_Cy\,dx=\tfrac12\oint_C(-y\,dx+x\,dy).\]</li></ol>
<h3>Holes and bad points: the extended Green's theorem</h3>
<p>If \(f,g\) (or their derivatives) blow up at points \(P_1,\dots,P_n\) inside \(C\), draw small circles \(K_j\) around them. Then
\[\oint_C=\sum_{j=1}^n\oint_{K_j}+\iint_{D^*}(g_x-f_y)\,dA,\]
with all curves counterclockwise and \(D^*\) the region between \(C\) and the little circles. When \(g_x-f_y=0\) in \(D^*\), the integral around \(C\) equals the integral around a tiny circle, which you can compute directly. That is how Example 16.10 shows the famous result below.</p>
<div class="key"><span class="lab">The vortex field</span>
<p>For \(\mathbf F=\dfrac{-y\,\mathbf i+x\,\mathbf j}{x^2+y^2}\): \(g_x=f_y\) away from the origin, yet
\[\oint_C\mathbf F\cdot d\mathbf R=\begin{cases}0&\text{origin outside }C\\ 2\pi&\text{origin inside }C\text{ (CCW)}\end{cases}\]</p></div>`,
formulas:[
["Green's theorem","\\(\\oint_Cf\\,dx+g\\,dy=\\iint_D(g_x-f_y)\\,dA\\)"],
["Area by a line integral","\\(A=\\oint_Cx\\,dy=-\\oint_Cy\\,dx=\\tfrac12\\oint_C(x\\,dy-y\\,dx)\\)"],
["Extended Green","\\(\\oint_C=\\sum_j\\oint_{K_j}+\\iint_{D^*}(g_x-f_y)\\,dA\\)"],
["Vortex","\\(\\oint\\frac{-y\\,dx+x\\,dy}{x^2+y^2}=2\\pi\\ \\text{around the origin, else }0\\)"]],
examples:[
E("Example 16.8","Green rescues an impossible integral",String.raw`<p>Work done by \(\mathbf F=(y-x^2e^x)\mathbf i+(\cos(2y^2)-x)\mathbf j\) counterclockwise around the rectangle with vertices \((0,1),(1,1),(1,3),(0,3)\).</p>`,
[String.raw`<p>Directly, \(\int\cos(2y^2)dy\) has no elementary antiderivative. Use Green.</p>`,
String.raw`<p>\(g_x-f_y=\partial_x(\cos2y^2-x)-\partial_y(y-x^2e^x)=-1-1=-2\).</p>`,
String.raw`<p>\(\iint_D-2\,dA=-2\cdot\text{area}=-2\cdot(1\times2)\).</p>`],"\\(-4\\)"),
E("Example 16.9","Zero for every closed path",String.raw`<p>Evaluate \(\oint_C2x\cos2y\,dx-2x^2\sin2y\,dy\) for every closed path \(C\).</p>`,
[String.raw`<p>\(g_x-f_y=-4x\sin2y-(-4x\sin2y)=0\) everywhere.</p>`,String.raw`<p>Green gives \(\iint_D0\,dA=0\) for every simple closed path.</p>`],"\\(0\\)"),
E("Example 16.10","The vortex",String.raw`<p>Evaluate \(\oint_C\dfrac{-y}{x^2+y^2}dx+\dfrac{x}{x^2+y^2}dy\) for every simple closed path \(C\) not through the origin.</p>`,
[String.raw`<p>\(f_y=g_x=\dfrac{y^2-x^2}{(x^2+y^2)^2}\), so \(g_x-f_y=0\) wherever the field is defined.</p>`,
String.raw`<p>Case 1, origin outside \(C\): Green applies on all of \(D\), integral \(=0\).</p>`,
String.raw`<p>Case 2, origin inside: put a small circle \(K\) of radius \(r\) around it. The extended theorem gives \(\oint_C=\oint_K+\iint_{D^*}0\,dA=\oint_K\).</p>`,
String.raw`<p>On \(K\): \(x=r\cos\theta,\ y=r\sin\theta\). Integrand \(\frac{-r\sin\theta}{r^2}(-r\sin\theta)+\frac{r\cos\theta}{r^2}(r\cos\theta)=1\). So \(\oint_K=\int_0^{2\pi}d\theta=2\pi\).</p>`],
String.raw`\(0\) if \(C\) misses the origin's inside, \(2\pi\) if \(C\) encloses it`)],
problems:[E("Problem 1","Work around a triangle",String.raw`<p>Work done by \(\mathbf F=xy\mathbf i+x\mathbf j\) once counterclockwise around the triangle \((0,0),(4,0),(1,6)\).</p>`,[String.raw`<p>\(g_x-f_y=1-x\).</p>`,
String.raw`<p>Use horizontal strips: the left edge (from \((0,0)\) to \((1,6)\)) is \(x=y/6\), the right edge (from \((4,0)\) to \((1,6)\)) is \(x=4-y/2\).</p>`,
String.raw`<p>\(\int_0^6\int_{y/6}^{4-y/2}(1-x)\,dx\,dy\). The area is \(\tfrac12\cdot4\cdot6=12\) and the centroid has \(\bar x=\tfrac{0+4+1}3=\tfrac53\), so \(\iint(1-x)dA=12-12\cdot\tfrac53\).</p>`],"\\(-8\\)",String.raw`\(\iint_Dx\,dA=\bar x\cdot\text{area}\), and the centroid of a triangle is the average of its vertices.`),
E("Problem 2","Work around a circle",String.raw`<p>Work done by \(\mathbf F=(e^x-y+x\cosh x)\mathbf i+(y^{3/2}+x)\mathbf j\) once counterclockwise around the circle of radius 6 about the origin.</p>`,[String.raw`<p>\(g_x-f_y=1-(-1)=2\). All the messy parts depend on the wrong variable and drop out.</p>`,String.raw`<p>\(2\cdot\pi6^2\).</p>`],"\\(72\\pi\\)"),
E("Problem 3","Green on a rectangle",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=(-\cosh(4x^4)+xy)\mathbf i+(e^{-y}+x)\mathbf j\), counterclockwise around the rectangle with vertices \((1,1),(1,7),(3,1),(3,7)\).</p>`,[String.raw`<p>\(g_x-f_y=1-x\).</p>`,String.raw`<p>\(\int_1^7\int_1^3(1-x)\,dx\,dy=6\cdot\big[x-\tfrac{x^2}2\big]_1^3=6(-\tfrac32-\tfrac12)\).</p>`],"\\(-12\\)"),
E("Problem 4","Green on a disk",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=2y\mathbf i-x\mathbf j\), where \(C\) is the circle of radius 4 about \((1,3)\), counterclockwise.</p>`,[String.raw`<b>Green's theorem.</b> \(\oint_Cf\,dx+g\,dy=\iint_D(g_x-f_y)\,dA\). Here \(f=2y\), \(g=-x\).`,String.raw`<b>Integrand.</b> \(g_x-f_y=-1-2=-3\), a constant.`,String.raw`<b>Constant times area.</b> The disk has area \(16\pi\); where its centre is does not matter. \(-3\cdot16\pi\).`],"\\(-48\\pi\\)"),
E("Problem 5","Green on a triangle",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=x^2\mathbf i-2xy\mathbf j\), counterclockwise around the triangle \((1,1),(4,1),(2,6)\).</p>`,[String.raw`<p>\(g_x-f_y=-2y-0=-2y\).</p>`,
String.raw`<p>\(\iint_D-2y\,dA=-2\bar y\cdot\text{area}\). Area: base 3, height 5, so \(\tfrac{15}2\). Centroid \(\bar y=\tfrac{1+1+6}3=\tfrac83\).</p>`,
String.raw`<p>\(-2\cdot\tfrac83\cdot\tfrac{15}2=-40\).</p>`],"\\(-40\\)"),
E("Problem 6","Green on an ellipse",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=(x+y)\mathbf i+(x-y)\mathbf j\) around the ellipse \(x^2+4y^2=1\), counterclockwise.</p>`,[String.raw`<b>Green's theorem</b> with \(f=x+y\), \(g=x-y\).`,String.raw`<b>Integrand.</b> \(g_x-f_y=1-1=0\), so the integral is 0 for any closed path. (In fact \(\mathbf F=\nabla(\tfrac12x^2+xy-\tfrac12y^2)\) is conservative.)`],"\\(0\\)"),
E("Problem 7","Green on a disk",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=8xy^2\mathbf j\), where \(C\) is the circle of radius 4 about the origin, counterclockwise.</p>`,[String.raw`<b>Green's theorem</b> with \(f=0\), \(g=8xy^2\): \(g_x-f_y=8y^2\).`,String.raw`<b>Polar coordinates</b> suit the disk: \(\int_0^{2\pi}\!\int_0^48r^2\sin^2\theta\,r\,dr\,d\theta\).`,String.raw`<b>Evaluate.</b> \(\int_0^{2\pi}\sin^2\theta\,d\theta=\pi\) and \(\int_0^4r^3dr=64\): \(8\cdot\pi\cdot64\).`],"\\(512\\pi\\)"),
E("Problem 8","Any square",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=(x^2-y)\mathbf i+(\cos2y-e^{3y}+4x)\mathbf j\), where \(C\) is any square with side 5, counterclockwise.</p>`,[String.raw`<b>Green's theorem.</b> \(g_x=4\) (the \(y\)-only terms drop out) and \(f_y=-1\), so \(g_x-f_y=5\).`,String.raw`<b>Constant times area.</b> \(5\times25\), wherever the square sits.`],"\\(125\\)"),
E("Problem 9","Any closed path",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=e^x\cos y\,\mathbf i-e^x\sin y\,\mathbf j\) around any simple closed path.</p>`,[String.raw`<b>Green's theorem.</b> \(g_x=-e^x\sin y\) and \(f_y=-e^x\sin y\), so \(g_x-f_y=0\).`,String.raw`<b>So 0 around every closed path.</b> Here \(\mathbf F=\nabla(e^x\cos y)\).`],"\\(0\\)"),
E("Problem 10","Quarter disk",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=x^2y\mathbf i-xy^2\mathbf j\), where \(C\) is the boundary of the quarter disk \(x^2+y^2\le4,\ x\ge0,\ y\ge0\), counterclockwise.</p>`,[String.raw`<p>\(g_x-f_y=-y^2-x^2=-r^2\).</p>`,String.raw`<p>\(\int_0^{\pi/2}\int_0^2-r^3\,dr\,d\theta=-\tfrac\pi2\cdot4\).</p>`],"\\(-2\\pi\\)"),
E("Problem 11","Green on a triangle",String.raw`<p>Use Green's theorem to evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=xy\mathbf i+(xy^2-e^{\cos y})\mathbf j\), counterclockwise around the triangle \((0,0),(3,0),(0,5)\).</p>`,[String.raw`<p>\(g_x-f_y=y^2-x\).</p>`,
String.raw`<p>\(\int_0^3\int_0^{5-5x/3}(y^2-x)\,dy\,dx=\int_0^3\Big[\tfrac13\big(5-\tfrac{5x}3\big)^3-x\big(5-\tfrac{5x}3\big)\Big]dx\).</p>`,
String.raw`<p>First part: with \(w=5-5x/3\), \(dx=-\tfrac35dw\): \(\tfrac13\cdot\tfrac35\int_0^5w^3dw=\tfrac15\cdot\tfrac{625}4=\tfrac{125}4\). Second: \(\int_0^3(5x-\tfrac53x^2)dx=\tfrac{45}2-15=\tfrac{15}2\).</p>`],String.raw`\(\frac{125}{4}-\frac{15}{2}=\frac{95}{4}\)`),
E("Problem 12","Area formulas",String.raw`<p>Show \(\text{area}(D)=\oint_C-y\,dx=\oint_Cx\,dy=\tfrac12\oint_C-y\,dx+x\,dy\).</p>`,
[String.raw`<p>Green with \(f=-y,g=0\): \(g_x-f_y=1\), so \(\oint-y\,dx=\iint1\,dA\).</p>`,
String.raw`<p>With \(f=0,g=x\): \(g_x-f_y=1\) again.</p>`,String.raw`<p>Average the two for the third form. Example: the ellipse \(x=a\cos t,y=b\sin t\) gives \(\tfrac12\int_0^{2\pi}ab\,dt=\pi ab\).</p>`],
String.raw`Each integrand has \(g_x-f_y=1\).`),
E("Problem 13","Green's theorem and the Laplacian",String.raw`<p>\(u(x,y)\) has continuous second partials on and inside a simple closed path \(C\) bounding \(D\). Show \(\oint_C-\dfrac{\partial u}{\partial y}dx+\dfrac{\partial u}{\partial x}dy=\iint_D\Big(\dfrac{\partial^2u}{\partial x^2}+\dfrac{\partial^2u}{\partial y^2}\Big)dA\).</p>`,[String.raw`<p>Apply Green's theorem with \(f=-u_y\) and \(g=u_x\).</p>`, String.raw`<p>\(g_x-f_y=u_{xx}-(-u_{yy})=u_{xx}+u_{yy}\).</p>`, String.raw`<p>So the line integral equals \(\iint_D\nabla^2u\,dA\). In particular, if \(u\) is harmonic the line integral is 0, which is why harmonic functions come up again in Chapter 7.</p>`],String.raw`Green with \(f=-u_y,\ g=u_x\) gives \(g_x-f_y=\nabla^2u\).`),
E("Problem 14","Proof of a special case of Green",String.raw`<p>Suppose \(D\) is both \(\{q(x)\le y\le p(x),\ a\le x\le b\}\) and \(\{\alpha(y)\le x\le\beta(y),\ c\le y\le d\}\). Prove Green's theorem for \(D\).</p>`,[String.raw`<b>The \(g\) part.</b> Use the second description. \(\iint_D\frac{\partial g}{\partial x}dA=\int_c^d\int_{\alpha(y)}^{\beta(y)}g_x\,dx\,dy=\int_c^d\big[g(\beta(y),y)-g(\alpha(y),y)\big]dy\).`, String.raw`<p>Counterclockwise, the right edge \(x=\beta(y)\) is traversed with \(y\) going up and the left edge \(x=\alpha(y)\) with \(y\) going down. So the last integral is exactly \(\oint_Cg\,dy\).</p>`, String.raw`<b>The \(f\) part.</b> Use the first description. \(\iint_D\frac{\partial f}{\partial y}dA=\int_a^b\big[f(x,p(x))-f(x,q(x))\big]dx\). Counterclockwise, the bottom \(y=q(x)\) is traversed left to right and the top right to left, so \(\oint_Cf\,dx=\int_a^b\big[f(x,q(x))-f(x,p(x))\big]dx=-\iint_Df_y\,dA\).`, String.raw`<p>Add the two: \(\oint_Cf\,dx+g\,dy=\iint_D(g_x-f_y)\,dA\).</p>`],String.raw`\(\oint_Cg\,dy=\iint_Dg_x\,dA\) and \(\oint_Cf\,dx=-\iint_Df_y\,dA\); add them.`),
E("Problem 15","Vortex plus extra terms",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\Big(\dfrac{-y}{x^2+y^2}+x^2\Big)\mathbf i+\Big(\dfrac{x}{x^2+y^2}-2y\Big)\mathbf j\), where \(C\) is any simple closed curve not through the origin, counterclockwise.</p>`,[String.raw`<p>Split \(\mathbf F\) = vortex + \((x^2\mathbf i-2y\mathbf j)\). The second part is \(\nabla(\tfrac{x^3}3-y^2)\), so it contributes 0 around any closed curve.</p>`,
String.raw`<p>The vortex part gives \(0\) or \(2\pi\) (Example 16.10).</p>`],String.raw`\(0\) if \(C\) does not enclose the origin, \(2\pi\) if it does`),
E("Problem 16","Vortex plus a gradient",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\Big(\dfrac{-y}{x^2+y^2}+3x\Big)\mathbf i+\Big(\dfrac{x}{x^2+y^2}-y\Big)\mathbf j\), where \(C\) is any simple closed curve not through the origin, counterclockwise.</p>`,[String.raw`<p>Split \(\mathbf F\) into the vortex \(\frac{-y\mathbf i+x\mathbf j}{x^2+y^2}\) plus \(3x\mathbf i-y\mathbf j\).</p>`, String.raw`<p>\(3x\mathbf i-y\mathbf j=\nabla\big(\tfrac32x^2-\tfrac12y^2\big)\) is a gradient on the whole plane, so its integral around any closed curve is 0.</p>`, String.raw`<p>The vortex gives 0 if \(C\) does not enclose the origin and \(2\pi\) if it does (Example 16.10).</p>`],String.raw`\(0\) if \(C\) does not enclose the origin, \(2\pi\) if it does`),
E("Problem 17","Curve around the origin",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\Big(\dfrac{x}{\sqrt{x^2+y^2}}+2x\Big)\mathbf i+\Big(\dfrac{y}{\sqrt{x^2+y^2}}-3y^2\Big)\mathbf j\), where \(C\) is any simple closed curve not through the origin.</p>`,[String.raw`<p>\(\mathbf F=\nabla\big(\sqrt{x^2+y^2}+x^2-y^3\big)\), a gradient on the whole punctured plane.</p>`,
String.raw`<p>A gradient integrates to 0 around every closed curve, even one around the origin. Check: \(g_x-f_y=0\) and the potential is single-valued (unlike \(\arctan(y/x)\) for the vortex).</p>`],"\\(0\\) for every such \\(C\\)"),
E("Problem 18","Inverse-square field",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\dfrac{x\mathbf i+y\mathbf j}{(x^2+y^2)^{3/2}}\), where \(C\) is any simple closed curve not through the origin.</p>`,[String.raw`<p>\(\mathbf F=\nabla\Big(-\dfrac1{\sqrt{x^2+y^2}}\Big)\), single-valued away from the origin.</p>`,String.raw`<p>So the integral is 0 around every closed curve that avoids the origin.</p>`],"\\(0\\)"),
E("Problem 19","A gradient with a hole",String.raw`<p>Evaluate \(\oint_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\dfrac{x}{x^2+y^2}\mathbf i+\dfrac{y}{x^2+y^2}\mathbf j\), where \(C\) is any simple closed curve not through the origin.</p>`,[String.raw`<p>This is not the vortex. It is \(\nabla\big(\tfrac12\ln(x^2+y^2)\big)\), a gradient everywhere except the origin, and \(\tfrac12\ln(x^2+y^2)\) is single valued there.</p>`, String.raw`<p>The integral of a gradient around a closed curve is the change in the potential, which is 0, whether or not \(C\) goes around the origin.</p>`],String.raw`\(0\) for every such \(C\)`)],
mistakes:[String.raw`Using Green on a clockwise curve without changing the sign.`,String.raw`Applying Green when the field blows up inside the curve. Check for points like the origin first; if there is one, use the extended theorem.`,String.raw`Writing \(f_x-g_y\) or \(f_y-g_x\). It is "derivative of the \(dy\) coefficient with respect to \(x\), minus derivative of the \(dx\) coefficient with respect to \(y\)".`],
check:[{q:String.raw`\(\oint_C x\,dy\) around a counterclockwise circle of radius 3 equals`,o:["0","3π","9π","6π"],a:2,why:"It is the enclosed area."},
{q:String.raw`\(g_x=f_y\) everywhere except at the origin, and \(C\) encloses the origin. The integral`,o:["must be 0","must be 2π","equals the integral around any small circle about the origin","cannot be computed"],a:2,why:"The extended Green's theorem with zero integrand in between."},
{q:String.raw`For \(\mathbf F=f\mathbf i+g\mathbf j\), \(\oint_C\mathbf F\cdot d\mathbf R\) counterclockwise equals`,o:[String.raw`\(\iint_D(f_x+g_y)\,dA\)`,String.raw`\(\iint_D(g_x-f_y)\,dA\)`,String.raw`\(\iint_D(f_y-g_x)\,dA\)`,String.raw`\(\iint_D(f_x-g_y)\,dA\)`],a:1,why:String.raw`Green's theorem: the circulation is the integral of the curl's \(\mathbf k\)-component \(g_x-f_y\). The first option is the flux form, which goes with \(\oint\mathbf F\cdot\mathbf n\,ds\).`}]
},
"16.3":{pages:"546–557",
idea:String.raw`<p>If a field is a gradient, \(\mathbf F=\nabla\varphi\), then its line integral depends only on the endpoints: it is \(\varphi(\text{end})-\varphi(\text{start})\). Such fields are called conservative. The quick test is: curl zero (in 2D, \(g_x=f_y\)), on a region with no holes.</p>`,
body:String.raw`
<div class="def"><span class="lab">Conservative field and potential</span>
<p>\(\mathbf F\) is <b>conservative</b> on \(D\) if \(\mathbf F=\nabla\varphi\) for some scalar \(\varphi\), called a <b>potential</b>. (\(\varphi+c\) is also one.)</p></div>
<div class="thm"><span class="lab">Theorem 16.2, fundamental theorem for line integrals</span>
<p>If \(\mathbf F=\nabla\varphi\) on \(D\) and \(C\) runs from \(P_0\) to \(P_1\) in \(D\), then \[\int_C\mathbf F\cdot d\mathbf R=\varphi(P_1)-\varphi(P_0).\]</p>
<p>Proof in one line: \(\nabla\varphi\cdot\mathbf R'(t)=\frac{d}{dt}\varphi(\mathbf R(t))\), then integrate.</p></div>
<p>Consequences (Corollary 16.1, Theorems 16.3 and 16.4): for a conservative field, the integral is <b>independent of path</b>, and \(\oint_C\mathbf F\cdot d\mathbf R=0\) for every closed path. Independence of path and "zero around every closed path" are equivalent.</p>
<h3>Finding a potential (Example 16.11)</h3>
<ol class="steps-inline"><li>Integrate \(\varphi_x=f\) with respect to \(x\): \(\varphi=\int f\,dx+k(y,z)\). The "constant" may depend on the other variables.</li>
<li>Differentiate in \(y\), set equal to \(g\), solve for \(\partial k/\partial y\), integrate: \(k=\dots+c(z)\).</li>
<li>Differentiate in \(z\), set equal to \(h\), solve for \(c'(z)\).</li>
<li>If at any step the leftover depends on a variable it should not (like \(k'(y)=e^x-x\) in Example 16.12), there is no potential.</li></ol>
<h3>Testing without integrating</h3>
<p class="lead">Before hunting for a potential, check whether one exists. A quick derivative test answers that, provided the domain has no holes.</p>
<div class="thm"><span class="lab">Theorems 16.5 to 16.7</span>
<p><b>Plane:</b> on a simply connected domain, \(f\mathbf i+g\mathbf j\) is conservative if and only if \(\dfrac{\partial g}{\partial x}=\dfrac{\partial f}{\partial y}\).</p>
<p><b>Space:</b> on a simply connected domain, \(\mathbf F\) is conservative if and only if \(\nabla\times\mathbf F=\mathbf O\) (the irrotational fields).</p></div>
<p>The words matter:</p>
<ul><li>A <b>domain</b> is open (every point has a small disk around it inside the set) and connected (any two points can be joined by a path inside it).</li>
<li><b>Simply connected</b> means every closed curve in it can be shrunk to a point without leaving it. In the plane: no holes. The punctured plane is not simply connected. In space, the region between two spheres <i>is</i> simply connected, but space with the \(z\)-axis (or a solid cylinder) removed is not.</li></ul>
<div class="warn"><span class="lab">The vortex again (Example 16.13)</span>
<p>\(\mathbf F=\frac{-y\mathbf i+x\mathbf j}{x^2+y^2}\) passes the test \(g_x=f_y\), but the punctured plane has a hole. Integrating over the upper and lower halves of the unit circle from \((1,0)\) to \((-1,0)\) gives \(\pi\) and \(-\pi\): not independent of path. On a hole-free piece like the right half plane it is conservative, with potential \(\arctan(y/x)\) (the polar angle).</p></div>
<div class="w" data-w="vfield" data-o='{"f":"vortex","only":["vortex","rot","saddle"],"title":"Zero curl but not conservative on the punctured plane"}'></div>
<h3>Energy conservation (Problem 21)</h3>
<p>Newton: \(\mathbf F=m\mathbf R''\). If \(\mathbf F=\nabla\varphi\), then \(\frac{d}{dt}\big(\tfrac m2\|\mathbf R'\|^2\big)=m\mathbf R''\cdot\mathbf R'=\nabla\varphi\cdot\mathbf R'=\frac{d}{dt}\varphi(\mathbf R)\). So \(\tfrac m2\|\mathbf R'\|^2-\varphi\) (kinetic plus potential energy, with potential energy \(-\varphi\)) is constant.</p>`,
formulas:[
["Fundamental theorem","\\(\\int_C\\nabla\\varphi\\cdot d\\mathbf R=\\varphi(P_1)-\\varphi(P_0)\\)"],
["Test in the plane","\\(g_x=f_y\\) on a simply connected domain"],
["Test in space","\\(\\nabla\\times\\mathbf F=\\mathbf O\\) on a simply connected domain"],
["Closed paths","\\(\\mathbf F\\) conservative \\(\\Leftrightarrow\\oint\\mathbf F\\cdot d\\mathbf R=0\\) for all closed \\(C\\) \\(\\Leftrightarrow\\) path independence"]],
examples:[
E("Example 16.11","Building a potential",String.raw`<p>\(\mathbf F=3x^2yz^2\mathbf i+(x^3z^2+e^z)\mathbf j+(2x^3yz+ye^z)\mathbf k\). Find a potential and evaluate \(\int_C\mathbf F\cdot d\mathbf R\) on any path from \((0,0,0)\) to \((-1,3,-2)\).</p>`,
[String.raw`<p>\(\varphi=\int3x^2yz^2\,dx=x^3yz^2+k(y,z)\).</p>`,
String.raw`<p>\(\varphi_y=x^3z^2+k_y\) must equal \(x^3z^2+e^z\), so \(k_y=e^z\) and \(k=ye^z+c(z)\).</p>`,
String.raw`<p>\(\varphi_z=2x^3yz+ye^z+c'(z)\) must equal \(2x^3yz+ye^z\), so \(c'=0\). Take \(\varphi=x^3yz^2+ye^z\).</p>`,
String.raw`<p>\(\varphi(-1,3,-2)-\varphi(0,0,0)=(-1)(3)(4)+3e^{-2}-0\).</p>`],
String.raw`\(\varphi=x^3yz^2+ye^z\); integral \(=-12+3e^{-2}\)`),
E("Example 16.12","No potential exists",String.raw`<p>Is \(\mathbf F=y\mathbf i+e^x\mathbf j\) conservative?</p>`,
[String.raw`<p>Try: \(\varphi=\int y\,dx=xy+k(y)\). Then \(\varphi_y=x+k'(y)=e^x\) needs \(k'(y)=e^x-x\), impossible for a function of \(y\) alone.</p>`,
String.raw`<p>Faster: \(g_x=e^x\neq1=f_y\). The test fails on every rectangle.</p>`],"Not conservative"),
E("Example 16.13","Path dependence for the vortex",String.raw`<p>For \(\mathbf F=\frac{-y\mathbf i+x\mathbf j}{x^2+y^2}\), integrate from \((1,0)\) to \((-1,0)\) along the upper unit semicircle \(C_1\) and the lower one \(C_2\).</p>`,
[String.raw`<p>\(C_1\): \(x=\cos\theta,\ y=\sin\theta\), \(0\le\theta\le\pi\). Integrand \(\sin^2\theta+\cos^2\theta=1\), so \(\int_{C_1}=\pi\).</p>`,
String.raw`<p>\(C_2\): \(x=\cos\theta,\ y=-\sin\theta\). Integrand \(-\sin^2\theta-\cos^2\theta=-1\), so \(\int_{C_2}=-\pi\).</p>`,
String.raw`<p>Different values for the same endpoints, so not independent of path, and around the full circle \(\pi-(-\pi)=2\pi\neq0\). The hole at the origin is why.</p>`],
String.raw`\(\pi\) and \(-\pi\)`)],
problems:[E("Problem 1","Conservative?",String.raw`<p>Is \(\mathbf F=y^3\mathbf i+(3xy^2-4)\mathbf j\) conservative?</p>`,[String.raw`<p>\(f_y=3y^2\), \(g_x=3y^2\). Equal on the whole plane (simply connected), so yes.</p>`,String.raw`<p>Potential: \(\varphi=xy^3+k(y)\), \(\varphi_y=3xy^2+k'=3xy^2-4\Rightarrow k=-4y\).</p>`],String.raw`Yes, \(\varphi=xy^3-4y\)`),
E("Problem 2","Conservative?",String.raw`<p>Is \(\mathbf F=(6y+ye^{xy})\mathbf i+(6x+xe^{xy})\mathbf j\) conservative? If so, find a potential function.</p>`,[String.raw`<p>\(f_y=6+e^{xy}+xye^{xy}=g_x\). Yes.</p>`,String.raw`<p>\(\varphi=6xy+e^{xy}\) (check both partials).</p>`],String.raw`Yes, \(\varphi=6xy+e^{xy}\)`),
E("Problem 3","Conservative?",String.raw`<p>Is \(\mathbf F=16x\mathbf i+(2-y^2)\mathbf j\) conservative? If so, find a potential function.</p>`,[String.raw`<p>\(f=16x\), \(g=2-y^2\). \(f_y=0=g_x\), and the plane has no holes, so yes.</p>`, String.raw`<p>\(\varphi_x=16x\Rightarrow\varphi=8x^2+h(y)\). Then \(\varphi_y=h'(y)=2-y^2\), so \(h=2y-\tfrac13y^3\).</p>`],String.raw`Yes, \(\varphi=8x^2+2y-\frac13y^3\)`),
E("Problem 4","Conservative?",String.raw`<p>Is \(\mathbf F=2xy\cos(x^2)\mathbf i+\sin(x^2)\mathbf j\) conservative? If so, find a potential function.</p>`,[String.raw`<p>\(f_y=2x\cos(x^2)\) and \(g_x=2x\cos(x^2)\). Equal, on the whole plane, so yes.</p>`, String.raw`<p>\(\varphi_y=\sin(x^2)\Rightarrow\varphi=y\sin(x^2)+h(x)\). Then \(\varphi_x=2xy\cos(x^2)+h'(x)\), so \(h'=0\).</p>`],String.raw`Yes, \(\varphi=y\sin(x^2)\)`),
E("Problem 5","Watch the region",String.raw`<p>Is \(\mathbf F=\dfrac{2x}{x^2+y^2}\mathbf i+\dfrac{2y}{x^2+y^2}\mathbf j\) conservative on the plane with the origin removed? If so, find a potential function.</p>`,[String.raw`<p>\(g_x=f_y=\dfrac{-4xy}{(x^2+y^2)^2}\), but the region has a hole, so the test alone is not enough.</p>`,
String.raw`<p>Look for a potential directly: \(\varphi=\ln(x^2+y^2)\) has exactly these partials and is defined on the whole punctured plane.</p>`],String.raw`Yes, \(\varphi=\ln(x^2+y^2)\). Contrast with the vortex, whose would-be potential (the angle) is not single-valued.`),
E("Problem 6","Conservative in 3D?",String.raw`<p>Is \(\mathbf F=2x\mathbf i-2y\mathbf j+2z\mathbf k\) conservative? If so, find a potential function.</p>`,[String.raw`<p>Each component depends only on its own variable, so \(\nabla\times\mathbf F=\mathbf O\). All of space has no holes, so yes.</p>`, String.raw`<p>Integrate each piece: \(\varphi=x^2-y^2+z^2\).</p>`],String.raw`Yes, \(\varphi=x^2-y^2+z^2\)`),
E("Problem 7","Conservative in 3D?",String.raw`<p>Is \(\mathbf F=\mathbf i-2\mathbf j+\mathbf k\) conservative? If so, find a potential function.</p>`,[String.raw`<p>A constant field has every partial derivative 0, so its curl is \(\mathbf O\).</p>`, String.raw`<p>\(\varphi=x-2y+z\). Then \(\int_C\mathbf F\cdot d\mathbf R\) is just \(\mathbf F\) dotted with the displacement from start to end.</p>`],String.raw`Yes, \(\varphi=x-2y+z\)`),
E("Problem 8","Conservative in 3D?",String.raw`<p>Is \(\mathbf F=yz\cos x\,\mathbf i+(z\sin x+1)\mathbf j+y\sin x\,\mathbf k\) conservative? If so, find a potential function.</p>`,[String.raw`<p>Curl: \(\mathbf i\): \(\sin x-\sin x=0\). \(\mathbf j\): \(y\cos x-y\cos x=0\). \(\mathbf k\): \(z\cos x-z\cos x=0\). All of space is simply connected, so yes.</p>`,
String.raw`<p>\(\varphi=yz\sin x+k(y,z)\); \(\varphi_y=z\sin x+k_y=z\sin x+1\Rightarrow k=y+c(z)\); \(\varphi_z=y\sin x+c'=y\sin x\Rightarrow c'=0\).</p>`],String.raw`Yes, \(\varphi=yz\sin x+y\)`),
E("Problem 9","Conservative in 3D?",String.raw`<p>Is \(\mathbf F=(x^2-2)\mathbf i+xyz\mathbf j-yz^2\mathbf k\) conservative? If so, find a potential function.</p>`,[String.raw`<b>Test first.</b> On all of space, \(\mathbf F\) is conservative exactly when \(\nabla\times\mathbf F=\mathbf O\). One nonzero component is enough to say no.`,String.raw`<b>\(\mathbf i\)-component.</b> \(h_y-g_z=\partial_y(-yz^2)-\partial_z(xyz)=-z^2-xy\), which is not 0. So there is no potential.`],"Not conservative"),
E("Problem 10","Conservative in 3D?",String.raw`<p>Is \(\mathbf F=e^{xyz}(1+xyz)\mathbf i+x^2z\mathbf j+x^2y\mathbf k\) conservative? If so, find a potential function.</p>`,[String.raw`<p>Test one pair of cross partials. \(g_x=\frac{\partial}{\partial x}(x^2z)=2xz\).</p>`, String.raw`<p>\(f_y=\frac{\partial}{\partial y}\big[e^{xyz}(1+xyz)\big]=xz\,e^{xyz}(1+xyz)+xz\,e^{xyz}=xz\,e^{xyz}(2+xyz)\).</p>`, String.raw`<p>These are not equal: at \((1,1,1)\), \(g_x=2\) but \(f_y=3e\). One unequal pair is enough: the curl is not \(\mathbf O\).</p>`, String.raw`<p>Note the trap: \(f\) looks like \(\frac{\partial}{\partial x}(xe^{xyz})\), but then \(g\) would have to be \(x^2ze^{xyz}\), not \(x^2z\).</p>`],String.raw`Not conservative`),
E("Problem 11","Using a potential",String.raw`<p>\(\mathbf F=3x^2(y^2-4y)\mathbf i+(2x^3y-4x^3)\mathbf j\). Find a potential and \(\int_Q^P\mathbf F\cdot d\mathbf R\) from \((-1,1)\) to \((2,3)\).</p>`,[String.raw`<p>\(\varphi=x^3(y^2-4y)\). Check: \(\varphi_y=x^3(2y-4)\). ✓</p>`,
String.raw`<p>\(\varphi(2,3)-\varphi(-1,1)=8(9-12)-(-1)(1-4)=-24-3\).</p>`],"\\(-27\\)"),
E("Problem 12","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=e^x\cos y\,\mathbf i-e^x\sin y\,\mathbf j\) along any path from \((0,0)\) to \((2,\pi/4)\).</p>`,[String.raw`<p>\(\varphi=e^x\cos y\).</p>`,String.raw`<p>\(e^2\cos\frac\pi4-1\).</p>`],String.raw`\(\frac{\sqrt2}{2}e^2-1\)`),
E("Problem 13","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=2xy\mathbf i+(x^2-1/y)\mathbf j\) along any path from \((1,3)\) to \((2,2)\) in the upper half-plane.</p>`,[String.raw`<p>\(\varphi=x^2y-\ln y\) (on \(y>0\), where both points lie).</p>`,String.raw`<p>\((8-\ln2)-(3-\ln3)=5+\ln\tfrac32\).</p>`],String.raw`\(5+\ln\frac32\)`),
E("Problem 14","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\mathbf i+(6y+\sin y)\mathbf j\) along any path from \((0,0)\) to \((1,3)\).</p>`,[String.raw`<p>\(f_y=0=g_x\), so the field is conservative. \(\varphi=x+3y^2-\cos y\).</p>`, String.raw`<p>\(\varphi(1,3)-\varphi(0,0)=(1+27-\cos3)-(0+0-1)\).</p>`],String.raw`\(29-\cos3\approx29.99\)`),
E("Problem 15","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=(3x^2y^2-6y^3)\mathbf i+(2x^3y-18xy^2)\mathbf j\) along any path from \((0,0)\) to \((1,1)\).</p>`,[String.raw`<p>\(\varphi=x^3y^2-6xy^3\). Check \(\varphi_y=2x^3y-18xy^2\). ✓</p>`,String.raw`<p>\(\varphi(1,1)=1-6\).</p>`],"\\(-5\\)"),
E("Problem 17","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=\mathbf i-9y^2z\,\mathbf j-3y^3\mathbf k\) along any path from \((1,1,1)\) to \((0,3,5)\).</p>`,[String.raw`<p>\(\varphi=x-3y^3z\).</p>`,String.raw`<p>\((0-405)-(1-3)=-403\).</p>`],"\\(-403\\)"),
E("Problem 18","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=-8y^2\mathbf i-(16xy+4z)\mathbf j-4y\mathbf k\) along any path from \((-2,1,1)\) to \((1,3,2)\).</p>`,[String.raw`<p>\(\varphi_x=-8y^2\Rightarrow\varphi=-8xy^2+h(y,z)\). Then \(\varphi_y=-16xy+h_y=-16xy-4z\), so \(h_y=-4z\) and \(h=-4yz+k(z)\).</p>`, String.raw`<p>\(\varphi_z=-4y+k'(z)=-4y\), so \(k\) is constant. \(\varphi=-8xy^2-4yz\).</p>`, String.raw`<p>\(\varphi(1,3,2)=-72-24=-96\). \(\varphi(-2,1,1)=16-4=12\).</p>`],String.raw`\(-108\)`),
E("Problem 19","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=6x^2e^{yz}\mathbf i+2x^3ze^{yz}\mathbf j+2x^3ye^{yz}\mathbf k\) along any path from \((0,0,0)\) to \((1,2,-1)\).</p>`,[String.raw`<p>\(\varphi=2x^3e^{yz}\).</p>`,String.raw`<p>\(2e^{-2}-0\).</p>`],String.raw`\(2e^{-2}\)`),
E("Problem 20","Using a potential",String.raw`<p>Evaluate \(\int_C\mathbf F\cdot d\mathbf R\) for \(\mathbf F=(y-4xz)\mathbf i+x\mathbf j+(3z^2-2x^2)\mathbf k\) along any path from \((1,1,1)\) to \((3,1,4)\).</p>`,[String.raw`<p>\(\varphi=xy-2x^2z+z^3\).</p>`,String.raw`<p>\((3-72+64)-(1-2+1)=-5\).</p>`],"\\(-5\\)"),
E("Problem 21","Derivation",String.raw`<p>Derive conservation of energy for a conservative force \(\mathbf F=\nabla\varphi\).</p>`,
[String.raw`<p>Newton: \(m\mathbf R''=\nabla\varphi(\mathbf R)\). Dot with \(\mathbf R'\): \(m\mathbf R''\cdot\mathbf R'=\nabla\varphi\cdot\mathbf R'\).</p>`,
String.raw`<p>Left side is \(\frac{d}{dt}\big(\frac m2\|\mathbf R'\|^2\big)\); right side is \(\frac{d}{dt}\varphi(\mathbf R(t))\) by the chain rule.</p>`,
String.raw`<p>So \(\frac{d}{dt}\big(\frac m2\|\mathbf R'\|^2-\varphi\big)=0\).</p>`],
String.raw`\(\tfrac m2\|\mathbf R'\|^2+(-\varphi)\) is constant: kinetic plus potential energy is conserved.`),
E("Problem 22","Proof of Theorem 16.5",String.raw`<p>\(D\) is simply connected and \(f_y=g_x\) throughout \(D\). Show that \(\mathbf F=f\mathbf i+g\mathbf j\) is conservative on \(D\).</p>`,[String.raw`<p>Take any simple closed path \(C\) in \(D\). Because \(D\) has no holes, the inside \(R\) of \(C\) lies in \(D\), so Green's theorem applies: \(\oint_C\mathbf F\cdot d\mathbf R=\iint_R(g_x-f_y)\,dA=0\).</p>`, String.raw`<p>So the integral between two points does not depend on the path (two paths make a closed loop). Define \(\varphi(x,y)=\int_{P_0}^{(x,y)}\mathbf F\cdot d\mathbf R\) along any path.</p>`, String.raw`<p>Take the last stretch of the path horizontal, from \((x-h,y)\) to \((x,y)\). Then \(\varphi(x,y)-\varphi(x-h,y)=\int_{x-h}^xf(\xi,y)\,d\xi\), so \(\varphi_x=f\). A vertical last stretch gives \(\varphi_y=g\).</p>`],String.raw`Green gives zero around every closed path; the path-independent integral is a potential.`)],
more:String.raw`Problem 16 is left out: as printed its k-component lacks a factor y, so the field is not conservative and the problem cannot be done as stated. With the factor y it is \(\varphi=xy\cos(xz)\).`,
mistakes:[String.raw`Concluding "conservative" from \(g_x=f_y\) on a region with a hole. Check the region.`,String.raw`Forgetting that the integration "constant" depends on the remaining variables.`,String.raw`Evaluating \(\varphi(\text{start})-\varphi(\text{end})\). It is end minus start.`],
check:[{q:"Which region is simply connected?",o:["The plane minus the origin","The region between two concentric circles","The region between two concentric spheres","Space minus the z-axis"],a:2,why:"In 3D a loop can slide over the inner sphere and shrink. In the others a loop around the hole is stuck."},
{q:String.raw`\(\nabla\times\mathbf F=\mathbf O\) on all of \(\mathbb R^3\). Then \(\oint_C\mathbf F\cdot d\mathbf R\) over a closed curve is`,o:["0","2π","depends on C","undefined"],a:0,why:"All of space is simply connected, so F is a gradient."},
{q:String.raw`\(\mathbf F\) has zero curl on the plane with the origin removed. Is it conservative there?`,o:[String.raw`Yes, always`,String.raw`No, never`,String.raw`Not necessarily: the region has a hole`,String.raw`Only if \(\mathbf F\) is constant`],a:2,why:String.raw`Zero curl guarantees a potential only on a simply connected region. The vortex has zero curl but circulation \(2\pi\) around the origin, while \(\frac{x\mathbf i+y\mathbf j}{x^2+y^2}\) has zero curl and is conservative.`}]
},
"16.4":{pages:"557–565",
idea:String.raw`<p>To integrate over a surface, describe it with two parameters \((u,v)\). The two tangent vectors \(\mathbf R_u,\mathbf R_v\) span the tangent plane, their cross product \(\mathbf N\) is a normal, and \(\|\mathbf N\|\,du\,dv\) is the area of a tiny patch. Then a surface integral becomes a double integral in \(u,v\).</p>`,
body:String.raw`
<p>Surfaces come in three forms: a graph \(z=S(x,y)\), a level surface \(\varphi(x,y,z)=c\), or parametric \(\mathbf R(u,v)=x(u,v)\mathbf i+y(u,v)\mathbf j+z(u,v)\mathbf k\) for \((u,v)\) in a region \(D\).</p>
<h3>The normal vector</h3>
<p>Holding \(v\) fixed traces a curve on the surface with tangent \(\mathbf R_u=x_u\mathbf i+y_u\mathbf j+z_u\mathbf k\); holding \(u\) fixed gives tangent \(\mathbf R_v\). Their cross product is normal to the surface:</p>
<div class="key"><span class="lab">Normal vector (book eq. 16.8)</span>
<p>\[\begin{aligned}\mathbf N&=\mathbf R_u\times\mathbf R_v\\&=\frac{\partial(y,z)}{\partial(u,v)}\mathbf i+\frac{\partial(z,x)}{\partial(u,v)}\mathbf j+\frac{\partial(x,y)}{\partial(u,v)}\mathbf k,\end{aligned}\] \[\frac{\partial(f,g)}{\partial(u,v)}=\begin{vmatrix}f_u&f_v\\g_u&g_v\end{vmatrix}.\]
Memory aid: from \(x,y,z\) drop one letter and read the other two cyclically: \((y,z)\), \((z,x)\), \((x,y)\).</p>
<p>For a graph \(z=S(x,y)\) (use \(u=x,v=y\)): \(\mathbf N=-S_x\mathbf i-S_y\mathbf j+\mathbf k\), which points upward.</p></div>
<figure class="figure"><svg viewBox="0 0 340 190" role="img" aria-label="A surface patch with two tangent vectors and the normal vector at a point">
<path d="M40 140 C90 110 170 120 220 150 L300 100 C250 70 170 60 120 90 Z" fill="var(--sheet-2)" stroke="var(--ink-3)" stroke-width="1.6"/><path d="M80 115 C130 95 200 100 260 125" fill="none" stroke="var(--ink-3)" stroke-dasharray="4 4"/><path d="M110 140 L190 85" stroke="var(--ink-3)" stroke-dasharray="4 4"/><circle cx="160" cy="106" r="4" fill="currentColor"/><line x1="160" y1="106" x2="232" y2="112" stroke="var(--u)" stroke-width="2.4"/><text x="236" y="118" font-size="13" fill="var(--u)">Rᵤ</text><line x1="160" y1="106" x2="196" y2="80" stroke="var(--u)" stroke-width="2.4"/><text x="198" y="78" font-size="13" fill="var(--u)">Rᵥ</text><line x1="160" y1="106" x2="150" y2="22" stroke="var(--pde)" stroke-width="2.6"/><text x="124" y="22" font-size="14" fill="var(--pde)">N</text><text x="20" y="180" font-size="12" fill="var(--ink-3)">N = Rᵤ × Rᵥ is perpendicular to both tangents</text>
</svg><figcaption>Fix v and move u to get one curve on the surface, and the other way round. Their tangent vectors span the tangent plane, and their cross product sticks straight out of the surface.</figcaption></figure>

<p>The tangent plane at \(P_0\) is \(\mathbf N\cdot(x-x_0,y-y_0,z-z_0)=0\). A surface is <b>smooth</b> if it has a continuous nonzero normal, <b>piecewise smooth</b> if it is finitely many smooth pieces (a cube).</p>
<h3>Area and the surface integral</h3>
<p>A small rectangle \(\Delta u\times\Delta v\) in \(D\) maps to a patch that is almost a parallelogram with sides \(\mathbf R_u\Delta u\) and \(\mathbf R_v\Delta v\), so its area is about \(\|\mathbf N\|\Delta u\Delta v\). Hence</p>
<div class="def"><span class="lab">Surface integral of a scalar field</span>
<p>\[\iint_\Sigma f\,d\sigma=\iint_Df\big(\mathbf R(u,v)\big)\|\mathbf N(u,v)\|\,du\,dv,\qquad d\sigma=\|\mathbf N\|\,du\,dv.\]
For a graph: \(d\sigma=\sqrt{1+S_x^2+S_y^2}\,dA\). With \(f=1\) you get the surface area.</p></div>
<div class="note"><span class="lab">Quick \(d\sigma\) table</span>
<ul><li>Plane \(z=a+bx+cy\): \(d\sigma=\sqrt{1+b^2+c^2}\,dA\) (constant).</li>
<li>Cone \(z=\sqrt{x^2+y^2}\): \(d\sigma=\sqrt2\,dA\).</li>
<li>Paraboloid \(z=x^2+y^2\): \(d\sigma=\sqrt{1+4r^2}\,r\,dr\,d\theta\).</li>
<li>Sphere \(x^2+y^2+z^2=R^2\), top half as a graph: \(d\sigma=\dfrac{R}{z}\,dA=\dfrac{R}{\sqrt{R^2-r^2}}r\,dr\,d\theta\).</li></ul></div>`,
formulas:[
["Normal (parametric)","\\(\\mathbf N=\\mathbf R_u\\times\\mathbf R_v=\\frac{\\partial(y,z)}{\\partial(u,v)}\\mathbf i+\\frac{\\partial(z,x)}{\\partial(u,v)}\\mathbf j+\\frac{\\partial(x,y)}{\\partial(u,v)}\\mathbf k\\)"],
["Normal (graph)","\\(z=S(x,y):\\ \\mathbf N=-S_x\\mathbf i-S_y\\mathbf j+\\mathbf k\\)"],
["Surface element","\\(d\\sigma=\\|\\mathbf N\\|\\,du\\,dv=\\sqrt{1+S_x^2+S_y^2}\\,dA\\)"],
["Surface integral","\\(\\iint_\\Sigma f\\,d\\sigma=\\iint_Df(\\mathbf R(u,v))\\|\\mathbf N\\|\\,du\\,dv\\)"]],
examples:[
E("Example 16.14","Normal to an elliptical cone",String.raw`<p>\(x=au\cos v,\ y=bu\sin v,\ z=u\). Find \(\mathbf N\) at \(u=\tfrac12,\ v=\tfrac\pi6\).</p>`,
[String.raw`<p>\(\frac{\partial(y,z)}{\partial(u,v)}=y_uz_v-z_uy_v=b\sin v\cdot0-1\cdot bu\cos v=-bu\cos v\to-\tfrac{\sqrt3}4b\).</p>`,
String.raw`<p>\(\frac{\partial(z,x)}{\partial(u,v)}=z_ux_v-x_uz_v=1\cdot(-au\sin v)-0=-au\sin v\to-\tfrac a4\).</p>`,
String.raw`<p>\(\frac{\partial(x,y)}{\partial(u,v)}=x_uy_v-y_ux_v=a\cos v\cdot bu\cos v+b\sin v\cdot au\sin v=abu\to\tfrac12ab\).</p>`],
String.raw`\(\mathbf N=-\frac{\sqrt3}{4}b\,\mathbf i-\frac a4\mathbf j+\frac12ab\,\mathbf k\)`),
E("Example 16.15","Normal and tangent plane to a graph",String.raw`<p>\(z=x^2\cos y\). Find \(\mathbf N\) and the tangent plane at \((1,\pi/4,\sqrt2/2)\).</p>`,
[String.raw`<p>\(S_x=2x\cos y=\sqrt2\), \(S_y=-x^2\sin y=-\tfrac{\sqrt2}2\) at the point.</p>`,
String.raw`<p>\(\mathbf N=-\sqrt2\mathbf i+\tfrac{\sqrt2}2\mathbf j+\mathbf k\).</p>`,
String.raw`<p>Tangent plane: \(-\sqrt2(x-1)+\tfrac{\sqrt2}2(y-\tfrac\pi4)+(z-\tfrac{\sqrt2}2)=0\).</p>`],
String.raw`\(\mathbf N=-\sqrt2\,\mathbf i+\frac{\sqrt2}{2}\mathbf j+\mathbf k\)`),
E("Example 16.16","A parametric surface",String.raw`<p>Evaluate \(\iint_\Sigma(x^2+y^2-z)\,d\sigma\), where \(\Sigma\) is \(x=u\cos v,\ y=u\sin v,\ z=\tfrac12u^2\sin2v\), \(1\le u\le2,\ 0\le v\le\pi\).</p>`,[String.raw`<p>Compute the Jacobians (the book does it in full); the result is \(\|\mathbf N\|^2=u^4+u^2\), so \(\|\mathbf N\|=u\sqrt{1+u^2}\).</p>`,
String.raw`<p>On \(\Sigma\): \(x^2+y^2-z=u^2-\tfrac12u^2\sin2v=u^2(1-\tfrac12\sin2v)\).</p>`,
String.raw`<p>Integral \(=\int_0^\pi(1-\tfrac12\sin2v)dv\cdot\int_1^2u^3\sqrt{1+u^2}\,du=\pi\cdot\int_1^2u^3\sqrt{1+u^2}\,du\).</p>`,
String.raw`<p>With \(w=1+u^2\): \(\tfrac12\int_2^5(w-1)\sqrt w\,dw=\tfrac12\big[\tfrac25w^{5/2}-\tfrac23w^{3/2}\big]_2^5=\tfrac{10\sqrt5}3-\tfrac{2\sqrt2}{15}\).</p>`],String.raw`\(\Big(\frac{10\sqrt5}{3}-\frac{2\sqrt2}{15}\Big)\pi\)`),
E("Example 16.17","Over a piece of a plane",String.raw`<p>Evaluate \(\iint_\Sigma z\,d\sigma\), where \(\Sigma\) is the part of the plane \(x+y+z=4\) above the rectangle \(0\le x\le2,\ 0\le y\le1\).</p>`,[String.raw`<p>\(z=4-x-y\), \(d\sigma=\sqrt{1+1+1}\,dA=\sqrt3\,dA\).</p>`,
String.raw`<p>\(\sqrt3\int_0^2\int_0^1(4-x-y)\,dy\,dx=\sqrt3\int_0^2\big(\tfrac72-x\big)dx=\sqrt3(7-2)\).</p>`],String.raw`\(5\sqrt3\)`)],
problems:[E("Problem 1","Plane in the first octant",String.raw`<p>Evaluate \(\iint_\Sigma x\,d\sigma\), where \(\Sigma\) is the part of the plane \(x+4y+z=10\) in the first octant.</p>`,[String.raw`<p>\(z=10-x-4y\), \(d\sigma=\sqrt{1+1+16}\,dA=3\sqrt2\,dA\). Projection: triangle \(x,y\ge0,\ x+4y\le10\).</p>`,
String.raw`<p>\(3\sqrt2\int_0^{10}\int_0^{(10-x)/4}x\,dy\,dx=3\sqrt2\int_0^{10}\frac{x(10-x)}4dx=3\sqrt2\cdot\frac14\cdot\frac{1000}6\).</p>`],String.raw`\(125\sqrt2\)`),
E("Problem 2","Tilted rectangle",String.raw`<p>Evaluate \(\iint_\Sigma y^2d\sigma\), where \(\Sigma\) is the part of \(z=x\) over \(0\le x\le2,\ 0\le y\le4\).</p>`,[String.raw`<p>\(d\sigma=\sqrt{1+1+0}\,dA=\sqrt2\,dA\).</p>`,String.raw`<p>\(\sqrt2\cdot2\cdot\int_0^4y^2dy=\sqrt2\cdot2\cdot\tfrac{64}3\).</p>`],String.raw`\(\frac{128\sqrt2}{3}\)`),
E("Problem 3","Surface area",String.raw`<p>Find the area of the part of the paraboloid \(z=x^2+y^2\) between \(z=2\) and \(z=7\).</p>`,[String.raw`<p>Projection: annulus \(\sqrt2\le r\le\sqrt7\). \(d\sigma=\sqrt{1+4r^2}\,r\,dr\,d\theta\).</p>`,
String.raw`<p>\(2\pi\int_{\sqrt2}^{\sqrt7}\sqrt{1+4r^2}\,r\,dr=2\pi\cdot\tfrac1{12}\big[(1+4r^2)^{3/2}\big]_{\sqrt2}^{\sqrt7}=\tfrac\pi6(29^{3/2}-27)\).</p>`],String.raw`\(\frac{\pi}{6}(29\sqrt{29}-27)\)`),
E("Problem 4","Plane over a triangle",String.raw`<p>Evaluate \(\iint_\Sigma(x+y)\,d\sigma\), where \(\Sigma\) is the part of the plane \(4x+8y+10z=25\) above the triangle with vertices \((0,0),(1,0),(1,1)\).</p>`,[String.raw`<p>\(z=\frac{25-4x-8y}{10}\), so \(z_x=-0.4\), \(z_y=-0.8\) and \(d\sigma=\sqrt{1+0.16+0.64}\,dA=\sqrt{1.8}\,dA=\frac{3}{\sqrt5}dA\).</p>`, String.raw`<p>The triangle is \(0\le y\le x\), \(0\le x\le1\). \(\int_0^1\int_0^x(x+y)\,dy\,dx=\int_0^1\tfrac32x^2\,dx=\tfrac12\).</p>`, String.raw`<p>Multiply by the constant stretch factor: \(\frac3{\sqrt5}\cdot\frac12\).</p>`],String.raw`\(\frac{3}{2\sqrt5}=\frac{3\sqrt5}{10}\approx0.671\)`),
E("Problem 5","Piece of a cone",String.raw`<p>Evaluate \(\iint_\Sigma z\,d\sigma\), where \(\Sigma\) is the part of the cone \(z=\sqrt{x^2+y^2}\) in the first octant between \(z=2\) and \(z=4\).</p>`,[String.raw`<p>\(d\sigma=\sqrt2\,dA\), \(z=r\), quarter annulus \(2\le r\le4\), \(0\le\theta\le\pi/2\).</p>`,
String.raw`<p>\(\sqrt2\int_0^{\pi/2}\int_2^4r\cdot r\,dr\,d\theta=\sqrt2\cdot\tfrac\pi2\cdot\tfrac{64-8}3\).</p>`],String.raw`\(\frac{28\sqrt2\,\pi}{3}\)`),
E("Problem 6","Tilted square",String.raw`<p>Evaluate \(\iint_\Sigma xyz\,d\sigma\), where \(\Sigma\) is the part of \(z=x+y\) over \(0\le x\le1,\ 0\le y\le1\).</p>`,[String.raw`<p>\(d\sigma=\sqrt3\,dA\). Integrand \(xy(x+y)=x^2y+xy^2\).</p>`,String.raw`<p>\(\sqrt3\int_0^1\int_0^1(x^2y+xy^2)\,dy\,dx=\sqrt3\big(\tfrac16+\tfrac16\big)\).</p>`],String.raw`\(\frac{\sqrt3}{3}\)`),
E("Problem 7","Parabolic sheet",String.raw`<p>Evaluate \(\iint_\Sigma y\,d\sigma\), where \(\Sigma\) is the part of \(z=x^2\) over \(0\le x\le2,\ 0\le y\le3\).</p>`,[String.raw`<p>\(d\sigma=\sqrt{1+4x^2}\,dA\). Integral \(=\int_0^3y\,dy\cdot\int_0^2\sqrt{1+4x^2}\,dx=\tfrac92\int_0^2\sqrt{1+4x^2}\,dx\).</p>`,
String.raw`<p>With \(2x=\sinh s\): \(\int_0^2\sqrt{1+4x^2}dx=\tfrac14\big[2x\sqrt{1+4x^2}+\sinh^{-1}2x\big]_0^2=\tfrac14\big(4\sqrt{17}+\sinh^{-1}4\big)\).</p>`],String.raw`\(\frac{9}{8}\big(4\sqrt{17}+\sinh^{-1}4\big)=\frac{9\sqrt{17}}{2}+\frac98\ln(4+\sqrt{17})\)`),
E("Problem 8","Paraboloid cap",String.raw`<p>Evaluate \(\iint_\Sigma x^2d\sigma\), where \(\Sigma\) is the part of \(z=4-x^2-y^2\) above the \(xy\)-plane.</p>`,[String.raw`<p>Disk \(r\le2\), \(d\sigma=\sqrt{1+4r^2}\,r\,dr\,d\theta\), \(x^2=r^2\cos^2\theta\).</p>`,
String.raw`<p>\(\int_0^{2\pi}\cos^2\theta\,d\theta\cdot\int_0^2r^3\sqrt{1+4r^2}\,dr=\pi\int_0^2r^3\sqrt{1+4r^2}\,dr\).</p>`,
String.raw`<p>With \(w=1+4r^2\), \(r^2=(w-1)/4\), \(r\,dr=dw/8\): \(\tfrac1{32}\int_1^{17}(w-1)\sqrt w\,dw=\tfrac1{32}\big[\tfrac25w^{5/2}-\tfrac23w^{3/2}\big]_1^{17}=\tfrac{391\sqrt{17}+1}{120}\).</p>`],String.raw`\(\frac{\pi(391\sqrt{17}+1)}{120}\)`),
E("Problem 9","Tilted rectangle",String.raw`<p>Evaluate \(\iint_\Sigma z\,d\sigma\), where \(\Sigma\) is the part of \(z=x-y\) over \(0\le x\le1,\ 0\le y\le5\).</p>`,[String.raw`<b>Area factor for a graph.</b> For \(z=S(x,y)\), \(d\sigma=\sqrt{1+S_x^2+S_y^2}\,dA\). Here \(S_x=1\), \(S_y=-1\), so \(d\sigma=\sqrt3\,dA\): the plane is tilted, so each patch is \(\sqrt3\) times bigger than its shadow.`,String.raw`<b>Integrate over the shadow.</b> \(\sqrt3\int_0^1\int_0^5(x-y)\,dy\,dx=\sqrt3\int_0^1\big(5x-\tfrac{25}2\big)dx=\sqrt3\big(\tfrac52-\tfrac{25}2\big)\).`],String.raw`\(-10\sqrt3\)`),
E("Problem 10","Curved sheet",String.raw`<p>Evaluate \(\iint_\Sigma xyz\,d\sigma\), where \(\Sigma\) is the part of \(z=1+y^2\) over \(0\le x\le1,\ 0\le y\le1\).</p>`,[String.raw`<p>\(z_x=0\), \(z_y=2y\), so \(d\sigma=\sqrt{1+4y^2}\,dA\). On \(\Sigma\), \(xyz=xy(1+y^2)\).</p>`, String.raw`<p>The \(x\) integral splits off: \(\int_0^1x\,dx=\tfrac12\). Left: \(\tfrac12\int_0^1y(1+y^2)\sqrt{1+4y^2}\,dy\).</p>`, String.raw`<p>Put \(w=1+4y^2\): \(y\,dy=\frac{dw}8\), \(1+y^2=\frac{w+3}4\), \(w\) from 1 to 5. The integral is \(\frac1{32}\int_1^5(w^{3/2}+3w^{1/2})\,dw=\frac1{32}\Big[\tfrac25w^{5/2}+2w^{3/2}\Big]_1^5=\frac1{32}\big(20\sqrt5-\tfrac{12}5\big)\).</p>`, String.raw`<p>Times \(\tfrac12\): \(\frac{20\sqrt5-12/5}{64}=\frac{5\sqrt5}{16}-\frac3{80}\).</p>`],String.raw`\(\frac{25\sqrt5-3}{80}\approx0.661\)`)],
mistakes:[String.raw`Forgetting the \(\|\mathbf N\|\) factor, i.e. integrating \(f\,dA\) instead of \(f\,d\sigma\).`,String.raw`Not substituting \(z=S(x,y)\) into the integrand before integrating over \(x,y\).`,String.raw`Using the wrong region: \(D\) is the projection of the surface onto the \(xy\)-plane, which you find from where the surface meets its boundary planes.`],
check:[{q:String.raw`For \(z=\sqrt{x^2+y^2}\), \(d\sigma\) is`,o:["dA","√2 dA","2 dA","r dA"],a:1,why:String.raw`\(S_x^2+S_y^2=1\), so \(\sqrt{1+1}\).`},
{q:"For a surface z = S(x,y), dσ equals…",o:["√(1 + S_x² + S_y²) dA", "(1 + S_x + S_y) dA", "dA", "S dA"],a:0,why:"The normal is (−S_x, −S_y, 1), and its length scales area."},
{q:"A normal to the surface x² + y² + z² = 9 at (1,2,2) is…",o:["(1,2,2)", "(2,1,1)", "(0,0,1)", "(1,−2,2)"],a:0,why:"∇(x²+y²+z²) = (2x,2y,2z) is parallel to (1,2,2)."}]
},
"16.5":{pages:"565–571",
idea:String.raw`<p>Surface integrals measure things spread over surfaces: area, mass and center of mass of thin shells, and the flux of a fluid through a surface, which is the integral of the normal component \(\mathbf V\cdot\mathbf n\).</p>`,
body:String.raw`
<p>Every "add it up" formula has the same shape: length \(\int_Cds\), area \(\iint_DdA\), volume \(\iiint_MdV\), and surface area \(\iint_\Sigma d\sigma\).</p>
<h3>Mass and center of mass of a shell</h3>
<p>A thin shell shaped like \(\Sigma\) with density \(\delta(x,y,z)\) per unit area: chop it into patches of area \(\approx\|\mathbf N\|\Delta u\Delta v\), multiply by density, add, take the limit.</p>
<div class="key"><span class="lab">Shell formulas</span><p>\[m=\iint_\Sigma\delta\,d\sigma\] \[\bar x=\frac1m\iint_\Sigma x\delta\,d\sigma,\ \ \bar y=\frac1m\iint_\Sigma y\delta\,d\sigma,\ \ \bar z=\frac1m\iint_\Sigma z\delta\,d\sigma.\]</p></div>
<p>Use symmetry: if the shell and density are symmetric about the \(z\)-axis, \(\bar x=\bar y=0\) and you only compute \(\bar z\).</p>
<h3>Flux</h3>
<p>Fluid with velocity \(\mathbf V\) crosses a small patch of area \(A_j\) with unit normal \(\mathbf n\). In time \(\Delta t\), the fluid that crosses fills a slanted cylinder of base \(A_j\) and height \((\mathbf V\cdot\mathbf n)\Delta t\). Per unit time that is \((\mathbf V\cdot\mathbf n)A_j\). Adding up:</p>
<div class="def"><span class="lab">Flux of \(\mathbf V\) across \(\Sigma\) in the direction \(\mathbf n\)</span>
<p>\[\text{flux}=\iint_\Sigma\mathbf V\cdot\mathbf n\,d\sigma.\]</p>
<p>Shortcut: since \(\mathbf n\,d\sigma=\mathbf N\,du\,dv\), you never need to normalize: \(\iint_\Sigma\mathbf V\cdot\mathbf n\,d\sigma=\iint_D\mathbf V\cdot\mathbf N\,du\,dv\). For a graph with upward normal, \(\mathbf N=-S_x\mathbf i-S_y\mathbf j+\mathbf k\).</p></div>
<p>The sign depends on the choice of \(\mathbf n\). "Outward" for a closed surface, "upward" or as stated otherwise. Flip \(\mathbf n\) and the flux flips sign.</p>`,
formulas:[
["Surface area","\\(\\text{area}=\\iint_\\Sigma d\\sigma=\\iint_D\\|\\mathbf N\\|\\,du\\,dv\\)"],
["Shell mass","\\(m=\\iint_\\Sigma\\delta\\,d\\sigma\\)"],
["Center of mass","\\(\\bar z=\\frac1m\\iint_\\Sigma z\\delta\\,d\\sigma\\) (same for x, y)"],
["Flux","\\(\\iint_\\Sigma\\mathbf V\\cdot\\mathbf n\\,d\\sigma=\\iint_D\\mathbf V\\cdot\\mathbf N\\,du\\,dv\\)"]],
examples:[
E("Example 16.18","Mass and center of a conical shell",String.raw`<p>A shell has the shape of the cone \(z=\sqrt{x^2+y^2}\), \(x^2+y^2\le4\), with density \(\delta=x^2+y^2\). Find its mass and center of mass.</p>`,[String.raw`<p>\(d\sigma=\sqrt2\,dA\). \(m=\iint_D r^2\sqrt2\,dA=\sqrt2\int_0^{2\pi}\int_0^2r^3\,dr\,d\theta=\sqrt2\cdot2\pi\cdot4=8\sqrt2\pi\).</p>`,
String.raw`<p>By symmetry \(\bar x=\bar y=0\).</p>`,
String.raw`<p>\(\bar z=\dfrac1{8\sqrt2\pi}\iint_Dr\cdot r^2\sqrt2\,dA=\dfrac{1}{8\pi}\int_0^{2\pi}\int_0^2r^4\,dr\,d\theta=\dfrac{1}{8\pi}\cdot2\pi\cdot\dfrac{32}5=\dfrac85\).</p>`],String.raw`\(m=8\sqrt2\pi\), center \((0,0,\frac85)\)`),
E("Example 16.19","Flux through a spherical cap",String.raw`<p>Find the flux of \(\mathbf F=x\mathbf i+y\mathbf j+z\mathbf k\) outward across the part of the sphere \(x^2+y^2+z^2=4\) between \(z=1\) and \(z=2\).</p>`,[String.raw`<p>On a sphere centered at the origin the unit outward normal is \(\mathbf n=\mathbf R/2\). So \(\mathbf F\cdot\mathbf n=\tfrac12(x^2+y^2+z^2)=2\), constant.</p>`,
String.raw`<p>Flux \(=2\times\text{area of the cap}\). As a graph over the disk \(r\le\sqrt3\): \(d\sigma=\frac{2}{\sqrt{4-r^2}}r\,dr\,d\theta\).</p>`,
String.raw`<p>Area \(=2\pi\int_0^{\sqrt3}\frac{2r}{\sqrt{4-r^2}}dr=4\pi\big[-\sqrt{4-r^2}\big]_0^{\sqrt3}=4\pi\). (Archimedes: a cap of height \(h\) on a sphere of radius \(R\) has area \(2\pi Rh=2\pi\cdot2\cdot1\).)</p>`],String.raw`\(8\pi\)`)],
problems:[E("Problem 1","Triangular sheet",String.raw`<p>Find the mass and center of mass of the triangular sheet with vertices \((1,0,0),(0,3,0),(0,0,2)\) and density \(\delta=xz+1\).</p>`,[String.raw`<p>Plane: \(x+\tfrac y3+\tfrac z2=1\), so \(z=2-2x-\tfrac23y\) over the triangle \(x,y\ge0,\ 3x+y\le3\). \(d\sigma=\sqrt{1+4+\tfrac49}\,dA=\tfrac73dA\).</p>`,
String.raw`<p>\(m=\tfrac73\iint_D(xz+1)\,dA=\tfrac73\big(\iint xz\,dA+\tfrac32\big)\). Computing \(\iint_Dx(2-2x-\tfrac23y)\,dA=\tfrac14\) gives \(m=\tfrac73\cdot\tfrac74=\tfrac{49}{12}\).</p>`,
String.raw`<p>The moment integrals (same set-up, multiply by \(x,y,z\)) give \(\bar x=\tfrac{12}{35},\ \bar y=\tfrac{33}{35},\ \bar z=\tfrac{24}{35}\).</p>`],String.raw`\(m=\frac{49}{12}\), center \(\big(\frac{12}{35},\frac{33}{35},\frac{24}{35}\big)\)`),
E("Problem 2","Spherical cap",String.raw`<p>Find the mass and center of mass of the part of the sphere \(x^2+y^2+z^2=9\) above the plane \(z=1\), with constant density \(K\).</p>`,[String.raw`<p>Cap of height \(h=2\) on radius \(3\): area \(2\pi\cdot3\cdot2=12\pi\), so \(m=12\pi K\).</p>`,
String.raw`<p>\(\iint z\,d\sigma\): as a graph \(z\,d\sigma=z\cdot\tfrac3z\,dA=3\,dA\) over \(r\le2\sqrt2\): \(3\cdot8\pi=24\pi\).</p>`,
String.raw`<p>\(\bar z=24\pi K/(12\pi K)=2\); \(\bar x=\bar y=0\).</p>`],String.raw`\(m=12\pi K\), center \((0,0,2)\)`),
E("Problem 3","Conical shell",String.raw`<p>Find the mass and center of mass of the cone \(z=\sqrt{x^2+y^2}\), \(x^2+y^2\le9\), with constant density \(K\).</p>`,[String.raw`<p>\(m=K\sqrt2\cdot9\pi\).</p>`,String.raw`<p>\(\iint z\,d\sigma=\sqrt2\int_0^{2\pi}\int_0^3r^2dr\,d\theta=18\sqrt2\pi\). \(\bar z=2\).</p>`],String.raw`\(m=9\sqrt2\pi K\), center \((0,0,2)\)`),
E("Problem 4","Paraboloid between two cylinders",String.raw`<p>Find the mass and center of mass of the part of \(z=16-x^2-y^2\) in the first octant between the cylinders \(x^2+y^2=1\) and \(x^2+y^2=9\), with density \(\delta=\dfrac{xy}{\sqrt{1+4x^2+4y^2}}\).</p>`,[String.raw`<p>For a graph, \(d\sigma=\sqrt{1+4x^2+4y^2}\,dA\). The density was chosen so this cancels: \(\delta\,d\sigma=xy\,dA\).</p>`, String.raw`<p>Polar, \(1\le r\le3\), \(0\le\theta\le\pi/2\): \(m=\int_0^{\pi/2}\int_1^3r^3\cos\theta\sin\theta\,dr\,d\theta=\tfrac12\cdot\tfrac{81-1}4=10\).</p>`, String.raw`<p>\(\bar x=\frac1m\iint x\cdot xy\,dA=\frac1{10}\int_0^{\pi/2}\cos^2\theta\sin\theta\,d\theta\int_1^3r^4dr=\frac1{10}\cdot\frac13\cdot\frac{242}5=\frac{121}{75}\). By symmetry \(\bar y=\bar x\).</p>`, String.raw`<p>\(\bar z=\frac1m\iint(16-r^2)xy\,dA=\frac1{10}\cdot\frac12\int_1^3(16r^3-r^5)dr=\frac1{20}\Big[4r^4-\tfrac{r^6}6\Big]_1^3=\frac{149}{15}\).</p>`],String.raw`\(m=10\), center \(\big(\frac{121}{75},\frac{121}{75},\frac{149}{15}\big)\)`),
E("Problem 5","Paraboloid shell",String.raw`<p>Find the mass and center of mass of the paraboloid \(z=6-x^2-y^2\), \(z\ge0\), with density \(\delta=\sqrt{1+4x^2+4y^2}\).</p>`,[String.raw`<p>\(d\sigma=\sqrt{1+4r^2}\,dA\), so \(\delta\,d\sigma=(1+4r^2)\,dA\). Nice: the density was chosen to cancel the square root.</p>`,
String.raw`<p>\(m=2\pi\int_0^{\sqrt6}(1+4r^2)r\,dr=2\pi(3+36)=78\pi\).</p>`,
String.raw`<p>\(\iint z\delta\,d\sigma=2\pi\int_0^{\sqrt6}(6-r^2)(1+4r^2)r\,dr=162\pi\). \(\bar z=\tfrac{162}{78}=\tfrac{27}{13}\).</p>`],String.raw`\(m=78\pi\), center \((0,0,\frac{27}{13})\)`),
E("Problem 6","Eighth of a sphere",String.raw`<p>Find the mass and center of mass of the part of the unit sphere in the first octant, with constant density.</p>`,[String.raw`<p>Area \(=\tfrac18\cdot4\pi=\tfrac\pi2\).</p>`,String.raw`<p>\(\iint z\,d\sigma=\iint_Dz\cdot\tfrac1z\,dA=\text{area of quarter disk}=\tfrac\pi4\). \(\bar z=\tfrac12\), and by symmetry \(\bar x=\bar y=\tfrac12\).</p>`],String.raw`Center \((\frac12,\frac12,\frac12)\)`),
E("Problem 7","Flux through a plane",String.raw`<p>Find the flux of \(\mathbf F=x\mathbf i+y\mathbf j-z\mathbf k\) across the part of the plane \(x+2y+z=8\) in the first octant, with the upward normal.</p>`,[String.raw`<p>\(z=8-x-2y\), \(\mathbf N=\mathbf i+2\mathbf j+\mathbf k\). \(\mathbf F\cdot\mathbf N=x+2y-z=x+2y-(8-x-2y)=2x+4y-8\).</p>`,
String.raw`<p>Over the triangle \(x,y\ge0,\ x+2y\le8\): area 16, centroid \((\tfrac83,\tfrac43)\). \(\iint(2x+4y-8)\,dA=16\big(\tfrac{16}3+\tfrac{16}3-8\big)\).</p>`],String.raw`\(\frac{128}{3}\)`),
E("Problem 8","Flux through a cap",String.raw`<p>Find the flux of \(\mathbf F=xz\mathbf i-y\mathbf k\) across the part of the sphere \(x^2+y^2+z^2=4\) above \(z=1\), with the outward (upward) normal.</p>`,[String.raw`<p>\(\mathbf n=\tfrac12(x\mathbf i+y\mathbf j+z\mathbf k)\), \(\mathbf F\cdot\mathbf n=\tfrac12(x^2z-yz)\), \(d\sigma=\tfrac2z\,dA\). So \(\mathbf F\cdot\mathbf n\,d\sigma=(x^2-y)\,dA\).</p>`,
String.raw`<p>Over \(r\le\sqrt3\): \(\iint x^2\,dA=\int_0^{2\pi}\cos^2\theta\,d\theta\int_0^{\sqrt3}r^3dr=\pi\cdot\tfrac94\); \(\iint y\,dA=0\).</p>`],String.raw`\(\frac{9\pi}{4}\)`)],
mistakes:[String.raw`Normalizing \(\mathbf N\) and then also multiplying by \(\|\mathbf N\|\). Either use \(\mathbf n\,d\sigma\) or \(\mathbf N\,du\,dv\), not a mix.`,String.raw`Ignoring the stated direction of the normal. Inward versus outward flips the sign.`],
check:[{q:"Flux of a field that is tangent to the surface everywhere is",o:["positive","negative","zero","the area"],a:2,why:"V·n = 0 at every point."},
{q:"Flux of V across Σ measures…",o:["volume of fluid crossing Σ per unit time", "work done along Σ", "area of Σ", "circulation around Σ"],a:0,why:"∬V·n dσ adds the normal component of the velocity."},
{q:"Mass of a shell with density δ is…",o:["∬δ dσ", "∭δ dV", "∮δ ds", "δ × area only"],a:0,why:"A shell is a surface, so integrate density over area."}]
},
"16.6":{pages:"571–576",
idea:String.raw`<p>Gauss's divergence theorem: the total flux out of a closed surface equals the total divergence inside. What leaves through the skin must be produced inside.</p>`,
body:String.raw`
<p>A <b>closed</b> surface encloses a solid: a sphere, a cube, or a cone together with its top disk. A hemisphere alone is not closed.</p>
<div class="thm"><span class="lab">Gauss's divergence theorem (book eq. 16.9)</span>
<p>Let \(\Sigma\) be a piecewise smooth closed surface bounding \(M\), with unit outer normal \(\mathbf n\), and \(\mathbf F\) smooth on \(M\) and \(\Sigma\). Then
\[\iint_\Sigma\mathbf F\cdot\mathbf n\,d\sigma=\iiint_M\nabla\cdot\mathbf F\,dV.\]</p></div>
<p>Since \(\nabla\cdot\mathbf F\) is the outflow per unit volume (15.4), the right side adds up everything produced inside, and the left side is everything crossing the boundary. It is a conservation law.</p>
<div class="note"><span class="lab">When to use it</span>
<ul><li>The surface is closed and made of several pieces (a cube has six faces): one triple integral replaces many surface integrals.</li>
<li>\(\nabla\cdot\mathbf F\) is constant or zero: flux \(=\) constant \(\times\) volume, or 0.</li>
<li>The surface is <i>not</i> closed? Close it with a simple lid (a disk), use Gauss on the closed surface, then subtract the lid's flux.</li></ul></div>
<h3>Archimedes's principle</h3>
<p>Fluid of density \(\delta\) presses on a submerged body with pressure \(-\delta z\) (depth times density, \(z\lt0\) below the surface). The upward component of the pressure force is \(\iint_\Sigma\delta z\,\mathbf k\cdot\mathbf n\,d\sigma\). By Gauss with \(\mathbf F=\delta z\mathbf k\), this equals \(\iiint_M\delta\,dV\): the weight of the displaced fluid.</p>
<h3>Deriving the heat equation</h3>
<p>Heat flux in a medium is \(-K\nabla u\) (heat flows downhill in temperature). For any region \(M\) with surface \(\Sigma\), the heat gained per unit time is \(\iint_\Sigma K\nabla u\cdot\mathbf n\,d\sigma\), and it must equal \(\iiint_M\mu\rho\,u_t\,dV\). Gauss turns the left side into \(\iiint_M\nabla\cdot(K\nabla u)\,dV\). Since \(M\) is arbitrary, the integrands match:
\[\mu\rho\,\frac{\partial u}{\partial t}=\nabla\cdot(K\nabla u)\] \[\Longrightarrow\ \frac{\partial u}{\partial t}=k\nabla^2u\ \ (K\text{ constant},\ k=K/\mu\rho).\]
In one dimension, \(u_t=ku_{xx}\): the equation of Chapter 5.</p>`,
formulas:[["Divergence theorem","\\(\\iint_\\Sigma\\mathbf F\\cdot\\mathbf n\\,d\\sigma=\\iiint_M\\nabla\\cdot\\mathbf F\\,dV\\)"],
["Volume by flux","\\(V(M)=\\tfrac13\\iint_\\Sigma\\mathbf R\\cdot\\mathbf n\\,d\\sigma\\)"],
["Heat equation","\\(u_t=k\\nabla^2u,\\ k=K/(\\mu\\rho)\\)"]],
examples:[
E("Example 16.20","Both sides for a cone",String.raw`<p>\(\Sigma\): the cone \(z=\sqrt{x^2+y^2}\), \(x^2+y^2\le1\), plus the top disk at \(z=1\). \(\mathbf F=x\mathbf i+y\mathbf j+z\mathbf k\). Compute both sides of Gauss.</p>`,
[String.raw`<p>Cone: outward (downward-slanting) unit normal \(\mathbf n_1=\frac1{\sqrt2}\big(\frac xz\mathbf i+\frac yz\mathbf j-\mathbf k\big)\). \(\mathbf F\cdot\mathbf n_1=\frac1{\sqrt2}\big(\frac{x^2+y^2}z-z\big)=0\) since \(z^2=x^2+y^2\). The field runs along the cone.</p>`,
String.raw`<p>Top disk: \(\mathbf n_2=\mathbf k\), \(\mathbf F\cdot\mathbf k=z=1\). Flux \(=\) area \(=\pi\).</p>`,
String.raw`<p>Volume side: \(\nabla\cdot\mathbf F=3\), volume of the cone \(=\tfrac13\pi\cdot1^2\cdot1\). \(3\cdot\tfrac\pi3=\pi\). ✓</p>`],"\\(\\pi\\) both ways"),
E("Example 16.21","A cube the easy way",String.raw`<p>Use Gauss's theorem to find the flux of \(\mathbf F=x^2\mathbf i+y^2\mathbf j+z^2\mathbf k\) out of the unit cube \(0\le x,y,z\le1\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=2x+2y+2z\).</p>`,String.raw`<p>\(\iiint(2x+2y+2z)\,dV=3\cdot\int_0^12x\,dx=3\).</p>`],"\\(3\\)")],
problems:[E("Problem 1","Sphere",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=x\mathbf i+y\mathbf j-z\mathbf k\) across the sphere of radius 4 about \((1,1,1)\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=1+1-1=1\).</p>`,String.raw`<p>Flux \(=\) volume \(=\tfrac43\pi4^3\).</p>`],String.raw`\(\frac{256\pi}{3}\)`),
E("Problem 2","Closed cylinder",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=4x\mathbf i-6y\mathbf j+z\mathbf k\) across the closed cylinder \(x^2+y^2\le4,\ 0\le z\le2\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=4-6+1=-1\).</p>`,String.raw`<p>\(-1\times\pi\cdot4\cdot2\).</p>`],"\\(-8\\pi\\)"),
E("Problem 3","Zero divergence",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=2yz\mathbf i-4xz\mathbf j+xy\mathbf k\) across the sphere of radius 5 about \((-1,3,1)\).</p>`,[String.raw`<b>Gauss's theorem.</b> Flux out \(=\iiint_M\nabla\cdot\mathbf F\,dV\).`,String.raw`<b>Divergence.</b> \(\partial_x(2yz)+\partial_y(-4xz)+\partial_z(xy)=0\). Each component is free of its own variable, so the flux is 0 for any closed surface.`],"\\(0\\)"),
E("Problem 4","Unit sphere",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=x^3\mathbf i+y^3\mathbf j+z^3\mathbf k\) across the unit sphere.</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=3(x^2+y^2+z^2)=3\rho^2\).</p>`,String.raw`<p>Spherical coordinates: \(\int_0^{2\pi}\int_0^\pi\int_0^13\rho^2\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=3\cdot\tfrac15\cdot2\cdot2\pi\).</p>`],String.raw`\(\frac{12\pi}{5}\)`),
E("Problem 5","Hemisphere with its base",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=4x\mathbf i-z\mathbf j+x\mathbf k\) across the closed surface made of the hemisphere \(x^2+y^2+z^2=1,\ z\ge0\) and its base disk.</p>`,[String.raw`<b>Gauss's theorem</b> applies because the hemisphere plus its base is closed.`,String.raw`<b>Divergence.</b> \(\partial_x(4x)+\partial_y(-z)+\partial_z(x)=4\).`,String.raw`<b>Constant times volume.</b> Half a unit ball has volume \(\tfrac23\pi\): \(4\cdot\tfrac23\pi\).`],String.raw`\(\frac{8\pi}{3}\)`),
E("Problem 6","Box",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=(x-y)\mathbf i+(y-4xz)\mathbf j+xz\mathbf k\) across the box \(0\le x\le4,\ 0\le y\le2,\ 0\le z\le3\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=1+1+x=2+x\).</p>`,String.raw`<p>\(\int_0^3\int_0^2\int_0^4(2+x)\,dx\,dy\,dz=6\cdot(8+8)\).</p>`],"\\(96\\)"),
E("Problem 7","Closed cone",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=x^2\mathbf i+y^2\mathbf j+z^2\mathbf k\) across the cone \(z=\sqrt{x^2+y^2}\), \(x^2+y^2\le2\), closed by its top disk at \(z=\sqrt2\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=2x+2y+2z\). The \(x\) and \(y\) terms integrate to 0 by symmetry.</p>`,
String.raw`<p>\(\iiint2z\,dV=\int_0^{2\pi}\int_0^{\sqrt2}\int_r^{\sqrt2}2z\,r\,dz\,dr\,d\theta=2\pi\int_0^{\sqrt2}(2-r^2)r\,dr=2\pi(2-1)\).</p>`],"\\(2\\pi\\)"),
E("Problem 8","Closed cylinder",String.raw`<p>Use Gauss's theorem to find the outward flux of \(\mathbf F=x^2\mathbf i-e^z\mathbf j+z\mathbf k\) across the closed cylinder \(x^2+y^2\le4,\ 0\le z\le2\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=2x+1\). The \(2x\) part vanishes by symmetry.</p>`,String.raw`<p>Flux \(=1\times\text{volume}=8\pi\).</p>`],"\\(8\\pi\\)"),
E("Problem 9","Concept",String.raw`<p>Evaluate \(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf n\,d\sigma\) for a smooth closed surface \(\Sigma\).</p>`,[String.raw`<b>Gauss's theorem</b> turns the flux of \(\nabla\times\mathbf F\) into \(\iiint_M\nabla\cdot(\nabla\times\mathbf F)\,dV\).`,String.raw`<b>Identity.</b> The divergence of a curl is always 0 (mixed partials cancel).`],"\\(0\\)"),
E("Problem 10","Volume from a surface integral",String.raw`<p>Show the volume of \(M\) is \(\tfrac13\iint_\Sigma\mathbf R\cdot\mathbf n\,d\sigma\), where \(\mathbf R=x\mathbf i+y\mathbf j+z\mathbf k\).</p>`,[String.raw`<b>Gauss's theorem with \(\mathbf R\).</b> \(\nabla\cdot\mathbf R=1+1+1=3\).`,String.raw`<b>So</b> \(\iint_\Sigma\mathbf R\cdot\mathbf n\,d\sigma=\iiint_M3\,dV=3\,\text{vol}(M)\).`],String.raw`Divide by 3. (The book's "dV" in this formula should be \(d\sigma\).)`)],
mistakes:[String.raw`Using Gauss on a surface that is not closed (a hemisphere without its base).`,String.raw`Forgetting that Gauss uses the <b>outward</b> normal. If a problem asks for inward flux, negate.`,String.raw`Missing symmetry: odd functions like \(x\) over a region symmetric in \(x\) integrate to 0.`],
check:[{q:String.raw`\(\nabla\cdot\mathbf F=0\) everywhere. The flux out of any closed surface is`,o:["0","positive","depends on the surface","4π"],a:0,why:"Gauss gives the integral of zero."},
{q:"Gauss: the flux of F out of a closed surface equals…",o:["∭∇·F dV", "∬curl F·n dσ", "0 always", "∮F·dR"],a:0,why:"Divergence theorem."},
{q:"If ∇·F = 3, the outward flux through the unit sphere is…",o:["4π", "3", "π", "12π"],a:0,why:"3 × volume 4π/3 = 4π."}]
},
"16.7":{pages:"576–581",
idea:String.raw`<p>Stokes's theorem: the circulation of a field around the rim of a surface equals the total curl flowing through the surface. Green's theorem is the flat special case.</p>`,
body:String.raw`
<p>If \(\Sigma\) is parametrized by \((u,v)\in D\) and \(D\) is bounded by a curve \(K\), the image of \(K\) is the <b>boundary</b> \(C\) of \(\Sigma\). The paraboloid \(z=x^2+y^2\), \(x^2+y^2\le4\), is a bowl whose boundary is its rim, the circle of radius 2 at height 4.</p>
<p><b>Coherent orientation.</b> Stand on \(C\) with your head pointing along the normal \(\mathbf n\). Walk so that the surface is on your left. That is the positive direction on \(C\). (For a surface seen from above with an upward normal, this means counterclockwise.)</p>
<figure class="figure"><svg viewBox="0 0 320 170" role="img" aria-label="A bowl-shaped surface, its upward normal and counterclockwise rim">
<ellipse cx="160" cy="50" rx="110" ry="24" fill="none" stroke="var(--u)" stroke-width="2.2"/>
<path d="M50 50 Q 160 230 270 50" fill="var(--u)" fill-opacity=".14" stroke="currentColor"/>
<path d="M200 74 l12 -1 -8 -8" fill="none" stroke="var(--u)" stroke-width="2.2"/>
<line x1="160" y1="118" x2="160" y2="70" stroke="var(--ink)" stroke-width="2"/><path d="M160 66 l-4 8 h8z" fill="var(--ink)"/>
<text x="166" y="86" font-size="13" fill="var(--ink)">n</text><text x="276" y="48" font-size="13" fill="var(--u)">C</text></svg>
<figcaption>Upward normal, rim traversed counterclockwise as seen from above.</figcaption></figure>
<div class="thm"><span class="lab">Theorem 16.9, Stokes's theorem</span>
<p>Let \(\Sigma\) be piecewise smooth with boundary \(C\), oriented coherently with \(\mathbf n\), and \(\mathbf F\) smooth on \(\Sigma\). Then
\[\oint_C\mathbf F\cdot d\mathbf R=\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf n\,d\sigma.\]</p></div>
<p>Interpretation: \((\nabla\times\mathbf F)\cdot\mathbf n\) is the swirl about the normal direction; the line integral is the circulation around the rim. The interior contributions cancel between neighboring patches, leaving only the edge.</p>
<div class="note"><span class="lab">The surface is yours to choose</span>
<p>The right-hand side is the same for <b>every</b> surface with boundary \(C\). So when a problem gives you a curved surface, you can often replace it by the flat disk with the same rim, or skip the surface and do the line integral instead. Problem 7 is built around this.</p></div>
<h3>Why curl-free means conservative in space (Theorem 16.10)</h3>
<p>If \(\nabla\times\mathbf F=\mathbf O\) on a simply connected region, any closed curve bounds a surface inside the region (shrink the curve to a point and keep the trail). Stokes gives \(\oint\mathbf F\cdot d\mathbf R=0\), so integrals are path independent and \(\varphi(P)=\int_{P_0}^P\mathbf F\cdot d\mathbf R\) is a potential.</p>`,
formulas:[["Stokes's theorem","\\(\\oint_C\\mathbf F\\cdot d\\mathbf R=\\iint_\\Sigma(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,d\\sigma\\)"],
["Flux of curl with N","\\(\\iint_\\Sigma(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,d\\sigma=\\iint_D(\\nabla\\times\\mathbf F)\\cdot\\mathbf N\\,du\\,dv\\)"]],
examples:[
E("Example 16.22","Boundary of a bowl",String.raw`<p>What is the boundary of \(z=x^2+y^2\), \(x^2+y^2\le4\)?</p>`,
[String.raw`<p>The parameter domain is the disk \(x^2+y^2\le4\), bounded by the circle \(x^2+y^2=4\). On it \(z=4\).</p>`],
String.raw`The circle \(x^2+y^2=4\) in the plane \(z=4\), the rim of the bowl.`),
E("Example 16.23","Both sides on a cone",String.raw`<p>\(\mathbf F=-y\mathbf i+xy\mathbf j-xyz\mathbf k\), \(\Sigma\) the cone \(z=\sqrt{x^2+y^2}\), \(x^2+y^2\le9\). Verify Stokes.</p>`,
[String.raw`<p>Boundary: circle of radius 3 at \(z=3\). The standard normal \(\mathbf N=-\frac xz\mathbf i-\frac yz\mathbf j+\mathbf k\) points up (into the cone), so traverse the rim counterclockwise: \(x=3\cos t,\ y=3\sin t,\ z=3\).</p>`,
String.raw`<p>Line integral: \(dz=0\), so \(\int_0^{2\pi}\big[9\sin^2t+27\cos^2t\sin t\big]dt=9\pi+0\).</p>`,
String.raw`<p>Curl: \(\nabla\times\mathbf F=-xz\mathbf i+yz\mathbf j+(y+1)\mathbf k\). Dot with \(\mathbf N\): \(x^2-y^2+y+1\).</p>`,
String.raw`<p>\(\iint_D(x^2-y^2+y+1)\,dA\) over \(r\le3\): the \(x^2-y^2=r^2\cos2\theta\) and \(y\) terms integrate to 0, leaving the area \(9\pi\). ✓</p>`],"\\(9\\pi\\) both ways")],
problems:[E("Problem 1","Boundary of a sphere",String.raw`<p>The sphere of radius \(R\) parametrized by \(x=R\cos\theta\cos\varphi,\ y=R\sin\theta\cos\varphi,\ z=R\sin\varphi\) over a rectangle in the \((\theta,\varphi)\)-plane. What is its boundary?</p>`,[String.raw`<p>Use \(0\le\theta\le2\pi\), \(-\pi/2\le\varphi\le\pi/2\) so the image is the whole sphere. (With the printed range \(0\le\varphi\le\pi\), \(z\ge0\) and the upper hemisphere is covered twice; the argument below is the same.)</p>`,
String.raw`<p>Sides \(\theta=0\) and \(\theta=2\pi\) map to the same half great circle (the meridian through \((R,0,0)\)), traversed in opposite directions around the rectangle, so they cancel.</p>`,
String.raw`<p>Sides \(\varphi=\pm\pi/2\) collapse to single points, the poles, which contribute nothing.</p>`],"The boundary pieces cancel or shrink to points: the sphere is closed and has no boundary curve, so the flux of any curl through it is 0."),
E("Problem 2","Hemisphere",String.raw`<p>Use Stokes's theorem to evaluate \(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf N\,d\sigma\) for \(\mathbf F=yx^2\mathbf i-xy^2\mathbf j+z^2\mathbf k\), where \(\Sigma\) is the hemisphere \(x^2+y^2+z^2=4,\ z\ge0\) with outward normal.</p>`,[String.raw`<p>Boundary: \(x^2+y^2=4\), \(z=0\), counterclockwise. On it the integral is \(\oint yx^2\,dx-xy^2\,dy\).</p>`,
String.raw`<p>Green on the disk: \(g_x-f_y=-y^2-x^2\). \(\iint-r^2\,dA=-2\pi\cdot\tfrac{16}4\).</p>`],"\\(-8\\pi\\)"),
E("Problem 3","Paraboloid",String.raw`<p>Use Stokes's theorem to evaluate \(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf N\,d\sigma\) for \(\mathbf F=xy\mathbf i+yz\mathbf j+xz\mathbf k\), where \(\Sigma\) is the paraboloid \(z=x^2+y^2\), \(x^2+y^2\le9\), with upward normal.</p>`,[String.raw`<p>Rim: \(x^2+y^2=9\), \(z=9\), counterclockwise (upward normal). \(dz=0\): \(\oint xy\,dx+9y\,dy\).</p>`,
String.raw`<p>Green: \(g_x-f_y=0-x\), and \(\iint-x\,dA=0\) over the disk by symmetry.</p>`],"\\(0\\)"),
E("Problem 4","Cone",String.raw`<p>Use Stokes's theorem to evaluate \(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf N\,d\sigma\) for \(\mathbf F=z\mathbf i+x\mathbf j+y\mathbf k\), where \(\Sigma\) is the cone \(z=\sqrt{x^2+y^2}\), \(0\le z\le4\), with upward normal.</p>`,[String.raw`<p>Rim: radius 4 at \(z=4\), counterclockwise. \(\oint z\,dx+x\,dy+y\,dz=\oint4\,dx+x\,dy\).</p>`,
String.raw`<p>\(\oint4\,dx=0\) (closed curve), \(\oint x\,dy=\) area \(=16\pi\).</p>`,
String.raw`<p>Check with the curl: \(\nabla\times\mathbf F=\mathbf i+\mathbf j+\mathbf k\), \(\mathbf N=-\frac xz\mathbf i-\frac yz\mathbf j+\mathbf k\), and \(\iint(1-\frac xr-\frac yr)\,dA=16\pi\). ✓</p>`],"\\(16\\pi\\)"),
E("Problem 5","Paraboloid",String.raw`<p>Use Stokes's theorem to evaluate \(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf N\,d\sigma\) for \(\mathbf F=z^2\mathbf i+x^2\mathbf j+y^2\mathbf k\), where \(\Sigma\) is the paraboloid \(z=6-x^2-y^2\) above the \(xy\)-plane, with upward normal.</p>`,[String.raw`<p>Rim: \(x^2+y^2=6\), \(z=0\). \(\oint x^2\,dy\) (other terms vanish since \(z=0\), \(dz=0\)).</p>`,String.raw`<p>Green: \(\iint2x\,dA=0\) by symmetry.</p>`],"\\(0\\)"),
E("Problem 6","Triangle on a plane",String.raw`<p>Evaluate \(\iint_\Sigma(\nabla\times\mathbf F)\cdot\mathbf N\,d\sigma\) for \(\mathbf F=xy\mathbf i+yz\mathbf j+xz\mathbf k\), where \(\Sigma\) is the part of the plane \(2x+4y+z=8\) in the first octant, with upward normal.</p>`,[String.raw`<p>Curl: \(\nabla\times\mathbf F=-y\mathbf i-z\mathbf j-x\mathbf k\). \(\mathbf N=2\mathbf i+4\mathbf j+\mathbf k\).</p>`,
String.raw`<p>\((\nabla\times\mathbf F)\cdot\mathbf N=-2y-4z-x=-2y-4(8-2x-4y)-x=7x+14y-32\).</p>`,
String.raw`<p>Triangle \(x,y\ge0,\ 2x+4y\le8\): area 4, centroid \((\tfrac43,\tfrac23)\). \(4\big(\tfrac{28}3+\tfrac{28}3-32\big)\).</p>`],String.raw`\(-\frac{160}{3}\)`),
E("Problem 7","Circulation",String.raw`<p>Use Stokes's theorem to find the circulation of \(\mathbf F=(x-y)\mathbf i+x^2y\mathbf j+axz\mathbf k\) counterclockwise around the circle \(x^2+y^2=1\) in the \(xy\)-plane.</p>`,[String.raw`<b>Choose the easiest surface.</b> Stokes lets you use any surface with this circle as its edge. The flat unit disk has normal \(\mathbf k\), so only the \(\mathbf k\)-part of the curl matters.`,String.raw`<b>That component.</b> \(\partial_x(x^2y)-\partial_y(x-y)=2xy+1\).`,String.raw`<b>Integrate over the disk.</b> \(2xy\) is odd in \(x\), so it gives 0; the 1 gives the area \(\pi\). The constant \(a\) never enters.`],"\\(\\pi\\)"),
E("Problem 8","Circulation around a triangle",String.raw`<p>Use Stokes's theorem to evaluate \(\oint_C\mathbf F\cdot\mathbf T\,ds\) for \(\mathbf F=(x-z)\mathbf i+(y-x)\mathbf j+(z-y)\mathbf k\), where \(C\) is the boundary of the part of the plane \(x+4y+z=12\) in the first octant, counterclockwise seen from above.</p>`,[String.raw`<p>\(\nabla\times\mathbf F=(-1-0)\mathbf i+(-1-0)\mathbf j+(-1-0)\mathbf k=-\mathbf i-\mathbf j-\mathbf k\).</p>`,
String.raw`<p>\(\mathbf N=\mathbf i+4\mathbf j+\mathbf k\) (upward), so \((\nabla\times\mathbf F)\cdot\mathbf N=-6\).</p>`,
String.raw`<p>Projected triangle \(x+4y\le12\): area \(\tfrac12\cdot12\cdot3=18\). Answer \(-6\cdot18\) (counterclockwise as seen from above).</p>`],"\\(-108\\)")],
mistakes:[String.raw`Mismatching the orientation of \(C\) and the direction of \(\mathbf n\). Use the left-hand-walk rule every time.`,String.raw`Doing the hard surface integral when the boundary circle is easy, or vice versa. Look at both sides before computing.`],
check:[{q:"Two different surfaces share the same boundary curve C (same orientation). Their fluxes of ∇×F are",o:["equal","opposite","unrelated","both zero"],a:0,why:"Both equal the same line integral around C."},
{q:"Stokes: ∮_C F·dR equals…",o:["∬_Σ (curl F)·n dσ", "∭∇·F dV", "∬F·n dσ", "0"],a:0,why:"Circulation equals the flux of the curl."},
{q:String.raw`If \(\mathbf F=\nabla\varphi\), the circulation \(\oint_C\mathbf F\cdot d\mathbf R\) around any closed curve is…`,o:["0", "2π", "the area inside C", "undefined"],a:0,why:String.raw`By Stokes it is the flux of \(\nabla\times\nabla\varphi=\mathbf O\), so it is 0.`}]}
}
});
})();
