(function(){
const E=(ref,title,q,steps,ans,hint)=>({ref,title,q,steps,ans,hint});
EM.chapter(23,{
intro:String.raw`<p>An analytic function with \(f'\ne0\) preserves angles, so it maps small squares to small squares. That lets you move a problem (heat flow, potential, fluid flow) from an awkward region to a simple one like a disk or half-plane, solve it there, and map back. Check your syllabus: this chapter is often skipped or covered lightly.</p>`,
map:String.raw`<ul><li>23.1: images of regions under \(e^z\), \(z^2\), \(\sin z\); bilinear (Möbius) transformations, which send circles and lines to circles and lines; the three-point theorem.</li><li>23.2: building maps between disks, half-planes and wedges.</li></ul>`,
sections:{
"23.1":{pages:"735–749",
idea:String.raw`<p>A mapping \(w=f(z)\) is <b>conformal</b> where it preserves angles between curves, both size and sense. Analytic functions are conformal wherever \(f'(z)\ne0\). Bilinear maps \(\frac{az+b}{cz+d}\) are the workhorses: any three points can be sent to any three points, and circles and lines go to circles and lines.</p>`,
body:String.raw`
<div class="w" data-w="cmap" data-o='{"m":"sq"}'></div>
<h3>Reading a mapping</h3>
<ul><li>\(w=e^z\): the horizontal line \(y=c\) goes to the ray \(\arg w=c\); the vertical segment \(x=c\) goes to an arc of \(|w|=e^c\). A rectangle \(a\le x\le b\), \(c\le y\le d\) maps to a piece of an annulus.</li>
<li>\(w=z^2\): angles at 0 double. The sector \(\alpha\le\theta\le\beta\) goes to \(2\alpha\le\arg w\le2\beta\).</li>
<li>\(w=\sin z\), \(\cos z\): horizontal lines go to ellipses, vertical lines to hyperbolas, all with foci \(\pm1\).</li></ul>
<div class="thm"><span class="lab">Theorem 23.1</span><p>If \(f\) is analytic at \(z_0\) and \(f'(z_0)\ne0\), then \(f\) is conformal at \(z_0\): curves are turned by \(\arg f'(z_0)\) and stretched by \(|f'(z_0)|\).</p></div>
<h3>Bilinear transformations</h3>
<div class="def"><span class="lab">Definition</span><p>\(T(z)=\dfrac{az+b}{cz+d}\) with \(ad-bc\ne0\). Built from translations \(z+b\), rotation and magnification \(az\), and the inversion \(1/z\).</p></div>
<div class="key"><span class="lab">Facts to use</span><ul>
<li>A bilinear map sends every circle or line to a circle or line (Theorem 23.2). A line goes to a line exactly when it passes through the point sent to \(\infty\) (or for maps with \(c=0\)).</li>
<li><b>Three-point theorem</b> (23.3): there is exactly one bilinear \(T\) with \(z_j\to w_j\), \(j=1,2,3\). Find it from
\[\frac{(w_1-w)(w_3-w_2)}{(w_1-w_2)(w_3-w)}=\frac{(z_1-z)(z_3-z_2)}{(z_1-z_2)(z_3-z)}\]
and solve for \(w\). If some \(w_j=\infty\), drop the two factors containing it.</li>
<li>Interior goes to interior: check one interior point to see which side of the image circle you land on.</li></ul></div>
<p>Inversion example (23.7): \(w=1/z\) sends the line \(\operatorname{Re}z=a\ne0\) to the circle \(\big|w-\frac1{2a}\big|=\frac1{2|a|}\), which passes through 0.</p>
<h3>The Riemann sphere (23.1.2)</h3>
<p>Put a sphere of radius 1 on the plane, touching at 0, with north pole \(N=(0,0,2)\). The line from \(N\) through a point \(z\) of the plane meets the sphere once: that is stereographic projection. Every \(z\) gets one point of the sphere, and \(N\) itself is the point at infinity. Large \(|z|\) means near \(N\).</p>
<p>This is why "a line is a circle through \(\infty\)": lines in the plane become circles through \(N\) on the sphere. It also makes \(T(-d/c)=\infty\) and \(T(\infty)=a/c\) honest values, so a bilinear map is a one-to-one map of the whole sphere onto itself.</p>
<div class="thm"><span class="lab">Theorem 23.4, sending a point to \(\infty\)</span><p>For distinct \(z_1,z_2,z_3\) and distinct \(w_1,w_2\), there is a bilinear \(T\) with \(T(z_1)=w_1\), \(T(z_2)=w_2\), \(T(z_3)=\infty\): solve \((w_1-w)(z_1-z_2)(z_3-z)=(z_1-z)(z_3-z_2)(w_1-w_2)\) for \(w\). In practice, put \((z-z_3)\) in the denominator.</p></div>`,
formulas:[["Bilinear","\\(T(z)=\\frac{az+b}{cz+d},\\ ad-bc\\ne0\\)"],["Three-point","\\(\\frac{(w_1-w)(w_3-w_2)}{(w_1-w_2)(w_3-w)}=\\frac{(z_1-z)(z_3-z_2)}{(z_1-z_2)(z_3-z)}\\)"],["Conformal","\\(f'(z_0)\\ne0\\)"]],
examples:[
E("Example 23.7","Inversion of a line",String.raw`<p>Image of \(\operatorname{Re}z=a\) (\(a\ne0\)) under \(w=1/z\).</p>`,
[String.raw`<p>\(w=\frac1{a+iy}=\frac{a-iy}{a^2+y^2}\), so \(u=\frac{a}{a^2+y^2}\), \(v=\frac{-y}{a^2+y^2}\).</p>`,String.raw`<p>\(u^2+v^2=\frac1{a^2+y^2}=\frac ua\). Complete the square.</p>`],String.raw`circle \(\big(u-\frac1{2a}\big)^2+v^2=\frac1{4a^2}\) (without the origin)`),
E("Example 23.9","A point to infinity",String.raw`<p>Bilinear map with \(i\to4i\), \(1\to3-i\), \(2+i\to\infty\).</p>`,
[String.raw`<p>\(w_3=\infty\): the formula reduces to \(\frac{w_1-w}{w_1-w_2}=\frac{(z_1-z)(z_3-z_2)}{(z_1-z_2)(z_3-z)}\).</p>`,String.raw`<p>Solve for \(w\). Check: the denominator vanishes at \(2+i\), and \(T(i)=\frac{8+8i}{2-2i}=4i\).</p>`],String.raw`\(w=\frac{(4-6i)z+2+4i}{(-1+i)z+3-i}\)`)],
problems:[
E("Problem 4","",String.raw`<p>Image of the sector \(\pi/4\le\theta\le5\pi/4\) under \(w=z^2\).</p>`,[String.raw`<p>Angles double: \(\pi/2\le\arg w\le5\pi/2\).</p>`],"the whole plane (each direction covered once, the boundary ray along the positive imaginary axis twice)"),
E("Problem 5","",String.raw`<p>Sector \(\pi/6\le\theta\le\pi/3\) under \(w=z^3\).</p>`,[],String.raw`the sector \(\pi/2\le\arg w\le\pi\), the second quadrant`),
E("Problem 10","",String.raw`<p>Strip \(0\le\operatorname{Im}z\le2\pi\) under \(e^z\).</p>`,[String.raw`<p>Each horizontal line becomes a ray; \(y\) runs over a full turn.</p>`],"the plane without the origin"),
E("Problem 11","",String.raw`<p>\(w=2i/z\), line \(\operatorname{Re}z=-4\).</p>`,[String.raw`<p>The line misses 0, so its image is a circle through 0. \(z=-4\to-i/2\); \(z\to\infty\) gives \(w\to0\). By symmetry the center is on the imaginary axis.</p>`],String.raw`circle \(|w+\frac i4|=\frac14\)`),
E("Problem 12","",String.raw`<p>\(w=2iz-4\), line \(\operatorname{Re}z=5\).</p>`,[String.raw`<p>\(z=5+iy\Rightarrow w=-4-2y+10i\).</p>`],String.raw`the line \(\operatorname{Im}w=10\)`),
E("Problem 14","",String.raw`<p>\(w=\frac{z-1+i}{2z+1}\), circle \(|z|=4\).</p>`,[String.raw`<p>The circle doesn't pass through \(-\frac12\), so the image is a circle. Find the images of three points (\(4,-4,4i\)) and the circle through them.</p>`],String.raw`circle with center \(\frac{11}{21}-\frac{i}{63}\), radius \(\frac{4\sqrt{13}}{63}\)`),
E("Problem 17","",String.raw`<p>\(1\to1,\ 2\to-i,\ 3\to1+i\).</p>`,[String.raw`<p>Three-point formula, solve for \(w\). Check each point.</p>`],String.raw`\(w=\frac{(1+4i)z-3-8i}{(2+3i)z-4-7i}\)`),
E("Problem 18","",String.raw`<p>\(i\to i,\ 1\to-i,\ 2\to0\).</p>`,[],String.raw`\(w=\frac{iz-2i}{(2+i)z-1-i}\)`),
E("Problem 19","",String.raw`<p>\(1\to1+i,\ 2i\to3-i,\ 4\to\infty\).</p>`,[String.raw`<p>Denominator \(z-4\).</p>`],String.raw`\(w=\frac{(33+i)z-48-16i}{5z-20}\)`),
E("Problem 20","",String.raw`<p>\(-5+2i\to1,\ 3i\to0,\ -1\to\infty\).</p>`,[String.raw`<p>Numerator vanishes at \(3i\), denominator at \(-1\): \(w=k\frac{z-3i}{z+1}\), fix \(k\) with the first point.</p>`],String.raw`\(w=\frac{(9-7i)(z-3i)}{13(z+1)}\)`),
E("Problem 21","",String.raw`<p>\(6+i\to2-i,\ i\to3i,\ 4\to-i\).</p>`,[],String.raw`\(w=\frac{(3+22i)z+4-75i}{(2+3i)z-21+4i}\)`)],
more:"Problems 1 to 3 ask for images of rectangles under \\(e^z,\\cos z,4\\sin z\\): find the image of each edge. The widget above shows several of these maps.",
mistakes:[String.raw`Forgetting that a bilinear map can turn the inside of a circle into the outside. Test one interior point.`],
check:[{q:String.raw`Under \(w=1/z\), the line \(\operatorname{Re}z=1\) maps to`,o:["a line","a circle through 0","a circle not through 0","a ray"],a:1,why:"The line doesn't pass through 0, which maps to ∞, so the image is a circle; ∞ on the line maps to 0."},
{q:"A bilinear map sends circles and lines to…",o:["circles and lines", "only circles", "only lines", "parabolas"],a:0,why:"Theorem 23.2."},
{q:"w = 1/z sends a line through 0 to…",o:["a line through 0", "a circle through 0", "a circle not through 0", "a point"],a:0,why:"Lines through 0 pass through the point sent to ∞."}]
},
"23.2":{pages:"749–764",
idea:String.raw`<p>To map one region onto another, map boundary to boundary and check one interior point. Disks and half-planes go to each other by bilinear maps; wedges open or close with powers \(z^\alpha\); strips come from \(\log\).</p>`,
body:String.raw`
<div class="thm"><span class="lab">Riemann mapping theorem</span><p>Every simply connected domain other than the whole plane can be mapped one-to-one and conformally onto the unit disk. It says a map exists, not how to find it.</p></div>
<div class="note"><span class="lab">Recipe for disks and half-planes</span>
<ol><li>Pick three points on the boundary of the first region, in order, with the region on your left as you walk.</li>
<li>Pick three image points on the target boundary, in the same orientation (region on the left).</li>
<li>Use the three-point formula. Check an interior point.</li></ol>
<p>Often it is quicker to compose simple steps: shift, scale, invert.</p></div>
<div class="key"><span class="lab">Standard maps</span>
<ul><li>Right half-plane onto unit disk: \(w=\frac{z-1}{z+1}\) (any \(\frac{z-a}{z+\bar a}\) style map works).</li>
<li>Upper half-plane onto unit disk: \(w=\frac{z-i}{z+i}\).</li>
<li>Disk \(|z|\lt1\) onto \(|w-w_0|\lt R\): \(w=Rz+w_0\). Onto the outside \(|w-w_0|\gt R\): \(w=\frac Rz+w_0\).</li>
<li>Upper half-plane onto the wedge \(0\lt\arg w\lt\alpha\pi\): \(w=z^\alpha\).</li></ul></div>
<p>The Schwarz–Christoffel formula \(f'(z)=A(z-x_1)^{-k_1}\cdots(z-x_n)^{-k_n}\) maps the upper half-plane onto a polygon whose exterior angles are \(k_j\pi\).</p>`,
formulas:[["UHP → disk","\\(w=\\frac{z-i}{z+i}\\)"],["Disk → outside","\\(w=R/z+w_0\\)"],["Wedge","\\(w=z^\\alpha\\)"]],
examples:[
E("Example 23.11","",String.raw`<p>Map \(|z|\lt1\) onto \(|w|\gt3\).</p>`,[String.raw`<p>Inversion takes inside to outside: \(w=3/z\). Check: \(|w|=3/|z|\gt3\).</p>`],String.raw`\(w=\frac3z\)`),
E("Example 23.12","Composing",String.raw`<p>Map \(|z|\lt1\) onto \(|w-i|\lt3\).</p>`,[String.raw`<p>Scale by 3, then shift by \(i\).</p>`],String.raw`\(w=3z+i\)`),
E("Example 23.13","Half-plane to disk",String.raw`<p>Map \(\operatorname{Re}z\gt0\) onto \(|w|\lt1\).</p>`,
[String.raw`<p>Boundary points in order down the imaginary axis: \(i,0,-i\to1,i,-1\) (counterclockwise).</p>`,String.raw`<p>Three-point formula gives \(w=\frac{i(1-z)}{1+z}\). Check \(z=1\to0\), inside.</p>`],String.raw`\(w=i\frac{1-z}{1+z}\)`)],
problems:[
E("Problem 1","",String.raw`<p>\(|z|\lt3\) onto \(|w-1+i|\lt6\).</p>`,[],String.raw`\(w=2z+1-i\)`),
E("Problem 2","",String.raw`<p>\(|z|\lt3\) onto \(|w-1+i|\gt6\).</p>`,[String.raw`<p>\(|w-(1-i)|=\frac{18}{|z|}\gt6\).</p>`],String.raw`\(w=\frac{18}z+1-i\)`),
E("Problem 3","",String.raw`<p>\(|z+2i|\lt1\) onto \(|w-3|\gt2\).</p>`,[],String.raw`\(w=\frac{2}{z+2i}+3\)`),
E("Problem 4","",String.raw`<p>\(\operatorname{Re}z\gt1\) onto \(\operatorname{Im}w\gt-1\).</p>`,[String.raw`<p>Shift to \(\operatorname{Re}\gt0\), rotate by \(i\) to \(\operatorname{Im}\gt0\), shift down.</p>`],String.raw`\(w=i(z-1)-i\)`),
E("Problem 5","",String.raw`<p>\(\operatorname{Re}z\lt0\) onto \(|w|\lt4\).</p>`,[String.raw`<p>Points with \(\operatorname{Re}z\lt0\) are closer to \(-1\) than to 1, so \(\big|\frac{z+1}{z-1}\big|\lt1\).</p>`],String.raw`\(w=\frac{4i(z+1)}{1-z}\) (any \(4e^{i\phi}\frac{z+1}{z-1}\) works)`),
E("Problem 6","",String.raw`<p>\(\operatorname{Im}z\gt-4\) onto \(|w-i|\gt2\).</p>`,[String.raw`<p>Above the line \(y=-4\), points are closer to \(-3i\) than to \(-5i\): \(\big|\frac{z+5i}{z+3i}\big|\gt1\).</p>`],String.raw`\(w=i+\frac{2(z+5i)}{z+3i}\)`),
E("Problem 7","",String.raw`<p>Upper half-plane onto the wedge \(0\lt\arg w\lt\pi/3\).</p>`,[String.raw`<p>Divide angles by 3.</p>`],String.raw`\(w=z^{1/3}\) (principal branch)`)],
mistakes:[String.raw`Choosing boundary points in the wrong orientation, which sends the region to the outside of the target.`],
check:[{q:String.raw`\(w=\frac{z-i}{z+i}\) sends the upper half plane to`,o:["|w| < 1","|w| > 1","Re w > 0","Im w > 0"],a:0,why:String.raw`Points above the real axis are closer to \(i\) than to \(-i\).`},
{q:"The Riemann mapping theorem guarantees a conformal map from a simply connected domain (not the whole plane) onto…",o:["the unit disk", "any rectangle", "a half-line", "a single point"],a:0,why:"That is its statement."},
{q:"w = (z−i)/(z+i) sends the upper half-plane onto…",o:["the unit disk", "the lower half-plane", "the right half-plane", "a strip"],a:0,why:"Points of the upper half-plane are closer to i than to −i."}]}
}
});
})();
