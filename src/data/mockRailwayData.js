/**
 * mockRailwayData.js
 *
 * Deterministic mock data for Railway Traffic Optimization System Demo.
 * NOTE: All timings, delays, train positions, and metrics are fictional
 * example values designed for demonstration purposes only.
 * These are NOT real Indian Railways values or live operational data.
 *
 * Label: Demo / example operational values
 */

export const NETWORK_METADATA = {
  sectionName: "Western Corridor Sector 4B",
  controlZone: "Sector Junction Interlocking",
  time: "15:00 IST",
  status: "CONFLICT DETECTED",
  disclaimer: "Demo simulation values — not real railway data",
  predictionHorizonMin: 60,
};

export const TRACKS = [
  { id: "track-1", name: "UP MAIN", code: "UP_M", y: 90, speedLimit: "110 km/h", type: "passenger" },
  { id: "track-2", name: "DOWN MAIN", code: "DN_M", y: 175, speedLimit: "110 km/h", type: "passenger" },
  { id: "track-3", name: "LOOP LINE", code: "LOOP", y: 260, speedLimit: "50 km/h", type: "loop" },
  { id: "track-4", name: "FREIGHT LINE", code: "FR_L", y: 345, speedLimit: "75 km/h", type: "freight" },
];

export const INITIAL_TRAINS = [
  {
    id: "E",
    code: "E",
    number: "EXP-124",
    name: "Express 124 (Affected)",
    trackId: "track-1",
    km: 122,
    x: 500,
    y: 90,
    direction: "east",
    speed: "45 km/h",
    initialStatus: "conflict",
    delay: "+2 min",
    role: "primary_incident",
    description: "Encountering operational issue near central junction",
    type: "Express Passenger",
    nextJunction: "Crossover 04 (KM 122.4)",
    nextPlatform: "Platform 3 — Sector 4B Station",
    routeReservation: "ACTIVE — UP MAIN KM 121–124",
    dependencyRole: "Primary incident train",
  },
  {
    id: "R",
    code: "R",
    number: "REG-882",
    name: "Regional 882 (Behind E)",
    trackId: "track-1",
    km: 108,
    x: 230,
    y: 90,
    direction: "east",
    speed: "65 km/h",
    initialStatus: "at-risk",
    delay: "+0 min",
    role: "behind_follower",
    description: "Following Train E on UP MAIN corridor",
    type: "Regional Passenger",
    nextJunction: "Junction 4A approach (KM 119)",
    nextPlatform: "Platform 2 — Sector 4B Station",
    routeReservation: "PENDING — awaiting headway clearance",
    dependencyRole: "Controllable buffer — behind conflict zone",
  },
  {
    id: "T",
    code: "T",
    number: "TRN-401",
    name: "Through Pass 401 (Ahead)",
    trackId: "track-2",
    km: 136,
    x: 740,
    y: 175,
    direction: "west",
    speed: "70 km/h",
    initialStatus: "normal",
    delay: "+0 min",
    role: "ahead_cross",
    description: "Scheduled downstream crossover slot at KM 126",
    type: "Through Passenger",
    nextJunction: "Crossover 04 (KM 126.2)",
    nextPlatform: "Platform 1 — Sector 4B Station",
    routeReservation: "RESERVED — Crossover 04 slot at 15:06",
    dependencyRole: "Ahead — scheduled crossing depends on Crossover 04 availability",
  },
  {
    id: "ST",
    code: "ST",
    number: "SHT-502",
    name: "Shuttle 502 (Ahead/Loop)",
    trackId: "track-3",
    km: 129,
    x: 640,
    y: 260,
    direction: "east",
    speed: "40 km/h",
    initialStatus: "normal",
    delay: "+0 min",
    role: "ahead_loop",
    description: "Waiting for departure clearance onto UP MAIN",
    type: "Shuttle / Local",
    nextJunction: "Loop exit junction KM 128",
    nextPlatform: "Platform 4 — Shuttle Bay",
    routeReservation: "PENDING — loop exit depends on UP MAIN clearance",
    dependencyRole: "Downstream — inherits delay from T's crossing slot shift",
  },
  {
    id: "P12",
    code: "P12",
    number: "PAS-012",
    name: "Passenger 012",
    trackId: "track-2",
    km: 112,
    x: 300,
    y: 175,
    direction: "west",
    speed: "60 km/h",
    initialStatus: "normal",
    delay: "+0 min",
    role: "background",
    description: "Down main transit",
    type: "Passenger",
    nextJunction: "Junction 3B",
    nextPlatform: "Platform 5",
    routeReservation: "CLEAR",
    dependencyRole: "Lower-priority ambient service",
  },
  {
    id: "G08",
    code: "G08",
    number: "FRT-908",
    name: "Freight 908",
    trackId: "track-4",
    km: 118,
    x: 400,
    y: 345,
    direction: "east",
    speed: "50 km/h",
    initialStatus: "normal",
    delay: "+0 min",
    role: "background",
    description: "Bulk freight corridor transit",
    type: "Freight",
    nextJunction: "Freight Siding KM 125",
    nextPlatform: "Freight Dock — Sector 4B",
    routeReservation: "CLEAR",
    dependencyRole: "Background — freight corridor, not in conflict zone",
  },
  {
    id: "X4",
    code: "X4",
    number: "EXP-004",
    name: "Express 004",
    trackId: "track-3",
    km: 144,
    x: 860,
    y: 260,
    direction: "west",
    speed: "80 km/h",
    initialStatus: "normal",
    delay: "+0 min",
    role: "background",
    description: "Outer loop bypass",
    type: "Express",
    nextJunction: "Loop merge KM 140",
    nextPlatform: "Platform 6",
    routeReservation: "CLEAR",
    dependencyRole: "Background ambient service",
  },
];

