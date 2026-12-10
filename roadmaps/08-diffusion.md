# Plan: Lernmodul „Diffusion“ (Versuch 8)

The implementation plan for the diffusion module, written so that a new session can pick it up. **Why** this experiment gets a module, and how it fits with the others, is in `../roadmaps.md`. Read section 4 (*8 Diffusion*) and section 7 (*Release*) there first.

Written 2026-12-10. Status (2026-12-10, later): **phases 1–5 built** in `../../interapt-diffusion-module/`, ahead of phase 0: the decisions of section 12 were taken as recommended (D3 changed: the run's D lies away from the script's value, not around it) and the lab facts are placeholders marked ASSUMED in its `lab-values.ts`. That module's `design_notes.md` (sections 6 and 9) lists what Carlo still has to confirm and collect; phase 0 is still open, and so are phase 6 and the release.


## 0 Read first

1. `../roadmaps.md`: the criteria, the 7/8 pair, and the release rule (new modules stay off the landing pages).
2. `../../interapt-precession-module/design_notes.md`. This module copies precession's frame: one linear path, no tests, a nav of stations, presets per embed, greyed-out gates, and the panel rules (its section 5). Its section 9 has the conventions for content strings, IDs and marks.
3. `../../interapt-pohl-module/design_notes.md`, sections 2, 6 and 8: the shared infrastructure (tracking, effort rating, glossary, marks, designs) and the list of files kept in sync between the modules.
4. `../design_notes.md` (portal): login, API, `modules` in `config.php`.
5. The script, chapter 8 (*Diffusion*, pp. 81–86): `../../Other/physikpraktikum_bd1_2025-26.pdf`. Section 2 below summarises it.

`../../learning_module_readme.md` is the old developer guide, from before the portal. Its bridge page and per-module API are gone, so use the design notes instead wherever the two differ.


## 1 Settled

| What | Source |
|---|---|
| Focus: a 2D canvas simulation with three linked views (molecules, profile c(x,t), bridge measurement), plus a **virtual run of the measurement** | roadmap, section 4 |
| Research question the module adds: does rehearsing the procedure (and the analysis) help preparation, beyond understanding the concepts? | roadmap, section 5 |
| **No landing-page card** until Carlo releases it. Reachable at `/diffusion/` and via `login/?next=diffusion` | roadmap, section 7 (Carlo, 2026-12-10) |
| Students do 7 **or** 8; 2FB only does 7. The module reaches the ExPhy I students who pick 8, a self-selected group | roadmap, section 2, criterion 6 |
| Never spoil the Auswertung: no D readout and no fit (the full spoiler rules are in section 7) | roadmap; precession's rule |


## 2 The experiment (script chapter 8)

- **Setup** (Bild 8.3): an Hg lamp lights a slit, which a lens images as a narrow horizontal light band through the cuvette onto a photoresistor PW. PW is one arm of a Wheatstone bridge (PW, potentiometer PO, resistor R, ammeter A, 10 V). The cuvette sits on a height adjustment on an optical bench. There are five grey filters, labelled by concentration: c/c₀ = 1/2, 1/4, 1/8, 1/16, 1/32.
- **Measuring principle:** with a grey filter in the beam, the bridge is nulled with PO. Then the cuvette is moved until the bridge reads zero again. At that height the light band passes dye at exactly the filter's concentration. This is a null method: the photoresistor's characteristic doesn't enter. Footnote 3: the maximum intensity is found without cuvette and filter.
- **Procedure:**
  1. Adjust the beam; null on c₀/16.
  2. **Measurement (1):** fill cuvette 1 ¾ with water, layer methylene-blue solution c₀ on top, start stopwatch 1, and track the height x of the c₀/16 zone every 30 s for about 30 min. The stopwatch keeps running.
  3. **Measurement (2):** set cuvette 1 aside. Null on c₀/32, then do the same with cuvette 2 and stopwatch 2.
  4. **Measurement (3):** about 40 min after its start, the profile of cuvette 2 at roughly constant time. Null on each filter c₀/2 … c₀/32 in turn and record the time the series takes. That gives 10 values, „jeweils ein Messwert für auf- bzw. absteigende Konzentration“.
  5. **Measurement (4):** the same for cuvette 1 after 100 min.
