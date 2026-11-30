# Navier-Stokes and AI Resources

## Knowledge

### The equations
- [NASA Glenn, Beginner's Guide to Aeronautics: "Navier-Stokes Equations"](https://www.grc.nasa.gov/www/BGH/nseqs.html)
  Short, trusted, aero-flavoured overview of the full (compressible) system. Use for: quick refresher, linking back to the user's aerospace background.
- [C. Wassgren, Purdue ME 308: Introduction to the Navier-Stokes equations (PDF)](https://engineering.purdue.edu/~wassgren/teaching/ME30800/NotesAndReading/IntroductionToNavierStokes_LectureNotes.pdf)
  University lecture notes deriving incompressible NS. Use for: where each term comes from, worked simplifications.

### The Millennium Prize problem
- [C. Fefferman, "Existence and smoothness of the Navier-Stokes equation" (Clay Mathematics Institute, PDF)](https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf)
  The official problem statement. Use for: exactly which versions count (R³ vs periodic, forcing allowed or not). Essential for judging "solved" headlines.
- [Quanta: "Computer Helps Prove Long-Sought Fluid Equation Singularity" (2022)](https://www.quantamagazine.org/computer-helps-prove-long-sought-fluid-equation-singularity-20221116/)
  Hou and Chen's computer-assisted proof of a singularity in 3D Euler (with a boundary). Use for: the pre-AI "computer-assisted proof" baseline.

### AI as a research tool (singularities)
- [Discovery of Unstable Singularities, arXiv:2509.14185 (Google DeepMind and collaborators, 2025)](https://arxiv.org/abs/2509.14185)
  PINN-based search finding new families of unstable singularities in Euler, IPM and Boussinesq equations. Not Navier-Stokes itself. Use for: the first "read a paper" exercise.
- [DeepMind blog: "Discovering new solutions to century-old problems in fluid dynamics" (Sept 2025)](https://deepmind.google/blog/discovering-new-solutions-to-century-old-problems-in-fluid-dynamics/)
  Plain-language companion to the paper above.

### AI as a solver (surrogates, PINNs, neural operators)
- [Brunton, Noack & Koumoutsakos, "Machine Learning for Fluid Mechanics", Annual Review of Fluid Mechanics 52 (2020)](https://arxiv.org/abs/1905.11075)
  The standard survey. Use for: the overall map of ML in fluids, strengths and limits.
- Raissi, Perdikaris & Karniadakis, "Physics-informed neural networks" (J. Comput. Phys., 2019). Original PINN paper; link not yet verified.
- Li et al., "Fourier Neural Operator for Parametric PDEs" (2020). Original FNO paper, tested on Navier-Stokes; link not yet verified.
- [Li et al., "Physics-Informed Neural Operator" (PINO)](https://arxiv.org/abs/2111.03794)
  Combines FNO with PDE constraints. Use for: how the two solver families merge.

## Gaps
- **Claimed AI blow-up proof (reported Sept 2026, unverified here).** Search results report that OpenAI announced an AI-agent-generated proof of finite-time blow-up for 3D Navier-Stokes **with smooth external forcing**, with a Lean formalisation. Mathematicians are reported to dispute how understandable the proof is and how it was produced. Pages seen only as search snippets: [Quanta (Sept 2026)](https://quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908), [The Decoder](https://the-decoder.com/mathematicians-say-openai-doesnt-understand-its-own-navier-stokes-proof/), [Quanta (Jan 2026), AI and fluid "glitches"](https://www.quantamagazine.org/using-ai-mathematicians-find-hidden-glitches-in-fluid-equations-20260109/). TODO: read the primary announcement and expert reactions before teaching it. Key question for the user: does a *forced* result meet the Clay statement?
- No good short video found yet for the term-by-term refresher.

## Wisdom (Communities)
- Not yet proposed. Candidates to check: r/CFD, the CFD Online forums, Math StackExchange / MathOverflow (navier-stokes tag).
