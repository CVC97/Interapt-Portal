# Roadmap: learning modules for the other experiments

Which experiments of the Grundpraktikum (script *Das Physikalische Praktikum*, Handbuch 2025/2026, Band I) should get a learning module, what each module's focus should be, and in which order. This is a basis for deciding, not a plan. Once an experiment is chosen, its implementation plan goes into `roadmaps/`.

Written 2026-12-09 from the script (chapters 1–17) and the `design_notes.md` of the Pohl module, the precession module and the portal. Updated 2026-12-10: the either-or pairs (section 2) and the release rule (section 7).

**Status (2026-12-10):** detailed plans for **8 Diffusion** (`roadmaps/08-diffusion.md`), **2 Trägheitsmoment** (`roadmaps/02-inertia.md`) and **14 + 15 Magnetfelder** (`roadmaps/14-15-magnetism.md`). No timelines: each module is built the way that fits it best (Carlo, 2026-12-10).

**Lab data:** rough values from real runs of the experiments are in `experimental/<module>.md` (so far `inertia.md`, `precession.md`). Students measured them, so they give orders of magnitude for simulations and examples, not definitive values (Carlo, 2026-12-10). They never appear in a module, because they are Auswertung results.


## 1 Starting point

Each of the two existing modules has its own reason to exist:

- **Pohlscher Resonator (Versuch 3):** the subject (damped and driven oscillations, resonance, phase) underlies much of the later curriculum and is formally demanding. Most of the module's work goes into **adaptivity**: two strands (experiment and theory), decision pages, tests as a shortcut, and guides that depend on the path the student took. Six 2D canvas simulations support the learning but don't carry it.
- **Kreiselpräzession (Versuch 4):** the subject is three-dimensional and dynamic (L⃗, ω⃗ and D⃗ and how they move), and no printed figure can show that. The module is built around **one 3D Unity simulation**, embedded on six pages, on one linear path.

Both modules answer the question „what can the module do that the script can't?“ with something specific. The same question decides here. An experiment gets a module only if that question has a clear answer. A module that retells the script with questions in between doesn't justify what it costs: content, questions, glossary, report registry, effort units, the four designs, and survey and consent work for each new cohort.


## 2 Criteria

1. **A gap the medium can close.** Something students must understand that a static page can't show well: it is 3D, it moves, it is invisible (molecules, fields, charge carriers), it is too slow to watch, or it lives in an abstract representation (p-V diagram, phasors, polar plot, phase space) that has to be linked to the apparatus.
2. **What's at stake in the lab.** Procedures that can't be repeated (one mistake costs the day), safety, instrument handling that eats lab time, graded protocols.
3. **Reuse.** The framework (tracking, glossary, marks, effort rating, report, login) comes with every module, so the cost is mostly in the content and the simulations. Pohl's canvas oscillators and the precession Unity project can each serve several experiments.
4. **A research question of its own.** INTERAPT compares ways of learning. A new module helps the research most if it tests something the two existing ones don't (section 5).
5. **Which course uses it.** Experiments 1–10 (Mechanik, Thermodynamik, B.Phy.1101) run with ExPhy I in the winter semester, and 11–17 (Elektromagnetismus, B.Phy.1102) with ExPhy II in the summer semester. 2FB students take a subset (the landing page lists 2, 3, 4, 5 and 7).
6. **Reach: four either-or pairs.** Students do only one experiment of each pair **1/2, 5/6, 7/8 and 14/15** (Carlo, 2026-12-10). A module for one experiment of a pair therefore reaches only the students who pick that experiment, roughly half the cohort. The 2FB subset on the landing page has 2, 5 and 7 and none of 1, 6 and 8, so a module for 1, 6 or 8 reaches ExPhy I students only. Two consequences:
   - **A pair module** (shared entry, then one strand per experiment, as planned for 14 + 15) reaches everyone and makes the choice part of the adaptivity design. It fits where the two experiments share physics to start from (14/15: fields and the Hall probe; 5/6: heat capacity and degrees of freedom; 1/2: the torsion oscillator). It doesn't fit 7/8, which share little.
   - **Self-selection.** Where only one experiment of a pair has a module, students may pick it *because* of the module, or avoid it. Students who pick it are then a selected group, not a random half; the analysis has to allow for that, and the data have to show which experiment of the pair the student does (in the module or in the survey; for 8 see `roadmaps/08-diffusion.md`, D5).


