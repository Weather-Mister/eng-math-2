(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(19,{
intro:String.raw`<p>Complex analysis starts here. You rebuild arithmetic, geometry and the elementary functions (\(e^z,\sin z,\log z,z^w\)) for complex numbers, and meet the single most important condition in the whole unit: a complex function is differentiable only if its real and imaginary parts satisfy the <b>Cauchy–Riemann equations</b>.</p>`,
map:String.raw`<ul><li>19.1: complex numbers as points and vectors; modulus, conjugate, polar form \(re^{i\theta}\); open and closed sets.</li><li>19.2: limits and derivatives; Cauchy–Riemann equations; real and imaginary parts are harmonic.</li><li>19.3: \(e^z\) (periodic with period \(2\pi i\)), \(\cos z,\sin z\) (unbounded!).</li><li>19.4 and 19.5: \(\log z\) and powers \(z^w\) are multivalued; \(n\)th roots form a regular polygon.</li></ul>`,
sections:{
"19.1":{pages:"651–658",
idea:String.raw`<p>A complex number \(x+iy\) is a point \((x,y)\) in the plane and also a vector. Adding is adding vectors; multiplying multiplies lengths and adds angles. That last fact, read from the polar form \(re^{i\theta}\), is what makes complex numbers useful.</p>`,
body:String.raw`
<div class="def"><span class="lab">Arithmetic</span>
<p>\((a+ib)+(c+id)=(a+c)+i(b+d)\), \((a+ib)(c+id)=(ac-bd)+i(ad+bc)\). Multiply like polynomials and replace \(i^2\) by \(-1\). \(\operatorname{Re}(a+ib)=a\), \(\operatorname{Im}(a+ib)=b\); both are real numbers.</p></div>
<p>Every polynomial of degree \(n\) with complex coefficients has exactly \(n\) complex roots counted with multiplicity (the fundamental theorem of algebra). The usual rules (commutative, associative, distributive) all hold.</p>
<h3>Modulus, conjugate, division</h3>
<p>\(|z|=\sqrt{x^2+y^2}\) is the distance from 0 to \(z\), and \(|z-w|\) is the distance between \(z\) and \(w\). The conjugate \(\bar z=x-iy\) is the reflection across the real axis.</p>
<div class="key"><span class="lab">Properties you use constantly</span>
<p>\(\overline{z\pm w}=\bar z\pm\bar w,\ \ \overline{zw}=\bar z\,\bar w,\ \ |zw|=|z||w|,\ \ |z|^2=z\bar z,\ \ \operatorname{Re}z=\tfrac{z+\bar z}2,\ \ \operatorname{Im}z=\tfrac{z-\bar z}{2i}.\)</p>
<p>To divide, multiply top and bottom by the conjugate of the bottom: \(\dfrac zw=\dfrac{z\bar w}{|w|^2}\).</p></div>
<h3>Polar form</h3>
<p>With \(r=|z|\) and \(\theta\) an <b>argument</b> of \(z\) (the polar angle, defined up to \(2n\pi\)),
\[z=r(\cos\theta+i\sin\theta)=re^{i\theta}\quad\text{(Euler's formula).}\]
Then \(zw=r_1r_2e^{i(\theta_1+\theta_2)}\): multiply lengths, add angles.</p>
<div class="warn"><span class="lab">Getting the argument right</span><p>\(\arctan(y/x)\) only returns angles in \((-\pi/2,\pi/2)\). For a point in the second or third quadrant, add \(\pi\). Always sketch the point first. Example: \(-3+2i\) is in quadrant II, so \(\arg=\pi-\arctan(2/3)\), not \(-\arctan(2/3)\).</p></div>
<h3>No ordering, but inequalities on moduli</h3>
<p>You cannot say \(z\lt w\) for non-real numbers (if \(i\) were positive, then \(i\cdot i=-1\) would be positive; if negative, \(-i\) would be positive; both fail). But moduli are real, and:
\[|\operatorname{Re}z|\le|z|,\quad|\operatorname{Im}z|\le|z|,\quad|z+w|\le|z|+|w|\ \text{(triangle)},\quad\big||z|-|w|\big|\le|z-w|.\]</p>
<h3>Disks, open and closed sets</h3>
<p>\(|z-z_0|=r\) is a circle, \(|z-z_0|\lt r\) an open disk, \(|z-z_0|\le r\) a closed disk. For a set \(S\):</p>
<ul><li>\(\zeta\) is an <b>interior point</b> if some open disk about \(\zeta\) lies entirely in \(S\);</li>
<li>\(\zeta\) is a <b>boundary point</b> if every open disk about \(\zeta\) contains points of \(S\) and points not in \(S\) (it may or may not belong to \(S\));</li>
<li>\(S\) is <b>open</b> if all its points are interior (equivalently, it contains none of its boundary points, Theorem 19.1); <b>closed</b> if it contains all its boundary points.</li></ul>
<p>Open and closed are not opposites: a set can be both (the whole plane), or neither (Example 19.2).</p>`,
formulas:[["Product, quotient","\\((a+ib)(c+id)=(ac-bd)+i(ad+bc),\\ \\ z/w=z\\bar w/|w|^2\\)"],["Modulus","\\(|z|^2=z\\bar z,\\ |zw|=|z||w|\\)"],["Polar form","\\(z=re^{i\\theta},\\ r=|z|,\\ \\theta=\\arg z+2n\\pi\\)"],["Triangle inequality","\\(|z+w|\\le|z|+|w|,\\ \\ ||z|-|w||\\le|z-w|\\)"]],
examples:[
E("Text example","Division",String.raw`<p>Write \(\dfrac{2-7i}{8+3i}\) as \(a+bi\).</p>`,
[String.raw`<p>Multiply by \(\frac{8-3i}{8-3i}\): numerator \((2-7i)(8-3i)=16-6i-56i+21i^2=-5-62i\).</p>`,String.raw`<p>Denominator \(64+9=73\).</p>`],String.raw`\(-\frac{5}{73}-\frac{62}{73}i\)`),
E("Example 19.1","Polar form",String.raw`<p>Write \(1+i\) in polar form.</p>`,
[String.raw`<p>\(|1+i|=\sqrt2\). The point \((1,1)\) is at angle \(\pi/4\).</p>`],String.raw`\(1+i=\sqrt2e^{i\pi/4}\) (any argument \(\pi/4+2n\pi\))`),
E("Example 19.2","Neither open nor closed",String.raw`<p>\(S\): all \(x+iy\) with \(x\ge0,\ y>0\). Classify \(1+i\), \(2i\), \(2\), and decide whether \(S\) is open or closed.</p>`,
[String.raw`<p>\(1+i\): a disk of radius \(0.1\) fits inside \(S\), so interior.</p>`,String.raw`<p>\(2i\): in \(S\) (on the included imaginary axis) but every disk around it pokes into \(x\lt0\). Boundary point in \(S\), so \(S\) is not open.</p>`,String.raw`<p>\(2\): every disk contains points with \(y>0\) (in \(S\)) and \(y\le0\) (not). Boundary point not in \(S\), so \(S\) is not closed.</p>`],"Neither open nor closed"),
E("Examples 19.3 to 19.6","Quick classifications",String.raw`<p>Classify: an open disk; a closed disk; the points with rational real and imaginary parts; the real axis plus the point \(5i\); a finite set.</p>`,
[String.raw`<p>Open disk: open. Closed disk: closed. Same boundary circle; the closed one contains it.</p>`,String.raw`<p>Rational points \(M\): every point of the plane is a boundary point (irrationals are arbitrarily close), so \(M\) is neither open nor closed.</p>`,String.raw`<p>Real axis \(\cup\{5i\}\) and any finite set: every point is a boundary point and there are no others, so closed, not open.</p>`],"Open; closed; neither; closed; closed")],
problems:[
E("Problem 1","",String.raw`<p>\((3-4i)(6+2i)\)</p>`,[String.raw`<p>\(18+6i-24i-8i^2=18+8-18i\).</p>`],"\\(26-18i\\)"),
E("Problem 3","",String.raw`<p>\(\dfrac{2+i}{4-7i}\)</p>`,[String.raw`<p>\(\dfrac{(2+i)(4+7i)}{16+49}=\dfrac{8+14i+4i-7}{65}\).</p>`],String.raw`\(\frac{1+18i}{65}\)`),
E("Problem 6","",String.raw`<p>\(\Big|\dfrac{3i}{-4+8i}\Big|\)</p>`,[String.raw`<p>\(|zw^{-1}|=|z|/|w|=3/\sqrt{80}=3/(4\sqrt5)\).</p>`],String.raw`\(\frac{3\sqrt5}{20}\)`),
E("Problem 7","",String.raw`<p>\(i^3-4i^2+2\)</p>`,[String.raw`<p>\(i^3=-i\), \(i^2=-1\): \(-i+4+2\).</p>`],"\\(6-i\\)"),
E("Problem 8","",String.raw`<p>\((3+i)^3\)</p>`,[String.raw`<p>\((3+i)^2=8+6i\). Then \((8+6i)(3+i)=24+8i+18i+6i^2=18+26i\).</p>`],"\\(18+26i\\)"),
E("Problem 13","Modulus and arguments",String.raw`<p>\(z=-3+2i\).</p>`,[String.raw`<p>\(|z|=\sqrt{13}\).</p>`,String.raw`<p>Quadrant II: \(\theta=\pi-\arctan\tfrac23\) (equivalently \(\arctan(-\tfrac23)+\pi\)).</p>`],String.raw`\(|z|=\sqrt{13}\), \(\arg z=\pi-\arctan\frac23+2k\pi\)`),
E("Problem 15","",String.raw`<p>\(z=-4\).</p>`,[String.raw`<p>On the negative real axis: \(r=4,\ \theta=\pi\).</p>`],String.raw`\(4\); \(\pi+2k\pi\)`),
E("Problem 17","Polar form",String.raw`<p>\(-2+2i\)</p>`,[String.raw`<p>\(r=2\sqrt2\), quadrant II at \(3\pi/4\).</p>`],String.raw`\(2\sqrt2\,e^{3\pi i/4}\)`),
E("Problem 19","",String.raw`<p>\(5-2i\)</p>`,[String.raw`<p>\(r=\sqrt{29}\), quadrant IV: \(\theta=-\arctan\tfrac25\).</p>`],String.raw`\(\sqrt{29}\,e^{-i\arctan(2/5)}\)`),
E("Problem 24","",String.raw`<p>\(z=a+ib\). Find \(\operatorname{Re}(z^2)\) and \(\operatorname{Im}(z^2)\).</p>`,[String.raw`<p>\(z^2=a^2-b^2+2abi\).</p>`],String.raw`\(\operatorname{Re}z^2=a^2-b^2\), \(\operatorname{Im}z^2=2ab\)`),
E("Problem 27","Proof",String.raw`<p>\(\bar zw\ne1\) and \(|z|=1\). Show \(\Big|\dfrac{z-w}{1-\bar zw}\Big|=1\).</p>`,
[String.raw`<p>\(|z|=1\) means \(z\bar z=1\). Write \(1-\bar zw=z\bar z-\bar zw=\bar z(z-w)\).</p>`,String.raw`<p>So \(\Big|\dfrac{z-w}{\bar z(z-w)}\Big|=\dfrac1{|\bar z|}=1\). (If instead \(|w|=1\), use \(1=w\bar w\) the same way.)</p>`],"Shown"),
E("Problem 28","Parallelogram law",String.raw`<p>Show \(|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)\).</p>`,
[String.raw`<p>\(|z+w|^2=(z+w)(\bar z+\bar w)=|z|^2+z\bar w+\bar zw+|w|^2\).</p>`,String.raw`<p>\(|z-w|^2=|z|^2-z\bar w-\bar zw+|w|^2\). Add: the cross terms cancel.</p>`],"Shown: the diagonals of a parallelogram satisfy this."),
E("Problem 29","Sets",String.raw`<p>\(M=\{z:\operatorname{Im}z\lt7\}\).</p>`,[String.raw`<p>Open half-plane below the line \(y=7\). Boundary: the line \(y=7\), none of it in \(M\).</p>`],"Open, not closed; boundary is the line Im z = 7."),
E("Problem 30","",String.raw`<p>\(S=\{z:|z|>2\}\).</p>`,[String.raw`<p>Exterior of the circle of radius 2. Each point has a small disk inside \(S\). Boundary: the circle \(|z|=2\), not in \(S\).</p>`],"Open; boundary |z| = 2."),
E("Problem 31","",String.raw`<p>\(U=\{z:1\lt\operatorname{Re}z\le3\}\).</p>`,[String.raw`<p>Vertical strip. Boundary: the lines \(x=1\) (not in \(U\)) and \(x=3\) (in \(U\)).</p>`],"Neither open nor closed."),
E("Problem 33","",String.raw`<p>\(W=\{z:\operatorname{Re}z>(\operatorname{Im}z)^2\}\).</p>`,[String.raw`<p>\(x>y^2\): the region inside the parabola \(x=y^2\), not including it.</p>`],"Open; boundary is the parabola x = y²."),
E("Problem 34","",String.raw`<p>\(R=\{1/m+i/n:\ m,n\text{ positive integers}\}\).</p>`,
[String.raw`<p>Every point of \(R\) is a boundary point (isolated points of a sparse set).</p>`,String.raw`<p>Letting \(n\to\infty\) gives limit points \(1/m\); letting \(m\to\infty\) gives \(i/n\); both give \(0\). These are boundary points not in \(R\).</p>`],
String.raw`Boundary: \(R\cup\{1/m\}\cup\{i/n\}\cup\{0\}\). Neither open nor closed.`)],
more:"Also try Problems 2, 4, 5, 9 to 12, 14, 16, 18, 20 to 23, 25, 26, 32. Answers: 5 is \\(-140-180i\\), 9 is \\((-1632+2024i)/4225\\), 10 is \\(58-40i\\).",
mistakes:[String.raw`Using \(\arctan(y/x)\) blindly for points in quadrants II and III.`,String.raw`Writing \(|a+ib|=a+b\) or \(\sqrt{a^2-b^2}\). It is \(\sqrt{a^2+b^2}\).`,String.raw`Thinking "not open" means "closed".`],
check:[{q:String.raw`\(|z|=2\) and \(|w|=3\). What is \(|zw|\)?`,o:["5","6","1","depends on the arguments"],a:1,why:"Moduli multiply."},{q:String.raw`\(\arg(-1-i)\) is`,o:["π/4","−π/4","5π/4 (or −3π/4)","3π/4"],a:2,why:"Quadrant III."}]
},
"19.2":{pages:"658–666",
idea:String.raw`<p>A complex derivative must give the same limit from every direction, not just left and right. That is a strong requirement, and it forces the real part \(u\) and imaginary part \(v\) to be linked by the Cauchy–Riemann equations \(u_x=v_y,\ u_y=-v_x\).</p>`,
body:String.raw`
<p>Limits, continuity and the rules for sums, products, quotients and compositions work as for real functions. The difference is that \(z\to z_0\) along <i>any</i> path in the plane.</p>
<div class="def"><span class="lab">Derivative</span>
<p>\[f'(z_0)=\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}{h},\]
with \(h\) complex, approaching 0 from every direction. Differentiable implies continuous (Theorem 19.3). On a compact (closed and bounded) set, a continuous function is bounded (Theorem 19.2).</p></div>
<p><b>A function that is nowhere differentiable</b> (Example 19.8): \(f(z)=\bar z\). The quotient is \(\bar h/h\): equal to \(1\) for real \(h\) and \(-1\) for imaginary \(h\). No single limit.</p>
<h3>The Cauchy–Riemann equations</h3>
<p>Write \(f(x+iy)=u(x,y)+iv(x,y)\). Let \(h\to0\) along the real axis: \(f'=u_x+iv_x\). Along the imaginary axis (\(h=ik\)): \(f'=-iu_y+v_y\). These must agree.</p>
<div class="thm"><span class="lab">Theorem 19.4, Cauchy–Riemann</span>
<p>If \(f=u+iv\) is differentiable at \(z\), then there
\[u_x=v_y,\qquad u_y=-v_x,\qquad\text{and}\qquad f'(z)=u_x+iv_x=v_y-iu_y.\]</p>
<p>Conversely, if \(u,v\) have continuous first partials satisfying Cauchy–Riemann on an open disk, \(f\) is differentiable there.</p></div>
<div class="note"><span class="lab">Recipe for "where is \(f\) differentiable?"</span>
<ol><li>Split \(f\) into \(u\) and \(v\) (substitute \(z=x+iy\); for \(1/z\) multiply by the conjugate).</li><li>Compute the four partials and solve \(u_x=v_y\), \(u_y=-v_x\) for the points where both hold.</li><li>Where they hold on an open set (with continuous partials), \(f\) is differentiable. If they hold only on a line or at a point, \(f\) is differentiable only there, and nowhere <i>analytic</i>.</li></ol></div>
<h3>Consequences</h3>
<ul><li>Theorem 19.5: if \(f'=0\) on a disk, \(f\) is constant; if \(|f|\) is constant on a disk, \(f\) is constant.</li>
<li>Theorem 19.6: \(u\) and \(v\) are <b>harmonic</b>: \(u_{xx}+u_{yy}=0\) and \(v_{xx}+v_{yy}=0\). (Differentiate C–R: \(u_{xx}=v_{yx}=v_{xy}=-u_{yy}\).)</li>
<li>Theorem 19.7: every harmonic \(u\) on a disk has a <b>harmonic conjugate</b> \(v\) making \(u+iv\) differentiable. This is how complex analysis solves Laplace's equation (Chapter 7).</li></ul>
<div class="w" data-w="cmap" data-o='{"f":"sq"}'></div>`,
formulas:[["Cauchy–Riemann","\\(u_x=v_y,\\quad u_y=-v_x\\)"],["Derivative from parts","\\(f'(z)=u_x+iv_x=v_y-iu_y\\)"],["Harmonic","\\(u_{xx}+u_{yy}=0,\\ v_{xx}+v_{yy}=0\\)"]],
examples:[
E("Example 19.9","Splitting into u and v",String.raw`<p>Find \(u,v\) for \(f(z)=z^2\) and \(g(z)=1/z\).</p>`,
[String.raw`<p>\((x+iy)^2=x^2-y^2+2ixy\): \(u=x^2-y^2,\ v=2xy\) (not \(2ixy\)).</p>`,String.raw`<p>\(\dfrac1{x+iy}\cdot\dfrac{x-iy}{x-iy}=\dfrac{x}{x^2+y^2}-i\dfrac{y}{x^2+y^2}\): \(u=\dfrac x{x^2+y^2},\ v=-\dfrac y{x^2+y^2}\).</p>`],String.raw`\(z^2\): \(u=x^2-y^2,\ v=2xy\). \(1/z\): \(u=\frac{x}{x^2+y^2},\ v=\frac{-y}{x^2+y^2}\)`),
E("Examples 19.10, 19.11","Failing Cauchy–Riemann",String.raw`<p>Show \(\bar z\) and \(\operatorname{Re}z\) are differentiable nowhere.</p>`,
[String.raw`<p>\(\bar z\): \(u=x,\ v=-y\). \(u_x=1\neq-1=v_y\) at every point.</p>`,String.raw`<p>\(\operatorname{Re}z\): \(u=x,\ v=0\). \(u_x=1\neq0=v_y\).</p>`],"Neither is differentiable anywhere")],
problems:[
E("Problem 1","",String.raw`<p>\(f(z)=z-i\).</p>`,[String.raw`<p>\(u=x,\ v=y-1\). \(u_x=1=v_y\), \(u_y=0=-v_x\).</p>`],"C–R hold everywhere; f is differentiable for all z (f′ = 1)."),
E("Problem 2","",String.raw`<p>\(f(z)=z^2-iz\).</p>`,[String.raw`<p>\(u=x^2-y^2+y,\ v=2xy-x\).</p>`,String.raw`<p>\(u_x=2x=v_y\); \(u_y=-2y+1\), \(-v_x=-(2y-1)=-2y+1\). ✓</p>`],"Differentiable everywhere; f′(z) = 2z − i."),
E("Problem 3","",String.raw`<p>\(f(z)=|z|^2\).</p>`,[String.raw`<p>\(u=x^2+y^2,\ v=0\). \(u_x=2x=v_y=0\) needs \(x=0\); \(u_y=2y=-v_x=0\) needs \(y=0\).</p>`,String.raw`<p>C–R hold only at \(z=0\). There \(\dfrac{f(h)-f(0)}h=\dfrac{|h|^2}{h}=\bar h\to0\).</p>`],"Differentiable only at 0 (with f′(0) = 0), analytic nowhere."),
E("Problem 5","",String.raw`<p>\(f(z)=i|z|^2\).</p>`,[String.raw`<p>\(u=0,\ v=x^2+y^2\). \(u_x=0=v_y=2y\Rightarrow y=0\); \(u_y=0=-v_x=-2x\Rightarrow x=0\).</p>`],"Differentiable only at z = 0, f′(0) = 0."),
E("Problem 7","",String.raw`<p>\(f(z)=z/\operatorname{Re}z\) (defined for \(x\neq0\)).</p>`,[String.raw`<p>\(f=\dfrac{x+iy}{x}=1+i\dfrac yx\): \(u=1,\ v=y/x\).</p>`,String.raw`<p>\(u_x=0\) but \(v_y=1/x\neq0\).</p>`],"C–R hold nowhere; f is not differentiable anywhere."),
E("Problem 9","",String.raw`<p>\(f(z)=(\bar z)^2\).</p>`,[String.raw`<p>\((x-iy)^2=x^2-y^2-2ixy\): \(u=x^2-y^2,\ v=-2xy\).</p>`,String.raw`<p>\(u_x=2x,\ v_y=-2x\): equal only for \(x=0\). \(u_y=-2y,\ -v_x=2y\): equal only for \(y=0\).</p>`],"Differentiable only at 0, f′(0) = 0."),
E("Problem 11","",String.raw`<p>\(f(z)=-4z+1/z\).</p>`,[String.raw`<p>\(u=-4x+\dfrac{x}{x^2+y^2},\ v=-4y-\dfrac{y}{x^2+y^2}\).</p>`,String.raw`<p>Both pieces are differentiable away from 0, and the partials are continuous there.</p>`],"Differentiable for all z ≠ 0; f′(z) = −4 − 1/z²."),
E("Problem 12","",String.raw`<p>\(f(z)=\dfrac{z-i}{z+i}\).</p>`,[String.raw`<p>A quotient of differentiable functions, so differentiable wherever the denominator is nonzero. (Splitting into \(u,v\) is possible but unnecessary.)</p>`,String.raw`<p>\(f'(z)=\dfrac{(z+i)-(z-i)}{(z+i)^2}=\dfrac{2i}{(z+i)^2}\).</p>`],"Differentiable for all z ≠ −i.")],
more:"Also try Problems 4, 6, 8, 10, 13.",
mistakes:[String.raw`Putting the \(i\) into \(v\): for \(z^2\), \(v=2xy\), not \(2ixy\).`,String.raw`Saying "C–R hold at 0, so \(f\) is analytic at 0". Analytic means differentiable on a whole disk.`,String.raw`Forgetting the minus sign in \(u_y=-v_x\).`],
check:[{q:String.raw`Which is differentiable everywhere?`,o:["z̄","|z|²","e^x(cos y + i sin y)","Re z"],a:2,why:String.raw`\(u=e^x\cos y,\ v=e^x\sin y\) satisfy C–R everywhere; it is \(e^z\).`},{q:"If f is analytic, its real part u satisfies",o:["u_xx − u_yy = 0","u_xx + u_yy = 0","u_x = u_y","nothing special"],a:1,why:"Real and imaginary parts of analytic functions are harmonic."}]
},
"19.3":{pages:"666–671",
idea:String.raw`<p>Define \(e^z=e^x(\cos y+i\sin y)\). It keeps all the familiar rules, but gains a surprise: it is periodic with period \(2\pi i\). Sine and cosine, built from \(e^{iz}\), keep their real periods and zeros but become unbounded.</p>`,
body:String.raw`
<div class="def"><span class="lab">Complex exponential</span>
<p>\[e^z=e^{x+iy}=e^x\cos y+ie^x\sin y.\]
\(u=e^x\cos y,\ v=e^x\sin y\) satisfy Cauchy–Riemann everywhere, and \((e^z)'=u_x+iv_x=e^z\).</p></div>
<div class="thm"><span class="lab">Theorems 19.8 and 19.9</span>
<p>\(e^0=1\), \(e^{z+w}=e^ze^w\), \(e^z\neq0\) for every \(z\), \(e^{-z}=1/e^z\), \(\overline{e^{it}}=e^{-it}\). Also \(|e^z|=e^x\) and \(\arg e^z=y\).</p>
<p>\(e^z=1\) exactly when \(z=2n\pi i\). The periods of \(e^z\) are exactly \(2n\pi i\).</p></div>
<p>Unlike the real exponential, \(e^z\) can be negative: \(e^z=-1\) when \(z=(2n+1)\pi i\).</p>
<div class="note"><span class="lab">Solving \(e^z=w\)</span><p>Match modulus and angle: \(e^x=|w|\) so \(x=\ln|w|\); \(y=\arg w+2n\pi\). There are infinitely many solutions, spaced \(2\pi i\) apart.</p></div>
<h3>Cosine and sine</h3>
<p>\[\cos z=\frac{e^{iz}+e^{-iz}}2,\qquad\sin z=\frac{e^{iz}-e^{-iz}}{2i}.\]
Splitting into real and imaginary parts:</p>
<div class="key"><span class="lab">Real and imaginary parts</span>
<p>\(\cos z=\cos x\cosh y-i\sin x\sinh y,\qquad\sin z=\sin x\cosh y+i\cos x\sinh y.\)</p>
<p>So \(\cos(iy)=\cosh y\), \(\sin(iy)=i\sinh y\), and \(\tan(iy)=i\tanh y\).</p></div>
<p>All the old identities hold (\(\sin^2z+\cos^2z=1\), addition formulas, \((\sin z)'=\cos z\), \((\cos z)'=-\sin z\)), and are often easier to prove with exponentials. New behavior: \(|\cos(iy)|=\cosh y\to\infty\), so the complex sine and cosine are <b>unbounded</b>. But no new zeros or periods appear (Theorem 19.10): \(\sin z=0\iff z=n\pi\), \(\cos z=0\iff z=(2n+1)\pi/2\), periods \(2n\pi\).</p>`,
formulas:[["Exponential","\\(e^{x+iy}=e^x(\\cos y+i\\sin y),\\ |e^z|=e^x\\)"],["Period","\\(e^{z+2\\pi i}=e^z\\)"],["Cosine, sine","\\(\\cos z=\\tfrac{e^{iz}+e^{-iz}}2,\\ \\sin z=\\tfrac{e^{iz}-e^{-iz}}{2i}\\)"],["Parts","\\(\\sin z=\\sin x\\cosh y+i\\cos x\\sinh y,\\ \\cos z=\\cos x\\cosh y-i\\sin x\\sinh y\\)"]],
examples:[
E("Example 19.12","Solving an exponential equation",String.raw`<p>Solve \(e^z=1+2i\).</p>`,
[String.raw`<p>\(e^x\cos y=1\), \(e^x\sin y=2\). Square and add: \(e^{2x}=5\), so \(x=\tfrac12\ln5\).</p>`,String.raw`<p>Divide: \(\tan y=2\) with both \(\cos y,\sin y>0\) (quadrant I), so \(y=\arctan2+2n\pi\).</p>`],String.raw`\(z=\frac12\ln5+i(\arctan2+2n\pi)\)`),
E("Text example","Double angle with exponentials",String.raw`<p>Show \(\sin2z=2\sin z\cos z\).</p>`,
[String.raw`<p>\(2\cdot\dfrac{e^{iz}-e^{-iz}}{2i}\cdot\dfrac{e^{iz}+e^{-iz}}2=\dfrac{e^{2iz}-e^{-2iz}}{2i}=\sin2z\).</p>`],"Shown")],
problems:[
E("Problem 1","",String.raw`<p>\(e^i\)</p>`,[String.raw`<p>\(x=0,\ y=1\).</p>`],String.raw`\(\cos1+i\sin1\)`),
E("Problem 2","",String.raw`<p>\(\sin(1-4i)\)</p>`,[String.raw`<p>\(\sin x\cosh y+i\cos x\sinh y\) with \(x=1,\ y=-4\); \(\cosh\) is even, \(\sinh\) odd.</p>`],String.raw`\(\sin1\cosh4-i\cos1\sinh4\)`),
E("Problem 3","",String.raw`<p>\(\cos(3+2i)\)</p>`,[String.raw`<p>\(\cos x\cosh y-i\sin x\sinh y\).</p>`],String.raw`\(\cos3\cosh2-i\sin3\sinh2\)`),
E("Problem 4","",String.raw`<p>\(\tan(3i)\)</p>`,[String.raw`<p>\(\sin3i=i\sinh3\), \(\cos3i=\cosh3\).</p>`],String.raw`\(i\tanh3\)`),
E("Problem 5","",String.raw`<p>\(e^{5+2i}\)</p>`,[],String.raw`\(e^5(\cos2+i\sin2)\)`),
E("Problem 7","",String.raw`<p>\(\sin^2(1+i)\)</p>`,[String.raw`<p>\(\sin^2w=\tfrac12(1-\cos2w)\) with \(2w=2+2i\): \(\cos(2+2i)=\cos2\cosh2-i\sin2\sinh2\).</p>`],String.raw`\(\frac12\big[1-\cos2\cosh2+i\sin2\sinh2\big]\)`),
E("Problem 9","",String.raw`<p>\(e^{\pi i/2}\)</p>`,[],"\\(i\\)"),
E("Problem 11","",String.raw`<p>\(u,v\) for \(e^{z^2}\); verify Cauchy–Riemann.</p>`,
[String.raw`<p>\(z^2=x^2-y^2+2ixy\), so \(e^{z^2}=e^{x^2-y^2}(\cos2xy+i\sin2xy)\).</p>`,String.raw`<p>\(u_x=e^{x^2-y^2}(2x\cos2xy-2y\sin2xy)=v_y\); \(u_y=e^{x^2-y^2}(-2y\cos2xy-2x\sin2xy)=-v_x\).</p>`],String.raw`\(u=e^{x^2-y^2}\cos2xy,\ v=e^{x^2-y^2}\sin2xy\)`),
E("Problem 13","",String.raw`<p>\(u,v\) for \(ze^z\).</p>`,[String.raw`<p>\((x+iy)e^x(\cos y+i\sin y)\).</p>`],String.raw`\(u=e^x(x\cos y-y\sin y),\ v=e^x(y\cos y+x\sin y)\); C–R hold everywhere.`),
E("Problem 15","",String.raw`<p>Solve \(e^z=2i\).</p>`,[String.raw`<p>\(|2i|=2\Rightarrow x=\ln2\); \(\arg2i=\pi/2\).</p>`],String.raw`\(z=\ln2+i\big(\frac\pi2+2k\pi\big)\)`),
E("Problem 17","",String.raw`<p>Solve \(e^z=-2\).</p>`,[String.raw`<p>\(x=\ln2\), \(y=\pi+2k\pi\).</p>`],String.raw`\(z=\ln2+(2k+1)\pi i\)`),
E("Problem 18","",String.raw`<p>Solve \(\sin z=i\).</p>`,
[String.raw`<p>\(\sin x\cosh y=0\Rightarrow\sin x=0\Rightarrow x=n\pi\) (since \(\cosh y\ge1\)).</p>`,String.raw`<p>\(\cos x\sinh y=1\Rightarrow(-1)^n\sinh y=1\). \(n\) even: \(y=\sinh^{-1}1=\ln(1+\sqrt2)\). \(n\) odd: \(y=-\ln(1+\sqrt2)\).</p>`],
String.raw`\(z=2k\pi+i\ln(1+\sqrt2)\) or \(z=(2k+1)\pi-i\ln(1+\sqrt2)\)`)],
more:"Also try Problems 6, 8, 10, 12, 14, 16.",
mistakes:[String.raw`Assuming \(|\sin z|\le1\). False off the real axis: \(\sin(10i)=i\sinh10\approx11013i\).`,String.raw`Giving one solution of \(e^z=w\). There are infinitely many, \(2\pi i\) apart.`],
check:[{q:String.raw`\(|e^{3+4i}|\) is`,o:["5","e^5","e^3","e^4"],a:2,why:"|e^z| = e^x."},
{q:"e^z = 1 exactly when z equals…",o:["2nπi", "nπi", "0 only", "2nπ"],a:0,why:"e^z has period 2πi."},
{q:"Zeros of sin z are…",o:["only z = nπ", "nπ and nπi", "none", "z = π/2 + nπ"],a:0,why:"sin z = 0 forces y = 0 and sin x = 0."}]
},
"19.4":{pages:"671–672",
idea:String.raw`<p>The logarithm undoes the exponential. Since \(e^z\) repeats every \(2\pi i\), each nonzero \(z\) has infinitely many logarithms, one for each choice of argument: \(\log z=\ln|z|+i(\theta+2n\pi)\).</p>`,
body:String.raw`
<p>To solve \(e^w=z\) with \(z=re^{i\theta}\neq0\), write \(w=u+iv\): \(e^ue^{iv}=re^{i\theta}\). Matching moduli, \(e^u=r\Rightarrow u=\ln r\). Matching angles, \(v=\theta+2n\pi\).</p>
<div class="def"><span class="lab">Complex logarithm</span>
<p>\[\log z=\ln|z|+i\arg z=\ln|z|+i(\theta+2n\pi),\qquad n\in\mathbb Z.\]
It is multivalued. The <b>principal value</b> \(\operatorname{Log}z\) uses \(\theta\in(-\pi,\pi]\).</p></div>
<p>Now negative numbers have logarithms: \(\log(-3)=\ln3+(2n+1)\pi i\).</p>
<p>The laws hold as statements about sets of values: every value of \(\log(zw)\) is a value of \(\log z\) plus a value of \(\log w\) (Problem 7), and likewise for quotients. For specific branches, \(\operatorname{Log}(zw)=\operatorname{Log}z+\operatorname{Log}w\) can fail (try \(z=w=-1\)).</p>
<h3>Where Log is analytic</h3>
<div class="key"><span class="lab">Principal log</span><p>\(\operatorname{Log}z=\ln|z|+i\operatorname{Arg}z\), \(-\pi\lt\operatorname{Arg}z\le\pi\). It jumps by \(2\pi i\) across the negative real axis (approach \(-1\) from above: \(i\pi\); from below: \(-i\pi\)). Off that cut, i.e. on the plane with \((-\infty,0]\) removed, it is analytic and \(\frac{d}{dz}\operatorname{Log}z=\frac1z\).</p></div>
<p>Any other branch \(\ln|z|+i\arg z\) with \(\alpha\lt\arg z\le\alpha+2\pi\) works the same way with the cut along the ray at angle \(\alpha\). That is why integrals of \(1/z\) around 0 give \(2\pi i\): no single branch of log is analytic all the way around.</p>`,
formulas:[["Logarithm","\\(\\log z=\\ln|z|+i(\\arg z+2n\\pi)\\)"]],
examples:[
E("Example 19.13","",String.raw`<p>All values of \(\log(1+i)\).</p>`,[String.raw`<p>\(1+i=\sqrt2e^{i\pi/4}\).</p>`],String.raw`\(\ln\sqrt2+i\big(\frac\pi4+2n\pi\big)\)`),
E("Example 19.14","",String.raw`<p>All values of \(\log(-3)\).</p>`,[String.raw`<p>\(-3=3e^{i(\pi+2n\pi)}\).</p>`],String.raw`\(\ln3+(2n+1)\pi i\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(\log(-4i)\)</p>`,[String.raw`<p>\(|-4i|=4\), \(\arg=3\pi/2\) (or \(-\pi/2\)).</p>`],String.raw`\(\ln4+i\big(\frac{3\pi}2+2n\pi\big)\)`),
E("Problem 2","",String.raw`<p>\(\log(2-2i)\)</p>`,[String.raw`<p>\(|2-2i|=2\sqrt2\), quadrant IV angle \(-\pi/4\).</p>`],String.raw`\(\ln(2\sqrt2)+i\big(-\frac\pi4+2n\pi\big)\)`),
E("Problem 3","",String.raw`<p>\(\log(-5)\)</p>`,[],String.raw`\(\ln5+(2n+1)\pi i\)`),
E("Problem 5","",String.raw`<p>\(\log(-9+2i)\)</p>`,[String.raw`<p>\(|z|=\sqrt{85}\); quadrant II: \(\theta=\pi-\arctan\frac29\).</p>`],String.raw`\(\frac12\ln85+i\big(\pi-\arctan\frac29+2n\pi\big)\)`),
E("Problem 7","Proof",String.raw`<p>Show each value of \(\log(zw)\) equals a value of \(\log z\) plus a value of \(\log w\).</p>`,
[String.raw`<p>With \(z=r_1e^{i\theta_1}\), \(w=r_2e^{i\theta_2}\): \(zw=r_1r_2e^{i(\theta_1+\theta_2)}\).</p>`,String.raw`<p>A value of \(\log(zw)\) is \(\ln(r_1r_2)+i(\theta_1+\theta_2+2n\pi)=[\ln r_1+i\theta_1]+[\ln r_2+i(\theta_2+2n\pi)]\), a value of \(\log z\) plus a value of \(\log w\).</p>`],"Shown")],
mistakes:[String.raw`Writing \(\log(-1)\) as "undefined". It is \((2n+1)\pi i\).`],
check:[{q:String.raw`The principal value \(\operatorname{Log}(-e)\) is`,o:["1","1 + πi","−1","undefined"],a:1,why:"ln e + iπ."},
{q:"Log(−1) equals…",o:["iπ", "−iπ", "0", "undefined"],a:0,why:"|−1| = 1 and Arg(−1) = π."},
{q:"Where is Log z analytic?",o:["Off the ray (−∞, 0]", "Everywhere except 0", "Everywhere", "Only on the real axis"],a:0,why:"It jumps across the negative real axis."}]
},
"19.5":{pages:"673–676",
idea:String.raw`<p>Powers are defined through logarithms: \(z^w=e^{w\log z}\). Integer powers are single-valued, \(1/n\) powers have exactly \(n\) values (the vertices of a regular polygon), and most other powers have infinitely many values.</p>`,
body:String.raw`
<h3>\(n\)th roots</h3>
<p>Write \(z=re^{i(\theta+2k\pi)}\). Then
\[z^{1/n}=r^{1/n}e^{i(\theta+2k\pi)/n}=r^{1/n}\Big[\cos\frac{\theta+2k\pi}n+i\sin\frac{\theta+2k\pi}n\Big],\quad k=0,1,\dots,n-1.\]
Other \(k\) repeat these. The \(n\) roots lie on the circle of radius \(r^{1/n}\), equally spaced by \(2\pi/n\).</p>
<p>The <b>\(n\)th roots of unity</b> are \(e^{2\pi ik/n}\), \(k=0,\dots,n-1\): the vertices of a regular \(n\)-gon with one vertex at 1. They add up to 0 (Problem 15).</p>
<h3>Rational powers</h3>
<p>For \(m/n\) in lowest terms, \(z^{m/n}=(z^m)^{1/n}\): first the integer power, then the \(n\) roots.</p>
<h3>General powers</h3>
<div class="def"><span class="lab">Definition</span><p>\[z^w=e^{w\log z}\qquad(z\neq0).\]
Each value of \(\log z\) gives a value. If \(w\) is irrational or non-real, there are infinitely many.</p></div>
<p>Famous example: \(i^i=e^{i\log i}=e^{i\cdot i(\pi/2+2n\pi)}=e^{-(\pi/2+2n\pi)}\). Every value is real.</p>`,
formulas:[["nth roots","\\(z^{1/n}=r^{1/n}e^{i(\\theta+2k\\pi)/n},\\ k=0,\\dots,n-1\\)"],["General power","\\(z^w=e^{w\\log z}\\)"],["Roots of unity","\\(e^{2\\pi ik/n},\\ \\sum_k e^{2\\pi ik/n}=0\\)"]],
examples:[
E("Example 19.15","Fourth roots",String.raw`<p>Fourth roots of \(1+i\).</p>`,
[String.raw`<p>\(1+i=2^{1/2}e^{i(\pi/4+2k\pi)}\).</p>`,String.raw`<p>Roots: \(2^{1/8}e^{i(\pi/4+2k\pi)/4}=2^{1/8}e^{i(\pi+8k\pi)/16}\), \(k=0,1,2,3\).</p>`],String.raw`\(2^{1/8}e^{i\pi/16},\ 2^{1/8}e^{9\pi i/16},\ 2^{1/8}e^{17\pi i/16},\ 2^{1/8}e^{25\pi i/16}\)`),
E("Example 19.16","Fifth roots of unity",String.raw`<p>List the fifth roots of unity.</p>`,[String.raw`<p>\(e^{2\pi ik/5}\), \(k=0,\dots,4\): a regular pentagon inscribed in the unit circle with a vertex at 1.</p>`],String.raw`\(1,\ e^{2\pi i/5},\ e^{4\pi i/5},\ e^{6\pi i/5},\ e^{8\pi i/5}\)`),
E("Example 19.17","Rational power",String.raw`<p>All values of \((2-2i)^{3/5}\).</p>`,
[String.raw`<p>\((2-2i)^3=-16-16i=\sqrt{512}\,e^{i(5\pi/4+2k\pi)}\).</p>`,String.raw`<p>Fifth roots: \(512^{1/10}e^{i(5\pi/4+2k\pi)/5}\), \(k=0,\dots,4\).</p>`],String.raw`\(512^{1/10}e^{i\pi(1+8k)/20}\), i.e. arguments \(\frac{\pi}{4},\frac{13\pi}{20},\frac{21\pi}{20},\frac{29\pi}{20},\frac{37\pi}{20}\)`),
E("Example 19.18","General power",String.raw`<p>All values of \((1-i)^{1+i}\).</p>`,
[String.raw`<p>\(\log(1-i)=\ln\sqrt2+i(-\tfrac\pi4+2n\pi)\).</p>`,String.raw`<p>\((1+i)\log(1-i)=\big[\ln\sqrt2+\tfrac\pi4-2n\pi\big]+i\big[\ln\sqrt2-\tfrac\pi4+2n\pi\big]\).</p>`,String.raw`<p>Exponentiate; the \(2n\pi\) in the angle drops out.</p>`],String.raw`\(\sqrt2e^{\pi/4-2n\pi}\big[\cos(\ln\sqrt2-\frac\pi4)+i\sin(\ln\sqrt2-\frac\pi4)\big]\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(i^{1+i}\)</p>`,[String.raw`<p>\(\log i=i(\tfrac\pi2+2n\pi)\). \((1+i)\log i=i(\tfrac\pi2+2n\pi)-(\tfrac\pi2+2n\pi)\).</p>`],String.raw`\(ie^{-(\pi/2+2n\pi)}\)`),
E("Problem 2","",String.raw`<p>\((1+i)^{2i}\)</p>`,[String.raw`<p>\(2i\log(1+i)=2i\ln\sqrt2-2(\tfrac\pi4+2n\pi)=i\ln2-\tfrac\pi2-4n\pi\).</p>`],String.raw`\(e^{-\pi/2-4n\pi}\big[\cos(\ln2)+i\sin(\ln2)\big]\)`),
E("Problem 3","",String.raw`<p>\(i^i\)</p>`,[String.raw`<p>\(i\log i=i\cdot i(\tfrac\pi2+2n\pi)\).</p>`],String.raw`\(e^{-(\pi/2+2n\pi)}\), all real`),
E("Problem 5","",String.raw`<p>\((-1+i)^{-3i}\)</p>`,[String.raw`<p>\(\log(-1+i)=\ln\sqrt2+i(\tfrac{3\pi}4+2n\pi)\).</p>`,String.raw`<p>\(-3i\log(-1+i)=-3i\ln\sqrt2+3(\tfrac{3\pi}4+2n\pi)=\big(\tfrac{9\pi}4+6n\pi\big)-i\ln(2\sqrt2)\).</p>`],String.raw`\(e^{9\pi/4+6n\pi}\big[\cos(\ln2\sqrt2)-i\sin(\ln2\sqrt2)\big]\) (the book's printed answer has a stray factor 3 in the angle)`),
E("Problem 7","",String.raw`<p>\(i^{1/4}\)</p>`,[String.raw`<p>\(i=e^{i(\pi/2+2k\pi)}\), so \(i^{1/4}=e^{i(\pi+4k\pi)/8}\).</p>`],String.raw`\(e^{i(\pi+4k\pi)/8}\), \(k=0,1,2,3\)`),
E("Problem 8","",String.raw`<p>\(16^{1/4}\)</p>`,[String.raw`<p>\(16=16e^{2k\pi i}\): \(2e^{k\pi i/2}\).</p>`],"\\(2,\\ 2i,\\ -2,\\ -2i\\)"),
E("Problem 9","",String.raw`<p>\((-4)^{2-i}\)</p>`,[String.raw`<p>\(\log(-4)=\ln4+(2n+1)\pi i\).</p>`,String.raw`<p>\((2-i)\log(-4)=[2\ln4+(2n+1)\pi]+i[2(2n+1)\pi-\ln4]\).</p>`],String.raw`\(16e^{(2n+1)\pi}\big[\cos(\ln4)-i\sin(\ln4)\big]\)`),
E("Problem 11","",String.raw`<p>\((-16)^{1/4}\)</p>`,[String.raw`<p>\(-16=16e^{i(\pi+2k\pi)}\): \(2e^{i(2k+1)\pi/4}\).</p>`],String.raw`\(\sqrt2(\pm1\pm i)\)`),
E("Problem 13","",String.raw`<p>\(1^{1/6}\)</p>`,[],String.raw`The sixth roots of unity \(e^{k\pi i/3}\): \(\pm1,\ \pm\frac12\pm\frac{\sqrt3}2i\)`),
E("Problem 15","Proof",String.raw`<p>Show the \(n\)th roots of unity (\(n\ge2\)) sum to 0.</p>`,[String.raw`<p>They are \(1,\omega,\omega^2,\dots,\omega^{n-1}\) with \(\omega=e^{2\pi i/n}\neq1\).</p>`,String.raw`<p>Geometric sum: \(\dfrac{1-\omega^n}{1-\omega}=\dfrac{1-1}{1-\omega}=0\).</p>`],"Shown. (Geometrically: the vectors to the vertices of a regular polygon cancel.)")],
more:"Also try Problems 4, 6, 10, 12, 14, 16.",
mistakes:[String.raw`Listing only one root. \(z^{1/n}\) always has \(n\) values for \(z\neq0\).`,String.raw`Forgetting the \(2n\pi\) when computing \(z^w\) with non-real \(w\): it changes the modulus of the answer.`],
check:[{q:String.raw`How many distinct values does \(z^{1/3}\) have for \(z\neq0\)?`,o:["1","2","3","infinitely many"],a:2,why:"Three cube roots, 120° apart."},
{q:"How many distinct values does z^(1/4) have for z ≠ 0?",o:["4", "1", "2", "infinitely many"],a:0,why:"Four nth roots, spaced 2π/4 apart."},
{q:"i^i has…",o:["infinitely many real values", "one complex value", "no value", "two values"],a:0,why:"i^i = e^{i log i} = e^{−π/2 − 2nπ}, all real."}]}
}
});
})();
