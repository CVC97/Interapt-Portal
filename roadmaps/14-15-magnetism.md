# Plan: Lernmodul „Magnetfelder“ (Versuche 14 und 15)

The implementation plan for the pair module on Versuch 14 *Magnetfeld von Spulen* and Versuch 15 *Dia- und Paramagnetismus*, written so that a new session can pick it up. **Why** these two get one module is in `../roadmaps.md`: section 4 (*14 Magnetfeld von Spulen, 15 Dia- und Paramagnetismus*), section 2 criterion 6 (the pairs) and section 7 (release). The plans `08-diffusion.md` and `02-inertia.md` have the same structure; look there for the parts that are the same (portal entry, sync, shared pieces).

Written 2026-12-10. Status: **plan, nothing built**. No timeline (Carlo, 2026-12-10): the module is built the way that fits it best. Section 12 lists the decisions Carlo has to make before anything is written. **All simulations are Unity, from the start** (Carlo, 2026-12-10, D1).


## 0 Read first

1. `../roadmaps.md`: criteria, pairs, release rule.
2. `../../interapt-pohl-module/design_notes.md`. **The module's structure comes from Pohl**, the only module with strands, decision pages and tests. Read sections 2, 3, 5, 8 and 9 there.
3. `../../interapt-precession-module/design_notes.md`. **The simulation side comes from precession**: the Unity embedding (sections 3–4), the panel and preset rules (section 5), the embeds and the lessons (sections 6–8).
4. `../../interapt-unity-simulations/design_notes.md`, section 1: the one Unity project for all module simulations and its numbered list *Adding a simulation*, which is the procedure here. Sections 2–3 there are the precession simulation's physics and display conventions, the patterns to follow.
5. `../design_notes.md` (portal): login, cohorts and course keys, `modules` in `config.php`, the consent text.
6. The script: chapter 14 (pp. 112–120), chapter 15 (pp. 121–125), and section B.7 *Benotung* (p. 10), all in `../../Other/physikpraktikum_bd1_2025-26.pdf`. Section 2 below summarises them.
7. Rough lab data, if any appear: `../experimental/` (none for 14 or 15 yet). Students measured these, so they are orders of magnitude only and never appear in the module.


## 1 Settled