## 3 Overview

Effort: **S** mostly reuse, **M** a new 2D simulation or a substantial new interactive, **L** a new 3D simulation and/or strands with decision pages.

| Nr | Versuch | Focus | Main gain over the script | Reuse | Effort | Recommendation |
|---|---|---|---|---|---|---|
| 1 | Gravitationswaage | 2D simulation, virtual run | rehearsing a measurement that can't be repeated; finding the equilibrium of a damped oscillation | Pohl's damped oscillator | S | wave 2 |
| 2 | Trägheitsmoment | 3D simulation | inertia ellipsoid, Steiner; links Versuche 2, 3 and 4 | precession Unity project, precession p3 | M | **wave 1** |
| 5 | Spez. Wärme der Luft, Gasthermometer | animation (molecules) | degrees of freedom | — | S | only together with 6 |
| 6 | Adiabatenexponent | interactive p-V diagram, animation | adiabatic vs. isothermal; the Selbststeuerung | Pohl's oscillator | M | wave 2 (with 5) |
| 7 | Dampfdruck von Wasser | — | — | — | — | no module |
| 8 | Diffusion | 2D simulation, three linked views | molecules ↔ c(x,t) ↔ bridge measurement; time-lapse; main error source | — | M | **wave 1** |
| 9 | Kapillarität und Viskosität | — | — | — | — | no module |
| 10 | Kugelfallviskosimeter | — | — | — | — | no module |
| 11 | Coulombsches Gesetz | 2D field simulation | image charges | — | M | wave 3 (with 12) |
| 12 | Potenzialwaage | — | force from energy, guard ring | — | — | only together with 11 |
| 13 | Messung großer Widerstände | virtual oscilloscope and circuit | instrument handling; the LC circuit as Pohl's oscillator | Pohl | M | as a shared building block (section 6) |
| 14 | Magnetfeld von Spulen | 3D field simulation, Hall animation | superposition, Helmholtz pair, Hall effect | Unity project, Pohl's strands | L | **wave 1** (with 15) |
| 15 | Dia- und Paramagnetismus | 2D simulation, animation | force in an inhomogeneous field; dia vs. para | Hall part of 14 | M | **wave 1** (with 14) |
| 16 | Wechselstromwiderstände | phasor animation, virtual oscilloscope | phasors; resonance as in Pohl | Pohl's driven oscillator | M | wave 2 |
| 17 | Transformator | interactive circuit, phasors and Lissajous figures | load and phase; switching safely | phasors of 16, oscilloscope | M | wave 3 |

Either-or pairs (students do one of the two): **1/2, 5/6, 7/8, 14/15** (section 2, criterion 6).


## 4 Per experiment

### 1 Die Gravitationswaage

- **What is hard.** The effect is tiny and slow. Students read a light pointer every 15 s over five or more periods, twice. Once the balance is swinging it can't be stopped that day, so a careless turn of the large spheres costs the measurement. The analysis rests on two ideas the script only states. First, the end position comes from three successive extremes, ȳ = (y₁ + y₃ + 2y₂)/4; footnote 5 says to make this clear „anhand einer Skizze einer gedämpften Schwingung“. Second, γ comes from the *difference* between two mirrored rest positions, and Auswertung 3 asks why a single one gives a different result.
- **Focus.** A small 2D simulation: a top view of the torsion balance with the light pointer, and y(t) building up in time-lapse. Students turn the large spheres, also at the wrong moment, read the extremes off the simulated curve, apply the three-extremes estimate and compare it with the true rest position. A slow zero drift that can be switched on shows why the mirrored difference is used.
- **Why a module.** It rehearses a procedure that can't be repeated, and it applies damped-oscillation reasoning to a new case.
- **Reuse.** Pohl's damped oscillator, almost as it is.
- **Verdict.** Worth a small module (one learning route, one simulation, no strands), in wave 2. Not first: Pohl already covers most of the physics, and what makes this experiment hard is the procedure. As 1 and 2 are an either-or pair, it could later become the second strand of a module for 2 (below).

### 2 Das Trägheitsmoment

