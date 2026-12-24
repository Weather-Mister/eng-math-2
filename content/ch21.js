(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(21,{
intro:String.raw`<p>Analytic functions are exactly the functions that equal their Taylor series. Where a function blows up at a point, a Laurent series (with negative powers) still describes it nearby. The coefficient of \(1/(z-z_0)\) in that series is the residue, which is all you need for the integrals of Chapter 22.</p>`,
map:String.raw`<ul><li>21.1: power series, radius of convergence, Taylor series, order of a zero.</li><li>21.2: Laurent series on an annulus, built from known series.</li></ul><p>In practice you almost never compute coefficients by the formula. You build series from the five you know: \(\frac1{1-w}\), \(e^w\), \(\sin w\), \(\cos w\), and their relatives, by substitution, multiplication and partial fractions.</p>`,
sections:{
"21.1":{pages:"697–707",
idea:String.raw`<p>A power series \(\sum c_n(z-z_0)^n\) converges inside a disk and diverges outside it. If \(f\) is analytic on a disk around \(z_0\), its Taylor series converges to \(f\) on the largest such disk that avoids the singularities. So the radius is the distance from \(z_0\) to the nearest bad point.</p>`,
body:String.raw`
<div class="thm"><span class="lab">Theorem 21.1, convergence</span><p>For \(\sum c_n(z-z_0)^n\), exactly one holds: it converges only at \(z_0\); it converges for all \(z\); or there is \(R\gt0\) with convergence (absolute) for \(|z-z_0|\lt R\) and divergence for \(|z-z_0|\gt R\). \(R\) is the radius of convergence.</p></div>
<p>Find \(R\) with the ratio test: if \(\big|c_{n+1}/c_n\big|\to L\), then \(R=1/L\). (Or the root test: \(|c_n|^{1/n}\to L\).) Nothing is claimed on the circle itself.</p>
<p>Inside the disk you may differentiate and integrate term by term (Theorem 21.2); the new series has the same radius.</p>
<div class="thm"><span class="lab">Theorem 21.3, Taylor expansion</span>
<p>If \(f\) is analytic on \(|z-z_0|\lt R\), then there
\[f(z)=\sum_{n=0}^\infty\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n,\qquad\frac{f^{(n)}(z_0)}{n!}=\frac1{2\pi i}\oint\frac{f(w)}{(w-z_0)^{n+1}}dw.\]
The largest such \(R\) is the distance from \(z_0\) to the nearest point where \(f\) fails to be analytic.</p></div>
<div class="key"><span class="lab">The series to know (all \(|z|\lt\infty\) except the first)</span>
<p>\[\frac1{1-z}=\sum z^n\ (|z|\lt1),\quad e^z=\sum\frac{z^n}{n!},\quad\sin z=\sum\frac{(-1)^nz^{2n+1}}{(2n+1)!},\quad\cos z=\sum\frac{(-1)^nz^{2n}}{(2n)!}.\]
\(\sinh,\cosh\) are the same without the \((-1)^n\).</p></div>
<p>Uniqueness: any power series that equals \(f\) near \(z_0\) is the Taylor series, so a series found by any trick is <i>the</i> series.</p>
<h3>Geometric-series trick</h3>
<p>To expand \(\frac1{a+bz}\) about \(z_0\), write it in terms of \(w=z-z_0\), pull out the constant, and get \(\frac1{c}\cdot\frac1{1-(\cdots)w}\). Example 21.4 does \(\frac{2i}{4+iz}\) about \(-3i\): \(4+iz=7+i(z+3i)\), so
\[\frac{2i}{4+iz}=\frac{2i}7\sum_{n\ge0}(-1)^n\Big(\frac i7\Big)^n(z+3i)^n,\qquad|z+3i|\lt7.\]
The radius 7 is the distance from \(-3i\) to the pole \(4i\).</p>
<h3>Zeros</h3>
<div class="def"><span class="lab">Order of a zero</span><p>\(f\) has a zero of order \(m\) at \(z_0\) if \(f(z_0)=\cdots=f^{(m-1)}(z_0)=0\ne f^{(m)}(z_0)\). Equivalently \(f(z)=(z-z_0)^mg(z)\) with \(g\) analytic and \(g(z_0)\ne0\): the series starts at the \(m\)-th power.</p></div>
<p>Orders add under multiplication (\(z^2\sin z\): \(2+1=3\)) and subtract under division. Zeros of a nonconstant analytic function are isolated (Theorem 21.4).</p>`,
formulas:[["Ratio test radius","\\(R=\\lim|c_n/c_{n+1}|\\)"],["Taylor","\\(f=\\sum\\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n\\)"],["Geometric","\\(\\frac1{1-w}=\\sum w^n,\\ |w|\\lt1\\)"],["Zero of order m","\\(f=(z-z_0)^mg,\\ g(z_0)\\ne0\\)"]],
examples:[
E("Example 21.1","Radius by ratio test",String.raw`<p>\(\sum\dfrac{(-1)^n}{2^{n+1}}(z-1+2i)^n\).</p>`,
[String.raw`<p>\(\left|\frac{c_{n+1}}{c_n}\right||z-1+2i|=\tfrac12|z-1+2i|\lt1\).</p>`],String.raw`\(R=2\), disk \(|z-1+2i|\lt2\)`),
E("Example 21.2","Substitution",String.raw`<p>Maclaurin series of \(e^{z^2}\).</p>`,[String.raw`<p>Replace \(z\) by \(z^2\) in \(e^z\).</p>`],String.raw`\(\sum\frac{z^{2n}}{n!}\), all \(z\)`),
E("Example 21.3","Differentiating",String.raw`<p>Series for \(\frac1{(1-z)^2}\) and \(\frac1{(1-z)^3}\).</p>`,
[String.raw`<p>Differentiate \(\frac1{1-z}=\sum z^n\): \(\frac1{(1-z)^2}=\sum_{n\ge1}nz^{n-1}\).</p>`,String.raw`<p>Again: \(\frac2{(1-z)^3}=\sum_{n\ge2}n(n-1)z^{n-2}\).</p>`],String.raw`\(\frac1{(1-z)^3}=\sum_{n\ge2}\frac{n(n-1)}2z^{n-2}\), \(|z|\lt1\)`),
E("Example 21.5","Order of a zero",String.raw`<p>Order of the zero of \(z^2\sin z\) at 0.</p>`,
[String.raw`<p>\(z^2\big(z-\frac{z^3}{6}+\cdots\big)=z^3-\frac{z^5}6+\cdots\). First nonzero term is \(z^3\).</p>`],"3"),
E("Example 21.6","",String.raw`<p>\(\dfrac{\cos^3z}{(z-\pi/2)^2}\) at \(\pi/2\).</p>`,[String.raw`<p>\(\cos z\) has a simple zero at \(\pi/2\), so \(\cos^3z\) has order 3. Subtract 2.</p>`],"zero of order 1")],
problems:[
E("Problem 1","",String.raw`<p>Radius and disk: \(\sum\frac{n+1}{2^n}(z+3i)^n\).</p>`,[String.raw`<p>\(\frac{c_{n+1}}{c_n}=\frac{n+2}{2(n+1)}\to\frac12\).</p>`],String.raw`\(R=2\), \(|z+3i|\lt2\)`),
E("Problem 2","",String.raw`<p>\(\sum\frac{(-1)^n}{(2n+1)^2}(z-i)^{2n}\).</p>`,[String.raw`<p>Ratio of consecutive terms \(\to|z-i|^2\). Need \(|z-i|^2\lt1\).</p>`],String.raw`\(R=1\), \(|z-i|\lt1\)`),
E("Problem 4","",String.raw`<p>\(\sum\big(\frac{2i}{5+i}\big)^n(z+3-4i)^n\).</p>`,[String.raw`<p>Geometric with ratio \(\frac{2i}{5+i}(z+3-4i)\); \(\left|\frac{2i}{5+i}\right|=\frac2{\sqrt{26}}\).</p>`],String.raw`\(R=\frac{\sqrt{26}}2\), \(|z+3-4i|\lt\frac{\sqrt{26}}2\)`),
E("Problem 5","",String.raw`<p>\(\sum\frac{i^n}{2^{n+1}}(z+8i)^n\).</p>`,[String.raw`<p>\(|c_{n+1}/c_n|=\tfrac12\).</p>`],String.raw`\(R=2\), \(|z+8i|\lt2\)`),
E("Problem 6","",String.raw`<p>\(\sum\frac{(1-i)^n}{n+2}(z-3)^n\).</p>`,[String.raw`<p>\(|c_{n+1}/c_n|\to|1-i|=\sqrt2\).</p>`],String.raw`\(R=\frac1{\sqrt2}\), \(|z-3|\lt\frac1{\sqrt2}\)`),
E("Problem 7","",String.raw`<p>Can \(\sum c_n(z-2i)^n\) converge at 0 and diverge at \(i\)?</p>`,[String.raw`<p>Converging at 0 means \(R\ge|0-2i|=2\). But \(|i-2i|=1\lt2\), so it must converge at \(i\).</p>`],"No"),
E("Problem 8","",String.raw`<p>Can \(\sum c_n(z-4+2i)^n\) converge at \(i\) and diverge at \(1+i\)?</p>`,[String.raw`<p>\(|i-(4-2i)|=5\), \(|1+i-(4-2i)|=3\sqrt2\approx4.24\lt5\).</p>`],"No"),
E("Problem 9","",String.raw`<p>Taylor series of \(\cos2z\) about 0.</p>`,[String.raw`<p>Substitute \(2z\) into \(\cos\).</p>`],String.raw`\(\sum\frac{(-1)^n2^{2n}}{(2n)!}z^{2n}\), all \(z\)`),
E("Problem 10","",String.raw`<p>\(e^{-z}\) about \(-3i\).</p>`,[String.raw`<p>\(e^{-z}=e^{3i}e^{-(z+3i)}\).</p>`],String.raw`\(e^{3i}\sum\frac{(-1)^n}{n!}(z+3i)^n\)`),
E("Problem 11","",String.raw`<p>\(z^2-3z+i\) about \(2-i\).</p>`,[String.raw`<p>\(f(2-i)=(3-4i)-6+3i+i=-3\), \(f'(2-i)=2(2-i)-3=1-2i\), \(f''/2=1\).</p>`],String.raw`\(-3+(1-2i)(z-2+i)+(z-2+i)^2\)`),
E("Problem 13","",String.raw`<p>\((z-9)^2\) about \(1+i\).</p>`,[String.raw`<p>\(z-9=w+(-8+i)\) with \(w=z-1-i\). Square.</p>`],String.raw`\(63-16i+(-16+2i)(z-1-i)+(z-1-i)^2\)`),
E("Problem 14","",String.raw`<p>\(\sin(z+i)\) about \(-i\).</p>`,[String.raw`<p>It is already \(\sin w\) with \(w=z+i\).</p>`],String.raw`\(\sum\frac{(-1)^n}{(2n+1)!}(z+i)^{2n+1}\)`),
E("Problem 15","From an ODE",String.raw`<p>\(f''=2f+1\), \(f(0)=1\), \(f'(0)=i\). First six Maclaurin terms.</p>`,
[String.raw`<p>\(f''(0)=3\). Differentiate the ODE: \(f'''=2f'\Rightarrow f'''(0)=2i\); \(f^{(4)}=2f''\Rightarrow6\); \(f^{(5)}=2f'''\Rightarrow4i\).</p>`,String.raw`<p>Divide by \(n!\).</p>`],String.raw`\(1+iz+\frac32z^2+\frac i3z^3+\frac14z^4+\frac{i}{30}z^5+\cdots\)`),
E("Problem 16","",String.raw`<p>Maclaurin series of \(\sin^2z\).</p>`,[String.raw`<p>Easiest: \(\sin^2z=\frac{1-\cos2z}2=\frac12\sum_{n\ge1}\frac{(-1)^{n+1}(2z)^{2n}}{(2n)!}\).</p>`],String.raw`\(z^2-\frac{z^4}3+\frac{2z^6}{45}-\frac{z^8}{315}+\cdots\)`),
E("Problem 18","Order of zero",String.raw`<p>\(z^3\cos z\) at 0.</p>`,[],"3"),
E("Problem 19","",String.raw`<p>\(z^2\sin^2z\) at 0.</p>`,[String.raw`<p>\(2+2\cdot1\).</p>`],"4"),
E("Problem 20","",String.raw`<p>\((z-\pi/2)^2\cos z\) at \(\pi/2\).</p>`,[String.raw`<p>\(2+1\).</p>`],"3"),
E("Problem 21","",String.raw`<p>\(\cos^3z\) at \(3\pi/2\).</p>`,[String.raw`<p>\(\cos\) has a simple zero there (\(-\sin(3\pi/2)=1\ne0\)).</p>`],"3"),
E("Problem 22","",String.raw`<p>\(\cos^4(z-\pi/2)\) at 0.</p>`,[String.raw`<p>\(\cos(z-\pi/2)=\sin z\), so this is \(\sin^4z\).</p>`],"4"),
E("Problem 23","",String.raw`<p>\(\sin(z^4)/z^2\) at 0 (defined as 0 there).</p>`,[String.raw`<p>\(\sin z^4=z^4-\cdots\), divide by \(z^2\).</p>`],"2")],
mistakes:[String.raw`Saying the series converges on the boundary circle. The theorem says nothing there.`,String.raw`Getting the radius wrong by ignoring a singularity: for \(\frac1{1+z^2}\) about 0 it's 1, even though nothing goes wrong on the real line.`],
check:[{q:String.raw`Radius of the Taylor series of \(\frac{1}{z-3i}\) about \(1\)?`,o:["1","3","√10","∞"],a:2,why:String.raw`Distance from 1 to 3i.`},{q:String.raw`Order of the zero of \(1-\cos z\) at 0?`,o:["1","2","3","4"],a:1,why:String.raw`\(1-\cos z=z^2/2-\cdots\)`}]
},
"21.2":{pages:"707–712",
idea:String.raw`<p>Near an isolated singularity \(z_0\), \(f\) has a series with both positive and negative powers of \(z-z_0\). The negative-power part (the principal part) records how \(f\) blows up. The coefficient of \((z-z_0)^{-1}\) will be called the residue.</p>`,
body:String.raw`
<p>An <b>annulus</b> is \(r\lt|z-z_0|\lt R\) (\(r\) may be 0, giving a punctured disk; \(R\) may be \(\infty\)).</p>
<div class="thm"><span class="lab">Theorem 21.5, Laurent expansion</span>
<p>If \(f\) is analytic on \(r\lt|z-z_0|\lt R\), then there
\[f(z)=\sum_{n=-\infty}^{\infty}c_n(z-z_0)^n,\qquad c_n=\frac1{2\pi i}\oint_\gamma\frac{f(w)}{(w-z_0)^{n+1}}dw,\]
for any circle \(\gamma\) about \(z_0\) in the annulus. The series is unique for that annulus.</p></div>
<div class="key"><span class="lab">The one coefficient that matters</span><p>For \(n=-1\): \(c_{-1}=\frac1{2\pi i}\oint_\gamma f(w)\,dw\). So \(\oint_\gamma f\,dz=2\pi ic_{-1}\). That is the residue theorem in embryo.</p></div>
<h3>How to build a Laurent series</h3>
<ol class="steps-inline"><li>Set \(w=z-z_0\) and rewrite \(f\) in \(w\).</li>
<li>Split off the factor that blows up (a power of \(w\), or after partial fractions a term \(\frac{A}{w}\)).</li>
<li>Expand the rest as a Taylor series in \(w\) (geometric series, \(e^w\), \(\sin w\), ...), valid out to the next singularity.</li>
<li>Multiply back. \(R\) is the distance from \(z_0\) to the nearest other singularity.</li></ol>
<p>Example 21.9 does this for \(\frac1{(z+1)(z-3i)}\) about \(-1\): partial fractions leave one term in \(\frac1{z+1}\) and one term \(\frac1{z-3i}=\frac1{(z+1)-(1+3i)}\), which is a geometric series for \(|z+1|\lt|1+3i|=\sqrt{10}\).</p>`,
formulas:[["Laurent","\\(f=\\sum_{-\\infty}^{\\infty}c_n(z-z_0)^n\\)"],["Coefficients","\\(c_n=\\frac1{2\\pi i}\\oint\\frac{f(w)}{(w-z_0)^{n+1}}dw\\)"],["Key fact","\\(\\oint f\\,dz=2\\pi ic_{-1}\\)"]],
examples:[
E("Example 21.7","",String.raw`<p>Laurent series of \(e^{1/z}\) about 0.</p>`,[String.raw`<p>Put \(1/z\) into \(e^w\).</p>`],String.raw`\(\sum_{n\ge0}\frac1{n!z^n}=1+\frac1z+\frac1{2z^2}+\cdots\), \(0\lt|z|\lt\infty\)`),
E("Example 21.8","",String.raw`<p>\(\cos z/z^5\) about 0.</p>`,[String.raw`<p>Divide the cosine series by \(z^5\).</p>`],String.raw`\(\frac1{z^5}-\frac1{2z^3}+\frac1{24z}-\frac{z}{720}+\cdots\)`),
E("Example 21.9","Partial fractions",String.raw`<p>\(\frac1{(z+1)(z-3i)}\) about \(-1\).</p>`,
[String.raw`<p>\(\frac1{(z+1)(z-3i)}=\frac{-1+3i}{10}\frac1{z+1}+\frac{1-3i}{10}\frac1{z-3i}\).</p>`,String.raw`<p>\(\frac1{z-3i}=\frac{-1}{1+3i}\frac1{1-\frac{z+1}{1+3i}}=-\sum\frac{(z+1)^n}{(1+3i)^{n+1}}\).</p>`],String.raw`\(\frac{-1+3i}{10}\frac1{z+1}-\frac{1-3i}{10}\sum_{n\ge0}\frac{(z+1)^n}{(1+3i)^{n+1}}\), \(0\lt|z+1|\lt\sqrt{10}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(2z/(1+z^2)\) about \(i\).</p>`,[String.raw`<p>Partial fractions: \(\frac{2z}{(z-i)(z+i)}=\frac1{z-i}+\frac1{z+i}\).</p>`,String.raw`<p>\(\frac1{z+i}=\frac1{2i+(z-i)}=\frac1{2i}\sum(-1)^n\frac{(z-i)^n}{(2i)^n}\).</p>`],String.raw`\(\frac1{z-i}+\frac1{2i}\sum_{n\ge0}\frac{(-1)^n}{(2i)^n}(z-i)^n\), \(0\lt|z-i|\lt2\)`),
E("Problem 2","",String.raw`<p>\(\sin z/z^2\) about 0.</p>`,[],String.raw`\(\frac1z-\frac z6+\frac{z^3}{120}-\cdots=\sum\frac{(-1)^nz^{2n-1}}{(2n+1)!}\), \(0\lt|z|\lt\infty\)`),
E("Problem 3","",String.raw`<p>\((1-\cos2z)/z^2\) about 0.</p>`,[String.raw`<p>\(1-\cos2z=\sum_{n\ge1}\frac{(-1)^{n+1}(2z)^{2n}}{(2n)!}\).</p>`],String.raw`\(\sum_{n\ge1}\frac{(-1)^{n+1}4^n}{(2n)!}z^{2n-2}=2-\frac{2z^2}3+\cdots\) (no negative powers: removable)`),
E("Problem 4","",String.raw`<p>\(z^2\cos(i/z)\) about 0.</p>`,[String.raw`<p>\((i/z)^{2n}=(-1)^nz^{-2n}\), which cancels the \((-1)^n\) of the cosine.</p>`],String.raw`\(\sum_{n\ge0}\frac{z^{2-2n}}{(2n)!}=z^2+\frac12+\frac1{24z^2}+\cdots\)`),
E("Problem 5","",String.raw`<p>\(z^2/(1-z)\) about 1.</p>`,[String.raw`<p>\(w=z-1\): \(\frac{(w+1)^2}{-w}=-w-2-\frac1w\). A finite Laurent series.</p>`],String.raw`\(-\frac1{z-1}-2-(z-1)\), \(0\lt|z-1|\lt\infty\)`),
E("Problem 6","",String.raw`<p>\((z^2+1)/(2z-1)\) about \(\tfrac12\).</p>`,[String.raw`<p>\(w=z-\frac12\): \(z^2+1=w^2+w+\frac54\), \(2z-1=2w\).</p>`],String.raw`\(\frac{5}{8(z-\frac12)}+\frac12+\frac12(z-\tfrac12)\)`),
E("Problem 7","",String.raw`<p>\(e^{z^2}/z^2\) about 0.</p>`,[],String.raw`\(\sum\frac{z^{2n-2}}{n!}=\frac1{z^2}+1+\frac{z^2}2+\cdots\)`),
E("Problem 8","",String.raw`<p>\(\sin(4z)/z\) about 0.</p>`,[],String.raw`\(\sum\frac{(-1)^n4^{2n+1}}{(2n+1)!}z^{2n}\) (removable)`),
E("Problem 9","",String.raw`<p>\((z+i)/(z-i)\) about \(i\).</p>`,[String.raw`<p>\(z+i=(z-i)+2i\).</p>`],String.raw`\(1+\frac{2i}{z-i}\)`),
E("Problem 10","",String.raw`<p>\(\sinh(1/z^3)\) about 0.</p>`,[],String.raw`\(\sum\frac1{(2n+1)!\,z^{6n+3}}\), \(0\lt|z|\lt\infty\)`)],
mistakes:[String.raw`Expanding in powers of \(z\) instead of \(z-z_0\).`,String.raw`Forgetting that the annulus stops at the nearest other singularity.`],
check:[{q:String.raw`Coefficient of \(1/z\) in the Laurent series of \(\frac{e^z}{z^3}\) about 0?`,o:["1","1/2","1/6","0"],a:1,why:String.raw`The \(z^2\) coefficient of \(e^z\) is \(1/2\).`},
{q:"A Laurent series about z₀ allows…",o:["negative powers of (z−z₀)", "only positive powers", "only even powers", "no constant term"],a:0,why:"That is what distinguishes it from a Taylor series."},
{q:"The Laurent series of 1/(z(1−z)) on 0 < |z| < 1 starts with…",o:["1/z + 1 + z + …", "1 + z + z² + …", "−1/z − 1 − …", "1/z only"],a:0,why:"1/z · 1/(1−z) = 1/z · Σzⁿ."}]}
}
});
})();
