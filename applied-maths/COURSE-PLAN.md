# Applied Maths course plan

One page per topic, built in this order. Numbering is this course's (the spec has no sub-topic numbers).

| # | Topic | File | Status |
|---|-------|------|--------|
| 1.1 | Mathematical modelling: the modelling cycle | `s1-1-mathematical-modelling.html` | Done (2026-11-08) |
| 2.1 | Networks and terminology | `s2-1-networks.html` | Done (2026-11-17) |
| 2.2 | Matrices and adjacency | `s2-2-adjacency-matrices.html` | Done (2026-11-20) |
| 2.3 | Minimum spanning trees (Kruskal, Prim) | `s2-3-minimum-spanning-trees.html` | Done (2026-11-22) |
| 2.4 | Shortest paths and dynamic programming (Dijkstra, Bellman) | `s2-4-shortest-paths.html` | Done (2026-11-29) |
| 2.5 | Comparing algorithms (greedy vs dynamic programming) | `s2-5-comparing-algorithms.html` | Done (2026-12-03) |
| 2.6 | Project scheduling (critical path, floats) | `s2-6-project-scheduling.html` | Done (2026-12-12) |
| 3.1 | Motion in a straight line (kinematics, calculus) | `s3-1-straight-line-motion.html` | Done (2026-12-22) |
| 3.2 | Vectors and projectiles | `s3-2-vectors-projectiles.html` | Done (2026-11-18, built ahead of order at the user's request) |
| 3.3 | Forces and Newton's laws | | To do |
| 3.4 | Momentum and collisions | | To do |
| 3.5 | Friction, connected masses and drag | | To do |
| 3.6 | Work and energy | | To do |
| 3.7 | Circular motion | | To do |
| 3.8 | Dimensional analysis | | To do |
| 4.1 | Recurrence relations | | To do |
| 4.2 | Difference equations in context | | To do |
| 4.3 | Differential equations | | To do |

Later: a hub `index.html` linking all built pages; then update every page's sidebar to link to it.

## 1.1 contents

Labs: Walk the cycle (3 problems × 5 stages) · Fermi estimate with ±20% tornado chart · Test the assumption
(falling shuttlecock/tennis ball, no drag vs drag ∝ v vs ∝ v², RMS error) · Collect & fit (bounce data,
linear/quadratic/exponential least squares, R²) · Spreadsheet model (canteen queue difference equation,
steady vs rush arrivals, simulated measured count) · Refine & iterate (ticket price: revenue → seat limit →
profit, ±10% sensitivity). 16 learning outcomes, 29 flashcards, 16 quiz questions, 58 glossary terms,
7 trainer types, 14-item stage drill, 3 long questions.

## 2.1 contents

Labs: Build a network (tap to add/remove edges; degrees, components, cycle, handshake check) · Collect & fit
(random networks, Σ degrees vs E, least-squares line → gradient 2) · Route planner (weighted depots A–G; walk/path/cycle,
length, shortest via Dijkstra) · Islands & bridges (close edges; components and bridges) · One-way streets
(directed; in/out degree, reachability, strongly connected) · Same network three ways (diagram, edge list, table;
redraw; directed toggle). 4 learning outcomes, 26 flashcards, 16 quiz questions, 46 glossary terms, 5 trainer types,
random "what kind of network?" drill, 3 long questions. Built from the 1.1 page with a splice script (shared code
copied from 1.1; only data, labs and text are new).

## 3.1 contents

Six labs (particle motion, motion graphs, suvat, calculus s→v→a, area under v–t with Riemann sums, deriving the suvat formulae), 28 flashcards, 18 quiz questions, 9 trainer types (v = u + at, s = ut + ½at², v² = u² + 2as, stopping distance, vertical throw, area under v–t, differentiate s(t), chain rule, integrate v(t)), "what's happening?" v–t drill, 3 long questions.

## 3.2 contents

Labs: Drag the vector (i, j, magnitude, direction, polar form) · Add & scale (nose to tail, scalar k) · Dot product
(angle, perpendicular test, projection) · r → v → a (projectile, circle and curve presets; vector derivatives) ·
Launcher (u, θ, animated flight, T/H/R, flag target, velocity components) · Collect & fit (range vs sin 2θ, line through
the origin, launch speed from the gradient). 7 learning outcomes (Particle motion in 2D block; Newton's laws in vector form
only for gravity here, full treatment in 3.3), 26 flashcards, 16 quiz questions, 45 glossary terms, 9 trainer types,
"which goes further?" drill, 3 long questions. g = 9.8 m/s², horizontal planes only, no air resistance.

## 2.2 contents

Labs: Graph → matrix (tap to add/remove edges; matrix with row and column sums, symmetry, total = 2E) · Matrix → graph (edit cells with mirroring, or a challenge: draw the graph of a mystery matrix and check it) · Directed graphs (five-person follow network; row = from, column = to; out/in-degrees as row/column sums) · Multiply by hand (2 × 2 and 3 × 3 step through row × column with working; 5 × 5 by computer with the n³ work count; swap to BA) · Powers count walks (A to A⁴, tap a cell to list the walks and animate one; collect & fit: trace(A²) against E gives gradient 2, trace(A³) = 6 × triangles) · Two-flight planner (illustrative six-airport network; A, A², A³ and A + A² for any pair; cancel routes). 4 learning outcomes (Matrices, matrix algebra and adjacency), 28 flashcards, 19 quiz questions, 41 glossary terms, 8 trainer types, "match the matrix" drill (undirected and directed, with transpose and one-edge distractors), 3 long questions with full matrices in the marking guides. Built from the 2.1 page with a splice script.

## 2.3 contents

Labs: Tree or not? (six vertices, nine possible edges; tap to switch; connected / cycle / tree readouts, cycle edges in red) · Beat the algorithm (seven villages, 12 weighted routes; pick a spanning tree, compare with the 33 km minimum; collect & fit: random networks, tree edges against n → gradient 1, intercept −1) · Kruskal step by step (sorted edge list with accept/reject and the cycle path; components coloured; seven villages or random weights) · Prim step by step (any start vertex; edges leaving the tree, cheapest dashed; random weights) · Prim on a table (distance table with crossed-out rows, numbered columns, circled entries; tap the next entry yourself with feedback on wrong taps; random tables) · Cable planner (cost per km slider, forced route, blocked route, add village H: same 33 km with one more village). 5 learning outcomes (2 MST + 3 from the "Algorithms" block, shared with 2.4/2.5), 28 flashcards, 18 quiz questions, 45 glossary terms, 6 trainer types (tree edges, edges left out, Kruskal MST length from a table, Prim third edge, network cost, forced link), "Which edge next?" drill (Kruskal or Prim part-way, cycle and non-adjacent traps), 3 long questions (Kruskal/Prim/blocked link; Prim on a table with costs; seven villages with forced CF and greedy v DP). Infographics: 5 uses, tree/spanning/minimum comparison, Cayley nⁿ⁻² table (labelled not on the course), history (Borůvka 1926, Kruskal 1956, Prim 1957/Jarník 1930, Spanning Tree Protocol 1985). Built from the 2.2 page with a splice script.

## 2.4 contents

Labs: Route by stages (delivery van S→T, 4 stages, 10 states, 18 arcs; tap towns; greedy driver S→B→E→H→T 17 min v best S→C→E→H→T 16 min; 14 routes) · Bellman backwards (stage-by-stage table of c + f options, f values on the diagram, best-next arcs; random times) · Dijkstra step by step (seven villages from 2.3, any start; table of order, final label and crossed-out working values; one-way version with D→A, E→D, F→D: A to G 22 instead of 18; random weights) · Trace the route back (tap the previous vertex; label-difference rule with feedback; two-way/one-way) · Replace the machine? (years 1-5 network, price €12 000 rising €1 000 a year, running 2/4/8/12, resale 6/4/3/1 (€000); 8 plans; price-rise slider; Bellman f values; best: replace at the start of year 3, €30 000) · Count the work (collect & fit: random complete stage networks with s middle stages of 3; routes 3^s and s·3^s additions v 9s − 3 for Bellman; fit gives gradient 9, intercept −3; greedy v best). 7 learning outcomes (4 DP/shortest-path + 3 from the "Algorithms" block, verbatim), 30 flashcards, 19 quiz questions, 46 glossary terms, 7 trainer types (Dijkstra distance from a table, Bellman f(S), one Bellman step, greedy v best, count routes, cost of a replacement plan, cheapest replacement plan), "What comes next?" drill (Dijkstra next permanent vertex with a shortest-edge trap, or one Bellman value), 3 long questions (Dijkstra seven villages with a closed road and the MST route 23 v 18; van Bellman with formulation and route count; machine replacement €30 000). Infographics: 5 uses, greedy/Bellman/Dijkstra pictures, work table (s = 30: about 200 years v 267 additions), history (Dijkstra 1956/1959, Bellman at RAND 1957, OSPF, A*).

## 2.5 contents

Labs: Four greedy algorithms (seven villages from 2.3/2.4; step through Kruskal, Prim from A, Dijkstra from A and the nearest-neighbour route A→G with each greedy rule; nearest neighbour A→C→D→E→G 24 km v Dijkstra 18 km) · Make change (euro, 1-3-4, 1-5-6-9, 1-10-25 coins; greedy v DP with the m(a) table and bars; first amount where greedy fails: none, 6, 11, 30) · Share the staff (4 staff, 3 shops; your own allocation, greedy by marginal gain €14 000 v DP €19 000 (A 1, B 2, C 1) with stage tables; diminishing-returns set where greedy matches, €18 000) · Break Dijkstra (S→A 4, S→B 6, B→A slider −5..4, A→T 3, B→T 7; Dijkstra wrong from −3; Bellman f(S) still right) · Greedy on trial: collect & fit (random stage networks: quickest road first v Bellman; random 6-vertex networks: Kruskal v checking every spanning tree; scatter of greedy against best with y = x and a fitted y = mx) · Count the work (stage routes 3ˢ v 9s − 3, spanning trees nⁿ⁻² v n(n − 1)/2, round trips (n − 1)!/2 v nearest neighbour; powers-of-ten graph with a "1 day at 10⁹ a second" line). 5 learning outcomes (3 "Algorithms" + 1 DP/shortest paths + 1 MST, verbatim from spec p17), 30 flashcards, 20 quiz questions (options rotated), 45 glossary terms, 8 trainer types (greedy coins, fewest coins DP, greedy's extra coins, nearest neighbour v shortest, share out DP, share out greedy, negative arc, count the options), "greedy, DP or check every option? / is greedy's change the fewest?" drill, 3 long questions (coins 1-4-5 with m(0..8); staff allocation €14 000 v €19 000; seven villages Kruskal 33 km, nearest neighbour 24 v 18, negative arc and Bellman). Infographics: 5 uses (change, sat-navs, Huffman coding, edit distance, budgets), three greedy minis, comparison table of 8 methods, spanning-tree work table, history (Bellman, Huffman 1952, Dijkstra, P v NP). Coin and staff examples are labelled as illustrations not named in the spec. Built from the 2.4 page with a splice script.

## 2.6 contents

Labs: Build the network (garden shed with two dummies, school concert with none; precedence table, one activity per step with a note on where it starts and why) · Forward pass (event by event, e(j) = max { e(i) + d }, arrows used highlighted) · Backward pass (l(i) = min { l(j) − d }, check l(1) = 0, critical events) · Critical path (change any duration; times/floats table, critical path(s), change in project time) · Measure the float: collect & fit (delay one shed activity 0–10 days, record project time, fit a line to the late points; it meets the 16-day line at the total float) · Gantt chart and workers (shed with workers, cascade chart with float windows, worker histogram with a 4-worker limit; move activities within float; peak 5 on day 5, levelled by starting E at t ≥ 5; lower bound ⌈49 ÷ 16⌉ = 4). Shed: A–C–D–G–H, 16 days, floats B 1, E 4, F 1. Concert: B–D–F, 11 days, A/C/E share 1 day. 2 learning outcomes (verbatim, spec p17 "Analysis of project scheduling networks"), 30 flashcards, 21 quiz questions (options rotated), 43 glossary terms, 7 trainer types on random activity-on-node projects (duration, earliest start, latest finish, total float, number of critical activities, effect of a delay, workers lower bound), "late or on time? / true or false?" drill, 3 long questions (shed network and times; concert with shared float and a shortened activity; Gantt chart, workers per day, lower bound, 4-worker plan). Activity-on-arc is used throughout (activity on node mentioned); Gantt charts/workers are labelled as going a little beyond the spec's listed terms. Built from the 2.5 page with a splice script.

## Run log

| Date | Built | Weekly usage before → after |
|------|-------|-----------------------------|
| 2026-11-08 | 1.1 Mathematical modelling | before not recorded → 19% after (5-hour window 35%) |
| 2026-11-17 | 2.1 Networks and terminology (asked for by the user) | 75% → 76% (5-hour window 6% → 16%) |
| 2026-11-18 | 3.2 Vectors and projectiles (asked for by the user) | 78% → 79% (5-hour window 9% → 16%) |
| 2026-11-18 | Nothing (weekly run skipped: weekly 83%, above the 70% limit; 5-hour 29%) | 83% → 83% |
| 2026-11-20 | 2.2 Matrices and adjacency (5-hour scheduled run, 2nd page after Physics 3.4) | 13% → 18% (5-hour window 21% → 54%: over the 50% goal; the start was below the 40% cap) |
| 2026-11-22 | 2.3 Minimum spanning trees (5-hour scheduled run, 1 page) | 43% → 45% (5-hour window 22% → 36%) |
| 2026-11-26 | Nothing (weekly run 2026-11-25/26: not reached. The run started at 21:44 (weekly 62%), spent its time on Physics 3.6 (left as a draft), and the computer slept past the weekly reset (2026-11-26 09:00), so it stopped without building.) | 62% → 3% (new week) |
| 2026-11-29 | 2.4 Shortest paths and dynamic programming (5-hour scheduled run, 2nd page after Physics 3.6) | 22% → 24% (5-hour window 6% → 20%) |
| 2026-12-03 | Nothing (weekly run 09:43 skipped: weekly reset is 6 days 23 hours away (2026-12-10 09:00), not under 24 hours) | 0% (5-hour window 5%) |
| 2026-12-03 | 2.5 Comparing algorithms (5-hour scheduled run 17:28-17:50, 1 page; Applied Maths was oldest in the rotation, last Done 2026-11-29). Spec p17 read with pdf.js in the built-in browser. preview_start "studysite" declined (unattended), so checks ran in headless Edge: every view and lab at 1280 px and in a 375 px iframe (scrollWidth 1239/1254 and 360/375), no console errors, no zero-size canvases. Trainer solutions, drill, quiz and long-question marking guides checked by hand. Fixed during checks: minus signs on negative weights, label overlaps in the coin table, staff chart and work graph. Stopped after one page: a second would take the 5-hour window past 50%. Next in the rotation: English (last Done 2026-11-29 13:07), then Spanish. | 7% → 11% (5-hour window 1% → 26%) |
| 2026-12-10 | Nothing (weekly run 22:44 skipped: weekly reset is 6 days 10 hours away (2026-12-17 09:00), not under 24 hours) | 0% (5-hour window 2%) |
| 2026-12-12 | 2.6 Project scheduling (5-hour scheduled run 04:32-05:00, 1 page; Applied Maths was oldest in the rotation, last Done 2026-12-03). Spec p17 read with pdf.js in the built-in browser. preview_start "studysite" declined (unattended), so checks ran in headless Edge: every view and lab at 1280 px and in a 375 px iframe (scrollWidth 1265/1280 and 360/375), no console errors, no zero-size canvases; canvas montage reviewed. Trainer solutions, drill, quiz and long-question marking guides checked by hand. Fixed during checks: phone overflow from wide trainer tables (panel min-width), crowded event boxes, a "day" label over the last tick. Next in the rotation: English (last Done 2026-12-04 15:06), then Spanish. | 7% → 10% (5-hour window 3% → 22%) |
| 2026-12-18 | Nothing (weekly run 17:17, scheduled for 2026-12-16 21:00, skipped: weekly reset is 5 days 15 hours away (2026-12-24 09:00), not under 24 hours) | 2% (5-hour window 7%) |
| 2026-12-22 | 3.1 Motion in a straight line (5-hour scheduled run 07:20-07:45, 1 page; Applied Maths tied oldest with English, last Done 2026-12-12, and English has no list-free page left while the 2028 lists are unconfirmed). The page, its sidebar links and the site refresh had been written by an earlier session on 2026-12-21 14:20 but never checked or committed; this run took the row over (more than 3 hours old). Script passes node --check. preview_start "studysite" declined (unattended), so checks ran in headless Edge via CDP on the local file: every view and lab at 375 and 1280 px, every lab button, slider and select exercised, no console errors, no zero-size canvases, scrollWidth 375/375 and 1265/1280. All 18 quiz answers, the 9 trainer generators and worked steps, and the 3 long-question marking guides checked by hand. | 27% → 27% (5-hour window 2% → 4%) |