- **What is hard.** Part A ends with the inertia ellipsoid. The „Tischchen“ is turned in 15° steps, 1/√Θ goes into a polar diagram, and the principal moments are read off the ellipse. First-semester students meet the inertia tensor here for the first time, in two lines (Gl. 2.4–2.6). Steiner's theorem comes in with the rod about two parallel axes. The cube is measured about a face axis and about a body diagonal: many students expect different values, but for a homogeneous cube they are equal because its ellipsoid is a sphere. Part B uses the torque of a falling mass, and the wheel as a physical pendulum with a weight on opposite spokes.
- **Focus.** A 3D simulation. A body sits on the torsion axis with its inertia ellipsoid drawn on it. When the student turns the body or the axis, Θ about that axis shows as the ellipsoid's radius (1/√Θ). The Tischchen's polar plot fills in point by point as it is turned, and moving the axis away from the centre of mass shows Steiner's theorem. Prediction questions come before the simulation (the cube), as precession p1 does with its „Erwartung“.
- **Why a module.** The ellipsoid is a 3D object that the script only shows as a 2D ellipse: the same kind of gap the precession module closes. It also links Versuche 2, 3 and 4. The torsion oscillation is Pohl's free oscillation, Part B's physical pendulum is the precession module's p3, and the principal axes are the gyroscope's I₁ and I₃.
- **Reuse.** The precession Unity project (rendering of bodies and vectors, module build, bridge), precession p3's content, Pohl's free oscillation.
- **Careful.** Never spoil the Auswertung (precession rule): the simulation must not give the Tischchen's principal moments as numbers.
- **Pair with 1.** Students do 1 or 2, so a module for 2 alone reaches about half of ExPhy I (and all of 2FB, whose subset has 2 but not 1). The link 2 → 3 → 4 also holds only for those who pick 2. Both experiments rest on the torsion oscillator (T = 2π√(Θ/D)), which could be a shared entry, with 2's ellipsoid and 1's virtual run as the two strands. Start with 2 alone and add 1 as a strand later rather than build both at once.
- **Verdict.** Wave 1. The strongest case for the effort.

### 5 Spezifische Wärme der Luft und Gasthermometer

- **What is hard.** Part A (extrapolating p(T) to absolute zero) is easy to follow from the script. The core of Part B is how a capacitor's energy ½CU² turns into a pressure jump and then into the number of degrees of freedom f. Formula 5.3, with the manometer's change in volume, is fiddly to derive.
- **Focus.** An animation of the microscopic picture: molecules taking up the heat in translational and rotational degrees of freedom (equipartition).
- **Verdict.** Too little for a module on its own. The degrees of freedom are also where Versuch 6 ends (f from κ for air, Ar and CO₂), so this belongs in a joint thermodynamics module with 6. Students do 5 or 6, and 2FB only 5, so the joint module is a pair module like 14 + 15 (see 6 below).

### 6 Der Adiabatenexponent

- **What is hard.** Clément-Desormes runs through four states: a → b adiabatic expansion, then c, then d isochoric warming. The script derives κ = Δp₁/(Δp₁ − Δp₂) and asks students to follow the process in the p-V diagram and to discuss longer opening times. Physics education research has documented that students struggle to tell adiabatic from isothermal changes, and to see that a gas cools when it expands adiabatically. In Rüchardt's method, the „Selbststeuerung“ keeps the oscillation going: gas flows in and escapes through the slit when the body is above it. The Auswertung asks students to explain it, but the script doesn't.
- **Focus.** An interactive p-V diagram linked to a drawing of the bottle with manometer and thermometer. The student opens the valve for a chosen time and the state moves along the adiabat. With a longer opening it drifts towards the isotherm, and the κ that would be computed changes with it. For Rüchardt: an animation of the oscillating body with the gas inflow and the slit, next to x(t).
- **Why a module.** The Auswertung asks for the p-V diagram, and a static figure doesn't connect the diagram to the apparatus. The question about longer opening times becomes an experiment students can try beforehand.
- **Reuse.** Pohl's oscillator for Rüchardt's x(t). Pohl's strands, for a pair module: a shared entry on heat capacity and degrees of freedom, then one strand for 5 and one for 6 (Rüchardt and Clément-Desormes).
- **Verdict.** Wave 2, together with 5, as a pair module. One module could sit behind both landing-page cards.

### 7 Der Dampfdruck von Wasser