| What | Source |
|---|---|
| **One module for both experiments**: a shared entry (fields, Hall probe), then one strand per experiment (Pohl's strands) | roadmap, section 4 |
| Students do **one** of 14/15 (Carlo, 2026-12-10). In ExPhy II and in 2FB part 2, that experiment is a **graded protocol** (script B.7) | roadmap, section 2; script B.7 |
| Research question it adds: adaptivity when the choice is between two experiments, one of which is graded | roadmap, section 5 |
| **No landing-page card** until release; reachable at `/magnetism/` and via `login/?next=magnetism` | roadmap, section 7 |
| Never spoil the Auswertung. This matters most here: the protocol is graded | precession's rule; section 7 |
| Notation as in the script chapters; no remarks on other modules' notation | Carlo, 2026-12-10 |
| **Every simulation in Unity, from the start**; no canvas simulations | Carlo, 2026-12-10 (D1) |
| The WS 2026/27 course key stays valid for SoSe 2027 | Carlo, 2026-12-10 (D6) |


## 2 The experiments

### Versuch 14 Magnetfeld von Spulen

- **Apparatus:**
  - two air coils (a longer and a shorter one), a Helmholtz pair, an induction coil;
  - a power supply (0–60 V, 1 A), a Hall probe, two switches, a voltmeter, an ammeter;
  - a current integrator, resistors of 1 kΩ and 3.3 Ω, and a timer with a 2 V source for calibration.
- **Grundlagen:**
  - Induction law U_ind = −dϕ/dt.
  - Biot-Savart (Gl. 14.1). The finite coil on its axis (Gl. 14.2): H = (nI/2ℓ)·[a/√(R² + a²) + (ℓ − a)/√(R² + (ℓ − a)²)], with a the distance from the coil's end.
  - B = µ_r µ₀ H, with µ₀ ≈ 4π·10⁻⁷ Vs/(Am) (Gl. 14.3–14.4). A derivation of µ₀ from moving frames follows (14.5–14.8).
  - The **Hall probe** (Bild 14.2, Gl. 14.9): carriers deflected until the transverse field balances the Lorentz force, U_H = R_H j_x B_z b with R_H = 1/(ne). It is made of a semiconductor because n is small.
  - The **induction coil** with a current integrator: ∫U_ind dt = nBA (Gl. 14.10) and ∫U dt = R_i Q (Gl. 14.11).
  - A section on Helmholtz coils for interested readers (14.8), with elliptic integrals and B₀ = (8/√125) µ₀ µ_r nI/R (Gl. 14.23). Why the spacing is R is left to Greiner.
- **Bemerkungen:** the coil current must not exceed 0.8 A.
- **Durchführung:**
  1. Build the circuit of Bild 14.3, and calibrate the integrator with ten pulse lengths between 50 and 500 ms.
  2. Remove the calibration part.
  3. Put the induction coil in the longer coil. Switch 0.5 A on and off and measure Q at positions along the axis in 2 cm steps, plus five points outside.
  4. With the Hall probe, measure both coils and the Helmholtz pair along the axis in 1 cm steps (plus five outside), at I = 0.5 A.
  5. Note the coil data and measure the resistances.
- **Auswertung:**
  1. The longer coil's field: compare Hall probe and induction coil. „Welche Abweichungen ergeben sich? Welche Messung erscheint zuverlässiger?“
  2. Hall data of both coils against Gl. 14.2 and against H = nI/ℓ (14.12).
  3. The Helmholtz pair's homogeneity and strength against the coils, and against B = µ₀ I (4/5)^{3/2} n/R (14.13).
  4. µ₀ from all the measurements, compared with the literature value.

### Versuch 15 Dia- und Paramagnetismus

- **Apparatus:**
  - an electromagnet (coils with an iron yoke, **wedge-shaped pole shoes**);
  - an analytical balance;
  - samples of MnO₂ or Mn (depending on the setup), Ta and Bi;
  - a Hall probe (Siemens KSY44, GaAs, 0.35 × 0.35 mm², 7 mA nominal, 1.0–1.8 V/T) in a holder with a height drive;
  - an ammeter (2 A), a power supply (0–220 V, 5 A), a multimeter.
- **Grundlagen:**
  - B = µ₀(H + M) = µ_r µ₀ H, with M = χH and µ_r = 1 + χ (Gl. 15.1–15.3).
  - Mass and molar susceptibility.
  - Dia: closed shells, induced ring currents, Lenz's rule, pushed towards weaker fields, almost independent of temperature.
  - Para: uncompensated moments align, Curie's law χ = C/T (15.4).
  - Energy W = −½ Vχµ₀H² − … (15.5), and so F_x = (Vχ/µ₀) B ∂B/∂x (15.6). **A force needs an inhomogeneous field.**
- **Bemerkungen:** the tutor explains the balance. Handle the samples only by their holder.
- **Durchführung:**
  1. Set the magnet current to about 1.2 A and keep readjusting it.
  2. Measure B(h) across the whole gap in steps of at most 5 mm.
  3. Note the masses.
  4. Hang the Mn/MnO₂ sample in the middle; read its position h three times.
  5. Measure the force with the balance, three times each with and without field.
  6. Measure B at the sample and at ±5 mm and ±10 mm, for 0.8, 1.0 and 1.4 A.
  7. Measure the forces at those currents.
  8. Repeat steps 4–5 for Ta and Bi at 1.2 A.
- **Angaben** (Tabelle 15.1): ρ and χ_mol for MnO₂ (5.0 g/cm³; 28.7·10⁻³ cm³/mol), Mn (7.2; 6.42), Ta (16.6; 1.94), Bi (9.8; −3.52).
- **Auswertung:**
  1. Plot B(h).
  2. Take B and ∂B/∂h at the samples' positions from the plot.
  3. Plot B·∂B/∂h against h. „Was fällt Ihnen auf?“
  4. The forces at 1.2 A, in N.
  5. Susceptibilities (specific and volume) from 3 and 4.
  6. B and its gradient against I_sp. „Was lässt sich beobachten und was war zu erwarten?“
  7. F_x against I_sp, and the relation F_x = f(I_sp) from 6. „Lässt sich dies verifizieren?“

### Grading (script B.7)

- In ExPhy II (B.Phy.1102.2) and in 2FB part 2 (B.Phy.2611), the Elektromagnetismus block has one graded protocol: „Magnetfeld von Spulen **oder** Para- und Diamagnetismus“.
- It is written alone, and kept as an exam record rather than returned for correction.
- Footnote 5 says the two lab partners can choose different experiments for grading, which suggests that both partners did both experiments. Carlo says students do only one (L1).


## 3 Learning goals and known difficulties

**Shared entry.** Students can:

- distinguish B and H, and state where µ₀ and µ_r enter;
- read field lines;
- explain the Hall effect step by step: drift, Lorentz force, charge build-up, equilibrium, U_H ∝ B_⊥;
- explain why the probe's orientation matters and why it is made of a semiconductor.

**Strand 14 (coils).** Students can:

- build a coil's field from loops (superposition);
- sketch B on the axis of a short and of a long coil, with the long coil's B ≈ µ₀nI/ℓ inside and about half at the ends;
- explain why a Helmholtz pair spaced at R is most homogeneous;
- explain the induction-coil method: flux change on switching, ∫U dt, the integrator, calibration by known pulses.

**Strand 15 (matter).** Students can:

- describe dia- and paramagnetism at the microscopic level, and contrast them with ferromagnetism (the yoke);
- explain why a force needs ∂B/∂h ≠ 0, and which way dia and para samples are pushed;
- turn a balance reading into a force;
- read B and a gradient off a measured curve;
- convert a molar susceptibility into a volume susceptibility.

**Known difficulties:**

- The Hall effect is invisible. Students confuse the Hall voltage with the drive voltage, and miss that only B_⊥ counts.
- The field of a finite coil is thought of as uniform up to the ends and zero outside.
- „Why spacing R?“ is taken on authority.
- B vs. H, and the many susceptibilities (χ, χ/ρ, χ_mol). The literature mixes in CGS values (factor 4π).
- The force is expected to grow with B alone, not with B·∂B/∂h. A dia sample „should be repelled by a magnet“, without the gradient's role.
- Graphical differentiation: reading a gradient off a curve.
- Instruments: the integrator's calibration, the switching sign, the Hall probe's zero.


## 4 Concept: decisions to build on

| Decision | Why |
|---|---|
| **Built from a copy of the Pohl module, plus precession's Unity embedding** (`SimEmbed`, `SimPanel`, `SimGateService`, `tools/fetch-sim.sh`, `sim.version`, the `public/sim` mapping in `angular.json`) | Pohl is the only module with strands, decision pages and tests. Precession is the only one that embeds Unity. The design changes are already in both (they are kept in sync). |
| **Start page → shared entry → decision page „Ihr Versuch“ → one strand → Anleitung** | The choice students make anyway becomes the module's adaptivity. The strand chosen is stored with the visits (the `path` and `flow` parameters, as Pohl stores its strand), so the data show which experiment a student does. For this pair, that settles the question the roadmap raises in criterion 6. |
| **One decision page with a test shortcut before the shared entry** (D3) | Fields and the Hall effect come in the ExPhy II lecture first. Students who know them can take a short test (Pohl: 80 %, single submission) and go straight to the choice. This continues Pohl's adaptivity research at small cost: one decision page and one test. |
| **No decision pages or tests inside the strands** (D3) | Each strand is short, and the strand choice is the main adaptivity. |
| **The nav opens every visited page, as in precession** (D3) | Pohl's stricter rule exists because of its tests and decision pages inside the strands. Here only the entry test needs the lock (Pohl's `StudyAidsLock` while it is unfinished). |
| **All simulations in Unity, from the start** (D1, Carlo) | Fields are invisible and three-dimensional. The hard step for students is from a flat field-line drawing to the coil on the bench, which is the gap the precession module closes in 3D. 3D also shows the Hall probe's orientation in the field (only B_⊥ counts) and the wedge-shaped pole shoes with the sample hanging between them. |
| **One Unity simulation with four setups** (`bench`, `hall`, `magnet`, `moments`), chosen by the page's preset, as precession's sim has `lab` and `top` | One build, one release, one `sim.version`, one bridge. The setups share the stage, camera, arrows and look. |
| **Plots are drawn inside the simulation** (a graph panel in the scene, as on a lab screen) | No drawing code on the page. The plot stays next to what it shows, in the sim's one light look, and the page keeps only controls, readouts and text (precession's rule). |
| **Reading a slope off a curve (M4 2/3) gets figures, not a simulation** | It is a 2D skill on paper. A generated figure with a tangent and image questions does it, and the page uses no canvas. |
| **The other strand opens after the own strand's Anleitung** (D4) | Students may want to see the other experiment (a partner chose it, or interest). This costs nothing, and the visits show who looks. Before the own strand is done it stays closed, so the choice means something for the research. |
| **Generic apparatus in every simulation**: coil data, pole-shoe geometry and samples differ from the lab's | The theory curves for the lab's coils are Auswertung 2 and 3; the forces and χ of the lab's samples are Auswertung 4 and 5. The protocol is graded (section 7). |
| **The Praktikumsleitung sees the content before release** (D8) | A learning aid for a graded protocol should have their OK on the spoiler line. |
| **Colours mean quantities** | B field lines and arrows get one colour; the Hall probe's carriers (electrons, holes) one each; force arrows another; dia and para samples a colour pair. Kept the same in every simulation and figure. |