- **Theory:** Fick's first law, continuity, Fick's second law. For layered liquids the solution is c(u,t) = c₀/2 · (1 − erf(u/√(4Dt))), with c₀ for u ≤ 0 at t = 0 (Gl. 8.9). Footnote 2 says students need not follow every step of the Fourier derivation.
- **Bemerkungen:** D ≈ 4·10⁻¹⁰ m²/s. „Welches ist wohl die größte Fehlerquelle?“ This is to be answered by comparing the diffusion length after 30–40 min with the experiment's length scales: „Welches ist die wichtigste Längenskala?“
- **Auswertung:**
  1. Interpret the measurements with a figure like Bild 8.2 (to be drawn), showing how measurements (1)/(2) and (3)/(4) move through it.
  2. Plot x² against t for (1) and (2). „Es ergibt sich eine Gerade (Warum?)“ D, with its error, comes from the slopes; u (that is, y) is taken from Gl. 8.10, from approximations, or from Bild 8.2b.
  3. Plot c/c₀ against x for (3) and (4) and compare with theory. What is the largest error that comes from assuming a constant t?

The numbers behind this are in section 13.


## 3 Learning goals and known difficulties

By the end of the module, students can:

1. explain diffusion as random molecular motion with no force driving the dye, and the net flow as a statistical effect of the concentration difference;
2. state that the spread grows with √t, so x² ∝ t: four times the time for twice the distance;
3. read the erf profile: c₀/2 stays at the interface, the profile keeps its shape and stretches with √t, and each concentration level moves as u = y·√(4Dt);
4. explain the measurement as a null method (bridge, photoresistor, grey filter as reference), and what the needle's sign means;
5. plan and carry out the four measurements with two cuvettes and two stopwatches, and turn readings into D;
6. judge the experiment's length scales (slit, positioning, diffusion length) without being told the answer (section 7).

Difficulties that the questions and simulations should address:

- **Diffusion as directed motion.** Students think the dye „sinks“ or is pushed, and that the front moves at constant speed (x ∝ t).
- **The net flow.** If each molecule is equally likely to go up or down, students don't see why there is a net flow.
- **The erf profile as a formula only.** They miss that one curve shape describes every time, and that c₀/2 doesn't move.
- **The null method.** Students think the photoresistor has to be calibrated, or that the needle shows the concentration.
- **Time.** The process takes 100 min and is never seen to spread. Students also don't see that the profile series itself takes minutes.


## 4 Concept: decisions to build on

