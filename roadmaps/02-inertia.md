# Plan: Lernmodul „Trägheitsmoment“ (Versuch 2)

The implementation plan for the moment-of-inertia module, written so that a new session can pick it up. **Why** this experiment gets a module, and how it fits with the others, is in `../roadmaps.md`. Read section 4 (*2 Das Trägheitsmoment*), section 2 criterion 6 (the 1/2 pair) and section 7 (release) there first. The diffusion plan (`08-diffusion.md`) has the same structure. Where something here is only sketched, look there for the parts that are the same (portal entry, shared pieces).

Written 2026-12-10. Status (2026-12-10, later): **phases 1–5 built**, ahead of phase 0, in `../../interapt-inertia-module/` and `../../interapt-unity-simulations/Assets/Inertia/`: the decisions of section 12 were taken as recommended, the lab facts are assumptions listed in the module's `design_notes.md` (section 6), and the frame was copied from the diffusion module (with precession's Unity embedding) rather than from precession alone. The simulation was created and built in batch mode on a copy of the Unity project and is not yet checked by Carlo in the editor nor released; phase 0, Carlo's review, phases 6–7 and the release are open (the module's `design_notes.md`, section 9).


## 0 Read first

1. `../roadmaps.md`: the criteria, the 1/2 pair, and the release rule (no landing card).
2. `../../interapt-precession-module/design_notes.md`. This module copies precession's frame (linear path, nav of stations, embedded Unity simulation with presets, panel rules in its section 5, gates, conventions in its section 9). It is also the module this one links to (section 4, *Links*).
3. `../../interapt-unity-simulations/design_notes.md`, section 1: one Unity project for all module simulations, its layout, and its numbered list *Adding a simulation*. That list is the procedure for the Unity side here. The rest of that file covers the precession simulation's physics, display conventions and bridge, which are the patterns to follow.
4. `../../interapt-pohl-module/design_notes.md`: sections 2, 6 and 8 (shared infrastructure, files kept in sync), and section 11 (the free oscillation, which is Part A's torsion oscillation).
5. `../design_notes.md` (portal): login, API, `modules` in `config.php`.
6. The script, chapter 2 (*Das Trägheitsmoment*, pp. 50–54): `../../Other/physikpraktikum_bd1_2025-26.pdf`. Section 2 below summarises it.
7. Rough lab data: `../experimental/inertia.md` (periods and Θ of the nine Part-A measurements) and `../experimental/precession.md` (the gyroscope wheel). Students measured these, so they are **orders of magnitude, not definitive values** (Carlo). Use them to make the simulation's periods and proportions realistic, never as reference values, and never show them in the module (section 7, rule 1). Section 12 lists what they answer.


## 1 Settled

| What | Source |
|---|---|
| Focus: a **3D simulation of the inertia ellipsoid**, with bodies on the torsion axis, Steiner's theorem and the polar diagram. It reuses the Unity project | roadmap, section 4 |
| Research questions it adds: does a 3D tool carry over to a second topic? Do linked modules (2 → 3 → 4) help? | roadmap, section 5 |
| **No landing-page card** until Carlo releases it. Reachable by URL and via `login/?next=<name>` | roadmap, section 7 |
| Students do 1 **or** 2; 2FB does 2. The module reaches all 2FB students and the ExPhy I students who pick 2 | roadmap, section 2, criterion 6 |
| **Start with 2 alone.** 1 (Gravitationswaage) may be added later as a second strand, sharing the torsion oscillator as entry. Build the torsion chapter so it can become that shared entry (section 4) | roadmap, section 4 |
| Never spoil the Auswertung: no principal moments of the Tischchen, and no Θ numbers for the lab's bodies (section 7 has the full list) | roadmap; precession's rule |


## 2 The experiment (script chapter 2)

This summary keeps the script's symbols, which use D for both the torque and the Winkelrichtgröße. The module writes the Winkelrichtgröße as D* (section 12, D2).

**Part A, Θ from torsion oscillations**
- **Apparatus:**
  - a frame with a torsion axis and a spiral spring, plus a flat hollow cylinder that carries the sample bodies;
  - a graduated disc and a set of weights;
  - 7 sample bodies;
  - a caliper, a ruler and a stopwatch.
- **Step 1:** measure the bodies' dimensions and masses: sphere (circumference with a string), cylinder, disc, hollow cylinder (inner and outer radius), dumbbell (distance), cube (edge), rod (length, distance of the axis from the centre of mass).
- **Step 2:** the axis horizontal, with the graduated disc mounted. Measure the deflection under six torques (hanging weights), both to the right and to the left, giving the **Winkelrichtgröße D**. The spring must not touch the frame: the nonlinearity would cause large errors (footnote 1).
- **Step 3:** the axis vertical. Measure the period of each body (10–20 periods, three times each):
  - the cube about a face axis **and** about the axis through its corners;
  - the rod about two parallel axes, one of them not through its centre of mass.

  The spring must not hit the frame at large amplitudes.
- **Step 4:** the „Tischchen“, a table-shaped body whose moment of inertia can be changed with a rotating mechanism. Periods for axes turned by known angles, 0°–180° in 15° steps.

**Part B, Θ from angular acceleration**
- **Apparatus:** a wheel, recording paper, weights, an add-on weight, a time-mark generator (10 Hz) and a stopwatch.
- **Step 1:** falling masses of 0.1, 0.2, 0.5 and 1 kg accelerate the wheel through a string over a small wheel (radius r). A wire marks the paper on the rim (radius R) every 0.1 s. Record one revolution per mass, and shift the marker after each run.
- **Step 2:** the add-on weight on the rim of a spoke turns the wheel into a physical pendulum. Measure the period of 10 small oscillations, then repeat with the weight on the opposite spoke.
- **Step 3:** measure R, z (the add-on weight's radius) and r. „Da der Schwerpunkt verschoben ist, ist die Formel für Θ herzuleiten!“

**Grundlagen**
- L⃗ = Σ r⃗ᵢ × p⃗ᵢ and dL⃗/dt = D⃗ (D⃗ is the torque here).
- v⃗ᵢ = ω⃗ × r⃗ᵢ.
- On the principal axes, L_A = Θ_A ω_A and so on (Gl. 2.4).
- In Part A, one principal axis (C) is perpendicular to the axis of rotation, so Θω² = L⃗·ω⃗ = Θ_A ω_A² + Θ_B ω_B². With ω_A = ω cos α and ω_B = ω cos β this gives the ellipse ξ²/a² + η²/b² = 1, where ξ = cos α/√Θ, η = cos β/√Θ, Θ_A = 1/a² and Θ_B = 1/b² (Gl. 2.5–2.6). This is the inertia ellipsoid.

**Auswertung**
- **A1:** D from a plot of deflection against torque, by linear regression. Footnote 2 asks why D can differ between right and left, and what that does to the later results.
- **A2:** Θ of each body (a) from the periods and (b) from shape and mass. „Geben Sie die entsprechenden Formeln an (Herleitung ist nicht notwendig, entsprechende Literaturverweise genügen).“
- **A3:** the Tischchen's Θ for each angle. Plot 1/√Θ in a polar diagram and read the principal moments Θ_A and Θ_B off the ellipse.
- **B1:** plot the distances between time marks against time to get the acceleration by linear regression. Then Θ = rRmg/a − mr² (Gl. 2.7, „bitte herleiten!“).
- **B2:** Θ of the wheel from the pendulum period: Θ = T²gzm/(4π²) − mz² (Gl. 2.8, „bitte herleiten!“). Compare B1 and B2.


## 3 Learning goals and known difficulties

By the end of the module, students can:

1. explain Θ as „rotational mass“ (Σ m r⊥²). It depends on the **axis**, not only on the body.
2. predict which of two axes has the larger Θ from how the mass is distributed around it.
3. relate the period of a torsion oscillation to Θ and D* (T = 2π√(Θ/D*)), and D* to the static measurement (torque D = D*·φ).
4. apply Steiner's theorem: Θ = Θ_S + m d², with the smallest Θ for an axis through the centre of mass.
5. read the inertia ellipsoid: the radius in the direction of an axis is 1/√Θ about that axis. It has three principal axes; a highly symmetric body has a sphere.
6. plan the polar-diagram measurement and say how to read principal moments off it, without the Tischchen's result (section 7).
7. set up Part B's dynamics (torque from the string, D = Θα) and the reading of the paper strip, without the module deriving 2.7 and 2.8 for them.

Known difficulties:

- **Θ treated as a property of the body alone.** Students think „the body has a Θ“ and forget the axis.
- **Shape instead of distribution.** A long body is expected to have a large Θ about its long axis, when it is the smallest. Hollow vs. full bodies cause the same confusion.
- **Steiner's d.** The distance is measured from the centre of mass, not from any point. Students apply the theorem between two axes neither of which passes through the centre of mass.
- **The tensor and the ellipsoid.** Both are abstract. Gl. 2.5–2.6 come in two lines, and the polar diagram's 1/√Θ looks arbitrary.
- **The cube.** Most students expect different Θ about the face axis and the corner axis.
- **The string's tension.** Students take the tension as m g, ignoring that the mass accelerates.


## 4 Concept: decisions to build on

| Decision | Why |
|---|---|
| **One linear path, no strands yet, no tests** (as precession) | One experiment and one research question (the 3D tool, linked modules). Leave room for a second strand later: Versuch 1 (D10). |
| **Built from a copy of the precession module, keeping its Unity embedding** (`SimEmbed`, `SimPanel`, `SimGateService`, `fetch-sim.sh`, `sim.version`) | The same kind of module: a Unity sim embedded on several pages with presets. Only the source names, the state, the commands and the presets change (precession notes, section 8). |
| **Everything in Unity, from the start** (Carlo, 2026-12-10): Part A (bodies, axis, ellipsoid, torsion oscillation, Steiner) and Part B (the wheel, the falling mass, the time-mark wire and the paper strip) | The ellipsoid, the axes and the rotated bodies are 3D objects that no printed figure shows. Part B in the same simulation shows the apparatus as it is: the wheel turning, the mass falling, the marks appearing on the rim, then the strip taken off and measured. There is no canvas code in the module. |
| **The Unity sim is a new simulation in `interapt-unity-simulations`** (`Assets/Inertia/`), following that repo's *Adding a simulation* list | One project, one look, shared camera, arrows and bridge. Its own build and release, pinned in this module's `sim.version`. |
| **Generic bodies in the sim, never the lab's dimensions** | Θ numbers for the lab's bodies are Auswertung A2's result. The sim's bodies get their own proportions, and Θ shows only geometrically (the ellipsoid's radius, the period's length) or relative to a reference body. |
| **The Tischchen does not appear in the sim.** Its polar diagram is practised on a different body | A3's principal moments must not be given away (roadmap). |
| **Links to Versuche 3 and 4 as text boxes, not navigation** | They link the physics only and never comment on another module's notation (Carlo, 2026-12-10). The order of experiments varies between lab groups, and the module can't know which other modules a student has done. The boxes say „im Versuch Pohlscher Resonator …“ and „im Kreiselversuch …“ without sending students out of the module. Whether the links help is for the analysis to show: the portal's users are global, so data from the three modules can be joined per student (D7). |
| **The torsion chapter is written as a possible shared entry for Versuch 1** | The Gravitationswaage is a torsion pendulum too: Θ, D*, T and the readout of the deflection. If 1 joins later as a strand, this chapter stays and the strands branch after it. Its texts avoid anything only true for Versuch 2's apparatus. |
| **Colour means quantity** (precession's rule) | The ellipsoid and the axis of rotation get colours of their own, distinct from L (uni-blau-3), ω (uni-blau-1) and the torque (physik-gelb). If L⃗ and ω⃗ appear (p8), they keep precession's colours. |


## 5 Learning path

Routes are under `/learning/` with `?page=N`; ★ marks an effort-rating unit; IDs are `{route}-{n}-{description}`.

| # | Route | Chapter (nav) | Sub-pages | Embeds |
|---|---|---|---|---|
| 1 | `p1-setup` | Einstieg: Versuchsaufbau | (1/3) Einführung · (2/3) Komponenten · (3/3) Messprogramm | — |
| 2 ★ | `p2-inertia` | Das Trägheitsmoment | (1/3) Masse der Drehbewegung · (2/3) Es kommt auf die Achse an · (3/3) Vom Massenpunkt zum Körper | `p2-axes` |
| 3 ★ | `p3-torsion` | Drehschwingungen | (1/3) Die Winkelrichtgröße · (2/3) Schwingungsdauer und Trägheitsmoment · (3/3) Messen mit dem Drehgestell | `p3-torsion` |
| 3a ★ | `p4-steiner` | Der Satz von Steiner (sub-chapter) | (1/2) Achse durch den Schwerpunkt · (2/2) Parallele Achsen | `p4-steiner` |
| 4 ★ | `p5-ellipsoid` | Das Trägheitsellipsoid | (1/4) Trägheitsmoment und Richtung · (2/4) Das Ellipsoid · (3/4) Erwartung: der Würfel · (4/4) Das Polardiagramm | `p5-ellipsoid`, `p5-cube`, `p5-polar` |
| 5 ★ | `p6-acceleration` | Teil B: Winkelbeschleunigung | (1/3) Drehmoment und Winkelbeschleunigung · (2/3) Der Papierstreifen · (3/3) Das Rad als Pendel | `p6-strip` |
| ⏱ | `p7-measurement` | Messstrategie (stopwatch) | (1/2) Ablauf und Sorgfalt · (2/2) Freie Simulation | `free-lab` |
| 🌐 ★ | `p8-outlook` | Vom Ellipsoid zum Kreisel (Vertiefung) | (1/2) Drehimpuls und Winkelgeschwindigkeit · (2/2) Das Rad des Kreisels | `p8-l-omega` |
| — | `target/tar-inertia` | Abschluss | (1/2) Offene Stellen · (2/2) Lernpfad and report | — |

Ratings: p2; p3 together with p4 (asked at the end of p4, as precession rates p2 + p3 together); p5; p6; p8. Not rated: p1 and p7 (the rule of both modules).

Size: 22 sub-pages (precession has 24), about 30–35 questions and 12–14 glossary terms. Effort is **L**, not the roadmap's M: the plan has more 3D embeds than the roadmap assumed. If that is too much, p8 and `p5-polar` can wait for a second version.

### Content per page

- **p1 (1/3) Einführung.** What Θ is for, and the two methods (torsion, acceleration). The Lehrportal video if there is one for Versuch 2 (check). Otherwise the photo: the portal's `assets/m/versuch-2.jpg` or Bild 2.1.
- **p1 (2/3) Komponenten.** Bild 2.2a/b redrawn as labelled SVGs (the torsion frame from above; the wheel from the side), with a Beschriften question.
- **p1 (3/3) Messprogramm.** Part A's four steps and Part B's three, as one overview figure. Questions on what is measured for what.
- **p2 (1/3) Masse der Drehbewegung.** The analogy F = m a ↔ torque = Θ α, and E = ½ Θ ω². Θ = Σ m r⊥², with r⊥ the distance **from the axis**.
- **p2 (2/3) Es kommt auf die Achse an.**
  - `p2-axes`: a dumbbell and a rod on an axis that can be tilted.
  - Questions first: which axis is slower to spin up? The rod about its own long axis is the misconception case.
- **p2 (3/3) Vom Massenpunkt zum Körper.**
  - From the sum to the integral, with **one** worked example (the thin rod about its centre).
  - Full and hollow bodies compared qualitatively.
  - No table of the lab's bodies (D3); the formulas are in the literature the script names.
- **p3 (1/3) Die Winkelrichtgröße.**
  - The static measurement: torque D = m g r against φ, linear, slope D*.
  - Why the spring must not touch the frame (the nonlinearity, as the script's footnote 1 says).
  - Footnote 2 (right vs. left) is **not** answered (section 7).
- **p3 (2/3) Schwingungsdauer und Trägheitsmoment.**
  - T = 2π√(Θ/D*), linked to Pohl's free oscillation (box).
  - `p3-torsion`: bodies with the same mass and different distributions oscillate with different periods.
  - The carrier's own Θ adds to the body's (L1).
- **p3 (3/3) Messen mit dem Drehgestell.** 10–20 periods, three times; small amplitudes; no touching. The reasoning is the same as on precession p3 page 2, linked in a box.
- **p4 (1/2) Achse durch den Schwerpunkt.** Θ is smallest about an axis through the centre of mass. The idea of the proof: the cross term vanishes because Σ m r⃗ = 0 about the centre of mass.
- **p4 (2/2) Parallele Achsen.**
  - `p4-steiner`: the rod, with the axis moved by a slider d. The page plots T² or a relative Θ against d², points only.
  - Questions on where d is measured from (the misconception).
- **p5 (1/4) Trägheitsmoment und Richtung.** L⃗ = Θ ω⃗ holds only on principal axes (Gl. 2.4). In plain terms: three principal axes, three principal moments, and every other axis lies in between. No matrices beyond what the script shows.
- **p5 (2/4) Das Ellipsoid.**
  - Gl. 2.5–2.6 in words: the point at distance 1/√Θ along each axis traces an ellipsoid.
  - `p5-ellipsoid`: a cuboid with adjustable edge ratios. The axis can be turned, and its intersection with the ellipsoid is marked.
  - The ellipsoid has the body's shape roughly: long body, long ellipsoid. This is why the radius is 1/√Θ.
- **p5 (3/4) Erwartung: der Würfel.**
  - First a **prediction question** (precession p1's Erwartung): is Θ about the face axis or about the corner axis larger?
  - Then `p5-cube`: the cube's ellipsoid is a sphere.
  - No number (section 7, D4).
- **p5 (4/4) Das Polardiagramm.**
  - How the lab's 15° series becomes a polar plot of 1/√Θ, and how principal axes are read from it.
  - `p5-polar` practises this on an **Übungskörper**, not the Tischchen: an asymmetric plate or a cross of two different dumbbells. Turned in 15° steps, its points fill the polar plot drawn by the page.
- **p6 (1/3) Drehmoment und Winkelbeschleunigung.**
  - The falling mass and the string; free-body diagrams for the mass and the wheel.
  - The tension is **smaller** than m g while the mass accelerates (a question).
  - The module stops before combining the equations into 2.7 (section 7).
- **p6 (2/3) Der Papierstreifen.**
  - `p6-strip`: the wheel accelerated by the falling mass, the marks appearing every 0.1 s, then the strip laid out flat for the student to measure.
  - Why the distances grow linearly in time, and how a comes from the slope.
  - Why only one revolution per mass (overlapping marks).
- **p6 (3/3) Das Rad als Pendel.**
  - The physical pendulum with the add-on weight, and the reason for the opposite spoke (imbalance).
  - A box links to precession p3, which uses the same method.
  - 2.8 is not derived here (section 7). D1 covers what precession p3 already shows.
- **p7 (1/2) Ablauf und Sorgfalt.** The order of the day, and the handling rules (spring, amplitudes, one revolution, shifting the marker).
- **p7 (2/2) Freie Simulation.** `free-lab`: every body, axis offset and tilt, the helpers as switches, a stopwatch. No gate.
- **p8 (1/2) Drehimpuls und Winkelgeschwindigkeit.**
  - `p8-l-omega`: a body turning about a fixed axis that is not a principal axis. L⃗ is not parallel to ω⃗.
  - L⃗ is normal to the ellipsoid where ω⃗ pierces it. This is the geometric reason for Gl. 2.4.
  - A bearing must then hold the axis, which is why wheels are balanced.
- **p8 (2/2) Das Rad des Kreisels.**
  - The wheel alone, about its centre, has an ellipsoid flattened along its axis.
  - The whole lab gyroscope about its pivot is the opposite case: axle and counterweight make Θ₁ > Θ₃, so its ellipsoid is long along the figure axis. The pivot point matters, which is Steiner again.
  - Link to the Kreiselversuch: its two principal moments, and why L⃗, ω⃗ and the figure axis separate there (precession p4).
  - Ordering only, never the ratio Θ₃/Θ₁, which is the Kreiselversuch's Auswertung 5.
- **Abschluss:** as in precession.


## 6 Simulation

### 6.1 Unity: `Assets/Inertia/` in `interapt-unity-simulations`

Follow the numbered list *Adding a simulation* in that repo's `design_notes.md`, section 1:

- the scene is built by editor menu items (*Inertia → …*);
- the physics is a plain C# assembly with NUnit tests;
- the bridge MonoBehaviour is `InertiaWebBridge`;
- a WebGL template `InertiaModule` (a copy of `PrecessionModule` with source names `inertia-module` / `inertia-sim` and its own allowlist);
- build profile *Web - Inertia - Release*, tags `inertia-sim-v*`, release file `InertiaWeb.zip`.

Things that move to `Shared` when a second simulation needs them (the repo's rule). The magnetism simulation (`14-15-magnetism.md`) needs the same ones, so whichever of the two comes second finds them moved; check `Assets/Shared` before starting:

- the studio look (`PrecessionSceneSetup.ApplyLook` → `Shared/Editor`);
- the apparatus metals (`ModuleAxle`, `ModuleTower`, `ModuleBase` → neutral names in `Shared/Materials`).

Check the precession build after each move: a change in `Shared` reaches it at its next build.

**Physics (`Assets/Inertia/Physics`, no engine references, `double`, built on `SharedPhysics/Vec3d`):**

- **Bodies.** Each body is a composite of primitives (sphere, full and hollow cylinder, disc, cuboid, thin rod, point masses for the dumbbell). Each has a mass, a centre of mass and an inertia tensor about the centre of mass.
- **Θ about an axis.** For an axis with direction n̂ through point p: Θ = n̂ᵀ Θ_S n̂ + m·|r⊥|², with r⊥ the centre of mass's perpendicular distance from the axis (Steiner, in general form).
- **Principal axes.** Jacobi eigen-decomposition of the symmetric 3×3 tensor. Semi-axes 1/√Θᵢ, scaled for display.
- **Torsion oscillation.** Θ_total = Θ_body + Θ_carrier. φ̈ = −(D/Θ_total) φ, with optional weak damping and amplitude limits. RK4 is enough; a closed form also works.
- **For p8:** ω⃗ along the fixed axis, L⃗ = Θ ω⃗ (the tensor applied to ω⃗), and the bearing torque.
- **Part B (`wheel`).**
  - The falling mass and the wheel as one system (string tension, small wheel r, rim R, wheel Θ, small bearing friction), integrated in time.
  - Marks every 0.1 s at the rim's position on the paper.
  - Small noise in the mark positions and the marker's line width.
  - Realistic accelerations from L5.
  - Θ is never output (2.7, section 7).
- **Tests:**
  - primitives against textbook Θ;
  - the cube's tensor isotropic for any orientation;
  - Steiner;
  - eigenvectors orthonormal;
  - the composite's tensor equal to the sum of its parts;
  - the ellipsoid's radius along n̂ equal to 1/√Θ_n;
  - L⃗ normal to the ellipsoid at ω⃗'s intersection;
  - Part B: mark spacing linear in time for constant a, and the falling mass slower than free fall.

**Display:**

- the bodies on the carrier, with the spring and frame suggested;
- the axis as a line;
- the ellipsoid as a translucent mesh centred on the body's centre of mass and aligned with the principal axes;
- the radius along the axis highlighted, with its intersection point marked;
- principal axes as thin lines (a helper);
- L⃗ and ω⃗ with precession's arrows and colours (p8 only);
- **graph panels in the scene** (as in the magnetism plan): relative Θ against d² for Steiner, and the polar plot of 1/√Θ for `p5-polar`. Points only, no fit. No drawing code on the page;
- Part B (`wheel`): the wheel on its axle, the string over the small wheel, the falling mass, the time-mark wire, marks appearing on the paper. After the run, the strip is laid out flat in the scene to be measured;
- the camera as in precession (orbit, drag and zoom, no touch rotation yet).

### 6.2 The sim contract (draft; to be fixed together with the presets)

- **Page → sim** `{source:'inertia-module', type:'command', cmd, value}`. **Sim → page** `{source:'inertia-sim', type:'ready'}`, then `type:'state'` at ~10 Hz.
- **`ApplyPreset`** is a complete state with explicit defaults (precession's lesson: missing helper flags must not default to on):
  - `setup`: `torsion` (Part A, and p8's fixed axis) or `wheel` (Part B);
  - `body` (id) and `bodyParams` (for example the cuboid's edge ratios);
  - `tiltDeg`, `yawDeg`: the body's orientation relative to the axis;
  - `axisOffset` (Steiner), `torsionConstant` (D*), `amplitudeDeg`, `oscillating`;
  - for `wheel`: `fallingMassKg`, `released`;
  - `timeScale`, `paused`;
  - `show`: `ellipsoid`, `axis`, `principalAxes`, `radiusMarker`, `carrier`, `L`, `omega`, `labels`, `trail`.
- **Partial commands, no restart:** `SetOrientation`, `SetAxisOffset`, `SetHelpers`, `SetTimeScale`, `SetPaused`. **With a restart:** `StartOscillation`, `Restart`, `Release` (Part B). `PickMark` (a mark on the flat strip, from the canvas pointer) answers with the mark's index and position.
- **State:**
  - `run`, `segment`, `time`, `phiDeg` (the torsion angle);
  - the current orientation and offset;
  - `axisRadius`, the ellipsoid's radius along the axis in display units: geometric, never a Θ in SI units. The sim draws the polar plot from it; the page uses it for the gate.
  - Part B: the picked marks' positions in mm (the page lists them).
  - `period`, **only** in the free simulation and in `p3-torsion`. Whether the period is a readout or measured by the student with a stopwatch is open (D5).

### 6.3 Embeds (designed page by page before the code; values to be tuned on screenshots)

| Embed (page) | Target | Preset essentials | Controls (≤ 3) | Gate |
|---|---|---|---|---|
| `p2-axes` (p2 2/3) | Θ depends on the axis | dumbbell, axis tilt 0°, axis and labels shown | Achsneigung (tilt), Körper (dumbbell ↔ rod, D6) | two tilts tried |
| `p3-torsion` (p3 2/3) | larger Θ, longer period; same mass, different distribution | disc vs. ring of the same mass, oscillating, carrier shown | Körper, Auslenkung, Zeitlupe | two bodies oscillated |
| `p4-steiner` (p4 2/2) | Θ grows with d²; minimum at the centre of mass | rod, axis offset 0, oscillating; the scene's graph panel collects relative Θ against d² | Achsabstand d, Zeitlupe | three offsets |
| `p5-ellipsoid` (p5 2/4) | radius = 1/√Θ; long body, long ellipsoid | cuboid 1:2:4, ellipsoid, axis, radius marker | Neigung, Drehung, Seitenverhältnis | the axis turned through ≥ 90° |
| `p5-cube` (p5 3/4) | the cube's ellipsoid is a sphere | cube, face axis, ellipsoid, radius marker | Neigung, Drehung (to the corner axis) | the corner axis reached |
| `p5-polar` (p5 4/4) | the polar diagram fills point by point | Übungskörper, a 15° detent, the scene's polar plot of `axisRadius` | Drehwinkel (0°–180°, 15° steps) | ≥ 7 angles |
| `p6-strip` (p6 2/3) | marks spread linearly; a from the slope | setup `wheel`: the wheel, the string over the small wheel, one falling mass, the 10 Hz marker; after the run the strip lies flat in the scene and the student picks marks to measure distances (the sim reports them, the page lists them) | Masse (0.1–1 kg), Loslassen (button) | one strip measured |
| `free-lab` (p7 2/2) | free experimenting | `free: true`, every body, offset and tilt; helpers as switches; stopwatch | all | none |
| `p8-l-omega` (p8 1/2) | L⃗ ∦ ω⃗ off the principal axes; L⃗ normal to the ellipsoid | cuboid spinning about a tilted fixed axis, L, ω, ellipsoid | Neigung, Drehzahl | two tilts |

The panel follows precession's section 5. A **body choice** is not a parameter on a scale, and precession's rule „parameters are sliders“ fits it badly. Either use one preset per body, or make an exception for a small segmented choice and record it in the design notes (D6).

### 6.4 Part B in Unity (`wheel` setup, `p6-strip`)

- The run looks like the lab's: the wheel is released, the mass falls, and the marker draws a mark every 0.1 s on the paper on the rim. The positions follow s = ½ a t² for the chosen mass (L5), with small noise.
- One revolution per run, as the script requires. A second run shifts the marker (the script's „Zeitmarkengeber etwas verschoben“), so the runs stay apart.
- After the run, the strip comes off the rim and lies flat in the scene. The student picks marks with the pointer; the sim reports their positions, and the page lists the distances.
- Points only: no fit and no a readout. Θ is not computed, because that is 2.7 (section 7).


## 7 Spoiler rules (never in the module: no text, readout, preset, plot or feedback)

1. **No Θ in SI units for any of the lab's bodies**, and no lab dimensions or masses in the sim. The same holds for the values in `../experimental/`. Θ appears only geometrically (radius, period) or relative to a reference body.
2. **Nothing of the Tischchen beyond the method:** no model of it, no polar plot of it, no principal moments (A3). The method is practised on the Übungskörper.
3. **Gl. 2.7 and 2.8 are not derived** („bitte herleiten!“). The module provides the ingredients (torque from the string, D = Θα, the tension smaller than m g, Steiner, the physical pendulum) without combining them. **Conflict with precession p3**, which derives the equivalent of 2.8 (D1).
4. **Footnote 2 (the Winkelrichtgröße right vs. left) is not answered.**
5. **A2(b)'s formulas:** one worked example (the thin rod) and the literature; no table of the lab's bodies (D3).
6. **The cube:** the module asks for a prediction and lets the sim show the sphere. It doesn't give the cube's Θ formula or a number (D4).
7. **For the Kreiselversuch:** never the ratio Θ₃/Θ₁, which is its Auswertung 5 (p8 gives the ordering only).


## 8 Infrastructure

### 8.1 Module repository

- `interapt-inertia-module` (D9), started from a **copy of the precession module's files**.
- **Keep:**
  - the Unity embedding: `shared/sim-embed/` without `assembly-hints.ts`, and `shared/sim-panel/`;
  - `tools/fetch-sim.sh` and `sim.version`, adapted to `InertiaWeb.zip` and `inertia-sim-v*`;
  - everything shared (Pohl's `design_notes.md`, section 8).
- **Strip:** p1–p8 content, glossary terms, figures, `tar-precession`, `fragen_revision.md`, the assembly game's parts of `SimEmbed`/`SimPanel`.
- **Change:**
  - `MODULE_NAME = 'inertia'`, `STORAGE_PREFIX = 'inertia:'`;
  - `MODULE_TITLE`, `<title>`;
  - base href `/inertia/`, `.htaccess` `RewriteBase`, the deploy path;
  - the `ng serve` port **4203** (4200 Pohl, 4201 precession, 4202 diffusion);
  - in `sim-presets.ts`: `SimState`, `SimCommand`, `SET_COMMAND`, the source names;
  - `SEGMENTS`, `EFFORT_UNITS`, the summary's labels and offsets, the report registry, the start page, `glossary-terms.ts`.
- A `design_notes.md` from day one.

### 8.2 Portal (this repository)

- `login/index.html`, `MODULES`: `inertia: { title: 'Trägheitsmoment', devPort: 4203 }`.
- `api/config.php`, `modules`: add `'inertia'` only when tracking is to be tested on the server, with test accounts.
- **No card in `index.html`, and `modul: ""` stays for Versuch 2 in `index-m.html`** until release (roadmap, section 7).

### 8.3 Shared with the diffusion module

The number question, if diffusion builds it first. Coordinate with that session rather than build it twice. It could serve p6 (an a from the student's own strip measurement). The plots here are in the Unity scene, so diffusion's page-side plot isn't needed.

### 8.4 Sync

The shared files now exist in four modules. A change goes to all of them. Pohl's section 8 list has to name this module too.


## 9 Glossary (12–14 terms)

Trägheitsmoment · Drehmoment · Winkelrichtgröße · Drehschwingung · Satz von Steiner · Schwerpunkt · Hauptträgheitsachse · Hauptträgheitsmoment · Trägheitstensor · Trägheitsellipsoid · Polardiagramm · Winkelbeschleunigung · physikalisches Pendel · Unwucht.

Several exist in the precession module (`moment-of-inertia`, `parallel-axis`, `physical-pendulum`, `torque`). Copy them and write Θ, D (torque) and D* (D2), without remarks on the other module's symbols.


## 10 Figures

Generated SVGs (`tools/make_figures.py`):

- Bild 2.2a/b redrawn and labelled, plus unlabelled versions for Beschriften;
- the measuring programme;
- the static D measurement (disc, weight, angle);
- the free-body diagrams for Part B;
- the polar plot's axes (an empty template for the page's plot).

Photos only from the lab or Bild 2.1. Every figure has a caption and a white plate in dark mode.


## 11 Work plan

| Phase | Work | Done when |
|---|---|---|
| 0 Decisions and lab facts | D1–D10; L1–L8 collected (lab visit, tutors, an anonymised protocol) | section 12 filled in |
| 1 Scaffold | §8.1, §8.2; the empty module runs at :4203 through `login/?next=inertia` and embeds a placeholder page | login → module → Abschluss works; no landing card |
| 2 Unity physics | `Assets/Inertia/Physics` with NUnit tests (§6.1), run with `dotnet` while the editor holds the lock | tests green |
| 3 Unity scene and bridge | menu-built scene, bodies, ellipsoid, carrier, `InertiaWebBridge`, template, build profile. Carlo checks each step in the editor (the Unity repo's working agreement) | Carlo accepts screenshots of every preset |
| 4 Content p1–p5 | texts, questions, figures, glossary; spoiler check against §7 | Carlo reviews |
| 5 Part B and the rest | the `wheel` setup with `p6-strip`, p6–p8, the free simulation | Carlo reviews |
| 6 Frame | summary, report, effort units, marks; five designs; phones; sim release pinned | screenshots in every design |
| 7 Hidden deploy | deploy to `/inertia/` (no card); `config.php` with test accounts; tracking test; tutors review | tutors' feedback in |
| Release | the card and `modul` (roadmap, section 7) | — |

The Unity phases (2–3) and the content phase (4) can run in parallel, as they did for precession: pages first with placeholders, the sim embedded last.


## 12 Open

### Decisions for Carlo (with a recommendation)

- **D1 Precession p3 already derives 2.8 in substance.**
  - p3 page 1 sets up (I + I_p)φ̈ = −m_p g d sin φ and T = 2π√((I + I_p)/(m_p g d)), with I_p from Steiner. Rearranged, that is Versuch 2's Gl. 2.8, which Auswertung B2 asks students to derive.
  - The two experiments are different (precession measures its own wheel's I). But a student who does 4 before 2 finds the derivation there.
  - *Recommended:* leave precession as it is: it is the method of Versuch 4's own measurement, and changing a live module's content affects saved data. Here, don't derive 2.8, and let p6's box say only that the method is the same.
  - Alternatively, cut precession p3 back to the setup and the result without the steps.
- **D2 Notation. Decided (Carlo, 2026-12-10):** as in the script.
  - **Θ** for the moment of inertia and **D** for the torque.
  - The script also writes D for the Winkelrichtgröße. The module writes **D*** for it instead, the script's own symbol for the Winkelrichtgröße in chapter 3 (Pohlscher Resonator).
  - The precession module's I comes from the university's Lehrportal. Link boxes to that module don't mention the difference.
- **D3 A2(b)'s formulas.** *Recommended:* one worked example (the thin rod) plus the literature, and no table of the lab's bodies. The Auswertung only asks for the formulas, so a table would hardly hurt, but the line is easier to keep if the module never fills in Auswertung items.
- **D4 The cube.** *Recommended:* a prediction, then the sim shows the sphere; no formula or number. This is physics understanding rather than a lab result, and the measurement still has to show it.
- **D5 The period.** Is it a readout in the sim, or measured by the student with an on-screen stopwatch? *Recommended:* a stopwatch in `p3-torsion` and the free simulation (it rehearses the 10-period method), and no readout.
- **D6 Choosing a body.** *Recommended:* a small segmented choice, recorded as an exception to „parameters are sliders“.
- **D7 Cross-module links.** Text boxes only, no navigation into the other modules. *Recommended as written.* The analysis can join the modules' data per student.
- **D8 Scope.** If it has to be smaller: drop p8 and `p5-polar` from the first version (the polar plot is then only explained with a figure). *Recommended:* keep both. p8 carries the „linked modules“ question, and the polar diagram is the Auswertung's hardest part.
- **D9 Names:** repository `interapt-inertia-module`, route `/inertia/`, `MODULE_NAME` `inertia`, title „Trägheitsmoment“. If Versuch 1 joins as a strand later, the name stays (it is stored in the database) and only the title changes.
- **D10 Versuch 1 later as a second strand.**
  - *Recommended:* not in this version.
  - Keep p3 (torsion) free of anything specific to Versuch 2, so it can become the shared entry.
- **Capacity:** the Unity phases need Carlo in the editor (visual checks, commits; the Unity repo's working agreement). The magnetism module is also a Unity simulation now; the two share `Assets/Shared` (§6.1).

### Lab facts to collect

- **L1 The carrier.** Is its own Θ measured, as an empty run, and subtracted?
  - The script's „8 Körper“ against the seven bodies plus the cube's and rod's second axes suggests it.
  - The student data in `experimental/inertia.md` have no empty run. Their Θ are D*T²/(4π²) with one D* for all nine values, so the carrier was neither measured nor subtracted there.
  - Still to confirm what the lab expects.
- **L2 The bodies.** Shapes, and approximate sizes and masses, for realistic proportions in the sim. The sim deliberately does not use the real values.
- **L3 The Tischchen.** What it looks like, and how its mechanism turns. Only so that the Übungskörper is clearly different.
- **L4 The static D* measurement.** The disc's radius where the weights hang, the masses, the angle range.
  - *Rough values from `experimental/inertia.md`:* D* ≈ 0.018 N m/rad (backed out of the student's T and Θ, the same for all nine values).
  - Periods: 0.67 s (cylinder) to 3.0 s (dumbbell).
  - Θ: about 2·10⁻⁴ to 4·10⁻³ kg m².
  - Steiner shows clearly: the rod's Θ is 21.3 → 28.7 (10⁻⁴ kg m²) with the axis off the centre of mass.
  - The cube's two axes agree within the error (4.27 vs. 4.33).
  - The dumbbell's error is large (42 ± 11).
  - The sim's generic bodies should land in the same ranges, so the periods feel like the lab's.
- **L5 Part B.** The wheel's R and r and the typical accelerations; how the strip is measured in practice (ruler on the paper?); the add-on weight's z and mass.
- **L6** Is there a Lehrportal video for Versuch 2?
- **L7** The mistakes tutors see most (Steiner's d? the tension as m g? the polar plot?).
- **L8** Do 2FB students do all of Versuch 2 (Parts A and B), or a reduced version?


## 13 Physics reference (for consistent wording; ✗ must never appear in the module)

- Θ = Σ mᵢ r⊥ᵢ² = ∫ r⊥² dm; torque D = Θ α (fixed axis); E_rot = ½ Θ ω².
- Tensor: L⃗ = Θ ω⃗. On principal axes L_A = Θ_A ω_A and so on (Gl. 2.4). L⃗ ∥ ω⃗ only along a principal axis or for a sphere-like tensor.
- Θ about the direction n̂ = (cos α, cos β, cos γ) in principal axes: Θ_n = Θ_A cos²α + Θ_B cos²β + Θ_C cos²γ.
- **Ellipsoid:** r⃗ = n̂/√Θ_n satisfies Θ_A x² + Θ_B y² + Θ_C z² = 1 (in-plane: Gl. 2.6). Its semi-axes are 1/√Θ_A and so on. L⃗ ∝ ∇(ω⃗ᵀΘω⃗) is normal to the ellipsoid at ω⃗'s direction (Poinsot).
- **Shape:** a long body has a small Θ about its long axis, so the ellipsoid is long in that direction. A disc's ellipsoid is flattened along the disc's axis: Θ₃ = ½ m R² > Θ₁ = ¼ m R² for a thin disc about its centre. The lab gyroscope about its **pivot** is the opposite case: axle and counterweight make Θ₁ (≈ 0.05 kg m²) > Θ₃ (≈ 0.01 kg m²), so its ellipsoid is long along the figure axis. The ordering is stated (precession does too); the ratio never ✗.
- **Cube:** all three principal moments are equal, so the ellipsoid is a sphere and Θ is the same for every axis through the centre. The cube's formula is ✗ as a table entry (D3/D4).
- **Steiner:** Θ = Θ_S + m d², with d the distance between the axis and the parallel axis **through the centre of mass**.
- **Torsion:** D = D* φ (static), T = 2π √(Θ_total/D*), Θ_total = Θ_body + Θ_carrier.
- **Part B:**
  - the mass: m g − F = m a_m;
  - the wheel: F r = Θ α (plus the small wheel's part);
  - the strip on the rim moves with a = α R, the mass with a_m = α r.

  Combining them gives 2.7 ✗. The physical pendulum gives 2.8 ✗ (D1).
- Strip: s(t) = ½ a t². The distances between marks Δsₙ = a Δt² (n − ½) grow linearly with time; slope a Δt.