- **What is hard.** Little in the procedure: students read pressure and resistance while heating and cooling, behind the shield. The physics (Clausius-Clapeyron, latent heat, real gases) is lecture material that the script leaves to Gerthsen and Demtröder, and the Auswertung is an Arrhenius plot.
- **Possible.** An explorer for van-der-Waals isotherms, or a particle animation of evaporation and condensation in equilibrium (why p_S depends only on T).
- **Verdict.** No module. These are standard topics with good free simulations, and nothing in this experiment calls for a learning path of its own.

### 8 Diffusion

- **What is hard.** Three levels have to be connected, and the script treats each one separately:
  - the random motion of the molecules (Brownian motion);
  - the profile c(x,t) = c₀/2 · (1 − erf(x/√(4Dt)));
  - an indirect measurement: a photoresistor in a Wheatstone bridge, balanced with a grey filter for c₀/16 or c₀/32. The student moves the cuvette until the bridge reads zero, so what gets measured is a position at a fixed concentration.

  Auswertung 1 asks students to show how measurements (1)–(4) move through the graph of c(u,t): fixed concentration over time (x² ∝ t) versus profiles at fixed time. The process takes 100 minutes, so students never actually see the profile spread. The Bemerkungen also ask for the largest source of error, to be found by comparing the diffusion length after 30–40 minutes with the experiment's length scales. With D ≈ 4·10⁻¹⁰ m²/s that length is about 2 mm, the same order as the light slit.
- **Focus.** A 2D simulation with three linked views:
  - molecules diffusing in the cuvette, in time-lapse;
  - the profile c(x,t) with its erf curve;
  - the measurement: a movable slit, the grey filter and the bridge needle.

  Following a fixed concentration over time gives x²(t) as a straight line. The slit width can be changed to see how it smears the profile.
- **Why a module.** All three reasons apply at once: the process is invisible, slow and measured indirectly. The simulation lets students see the answer to the Bemerkungen's question instead of estimating it. It would also be the first **virtual run of a measurement**: students rehearse the procedure with simulated data that they analyse the way they will analyse their own.
- **Reuse.** Little; a canvas simulation like Pohl's.
- **Careful.** The simulation must not hand out D: no fit and no D readout.
- **Reach.** Students do 7 or 8, and 2FB only 7, so the module reaches the ExPhy I students who pick 8. A pair module doesn't fit here (7 offers little for a module, see 7 above), so this is the one wave-1 module for a single experiment of a pair; the self-selection caveat (section 2, criterion 6) applies most here.
- **Verdict.** Wave 1.

### 9 Kapillarität und Viskosität, 10 Kugelfallviskosimeter

- **What is hard.** In 9: the contact angle from three interfaces (Gl. 9.2), the Mohr balance, the parabolic velocity profile behind Hagen-Poiseuille and its r⁴. In 10: the approach to terminal velocity, the corrections (an Oseen-type term and the Ladenburg wall correction, combined into the ball constant K), and how η depends on temperature.
- **Possible.** Small interactives: the Poiseuille profile with a radius slider, a falling ball approaching v_e, a Mohr balance.
- **Verdict.** No module. The procedures are simple, figures serve the physics well, and most of the effort would go into retelling the script. If a fluids module is wanted later, one module for 9 and 10 together (both measure η of water).

### 11 Coulombsches Gesetz, 12 Die Potenzialwaage

- **What is hard in 11.** Image charges. The field of a sphere in front of a grounded plate is computed as the field of the sphere plus a mirrored opposite charge. Students accept this without seeing why it is allowed (the plate is an equipotential). Also hard: what the field meter measures, why the loading sphere is turned back to 0 V (the script asks), and the log-log plot that gives the exponent.
- **What is hard in 12.** The force as the gradient of the energy, with a sign trap between constant charge and constant voltage (at constant U the source does work). The purpose of the guard ring (a homogeneous field without edge effects). The linearisation d(U) at constant F, with the zero offset Δ from the intercept.
- **Focus.** A 2D simulation of field lines and equipotentials: the charged sphere in front of the plate, switchable to the image-charge picture, which is identical in the half-space; a capacitor with and without a guard ring.
- **Verdict.** Wave 3, if at all: one „Elektrostatik“ module for both experiments. The image-charge simulation is worth having but small, and text covers the rest well.

### 13 Messung großer Widerstände