| Decision | Why |
|---|---|
| **One linear path, no strands, no decision pages, no scored tests** (as precession) | The module's research question is the virtual run, not adaptivity. Tests without decision pages would only be a shortcut (precession's reasoning). Confirm with Carlo (section 12, D10). |
| **Built from a copy of the precession module, not Pohl** | Precession already has the linear nav, the start page, the Abschluss with Offene Stellen, and no test code paths. Don't modernise or refactor copied code. |
| **Canvas 2D in Angular, no Unity** | Nothing here is 3D. A canvas sim deploys with the module (no sim release, no `sim.version`) and can be unit-tested in TypeScript. Pohl's canvas simulations are the model, including `stubCanvasContext()` for specs. |
| **One simulation component with switchable views and one preset per embed** | Precession's pattern (`sim-presets.ts`, section 5 of its notes): one target per embed, helpers off by default, at most three controls that change the experiment, parameters as sliders, switches only for helpers, Pause and Zurücksetzen, a greyed-out gate. |
| **A pure model file, separate from the drawing** | The physics (erf, profile, slit average, bridge, random walk) can be tested without a canvas, and the virtual run's data come from the same functions as the pictures. |
| **The virtual run is a chapter of its own, near the end** | Like precession's free simulation: once the concepts are in place, students do the whole measurement and the analysis on simulated data. |
| **x runs vertically in the linked views, horizontally in the analysis plots** | In the lab, x is a height. With the profile drawn on the same vertical scale beside the cuvette, the link between the dye and the curve is direct. Bild 8.2 and the Auswertung plot c over x horizontally, so p3 and the analysis plots use that orientation. Confirm (D7). |
| **The dye has one colour everywhere** | Colour means quantity (precession's rule). Pick one methylene-blue tone for the dye in every view and figure, distinct from the UI's navy and blues. Filter levels are graphite dashed lines. |


## 5 Learning path

Routes are under `/learning/`, sub-pages use `?page=N`, and the nav labels are in German. Effort-rating units are marked with ★. Question IDs follow `{route}-{n}-{description}`; once chosen they never change.

| # | Route | Chapter (nav) | Sub-pages | Embed |
|---|---|---|---|---|
| 1 | `p1-setup` | Einstieg: Versuchsaufbau | (1/3) Einführung · (2/3) Komponenten · (3/3) Messprogramm | — |
| 2 ★ | `p2-random-walk` | Diffusion im Teilchenbild | (1/3) Brownsche Bewegung · (2/3) Der Nettostrom · (3/3) Wie weit in welcher Zeit? | `p2-walk`, `p2-spread` |
| 3 ★ | `p3-fick` | Ficksche Gesetze | (1/4) Fluss und Bilanz · (2/4) Die Lösung · (3/4) Das Profil im Zeitverlauf · (4/4) Von der Steigung zu D | `p3-profile` |
| 4 ★ | `p4-bridge` | Messprinzip | (1/3) Licht und Konzentration · (2/3) Die Messbrücke · (3/3) Abgleichen | `p4-bridge` |
| ⏱ | `p5-measurement` | Messstrategie (stopwatch marker, as in precession) | (1/2) Zwei Küvetten, zwei Stoppuhren · (2/2) Das Profil messen | — |
| 6 (★?) | `p6-virtual-run` | Virtueller Versuch | (1/4) Messung (1) und (2) · (2/4) Messung (3) und (4) · (3/4) Auswerten · (4/4) Freie Simulation | `p6-run`, `p6-free` |
| — | `target/tar-diffusion` | Abschluss | (1/2) Offene Stellen · (2/2) Lernpfad and HTML report | — |

Ratings: p2, p3 and p4. As in both other modules, Versuchsaufbau (p1) and Messstrategie (p5) are not rated. Whether p6 is rated is open (D4).

### Content per page

- **p1 (1/3) Einführung.** What the experiment measures and why diffusion matters (transport phenomena, from the script's introduction). The Lehrportal video if there is one for Versuch 8 (check). Otherwise the photo: the portal's `assets/m/versuch-8.jpg` or Bild 8.1.
- **p1 (2/3) Komponenten.**
  - A redrawn Bild 8.3 as a labelled SVG: lamp, lens, slit, cuvette on its height adjustment, photoresistor, bridge.
  - A Beschriften question on it (the `labeling` type exists).
  - A question on what the grey filters are for.
- **p1 (3/3) Messprogramm.**
  - The four measurements as a **timeline figure**: two cuvettes and two stopwatches on one time axis.
  - Questions on why the stopwatch keeps running, and which cuvette is measured when.
- **p2 (1/3) Brownsche Bewegung.**
  - `p2-walk`: dots doing a random walk, one of them traced. Each dot stands for very many molecules, and real steps are far smaller: say so in a caption.
  - Question on what drives the dye downward (no force: the misconception).
- **p2 (2/3) Der Nettostrom.**
  - The same embed with a counter at a horizontal line: crossings down vs. up.
  - Why there is a net flow although each dot is equally likely to go either way.
  - Fick's first law in words: the flow points from high to low concentration and is proportional to the gradient.
- **p2 (3/3) Wie weit in welcher Zeit?**
  - First a **prediction question** (as precession p1's Erwartung): the colour has spread 1 mm after 10 min; when will it reach 2 mm? Options 20, 40 and 100 min.
  - Then `p2-spread`: the mean square displacement against t is a straight line.
  - ⟨x²⟩ = 2Dt in one dimension; the factor 4 in √(4Dt) is explained once, on p3.
- **p3 (1/4) Fluss und Bilanz.**
  - j = −D ∂c/∂x.
  - The balance for a thin layer (continuity), giving the second law.
  - Formulas with words; no Fourier derivation.
- **p3 (2/4) Die Lösung.**
  - Gl. 8.9 and what erf is (Bild 8.2b redrawn).
  - The derivation outline in a closed spoiler box, with the script's footnote that the result matters, not every step.
  - Questions: c at u = 0, the symmetry about the interface.
- **p3 (3/4) Das Profil im Zeitverlauf.**
  - `p3-profile`: the profile with a time slider and a level marker.
  - c depends only on u/√t, so every level moves as u = y√(4Dt) and u² = 4y²Dt.
  - Questions on the c₀/2 point and on stretching (the profile at 4t is the profile at t, stretched by 2).
- **p3 (4/4) Von der Steigung zu D.**
  - The worked example uses **c₀/4 only**: erf(y) = 1/2 gives y ≈ 0.48, read from the erf graph. Then D from an invented slope.
  - A second exercise with c₀/8 for the student.
  - The module never gives y for c₀/16 or c₀/32 (section 7).
- **p4 (1/3) Licht und Konzentration.**
  - Absorption: the more dye, the less light; Lambert-Beer, qualitatively.
  - The grey filter as a reference with the same transmission as a given concentration.
- **p4 (2/3) Die Messbrücke.**
  - The bridge, the balance condition, and the photoresistor's resistance depending on light.
  - Null method: zero current means the same light as with the filter, which means the same concentration. The photoresistor needn't be calibrated.
  - Questions: why a null method; which way the needle swings when the band sits in darker dye.
- **p4 (3/3) Abgleichen.**
  - `p4-bridge`: the profile frozen at 20 min; the student finds the heights for two filters.
  - Observation: c₀/2 sits at the interface.
- **p5 (1/2) Zwei Küvetten, zwei Stoppuhren.**
  - The procedure in the order of the script, with the timeline from p1 in detail.
  - Questions on the order (why null on c₀/32 before cuvette 2) and on handling (set the cuvette aside carefully, don't shake it).
- **p5 (2/2) Das Profil messen.**
  - Measurements (3) and (4): five filters, once in each direction („auf- bzw. absteigend“, to be confirmed: section 12), with the time of the series noted.
  - Why the series runs in both directions.
  - The error itself is left to the protocol: Auswertung 3.
- **p6 (1/4) and (2/4).**
  - `p6-run`: the whole measurement in time-lapse (section 6.4). (1/4) covers measurements (1) and (2), (2/4) the two profiles.
- **p6 (3/4) Auswerten.**
  - The student's own virtual data as a table and a CSV download.
  - x² against t plotted as points only: no line, no slope.
  - A **number question** asks for D from the student's own data, checked against the run's D within a tolerance (D3, D8).
  - Profiles plotted against x, with no theory curve drawn in.
- **p6 (4/4) Freie Simulation.**
  - `p6-free`: every parameter as a slider (slit width, layering disturbance, reading resolution, time-lapse) and every helper as a switch; no gate.
  - The page text asks students to try what each one does, and states no conclusion (section 7, D2).
- **Abschluss:** as in precession. (1/2) Offene Stellen, (2/2) summary and HTML report. The report includes the virtual run's table.

Size: 19 sub-pages, about 30 retryable questions and 12–14 glossary terms (section 9). Precession has 24 sub-pages and 35 questions.

Vertiefung is not in the first version. Possible later: the same equation for heat conduction (the script's opening paragraph), D's temperature dependence (Stokes-Einstein), diffusion in cells.


## 6 Simulation

### 6.1 Model (`diffusion-model.ts`: pure functions, no Angular, fully unit-tested)

- **Profile:** c/c₀ = ½ (1 − erf(x / √(4D(t + t₀)))). x points from the interface into the water, which is the script's u. The offset t₀ = δ²/(4D) models the layering disturbance: an initial transition zone of width ~δ. With δ = 0 the profile is the script's ideal step.
- **erf:** Abramowitz–Stegun 7.1.26 (error 1.5·10⁻⁷) is enough. erf⁻¹ is computed internally only (by Newton's method) and **never shown** (section 7).
- **Infinite medium:** at 100 min, √(4Dt) ≈ 3.1 mm, far below the dye layer and the water column. A test asserts that the walls change c by less than 10⁻³ for the cuvette's real dimensions (section 12, L2).
- **Transmission:** T(c) = 10^(−A₀·c/c₀), where A₀ is the absorbance of the c₀ solution across the cuvette. A filter for c₀/n transmits T_f = T(c₀/n).
- **Finite slit:** the light band (the slit's image) of height w is centred at the cuvette position h. The detected intensity is I(h) = (1/w)∫ T(c(x)) dx over the band, using 20–40 quadrature points. The intensity is averaged, not the concentration. This nonlinear averaging, together with the band being wide compared with the early profile, is what biases early readings.
- **Bridge:** R_PW = R_n·(I/I_n)^(−γ) with γ ≈ 0.8, nulled at the filter's intensity I_n. The needle shows ∝ (R_PW − R_n)/(R_PW + R_n), clipped to the scale, plus small noise from lamp fluctuation. **The null position doesn't depend on γ or R_n**, and a test asserts this: that independence is p4's point.
- **Positioning:** the height control moves in steps of the scale's reading resolution (L3).
- **Random walk (particle view):** N ≈ 2000–4000 dots, each step ±√(2D·Δt) vertically. Horizontal motion is only for the look, with reflecting side walls. The simulated domain is much taller than the drawn window, so the reservoir above doesn't run dry within 100 min. A test asserts that the histogram matches the erf profile within the statistical error at several times.
- **Time:** simulated seconds, with Zeitraffer 1× to 600×. The lab clock is shown as mm:ss.

### 6.2 Views (one `DiffusionSim` component, views switched on by the preset)

- **Küvette:** the cuvette's cross-section with a mm scale. The dye is drawn as dots (p2) or as a colour shade from c(x,t) (from p4 on). The light band is shown at the cuvette's position.
- **Profil:** c/c₀ against x, on the same vertical scale as the cuvette and beside it. Filter levels are dashed lines; there is an optional level marker.
- **Messung:**
  - the ammeter needle;
  - the filter slider (five positions; the precession rule makes parameters sliders, also discrete ones);
  - the height slider and the stopwatch(es);
  - „Messwert notieren“ and the readings table.
- **Diagramm:** x² against t, or c/c₀ against x. Points only: no fit line and no slope readout.

The panel follows precession's section 5. Where its rules don't fit a canvas sim (for example its Unity loading states), write the reason down in the new module's design notes. Precession's `SimPanel` is tied to `SimEmbed`, so the canvas sim gets its own panel with the same layout and rules. `sim-gate.ts` (gates in `sessionStorage`) is generic and stays.

### 6.3 Embeds

Designed page by page before the code (precession's lesson). The values here are starting points, to be tuned on screenshots.

| Embed (page) | Target | Preset essentials | Controls (≤ 3 that change the experiment) | Gate |
|---|---|---|---|---|
| `p2-walk` (p2 1/3, 2/3) | random motion; net flow without a force | dots, t = 0, 60×; on 2/3 also the crossing counter | Zeitraffer; switches: „Teilchen verfolgen“, „Zähler“ (2/3) | 10 min simulated |
| `p2-spread` (p2 3/3) | spread ∝ √t | dots plus a plot of ⟨Δx²⟩ against t | Zeitraffer | 30 min simulated |
| `p3-profile` (p3 3/4) | each level moves ∝ √t; c₀/2 fixed; the profile stretches | profile in Bild 8.2's orientation; level marker; x²-t plot fills as time runs | time 0–100 min; level **c₀/2, c₀/4, c₀/8 only** | time past 60 min, with two levels |
| `p4-bridge` (p4 3/3) | the null method | cuvette (shade) and measurement view, profile frozen at 20 min | filter c₀/2…c₀/32, height; switch „Profil zeigen“ (off) | a null (\|needle\| below a threshold) for two filters |
| `p6-run` (p6 1/4, 2/4) | the lab's procedure | full measurement view, two cuvettes and two stopwatches, no profile and no helpers (the lab doesn't show them) | Zeitraffer 1–60×, filter, height; buttons: Notieren, Küvette wechseln | 1/4: ≥ 8 readings in (1) and in (2); 2/4: both profile series complete |
| `p6-free` (p6 4/4) | free experimenting | `free: true`, lab values | slit width, layering disturbance δ, reading resolution, Zeitraffer; all helpers as switches | none |

### 6.4 The virtual run

- **State in a service** (`VirtualRunService`), kept per student in `localStorage` under the module prefix: seed, the run's D, the cuvettes' start times, the readings. The run then survives sub-page changes and reloads. Simulated time advances only while the page is open; wall time doesn't count.
- **The run's D:** the script's value, varied per run (for example ±10 %), with noise, so no two students' data are the same. The number question checks against this D (D3).
- **Clock:** the stopwatches run at the chosen Zeitraffer. Pause stays (panel rule). **Every filter change costs simulated time**, the lab's time for a change and re-null (L5), even while paused. The profile series therefore spans minutes, and the table's times show it. This sets up Auswertung 3 without answering it.
- **Readings:** „Messwert notieren“ stores (measurement, cuvette, filter, t, height). The height is in scale units, so the student has to choose the zero. The c₀/2 point marks the interface, which is a lesson in itself.
- **Output:** the table on the page, a CSV download (`diffusion_virtuell.csv`; columns Messung, Küvette, Filter c/c₀, t in s, Höhe in mm), and the table in the HTML report.

### 6.5 Tests

- **Model:**
  - erf against reference values;
  - c(0,t) = c₀/2;
  - the self-similarity u ∝ √t;
  - the null position independent of γ and R_n;
  - the slit average tending to the point value as w → 0;
  - the walls' effect below 10⁻³;
  - the histogram against erf.
- **Presets:** every embed sets every helper flag explicitly (precession's lesson: defaults are on).
- **Components:** canvas stubbed (`stubCanvasContext()` from Pohl's `src/testing/canvas-stub.ts`); gates; the run service's persistence.
- **Screenshots** from a real build in headless Chrome (Puppeteer) in CVC light, CVC dark, M, Classic and Barbie, at phone width too.


## 7 Spoiler rules (never in the module: no text, readout, preset, plot or feedback)

1. **No D readout, no fit line, no slope number.** The script's „D ≈ 4·10⁻¹⁰ m²/s“ may be quoted as the script quotes it.
2. **No y (erf⁻¹) for c₀/16 or c₀/32** (Auswertung 2). The worked example uses c₀/4 and the exercise c₀/8. p3's level slider stops at c₀/8, because a plotted x²-t line for c₀/16 with a known D would give y away. In the virtual run the students find y themselves (D1).
3. **No finished Auswertung-1 figure:** Bild 8.2 with the paths of measurements (1)–(4) drawn in. The module teaches how to read levels and profiles; mapping the lab's four measurements onto the figure is the protocol's job (D1).
4. **Auswertung 3's error is not computed.** The virtual run shows that the profile series takes time; it doesn't say what that does to the result.
5. **The Bemerkungen's „größte Fehlerquelle“ is not stated** (recommended, D2). `p6-free` lets students vary the slit width and the other length scales; no question has that answer as its correct option.
6. **The x² ∝ t „Warum?“ of Auswertung 2 is the module's core physics** (p2, p3). It is taught, because the module exists to teach it, but never phrased as the answer to Auswertung 2 (D1).


## 8 Infrastructure

### 8.1 New repository

- `interapt-diffusion-module` next to the others (D9). It starts from a **copy of the precession module's files**, not its history, as precession started from Pohl.
- **Strip:**
  - `shared/sim-embed/` (with `assembly-hints.ts`) and `shared/sim-panel/`, which are tied to Unity;
  - `sim.version`, `tools/fetch-sim.sh`, the `public/sim → sim` mapping in `angular.json`, and the sim steps in the README's deploy section;
  - `fragen_revision.md`;
  - all of p1–p8, the glossary terms, the figures in `tools/make_figures.py`, and the target page `tar-precession`.
- **Keep:** everything shared (Pohl's `design_notes.md`, section 8, has the list), plus `sim-gate.ts`, `visited-pages.ts`, the nav bar with `segments.ts`, the summary and the report registry.
- **Change:**
  - `storage-prefix.ts`: `MODULE_NAME = 'diffusion'`, `STORAGE_PREFIX = 'diffusion:'`. Both must be unique: the modules share one origin and so one `localStorage`;
  - `MODULE_TITLE` in `shared/footer/footer.ts`;
  - `<title>` in `index.html`;
  - base href `/diffusion/`, `RewriteBase` in `.htaccess`, the deploy path;
  - the `ng serve` port **4202** (Pohl uses 4200, precession 4201);
  - `SEGMENTS`, `EFFORT_UNITS`, the summary's `PAGE_LABELS`/`PAGE_TOTALS`/`PAGE_OFFSETS`, the report registry, the start page, `glossary-terms.ts`, and `StudyAidsLock` (never locked, as in precession).
- Start a `design_notes.md` for the module on day one and keep it current. Its decisions table takes over section 4 of this plan.

### 8.2 Portal (this repository)

- `login/index.html`, `MODULES`: add `diffusion: { title: 'Diffusion', devPort: 4202 }`. This shows the module nowhere.
- `api/config.php` `modules`: add `'diffusion'` **only** when tracking is to be tested on the server, with test accounts under their own course key. Locally it can go in whenever needed.
- **No card in `index.html`, and `modul: ""` stays in `index-m.html`** until release (roadmap, section 7).

### 8.3 New shared pieces (portable to Pohl and precession later)

- **Number question** (`shared/evaluation/numeric`): a retryable question type with a number field, a unit, and a relative tolerance. It is tracked as a string answer, like the others, and needs a line in the summary and the report. German number input (comma) must be accepted.
- **Readings table with CSV download**, in the virtual run.
- **Points-only plot** (x² against t, c/c₀ against x): the start of the roadmap's shared „linearisation“ block (roadmap, section 6).

### 8.4 Three copies to keep in sync

The shared files now exist in three modules. A change to one goes to all three: Pohl's `design_notes.md` section 8 has the list, so add diffusion there and in precession's notes. Merging them into a shared package is a separate decision, not part of this plan.

### 8.5 Tracking

- **First version:** only the existing channels (page visits, question attempts including the number question, effort ratings, marks, glossary views).
- The virtual run's individual readings and nulling attempts are **not** stored on the server. If the research design needs them (D6), that means a new portal table (for example `sim_events`), with its schema, `save.php` and consent text: a portal change of its own.


## 9 Glossary (12–14 terms)

Diffusion · Brownsche Bewegung · Zufallsbewegung (Random Walk) · Diffusionskoeffizient · Ficksche Gesetze · Kontinuitätsgleichung · Konzentration · Fehlerfunktion (erf) · Diffusionslänge · Photowiderstand · Wheatstonesche Messbrücke · Nullmethode (Abgleich) · Graufilter · Lambert-Beer (Absorption).

Each term is a component extending `GlossaryBase` plus one entry in `glossary-terms.ts`.


## 10 Figures

Generated SVGs (`tools/make_figures.py`, precession's pattern):

- Bild 8.3 redrawn and labelled, plus an unlabelled version for the Beschriften question;
- the timeline of the four measurements;
- Bild 8.2a and 8.2b redrawn: lab-scale profiles for √(4Dt) = 0, 1, 2 mm, and erf(y);
- the bridge circuit.

Only photos (and the video) come from outside. Every figure has a caption and sits on a white plate in dark mode.


## 11 Work plan

Each phase ends with something Carlo can look at. Don't start content before phase 0 is done.

| Phase | Work | Done when |
|---|---|---|
| 0 Decisions and lab facts | Carlo answers D1–D10. The lab facts L1–L9 are collected (a lab visit, the tutors, one anonymised student protocol for realistic data and noise) | section 12 filled in |
| 1 Scaffold | §8.1 and §8.2; the empty module runs locally at :4202 through `login/?next=diffusion`, with tracking against the local DB | login → module → Abschluss works; no landing card |
| 2 Model and views | `diffusion-model.ts` with tests (§6.5); `DiffusionSim` with the four views; a dev-only route showing every embed | Carlo reviews screenshots of the linked views |
| 3 Content p1–p4 | texts, questions, figures, glossary; spoiler check against §7 | Carlo reviews texts and questions |
| 4 Virtual run p5–p6 | `VirtualRunService`, `p6-run`, `p6-free`, number question, CSV | a full virtual run analysed by someone who hasn't done the experiment |
| 5 Frame | summary, report registry, effort units, mark labels; all five designs; phones | screenshots in every design |
| 6 Hidden deploy | deploy to `/diffusion/` (no card), add it to `config.php` with test accounts, and test tracking on the server; tutors review | tutors' feedback in |
| Release | the card and `modul` (roadmap, section 7); survey and consent for the cohort | — |


## 12 Open

### Decisions for Carlo (with a recommendation)

- **D1 The spoiler line (§7, items 2, 3 and 6).**
  - Teach the √t physics fully, but never as the answer to Auswertung 2.
  - Give y only for c₀/4 and c₀/8.
  - Draw no Auswertung-1 figure.
  - The virtual run deliberately rehearses Auswertung 2's steps on simulated data (the students find y themselves); the module checks only the final D.

  *Recommended as written.*
- **D2 The Bemerkungen's error source.** *Recommended:* explorable in `p6-free`, never stated, and no question with it as the correct answer.
- **D3 The virtual run's D.** *Recommended:* the script's value, varied ±10 % per run, with noise.
  - Alternative: a different dye with a clearly different D, so that virtual data could never stand in for lab data. That only matters if lab raw data aren't signed off by the tutor.
- **D4 Effort rating for p6.** The rule so far leaves guides and free simulations unrated, but the virtual run is this module's research question, and its load matters for it. *Recommended:* rate p6 as one unit. Carlo decides.
- **D5 Recording which of 7/8 the student does** (roadmap, criterion 6). *Recommended:* in the survey (t1), which identifies students by codename anyway. This keeps research questions out of the module's pages.
- **D6 Storing the virtual run's readings on the server.** *Recommended:* not in the first version; decide together with the research design.
- **D7 Orientation:** x vertical in the linked views, horizontal in p3 and the analysis plots. *Recommended as written.*
- **D8 A new number question type** (§8.3). *Recommended:* yes, as a shared component.
- **D9 Names:** repository `interapt-diffusion-module`, route `/diffusion/`, `MODULE_NAME` `diffusion`, title „Diffusion“.
- **D10 No strands and no tests** (linear like precession). *Recommended:* yes. Adaptivity is Pohl's research question, and the 14 + 15 module continues it.

### Lab facts to collect (they set the simulation's numbers)

- **L1** Width of the light band at the cuvette (the slit's image). This is the key number for the error-source question.
- **L2** The cuvette's inner dimensions (height, light path), and the fill heights of water and dye.
- **L3** The height adjustment: its scale, its reading resolution, which way x counts, and where the zero is.
- **L4** How the null on a filter is set up: with a water-filled cuvette in the beam? Where does the filter sit?
- **L5** The time a filter change and re-null take, for the profile series.
- **L6** The actual timeline of the two cuvettes: when cuvette 2 starts, and whether (3) comes at 40 min after cuvette 2's start.
- **L7** What „jeweils ein Messwert für auf- bzw. absteigende Konzentration“ means in practice: c₀/2 → c₀/32 and back?
- **L8** Bridge values (R, PO, the ammeter's range), c₀ and its absorbance, the lab temperature.
- **L9** Is there a Lehrportal video for Versuch 8? Which mistakes do tutors see most?


## 13 Physics reference (for consistent wording; numbers marked ✗ must never appear in the module)

- Fick 1: j = −D ∂c/∂x. Continuity: ∂c/∂t = −∂j/∂x. Fick 2: ∂c/∂t = D ∂²c/∂x² (D independent of c).
- Layered liquids: c(u,t) = c₀/2 · (1 − erf(u/√(4Dt))), and erf(y) = (2/√π)∫₀ʸ e^(−v²) dv.
- Every level c/c₀ = ½(1 − erf y) sits at u = y√(4Dt), so u² = 4y²·D·t: the slope is 4y²D.

| c/c₀ | erf(y) | y | 4y² |
|---|---|---|---|
| 1/2 | 0 | 0 | 0 (the interface; doesn't move) |
| 1/4 | 0.5 | 0.477 | 0.910 |
| 1/8 | 0.75 | 0.813 | 2.647 |
| 1/16 ✗ | 0.875 | 1.085 | 4.707 |
| 1/32 ✗ | 0.9375 | 1.317 | 6.940 |

- **Diffusion length** with D = 4·10⁻¹⁰ m²/s:

  | t | √(4Dt) | √(2Dt) |
  |---|---|---|
  | 5 min | 0.69 mm | 0.49 mm |
  | 10 min | 0.98 mm | 0.69 mm |
  | 30 min | 1.70 mm | 1.20 mm |
  | 35 min | 1.83 mm | 1.30 mm |
  | 40 min | 1.96 mm | 1.39 mm |
  | 100 min | 3.10 mm | 2.19 mm |

  ✗ as the answer to the Bemerkungen: the module never makes the comparison with the slit for the student.
- The c₀/16 zone sits at 0.75 mm after 5 min and 1.84 mm after 30 min. The whole of measurement (1) happens within 2 mm, so positioning to ~0.05 mm and a band much narrower than 1 mm matter.
- Random walk in one dimension: ⟨Δx²⟩ = 2Dt. The 4 in √(4Dt) comes from the erf's argument, not from a different physics. Say so once (p3).
- An initial transition zone from layering acts like a time offset t₀: x² = 4y²D(t + t₀) is still a straight line with the same slope but an intercept. That is why the slope is used, and why one point alone would mislead. Don't connect this to the Bemerkungen's question.
