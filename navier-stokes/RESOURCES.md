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

### AI as a research tool (singularities / blow-up)
- [Wang, Bennani, … Buckmaster, Gómez-Serrano, Lai (22 authors), "Discovery of Unstable Singularities", arXiv:2509.14185 (Sept 2025)](https://arxiv.org/abs/2509.14185)
  Google DeepMind with academic collaborators. High-precision PINNs plus a Gauss-Newton optimiser find new unstable self-similar blow-up candidates for incompressible porous media (IPM) and 3D Euler with boundary (Boussinesq too, per the blog). Not Navier-Stokes, and not yet rigorously proved. Use for: the first "read a paper" exercise.
- [DeepMind blog: "Discovering new solutions to century-old problems in fluid dynamics" (Sept 2025)](https://deepmind.google/blog/discovering-new-solutions-to-century-old-problems-in-fluid-dynamics/)
  Plain-language companion; good, clear explanation of stable vs unstable singularities and of what a PINN residual is.
- [Charlie Wood, "Using AI, Mathematicians Find Hidden Glitches in Fluid Equations", Quanta, 9 Jan 2026](https://www.quantamagazine.org/using-ai-mathematicians-find-hidden-glitches-in-fluid-equations-20260109/)
  The story behind the DeepMind paper: self-similarity ("zooming in to freeze the blow-up"), why unstable singularities are needles in a haystack, Buckmaster and Lai's PINN approach since 2021. Use for: lesson on how AI searches for singularities. Best accessible explainer found so far.
- [Konstantin Kakaes, "AI Has Solved One of Math's $1 Million Millennium Prize Problems", Quanta, 8 Sept 2026](https://www.quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908/)
  OpenAI's announced Lean-checked proof of 3D Navier-Stokes blow-up with smooth forcing (about 10,000 agents, 88 hours). Buckmaster and Alpöge (Anthropic) announced related results 12 hours earlier (a Lean-verified 3D Euler result, and an unverified Navier-Stokes variant). Both build on Córdoba and Martínez-Zoroa's "infinite cascade" method; the AI step was making the forcing smooth. Use for: the history (Hou-Luo 2013 → Córdoba/Martínez-Zoroa → AI), boundary vs no boundary, and why smooth forcing matters.
- [Manuel Uth, "Mathematicians say OpenAI doesn't understand its own Navier-Stokes proof", The Decoder, 17 Oct 2026](https://the-decoder.com/mathematicians-say-openai-doesnt-understand-its-own-navier-stokes-proof/)
  Follow-up: a 166-page Lean proof, under Clay Institute review. Cao-Labora (EPFL) says the approach differs from what OpenAI described, there is a priority dispute, and it's unclear what the agent swarm actually contributed. Use for: the "how to read a hype claim" lesson. It's a news site, so cross-check claims.

### AI as a solver (surrogates, PINNs, neural operators)
- [Brunton, Noack & Koumoutsakos, "Machine Learning for Fluid Mechanics", Annual Review of Fluid Mechanics 52 (2020)](https://arxiv.org/abs/1905.11075)
  The standard survey. Use for: the overall map of ML in fluids, strengths and limits.
- Raissi, Perdikaris & Karniadakis, "Physics-informed neural networks" (J. Comput. Phys., 2019). Original PINN paper; link not yet verified.
- Li et al., "Fourier Neural Operator for Parametric PDEs" (2020). Original FNO paper, tested on Navier-Stokes; link not yet verified.
- [Li et al., "Physics-Informed Neural Operator" (PINO)](https://arxiv.org/abs/2111.03794)
  Combines FNO with PDE constraints. Use for: how the two solver families merge.

## Gaps
- **The OpenAI proof itself / primary announcement**: not yet located (the Decoder says the proofs are on GitHub). Also: has the Clay Institute ruled yet? Check before the lesson on it.
- **The precise form of the Clay statements** is now verified: blow-up statements (C) and (D) explicitly allow a smooth forcing term f (with decay conditions on ℝ³). So "with smooth forcing" is a legitimate prize route, not a loophole.
- No good short video found yet for the term-by-term refresher. Quanta's Sept 2026 article embeds a video on why NS is hard; worth checking.

## Wisdom (Communities)
- Not yet proposed. Candidates to check: r/CFD, the CFD Online forums, Math StackExchange / MathOverflow (navier-stokes tag).
