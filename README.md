# Railway Traffic Optimization System Demo

A presentation-ready, interactive single-page demo dashboard for a **Railway Traffic Optimization System**. Built with React 18, Vite, and modern CSS, inspired by high-density dark railway control-room telemetry.

---

## ⚡ The 10–15 Second Core Pitch

Demonstrates why holistic network-aware optimization outperforms traditional reactive local dispatching during operational deviations:

1. **The Incident**: Train E experiences a +2 min throttle issue near a critical double-crossover junction.
2. **Existing Approach (Reactive Dispatch)**: Dispatcher issues an immediate halt order to Train E. While this resolves the instant junction conflict, it sparks a backward headway collision risk with trailing Train R and creates forward track locks for downstream Trains T & ST.
   - **Total Impact**: **24 demo impact points** (6 trains affected, 4 route conflicts).
   - *Local fix; wider network cascade remains unexamined.*
3. **Our Proposed Approach (Network-Aware Simulation)**: The system evaluates a 3-phase temporal horizon:
   - **Past / Behind**: Evaluates Train R's inflow speed and upstream block occupancy.
   - **Current**: Monitors Train E's throttle deviation (+2 min) and junction switch timing.
   - **Future / Ahead**: Forecasts downstream crossing path allocations for Trains T and ST.
4. **Candidate Action Evaluation**:
   - **Option A (Stop E)**: 24 predicted impact points (high cascade propagation).
   - **Option B (Hold / Slow R - Recommended)**: 16 predicted impact points. By regulating Train R upstream to 30 km/h, delay is absorbed safely, Train E clears the junction smoothly, and future downstream paths remain unobstructed.
   - **Winner**: Option B selected with a **33% reduction in overall network delay**.

---

## 🛑 Simulation Stopping Boundaries & Convergence

To resolve the classic railway delay recursion problem, the simulation enforces four deterministic boundaries:
1. **Rolling Prediction Horizon**: Constrains calculations strictly to the next **60 minutes** from the decision trigger.
2. **Network Scope Limitation**: Direct dependencies + maximum **2 propagation hops** (e.g., E → T → ST).
3. **Material-Impact Threshold**: Prunes minor sub-minute perturbations (< 0.5 impact points).
4. **Event-Driven Recalculation**: Reruns optimization dynamically as train telemetry updates.

---

## 📁 Project Structure

```
railway-traffic-optimization-demo/
├── public/
│   └── railway-mark.svg
├── src/
│   ├── components/
│   │   ├── AppHeader.jsx            # Sticky telemetry header with conflict status & clock
│   │   ├── ControlToolbar.jsx       # Run simulation, reset, and step counters
│   │   ├── RailwayNetwork.jsx       # 4-track SVG corridor with dynamic signals, trains, & cascade waves
│   │   ├── TrainToken.jsx           # SVG rail vehicle token with status badges & glow filters
│   │   ├── IncidentPanel.jsx        # Active Train E operational alert breakdown
│   │   ├── ApproachToggle.jsx       # Accessible tab toggle between Existing and Our Approach
│   │   ├── ExistingApproach.jsx     # Reactive dispatch cascade chain & warning
│   │   ├── ProposedApproach.jsx     # Network-aware decision workflow & comparison
│   │   ├── ImpactTimeline.jsx       # 3-phase Past / Current / Future horizon strip
│   │   ├── CandidateActions.jsx     # Side-by-side Option A vs Option B comparison meters
│   │   ├── SimulationProgress.jsx   # 5-step animated execution stepper
│   │   ├── MetricCard.jsx           # Reusable telemetry KPI metric components
│   │   ├── Legend.jsx               # Control board status key (Normal, At Risk, Conflict, Optimized)
│   │   └── SimulationBoundaries.jsx # Controlled horizon & recursion safeguard disclosure
│   ├── data/
│   │   └── mockRailwayData.js       # Deterministic tracks, trains, incident, & boundary definitions
│   ├── hooks/
│   │   └── useSimulation.js         # Reactive simulation state engine & timer manager
│   ├── services/
│   │   └── optimizationService.js   # Mock async decision service (ready for real backend API)
│   ├── styles/
│   │   ├── tokens.css               # Color variables, fonts, shadows, and radii
│   │   ├── global.css               # Resets, dark grid pattern, accessible focus, animations
│   │   └── dashboard.css            # Tactical control-room layout & responsive rules
│   ├── App.jsx                      # Main dashboard assembly
│   └── main.jsx                     # React root mount
├── index.html                       # HTML5 shell with Google Fonts preconnect
├── package.json                     # Dependency manifests
├── vite.config.js                   # Vite configuration
└── README.md
```

---

## 🛠️ Setup & Local Execution

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Run

1. Navigate to the project directory:
   ```bash
   cd railway-traffic-optimization-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

---

## ⚠️ Disclaimer

> [!NOTE]
> All train numbers (E, R, T, ST, P12, G08, X4), corridor coordinates, delay timings (+2 min, +5 min), and impact scores (24 vs 16) are **fictional mock demo values** constructed exclusively for demonstration and proof-of-concept purposes. They do not represent live operational data from Indian Railways or any real-world rail authority.