- **What is hard.** Mostly the instruments: calibrating a current integrator, single-shot triggering, timebase, the 10× probe, and the oscilloscope's input resistance loading the circuit (Gl. 13.8–13.12), across several separate circuits. The physics: exponential discharge, Q(t) through R_x in parallel with R_iso, and the LC circuit. The LC circuit is a damped oscillator with Λ = RT/(2L), which is Pohl's equation in Q.
- **Focus.** An interactive virtual oscilloscope and circuit board. The mechanical–electrical analogy shown with Pohl's simulation: Θ ↔ L, ρ ↔ R, D ↔ 1/C, φ ↔ Q.
- **Why.** Lab time goes into handling the instruments, so rehearsing pays off. The analogy gets more out of the work already put into Pohl.
- **Verdict.** Build the virtual oscilloscope as a shared component (section 6) and use it here first. A full module only after 16.

### 14 Magnetfeld von Spulen, 15 Dia- und Paramagnetismus

These two belong together: students do only one of them, and in ExPhy II and in 2FB it is their graded protocol (script, section B.7).

- **What is hard in 14.**
  - The field of a finite coil (Gl. 14.2), built up by superposing Biot-Savart contributions.
  - The Helmholtz pair: why a spacing equal to the radius gives the most homogeneous field.
  - The Hall effect: carriers are deflected until the transverse field balances the Lorentz force, and none of it is visible.
  - The induction coil with the current integrator: ∫U dt = nBA, when the current is switched on and off.
- **What is hard in 15.**
  - A force appears only in an inhomogeneous field: F = Vχ/μ₀ · B ∂B/∂h.
  - The wedge-shaped pole shoes are what make the field inhomogeneous.
  - Dia- vs. paramagnetism at the microscopic level: induced ring currents and Lenz's rule vs. aligned moments.
  - B(h), ∂B/∂h and their product from measured points; Auswertung 3 asks „Was fällt Ihnen auf?“.
- **Focus.**
  - A 3D field simulation: loops are added one by one to form a coil, with field lines and B on the axis, plus a second coil with a spacing slider for the Helmholtz pair.
  - A 2D animation of the Hall probe, shared by both experiments.
  - For 15: the pole shoes with B(h) and ∂B/∂h along the sample's path, and a sample that is pushed out or pulled in depending on the sign of χ.
