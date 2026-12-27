(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(15,{
intro:String.raw`<p>Chapter 15 is the differential half of vector calculus. You learn three machines that turn fields into other fields: the <b>gradient</b> (scalar to vector), the <b>divergence</b> (vector to scalar) and the <b>curl</b> (vector to vector). Chapter 16 then integrates them.</p>`,
map:String.raw`<ul><li>15.1 to 15.2: curves. A position vector \(\mathbf F(t)\) gives tangent, speed, arc length, curvature, and the split of acceleration into along-path and turning parts.</li><li>15.3: scalar fields. \(\nabla\varphi\) points uphill, its length is the steepest slope, and it is normal to level surfaces.</li><li>15.4: vector fields. \(\nabla\cdot\mathbf F\) measures spreading out, \(\nabla\times\mathbf F\) measures swirl. Curl of a gradient and divergence of a curl are always zero.</li><li>15.5: streamlines, curves that follow a field. Solving them is solving ODEs.</li></ul>`,
sections:{
"15.1":{pages:"503–508",
idea:String.raw`<p>A vector function is just three ordinary functions stacked together. Differentiate it one component at a time, and the derivative is the tangent vector to the curve the function traces.</p>`,
body:String.raw`
<p>A <b>vector function of one variable</b> is \(\mathbf F(t)=x(t)\mathbf i+y(t)\mathbf j+z(t)\mathbf k\). Read it as the position of a moving point: at time \(t\) the point sits at \((x(t),y(t),z(t))\), and as \(t\) runs the point traces a curve \(C\). Ordinary real functions like \(f(t)\) are called <b>scalar functions</b> to keep them apart.</p>
<div class="def"><span class="lab">Derivative of a vector function</span>
<p>\(\mathbf F\) is continuous (differentiable) at \(t_0\) when every component is. Then
\[\mathbf F'(t)=x'(t)\mathbf i+y'(t)\mathbf j+z'(t)\mathbf k=\lim_{h\to0}\frac{\mathbf F(t+h)-\mathbf F(t)}{h}.\]</p></div>
<p>The limit form tells you what \(\mathbf F'\) means geometrically. \(\mathbf F(t+h)-\mathbf F(t)\) is the chord from one point of the curve to a nearby one. Dividing by \(h\) and letting \(h\to0\), the chord turns into the <b>tangent vector</b> at \(\mathbf F(t)\). So whenever \(\mathbf F'(t_0)\neq\mathbf O\), it is tangent to \(C\).</p>
<h3>Differentiation rules</h3>
<p>Every rule looks like the scalar rule you already know. The only thing to watch is the cross product, which is not commutative, so keep the factors in their original order.</p>
<ol class="steps-inline">
<li>\((\mathbf F+\mathbf G)'=\mathbf F'+\mathbf G'\) and \((\alpha\mathbf F)'=\alpha\mathbf F'\).</li>
<li>\([f\mathbf F]'=f'\mathbf F+f\mathbf F'\) for a scalar function \(f\).</li>
<li>\([\mathbf F\cdot\mathbf G]'=\mathbf F'\cdot\mathbf G+\mathbf F\cdot\mathbf G'\) (a scalar).</li>
<li>\([\mathbf F\times\mathbf G]'=\mathbf F'\times\mathbf G+\mathbf F\times\mathbf G'\) (order matters).</li>
<li>Chain rule: \(\dfrac{d}{dt}\mathbf F(f(t))=f'(t)\,\mathbf F'(f(t))\).</li>
</ol>
<h3>Arc length and the arc length parameter</h3>
<p>Speed along the curve is \(\|\mathbf F'(t)\|\), so the length of \(C\) from \(t=a\) to \(t=b\) is
\[L=\int_a^b\|\mathbf F'(t)\|\,dt=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt.\]
Measuring from the start, the distance travelled by time \(t\) is \(s(t)=\int_a^t\|\mathbf F'(\xi)\|\,d\xi\), and by the fundamental theorem \(s'(t)=\|\mathbf F'(t)\|\).</p>
<p>If \(\mathbf F'\neq\mathbf O\), then \(s(t)\) is increasing, so you can (in principle) solve for \(t=t(s)\) and write \(\mathbf G(s)=\mathbf F(t(s))\). This describes the same curve, but now the parameter is distance along it. The payoff:</p>
<div class="thm"><span class="lab">Unit tangent from arc length</span>
<p>\[\mathbf G'(s)=\mathbf F'(t)\frac{dt}{ds}=\frac{\mathbf F'(t)}{\|\mathbf F'(t)\|},\qquad\text{so } \|\mathbf G'(s)\|=1.\]</p>
<p>Parametrizing by arc length always gives a unit tangent.</p></div>
<p>In practice the integral for \(s(t)\) usually cannot be inverted in closed form. The idea is still used constantly in derivations, such as the curvature formula in 15.2. The cases where it does work out nicely are curves with constant speed, like a helix, or a straight line traced at a variable rate.</p>
<div class="note"><span class="lab">How to do an arc length reparametrization</span>
<ol><li>Compute \(\mathbf F'(t)\) and the speed \(\|\mathbf F'(t)\|\).</li><li>Integrate from the starting value of \(t\) to get \(s(t)\).</li><li>Solve \(s=s(t)\) for \(t\).</li><li>Substitute into \(\mathbf F\). Check that \(\|\mathbf G'(s)\|=1\).</li></ol></div>`,
formulas:[
["Derivative","\\(\\mathbf F'(t)=x'\\mathbf i+y'\\mathbf j+z'\\mathbf k\\)"],
["Product rules","\\((f\\mathbf F)'=f'\\mathbf F+f\\mathbf F'\\quad(\\mathbf F\\cdot\\mathbf G)'=\\mathbf F'\\cdot\\mathbf G+\\mathbf F\\cdot\\mathbf G'\\quad(\\mathbf F\\times\\mathbf G)'=\\mathbf F'\\times\\mathbf G+\\mathbf F\\times\\mathbf G'\\)"],
["Arc length","\\(L=\\int_a^b\\|\\mathbf F'(t)\\|\\,dt,\\qquad s'(t)=\\|\\mathbf F'(t)\\|\\)"],
["Unit tangent","\\(\\mathbf G'(s)=\\mathbf F'(t)/\\|\\mathbf F'(t)\\|\\)"]],
examples:[
E("Example 15.1","Helix reparametrized by arc length",String.raw`<p>\(C\): \(x=\cos t,\ y=\sin t,\ z=t/3\) for \(-2\pi\le t\le2\pi\). Find a position vector for \(C\) that uses arc length \(s\) as the parameter, and check that its tangent is a unit vector.</p>`,
[String.raw`<p>Position and tangent: \(\mathbf F(t)=\cos t\,\mathbf i+\sin t\,\mathbf j+\tfrac13t\,\mathbf k\), so \(\mathbf F'(t)=-\sin t\,\mathbf i+\cos t\,\mathbf j+\tfrac13\mathbf k\).</p>`,
String.raw`<p>Speed: \(\|\mathbf F'(t)\|=\sqrt{\sin^2t+\cos^2t+\tfrac19}=\sqrt{10}/3\). It is constant, which is why a helix is easy to reparametrize.</p>`,
String.raw`<p>Distance from the start \(t=-2\pi\): \[s(t)=\int_{-2\pi}^t\frac{\sqrt{10}}3\,d\xi=\frac{\sqrt{10}}3(t+2\pi).\]</p>`,
String.raw`<p>Invert: \(t=\dfrac{3}{\sqrt{10}}s-2\pi\). Substitute, using that \(\cos\) and \(\sin\) have period \(2\pi\):
\[\begin{aligned}\mathbf G(s)=&\cos\!\Big(\tfrac{3s}{\sqrt{10}}\Big)\mathbf i+\sin\!\Big(\tfrac{3s}{\sqrt{10}}\Big)\mathbf j\\&+\Big(\tfrac{s}{\sqrt{10}}-\tfrac{2\pi}3\Big)\mathbf k.\end{aligned}\]</p>`,
String.raw`<p>Check: \(\mathbf G'(s)=-\tfrac3{\sqrt{10}}\sin(\cdot)\mathbf i+\tfrac3{\sqrt{10}}\cos(\cdot)\mathbf j+\tfrac1{\sqrt{10}}\mathbf k\), with length \(\sqrt{\tfrac9{10}+\tfrac1{10}}=1\).</p>`],
String.raw`\(\mathbf G(s)=\cos(3s/\sqrt{10})\mathbf i+\sin(3s/\sqrt{10})\mathbf j+(s/\sqrt{10}-2\pi/3)\mathbf k\), \(0\le s\le\tfrac{4\pi\sqrt{10}}3\).`),
E("Text example","Tangent at a point",String.raw`<p>Find the tangent vector to \(\mathbf F(t)=t\cos t\,\mathbf i+\sin t\,\mathbf j+t\sin(2t)\,\mathbf k\) at the origin.</p>`,
[String.raw`<p>Differentiate each component (product rule on the first and third):
\[\mathbf F'(t)=(\cos t-t\sin t)\mathbf i+\cos t\,\mathbf j+(\sin 2t+2t\cos 2t)\mathbf k.\]</p>`,
String.raw`<p>The curve passes through the origin at \(t=0\). There \(\mathbf F'(0)=\mathbf i+\mathbf j\).</p>`],
String.raw`\(\mathbf F'(0)=\mathbf i+\mathbf j\).`)],
problems:[E("Problem 1","Derivative of a scalar times a vector",String.raw`<p>Compute \(\dfrac{d}{dt}[f(t)\mathbf F(t)]\) for \(\mathbf F(t)=\mathbf i+3t^2\mathbf j+2t\mathbf k\), \(f(t)=4\cos 3t\).</p>`,[String.raw`<p>Product rule: \((f\mathbf F)'=f'\mathbf F+f\mathbf F'\) with \(f'=-12\sin3t\) and \(\mathbf F'=6t\mathbf j+2\mathbf k\).</p>`,
String.raw`<p>\[f'\mathbf F=-12\sin3t\,\mathbf i-36t^2\sin3t\,\mathbf j-24t\sin3t\,\mathbf k\] \[f\mathbf F'=24t\cos3t\,\mathbf j+8\cos3t\,\mathbf k.\]</p>`,
String.raw`<p>Add component by component. (You get the same answer by multiplying out \(f\mathbf F\) first and differentiating each component.)</p>`],String.raw`\(-12\sin3t\,\mathbf i+(24t\cos3t-36t^2\sin3t)\mathbf j+(8\cos3t-24t\sin3t)\mathbf k\)`),
E("Problem 3","Derivative of a dot product",String.raw`<p>Compute \(\dfrac{d}{dt}[\mathbf F\cdot\mathbf G]\) for \(\mathbf F=t\mathbf i-3t^2\mathbf k\), \(\mathbf G=\mathbf i+\cos t\,\mathbf k\).</p>`,[String.raw`<p>Either use the rule \(\mathbf F'\cdot\mathbf G+\mathbf F\cdot\mathbf G'\), or dot first. Dot first is quicker: \(\mathbf F\cdot\mathbf G=t-3t^2\cos t\).</p>`,
String.raw`<p>Differentiate: \(1-6t\cos t+3t^2\sin t\).</p>`,
String.raw`<p>Check with the rule: \(\mathbf F'=\mathbf i-6t\mathbf k\), \(\mathbf G'=-\sin t\,\mathbf k\). \(\mathbf F'\cdot\mathbf G=1-6t\cos t\), \(\mathbf F\cdot\mathbf G'=3t^2\sin t\). Same.</p>`],String.raw`\(1-6t\cos t+3t^2\sin t\)`),
E("Problem 5","Derivative of a cross product",String.raw`<p>Compute \(\dfrac{d}{dt}[\mathbf F\times\mathbf G]\) for \(\mathbf F=t\mathbf i-t\mathbf j+t^2\mathbf k\), \(\mathbf G=\sin 3t\,\mathbf i-4t\mathbf j+t^3\mathbf k\).</p>`,[String.raw`<p>Find the cross product first:
\[\begin{aligned}\mathbf F\times\mathbf G&=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ t&-t&t^2\\ \sin3t&-4t&t^3\end{vmatrix}\\&=(-t^4+4t^3)\mathbf i+(t^2\sin3t-t^4)\mathbf j\\&\quad+(-4t^2+t\sin3t)\mathbf k.\end{aligned}\]</p>`,
String.raw`<p>Differentiate each component:
\(\mathbf i\): \(12t^2-4t^3\). \(\mathbf j\): \(2t\sin3t+3t^2\cos3t-4t^3\). \(\mathbf k\): \(-8t+\sin3t+3t\cos3t\).</p>`,
String.raw`<p>You can confirm with \(\mathbf F'\times\mathbf G+\mathbf F\times\mathbf G'\), where \(\mathbf F'=\mathbf i-\mathbf j+2t\mathbf k\) and \(\mathbf G'=3\cos3t\,\mathbf i-4\mathbf j+3t^2\mathbf k\). Keep the order of each cross product.</p>`],String.raw`\((12t^2-4t^3)\mathbf i+(2t\sin3t+3t^2\cos3t-4t^3)\mathbf j+(\sin3t+3t\cos3t-8t)\mathbf k\)`),
E("Problem 9","Arc length parameter for a helix",String.raw`<p>\(x=\sin t,\ y=\cos t,\ z=45t\), \(0\le t\le2\pi\). (a) Position and tangent vectors, (b) length function \(s(t)\), (c) position vector as a function of \(s\), (d) verify the unit tangent.</p>`,[String.raw`<p>(a) \(\mathbf F(t)=\sin t\,\mathbf i+\cos t\,\mathbf j+45t\,\mathbf k\), \(\mathbf F'(t)=\cos t\,\mathbf i-\sin t\,\mathbf j+45\mathbf k\).</p>`,
String.raw`<p>(b) \(\|\mathbf F'\|=\sqrt{1+2025}=\sqrt{2026}\), so \(s(t)=\sqrt{2026}\,t\) for \(0\le t\le2\pi\).</p>`,
String.raw`<p>(c) \(t=s/\sqrt{2026}\): \(\mathbf G(s)=\sin\frac{s}{\sqrt{2026}}\mathbf i+\cos\frac{s}{\sqrt{2026}}\mathbf j+\frac{45s}{\sqrt{2026}}\mathbf k\), \(0\le s\le2\pi\sqrt{2026}\).</p>`,
String.raw`<p>(d) \(\mathbf G'(s)=\frac1{\sqrt{2026}}\big(\cos(\cdot)\mathbf i-\sin(\cdot)\mathbf j+45\mathbf k\big)\), length \(\sqrt{(1+2025)/2026}=1\).</p>`],String.raw`\(s=\sqrt{2026}\,t\); \(\mathbf G(s)=\sin\frac{s}{\sqrt{2026}}\mathbf i+\cos\frac{s}{\sqrt{2026}}\mathbf j+\frac{45s}{\sqrt{2026}}\mathbf k\)`),
E("Problem 11","Arc length parameter for a line",String.raw`<p>\(x=2t^2,\ y=3t^2,\ z=4t^2\), \(1\le t\le3\). Same four parts as Problem 9.</p>`,[String.raw`<p>(a) \(\mathbf F=t^2(2\mathbf i+3\mathbf j+4\mathbf k)\), \(\mathbf F'=2t(2\mathbf i+3\mathbf j+4\mathbf k)\). This is a straight line traced at a non-constant rate.</p>`,
String.raw`<p>(b) \(\|\mathbf F'\|=2t\sqrt{29}\) (since \(t\ge1>0\)), so \(s(t)=\int_1^t2\xi\sqrt{29}\,d\xi=\sqrt{29}(t^2-1)\).</p>`,
String.raw`<p>(c) \(t^2=1+s/\sqrt{29}\): \(\mathbf G(s)=\big(1+\tfrac{s}{\sqrt{29}}\big)(2\mathbf i+3\mathbf j+4\mathbf k)\), \(0\le s\le8\sqrt{29}\).</p>`,
String.raw`<p>(d) \(\mathbf G'(s)=\frac{1}{\sqrt{29}}(2\mathbf i+3\mathbf j+4\mathbf k)\), length \(\sqrt{29}/\sqrt{29}=1\).</p>`],String.raw`\(s=\sqrt{29}(t^2-1)\); \(\mathbf G(s)=(1+s/\sqrt{29})(2\mathbf i+3\mathbf j+4\mathbf k)\)`),
E("Problem 12","Proof",String.raw`<p>\(\mathbf F(t)\) is the position of a moving particle and \(\mathbf F\times\mathbf F'=\mathbf O\). Show the particle always moves in the same direction. (Read "direction" as: the particle moves along a fixed line through the origin.)</p>`,
[String.raw`<p>Where \(\mathbf F\neq\mathbf O\), write \(\mathbf F=r(t)\mathbf u(t)\) with \(r=\|\mathbf F\|>0\) and \(\mathbf u\) a unit vector. Then \(\mathbf F'=r'\mathbf u+r\mathbf u'\).</p>`,
String.raw`<p>\(\mathbf F\times\mathbf F'=r\mathbf u\times(r'\mathbf u+r\mathbf u')=r^2\,\mathbf u\times\mathbf u'\), since \(\mathbf u\times\mathbf u=\mathbf O\). The hypothesis gives \(\mathbf u\times\mathbf u'=\mathbf O\).</p>`,
String.raw`<p>Because \(\mathbf u\cdot\mathbf u=1\), differentiating gives \(\mathbf u\cdot\mathbf u'=0\): \(\mathbf u'\) is perpendicular to \(\mathbf u\). A vector both perpendicular and parallel to \(\mathbf u\) (cross product zero) must be \(\mathbf O\). So \(\mathbf u'=\mathbf O\) and \(\mathbf u\) is constant.</p>`,
String.raw`<p>Hence \(\mathbf F(t)=r(t)\mathbf u_0\) and \(\mathbf F'(t)=r'(t)\mathbf u_0\): position and velocity always lie along the one fixed direction \(\mathbf u_0\).</p>`],
String.raw`\(\mathbf u=\mathbf F/\|\mathbf F\|\) is constant, so the motion stays on the line through the origin in direction \(\mathbf u_0\).`)],
more:String.raw`More practice: Problems 2, 4, 6, 7, 8 and 10 follow the same patterns as 1, 3, 5, 9 and 11.`,
mistakes:[String.raw`Writing \(\mathbf F'\times\mathbf G+\mathbf G'\times\mathbf F\). The second term must be \(\mathbf F\times\mathbf G'\); swapping factors flips the sign.`,
String.raw`Forgetting the absolute value: \(\|\mathbf F'\|=2|t|\sqrt{29}\). On an interval with \(t\lt0\) you must use \(-t\).`,
String.raw`Starting the arc length integral at 0 when the parameter actually starts at another value, as in Problem 11 where it starts at \(t=1\).`],
check:[
{q:String.raw`\(\mathbf F(t)\) has constant length for all \(t\). What can you say about \(\mathbf F'(t)\)?`,o:["It is zero","It is perpendicular to F(t)","It is parallel to F(t)","Nothing in general"],a:1,why:String.raw`Differentiate \(\mathbf F\cdot\mathbf F=c\): \(2\mathbf F\cdot\mathbf F'=0\). This is the same trick used for \(\mathbf T\) and \(\mathbf N\) in 15.2.`},
{q:String.raw`The arc length parametrization \(\mathbf G(s)\) of a curve always has...`,o:["constant acceleration","unit tangent vectors","zero curvature","integer length"],a:1,why:String.raw`\(\mathbf G'(s)=\mathbf F'(t)/\|\mathbf F'(t)\|\), which has length 1.`},
{q:String.raw`\(\mathbf F(t)\) and \(\mathbf G(t)\) are vector functions. Which is correct?`,o:[String.raw`\((\mathbf F\times\mathbf G)'=\mathbf G'\times\mathbf F+\mathbf G\times\mathbf F'\)`,String.raw`\((\mathbf F\times\mathbf G)'=\mathbf F'\times\mathbf G+\mathbf F\times\mathbf G'\)`,String.raw`\((\mathbf F\times\mathbf G)'=\mathbf F'\times\mathbf G'\)`,String.raw`\((\mathbf F\cdot\mathbf G)'=\mathbf F'\cdot\mathbf G'\)`],a:1,why:String.raw`The product rule holds for the cross product as long as each factor stays in its place. The first option has both terms with the wrong sign.`}]
},
"15.2":{pages:"508–512",
idea:String.raw`<p>Velocity is the tangent vector, speed is its length. Acceleration splits into two pieces: one along the path that changes the speed, and one toward the inside of the bend that changes the direction. Curvature measures how sharply the path bends.</p>`,
body:String.raw`
<div class="def"><span class="lab">Motion along a curve</span>
<p>Position \(\mathbf F(t)\). Velocity \(\mathbf v=\mathbf F'(t)\). Speed \(v=\|\mathbf v\|=ds/dt\). Acceleration \(\mathbf a=\mathbf v'=\mathbf F''(t)\). Unit tangent \(\mathbf T=\mathbf v/v\).</p></div>
<h3>Curvature</h3>
<p>A curve bends more where its direction changes faster. The direction is \(\mathbf T\), so the <b>curvature</b> is how fast \(\mathbf T\) turns per unit distance travelled:
\[\kappa=\Big\|\frac{d\mathbf T}{ds}\Big\|.\]
We rarely have the curve in terms of \(s\), so apply the chain rule with \(ds/dt=\|\mathbf F'(t)\|\):</p>
<div class="key"><span class="lab">Curvature in terms of any parameter (book eq. 15.1)</span>
<p>\[\kappa(t)=\frac{\|\mathbf T'(t)\|}{\|\mathbf F'(t)\|}=\frac{\|\mathbf F'(t)\times\mathbf F''(t)\|}{\|\mathbf F'(t)\|^3}.\]</p>
<p>The cross-product version (Problem 13) skips computing \(\mathbf T'\), which is usually messy.</p></div>
<p>Sanity checks: a straight line has \(\kappa=0\); a circle of radius \(r\) has \(\kappa=1/r\) everywhere. Large radius, gentle bend; small radius, sharp bend.</p>
<h3>The unit normal</h3>
<p>Since \(\mathbf T\cdot\mathbf T=1\), differentiating gives \(2\mathbf T\cdot\mathbf T'=0\). So \(\mathbf T'\) is perpendicular to \(\mathbf T\). Normalizing it gives the <b>unit normal</b>
\[\mathbf N=\frac{1}{\kappa}\frac{d\mathbf T}{ds}=\frac{\mathbf T'(t)}{\|\mathbf T'(t)\|},\]
which points toward the inside of the bend.</p>
<figure class="figure"><svg viewBox="0 0 360 170" role="img" aria-label="Curve with tangent and normal vectors and acceleration split into components">
<path d="M20 150 C 90 140, 170 120, 230 70 S 330 20, 345 15" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/>
<circle cx="200" cy="96" r="4" fill="var(--u)"/>
<line x1="200" y1="96" x2="268" y2="50" stroke="var(--u)" stroke-width="2.4"/><text x="276" y="66" font-size="13" fill="var(--u)">T</text>
<line x1="200" y1="96" x2="155" y2="30" stroke="var(--u)" stroke-width="2.4"/><text x="140" y="28" font-size="13" fill="var(--u)">N</text>
<line x1="200" y1="96" x2="215" y2="25" stroke="var(--ink)" stroke-width="2"/><text x="219" y="22" font-size="13" fill="var(--ink)">a</text>
<line x1="215" y1="25" x2="243" y2="67" stroke="var(--ink-3)" stroke-dasharray="4 4"/>
<text x="20" y="20" font-size="12" fill="var(--ink-3)">a = a<tspan font-size="9" dy="3">T</tspan><tspan dy="-3"> T + a</tspan><tspan font-size="9" dy="3">N</tspan><tspan dy="-3"> N</tspan></text>
</svg><figcaption>The acceleration always lies in the plane of T and N. Its N-part points to the inside of the curve.</figcaption></figure>
<h3>Tangential and normal components of acceleration</h3>
<p>Write \(\mathbf v=v\mathbf T\) and differentiate:
\[\begin{aligned}\mathbf a&=\frac{dv}{dt}\mathbf T+v\frac{d\mathbf T}{dt}=\frac{dv}{dt}\mathbf T+v\frac{ds}{dt}\frac{d\mathbf T}{ds}\\&=\frac{dv}{dt}\mathbf T+v^2\kappa\,\mathbf N.\end{aligned}\]</p>
<div class="thm"><span class="lab">Decomposition of acceleration</span>
<p>\[\mathbf a=a_T\mathbf T+a_N\mathbf N,\qquad a_T=\frac{dv}{dt},\qquad a_N=v^2\kappa.\]
Because \(\mathbf T\perp\mathbf N\) are unit vectors, \(\|\mathbf a\|^2=a_T^2+a_N^2\).</p></div>
<p>Physically: \(a_T\) is what your car's accelerator pedal controls, and \(a_N=v^2/\rho\) (with \(\rho=1/\kappa\) the radius of curvature) is the centripetal acceleration you feel in a turn.</p>
<div class="note"><span class="lab">Fast recipe for a problem that asks for everything</span>
<ol><li>\(\mathbf v=\mathbf F'\), \(\mathbf a=\mathbf F''\), \(v=\|\mathbf v\|\).</li><li>\(a_T=dv/dt\) (or \(a_T=\mathbf a\cdot\mathbf v/v\)).</li><li>\(a_N=\sqrt{\|\mathbf a\|^2-a_T^2}\) (or \(\|\mathbf v\times\mathbf a\|/v\)).</li><li>\(\kappa=a_N/v^2\) (book eq. 15.5).</li></ol>
<p>This avoids differentiating \(\mathbf T\) entirely.</p></div>`,
formulas:[
["Velocity, speed, acceleration","\\(\\mathbf v=\\mathbf F',\\ v=\\|\\mathbf F'\\|=ds/dt,\\ \\mathbf a=\\mathbf F''\\)"],
["Curvature","\\(\\kappa=\\|d\\mathbf T/ds\\|=\\dfrac{\\|\\mathbf T'(t)\\|}{\\|\\mathbf F'(t)\\|}=\\dfrac{\\|\\mathbf F'\\times\\mathbf F''\\|}{\\|\\mathbf F'\\|^3}\\)"],
["Unit tangent and normal","\\(\\mathbf T=\\mathbf v/v,\\quad \\mathbf N=\\mathbf T'/\\|\\mathbf T'\\|\\)"],
["Acceleration components","\\(\\mathbf a=\\dfrac{dv}{dt}\\mathbf T+v^2\\kappa\\mathbf N,\\quad \\|\\mathbf a\\|^2=a_T^2+a_N^2,\\quad \\kappa=a_N/v^2\\)"]],
examples:[
E("Example 15.2","Velocity, unit tangent and curvature",String.raw`<p>\(\mathbf F(t)=[\cos t+t\sin t]\mathbf i+[\sin t-t\cos t]\mathbf j+t^2\mathbf k\), \(t\ge0\). Find \(\mathbf v\), the speed, \(\mathbf T\) and \(\kappa\).</p>`,
[String.raw`<p>\(\mathbf F'(t)=(-\sin t+\sin t+t\cos t)\mathbf i+(\cos t-\cos t+t\sin t)\mathbf j+2t\mathbf k=t\cos t\,\mathbf i+t\sin t\,\mathbf j+2t\mathbf k.\) The cancellations are the point of this example.</p>`,
String.raw`<p>Speed \(v=\sqrt{t^2\cos^2t+t^2\sin^2t+4t^2}=\sqrt5\,t\) (as \(t\ge0\)).</p>`,
String.raw`<p>\(\mathbf T=\mathbf F'/v=\frac1{\sqrt5}(\cos t\,\mathbf i+\sin t\,\mathbf j+2\mathbf k)\), and \(\mathbf T'=\frac1{\sqrt5}(-\sin t\,\mathbf i+\cos t\,\mathbf j)\), with \(\|\mathbf T'\|=1/\sqrt5\).</p>`,
String.raw`<p>\(\kappa=\dfrac{\|\mathbf T'\|}{\|\mathbf F'\|}=\dfrac{1/\sqrt5}{\sqrt5\,t}=\dfrac1{5t}\) for \(t>0\).</p>`],
String.raw`\(v=\sqrt5t\), \(\mathbf T=\frac{1}{\sqrt5}(\cos t\,\mathbf i+\sin t\,\mathbf j+2\mathbf k)\), \(\kappa=\frac1{5t}\)`),
E("Example 15.2, part 2","Same curve, via the components of acceleration",String.raw`<p>For the curve of Example 15.2, find \(a_T\), \(a_N\), write \(\mathbf a\) in terms of \(\mathbf T,\mathbf N\), and recover \(\kappa\) from \(a_N=v^2\kappa\).</p>`,
[String.raw`<p>\(a_T=\dfrac{dv}{dt}=\dfrac{d}{dt}(\sqrt5t)=\sqrt5\).</p>`,
String.raw`<p>\(\mathbf a=\mathbf F''=(\cos t-t\sin t)\mathbf i+(\sin t+t\cos t)\mathbf j+2\mathbf k\), so \(\|\mathbf a\|^2=(1+t^2)+4=5+t^2\).</p>`,
String.raw`<p>\(a_N^2=\|\mathbf a\|^2-a_T^2=t^2\), so \(a_N=t\) (positive by definition).</p>`,
String.raw`<p>\(\kappa=a_N/v^2=t/(5t^2)=1/(5t)\), matching Example 15.2 with no need for \(\mathbf T'\).</p>`],
String.raw`\(\mathbf a=\sqrt5\,\mathbf T+t\,\mathbf N\), \(\kappa=1/(5t)\)`)],
problems:[E("Problem 1","Parabola in a plane",String.raw`<p>\(\mathbf F(t)=3t\mathbf i-2\mathbf j+t^2\mathbf k\). Find velocity, speed, acceleration, curvature, \(a_T\) and \(a_N\).</p>`,[String.raw`<p>\(\mathbf v=3\mathbf i+2t\mathbf k\), \(v=\sqrt{9+4t^2}\), \(\mathbf a=2\mathbf k\).</p>`,
String.raw`<p>\(a_T=\dfrac{dv}{dt}=\dfrac{4t}{\sqrt{9+4t^2}}\).</p>`,
String.raw`<p>\(a_N=\sqrt{\|\mathbf a\|^2-a_T^2}=\sqrt{4-\dfrac{16t^2}{9+4t^2}}=\dfrac{6}{\sqrt{9+4t^2}}\).</p>`,
String.raw`<p>\(\kappa=a_N/v^2=\dfrac{6}{(9+4t^2)^{3/2}}\). Check with the cross product: \(\mathbf v\times\mathbf a=-6\mathbf j\), so \(\kappa=6/v^3\). Same.</p>`],String.raw`\(v=\sqrt{9+4t^2}\), \(a_T=\frac{4t}{\sqrt{9+4t^2}}\), \(a_N=\frac{6}{\sqrt{9+4t^2}}\), \(\kappa=\frac{6}{(9+4t^2)^{3/2}}\)`),
E("Problem 2","Spiral at constant height",String.raw`<p>\(\mathbf F(t)=t\sin t\,\mathbf i+t\cos t\,\mathbf j+\mathbf k\). Same quantities.</p>`,[String.raw`<p>\(\mathbf v=(\sin t+t\cos t)\mathbf i+(\cos t-t\sin t)\mathbf j\). Squaring and adding, the cross terms cancel: \(v=\sqrt{1+t^2}\).</p>`,
String.raw`<p>\(\mathbf a=(2\cos t-t\sin t)\mathbf i+(-2\sin t-t\cos t)\mathbf j\), \(\|\mathbf a\|^2=4+t^2\).</p>`,
String.raw`<p>\(a_T=\dfrac{t}{\sqrt{1+t^2}}\). \(a_N^2=4+t^2-\dfrac{t^2}{1+t^2}=\dfrac{(t^2+2)^2}{1+t^2}\), so \(a_N=\dfrac{t^2+2}{\sqrt{1+t^2}}\).</p>`,
String.raw`<p>\(\kappa=a_N/v^2=\dfrac{t^2+2}{(1+t^2)^{3/2}}\).</p>`],String.raw`\(v=\sqrt{1+t^2}\), \(a_T=\frac{t}{\sqrt{1+t^2}}\), \(a_N=\frac{t^2+2}{\sqrt{1+t^2}}\), \(\kappa=\frac{t^2+2}{(1+t^2)^{3/2}}\)`),
E("Problem 3","A straight line",String.raw`<p>\(\mathbf F(t)=2t\mathbf i-2t\mathbf j+t\mathbf k\). Find the velocity, speed, acceleration, curvature, \(a_T\) and \(a_N\).</p>`,[String.raw`<p>\(\mathbf v=2\mathbf i-2\mathbf j+\mathbf k\), a constant vector. Speed \(v=\sqrt{4+4+1}=3\).</p>`, String.raw`<p>\(\mathbf a=\mathbf v'=\mathbf O\). Then \(a_T=dv/dt=0\) and \(a_N=\sqrt{\|\mathbf a\|^2-a_T^2}=0\).</p>`, String.raw`<p>\(\kappa=a_N/v^2=0\). The curve is a straight line through the origin traced at constant speed, so nothing bends and nothing speeds up.</p>`],String.raw`\(v=3\), \(\mathbf a=\mathbf O\), \(a_T=a_N=0\), \(\kappa=0\)`),
E("Problem 4","Exponential spiral",String.raw`<p>\(\mathbf F(t)=e^t\sin t\,\mathbf i-\mathbf j+e^t\cos t\,\mathbf k\). Same quantities.</p>`,[String.raw`<p>\(\mathbf v=e^t(\sin t+\cos t)\mathbf i+e^t(\cos t-\sin t)\mathbf k\). \(v^2=e^{2t}[(\sin t+\cos t)^2+(\cos t-\sin t)^2]=2e^{2t}\), so \(v=\sqrt2e^t\).</p>`,
String.raw`<p>\(\mathbf a=2e^t\cos t\,\mathbf i-2e^t\sin t\,\mathbf k\), \(\|\mathbf a\|=2e^t\).</p>`,
String.raw`<p>\(a_T=\sqrt2e^t\), \(a_N=\sqrt{4e^{2t}-2e^{2t}}=\sqrt2e^t\).</p>`,
String.raw`<p>\(\kappa=\dfrac{\sqrt2e^t}{2e^{2t}}=\dfrac{e^{-t}}{\sqrt2}\). The curve is a spiral that opens up, so the curvature decreases.</p>`],String.raw`\(v=\sqrt2e^t\), \(a_T=a_N=\sqrt2e^t\), \(\kappa=e^{-t}/\sqrt2\)`),
E("Problem 5","A line traced while slowing down",String.raw`<p>\(\mathbf F(t)=3e^{-t}(\mathbf i+\mathbf j-2\mathbf k)\). Find the velocity, speed, acceleration, curvature, \(a_T\) and \(a_N\).</p>`,[String.raw`<p>\(\mathbf v=-3e^{-t}(\mathbf i+\mathbf j-2\mathbf k)\). Its length is \(3e^{-t}\sqrt{1+1+4}\), so \(v=3\sqrt6\,e^{-t}\).</p>`, String.raw`<p>\(\mathbf a=3e^{-t}(\mathbf i+\mathbf j-2\mathbf k)\), which is parallel to \(\mathbf v\) (it points the opposite way).</p>`, String.raw`<p>\(a_T=dv/dt=-3\sqrt6\,e^{-t}\). It is negative: the particle is slowing down.</p>`, String.raw`<p>\(\|\mathbf a\|=3\sqrt6e^{-t}=|a_T|\), so \(a_N=0\) and \(\kappa=0\). Every point moves along the fixed direction \(\mathbf i+\mathbf j-2\mathbf k\), so the path is a straight line.</p>`],String.raw`\(v=3\sqrt6e^{-t}\), \(a_T=-3\sqrt6e^{-t}\), \(a_N=0\), \(\kappa=0\)`),
E("Problem 6","Helix about the y-axis",String.raw`<p>A particle moves on \(\mathbf F(t)=\alpha\cos t\,\mathbf i+\beta t\,\mathbf j+\alpha\sin t\,\mathbf k\) with \(\alpha,\beta>0\) (a helix about the \(y\)-axis). Find the velocity, speed, acceleration, the tangential and normal parts of the acceleration, and the curvature.</p>`,[String.raw`<p>\(\mathbf v=-\alpha\sin t\,\mathbf i+\beta\mathbf j+\alpha\cos t\,\mathbf k\), \(v=\sqrt{\alpha^2+\beta^2}\), constant.</p>`,
String.raw`<p>\(\mathbf a=-\alpha\cos t\,\mathbf i-\alpha\sin t\,\mathbf k\), \(\|\mathbf a\|=\alpha\).</p>`,
String.raw`<p>Constant speed means \(a_T=0\), so all acceleration is normal: \(a_N=\alpha\).</p>`,
String.raw`<p>\(\kappa=\dfrac{\alpha}{\alpha^2+\beta^2}\). With \(\beta=0\) this is a circle of radius \(\alpha\) and \(\kappa=1/\alpha\), as it should be.</p>`],String.raw`\(v=\sqrt{\alpha^2+\beta^2}\), \(a_T=0\), \(a_N=\alpha\), \(\kappa=\frac{\alpha}{\alpha^2+\beta^2}\)`),
E("Problem 7","Hyperbolic path",String.raw`<p>A particle moves on \(\mathbf F(t)=2\sinh t\,\mathbf i-2\cosh t\,\mathbf k\). Find the velocity, speed, acceleration, the tangential and normal parts of the acceleration, and the curvature.</p>`,[String.raw`<p>\(\mathbf v=2\cosh t\,\mathbf i-2\sinh t\,\mathbf k\), \(v=2\sqrt{\cosh^2t+\sinh^2t}=2\sqrt{\cosh 2t}\).</p>`,
String.raw`<p>\(\mathbf a=2\sinh t\,\mathbf i-2\cosh t\,\mathbf k\). \(a_T=\dfrac{dv}{dt}=\dfrac{2\sinh2t}{\sqrt{\cosh2t}}\).</p>`,
String.raw`<p>\(\mathbf v\times\mathbf a\): only the \(\mathbf j\) component survives, \((-2\sinh t)(2\sinh t)-(2\cosh t)(-2\cosh t)=4(\cosh^2t-\sinh^2t)=4\) in size. So \(a_N=\|\mathbf v\times\mathbf a\|/v=\dfrac{2}{\sqrt{\cosh2t}}\).</p>`,
String.raw`<p>\(\kappa=\dfrac{\|\mathbf v\times\mathbf a\|}{v^3}=\dfrac{4}{8(\cosh2t)^{3/2}}=\dfrac{1}{2(\cosh2t)^{3/2}}\).</p>`],String.raw`\(v=2\sqrt{\cosh2t}\), \(a_T=\frac{2\sinh2t}{\sqrt{\cosh2t}}\), \(a_N=\frac{2}{\sqrt{\cosh2t}}\), \(\kappa=\frac{1}{2(\cosh2t)^{3/2}}\)`),
E("Problem 8","Logarithmic rate on a line",String.raw`<p>\(\mathbf F(t)=\ln t\,(\mathbf i-\mathbf j+2\mathbf k)\), \(t>0\). Find the velocity, speed, acceleration, curvature, \(a_T\) and \(a_N\).</p>`,[String.raw`<p>\(\mathbf v=\frac1t(\mathbf i-\mathbf j+2\mathbf k)\), so \(v=\frac{\sqrt6}t\).</p>`, String.raw`<p>\(\mathbf a=-\frac1{t^2}(\mathbf i-\mathbf j+2\mathbf k)\), again along the same fixed direction.</p>`, String.raw`<p>\(a_T=\frac{d}{dt}\frac{\sqrt6}t=-\frac{\sqrt6}{t^2}\). Since \(\|\mathbf a\|=\frac{\sqrt6}{t^2}=|a_T|\), \(a_N=0\).</p>`, String.raw`<p>\(\kappa=0\): one more straight line, traced at a decreasing speed.</p>`],String.raw`\(v=\sqrt6/t\), \(a_T=-\sqrt6/t^2\), \(a_N=0\), \(\kappa=0\)`),
E("Problem 9","General line through the origin",String.raw`<p>\(\mathbf F(t)=\alpha t^2\mathbf i+\beta t^2\mathbf j+\gamma t^2\mathbf k\) with \(t>0\) and \(\alpha,\beta,\gamma\) not all zero. Find the velocity, speed, acceleration, curvature, \(a_T\) and \(a_N\).</p>`,[String.raw`<p>Write \(\mathbf w=\alpha\mathbf i+\beta\mathbf j+\gamma\mathbf k\). Then \(\mathbf F=t^2\mathbf w\), \(\mathbf v=2t\mathbf w\), \(\mathbf a=2\mathbf w\).</p>`, String.raw`<p>\(v=2t\|\mathbf w\|=2t\sqrt{\alpha^2+\beta^2+\gamma^2}\), so \(a_T=2\sqrt{\alpha^2+\beta^2+\gamma^2}\).</p>`, String.raw`<p>\(\|\mathbf a\|=2\|\mathbf w\|=a_T\), so \(a_N=0\) and \(\kappa=0\).</p>`],String.raw`\(v=2t\sqrt{\alpha^2+\beta^2+\gamma^2}\), \(a_T=2\sqrt{\alpha^2+\beta^2+\gamma^2}\), \(a_N=0\), \(\kappa=0\)`),
E("Problem 10","A spiral in the yz-plane",String.raw`<p>\(\mathbf F(t)=3t\cos t\,\mathbf j-3t\sin t\,\mathbf k\), \(t\ge0\). Find the velocity, speed, acceleration, curvature, \(a_T\) and \(a_N\).</p>`,[String.raw`<p>\(\mathbf v=3(\cos t-t\sin t)\mathbf j-3(\sin t+t\cos t)\mathbf k\). Squaring and adding, the cross terms cancel: \(v^2=9(1+t^2)\), so \(v=3\sqrt{1+t^2}\).</p>`, String.raw`<p>\(\mathbf a=-3(2\sin t+t\cos t)\mathbf j-3(2\cos t-t\sin t)\mathbf k\), and \(\|\mathbf a\|^2=9(4+t^2)\).</p>`, String.raw`<p>\(a_T=\dfrac{dv}{dt}=\dfrac{3t}{\sqrt{1+t^2}}\).</p>`, String.raw`<p>\(a_N^2=\|\mathbf a\|^2-a_T^2=9(4+t^2)-\dfrac{9t^2}{1+t^2}=\dfrac{9(t^2+2)^2}{1+t^2}\), so \(a_N=\dfrac{3(t^2+2)}{\sqrt{1+t^2}}\).</p>`, String.raw`<p>\(\kappa=\dfrac{a_N}{v^2}=\dfrac{t^2+2}{3(1+t^2)^{3/2}}\). Compare Problem 2: the same spiral scaled by 3, so the curvature is divided by 3.</p>`],String.raw`\(v=3\sqrt{1+t^2}\), \(a_T=\frac{3t}{\sqrt{1+t^2}}\), \(a_N=\frac{3(t^2+2)}{\sqrt{1+t^2}}\), \(\kappa=\frac{t^2+2}{3(1+t^2)^{3/2}}\)`),
E("Problem 11","Proof: zero curvature means a straight line",String.raw`<p>Show that every straight line has curvature zero. Conversely, show that a smooth curve with curvature zero at every point is a straight line.</p>`,[String.raw`<b>Line has zero curvature.</b> A line is \(\mathbf F(t)=\mathbf P+\mathbf w\,\varphi(t)\) for fixed vectors \(\mathbf P,\mathbf w\). Then \(\mathbf F'=\varphi'\mathbf w\) and \(\mathbf F''=\varphi''\mathbf w\) are parallel, so \(\mathbf F'\times\mathbf F''=\mathbf O\) and \(\kappa=0\).`, String.raw`<b>Converse.</b> Parametrize by arc length. \(\kappa=\|d\mathbf T/ds\|=0\) for all \(s\), so \(\mathbf T\) is a constant unit vector \(\mathbf T_0\).`, String.raw`<p>Integrate \(d\mathbf G/ds=\mathbf T_0\): \(\mathbf G(s)=\mathbf G(0)+s\mathbf T_0\). That is a straight line through \(\mathbf G(0)\) in direction \(\mathbf T_0\).</p>`],String.raw`\(\kappa=0\) exactly when \(\mathbf T\) is constant, which is exactly a straight line.`),
E("Problem 12","Proof",String.raw`<p>Show that a circle of radius \(r\) has constant curvature \(1/r\).</p>`,
[String.raw`<p>Place it as \(\mathbf F(t)=r\cos t\,\mathbf i+r\sin t\,\mathbf j\) (any circle can be moved there without changing curvature).</p>`,
String.raw`<p>\(\mathbf F'=-r\sin t\,\mathbf i+r\cos t\,\mathbf j\), \(\|\mathbf F'\|=r\). \(\mathbf T=-\sin t\,\mathbf i+\cos t\,\mathbf j\), \(\mathbf T'=-\cos t\,\mathbf i-\sin t\,\mathbf j\), \(\|\mathbf T'\|=1\).</p>`,
String.raw`<p>\(\kappa=\|\mathbf T'\|/\|\mathbf F'\|=1/r\), the same for every \(t\).</p>`],
String.raw`\(\kappa=1/r\)`),
E("Problem 13","Proof",String.raw`<p>Show \(\kappa=\dfrac{\|\mathbf F'\times\mathbf F''\|}{\|\mathbf F'\|^3}\).</p>`,
[String.raw`<p>From the decomposition, \(\mathbf F'=v\mathbf T\) and \(\mathbf F''=\dfrac{dv}{dt}\mathbf T+v^2\kappa\mathbf N\).</p>`,
String.raw`<p>\(\mathbf F'\times\mathbf F''=v\dfrac{dv}{dt}(\mathbf T\times\mathbf T)+v^3\kappa(\mathbf T\times\mathbf N)=v^3\kappa\,\mathbf T\times\mathbf N.\)</p>`,
String.raw`<p>\(\mathbf T,\mathbf N\) are perpendicular unit vectors, so \(\|\mathbf T\times\mathbf N\|=1\). Hence \(\|\mathbf F'\times\mathbf F''\|=v^3\kappa\), and dividing by \(v^3=\|\mathbf F'\|^3\) gives the formula.</p>`],
String.raw`\(\|\mathbf F'\times\mathbf F''\|=v^3\kappa\), so \(\kappa=\|\mathbf F'\times\mathbf F''\|/\|\mathbf F'\|^3\).`)],
mistakes:[String.raw`Computing \(a_T\) as \(\|\mathbf a\|\). \(a_T\) is \(dv/dt\), the rate of change of speed, which can be zero even when \(\mathbf a\) is large (uniform circular motion).`,
String.raw`Using \(\kappa=\|\mathbf T'(t)\|\) without dividing by the speed. That is only right for the arc length parameter.`,
String.raw`Taking \(a_N\) negative. It is defined as \(v^2\kappa\ge0\); the direction lives in \(\mathbf N\).`],
check:[
{q:String.raw`A car drives around a curve at constant speed. Which is zero?`,o:["a_N","a_T","κ","‖a‖"],a:1,why:String.raw`\(a_T=dv/dt=0\) at constant speed. The car still accelerates, all of it toward the inside of the curve.`},
{q:String.raw`You double your speed through the same bend. \(a_N\) becomes...`,o:["twice as big","four times as big","half","unchanged"],a:1,why:String.raw`\(a_N=v^2\kappa\); curvature depends only on the path.`},
{q:String.raw`A curve has \(\mathbf F'\times\mathbf F''=\mathbf O\) for every \(t\). The curve is`,o:[String.raw`a circle`,String.raw`a helix`,String.raw`part of a straight line`,String.raw`impossible to tell`],a:2,why:String.raw`\(\kappa=\|\mathbf F'\times\mathbf F''\|/\|\mathbf F'\|^3=0\) everywhere, and zero curvature everywhere means a straight line (Problem 11).`}]
},
"15.3":{pages:"513–520",
idea:String.raw`<p>The gradient \(\nabla\varphi\) is a vector that points in the direction in which \(\varphi\) increases fastest, and its length is that fastest rate. It is always perpendicular to the level surfaces of \(\varphi\), which makes it the tool for tangent planes and normal lines.</p>`,
body:String.raw`
<p>A <b>scalar field</b> \(\varphi(x,y,z)\) attaches a number to each point: temperature in a room, pressure in a fluid, height of a hill (in 2D).</p>
<div class="def"><span class="lab">Gradient</span>
<p>\[\nabla\varphi=\frac{\partial\varphi}{\partial x}\mathbf i+\frac{\partial\varphi}{\partial y}\mathbf j+\frac{\partial\varphi}{\partial z}\mathbf k.\]
Read \(\nabla\) as "del". The gradient is linear: \(\nabla(\varphi+\psi)=\nabla\varphi+\nabla\psi\), \(\nabla(c\varphi)=c\nabla\varphi\).</p></div>
<h3>Directional derivative</h3>
<p>Stand at \(P_0\) and walk along a unit vector \(\mathbf u=a\mathbf i+b\mathbf j+c\mathbf k\). Your path is \(x=x_0+at,\ y=y_0+bt,\ z=z_0+ct\). The rate of change of \(\varphi\) you experience at \(t=0\) is, by the chain rule,</p>
<div class="key"><span class="lab">Directional derivative (book eq. 15.6)</span>
<p>\[D_{\mathbf u}\varphi(P_0)=\nabla\varphi(P_0)\cdot\mathbf u.\]
If the direction is given by a vector that is not unit length, divide it by its length first.</p></div>
<p>Since \(\nabla\varphi\cdot\mathbf u=\|\nabla\varphi\|\cos\theta\), where \(\theta\) is the angle between them:</p>
<div class="thm"><span class="lab">Theorem 15.1, steepest ascent</span>
<p>If \(\nabla\varphi(P_0)\neq\mathbf O\), then at \(P_0\) the rate of change is largest in the direction of \(\nabla\varphi(P_0)\), with maximum value \(\|\nabla\varphi(P_0)\|\), and smallest in the direction \(-\nabla\varphi(P_0)\), with minimum value \(-\|\nabla\varphi(P_0)\|\). Perpendicular to the gradient the rate is 0.</p></div>
<h3>Level surfaces, tangent planes, normal lines</h3>
<p>A <b>level surface</b> is the set \(\varphi(x,y,z)=k\). For \(\varphi=x^2+y^2+z^2\), the level surface \(\varphi=4\) is the sphere of radius 2. (\(\varphi=0\) is just a point, \(\varphi=-4\) is empty.)</p>
<div class="thm"><span class="lab">Theorem 15.2, gradient is normal to level surfaces</span>
<p>If \(\nabla\varphi(P)\neq\mathbf O\), then \(\nabla\varphi(P)\) is normal to the level surface \(\varphi=k\) through \(P\).</p></div>
<p><b>Why.</b> Take any curve \((x(t),y(t),z(t))\) lying in the surface. Then \(\varphi(x(t),y(t),z(t))=k\) for all \(t\), and differentiating, \(\nabla\varphi\cdot(x'\mathbf i+y'\mathbf j+z'\mathbf k)=0\). So \(\nabla\varphi\) is perpendicular to the tangent of every curve in the surface through \(P\), which means perpendicular to the tangent plane.</p>
<figure class="figure"><svg viewBox="0 0 360 200" role="img" aria-label="Level curves with gradient arrows perpendicular to them">
<g fill="none" stroke="currentColor" opacity=".45"><ellipse cx="180" cy="100" rx="40" ry="20"/><ellipse cx="180" cy="100" rx="80" ry="40"/><ellipse cx="180" cy="100" rx="120" ry="60"/><ellipse cx="180" cy="100" rx="160" ry="80"/></g>
<g stroke="var(--u)" stroke-width="2.2" fill="var(--u)">
<line x1="260" y1="100" x2="300" y2="100"/><path d="M300 100 l-8 -4 v8z"/>
<line x1="180" y1="60" x2="180" y2="28"/><path d="M180 28 l-4 8 h8z"/>
<line x1="236.6" y1="128.3" x2="252" y2="159"/><path d="M252 159 L244.4 152.8 L251.6 149.2z"/>
</g>
<text x="8" y="196" font-size="12" fill="var(--ink-3)">level curves of φ = x²/4 + y²</text>
<text x="290" y="90" font-size="12" fill="var(--u)">∇φ</text></svg>
<figcaption>Gradient arrows cross every level curve at right angles, pointing toward higher values.</figcaption></figure>
<div class="key"><span class="lab">Tangent plane and normal line at \(P_0=(x_0,y_0,z_0)\) on \(\varphi=k\)</span>
<p>Tangent plane (book eq. 15.9): \[\varphi_x(P_0)(x-x_0)+\varphi_y(P_0)(y-y_0)+\varphi_z(P_0)(z-z_0)=0.\]
Normal line (book eq. 15.10): \[x=x_0+\varphi_x(P_0)t,\quad y=y_0+\varphi_y(P_0)t,\quad z=z_0+\varphi_z(P_0)t.\]</p></div>
<p>For a surface given as \(z=f(x,y)\), first rewrite it as \(\varphi=z-f(x,y)=0\). Where \(\nabla\varphi=\mathbf O\) (like the tip of a cone) there may be no tangent plane at all.</p>
<p>In two variables everything is the same with one dimension less: \(\nabla\varphi(x,y)\) is normal to the level curve \(\varphi=k\).</p>`,
formulas:[
["Gradient","\\(\\nabla\\varphi=\\varphi_x\\mathbf i+\\varphi_y\\mathbf j+\\varphi_z\\mathbf k\\)"],
["Directional derivative","\\(D_{\\mathbf u}\\varphi=\\nabla\\varphi\\cdot\\mathbf u\\quad(\\|\\mathbf u\\|=1)\\)"],
["Max and min rate","\\(\\max=\\|\\nabla\\varphi\\|\\ \\text{along }\\nabla\\varphi;\\ \\min=-\\|\\nabla\\varphi\\|\\ \\text{along }-\\nabla\\varphi\\)"],
["Tangent plane","\\(\\nabla\\varphi(P_0)\\cdot(x-x_0,\\,y-y_0,\\,z-z_0)=0\\)"],
["Normal line","\\((x,y,z)=P_0+t\\,\\nabla\\varphi(P_0)\\)"]],
examples:[
E("Example 15.3","Directional derivative",String.raw`<p>\(\varphi=x^2y-xe^z\), \(P_0=(2,-1,\pi)\), \(\mathbf u=\frac1{\sqrt6}(\mathbf i-2\mathbf j+\mathbf k)\). Find \(D_{\mathbf u}\varphi(P_0)\).</p>`,
[String.raw`<p>\(\nabla\varphi=(2xy-e^z)\mathbf i+x^2\mathbf j-xe^z\mathbf k\).</p>`,
String.raw`<p>At \(P_0\): \(\nabla\varphi=(-4-e^\pi)\mathbf i+4\mathbf j-2e^\pi\mathbf k\).</p>`,
String.raw`<p>\(\mathbf u\) is already a unit vector (\(\sqrt{1+4+1}=\sqrt6\)). Dot: \(\frac1{\sqrt6}\big[(-4-e^\pi)-8-2e^\pi\big]=\frac{-12-3e^\pi}{\sqrt6}\).</p>`],
String.raw`\(D_{\mathbf u}\varphi(P_0)=-\dfrac{3(4+e^\pi)}{\sqrt6}\)`),
E("Example 15.4","Maximum rate of change",String.raw`<p>\(\varphi=xyz\), \(P_0=(2,1,4)\). In which direction does \(\varphi\) increase fastest at \(P_0\), and how fast?</p>`,
[String.raw`<p>\(\nabla\varphi=yz\mathbf i+xz\mathbf j+xy\mathbf k\), so \(\nabla\varphi(P_0)=4\mathbf i+8\mathbf j+2\mathbf k\).</p>`,
String.raw`<p>Fastest increase is along this vector, at rate \(\|\nabla\varphi(P_0)\|=\sqrt{16+64+4}=\sqrt{84}\).</p>`],
String.raw`Direction \(4\mathbf i+8\mathbf j+2\mathbf k\), rate \(\sqrt{84}=2\sqrt{21}\)`),
E("Example 15.5","Tangent plane to a cone",String.raw`<p>The cone \(\varphi=z-\sqrt{x^2+y^2}=0\). Find the tangent plane and normal line at \((1,1,\sqrt2)\).</p>`,
[String.raw`<p>\(\nabla\varphi=-\dfrac{x}{\sqrt{x^2+y^2}}\mathbf i-\dfrac{y}{\sqrt{x^2+y^2}}\mathbf j+\mathbf k\). At the point, \(\sqrt{x^2+y^2}=\sqrt2\): \(\nabla\varphi=-\tfrac1{\sqrt2}\mathbf i-\tfrac1{\sqrt2}\mathbf j+\mathbf k\).</p>`,
String.raw`<p>Tangent plane: \(-\tfrac1{\sqrt2}(x-1)-\tfrac1{\sqrt2}(y-1)+(z-\sqrt2)=0\). Multiply by \(-\sqrt2\): \(x+y-\sqrt2z=0\).</p>`,
String.raw`<p>Normal line: \(x=1-\tfrac{t}{\sqrt2},\ y=1-\tfrac{t}{\sqrt2},\ z=\sqrt2+t\).</p>`,
String.raw`<p>Note: at the vertex the gradient is undefined, and indeed the cone has no tangent plane there.</p>`],
String.raw`Plane \(x+y-\sqrt2z=0\); line \((1,1,\sqrt2)+t(-\tfrac1{\sqrt2},-\tfrac1{\sqrt2},1)\)`)],
problems:[E("Problem 1","Gradient and extreme rates",String.raw`<p>Let \(\varphi=xyz\). Find \(\nabla\varphi\) at \((1,1,1)\), and the largest and smallest rates of change of \(\varphi\) there.</p>`,[String.raw`<p>\(\nabla\varphi=yz\mathbf i+xz\mathbf j+xy\mathbf k\). At \((1,1,1)\) this is \(\mathbf i+\mathbf j+\mathbf k\).</p>`, String.raw`<p>The largest rate is \(\|\nabla\varphi\|=\sqrt3\), in the direction \(\mathbf i+\mathbf j+\mathbf k\). The smallest is \(-\sqrt3\), in the direction \(-(\mathbf i+\mathbf j+\mathbf k)\).</p>`],String.raw`\(\nabla\varphi(1,1,1)=\mathbf i+\mathbf j+\mathbf k\); max \(\sqrt3\), min \(-\sqrt3\)`),
E("Problem 2","Gradient and extreme rates",String.raw`<p>Let \(\varphi=x^2y-\sin(xz)\). Find \(\nabla\varphi\) at \((1,-1,\pi/4)\), and the largest and smallest rates of change of \(\varphi\) there.</p>`,[String.raw`<p>\(\nabla\varphi=(2xy-z\cos xz)\mathbf i+x^2\mathbf j-x\cos(xz)\mathbf k\).</p>`,
String.raw`<p>At the point \(xz=\pi/4\), \(\cos(\pi/4)=\tfrac{\sqrt2}2\): \(\nabla\varphi=\big(-2-\tfrac{\sqrt2\pi}{8}\big)\mathbf i+\mathbf j-\tfrac{\sqrt2}{2}\mathbf k\).</p>`,
String.raw`<p>\(\|\nabla\varphi\|^2=\big(2+\tfrac{\sqrt2\pi}8\big)^2+1+\tfrac12\). Max rate \(=\|\nabla\varphi\|\approx2.83\), min rate \(=-\|\nabla\varphi\|\).</p>`],String.raw`\(\nabla\varphi=(-2-\frac{\sqrt2\pi}{8})\mathbf i+\mathbf j-\frac{\sqrt2}{2}\mathbf k\); max \(\sqrt{(2+\frac{\sqrt2\pi}8)^2+\frac32}\approx2.83\), min is its negative.`),
E("Problem 3","Gradient and extreme rates",String.raw`<p>Let \(\varphi=2xy+xe^z\). Find \(\nabla\varphi\) at \((-2,1,6)\), and the largest and smallest rates of change of \(\varphi\) there.</p>`,[String.raw`<p>\(\nabla\varphi=(2y+e^z)\mathbf i+2x\mathbf j+xe^z\mathbf k\).</p>`,
String.raw`<p>At the point: \((2+e^6)\mathbf i-4\mathbf j-2e^6\mathbf k\).</p>`,
String.raw`<p>\(\|\nabla\varphi\|=\sqrt{(2+e^6)^2+16+4e^{12}}=\sqrt{5e^{12}+4e^6+20}\).</p>`],String.raw`Max \(\sqrt{5e^{12}+4e^6+20}\), min \(-\sqrt{5e^{12}+4e^6+20}\)`),
E("Problem 4","Gradient and extreme rates",String.raw`<p>Let \(\varphi=\cos(xyz)\). Find \(\nabla\varphi\) at \((-1,1,\pi/2)\), and the largest and smallest rates of change of \(\varphi\) there.</p>`,[String.raw`<p>Chain rule: \(\nabla\varphi=-\sin(xyz)\,(yz\mathbf i+xz\mathbf j+xy\mathbf k)\).</p>`, String.raw`<p>At the point \(xyz=-\pi/2\), so \(-\sin(xyz)=-\sin(-\pi/2)=1\). And \(yz=\pi/2\), \(xz=-\pi/2\), \(xy=-1\).</p>`, String.raw`<p>\(\nabla\varphi=\tfrac\pi2\mathbf i-\tfrac\pi2\mathbf j-\mathbf k\), with length \(\sqrt{\tfrac{\pi^2}4+\tfrac{\pi^2}4+1}=\sqrt{1+\tfrac{\pi^2}2}\approx2.44\).</p>`],String.raw`\(\nabla\varphi=\frac\pi2\mathbf i-\frac\pi2\mathbf j-\mathbf k\); max \(\sqrt{1+\pi^2/2}\approx2.44\), min is its negative`),
E("Problem 5","Gradient and extreme rates",String.raw`<p>Let \(\varphi=\cosh(2xy)-\sinh z\). Find \(\nabla\varphi\) at \((0,1,1)\), and the largest and smallest rates of change of \(\varphi\) there.</p>`,[String.raw`<p>\(\nabla\varphi=2y\sinh(2xy)\mathbf i+2x\sinh(2xy)\mathbf j-\cosh z\,\mathbf k\).</p>`,
String.raw`<p>At \((0,1,1)\), \(\sinh0=0\): \(\nabla\varphi=-\cosh1\,\mathbf k\).</p>`],String.raw`Max \(\cosh 1\) (in direction \(-\mathbf k\)), min \(-\cosh1\) (direction \(\mathbf k\))`),
E("Problem 6","Gradient and extreme rates",String.raw`<p>Let \(\varphi=x^2+y^2+z^2\). Find \(\nabla\varphi\) at \((2,2,2)\), and the largest and smallest rates of change of \(\varphi\) there.</p>`,[String.raw`<p>\(\nabla\varphi=2x\mathbf i+2y\mathbf j+2z\mathbf k=4\mathbf i+4\mathbf j+4\mathbf k\) at the point. It points straight away from the origin, as you would expect for distance squared.</p>`, String.raw`<p>Largest rate \(\|\nabla\varphi\|=4\sqrt3\); smallest \(-4\sqrt3\).</p>`],String.raw`\(\nabla\varphi=4(\mathbf i+\mathbf j+\mathbf k)\); max \(4\sqrt3\), min \(-4\sqrt3\)`),
E("Problem 7","Directional derivative",String.raw`<p>Find the directional derivative of \(\varphi=8xy^2-xz\) in the direction of the unit vector \(\frac1{\sqrt3}(\mathbf i+\mathbf j+\mathbf k)\).</p>`,[String.raw`<p>\(\nabla\varphi=(8y^2-z)\mathbf i+16xy\mathbf j-x\mathbf k\).</p>`,
String.raw`<p>The direction is already unit. Dot: \(\frac1{\sqrt3}(8y^2-z+16xy-x)\). No point is given, so the answer is a function of position.</p>`],String.raw`\(D_{\mathbf u}\varphi=\frac{1}{\sqrt3}(8y^2+16xy-x-z)\)`),
E("Problem 8","Directional derivative",String.raw`<p>Find the directional derivative of \(\varphi=\cos(x-y)+e^z\) in the direction of \(\mathbf i-\mathbf j+2\mathbf k\).</p>`,[String.raw`<p>The vector has length \(\sqrt6\), so \(\mathbf u=\frac1{\sqrt6}(\mathbf i-\mathbf j+2\mathbf k)\).</p>`, String.raw`<p>\(\nabla\varphi=-\sin(x-y)\mathbf i+\sin(x-y)\mathbf j+e^z\mathbf k\).</p>`, String.raw`<p>Dot: \(\frac1{\sqrt6}\big(-\sin(x-y)-\sin(x-y)+2e^z\big)=\frac{2}{\sqrt6}\big(e^z-\sin(x-y)\big)\).</p>`],String.raw`\(D_{\mathbf u}\varphi=\frac{2}{\sqrt6}\big(e^z-\sin(x-y)\big)\)`),
E("Problem 9","Directional derivative",String.raw`<p>Find the directional derivative of \(\varphi=x^2yz^3\) in the direction of \(2\mathbf j+\mathbf k\).</p>`,[String.raw`<p>Normalize: \(\mathbf u=\frac1{\sqrt5}(2\mathbf j+\mathbf k)\).</p>`,
String.raw`<p>\(\nabla\varphi=2xyz^3\mathbf i+x^2z^3\mathbf j+3x^2yz^2\mathbf k\).</p>`,
String.raw`<p>\(D_{\mathbf u}\varphi=\frac1{\sqrt5}(2x^2z^3+3x^2yz^2)=\frac{x^2z^2(2z+3y)}{\sqrt5}\).</p>`],String.raw`\(\frac{x^2z^2(3y+2z)}{\sqrt5}\)`),
E("Problem 10","Directional derivative",String.raw`<p>Find the directional derivative of \(\varphi=yz+xz+xy\) in the direction of \(\mathbf i-4\mathbf k\).</p>`,[String.raw`<p>Normalize: \(\|\mathbf i-4\mathbf k\|=\sqrt{17}\), so \(\mathbf u=\frac1{\sqrt{17}}(\mathbf i-4\mathbf k)\).</p>`, String.raw`<p>\(\nabla\varphi=(y+z)\mathbf i+(x+z)\mathbf j+(x+y)\mathbf k\).</p>`, String.raw`<p>Dot: \(\frac1{\sqrt{17}}\big[(y+z)-4(x+y)\big]=\frac{z-4x-3y}{\sqrt{17}}\).</p>`],String.raw`\(D_{\mathbf u}\varphi=\frac{z-4x-3y}{\sqrt{17}}\)`),
E("Problem 11","Tangent plane to a sphere",String.raw`<p>Find the tangent plane and the normal line to the sphere \(x^2+y^2+z^2=4\) at \((1,1,\sqrt2)\).</p>`,[String.raw`<p>\(\varphi=x^2+y^2+z^2\), \(\nabla\varphi=2x\mathbf i+2y\mathbf j+2z\mathbf k=2\mathbf i+2\mathbf j+2\sqrt2\mathbf k\) at the point.</p>`,
String.raw`<p>Plane: \(2(x-1)+2(y-1)+2\sqrt2(z-\sqrt2)=0\), i.e. \(x+y+\sqrt2z=4\).</p>`,
String.raw`<p>Normal line: \(x=1+2t,\ y=1+2t,\ z=\sqrt2+2\sqrt2t\). It passes through the origin (at \(t=-\tfrac12\)), as every normal to a sphere does.</p>`],String.raw`Plane \(x+y+\sqrt2z=4\); line \((1+2t,\,1+2t,\,\sqrt2+2\sqrt2t)\)`),
E("Problem 12","Tangent plane to a graph",String.raw`<p>Find the tangent plane and the normal line to the surface \(z=x^2+y\) at \((-1,1,2)\).</p>`,[String.raw`<p>Rewrite as \(\varphi=x^2+y-z=0\). \(\nabla\varphi=2x\mathbf i+\mathbf j-\mathbf k=-2\mathbf i+\mathbf j-\mathbf k\) at the point.</p>`,
String.raw`<p>Plane: \(-2(x+1)+(y-1)-(z-2)=0\), i.e. \(2x-y+z=-1\).</p>`,
String.raw`<p>Normal line: \(x=-1-2t,\ y=1+t,\ z=2-t\).</p>`],String.raw`Plane \(2x-y+z=-1\); line \((-1-2t,\,1+t,\,2-t)\)`),
E("Problem 13","Tangent plane to a cone",String.raw`<p>Find the tangent plane and the normal line to the cone \(z^2=x^2-y^2\) at \((1,1,0)\).</p>`,[String.raw`<p>\(\varphi=x^2-y^2-z^2=0\), \(\nabla\varphi=2x\mathbf i-2y\mathbf j-2z\mathbf k=2\mathbf i-2\mathbf j\) at the point.</p>`,
String.raw`<p>Plane: \(2(x-1)-2(y-1)=0\), i.e. \(x=y\). (A vertical plane, since the normal has no \(z\)-part.)</p>`,
String.raw`<p>Normal line: \(x=1+2t,\ y=1-2t,\ z=0\).</p>`],String.raw`Plane \(x-y=0\); line \((1+2t,\,1-2t,\,0)\)`),
E("Problem 14","Tangent plane to a cone",String.raw`<p>Find the tangent plane and normal line to \(x^2-y^2+z^2=0\) at \((1,1,0)\).</p>`,[String.raw`<p>\(\varphi=x^2-y^2+z^2\), \(\nabla\varphi=2x\mathbf i-2y\mathbf j+2z\mathbf k=2\mathbf i-2\mathbf j\) at the point.</p>`, String.raw`<p>Plane: \(2(x-1)-2(y-1)+0\cdot z=0\), so \(x=y\).</p>`, String.raw`<p>Normal line: \(x=1+2t,\ y=1-2t,\ z=0\).</p>`],String.raw`Plane \(x-y=0\); line \((1+2t,\ 1-2t,\ 0)\)`),
E("Problem 15","Tangent plane, implicit surface",String.raw`<p>Find the tangent plane and the normal line to the surface \(2x-\cos(xyz)=3\) at \((1,\pi,1)\).</p>`,[String.raw`<p>\(\nabla\varphi=(2+yz\sin xyz)\mathbf i+xz\sin(xyz)\mathbf j+xy\sin(xyz)\mathbf k\). At the point \(xyz=\pi\), \(\sin\pi=0\): \(\nabla\varphi=2\mathbf i\).</p>`,
String.raw`<p>Plane: \(2(x-1)=0\), i.e. \(x=1\). Normal line: \(x=1+2t,\ y=\pi,\ z=1\).</p>`],String.raw`Plane \(x=1\); line \((1+2t,\ \pi,\ 1)\)`),
E("Problem 16","Tangent plane to a rounded box",String.raw`<p>Find the tangent plane and normal line to \(3x^4+3y^4+6z^4=12\) at \((1,1,1)\).</p>`,[String.raw`<p>First check the point is on the surface: \(3+3+6=12\). Good.</p>`, String.raw`<p>\(\nabla\varphi=12x^3\mathbf i+12y^3\mathbf j+24z^3\mathbf k=12\mathbf i+12\mathbf j+24\mathbf k\) at the point. Any multiple works as a normal, so use \(\mathbf i+\mathbf j+2\mathbf k\).</p>`, String.raw`<p>Plane: \((x-1)+(y-1)+2(z-1)=0\), so \(x+y+2z=4\). Normal line: \(x=1+t,\ y=1+t,\ z=1+2t\).</p>`],String.raw`Plane \(x+y+2z=4\); line \((1+t,\ 1+t,\ 1+2t)\)`),
E("Problem 17","Concept",String.raw`<p>\(\nabla\varphi=\mathbf i+\mathbf k\) everywhere. What are the level surfaces of \(\varphi\)?</p>`,
[String.raw`<p>\(\varphi_x=1,\ \varphi_y=0,\ \varphi_z=1\), so \(\varphi=x+z+C\).</p>`,
String.raw`<p>Level surfaces \(x+z=\text{const}\): parallel planes, all with normal \(\mathbf i+\mathbf k\). That matches Theorem 15.2: the gradient is normal to each one.</p>`],
String.raw`Parallel planes \(x+z=c\) with normal \(\mathbf i+\mathbf k\).`)],
mistakes:[String.raw`Using a direction vector that is not unit length in \(D_{\mathbf u}\varphi\). Divide by its length first, as in Problem 9.`,
String.raw`For \(z=f(x,y)\), using \(\nabla f\) (a 2D vector) as the normal. Use \(\nabla(z-f)\) or \(\nabla(f-z)\) in 3D.`,
String.raw`Writing the normal line with the point and direction swapped. Point \(P_0\) plus \(t\) times \(\nabla\varphi(P_0)\).`],
check:[
{q:String.raw`At a point, \(\nabla T=3\mathbf i-4\mathbf k\). The largest rate of change of \(T\) there is`,o:["3","5","7","−4"],a:1,why:String.raw`\(\|\nabla T\|=\sqrt{9+16}=5\).`},
{q:String.raw`Moving along a level curve of \(\varphi\), the directional derivative is`,o:["‖∇φ‖","0","negative","undefined"],a:1,why:"On a level curve φ does not change, and the tangent is perpendicular to ∇φ."},
{q:String.raw`At a point \(P\), \(\nabla\varphi(P)=\mathbf O\). Then the directional derivative of \(\varphi\) at \(P\)`,o:[String.raw`is 0 in every direction`,String.raw`is largest along \(\mathbf i\)`,String.raw`does not exist`,String.raw`depends on the direction`],a:0,why:String.raw`\(D_{\mathbf u}\varphi=\nabla\varphi\cdot\mathbf u=0\) for every \(\mathbf u\). Such points are the candidates for maxima, minima and saddles.`}]
},
"15.4":{pages:"520–525",
idea:String.raw`<p>Picture \(\mathbf F\) as the velocity of a fluid. The divergence says how much fluid is being created (flowing out) per unit volume at a point. The curl says how fast, and about which axis, a tiny paddle wheel would spin there.</p>`,
body:String.raw`
<div class="def"><span class="lab">Divergence and curl of \(\mathbf F=f\mathbf i+g\mathbf j+h\mathbf k\)</span>
<p>\[\nabla\cdot\mathbf F=\frac{\partial f}{\partial x}+\frac{\partial g}{\partial y}+\frac{\partial h}{\partial z}\quad(\text{a scalar})\]
\[\begin{aligned}\nabla\times\mathbf F&=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ f&g&h\end{vmatrix}\\&=\Big(\frac{\partial h}{\partial y}-\frac{\partial g}{\partial z}\Big)\mathbf i+\Big(\frac{\partial f}{\partial z}-\frac{\partial h}{\partial x}\Big)\mathbf j\\&\quad+\Big(\frac{\partial g}{\partial x}-\frac{\partial f}{\partial y}\Big)\mathbf k\end{aligned}\]</p></div>
<p>Treat \(\nabla=\partial_x\mathbf i+\partial_y\mathbf j+\partial_z\mathbf k\) as if it were a vector whose "multiplication" means differentiation: \(\nabla\varphi\) is the gradient, \(\nabla\cdot\mathbf F\) the divergence, \(\nabla\times\mathbf F\) the curl. Expanding the determinant along the first row is the safest way to get the curl signs right.</p>
<div class="thm"><span class="lab">Theorem 15.3, two identities that are always zero</span>
<p>For fields with continuous second partials:
\[\nabla\cdot(\nabla\times\mathbf F)=0,\qquad\nabla\times(\nabla\varphi)=\mathbf O.\]</p>
<p>Both follow from equality of mixed partials (\(\varphi_{xy}=\varphi_{yx}\) and so on), which cancel in pairs. The memory aid: "\(\nabla\times\nabla\)" is a vector crossed with itself, and "\(\nabla\cdot(\nabla\times\cdot)\)" is a vector dotted with something perpendicular to it.</p></div>
<p>These identities have big consequences in Chapter 16. A gradient field has zero curl, and (on nice regions) a zero-curl field is a gradient. So \(\nabla\times\mathbf F=\mathbf O\) is the test for a <b>conservative</b> field.</p>
<h3>What divergence means physically</h3>
<p>Take a tiny box of sides \(\Delta x,\Delta y,\Delta z\) in a flow with velocity \(\mathbf F\). Fluid leaving through the right face minus fluid entering through the left face is about \([f(x+\Delta x,y,z)-f(x,y,z)]\Delta y\Delta z\). Adding the three pairs of faces and dividing by the volume \(\Delta x\Delta y\Delta z\), in the limit you get exactly \(f_x+g_y+h_z\). So</p>
<p class="idea">\(\nabla\cdot\mathbf F\) is the net outward flux per unit volume. Positive: a source. Negative: a sink. Zero everywhere: the flow is incompressible.</p>
<h3>What curl means physically</h3>
<p>For a body rotating with angular velocity \(\boldsymbol\Omega=a\mathbf i+b\mathbf j+c\mathbf k\), each point \(\mathbf R\) moves with velocity \(\mathbf T=\boldsymbol\Omega\times\mathbf R=(bz-cy)\mathbf i+(cx-az)\mathbf j+(ay-bx)\mathbf k\). Compute its curl: \(\nabla\times\mathbf T=2a\mathbf i+2b\mathbf j+2c\mathbf k=2\boldsymbol\Omega\). So</p>
<p class="idea">\(\tfrac12\nabla\times\mathbf F\) is the local angular velocity of the flow. A flow with \(\nabla\times\mathbf F=\mathbf O\) is called <b>irrotational</b>.</p>
<div class="w" data-w="vfield"></div>
<p>Notice in the widget: the shear flow \(\mathbf F=y\mathbf i\) has all its arrows parallel, yet it has nonzero curl, because the top moves faster than the bottom and a paddle wheel gets turned. The vortex \((-y\mathbf i+x\mathbf j)/(x^2+y^2)\) goes around in circles, yet its curl is zero away from the origin. Curl is about local spin, not about global circling.</p>
<h3>Product rules worth knowing (Problem 13)</h3>
<p>\[\nabla\cdot(\varphi\mathbf F)=\nabla\varphi\cdot\mathbf F+\varphi\,\nabla\cdot\mathbf F\] \[\nabla\times(\varphi\mathbf F)=\nabla\varphi\times\mathbf F+\varphi\,\nabla\times\mathbf F.\]
And the Laplacian: \(\nabla\cdot\nabla\varphi=\nabla^2\varphi=\varphi_{xx}+\varphi_{yy}+\varphi_{zz}\), which drives the heat and Laplace equations later.</p>`,
formulas:[
["Divergence","\\(\\nabla\\cdot\\mathbf F=f_x+g_y+h_z\\)"],
["Curl","\\(\\nabla\\times\\mathbf F=(h_y-g_z)\\mathbf i+(f_z-h_x)\\mathbf j+(g_x-f_y)\\mathbf k\\)"],
["Zero identities","\\(\\nabla\\cdot(\\nabla\\times\\mathbf F)=0,\\quad \\nabla\\times\\nabla\\varphi=\\mathbf O\\)"],
["Rigid rotation","\\(\\mathbf T=\\boldsymbol\\Omega\\times\\mathbf R\\Rightarrow\\nabla\\times\\mathbf T=2\\boldsymbol\\Omega\\)"],
["Product rules","\\(\\nabla\\cdot(\\varphi\\mathbf F)=\\nabla\\varphi\\cdot\\mathbf F+\\varphi\\nabla\\cdot\\mathbf F,\\ \\nabla\\times(\\varphi\\mathbf F)=\\nabla\\varphi\\times\\mathbf F+\\varphi\\nabla\\times\\mathbf F\\)"],
["Laplacian","\\(\\nabla^2\\varphi=\\nabla\\cdot\\nabla\\varphi=\\varphi_{xx}+\\varphi_{yy}+\\varphi_{zz}\\)"]],
examples:[
E("Text example A","Curl of a gradient by direct computation",String.raw`<p>Show \(\nabla\times(\nabla\varphi)=\mathbf O\) for any \(\varphi\) with continuous second partials.</p>`,
[String.raw`<p>\(\nabla\varphi=\varphi_x\mathbf i+\varphi_y\mathbf j+\varphi_z\mathbf k\). Its curl has \(\mathbf i\)-component \(\partial_y\varphi_z-\partial_z\varphi_y=\varphi_{zy}-\varphi_{yz}\).</p>`,
String.raw`<p>The other components are \(\varphi_{xz}-\varphi_{zx}\) and \(\varphi_{yx}-\varphi_{xy}\).</p>`,
String.raw`<p>Continuous second partials means mixed partials are equal (Clairaut), so each component is 0.</p>`],
String.raw`\(\nabla\times\nabla\varphi=\mathbf O\).`),
E("Text example B","Curl of a rotation",String.raw`<p>A rigid body spins with angular velocity \(\boldsymbol\Omega=a\mathbf i+b\mathbf j+c\mathbf k\) about an axis through the origin. Show the velocity field \(\mathbf T=\boldsymbol\Omega\times\mathbf R\) has \(\nabla\times\mathbf T=2\boldsymbol\Omega\).</p>`,
[String.raw`<p>\(\mathbf T=(bz-cy)\mathbf i+(cx-az)\mathbf j+(ay-bx)\mathbf k\).</p>`,
String.raw`<p>\(\mathbf i\): \(\partial_y(ay-bx)-\partial_z(cx-az)=a+a=2a\). \(\mathbf j\): \(\partial_z(bz-cy)-\partial_x(ay-bx)=b+b=2b\). \(\mathbf k\): \(\partial_x(cx-az)-\partial_y(bz-cy)=c+c=2c\).</p>`],
String.raw`\(\nabla\times\mathbf T=2\boldsymbol\Omega\), so \(\boldsymbol\Omega=\frac12\nabla\times\mathbf T\).`)],
problems:[E("Problem 1","Divergence and curl",String.raw`<p>For \(\mathbf F=x\mathbf i+y\mathbf j+2z\mathbf k\), compute \(\nabla\cdot\mathbf F\) and \(\nabla\times\mathbf F\), and check that \(\nabla\cdot(\nabla\times\mathbf F)=0\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=1+1+2=4\). The field spreads out at the same rate everywhere.</p>`, String.raw`<p>Each component depends only on its own variable, so every cross partial is 0: \(\nabla\times\mathbf F=\mathbf O\), and its divergence is 0 too.</p>`, String.raw`<p>In fact \(\mathbf F=\nabla(\tfrac12x^2+\tfrac12y^2+z^2)\), a gradient, which is why the curl vanishes.</p>`],String.raw`\(\nabla\cdot\mathbf F=4\), \(\nabla\times\mathbf F=\mathbf O\)`),
E("Problem 2","Divergence and curl",String.raw`<p>For \(\mathbf F=\sinh(xyz)\mathbf j\), compute \(\nabla\cdot\mathbf F\) and \(\nabla\times\mathbf F\), and check that \(\nabla\cdot(\nabla\times\mathbf F)=0\).</p>`,[String.raw`<p>Only \(g=\sinh(xyz)\) is nonzero. \(\nabla\cdot\mathbf F=g_y=xz\cosh(xyz)\).</p>`, String.raw`<p>\(\nabla\times\mathbf F=(0-g_z)\mathbf i+(0-0)\mathbf j+(g_x-0)\mathbf k=-xy\cosh(xyz)\mathbf i+yz\cosh(xyz)\mathbf k\).</p>`, String.raw`<p>Divergence of the curl: \(\frac{\partial}{\partial x}[-xy\cosh(xyz)]+\frac{\partial}{\partial z}[yz\cosh(xyz)]\). Each equals \(\mp\big(y\cosh(xyz)+xy^2z\sinh(xyz)\big)\), so they cancel.</p>`],String.raw`\(\nabla\cdot\mathbf F=xz\cosh(xyz)\), \(\nabla\times\mathbf F=-xy\cosh(xyz)\mathbf i+yz\cosh(xyz)\mathbf k\)`),
E("Problem 3","Divergence and curl",String.raw`<p>\(\mathbf F=2xy\mathbf i+xe^y\mathbf j+2z\mathbf k\). Compute \(\nabla\cdot\mathbf F\), \(\nabla\times\mathbf F\), and verify \(\nabla\cdot(\nabla\times\mathbf F)=0\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=2y+xe^y+2\).</p>`,
String.raw`<p>\(\nabla\times\mathbf F=(0-0)\mathbf i+(0-0)\mathbf j+(e^y-2x)\mathbf k\).</p>`,
String.raw`<p>\(\nabla\cdot(\nabla\times\mathbf F)=\partial_z(e^y-2x)=0\).</p>`],String.raw`\(\nabla\cdot\mathbf F=2+2y+xe^y\), \(\nabla\times\mathbf F=(e^y-2x)\mathbf k\)`),
E("Problem 4","Divergence and curl",String.raw`<p>For \(\mathbf F=(y-z)\mathbf i+e^{xyz}\mathbf j+(x^2+z^3)\mathbf k\), compute \(\nabla\cdot\mathbf F\) and \(\nabla\times\mathbf F\), and check that \(\nabla\cdot(\nabla\times\mathbf F)=0\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=0+xze^{xyz}+3z^2\).</p>`,
String.raw`<p>\(\mathbf i\): \(h_y-g_z=0-xye^{xyz}\). \(\mathbf j\): \(f_z-h_x=-1-2x\). \(\mathbf k\): \(g_x-f_y=yze^{xyz}-1\).</p>`,
String.raw`<p>Divergence of the curl: \(\partial_x(-xye^{xyz})+\partial_y(-1-2x)+\partial_z(yze^{xyz}-1)\)
\(=-ye^{xyz}-xy^2ze^{xyz}+0+ye^{xyz}+xy^2ze^{xyz}=0\).</p>`],String.raw`\(\nabla\cdot\mathbf F=xze^{xyz}+3z^2\), \(\nabla\times\mathbf F=-xye^{xyz}\mathbf i-(1+2x)\mathbf j+(yze^{xyz}-1)\mathbf k\)`),
E("Problem 5","Divergence and curl",String.raw`<p>For \(\mathbf F=\sinh x\,\mathbf i+\cosh(xyz)\mathbf j-(x+y+z)\mathbf k\), compute \(\nabla\cdot\mathbf F\) and \(\nabla\times\mathbf F\), and check that \(\nabla\cdot(\nabla\times\mathbf F)=0\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=\cosh x+xz\sinh(xyz)-1\).</p>`, String.raw`<p>\(\mathbf i\): \(h_y-g_z=-1-xy\sinh(xyz)\). \(\mathbf j\): \(f_z-h_x=0-(-1)=1\). \(\mathbf k\): \(g_x-f_y=yz\sinh(xyz)\).</p>`, String.raw`<p>Divergence of the curl: \(\frac{\partial}{\partial x}[-1-xy\sinh(xyz)]+0+\frac{\partial}{\partial z}[yz\sinh(xyz)]\). Both derivatives are \(\mp\big(y\sinh(xyz)+xy^2z\cosh(xyz)\big)\), so the sum is 0.</p>`],String.raw`\(\nabla\cdot\mathbf F=\cosh x+xz\sinh(xyz)-1\), \(\nabla\times\mathbf F=-(1+xy\sinh(xyz))\mathbf i+\mathbf j+yz\sinh(xyz)\mathbf k\)`),
E("Problem 6","Divergence and curl",String.raw`<p>For \(\mathbf F=\sinh(x-z)\mathbf i+2y\mathbf j+(z-y^2)\mathbf k\), compute \(\nabla\cdot\mathbf F\) and \(\nabla\times\mathbf F\), and check that \(\nabla\cdot(\nabla\times\mathbf F)=0\).</p>`,[String.raw`<p>\(\nabla\cdot\mathbf F=\cosh(x-z)+2+1=\cosh(x-z)+3\).</p>`,
String.raw`<p>\(\mathbf i\): \(\partial_y(z-y^2)-\partial_z(2y)=-2y\). \(\mathbf j\): \(\partial_z\sinh(x-z)-\partial_x(z-y^2)=-\cosh(x-z)\). \(\mathbf k\): \(0-0=0\).</p>`,
String.raw`<p>\(\nabla\cdot(\nabla\times\mathbf F)=\partial_x(-2y)+\partial_y(-\cosh(x-z))=0\).</p>`],String.raw`\(\nabla\cdot\mathbf F=3+\cosh(x-z)\), \(\nabla\times\mathbf F=-2y\mathbf i-\cosh(x-z)\mathbf j\)`),
E("Problem 7","Curl of a gradient",String.raw`<p>For \(\varphi=x-y+2z^2\), compute \(\nabla\varphi\) and check that \(\nabla\times(\nabla\varphi)=\mathbf O\).</p>`,[String.raw`<p>\(\nabla\varphi=\mathbf i-\mathbf j+4z\mathbf k\).</p>`, String.raw`<p>Curl: \(\mathbf i\): \(\partial_y(4z)-\partial_z(-1)=0\). \(\mathbf j\): \(\partial_z(1)-\partial_x(4z)=0\). \(\mathbf k\): \(\partial_x(-1)-\partial_y(1)=0\).</p>`],String.raw`\(\nabla\varphi=\mathbf i-\mathbf j+4z\mathbf k\), curl \(\mathbf O\)`),
E("Problem 8","Curl of a gradient",String.raw`<p>\(\varphi=18xyz+e^x\). Compute \(\nabla\varphi\) and show \(\nabla\times\nabla\varphi=\mathbf O\).</p>`,[String.raw`<p>\(\nabla\varphi=(18yz+e^x)\mathbf i+18xz\mathbf j+18xy\mathbf k\).</p>`,
String.raw`<p>Curl: \(\mathbf i\): \(\partial_y(18xy)-\partial_z(18xz)=18x-18x=0\). \(\mathbf j\): \(\partial_z(18yz+e^x)-\partial_x(18xy)=18y-18y=0\). \(\mathbf k\): \(\partial_x(18xz)-\partial_y(18yz+e^x)=18z-18z=0\).</p>`],String.raw`\(\nabla\varphi=(18yz+e^x)\mathbf i+18xz\mathbf j+18xy\mathbf k\), curl \(=\mathbf O\)`),
E("Problem 9","Curl of a gradient",String.raw`<p>For \(\varphi=-2x^3yz^2\), compute \(\nabla\varphi\) and check that \(\nabla\times(\nabla\varphi)=\mathbf O\).</p>`,[String.raw`<p>\(\nabla\varphi=-6x^2yz^2\mathbf i-2x^3z^2\mathbf j-4x^3yz\mathbf k\).</p>`, String.raw`<p>\(\mathbf i\)-component of the curl: \(\partial_y(-4x^3yz)-\partial_z(-2x^3z^2)=-4x^3z+4x^3z=0\).</p>`, String.raw`<p>The other two cancel the same way, because each is a pair of equal mixed partials of \(\varphi\) (\(\varphi_{xz}=\varphi_{zx}\), \(\varphi_{xy}=\varphi_{yx}\)).</p>`],String.raw`\(\nabla\varphi=-6x^2yz^2\mathbf i-2x^3z^2\mathbf j-4x^3yz\mathbf k\), curl \(\mathbf O\)`),
E("Problem 10","Curl of a gradient",String.raw`<p>For \(\varphi=\sin(xz)\), compute \(\nabla\varphi\) and check that \(\nabla\times(\nabla\varphi)=\mathbf O\).</p>`,[String.raw`<p>\(\nabla\varphi=z\cos(xz)\mathbf i+x\cos(xz)\mathbf k\).</p>`, String.raw`<p>\(\mathbf j\)-component of the curl: \(\partial_z[z\cos xz]-\partial_x[x\cos xz]=(\cos xz-xz\sin xz)-(\cos xz-xz\sin xz)=0\). The \(\mathbf i\) and \(\mathbf k\) components involve \(\partial_y\) of things with no \(y\), so they are 0.</p>`],String.raw`\(\nabla\varphi=z\cos(xz)\mathbf i+x\cos(xz)\mathbf k\), curl \(\mathbf O\)`),
E("Problem 11","Curl of a gradient",String.raw`<p>For \(\varphi=x\cos(x+y+z)\), compute \(\nabla\varphi\) and check that \(\nabla\times(\nabla\varphi)=\mathbf O\).</p>`,[String.raw`<p>Let \(c=\cos(x+y+z)\), \(s=\sin(x+y+z)\). \(\nabla\varphi=(c-xs)\mathbf i-xs\,\mathbf j-xs\,\mathbf k\).</p>`,
String.raw`<p>\(\mathbf i\): \(\partial_y(-xs)-\partial_z(-xs)=-xc+xc=0\). \(\mathbf j\): \(\partial_z(c-xs)-\partial_x(-xs)=(-s-xc)-(-s-xc)=0\). \(\mathbf k\): \(\partial_x(-xs)-\partial_y(c-xs)=(-s-xc)-(-s-xc)=0\).</p>`],String.raw`\(\nabla\varphi=(\cos u-x\sin u)\mathbf i-x\sin u\,\mathbf j-x\sin u\,\mathbf k\), \(u=x+y+z\); curl \(\mathbf O\)`),
E("Problem 12","Curl of a gradient",String.raw`<p>For \(\varphi=e^{x+y+z}\), compute \(\nabla\varphi\) and check that \(\nabla\times(\nabla\varphi)=\mathbf O\).</p>`,[String.raw`<p>\(\nabla\varphi=e^{x+y+z}(\mathbf i+\mathbf j+\mathbf k)\).</p>`, String.raw`<p>Each curl component is a difference like \(\partial_y e^{x+y+z}-\partial_z e^{x+y+z}=0\).</p>`],String.raw`\(\nabla\varphi=e^{x+y+z}(\mathbf i+\mathbf j+\mathbf k)\), curl \(\mathbf O\)`),
E("Problem 13","Derivation",String.raw`<p>Derive \(\nabla\cdot(\varphi\mathbf F)\) and \(\nabla\times(\varphi\mathbf F)\) in terms of \(\varphi\), \(\mathbf F\) and their derivatives.</p>`,
[String.raw`<p>\(\varphi\mathbf F=\varphi f\mathbf i+\varphi g\mathbf j+\varphi h\mathbf k\). Divergence: \((\varphi f)_x+(\varphi g)_y+(\varphi h)_z=(\varphi_xf+\varphi_yg+\varphi_zh)+\varphi(f_x+g_y+h_z)\).</p>`,
String.raw`<p>That is \(\nabla\varphi\cdot\mathbf F+\varphi\nabla\cdot\mathbf F\).</p>`,
String.raw`<p>Curl, \(\mathbf i\)-component: \((\varphi h)_y-(\varphi g)_z=(\varphi_yh-\varphi_zg)+\varphi(h_y-g_z)\). The first bracket is the \(\mathbf i\)-component of \(\nabla\varphi\times\mathbf F\), the second of \(\varphi\nabla\times\mathbf F\). The other components work the same way.</p>`],
String.raw`\(\nabla\cdot(\varphi\mathbf F)=\nabla\varphi\cdot\mathbf F+\varphi\nabla\cdot\mathbf F\); \(\nabla\times(\varphi\mathbf F)=\nabla\varphi\times\mathbf F+\varphi\nabla\times\mathbf F\)`)],
mistakes:[String.raw`Sign slip in the middle (\(\mathbf j\)) component of the curl: it is \(f_z-h_x\), not \(h_x-f_z\). Expanding the determinant with the \(-\) on the \(\mathbf j\) minor avoids this.`,
String.raw`Writing the divergence as a vector. It is a single number at each point.`,
String.raw`Thinking "arrows go in circles" means nonzero curl. Curl measures local rotation; see the vortex and shear fields in the widget.`],
check:[
{q:String.raw`\(\nabla\cdot(\nabla\times\mathbf F)\) for a smooth field is`,o:["depends on F","0","the zero vector","‖F‖"],a:1,why:"Divergence of a curl is always the scalar 0 (Theorem 15.3)."},
{q:String.raw`Which field could be a gradient field?`,o:["F = y i − x j","F = 2x i + 2y j","F = y i","F = z i + x j"],a:1,why:String.raw`A gradient has zero curl. \(2x\mathbf i+2y\mathbf j=\nabla(x^2+y^2)\). The others have nonzero curl; for example \(z\mathbf i+x\mathbf j\) has curl \(\mathbf j+\mathbf k\).`},
{q:String.raw`For \(\mathbf F=x\mathbf i+y\mathbf j+z\mathbf k\), \(\nabla\cdot\mathbf F=\)`,o:["0","1","3","r"],a:2,why:"1 + 1 + 1. Every point is a source."}]
},
"15.5":{pages:"525–527",
idea:String.raw`<p>A streamline is a curve that follows the arrows of a field: at every point its tangent is the field vector there. Finding streamlines means solving \(dx/f=dy/g=dz/h\), which is a set of ordinary differential equations.</p>`,
body:String.raw`
<p>For \(\mathbf F=f\mathbf i+g\mathbf j+h\mathbf k\), a <b>streamline</b> is a curve \(C\) such that \(\mathbf F\) is tangent to \(C\) at every point. For a velocity field these are the flow lines, the paths of particles carried by the fluid (in steady flow). For a magnetic field they are the lines of force that iron filings trace.</p>
<p>If \(C\) is \(\mathbf R(\xi)=x(\xi)\mathbf i+y(\xi)\mathbf j+z(\xi)\mathbf k\), its tangent \(\mathbf R'(\xi)\) must be parallel to \(\mathbf F\): \(\mathbf R'=t\,\mathbf F\) for some scalar \(t\). Component by component, \(dx/d\xi=tf\), \(dy/d\xi=tg\), \(dz/d\xi=th\). Eliminating \(t\):</p>
<div class="key"><span class="lab">Streamline equations (book eq. 15.12)</span>
<p>\[\frac{dx}{f}=\frac{dy}{g}=\frac{dz}{h}.\]
Solve them two at a time. Each pair is usually separable.</p></div>
<div class="note"><span class="lab">Method</span>
<ol><li>Pick a convenient pair, such as \(dx/f=dz/h\). Separate and integrate. You get one relation with a constant.</li>
<li>Do the same with another pair, giving a second constant.</li>
<li>Write \(x\) and \(y\) as functions of one variable (often \(z\)) to get parametric equations of the family.</li>
<li>For the streamline through a given point, substitute it and solve for the two constants.</li></ol></div>
<p>If a component is zero, say \(h=0\), the equations say \(dz=0\), so \(z\) is constant along the streamline. Don't divide by zero; read the zero component directly.</p>
<p>Streamlines connect to Chapter 15's other ideas: the streamlines of \(\nabla\varphi\) cross the level surfaces of \(\varphi\) at right angles (they are the paths of steepest ascent).</p>`,
formulas:[["Streamlines","\\(\\dfrac{dx}{f}=\\dfrac{dy}{g}=\\dfrac{dz}{h}\\)"]],
examples:[
E("Example 15.6","Streamlines through a given point",String.raw`<p>Find the streamlines of \(\mathbf F=x^2\mathbf i+2y\mathbf j-\mathbf k\), and the one through \((-1,6,2)\).</p>`,
[String.raw`<p>Equations: \(\dfrac{dx}{x^2}=\dfrac{dy}{2y}=\dfrac{dz}{-1}\).</p>`,
String.raw`<p>First pair: \(\dfrac{dx}{x^2}=-dz\Rightarrow-\dfrac1x=-z+c\Rightarrow x=\dfrac{1}{z-c}\).</p>`,
String.raw`<p>Second pair: \(\dfrac{dy}{2y}=-dz\Rightarrow\tfrac12\ln|y|=-z+k\Rightarrow y=ae^{-2z}\).</p>`,
String.raw`<p>Through \((-1,6,2)\): \(-1=\dfrac1{2-c}\Rightarrow c=3\), and \(6=ae^{-4}\Rightarrow a=6e^4\).</p>`],
String.raw`\(x=\dfrac{1}{z-3},\ y=6e^{4-2z}\), with \(z\) as parameter.`)],
problems:[E("Problem 1","Streamlines",String.raw`<p>Find the streamlines of \(\mathbf F=\mathbf i-y^2\mathbf j+z\mathbf k\), and the streamline through \((2,1,1)\).</p>`,[String.raw`<p>\(\dfrac{dx}{1}=\dfrac{dy}{-y^2}=\dfrac{dz}{z}\).</p>`,
String.raw`<p>\(dx=dy/(-y^2)\Rightarrow x=\dfrac1y+c\Rightarrow y=\dfrac{1}{x-c}\).</p>`,
String.raw`<p>\(dx=dz/z\Rightarrow\ln|z|=x+k\Rightarrow z=be^{x}\).</p>`,
String.raw`<p>Through \((2,1,1)\): \(1=1/(2-c)\Rightarrow c=1\); \(1=be^2\Rightarrow b=e^{-2}\).</p>`],String.raw`Family \(y=\frac1{x-c},\ z=be^x\); through \((2,1,1)\): \(y=\frac{1}{x-1},\ z=e^{x-2}\)`),
E("Problem 2","Streamlines of a constant field",String.raw`<p>Find the streamlines of \(\mathbf F=\mathbf i-2\mathbf j+\mathbf k\), and the one through \((0,1,1)\).</p>`,[String.raw`<p>Streamlines satisfy \(\frac{dx}{1}=\frac{dy}{-2}=\frac{dz}{1}\). With \(x\) as the parameter: \(y=-2x+a\), \(z=x+b\). These are parallel straight lines.</p>`, String.raw`<p>Through \((0,1,1)\): \(a=1\), \(b=1\).</p>`],String.raw`\(y=1-2x,\ z=1+x\) (the line \((t,\,1-2t,\,1+t)\))`),
E("Problem 3","Streamlines",String.raw`<p>Find the streamlines of \(\mathbf F=\dfrac1x\mathbf i+e^x\mathbf j-\mathbf k\), and the streamline through \((2,0,4)\).</p>`,[String.raw`<p>\(\dfrac{dx}{1/x}=\dfrac{dy}{e^x}=\dfrac{dz}{-1}\), i.e. \(x\,dx=e^{-x}dy=-dz\).</p>`,
String.raw`<p>\(x\,dx=e^{-x}dy\Rightarrow dy=xe^x\,dx\Rightarrow y=(x-1)e^x+c\).</p>`,
String.raw`<p>\(x\,dx=-dz\Rightarrow z=-\tfrac12x^2+k\).</p>`,
String.raw`<p>Through \((2,0,4)\): \(0=e^2+c\Rightarrow c=-e^2\); \(4=-2+k\Rightarrow k=6\).</p>`],String.raw`\(y=(x-1)e^x-e^2,\ z=6-\tfrac12x^2\), with \(x\) as parameter`),
E("Problem 4","Streamlines",String.raw`<p>Find the streamlines of \(\mathbf F=\cos y\,\mathbf i+\sin x\,\mathbf j\), and the streamline through \((\pi/2,0,-4)\).</p>`,[String.raw`<p>No \(\mathbf k\) component, so \(dz=0\): every streamline lies in a plane \(z=\text{const}\).</p>`,
String.raw`<p>\(\dfrac{dx}{\cos y}=\dfrac{dy}{\sin x}\Rightarrow\sin x\,dx=\cos y\,dy\Rightarrow-\cos x=\sin y+c\), i.e. \(\sin y+\cos x=C\).</p>`,
String.raw`<p>Through \((\pi/2,0,-4)\): \(0+0=C\), and \(z=-4\).</p>`],String.raw`Family \(\sin y+\cos x=C,\ z=k\); through the point: \(\sin y+\cos x=0,\ z=-4\)`),
E("Problem 5","Streamlines with one coordinate fixed",String.raw`<p>Find the streamlines of \(\mathbf F=2e^z\mathbf i-\cos y\,\mathbf k\), and the one through \((3,\pi/4,0)\).</p>`,[String.raw`<p>The equations are \(\frac{dx}{2e^z}=\frac{dy}{0}=\frac{dz}{-\cos y}\). The middle one says \(dy=0\): \(y\) is constant on each streamline.</p>`, String.raw`<p>With \(y=c\) fixed, \(\frac{dz}{dx}=\frac{-\cos c}{2e^z}\), so \(e^z\,dz=-\frac{\cos c}{2}dx\) and \(e^z=-\frac{\cos c}{2}x+k\).</p>`, String.raw`<p>Through \((3,\pi/4,0)\): \(c=\pi/4\), \(\cos c=\frac{\sqrt2}2\), and \(1=-\frac{3\sqrt2}{4}+k\), so \(k=1+\frac{3\sqrt2}4\).</p>`, String.raw`<p>So \(e^z=1+\frac{\sqrt2}{4}(3-x)\). This needs \(x\lt3+2\sqrt2\) for the right side to be positive.</p>`],String.raw`Family \(y=c,\ e^z=k-\frac{\cos c}{2}x\); through the point: \(y=\frac\pi4,\ z=\ln\!\big(1+\frac{\sqrt2}{4}(3-x)\big)\)`),
E("Problem 6","Streamlines",String.raw`<p>Find the streamlines of \(\mathbf F=3x^2\mathbf i-y\mathbf j+z^3\mathbf k\), and the streamline through \((2,1,6)\).</p>`,[String.raw`<p>\(\dfrac{dx}{3x^2}=\dfrac{dy}{-y}=\dfrac{dz}{z^3}\).</p>`,
String.raw`<p>\(\dfrac{dx}{3x^2}=-\dfrac{dy}{y}\Rightarrow-\dfrac1{3x}=-\ln|y|+c\Rightarrow\ln|y|=\dfrac{1}{3x}+c\).</p>`,
String.raw`<p>\(\dfrac{dx}{3x^2}=\dfrac{dz}{z^3}\Rightarrow-\dfrac1{3x}=-\dfrac{1}{2z^2}+k\Rightarrow\dfrac1{2z^2}=\dfrac1{3x}+k\).</p>`,
String.raw`<p>Through \((2,1,6)\): \(0=\tfrac16+c\Rightarrow c=-\tfrac16\). \(\tfrac1{72}=\tfrac16+k\Rightarrow k=-\tfrac{11}{72}\).</p>`],String.raw`\(\ln y=\frac1{3x}-\frac16\), \(\frac{1}{2z^2}=\frac1{3x}-\frac{11}{72}\)`),
E("Problem 7","Construction",String.raw`<p>Construct a vector field whose streamlines are circles about the origin.</p>`,
[String.raw`<p>On the circle \(x^2+y^2=r^2\), the tangent at \((x,y)\) is perpendicular to the radius \(x\mathbf i+y\mathbf j\).</p>`,
String.raw`<p>\(\mathbf F=-y\mathbf i+x\mathbf j\) satisfies \(\mathbf F\cdot(x\mathbf i+y\mathbf j)=0\). Check: \(\dfrac{dx}{-y}=\dfrac{dy}{x}\Rightarrow x\,dx+y\,dy=0\Rightarrow x^2+y^2=C\).</p>`],
String.raw`\(\mathbf F=-y\mathbf i+x\mathbf j\) (any nonzero multiple \(\psi(x,y)(-y\mathbf i+x\mathbf j)\) also works).`)],
mistakes:[String.raw`Dividing by a component that is zero. If \(h=0\), then \(z\) is constant on each streamline.`,String.raw`Forgetting that the family has two constants in 3D. Two relations are needed to pin down a curve.`],
check:[{q:String.raw`The streamlines of \(\mathbf F=x\mathbf i+y\mathbf j\) are`,o:["circles","rays from the origin","parabolas","hyperbolas"],a:1,why:String.raw`\(dx/x=dy/y\Rightarrow y=cx\): straight lines through the origin.`},
{q:"Streamlines of F are curves whose tangent is…",o:["parallel to F", "perpendicular to F", "parallel to ∇·F", "along curl F"],a:0,why:"A streamline follows the flow, so its tangent points along F."},
{q:"For F = −y i + x j, the streamlines are…",o:["circles about the origin", "rays from the origin", "parabolas", "straight lines y = x + c"],a:0,why:"dx/(−y) = dy/x gives x dx + y dy = 0, so x² + y² = c."}]}
}
});
})();