## 5 Learning path

Strand letters: **S** shared, **C** coils (14), **M** matter (15). Routes are under `/learning/`, `/decision/`, `/test/` and `/target/`, with `?page=N`. ★ marks an effort-rating unit. Question IDs are `{route}-{n}-{description}`; test IDs are `test-s-basics-{n}-{description}` (Pohl's pattern).

| Strand | # | Route | Chapter (nav) | Sub-pages | Simulation |
|---|---|---|---|---|---|
| S | — | `decision/dec-s-basics` | Einstieg: Lernmodul oder Test | (decision page) | — |
| S | 1 ★ | `s1-field` | Magnetfelder | (1/3) B und H · (2/3) Das Feld eines Stroms · (3/3) Von der Leiterschleife zur Spule | `sim-loop` |
| S | 2 ★ | `s2-hall` | Die Hall-Sonde | (1/3) Ladungsträger im Magnetfeld · (2/3) Die Hall-Spannung · (3/3) Messen mit der Sonde | `sim-hall` |
| S | — | `test/test-s-basics` | Test: Grundlagen | 5 questions, 80 % | — |
| S | — | `decision/dec-experiment` | Ihr Versuch | two cards: 14 / 15 | — |
| C | 1 | `c1-setup` | Versuchsaufbau 14 | (1/2) Einführung · (2/2) Komponenten | — |
| C | 2 ★ | `c2-coil` | Das Feld einer Spule | (1/3) Überlagerung · (2/3) Kurze und lange Spulen · (3/3) Auf der Achse | `sim-coil` |
| C | 3 ★ | `c3-helmholtz` | Helmholtz-Spulen | (1/2) Zwei Spulen · (2/2) Warum der Abstand R? | `sim-helmholtz` |
| C | 4 ★ | `c4-induction` | Induktionsspule und Stromintegrator | (1/3) Induktionsstoß · (2/3) Der Stromintegrator · (3/3) Kalibrieren | `sim-integrator` |
| C | ⏱ | `c5-measurement` | Messstrategie 14 | (1/2) Ablauf · (2/2) Freie Simulation | `free-coils` |
| C | — | `target/tar-coils` | Anleitung 14 | (1/2) Offene Stellen · (2/2) Lernpfad, report | — |
| M | 1 | `m1-setup` | Versuchsaufbau 15 | (1/2) Einführung · (2/2) Komponenten | — |
| M | 2 ★ | `m2-matter` | Materie im Magnetfeld | (1/3) Magnetisierung und Suszeptibilität · (2/3) Diamagnetismus · (3/3) Paramagnetismus | `sim-moments` |
| M | 3 ★ | `m3-force` | Die Kraft im inhomogenen Feld | (1/3) Energie und Kraft · (2/3) Die Polschuhe · (3/3) Dia oder para? | `sim-force` |
| M | 4 ★ | `m4-method` | Vom Messwert zur Suszeptibilität | (1/3) Die Waage · (2/3) Steigungen aus einer Kurve · (3/3) Suszeptibilitäten umrechnen | — (figures) |
| M | ⏱ | `m5-measurement` | Messstrategie 15 | (1/2) Ablauf · (2/2) Freie Simulation | `free-matter` |
| M | — | `target/tar-matter` | Anleitung 15 | (1/2) Offene Stellen · (2/2) Lernpfad, report | — |

Ratings: S1 and S2 as one unit (asked at the end of S2), C2, C3, C4, M2, M3, M4. Not rated: setup pages, Messstrategie, simulations, the test (Pohl's rule).

Size: shared 6 sub-pages; strand C 12; strand M 12. A student sees about 18–20 sub-pages, plus the test route if taken. About 40 retryable questions over all, 5 test questions, about 18 glossary terms.

The target pages are called **Anleitung** here, as in Pohl, but hold only Offene Stellen, the Lernpfad and the report: no guides, since none are planned (D9).

### Content per page (short; the targets of the simulations are in section 6.3)

- **Start page.** Both experiments side by side, the shared entry, and that the choice comes after it. One sentence that the module helps prepare and never replaces the protocol's own work.
- **`dec-s-basics`.** Pohl's decision cards: „Lernmodul“ (S1, S2) or „Test“. A test passed leads to `dec-experiment`; a test failed leads back, with the test greyed out.
- **S1 (1/3) B und H.**
  - B (flux density, measured by the probe), H (from the current), B = µ_r µ₀ H.
  - µ₀'s value, as in the script.
  - Field lines: direction and density.
- **S1 (2/3) Das Feld eines Stroms.**
  - Biot-Savart in words and with the figure of one current element.
  - The field of one loop in 3D: `sim-loop`. The „Schnittebene“ helper shows the plane in which textbooks draw it.
  - Questions on the direction (right-hand rule) and on the field on the axis.
- **S1 (3/3) Von der Leiterschleife zur Spule.** A preview: many loops add up. Strand C works this out; strand M needs only „a current makes B, iron makes it much stronger“.
- **S2 (1/3) Ladungsträger im Magnetfeld.** The Lorentz force on a moving charge.
- **S2 (2/3) Die Hall-Spannung.**
  - `sim-hall`: charges pile up until the electric force balances the Lorentz force; U_H appears; U_H ∝ B.
  - Questions: what if the probe is turned? What if the carriers were holes?
- **S2 (3/3) Messen mit der Sonde.**
  - Sensitivity in V/T, the zero (offset), the probe's orientation.
  - Why a semiconductor: small n, large U_H.
  - The script's KSY44 data, as the example for strand M.
- **`dec-experiment`.** Two cards: „Versuch 14: Magnetfeld von Spulen“ and „Versuch 15: Dia- und Paramagnetismus“. Each says what is measured, and that it is the graded protocol if the student does that experiment.
- **C1 Versuchsaufbau 14.** The video if the Lehrportal has one (L7). Otherwise Bild 14.1. Bild 14.3 is redrawn and labelled (Beschriften).
- **C2 (1/3) Überlagerung.**
  - `sim-coil`: loops added one by one; the field lines in 3D add up.
  - Inside it becomes nearly uniform; outside it resembles a bar magnet.
- **C2 (2/3) Kurze und lange Spulen.**
  - Length and radius as sliders.
  - When nI/ℓ is a good approximation (long, thin), and when it isn't.
- **C2 (3/3) Auf der Achse.**
  - Gl. 14.2 explained: two „viewing angles“ to the coil's ends (a cos α₁ + cos α₂ reading). B at the end is about half of B in the middle for a long coil.
  - Questions with a **generic** coil only (section 7).
- **C3 (1/2) Zwei Spulen.** `sim-helmholtz` with a spacing slider: too close gives a hump in the middle, too far a dip, and at d = R it is flattest.
- **C3 (2/2) Warum der Abstand R?** The curvature of one loop's field changes sign at z = R/2, so at spacing R the curvatures of both loops cancel in the middle. A generated figure of B and its curvature; the script's Greiner reference for the full proof. A question: how far from the centre is the field still within 1 %? Answered with the generic pair in units of R.
- **C4 (1/3) Induktionsstoß.**
  - Faraday: switching changes the flux nBA, giving a voltage pulse whose integral is nBA, independent of how fast the switch is.
  - Questions on the sign when switching on and off.
- **C4 (2/3) Der Stromintegrator.** A capacitor integrates the current: Q = ∫I dt = (1/R_i)∫U dt (Gl. 14.11). Which resistances are neglected.
- **C4 (3/3) Kalibrieren.**
  - `sim-integrator`: known pulses (pulse length 50–500 ms), Q read off, a straight line.
  - Why ten pulse lengths over the whole range.
  - The calibration factor is not computed for the student; the line's slope stays the protocol's.
- **C5 (1/2) Ablauf.**
  - The order (calibration, induction coil in 2 cm steps, Hall probe in 1 cm steps for three setups, coil data, resistances).
  - The limits: 0.8 A maximum, 0.5 A for the measurement.
  - Questions on why points are also taken outside the coil.
- **C5 (2/2) Freie Simulation.** `free-coils`: coil, Helmholtz pair, Hall probe and induction coil on a movable carriage; every parameter. No gate.
- **M1 Versuchsaufbau 15.** The video (L7) or Bild 15.1; Bild 15.2 redrawn and labelled.
- **M2 (1/3) Magnetisierung und Suszeptibilität.** M, χ, µ_r = 1 + χ; why χ is tiny for dia and para (10⁻⁵…10⁻³) and huge for iron (µ_r up to 10⁵, the yoke).
- **M2 (2/3) Diamagnetismus.** `sim-moments` (dia): induced ring currents against the field (Lenz). Every material has it; it is almost independent of temperature.
- **M2 (3/3) Paramagnetismus.** `sim-moments` (para): permanent moments align against thermal disorder; Curie's law with a temperature slider.
- **M3 (1/3) Energie und Kraft.**
  - W ∝ −χB² and F = (Vχ/µ₀) B ∂B/∂h, as in the script.
  - No gradient, no force: a question with a homogeneous field.
- **M3 (2/3) Die Polschuhe.** Why wedge-shaped pole shoes make the field inhomogeneous: field lines crowd where the gap is narrow. `sim-force` with a **generic** geometry.
- **M3 (3/3) Dia oder para?** Samples with χ of either sign: which way is the force, and what does the balance show? No curve of B·∂B/∂h (section 7).
- **M4 (1/3) Die Waage.**
  - The balance shows a mass; the force is F = Δm·g with a sign.
  - Why „with and without field“, three times each.
- **M4 (2/3) Steigungen aus einer Kurve.** Reading a gradient off a measured curve (tangent, difference quotient), with generated figures and image questions. Practised on a **different** curve, not B(h) of pole shoes.
- **M4 (3/3) Suszeptibilitäten umrechnen.**
  - χ = χ_mol·ρ/M.
  - Table 15.1's values are SI values, 4π times the CGS ones found in older literature: a trap.
  - Practised on materials **not** in the lab (Cu, Al), never on MnO₂, Mn, Ta or Bi.
- **M5 (1/2) Ablauf.**
  - The order, readjusting 1.2 A, B(h) in steps of at most 5 mm, the three readings of h, handling the samples by their holder.
  - The four currents.
- **M5 (2/2) Freie Simulation.** `free-matter`: generic magnet, Hall probe on a height drive, generic samples on a balance.
- **Anleitung (both):** as in Pohl and precession: (1/2) Offene Stellen, (2/2) Lernpfad and report.


## 6 Simulation (Unity: `Assets/Magnetism/` in `interapt-unity-simulations`)

### 6.1 The Unity side

Follow the numbered list *Adding a simulation* in that repo's `design_notes.md`, section 1:

- scene `MagnetismScene.unity`, built by editor menu items (*Magnetism → …*);
- the physics in a plain C# assembly `MagnetismPhysics` (no engine references, `double`, on `SharedPhysics/Vec3d`), tested with NUnit and run with `dotnet` while the editor holds the lock;
- the bridge MonoBehaviour `MagnetismWebBridge`, on an object named `WebBridge`;
- a WebGL template `MagnetismModule` (a copy of `PrecessionModule` with source names `magnetism-module` / `magnetism-sim` and its own allowlist);
- build profile *Web - Magnetism - Release*, output `Builds/MagnetismWeb`, tags `magnetism-sim-v*`, release file `MagnetismWeb.zip`.

Things that move to `Shared`, because this is the second simulation (the repo's rule):

- the studio look (`PrecessionSceneSetup.ApplyLook` → `Shared/Editor`);
- the apparatus materials this one uses (metal, base), with neutral names.

Rebuild and check the precession simulation after each move.

The working agreement of the Unity repo applies: Claude writes the code, and Carlo checks every visual step in the editor (screenshots) and commits.

### 6.2 Physics (`Assets/Magnetism/Physics`)

- **`LoopField`.** One current loop (radius a at z₀):
  - A_φ = (µ₀I/(πk)) √(a/r) [(1 − k²/2) K(k) − E(k)], with k² = 4ar/((a + r)² + (z − z₀)²);
  - B_r and B_z in closed form from the same K and E;
  - K and E by the arithmetic-geometric mean.

  A coil is N loops over its length (several radii if L2 says multi-layer). A Helmholtz pair is two coils.
- **Field lines.** They are contours of the flux function Ψ = 2π r A_φ (summed over the loops) in the r-z plane, traced by marching squares. Levels equally spaced in Ψ make the line density show |B|. In 3D the same contours are drawn in several planes through the axis (they are axially symmetric), and the „Schnittebene“ helper shows one plane alone. They are exact, divergence-free, and need no line integration.
- **`CoilAxis`.** Gl. 14.2 (with signed a, so it holds outside the coil), and Helmholtz on the axis (Gl. 14.20). These feed the graph panel and the tests.
- **`HallModel`.** Drift velocity, Lorentz force, the transverse field building up with a display time constant, U_H = IB_⊥/(ned), B_⊥ = B⃗·n̂ for the probe's orientation, and an offset. Carriers are electrons or holes (a helper switch).
- **`IntegratorModel`.**
  - Q = ∫U dt / R_total.
  - Calibration pulses: Q = U₀t/R (L3).
  - Induction: ΔQ = nBA/R_total, signed for switching on and off.
  - Small noise.
- **`PoleShoeField`.** A **generic** smooth B(h) with a region of strong gradient, as an analytic shape, not a field computation of the lab's iron. The drawn field lines in the gap are an approximate picture consistent with that B(h). The force is F = (Vχ/µ₀) B ∂B/∂h, and the balance shows Δm = F/g. No current dependence (section 7, rules 6 and 7).
- **`MomentsModel`.**
  - Para: moments align with a Langevin or Curie probability against temperature.
  - Dia: induced moments ∝ −B.
  - They are pictures, and the page calls them models.
- **Tests:**
  - K and E against reference values;
  - one loop's B_z on the axis = µ₀Ia²/(2(a² + z²)^{3/2});
  - N loops against Gl. 14.2 within the discretisation;
  - Helmholtz centre = (4/5)^{3/2} µ₀nI/R, and d²B/dz² = 0 at d = R;
  - Ψ constant along the computed B⃗;
  - U_H linear in B_⊥ and I;
  - the integrator linear;
  - the force's sign for χ < 0 and χ > 0;
  - the para alignment rising with B/T.

### 6.3 Setups and display

| Setup | What the scene shows |
|---|---|
| `bench` | An optical-bench-like rail with one or two coils (built loop by loop or complete), a carriage with the Hall probe or the induction coil, 3D field lines, the axis, and a **graph panel** of B on the axis (theory curve for the **generic** coil, measured points from the carriage). For `sim-integrator`: the integrator's display, the switch, the calibration timer. |
| `hall` | A zoomed-in semiconductor slab with its current, carriers drifting and deflected, charge building on the faces, the transverse E⃗, a voltmeter for U_H, and B⃗ as an arrow that can be tilted. |
| `magnet` | The electromagnet with wedge-shaped pole shoes (generic), field lines in the gap, the sample on a thread from the balance above, the balance's display (Δm), a force arrow, the Hall probe on its height drive, and a graph panel of B(h) as measured points only. |
| `moments` | A sample block with atomic moments as small arrows: para aligning against thermal jitter (a temperature slider), dia with induced moments against B⃗. A „Summe M“ arrow. |

- **Colours mean quantities:** B⃗ and the field lines one colour, the force another, electrons and holes one each, the dia and para samples a pair. The same in the scene, the graph panels and the page's figures.
- **Camera:** orbit, drag and zoom, as in precession. A preset can set a start view per page (the `hall` slab from the side, the `magnet` gap from the front).
- **Graph panels:** the axes in SI units with generic values. Measured points are points only; the theory curve is shown only for the generic coil (section 7).

### 6.4 The contract (draft; fixed together with the presets)

- **Messages.**
  - Page → sim: `{source:'magnetism-module', type:'command', cmd, value}`.
  - Sim → page: `{source:'magnetism-sim', type:'ready'}`, then `type:'state'` at ~10 Hz.
- **`ApplyPreset`** is a complete state with explicit defaults, and every `show` flag is set (precession's lesson: missing flags default to on).
  - `setup`;
  - per setup:
    - `bench`: coil kind, length, radius, loops built, spacing, current, carriage position, probe or induction coil, pulse length;
    - `hall`: B, tilt, current, carrier sign;
    - `magnet`: sample kind (dia or para), sample height, probe height;
    - `moments`: B, T, kind;
  - `timeScale`, `paused`, `cameraView`, and `show`.
- **Partial commands without a restart:** sliders that only move or tilt something (carriage, probe height, sample height, tilt, spacing, current), `SetHelpers`, `SetTimeScale`, `SetPaused`.
- **Commands with a restart:** a new setup, „Windung hinzufügen“, and the integrator's actions (`Pulse`, `SwitchOn`, `SwitchOff`), which raise `segment` so the page can count them for gates.
- **State:**
  - `run`, `segment`, `time`, `setup`;
  - per setup, the readouts a page may show:
    - `bench`: B at the probe in mT, Q on the integrator display;
    - `hall`: U_H;
    - `magnet`: Δm on the balance, B at the probe;
    - `moments`: the alignment as a fraction.
- **Failure releases the gate** (`SimEmbed` as in precession): no WebGL 2, a loader error, or 30 s without progress.

### 6.5 Pages' embeds

| Embed (page) | Setup | Target | Controls (≤ 3) | Helpers | Gate |
|---|---|---|---|---|---|
| `sim-loop` (S1 2/3) | `bench`, one loop | a loop's field in 3D; right-hand rule | Stromrichtung (±), Strom | Feldlinien, Schnittebene, Achse | the current reversed once |
| `sim-hall` (S2 2/3) | `hall` | U_H builds up; U_H ∝ B_⊥ | B, Neigung von B, Strom | Ladungsträger, Kräfte, Feld E, Löcher statt Elektronen | three B values and one tilt |
| `sim-coil` (C2 1/3–3/3) | `bench`, a coil | loops add up; a long coil is uniform inside and half at the ends | Windung hinzufügen (button), Länge, Radius | Feldlinien, Schnittebene, B auf der Achse, nI/ℓ | coil built, length changed |
| `sim-helmholtz` (C3 1/2) | `bench`, two coils | hump / flat / dip; flattest at d = R | Abstand d | B auf der Achse, Feldlinien | d swept through R |
| `sim-integrator` (C4 3/3) | `bench`, integrator | the calibration line; the induction pulse's sign | Pulsdauer, Ein/Aus (buttons), Position der Induktionsspule | Kalibrierpunkte | five pulse lengths and one on/off pair |
| `free-coils` (C5 2/2) | `bench`, free | free | coil kind, I ≤ 0.8 A, carriage | all | none |
| `sim-moments` (M2 2/3, 3/3) | `moments` | dia: induced against B⃗; para: aligned against T | B, Temperatur (para) | Momente, Summe M | two B values (and two T for para) |
| `sim-force` (M3 2/3, 3/3) | `magnet` | force only with a gradient; its direction by the sign of χ | Probenhöhe, Probe (dia / para) | Feldlinien, B(h)-Punkte, Kraftpfeil | the sample in two positions, both kinds |
| `free-matter` (M5 2/2) | `magnet`, free | free | Probenhöhe, Probe, Sondenhöhe | all | none |

- Buttons („Windung hinzufügen“, „Ein“, „Aus“, „Puls“) are actions, so they are allowed by the panel rules.
- The coil kind and the sample kind are discrete choices: a small segmented control, recorded as an exception in the design notes (as in the inertia plan).
- The panel follows precession's section 5 otherwise.


## 7 Spoiler rules (never in the module: no text, readout, plot, preset or feedback; the protocol is graded)

1. **No coil data of the lab's coils** (n, ℓ, R) in any simulation or example, and no theory curve for them (Auswertung 2 and 3). Generic coils only.
2. **No µ₀ „determined“ from data** (Auswertung 4). The script's value may be quoted.
3. **No verdict on Hall probe vs. induction coil** (Auswertung 1: „Welche Messung erscheint zuverlässiger?“). The module explains both methods and their assumptions (Gl. 14.11 neglects resistances; the probe has a zero), and draws no conclusion.
4. **No plot of B·∂B/∂h against h for any pole-shoe geometry** (Auswertung 3, „Was fällt Ihnen auf?“), and no graph panel of the force along h. The simulation shows the force at the sample's position as an arrow and the balance reading.
5. **No forces or χ for MnO₂, Mn, Ta or Bi**, including χ converted from Table 15.1 (Auswertung 4 and 5). The conversion is practised on Cu and Al.
6. **No B(I) or ∂B/∂h(I) of an iron magnet** (Auswertung 6, „was war zu erwarten?“): no current slider in `sim-force` or `free-matter`.
7. **No F(I) relation** (Auswertung 7). The module never states how F scales with I_sp.
8. **Gl. 14.2, the Helmholtz geometry and Gl. 15.6 are taught** as the physics they are, always with generic numbers. The Helmholtz 1 % region is given in units of R for the generic pair, not as a length for the lab's pair.


## 8 Infrastructure

### 8.1 Module repository

- `interapt-magnetism-module` (D10), started from a **copy of the Pohl module's files**.
- **Keep:**
  - strands, decision pages, tests (one test only);
  - all shared files (Pohl's section 8).
- **Add from precession:**
  - `shared/sim-embed/` (without `assembly-hints.ts` and the assembly parts), `shared/sim-panel/`, `sim-gate.ts`;
  - `tools/fetch-sim.sh` and `sim.version` (for `MagnetismWeb.zip`, `magnetism-sim-v*`);
  - the `public/sim → sim` mapping in `angular.json`;
  - the deploy step that fetches the sim (precession's README).
- **Strip:** Pohl's content (E and T strands, its six canvas simulations and their specs, tests, target pages with guides, optional pages, glossary terms, figures).
- **Nav:** precession's rule (every visited page opens) inside the strands. The test lock stays for the entry test (D3).
- **Change:**
  - `MODULE_NAME = 'magnetism'`, `STORAGE_PREFIX = 'magnetism:'`;
  - `MODULE_TITLE`, `<title>`;
  - base href `/magnetism/`, `.htaccess`, the deploy path;
  - the `ng serve` port **4204** (Pohl 4200, precession 4201, diffusion 4202, inertia 4203);
  - strands S, C, M in the nav and the summary;
  - `sim-presets.ts`: `SimState`, `SimCommand`, `SET_COMMAND`, the source names, the presets of §6.5;
  - `EFFORT_UNITS`, the summary's labels, the report registry, the start page, `glossary-terms.ts`, `StudyAidsLock` (the entry test only).
- A `design_notes.md` from day one.

### 8.2 Portal (this repository)

- `login/index.html`, `MODULES`: `magnetism: { title: 'Magnetfelder', devPort: 4204 }`.
- `api/config.php`, `modules`: add it when tracking is to be tested, with test accounts.
- **No card** in `index.html`, and nothing in `index-m.html`, until release (roadmap, section 7).
- **At release** the landing pages need ExPhy II at all: a Praktikum filter „Experimentalphysik II“ in `index-m.html`, with Versuche 11–17 (only 14 and 15 with `modul: "magnetism"`), and a card in `index.html`. Both cards (14 and 15) lead to the same module. The module's decision page does the rest, with no `strand` parameter through the login (a portal change not worth making).
- **Cohort key for SoSe 2027 (D6, decided):** the WS 2026/27 key stays valid for SoSe 2027, and a new key comes only for WS 2027/28 (Carlo, 2026-12-10). A student thus keeps one account over ExPhy I and II, and the data of Pohl, precession and this module can be joined per student. Nothing to change in the portal for SoSe 2027.

### 8.3 Shared pieces

- The roadmap's shared blocks „Hall probe and current integrator“ start here, as Unity parts (`HallModel`, `IntegratorModel`, the probe and integrator prefabs, the graph panel). Write them free of this simulation's names, and move them to `Assets/Shared` when a second simulation (13, 16) uses them (the repo's rule).
- The number question may come from the diffusion module; coordinate.

### 8.4 Sync

Five modules then share the infrastructure. Pohl's section 8 list has to name this module too.

### 8.5 Tracking

Only existing channels. The strand choice is visible in the page visits. The entry test goes into `question_attempts` like Pohl's tests.


## 9 Glossary (about 18 terms)

- **Shared:** Magnetische Flussdichte · Magnetische Feldstärke · Induktionskonstante · Biot-Savart-Gesetz · Feldlinien · Lorentzkraft · Hall-Effekt · Hall-Sonde.
- **Strand C:** Superposition · Helmholtz-Spulen · Magnetischer Fluss · Induktionsgesetz · Stromintegrator.
- **Strand M:** Magnetisierung · Suszeptibilität · Permeabilität · Diamagnetismus · Paramagnetismus · Curie-Gesetz · Ferromagnetismus · Lenzsche Regel · Polschuhe.


## 10 Figures

Generated SVGs (`tools/make_figures.py`):

- Bild 14.2 (Hall probe), 14.3 (circuit) and 15.2 (magnet, probe, balance) redrawn and labelled, plus unlabelled versions for Beschriften;
- the coil with its viewing angles for Gl. 14.2;
- a loop's field and its curvature on the axis (for „Warum R?“);
- the energy-and-force sketch for dia and para;
- M4 (2/3): generic measured curves with tangents and difference quotients, for image questions;
- stills from the simulation, as placeholders on pages whose embed isn't ready yet (§11).

Photos: Bild 14.1 and 15.1, or the lab's own. Every figure has a caption and a white plate in dark mode.


## 11 Work plan

Pages and simulation are built in parallel (precession's experience): the texts are written as if the sim were there, with placeholders, and the sim is embedded last.

| Phase | Work | Done when |
|---|---|---|
| 0 Decisions and facts | D2–D10; L1–L8; the Praktikumsleitung asked (D8) | section 12 filled in |
| 1 Scaffold, both repos | the module (§8.1, §8.2) at :4204 with strands and decision pages; in Unity `Assets/Magnetism/` with an empty scene, the bridge, the template and the build profile; one placeholder preset embedded end to end | login → entry → choice → a page with the embedded (empty) sim → Anleitung |
| 2 Physics | `MagnetismPhysics` with the tests of §6.2 | tests green with `dotnet` |
| 3 `bench` | coils loop by loop, 3D field lines, the carriage with the probe, the graph panel, the integrator; presets `sim-loop`, `sim-coil`, `sim-helmholtz`, `sim-integrator`, `free-coils` | Carlo accepts each step's screenshots |
| 4 `hall`, `magnet`, `moments` | the slab and its carriers; the electromagnet, sample, balance; the atomic moments; presets `sim-hall`, `sim-force`, `sim-moments`, `free-matter` | Carlo accepts |
| 5 Content (parallel to 2–4) | S1–S2, test, C1–C5, M1–M5; spoiler check against §7 | Carlo reviews |
| 6 Frame | summary, report, effort units, marks; five designs; phones; the sim release pinned | screenshots in every design |
| 7 Hidden deploy and review | `/magnetism/` without a card; tracking test with test accounts; the Praktikumsleitung and tutors review | their OK |
| 8 Release | ExPhy II on the landing pages, the cards; consent and survey for the cohort (the course key, D6) | — |


## 12 Open

### Decisions for Carlo (with a recommendation)

- **D1 Simulations. Decided (Carlo, 2026-12-10):** everything in Unity from the start, no canvas simulations (§4, §6).
- **D2 The graded protocol, and fairness.** The module is open to every student, both strands, and helps with understanding only. *Recommended:* say so on the start page in one sentence, and keep §7 strict.
- **D3 Adaptivity.** *Recommended:*
  - one decision page with a test shortcut before the shared entry;
  - the strand choice;
  - no decision pages or tests inside the strands;
  - the nav opens every visited page, and the test locks it while unfinished.
- **D4 The other strand.** *Recommended:* it opens after the own strand's Anleitung, not before.
- **D5 Recording the choice.** Settled by the design: the strand is the experiment. Does the survey need to ask too? *Recommended:* no.
- **D6 The cohort key for SoSe 2027. Decided (Carlo, 2026-12-10):** the WS 2026/27 key stays valid for SoSe 2027, and a new key comes for WS 2027/28. One account per student over ExPhy I and II (§8.2).
- **D7 Survey and consent.** The t1/t2 surveys for the first cohort using the module, and the consent text, which is still open with the data protection officer.
- **D8 The Praktikumsleitung's OK** on content for a graded experiment, before release. *Recommended:* show them §7 early, and the module before release.
- **D9 Guides on the Anleitung pages.** *Recommended:* none, as in precession. Offene Stellen and the Lernpfad only.
- **D10 Names:** repository `interapt-magnetism-module`, route `/magnetism/`, `MODULE_NAME` `magnetism`, title „Magnetfelder“.

### Lab facts to collect

- **L1 Who does what.** When in the semester do 14 and 15 run? Do all ExPhy II and 2FB students do exactly one of them? Footnote 5 of B.7 suggests partners do both and choose one for grading.
- **L2 Coils** (only for realistic proportions, never shown): rough n, ℓ, R; single- or multi-layer; the Helmholtz pair's R.
- **L3 Integrator and calibration.** The device and its display; the calibration circuit (what the 1 kΩ and 3.3 Ω do, the 2 V source); typical Q.
- **L4 Hall probes.** The type in Versuch 14 (axial or transverse; zero adjustment); the display. The KSY44 in Versuch 15 is in the script.
- **L5 The magnet.** Pole-shoe shape and gap; typical B (about 1 T?) and B(h); the direction of h; where the samples hang.
- **L6 Balance and samples.** Resolution; sample volumes and masses (rough); which way the reading moves for para and for dia.
- **L7** Lehrportal videos for 14 and 15?
- **L8** Common mistakes tutors see, especially in graded protocols: units, χ conversions, reading gradients, the comparison in Auswertung 1.


## 13 Physics reference (for consistent wording; ✗ must never appear in the module)

**Coils**
- One loop, on its axis: B = µ₀Ia²/(2(a² + z²)^{3/2}).
- Finite coil (Gl. 14.2): H = (nI/2ℓ)[a/√(R² + a²) + (ℓ − a)/√(R² + (ℓ − a)²)], which is (nI/2ℓ)(cos α₁ + cos α₂). A long coil gives H ≈ nI/ℓ in the middle and about nI/(2ℓ) at the ends.
- Helmholtz centre: B₀ = (4/5)^{3/2} µ₀nI/R = (8/√125) µ₀nI/R ≈ 0.7155 µ₀nI/R. At d = R, d²B/dz² = 0 in the middle. The field stays within 1 % for |z| < 0.31 R, and within 0.1 % for |z| < 0.17 R (on the axis).
- Off the axis: the elliptic-integral form (Gl. 14.19–14.22). For drawing, Ψ = 2π r A_φ.

**Hall probe and integrator**
- Hall: U_H = R_H I B/d with R_H = 1/(ne); U_H ∝ B_⊥. KSY44: 1.0–1.8 V/T at 7 mA, so about 1.4 mV per mT.
- Earth's field ≈ 0.05 mT. The air coils' fields at 0.5 A are of order mT (L2). How the two compare is the probe's zero problem ✗: don't present it as the answer to Auswertung 1.
- Induction: ∫U dt = nBA (independent of the switching speed); the integrator measures Q = ∫U dt / R_total.

**Matter**
- B = µ₀(H + M), M = χH, µ_r = 1 + χ.
- Dia: χ < 0, about −10⁻⁵…−10⁻⁴, almost independent of T. Para: χ > 0, about 10⁻⁵…10⁻³, χ = C/T.
- χ (volume, SI) = χ_mol·ρ/M. **Table 15.1 is SI** (cm³/mol, 4π times CGS: Bi's CGS value −280·10⁻⁶ cm³/mol × 4π = −3.52·10⁻³). Practice materials: Cu χ ≈ −9.7·10⁻⁶ and Al χ ≈ +2.2·10⁻⁵.
- The lab samples' volume χ ✗: MnO₂ 1.65·10⁻³, Mn 8.4·10⁻⁴, Ta 1.8·10⁻⁴, Bi −1.65·10⁻⁴.
- Force: F = (Vχ/µ₀) B ∂B/∂h. Generic example: V = 1 cm³, χ = 10⁻⁴, B = 1 T, ∂B/∂h = 10 T/m gives F ≈ 0.8 mN, which is Δm ≈ 80 mg on the balance.
- Without iron saturation, B ∝ I and so F ∝ I² ✗ (Auswertung 6/7: never state it, and never show B(I) of an iron magnet).