- **Why a module.** Fields are invisible and three-dimensional, and superposition is an idea a simulation can show directly (the precession module's argument). The stakes are high because of the graded protocol. Pohl's strands fit here naturally: a shared entry (fields, Hall probe), then one strand per experiment. This continues the adaptivity research with a choice students make anyway.
- **Reuse.** The Unity project for the 3D part; Pohl's strands, decision pages and tests.
- **Careful.** Don't answer Auswertung 3 of 15.
- **Verdict.** Wave 1. The most is at stake here (graded protocol).

### 16 Wechselstromwiderstände

- **What is hard.** Phasor diagrams are the central representation, and the Auswertung asks for one drawn to scale. Further: impedance as a geometric sum; series vs. parallel resonance (minimum vs. maximum impedance); a voltage across C larger than the total voltage near resonance. In practice: the oscilloscope's common ground. There are four ways to connect the two signals and only one shows the phase shift; the script asks why.
- **Focus.** Rotating phasors with their projections as sine curves, linked to the resonance and phase curves. A virtual oscilloscope on the series circuit, where students try all four connections.
- **Why a module.** It is Pohl's driven oscillator in electric form, with the same resonance and phase curves. Students who did Pohl in the winter can build on it, and the module can say so explicitly. The current corresponds to the wheel's angular velocity, not to its angle, which is why its phase runs from +90° to −90° instead of from 0 to π.
- **Reuse.** Pohl's driven simulation and its theory strand; the shared oscilloscope.
- **Verdict.** Wave 2. Or wave 1 in place of 14 and 15, if a cheaper ExPhy II module is wanted.

### 17 Der Transformator

- **What is hard.**
  - Why the primary current grows with the secondary load.
  - The phase angle between U₁ and I₁ under load, found two ways: from the substitution measurement (cos(φ/2) = I_ges/(2I₁), Bild 17.4) and from Lissajous figures in x-y mode.
  - The switching procedure with S₁–S₄: the voltage has to go down before every switch, or the meters' fuses blow.
- **Focus.** An interactive circuit for the substitution method with a safety gate (the switches stay locked until the voltage is at 0), and a phasor diagram linked to its Lissajous figure.
- **Verdict.** Wave 3, reusing the phasors of 16 and the shared oscilloscope.


## 5 Recommendation

### Wave 1

| Module | Focus | Research question it adds to Pohl and precession |
|---|---|---|
| 14 + 15 Magnetfelder | 3D fields, Hall effect, one strand per experiment | adaptivity when the choice is between two experiments, one of which is graded |
| 2 Trägheitsmoment | 3D simulation (reuses the Unity project) | does a 3D tool carry over to a second topic; do linked modules (2 → 3 → 4) help (for those who pick 2)? |
| 8 Diffusion | linked views, virtual run of the measurement | does rehearsing the procedure help preparation, beyond understanding the concepts? (only those who pick 8: self-selection) |

**Waves are priorities, not a schedule.** Each module is built the way that fits it best (Carlo, 2026-12-10). **14 + 15** has the most at stake (graded protocol) and continues Pohl's adaptivity design. **16** is the cheaper ExPhy II alternative, because it reuses Pohl almost directly. **2** reuses much of the precession simulation. **8** adds the virtual run.

### Wave 2

- **6 together with 5**: a thermodynamics pair module with a shared unit on degrees of freedom.
- **16**: unless it already moved into wave 1.
- **1**: a small module, mostly Pohl's code.

### Wave 3

- **11 together with 12**: one electrostatics module.
- **17**.

### Not as modules

**7, 9, 10**, and **5, 12, 13** on their own. A simulation would mostly decorate what the script already explains well, or the difficulty is in handling instruments that other modules' building blocks already cover (section 6). For these experiments, glossary terms or a single interactive inside a neighbouring module are enough.


## 6 Shared building blocks

Several needs recur across experiments. Building them once is cheaper than building them per module:

- **Oscillator core** (1, 2, 3, 6, 13, 16): Pohl's damped and driven oscillator, taken out of the Pohl module as a component with configurable parameters and labels (φ, x, Q).
- **Virtual oscilloscope** (13, 16, 17): timebase, trigger including single shot, x-t and x-y mode, 10× probe, input resistance, common ground.
- **Hall probe and current integrator** (13, 14, 15).
- **Linearisation** (5, 7, 8, 9, 10, 11, 14, 16): semi-log, log-log and Arrhenius plots, linearising before fitting. Chapters H and I of the script (Diagramme, Fehlerrechnung) are needed by every experiment. A module for the GdE course would be a separate decision and is outside this roadmap.


## 7 Release: new modules stay off the landing pages

Decided by Carlo, 2026-12-10: the course has started, and modules under construction must not appear on the landing pages. They stay reachable by URL as the existing ones are. For each new module, until it is released:

- **`index.html` (CVC, also Classic and Barbie):** no `module-card` for it.
- **`index-m.html` (M):** its Versuch keeps `modul: ""`, so the card still says „In Vorbereitung“.
- **Reachable by URL:** directly at `/<name>/`, and through `login/?next=<name>` once the name is in `MODULES` in `login/index.html` (an unknown name falls back to the landing page). This entry doesn't show the module anywhere.
- **Saving data:** the API stores a module's progress only when its name is in `modules` in `api/config.php`. Leaving it out keeps test runs out of the research data but also means tracking can't be tested on the server; add it when tracking is to be tested, and keep test accounts apart (e.g. their own course key).

Releasing a module is then one step: the card in `index.html` and `modul` in `index-m.html`.


## 8 Open questions for the decision

- **Course assignment.** B.Sc. students do a subset of the 17 experiments, and the landing page so far only lists 1–8 (ExPhy I, plus the 2FB subset). Which of 11–17 do ExPhy II and 2FB students actually do, and when in the semester?
- **Surveys and consent.** Each module in use needs its survey (t1 and t2) and the consent text. The consent text is still open with the data protection officer (portal `design_notes.md`, section 6).
- **Capacity.** The 3D parts (2, 14) need someone for the Unity project. Everything else is Angular and canvas work like Pohl's.
- **Research design.** Which hypothesis each new module is meant to test (section 5), so that its structure (strands, decision pages, tests, a virtual run) follows from that hypothesis rather than from habit.
