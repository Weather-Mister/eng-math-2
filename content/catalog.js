/* Course map: units -> chapters -> sections. Titles follow O'Neil, Advanced Engineering Mathematics, 8th ed. (SI). */
window.CATALOG = {
  book: "O'Neil, Advanced Engineering Mathematics, 8th edition (SI)",
  units: [
    { id: "vec", name: "Vector Calculus", color: "vec",
      blurb: "Fields, derivatives of fields, and the integral theorems that tie them together.",
      chapters: [
        { n: 15, title: "Vector Differential Calculus", pages: "503–528", sections: [
          ["15.1", "Vector functions of one variable"],
          ["15.2", "Velocity, acceleration and curvature"],
          ["15.3", "The gradient field"],
          ["15.4", "Divergence and curl"],
          ["15.5", "Streamlines of a vector field"] ] },
        { n: 16, title: "Vector Integral Calculus", pages: "529–582", sections: [
          ["16.1", "Line integrals"],
          ["16.2", "Green's theorem"],
          ["16.3", "Independence of path and potential theory"],
          ["16.4", "Surface integrals"],
          ["16.5", "Applications of surface integrals"],
          ["16.6", "Gauss's divergence theorem"],
          ["16.7", "Stokes's theorem"] ] } ] },
    { id: "cx", name: "Complex Analysis", color: "cx",
      blurb: "Calculus with complex numbers: analytic functions, contour integrals, series and residues.",
      chapters: [
        { n: 19, title: "Complex Numbers and Functions", pages: "651–676", sections: [
          ["19.1", "Geometry and arithmetic of complex numbers"],
          ["19.2", "Complex functions and the Cauchy–Riemann equations"],
          ["19.3", "The exponential and trigonometric functions"],
          ["19.4", "The complex logarithm"],
          ["19.5", "Powers"] ] },
        { n: 20, title: "Integration", pages: "677–696", sections: [
          ["20.1", "The integral of a complex function"],
          ["20.2", "Cauchy's theorem"],
          ["20.3", "Consequences of Cauchy's theorem"] ] },
        { n: 21, title: "Series Representations of Functions", pages: "697–712", sections: [
          ["21.1", "Power series"],
          ["21.2", "The Laurent expansion"] ] },
        { n: 22, title: "Singularities and the Residue Theorem", pages: "713–732", sections: [
          ["22.1", "Classification of singularities"],
          ["22.2", "The residue theorem"],
          ["22.3", "Evaluation of real integrals"] ] },
        { n: 23, title: "Conformal Mappings", pages: "733–763", optional: true, sections: [
          ["23.1", "The idea of a conformal mapping"],
          ["23.2", "Construction of conformal mappings"] ] } ] },
    { id: "fo", name: "Fourier Analysis", color: "fo",
      blurb: "Writing functions as sums of sines, cosines and other orthogonal families.",
      chapters: [
        { n: 17, title: "Fourier Series", pages: "585–624", sections: [
          ["17.1", "Fourier series on [−L, L]"],
          ["17.2", "Sine and cosine series"],
          ["17.3", "Integration and differentiation of Fourier series"],
          ["17.4", "Properties of Fourier coefficients"],
          ["17.5", "Phase angle form"],
          ["17.6", "Complex Fourier series"],
          ["17.7", "Filtering of signals"] ] },
        { n: 18, title: "Fourier Transforms", pages: "625–648", sections: [
          ["18.1", "The Fourier transform"],
          ["18.2", "Fourier cosine and sine transforms"] ] },
        { n: 4, title: "Sturm–Liouville Problems and Eigenfunction Expansions", pages: "109–136", sections: [
          ["4.1", "Eigenvalues, eigenfunctions and Sturm–Liouville problems"],
          ["4.2", "Eigenfunction expansions"],
          ["4.3", "Fourier series as eigenfunction expansions"] ] },
        { n: 8, title: "Special Functions and Applications", pages: "241–290", sections: [
          ["8.1", "Legendre polynomials"],
          ["8.2", "Bessel functions"],
          ["8.3", "Some applications of Bessel functions"] ] } ] },
    { id: "pde", name: "Partial Differential Equations", color: "pde",
      blurb: "Heat, waves and steady states: separation of variables and transform methods.",
      chapters: [
        { n: 5, title: "The Heat Equation", pages: "139–174", sections: [
          ["5.1", "Diffusion problems in a bounded medium"],
          ["5.2", "The heat equation with a forcing term"],
          ["5.3", "The heat equation on the real line"],
          ["5.4", "The heat equation on a half-line"],
          ["5.5", "The two-dimensional heat equation"] ] },
        { n: 6, title: "The Wave Equation", pages: "175–210", sections: [
          ["6.1", "Wave motion on a bounded interval"],
          ["6.2", "Wave motion in an unbounded medium"],
          ["6.3", "d'Alembert's solution and characteristics"],
          ["6.4", "The wave equation with a forcing term"],
          ["6.5", "The wave equation in higher dimensions"] ] },
        { n: 7, title: "Laplace's Equation", pages: "211–240", sections: [
          ["7.1", "The Dirichlet problem for a rectangle"],
          ["7.2", "The Dirichlet problem for a disk"],
          ["7.3", "The Poisson integral formula"],
          ["7.4", "The Dirichlet problem for unbounded regions"],
          ["7.5", "A Dirichlet problem in three dimensions"],
          ["7.6", "The Neumann problem"],
          ["7.7", "Poisson's equation"] ] },
        { n: 9, title: "Transform Methods of Solution", pages: "291–311", sections: [
          ["9.1", "Laplace transform methods"],
          ["9.2", "Fourier transform methods"],
          ["9.3", "Fourier sine and cosine transform methods"] ] } ] }
  ]
};