export const INCIDENT_DATA = {
  trainId: "E",
  trainName: "Express 124 (E)",
  type: "Operational Issue",
  delayAdded: "+2 min",
  location: "Junction 4A / Crossover 04 (KM 122.4)",
  timeDetected: "14:58:30 IST",
  description:
    "Train E has experienced a minor throttle regulation issue, introducing a +2 minute schedule deviation right before Crossover 04.",
  immediateRisk:
    "Impending headway conflict with following Train R and route reservation conflict with oncoming Train T at Crossover 04.",
};

// ─────────────────────────────────────────────────────────────────────────────
// EXISTING APPROACH — Traditional / Reactive Dispatch
// ─────────────────────────────────────────────────────────────────────────────

export const EXISTING_APPROACH = {
  name: "Existing Approach",
  shortTag: "Reactive Dispatch",
  headline: "Reactive dispatch: Stop E",
  decision: "Stop E at Crossover 04",
  summary:
    "Stopping E resolves the immediate local conflict but does not calculate the complete domino effect before acting.",
  warning:
    "The traditional method reacts to visible conflicts one by one. It does not calculate the complete domino effect before choosing the first action.",
  operationalCost: {
    totalDelayMinutes: 24,
    affectedServices: 6,
    junctionConflicts: 4,
    networkRecoveryMinutes: 7,
    label: "Demo / example operational values",
  },
  perTrainCost: [
    {
      trainId: "E",
      situation: "Operational hold at Crossover 04",
      decisionEffect: "Halted at signal; crossover occupied",
      delayMinutes: 2,
      platformConsequence: "Crossover 04 blocked for 2 min",
    },
    {
      trainId: "R",
      situation: "Reaches blocked Crossover 04",
      decisionEffect: "Hard braking; waits behind junction",
      delayMinutes: 4,
      platformConsequence: "Delayed platform entry: +3 min",
    },
    {
      trainId: "T",
      situation: "Reserved crossover slot missed",
      decisionEffect: "Route reservation shifted",
      delayMinutes: 6,
      platformConsequence: "Junction crossing delayed: 4 min",
    },
    {
      trainId: "ST",
      situation: "Loop exit blocked by T queue",
      decisionEffect: "Downstream timetable displacement",
      delayMinutes: 5,
      platformConsequence: "Platform arrival shifted: +3 min",
    },
  ],
  reasoningSteps: [
    "Detect Train E conflict at Crossover 04",
    "Prioritise immediate local route clearance",
    "Issue STOP order to Train E",
    "React to R, T, ST only after they are affected",
    "Resolve each downstream conflict independently",
  ],
  domino: {
    root: "E incident",
    branches: [
      {
        label: "R waits behind junction",
        children: [],
        color: "red",
        delayMin: 4,
      },
      {
        label: "T loses reserved crossing slot",
        children: [
          {
            label: "ST inherits downstream delay",
            children: [],
            color: "red",
            delayMin: 5,
          },
        ],
        color: "red",
        delayMin: 6,
      },
      {
        label: "Platform/loop occupancy blocks other movements",
        children: [],
        color: "amber",
        delayMin: 3,
      },
    ],
  },
  impactChain: [
    { step: 1, title: "E: Operational Hold", detail: "Train E halted at Crossover 04 signal", highlight: "caution" },
    { step: 2, title: "R: Junction Wait", detail: "R reaches blocked junction; waits 4 min", highlight: "conflict" },
    { step: 3, title: "T: Slot Lost", detail: "Route reservation shifted by 6 min", highlight: "conflict" },
    { step: 4, title: "ST: Displaced", detail: "Downstream timetable shifted by 5 min", highlight: "conflict" },
    { step: 5, title: "2 Services Re-seq.", detail: "Lower-priority trains re-sequenced", highlight: "conflict" },
    { step: 6, title: "Recovery: +7 min", detail: "Total additional network recovery", highlight: "conflict" },
  ],
  simulationSteps: [
    { id: 0, label: "Conflict Alert", desc: "Train E +2 min deviation detected near Crossover 04." },
    { id: 1, label: "Reactive STOP", desc: "Controller issues STOP to Train E to secure the junction immediately." },
    { id: 2, label: "Backward Wave", desc: "Train R reaches blocked junction — forced to wait 4 minutes." },
    { id: 3, label: "Forward Lock", desc: "Train T misses reserved crossing slot; route shifted +6 min. ST inherits +5 min downstream." },
    { id: 4, label: "Cascade Peak", desc: "6 services affected. Total simulated network delay: 24 minutes. Junction conflicts: 4." },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// PROPOSED APPROACH — Network-Aware Simulation
// ─────────────────────────────────────────────────────────────────────────────

export const PROPOSED_APPROACH = {
  name: "Our Approach",
  shortTag: "Network-Aware Simulation",
  headline: "Network-aware dispatch: Hold / Slow R",
  decision: "Hold / Slow R before Crossover 04",
  summary:
    "Instead of reacting only to Train E, simulate the complete domino effect across trains, route reservations, platform occupancy, and Crossover 04 before acting.",
  operationalCost: {
    totalDelayMinutes: 16,
    affectedServices: 4,
    junctionConflicts: 1,
    networkRecoveryMinutes: 3,
    delayReductionPercent: "33%",
    label: "Demo / example operational values",
  },
  perTrainCost: [
    {
      trainId: "E",
      situation: "Operational hold at Crossover 04",
      decisionEffect: "Handled without second train in conflict zone",
      delayMinutes: 2,
      platformConsequence: "Crossover occupied: 2 min only",
    },
    {
      trainId: "R",
      situation: "Controlled hold before junction",
      decisionEffect: "Held at safe approach point (5 min)",
      delayMinutes: 5,
      platformConsequence: "Avoided entering conflict zone",
    },
    {
      trainId: "T",
      situation: "Route reservation protected",
      decisionEffect: "Crossing slot maintained with minor shift",
      delayMinutes: 4,
      platformConsequence: "Residual crossing delay: 4 min",
    },
    {
      trainId: "ST",
      situation: "Second-hop impact reduced",
      decisionEffect: "Downstream displacement minimised",
      delayMinutes: 2,
      platformConsequence: "Residual platform delay: 2 min",
    },
  ],
  reasoningSteps: [
    "Detect Train E conflict at Crossover 04",
    "Map direct dependencies: R behind, T ahead, and platform / loop-line occupancy",
    "Evaluate controlled holding capacity before the junction",
    "Simulate both decisions across the 60-minute prediction window",
    "Select Hold / Slow R because it protects future route reservations and produces the lowest total delay",
  ],
  dominoNote:
    "The proposed system calculates how one decision propagates across connected trains, platforms, route reservations, and junction crossings before dispatching the action.",
  stoppingRule: {
    title: "Controlled Stopping Rule",
    points: [
      "Rolling 60-minute prediction window",
      "Direct route dependencies + up to 2 propagation hops",
      "Minimum material-delay threshold (< 0.5 min pruned)",
      "Recalculation after each dispatch event",
    ],
    note: "The system does not recursively simulate every train forever.",
  },
  recommendedAction: "Option B — Hold / Slow Train R",
  impactWindow: {
    pastBehind: {
      title: "PAST / BEHIND",
      subtitle: "Train R & Inflow Movements",
      items: [
        "Train R headway tracking on UP MAIN",
        "Prior junction block clearance",
        "Upstream loop-line occupancy",
        "Approaching regional traffic",
      ],
    },
    current: {
      title: "CURRENT",
      subtitle: "Train E Incident Zone",
      items: [
        "Train E operational issue (+2 min)",
        "Crossover 04 occupancy (KM 122.4)",
        "Interlocking signal switch latency",
      ],
    },
    futureAhead: {
      title: "FUTURE / AHEAD",
      subtitle: "Downstream T, ST & Corridors",
      items: [
        "Train T crossover path allocation",
        "Shuttle ST loop exit slot (KM 128)",
        "Downstream timetable & platform margins",
        "2-hop secondary propagation window",
      ],
    },
  },
  candidateActions: [
    {
      id: "opt-A",
      title: "Option A",
      label: "Stop Train E",
      predictedDelayMinutes: 24,
      isRecommended: false,
      summary: "Immediate resolution, larger cascade",
      detail:
        "Halt E before crossing. Eliminates instant junction hazard but traps R behind and creates downstream route reservation conflict for T and ST.",
      affectedServices: 6,
      junctionConflicts: 4,
      networkPenalty: "High cascade propagation",
    },
    {
      id: "opt-B",
      title: "Option B — Recommended",
      label: "Hold / Slow Train R",
      predictedDelayMinutes: 16,
      isRecommended: true,
      summary: "Absorbs delay behind conflict, protects future route reservations",
      detail:
        "Instruct Train R to reduce speed to 30 km/h upstream. Train E clears Crossover 04 smoothly, protecting T's reserved crossing slot and ST's loop exit.",
      affectedServices: 4,
      junctionConflicts: 1,
      networkPenalty: "Controlled buffer absorption",
    },
  ],
  simulationSteps: [
    { id: 0, label: "Map Dependencies", desc: "Constructing active dependency graph around Train E at Crossover 04." },
    { id: 1, label: "Analyse Behind / Current / Ahead", desc: "Simulating Past / Current / Future impacts across 60-min prediction window." },
    { id: 2, label: "Simulate Option A", desc: "Option A (Stop E) predicts: 24 min total network delay." },
    { id: 3, label: "Simulate Option B", desc: "Option B (Hold/Slow R) predicts: 16 min total network delay." },
    { id: 4, label: "Select Minimum Impact", desc: "Option B selected — 16 min total simulated delay (−33% vs Option A)." },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// EVENT FEED DATA
// ─────────────────────────────────────────────────────────────────────────────

export const EVENT_FEED_EXISTING = [
  {
    time: "15:00",
    trainId: "E",
    event: "Operational hold detected at Crossover 04",
    consequence: "+2 min schedule deviation",
    networkConsequence: "Crossover 04 enters occupied state",
  },
  {
    time: "15:00",
    trainId: "SYS",
    event: "Traditional controller issues STOP to Train E",
    consequence: "E halted at signal SIG-41",
    networkConsequence: "Crossover 04 blocked; signal SIG-41 set RED",
  },
  {
    time: "15:01",
    trainId: "R",
    event: "Reaches blocked Crossover 04 junction",
    consequence: "Forced to wait 4 minutes near junction",
    networkConsequence: "Following-train waiting time: 4 min",
  },
  {
    time: "15:03",
    trainId: "T",
    event: "Reserved crossover time slot missed",
    consequence: "Route reservation conflict; shifted +6 min",
    networkConsequence: "Junction/crossover blocking time: 4 min additional",
  },
  {
    time: "15:06",
    trainId: "ST",
    event: "Downstream timetable and platform arrival shifted",
    consequence: "Platform occupancy delay: +3 min",
    networkConsequence: "Downstream timetable displacement: 5 min",
  },
  {
    time: "15:08",
    trainId: "NET",
    event: "Two additional services re-sequenced",
    consequence: "Minor platform reordering required",
    networkConsequence: "Number of affected services: 6",
  },
  {
    time: "15:10",
    trainId: "NET",
    event: "Cascade resolved — network recovery begins",
    consequence: "Recovery underway",
    networkConsequence: "Total network delay: 24 min · Recovery: 7 min",
  },
];

export const EVENT_FEED_PROPOSED = [
  {
    time: "15:00",
    trainId: "E",
    event: "Operational hold detected at Crossover 04",
    consequence: "+2 min schedule deviation",
    networkConsequence: "Crossover 04 enters occupied state",
  },
  {
    time: "15:00",
    trainId: "SYS",
    event: "Maps dependencies: R behind, E current, T/ST ahead",
    consequence: "Dependency graph constructed",
    networkConsequence: "60-min prediction window opened",
  },
  {
    time: "15:00",
    trainId: "SYS",
    event: "Evaluates holding capacity before junction for Train R",
    consequence: "Safe approach point identified at KM 116",
    networkConsequence: "Route reservation for T assessed: protected",
  },
  {
    time: "15:01",
    trainId: "SIM",
    event: "Option A simulated — Stop E",
    consequence: "Predicts 24 min total network delay",
    networkConsequence: "6 services affected, 4 junction conflicts",
  },
  {
    time: "15:02",
    trainId: "SIM",
    event: "Option B simulated — Hold / Slow R",
    consequence: "Predicts 16 min total network delay",
    networkConsequence: "4 services affected, 1 junction conflict",
  },
  {
    time: "15:03",
    trainId: "SYS",
    event: "Option B selected — lowest overall network delay",
    consequence: "R instructed: reduce speed to 30 km/h",
    networkConsequence: "R held at safe approach point before junction",
  },
  {
    time: "15:05",
    trainId: "T",
    event: "Future route reservation at Crossover 04 protected",
    consequence: "Crossing slot maintained with minor residual shift",
    networkConsequence: "Residual delay: 4 min (vs 6 min in Option A)",
  },
  {
    time: "15:07",
    trainId: "NET",
    event: "Optimised resolution complete",
    consequence: "Minor resequencing only",
    networkConsequence: "Total network delay: 16 min · Recovery: 3 min",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TRAIN INSPECTOR DATA
// ─────────────────────────────────────────────────────────────────────────────

export const TRAIN_INSPECTOR_DATA = {
  E: {
    traditionalOutcome:
      "Train E is halted at Crossover 04. The crossover remains occupied for 2 minutes. This blocks Route 4A and triggers a cascade to R, T, and ST.",
    proposedOutcome:
      "Train E is managed without adding a second train to the conflict zone. R is held upstream, allowing E to clear the crossover without compounding the lock.",
  },
  R: {
    traditionalOutcome:
      "R reaches a blocked Crossover 04 and waits 4 minutes near the junction. Its platform entry is delayed by a further 3 minutes.",
    proposedOutcome:
      "R is slowed or held at a safe approach point (KM 116) for 5 minutes. This avoids entering the conflict zone entirely and protects T's future route reservation.",
  },
  T: {
    traditionalOutcome:
      "T misses its reserved Crossover 04 slot. The route reservation is shifted by 6 minutes and the junction crossing is delayed by 4 minutes.",
    proposedOutcome:
      "T's route reservation is protected. A residual delay of 4 minutes remains due to E's hold, but the crossing slot is not lost.",
  },
  ST: {
    traditionalOutcome:
      "ST inherits a downstream timetable displacement of 5 minutes. Platform arrival is affected by 3 minutes as a result of T's shifted crossing.",
    proposedOutcome:
      "ST's second-hop impact is reduced. Residual delay is 2 minutes — less than half of the traditional outcome.",
  },
  P12: {
    traditionalOutcome:
      "P12 is re-sequenced due to platform occupancy changes caused by the cascade. Minor delay of 4 minutes on Down Main.",
    proposedOutcome:
      "P12 experiences negligible impact. Minor platform reordering only; no cascade propagation reaches this service.",
  },
  G08: {
    traditionalOutcome:
      "G08 is on the Freight Line and is not directly affected by the incident. No delay.",
    proposedOutcome:
      "G08 is on the Freight Line and remains unaffected. No delay.",
  },
  X4: {
    traditionalOutcome:
      "X4 is on the outer Loop Line and is not within the 2-hop propagation window. No delay.",
    proposedOutcome:
      "X4 is outside the prediction scope. No action required.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// SIMULATION BOUNDARIES
// ─────────────────────────────────────────────────────────────────────────────

export const SIMULATION_BOUNDARIES = [
  {
    id: "horizon",
    title: "1. Rolling Prediction Horizon",
    rule: "60-minute evaluation window",
    explanation:
      "Analyses only the next 60 minutes from the decision point, capturing meaningful cascades without unbounded foresight.",
    tooltip: "The system looks 60 minutes ahead from the moment a conflict is detected — not the entire timetable.",
  },
  {
    id: "hops",
    title: "2. Network Scope Limitation",
    rule: "Direct dependencies + 2 propagation hops max",
    explanation:
      "Evaluates immediate movements (E → T → ST), but caps propagation recursion at 2 hops to prevent combinatorial explosion.",
    tooltip: "Propagation hop: one step of delay transfer from one train to another through a shared resource.",
  },
  {
    id: "threshold",
    title: "3. Material-Impact Threshold",
    rule: "Minimum delay threshold: 0.5 minutes",
    explanation:
      "Negligible sub-minute ripple effects (< 0.5 min) are pruned from simulation branches to preserve deterministic clarity.",
    tooltip: "Only delays above 0.5 minutes are counted — very small ripple effects are ignored.",
  },
  {
    id: "recalc",
    title: "4. Event-Driven Recalculation",
    rule: "Continuous rolling re-evaluation",
    explanation:
      "The system evaluates a controlled decision window, then recalculates as conditions change — not every future train forever.",
    tooltip: "After each dispatch event, the system recalculates from the new state rather than following a fixed prediction tree.",
  },
];
