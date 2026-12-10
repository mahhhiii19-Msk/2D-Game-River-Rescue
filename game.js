/* =========================================================
   RIVER RESCUE - Phase 1: Project Setup & Core Structure
   Logical Canvas Resolution: 1280 x 720
   ========================================================= */

// ---------------------------------------------------------
// 1. CONSTANTS & CONFIGURATION
// ---------------------------------------------------------
const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

// Phase 10: Terrain types with elevation & gravity flow multipliers
const TERRAIN_TYPES = {
  elevated: {
    label: "Elevated",
    tag: "HIGH ▲",
    elevation: 3,
    speedMultiplier: 0.78,
    fillColor: "rgba(217, 119, 6, 0.22)",
    badgeColor: "#fbbf24",
  },
  slope: {
    label: "Downhill Slope",
    tag: "SLOPE ↘",
    elevation: 2,
    speedMultiplier: 1.5,
    fillColor: "rgba(56, 189, 248, 0.2)",
    badgeColor: "#38bdf8",
  },
  flat: {
    label: "Flat Valley",
    tag: "FLAT →",
    elevation: 1,
    speedMultiplier: 1.0,
    fillColor: "rgba(74, 222, 128, 0.16)",
    badgeColor: "#86efac",
  },
  low: {
    label: "Lowland Basin",
    tag: "LOW ▼",
    elevation: 0,
    speedMultiplier: 1.2,
    fillColor: "rgba(14, 165, 233, 0.22)",
    badgeColor: "#7dd3fc",
  },
};

// Phase 14: Environmental & seasonal conditions
const WEATHER_CONDITIONS = {
  clear: {
    id: "clear",
    label: "Spring Breeze",
    icon: "🌤️",
    flowMultiplier: 1.0,
    drainMultiplier: 1.0,
    effectNote: "Steady Flow",
    badgeColor: "#86efac",
    message: "Weather Shift: Spring Breeze 🌤️ — Steady river flow.",
  },
  rainfall: {
    id: "rainfall",
    label: "Heavy Rainfall",
    icon: "🌧️",
    flowMultiplier: 1.35,
    drainMultiplier: -0.65, // Negative drain = gentle Water Reserve refill!
    effectNote: "+Water & 1.35x Flow",
    badgeColor: "#38bdf8",
    message: "Weather Shift: Heavy Rainfall 🌧️ — Water Reserve refilling!",
  },
  dry_weather: {
    id: "dry_weather",
    label: "Dry Heatwave",
    icon: "☀️",
    flowMultiplier: 0.85,
    drainMultiplier: 1.55,
    effectNote: "High Evaporation",
    badgeColor: "#fbbf24",
    message: "Weather Shift: Dry Heatwave ☀️ — Higher water evaporation!",
  },
  high_water: {
    id: "high_water",
    label: "High Water Surge",
    icon: "🌊",
    flowMultiplier: 1.5,
    drainMultiplier: 0.9,
    effectNote: "1.5x Surge Flow",
    badgeColor: "#7dd3fc",
    message: "Weather Shift: High Water Surge 🌊 — Strong river current!",
  },
};

// Prepared structure for 5 levels (to be expanded in future phases)
const LEVELS = [
  {
    id: 1,
    name: "Whispering Spring",
    source: { x: 150, y: 390, radius: 58 },
    destination: { x: 1120, y: 455, radius: 74 },
    // Phase 4 & 7: Gameplay obstacles placed along the river path (t = 0..1)
    obstacles: [
      {
        id: "obs-rock-1",
        type: "rock",
        label: "River Rock",
        t: 0.27,
        radius: 34,
        points: 100,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Stone Pressure Switch unlocked!",
      },
      {
        id: "obs-log-1",
        type: "log",
        label: "Fallen Log",
        t: 0.54,
        radius: 36,
        points: 150,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Water Gate Switch unlocked!",
      },
      {
        id: "obs-mud-1",
        type: "mud",
        label: "Mud Block",
        t: 0.80,
        radius: 34,
        points: 120,
        toolCost: 1,
        requiresSwitchActive: "sw-gate-1",
        unlockMessage: "Locked! Activate the Water Gate Switch first.",
      },
    ],
    // Phase 5 & 7: Environmental switches (reusable across levels)
    switches: [
      {
        id: "sw-lever-1",
        type: "wooden_lever",
        label: "Wooden Lever",
        x: 345,
        y: 290,
        radius: 28,
        energyCost: 15,
        connectedSection: "channel",
        requiresObstacleCleared: null,
        activeMessage: "Wooden Lever Activated: Small Water Channel Opened!",
        inactiveMessage: "Wooden Lever Deactivated: Small Water Channel Closed.",
      },
      {
        id: "sw-stone-1",
        type: "stone_pressure",
        label: "Stone Pressure Switch",
        x: 640,
        y: 525,
        radius: 28,
        energyCost: 20,
        connectedSection: "secondary_route",
        requiresObstacleCleared: "obs-rock-1",
        lockMessage: "Locked! Clear the River Rock first.",
        activeMessage: "Stone Switch Activated: Secondary Water Route Flowing!",
        inactiveMessage: "Stone Switch Deactivated: Secondary Water Route Paused.",
      },
      {
        id: "sw-gate-1",
        type: "water_gate",
        label: "Water Gate Switch",
        x: 910,
        y: 350,
        radius: 28,
        energyCost: 25,
        connectedSection: "river_gate",
        requiresObstacleCleared: "obs-log-1",
        lockMessage: "Locked! Clear the Fallen Log first.",
        activeMessage: "Water Gate Opened! Mud Block is now accessible!",
        inactiveMessage: "Water Gate Closed.",
      },
    ],
    // Phase 6: Configurable starting resources
    resources: { energy: 60, tools: 4, waterReserve: 100 },
    // Phase 10: Terrain elevation zones along the river
    terrainZones: [
      { type: "elevated", startT: 0.0, endT: 0.25 },
      { type: "slope", startT: 0.25, endT: 0.55 },
      { type: "flat", startT: 0.55, endT: 0.80 },
      { type: "low", startT: 0.80, endT: 1.0 },
    ],
    // Phase 11: Ecosystem targets along river sections
    ecosystemTargets: [
      {
        id: "eco-1-pond",
        name: "Meadow Pond",
        type: "dry_pond",
        x: 495,
        y: 278,
        radius: 34,
        points: 100,
        triggerSection: "channel",
      },
      {
        id: "eco-1-grove",
        name: "Wildflower Grove",
        type: "flower_grove",
        x: 785,
        y: 452,
        radius: 34,
        points: 100,
        triggerSection: "secondary_route",
      },
    ],
  },
  {
    id: 2,
    name: "Mossy Bend",
    theme: "mossy",
    source: { x: 140, y: 310, radius: 58 },
    destination: { x: 1125, y: 500, radius: 74 },
    curveOffsets: { cp1X: 455, cp1Y: 475, cp2X: 790, cp2Y: 255 },
    obstacles: [
      {
        id: "obs-2-rock",
        type: "rock",
        label: "Mossy Boulder",
        t: 0.22,
        radius: 34,
        points: 120,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Mossy Lever & Stone Switch unlocked!",
      },
      {
        id: "obs-2-log",
        type: "log",
        label: "Heavy Timber",
        t: 0.50,
        radius: 36,
        points: 160,
        toolCost: 1,
        requiresSwitchActive: "sw-2-lever",
        unlockMessage: "Locked! Activate the Mossy Lever first.",
        unlocksHint: "Bend Gate Switch unlocked!",
      },
      {
        id: "obs-2-mud",
        type: "mud",
        label: "Canyon Mudslide",
        t: 0.78,
        radius: 35,
        points: 180,
        toolCost: 1,
        requiresSwitchActive: "sw-2-gate",
        unlockMessage: "Locked! Activate the Bend Gate Switch first.",
      },
    ],
    switches: [
      {
        id: "sw-2-lever",
        type: "wooden_lever",
        label: "Mossy Lever",
        x: 390,
        y: 265,
        radius: 28,
        energyCost: 20,
        connectedSection: "mossy_channel",
        requiresObstacleCleared: "obs-2-rock",
        lockMessage: "Locked! Clear the Mossy Boulder first.",
        activeMessage: "Mossy Lever Activated: Heavy Timber is now accessible!",
        inactiveMessage: "Mossy Lever Deactivated.",
      },
      {
        id: "sw-2-stone",
        type: "stone_pressure",
        label: "Canyon Stone Switch",
        x: 560,
        y: 545,
        radius: 28,
        energyCost: 15,
        connectedSection: "canyon_bypass",
        requiresObstacleCleared: "obs-2-rock",
        lockMessage: "Locked! Clear the Mossy Boulder first.",
        activeMessage: "Canyon Bypass Flowing! (Watch your Energy!)",
        inactiveMessage: "Canyon Bypass Paused.",
      },
      {
        id: "sw-2-gate",
        type: "water_gate",
        label: "Bend Gate Switch",
        x: 870,
        y: 345,
        radius: 28,
        energyCost: 25,
        connectedSection: "bend_gate",
        requiresObstacleCleared: "obs-2-log",
        lockMessage: "Locked! Clear the Heavy Timber first.",
        activeMessage: "Bend Gate Opened! Canyon Mudslide is now accessible!",
        inactiveMessage: "Bend Gate Closed.",
      },
    ],
    resources: { energy: 50, tools: 3, waterReserve: 95 },
    terrainZones: [
      { type: "elevated", startT: 0.0, endT: 0.22 },
      { type: "slope", startT: 0.22, endT: 0.58 },
      { type: "flat", startT: 0.58, endT: 0.82 },
      { type: "low", startT: 0.82, endT: 1.0 },
    ],
    ecosystemTargets: [
      {
        id: "eco-2-moss",
        name: "Mossy Sanctuary",
        type: "forest_patch",
        x: 550,
        y: 295,
        radius: 34,
        points: 120,
        triggerSection: "mossy_channel",
      },
      {
        id: "eco-2-pool",
        name: "Canyon Oasis",
        type: "dry_pond",
        x: 745,
        y: 455,
        radius: 34,
        points: 120,
        triggerSection: "canyon_bypass",
      },
    ],
  },
  {
    id: 3,
    name: "Boulder Gorge",
    theme: "gorge",
    hasBranches: true,
    source: { x: 145, y: 415, radius: 58 },
    fork: { x: 425, y: 415 },
    destination: { x: 1120, y: 375, radius: 74 },
    branches: [
      {
        id: "north",
        name: "North Ridge",
        labelPos: { x: 700, y: 205 },
        curve: {
          p0: { x: 425, y: 415 },
          p1: { x: 560, y: 210 },
          p2: { x: 860, y: 210 },
          p3: { x: 1070, y: 375 },
        },
      },
      {
        id: "south",
        name: "South Canyon",
        labelPos: { x: 700, y: 585 },
        curve: {
          p0: { x: 425, y: 415 },
          p1: { x: 560, y: 580 },
          p2: { x: 870, y: 555 },
          p3: { x: 1070, y: 375 },
        },
      },
    ],
    obstacles: [
      {
        id: "obs-3-n1",
        type: "rock",
        label: "North Boulder",
        branchId: "north",
        t: 0.34,
        radius: 33,
        points: 130,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "North Sluice Switch unlocked!",
      },
      {
        id: "obs-3-n2",
        type: "mud",
        label: "Ridge Mudslide",
        branchId: "north",
        t: 0.72,
        radius: 34,
        points: 170,
        toolCost: 1,
        requiresSwitchActive: "sw-3-north",
        unlockMessage: "Locked! Activate the North Sluice Switch first.",
      },
      {
        id: "obs-3-s1",
        type: "log",
        label: "Canyon Timber",
        branchId: "south",
        t: 0.36,
        radius: 35,
        points: 140,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "South Gate Switch unlocked!",
      },
      {
        id: "obs-3-s2",
        type: "rock",
        label: "Canyon Rock",
        branchId: "south",
        t: 0.74,
        radius: 33,
        points: 160,
        toolCost: 1,
        requiresSwitchActive: "sw-3-south",
        unlockMessage: "Locked! Activate the South Gate Switch first.",
      },
    ],
    switches: [
      {
        id: "sw-3-north",
        type: "water_gate",
        label: "North Sluice Switch",
        x: 745,
        y: 285,
        radius: 27,
        energyCost: 20,
        connectedSection: "north_sluice",
        requiresObstacleCleared: "obs-3-n1",
        lockMessage: "Locked! Clear the North Boulder first.",
        activeMessage: "North Sluice Opened! Ridge Mudslide is now accessible!",
        inactiveMessage: "North Sluice Closed.",
      },
      {
        id: "sw-3-south",
        type: "stone_pressure",
        label: "South Gate Switch",
        x: 745,
        y: 490,
        radius: 27,
        energyCost: 15,
        connectedSection: "south_gate",
        requiresObstacleCleared: "obs-3-s1",
        lockMessage: "Locked! Clear the Canyon Timber first.",
        activeMessage: "South Gate Opened! Canyon Rock is now accessible!",
        inactiveMessage: "South Gate Closed.",
      },
    ],
    resources: { energy: 45, tools: 4, waterReserve: 100 },
    requireAllTargets: true,
    terrainZones: [
      { type: "elevated", branchId: "north", startT: 0.15, endT: 0.55 },
      { type: "slope", branchId: "north", startT: 0.55, endT: 1.0 },
      { type: "slope", branchId: "south", startT: 0.05, endT: 0.65 },
      { type: "low", branchId: "south", startT: 0.65, endT: 1.0 },
    ],
    ecosystemTargets: [
      {
        id: "eco-3-forest",
        name: "Forest Vegetation",
        type: "forest_patch",
        x: 740,
        y: 205,
        radius: 32,
        points: 140,
        triggerBranch: "north",
        triggerT: 0.52,
      },
      {
        id: "eco-3-agri",
        name: "Agricultural Land",
        type: "agriculture",
        x: 935,
        y: 250,
        radius: 32,
        points: 140,
        triggerBranch: "north",
        triggerT: 0.86,
      },
      {
        id: "eco-3-fish",
        name: "Fish Habitat",
        type: "fish_habitat",
        x: 740,
        y: 565,
        radius: 32,
        points: 140,
        triggerBranch: "south",
        triggerT: 0.52,
      },
      {
        id: "eco-3-wetland",
        name: "Wetland Area",
        type: "wetland",
        x: 940,
        y: 505,
        radius: 32,
        points: 140,
        triggerBranch: "south",
        triggerT: 0.86,
      },
    ],
  },
  {
    id: 4,
    name: "Fallen Timber",
    theme: "mossy",
    hasBranches: true,
    requireAllTargets: true,
    source: { x: 145, y: 365, radius: 58 },
    fork: { x: 430, y: 390 },
    destination: { x: 1120, y: 425, radius: 74 },
    branches: [
      {
        id: "north",
        name: "North Timber Run",
        labelPos: { x: 705, y: 205 },
        curve: {
          p0: { x: 430, y: 390 },
          p1: { x: 565, y: 200 },
          p2: { x: 865, y: 215 },
          p3: { x: 1070, y: 425 },
        },
      },
      {
        id: "south",
        name: "South Valley Run",
        labelPos: { x: 705, y: 585 },
        curve: {
          p0: { x: 430, y: 390 },
          p1: { x: 565, y: 575 },
          p2: { x: 870, y: 565 },
          p3: { x: 1070, y: 425 },
        },
      },
    ],
    obstacles: [
      // Trunk obstacle blocking BOTH downstream branches
      {
        id: "obs-4-trunk",
        type: "boulder_cluster",
        label: "Twin Boulders",
        isTrunk: true,
        t: 0.56,
        radius: 36,
        points: 150,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Both downstream branches are now reachable!",
      },
      // North branch: 2 obstacles (second requires switch)
      {
        id: "obs-4-n1",
        type: "log",
        label: "Fallen Pine",
        branchId: "north",
        t: 0.28,
        radius: 35,
        points: 140,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Timber Sluice Switch unlocked!",
      },
      {
        id: "obs-4-n2",
        type: "beaver_dam",
        label: "Beaver Dam",
        branchId: "north",
        t: 0.70,
        radius: 37,
        points: 200,
        toolCost: 1,
        requiresSwitchActive: "sw-4-north",
        unlockMessage: "Locked! Activate Timber Sluice Switch first.",
      },
      // South branch: 2 obstacles (second requires switch)
      {
        id: "obs-4-s1",
        type: "rock",
        label: "Gorge Rock",
        branchId: "south",
        t: 0.30,
        radius: 33,
        points: 140,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Valley Valve Switch unlocked!",
      },
      {
        id: "obs-4-s2",
        type: "mud",
        label: "Silt Barrier",
        branchId: "south",
        t: 0.72,
        radius: 34,
        points: 180,
        toolCost: 1,
        requiresSwitchActive: "sw-4-south",
        unlockMessage: "Locked! Activate Valley Valve Switch first.",
      },
    ],
    switches: [
      {
        id: "sw-4-north",
        type: "wooden_lever",
        label: "Timber Sluice",
        x: 735,
        y: 285,
        radius: 27,
        energyCost: 20,
        connectedSection: "north_sluice",
        requiresObstacleCleared: "obs-4-n1",
        lockMessage: "Locked! Clear the Fallen Pine first.",
        activeMessage: "Timber Sluice Opened! Beaver Dam can now be cleared!",
        inactiveMessage: "Timber Sluice Closed.",
      },
      {
        id: "sw-4-south",
        type: "water_gate",
        label: "Valley Valve",
        x: 735,
        y: 495,
        radius: 27,
        energyCost: 15,
        connectedSection: "south_gate",
        requiresObstacleCleared: "obs-4-s1",
        lockMessage: "Locked! Clear the Gorge Rock first.",
        activeMessage: "Valley Valve Opened! Silt Barrier is now accessible!",
        inactiveMessage: "Valley Valve Closed.",
      },
    ],
    resources: { energy: 45, tools: 5, waterReserve: 100 },
    terrainZones: [
      { type: "slope", branchId: "north", startT: 0.15, endT: 0.60 },
      { type: "flat", branchId: "north", startT: 0.60, endT: 1.0 },
      { type: "elevated", branchId: "south", startT: 0.15, endT: 0.55 },
      { type: "low", branchId: "south", startT: 0.55, endT: 1.0 },
    ],
    ecosystemTargets: [
      {
        id: "eco-4-forest",
        name: "Timberland Forest",
        type: "forest_patch",
        x: 745,
        y: 200,
        radius: 31,
        points: 150,
        triggerBranch: "north",
        triggerT: 0.48,
      },
      {
        id: "eco-4-agri",
        name: "Valley Farmland",
        type: "agriculture",
        x: 935,
        y: 265,
        radius: 31,
        points: 150,
        triggerBranch: "north",
        triggerT: 0.86,
      },
      {
        id: "eco-4-fish",
        name: "Fish Habitat",
        type: "fish_habitat",
        x: 745,
        y: 565,
        radius: 31,
        points: 150,
        triggerBranch: "south",
        triggerT: 0.48,
      },
      {
        id: "eco-4-wetland",
        name: "Beaver Wetland",
        type: "wetland",
        x: 935,
        y: 525,
        radius: 31,
        points: 150,
        triggerBranch: "south",
        triggerT: 0.86,
      },
    ],
  },
  {
    id: 5,
    name: "Heart of the Valley",
    theme: "gorge",
    hasBranches: true,
    isFinalCircuit: true,
    isMultiStage: true,
    requireAllTargets: true,
    source: { x: 145, y: 400, radius: 58 },
    fork: { x: 425, y: 400 },
    destination: { x: 1120, y: 410, radius: 74 },
    branches: [
      {
        id: "north",
        name: "North Heartland",
        labelPos: { x: 705, y: 190 },
        curve: {
          p0: { x: 425, y: 400 },
          p1: { x: 560, y: 195 },
          p2: { x: 865, y: 205 },
          p3: { x: 1070, y: 410 },
        },
      },
      {
        id: "central",
        name: "Central Spillway",
        labelPos: { x: 705, y: 395 },
        curve: {
          p0: { x: 425, y: 400 },
          p1: { x: 600, y: 390 },
          p2: { x: 850, y: 415 },
          p3: { x: 1070, y: 410 },
        },
      },
      {
        id: "south",
        name: "South Springway",
        labelPos: { x: 705, y: 595 },
        curve: {
          p0: { x: 425, y: 400 },
          p1: { x: 560, y: 585 },
          p2: { x: 870, y: 575 },
          p3: { x: 1070, y: 410 },
        },
      },
    ],
    obstacles: [],
    switches: [],
    resources: { energy: 70, tools: 8, waterReserve: 100 },
    terrainZones: [],
    ecosystemTargets: [],
  },
];

// Phase 18: 3-Stage Final Challenge definitions for Level 5 ("Heart of the Valley")
const FINAL_STAGES = [
  {
    stageNumber: 1,
    name: "Upper Headwaters",
    objective: "Clear the Heavy Barrier and restore North Heartland's Forest & Farmland.",
    weatherCycle: ["clear", "rainfall", "clear"],
    obstacles: [
      {
        id: "obs-5-trunk",
        type: "boulder_cluster",
        label: "Heavy Barrier",
        isTrunk: true,
        t: 0.55,
        radius: 37,
        points: 200,
        toolCost: 2,
        requiresSwitchActive: null,
        unlocksHint: "North Heartland is open!",
      },
      {
        id: "obs-5-n1",
        type: "log",
        label: "Ancient Timber",
        branchId: "north",
        t: 0.28,
        radius: 35,
        points: 150,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Heart Sluice unlocked!",
      },
      {
        id: "obs-5-n2",
        type: "beaver_dam",
        label: "Grand Beaver Dam",
        branchId: "north",
        t: 0.72,
        radius: 37,
        points: 220,
        toolCost: 1,
        requiresSwitchActive: "sw-5-north",
        unlockMessage: "Locked! Activate Heart Sluice first.",
      },
    ],
    switches: [
      {
        id: "sw-5-north",
        type: "water_gate",
        label: "Heart Sluice",
        x: 740,
        y: 280,
        radius: 27,
        energyCost: 20,
        connectedSection: "north_sluice",
        requiresObstacleCleared: "obs-5-n1",
        lockMessage: "Locked! Clear Ancient Timber first.",
        activeMessage: "Heart Sluice Opened! Grand Beaver Dam is now accessible!",
        inactiveMessage: "Heart Sluice Closed.",
      },
    ],
    terrainZones: [
      { type: "elevated", branchId: "north", startT: 0.15, endT: 0.55 },
      { type: "slope", branchId: "north", startT: 0.55, endT: 1.0 },
    ],
    ecosystemTargets: [
      {
        id: "eco-5-forest",
        name: "Heartland Forest",
        type: "forest_patch",
        x: 840,
        y: 225,
        radius: 30,
        points: 160,
        triggerBranch: "north",
        triggerT: 0.52,
      },
      {
        id: "eco-5-agri",
        name: "Valley Farmland",
        type: "agriculture",
        x: 960,
        y: 295,
        radius: 30,
        points: 160,
        triggerBranch: "north",
        triggerT: 0.86,
      },
    ],
  },
  {
    stageNumber: 2,
    name: "Mid-Valley Spillway",
    objective: "Route water through Central Spillway & South Springway to restore Trout Habitat & Wetland.",
    weatherCycle: ["dry_weather", "rainfall", "clear"],
    obstacles: [
      {
        id: "obs-5-c1",
        type: "log",
        label: "Central Logjam",
        branchId: "central",
        t: 0.42,
        radius: 34,
        points: 160,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Central Spillway is open!",
      },
      {
        id: "obs-5-s1",
        type: "rock",
        label: "Valley Stone",
        branchId: "south",
        t: 0.34,
        radius: 34,
        points: 150,
        toolCost: 1,
        requiresSwitchActive: null,
        unlocksHint: "Spring Refill Valve unlocked!",
      },
    ],
    switches: [
      {
        id: "sw-5-south",
        type: "stone_pressure",
        label: "Spring Refill Valve",
        x: 740,
        y: 505,
        radius: 27,
        energyCost: 15,
        waterBoost: 25,
        connectedSection: "south_gate",
        requiresObstacleCleared: "obs-5-s1",
        lockMessage: "Locked! Clear Valley Stone first.",
        activeMessage: "Spring Valve Activated! +25% Water Reserve added!",
        inactiveMessage: "Spring Valve Closed.",
      },
    ],
    terrainZones: [
      { type: "flat", branchId: "central", startT: 0.15, endT: 0.85 },
      { type: "slope", branchId: "south", startT: 0.10, endT: 0.60 },
      { type: "low", branchId: "south", startT: 0.60, endT: 1.0 },
    ],
    ecosystemTargets: [
      {
        id: "eco-5-fish",
        name: "Trout Habitat",
        type: "fish_habitat",
        x: 890,
        y: 410,
        radius: 30,
        points: 160,
        triggerBranch: "central",
        triggerT: 0.72,
      },
      {
        id: "eco-5-wetland",
        name: "Heartland Wetland",
        type: "wetland",
        x: 935,
        y: 530,
        radius: 30,
        points: 160,
        triggerBranch: "south",
        triggerT: 0.84,
      },
    ],
  },
  {
    stageNumber: 3,
    name: "Grand Confluence",
    objective: "Complete the final circuit across North & South branches to save the entire valley!",
    weatherCycle: ["dry_weather", "high_water", "rainfall"],
    obstacles: [
      {
        id: "obs-5-s3-n",
        type: "beaver_dam",
        label: "Final Timber Jam",
        branchId: "north",
        t: 0.62,
        radius: 36,
        points: 200,
        toolCost: 1,
        requiresSwitchActive: "sw-5-s3-gate",
        unlockMessage: "Locked! Activate Confluence Gate first.",
      },
      {
        id: "obs-5-s3-s",
        type: "mud",
        label: "Confluence Silt",
        branchId: "south",
        t: 0.55,
        radius: 35,
        points: 180,
        toolCost: 1,
        requiresSwitchActive: null,
      },
    ],
    switches: [
      {
        id: "sw-5-s3-gate",
        type: "water_gate",
        label: "Confluence Gate",
        x: 740,
        y: 280,
        radius: 27,
        energyCost: 20,
        connectedSection: "north_sluice",
        requiresObstacleCleared: null,
        activeMessage: "Confluence Gate Opened! Final Timber Jam is accessible!",
        inactiveMessage: "Confluence Gate Closed.",
      },
    ],
    terrainZones: [
      { type: "slope", branchId: "north", startT: 0.2, endT: 0.85 },
      { type: "low", branchId: "south", startT: 0.2, endT: 0.85 },
    ],
    ecosystemTargets: [
      {
        id: "eco-5-s3-forest",
        name: "Forest Vegetation",
        type: "forest_patch",
        x: 840,
        y: 225,
        radius: 30,
        points: 180,
        triggerBranch: "north",
        triggerT: 0.45,
      },
      {
        id: "eco-5-s3-agri",
        name: "Agricultural Land",
        type: "agriculture",
        x: 960,
        y: 295,
        radius: 30,
        points: 180,
        triggerBranch: "north",
        triggerT: 0.85,
      },
      {
        id: "eco-5-s3-fish",
        name: "Fish Habitat",
        type: "fish_habitat",
        x: 890,
        y: 410,
        radius: 30,
        points: 180,
        triggerBranch: "central",
        triggerT: 0.72,
      },
      {
        id: "eco-5-s3-wetland",
        name: "Wetland Area",
        type: "wetland",
        x: 935,
        y: 530,
        radius: 30,
        points: 180,
        triggerBranch: "south",
        triggerT: 0.84,
      },
    ],
  },
];

// ---------------------------------------------------------
// 2. DOM ELEMENTS
// ---------------------------------------------------------
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const welcomeScreen = document.getElementById("welcome-screen");
const playBtn = document.getElementById("play-btn");
const hudElement = document.getElementById("hud");
const hudLevel = document.getElementById("hud-level");
const hudScore = document.getElementById("hud-score");
const hudTimer = document.getElementById("hud-timer");
const restartBtn = document.getElementById("restart-btn");

// Phase 6: Resource HUD elements
const hudEnergyPill = document.getElementById("hud-energy-pill");
const hudEnergyBar = document.getElementById("hud-energy-bar");
const hudEnergyText = document.getElementById("hud-energy-text");
const hudToolsPill = document.getElementById("hud-tools-pill");
const hudToolsText = document.getElementById("hud-tools-text");
const hudWaterPill = document.getElementById("hud-water-pill");
const hudWaterBar = document.getElementById("hud-water-bar");
const hudWaterText = document.getElementById("hud-water-text");

// Phase 4 & 8: Level completion / victory overlay elements
const completionScreen = document.getElementById("completion-screen");
const completionBadge = document.getElementById("completion-badge");
const completionTitle = document.getElementById("completion-title");
const completionSubtitle = document.getElementById("completion-subtitle");
const completionScore = document.getElementById("completion-score");
const victorySummary = document.getElementById("victory-summary");
const continueBtn = document.getElementById("continue-btn");
const completionRestartBtn = document.getElementById("completion-restart-btn");
const victoryLevelsBtn = document.getElementById("victory-levels-btn");
const continueNote = document.getElementById("continue-note");

// Phase 8: Level Select & Level Introduction elements
const openLevelsBtn = document.getElementById("open-levels-btn");
const levelSelectScreen = document.getElementById("level-select-screen");
const levelSelectGrid = document.getElementById("level-select-grid");
const closeLevelsBtn = document.getElementById("close-levels-btn");
const levelIntroScreen = document.getElementById("level-intro-screen");
const introBadge = document.getElementById("intro-badge");
const introTitle = document.getElementById("intro-title");
const introSubtitle = document.getElementById("intro-subtitle");
const introResources = document.getElementById("intro-resources");
const startLevelBtn = document.getElementById("start-level-btn");

// Phase 20: Sound toggle & Final Victory Screen elements
const soundToggleBtn = document.getElementById("sound-toggle-btn");
const finalVictoryScreen = document.getElementById("final-victory-screen");
const finalVictoryScore = document.getElementById("final-victory-score");
const finalVictoryDetails = document.getElementById("final-victory-details");
const playAgainBtn = document.getElementById("play-again-btn");
const mainMenuBtn = document.getElementById("main-menu-btn");

// ---------------------------------------------------------
// 3. GAME STATE
// ---------------------------------------------------------
const gameState = {
  screen: "welcome", // "welcome" | "playing"
  currentLevelIndex: 0,
  unlockedLevel: 1, // Level 2 unlocks after completing Level 1
  completedLevels: {},
  score: 0,
  elapsedTime: 0, // seconds
  lastTimestamp: 0,

  // Animation timers
  waterOffset: 0,
  cloudOffset: 0,
  ambientTime: 0,

  // Phase 3: Beginner-friendly water-flow state tracking
  water: {
    isFlowing: true, // Whether water is currently flowing
    flowProgress: 0.55, // Current progress from source (0) to destination (1)
    flowSpeed: 0.14, // Progress per second along the river path
    hasReachedDestination: false, // True once water reaches the destination
    isDestinationActivated: false, // True when the destination is activated
  },

  // Lightweight decorative butterflies (separate from gameplay obstacles)
  butterflies: [
    { baseX: 290, baseY: 490, speed: 1.4, phase: 0.0, color: "#f472b6" },
    { baseX: 520, baseY: 360, speed: 1.1, phase: 2.1, color: "#facc15" },
    { baseX: 740, baseY: 470, speed: 1.6, phase: 4.2, color: "#38bdf8" },
  ],

  // Basic mouse interaction state (in 1280x720 logical coordinates)
  mouse: {
    x: -1,
    y: -1,
    isInside: false,
    hoverTarget: null, // "source" | "destination" | "obstacle" | null
  },

  // Visual click ripple feedback
  clickRipples: [],

  // Phase 4: Gameplay obstacles, removal particles & completion state
  obstacles: [],
  hoveredObstacleId: null,
  removalParticles: [],
  restorationProgress: 0,
  levelCompleted: false,

  // Phase 5: Environmental switches & feedback message
  switches: [],
  hoveredSwitchId: null,
  switchMessage: {
    text: "",
    timer: 0,
    isActive: false,
  },

  // Phase 6: Limited resource tracking & visual consumption feedback
  resources: {
    energy: 60,
    maxEnergy: 60,
    startEnergy: 60,
    energyUsed: 0,
    tools: 4,
    maxTools: 4,
    startTools: 4,
    toolsUsed: 0,
    waterReserve: 100,
    maxWaterReserve: 100,
    startWaterReserve: 100,
    waterUsed: 0,
    waterDrainPerSecond: 2.2,
    lowWaterWarned: false,
  },
  floatingTexts: [],

  // Phase 9: Branching river path state
  branching: {
    selectedBranchId: "north",
    trunkProgress: 0,
    branchProgress: { north: 0, south: 0 },
    forkReachedNotified: false,
    hoveredBranchId: null,
  },

  // Phase 11: Ecosystem targets
  ecosystemTargets: [],

  // Phase 14: Active environmental condition
  environment: {
    conditionId: "clear",
    cycleTimer: 0,
    cycleDuration: 12, // seconds per weather phase
    cycleIndex: 0,
  },

  // Phase 18: Multi-stage Final Challenge state
  finalChallenge: {
    currentStageIndex: 0,
    completedStages: {},
    restoredTargetsTotal: 0,
    stageStartResources: { energy: 70, tools: 8, waterReserve: 100 },
  },

  // Phase 20: Optional sound & victory celebration state
  soundEnabled: true,
  audioCtx: null,
  victorySparkles: [],
};

// ---------------------------------------------------------
// 4. LEVEL & GAME FLOW HELPERS
// ---------------------------------------------------------
function getCurrentLevel() {
  return LEVELS[gameState.currentLevelIndex];
}

function getTrunkCurvePoints(level) {
  const { source, fork } = level;
  return {
    p0: { x: source.x + 25, y: source.y },
    p1: { x: source.x + 110, y: source.y - 10 },
    p2: { x: fork.x - 90, y: fork.y + 10 },
    p3: { x: fork.x, y: fork.y },
  };
}

function buildLevelObstacles(level) {
  return level.obstacles.map((obs) => {
    let curve;
    if (level.hasBranches && obs.isTrunk) {
      curve = getTrunkCurvePoints(level);
    } else if (level.hasBranches && obs.branchId) {
      const branch = level.branches.find((b) => b.id === obs.branchId);
      curve = branch.curve;
    } else {
      curve = getRiverCurvePoints(level);
    }

    const pos = getPointOnCubicBezier(obs.t, curve.p0, curve.p1, curve.p2, curve.p3);
    const angle = getTangentOnCubicBezier(obs.t, curve.p0, curve.p1, curve.p2, curve.p3);
    return {
      ...obs,
      x: pos.x,
      y: pos.y,
      angle,
      removed: false,
      removing: false,
      removeProgress: 0,
      scored: false,
    };
  });
}

function areRequiredTargetsRestored() {
  const level = getCurrentLevel();
  if (!level.requireAllTargets) return true;
  return gameState.ecosystemTargets.every((t) => t.isRestored);
}

function buildLevelEcosystemTargets(level) {
  const targets = level.ecosystemTargets || [];
  return targets.map((t) => ({
    ...t,
    isReceivingWater: false,
    receivingNotified: false,
    isRestored: false,
    restoreProgress: 0,
    scored: false,
  }));
}

// ---------------------------------------------------------
// PHASE 20: OPTIONAL WEB AUDIO SOUND EFFECTS & VICTORY HELPERS
// ---------------------------------------------------------
function playSound(type) {
  if (!gameState.soundEnabled) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!gameState.audioCtx) {
      gameState.audioCtx = new AudioCtx();
    }
    const ctxAudio = gameState.audioCtx;
    if (ctxAudio.state === "suspended") {
      ctxAudio.resume();
    }

    const now = ctxAudio.currentTime;
    const playTone = (freq, duration, delay = 0, wave = "sine", gainVal = 0.08) => {
      const osc = ctxAudio.createOscillator();
      const gain = ctxAudio.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(gainVal, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    if (type === "clear") {
      playTone(420, 0.12, 0, "triangle", 0.09);
      playTone(580, 0.14, 0.06, "sine", 0.08);
    } else if (type === "switch") {
      playTone(520, 0.1, 0, "sine", 0.07);
      playTone(740, 0.15, 0.07, "sine", 0.07);
    } else if (type === "branch") {
      playTone(480, 0.1, 0, "sine", 0.06);
    } else if (type === "restore") {
      playTone(523.25, 0.15, 0, "sine", 0.07);
      playTone(659.25, 0.18, 0.09, "sine", 0.07);
      playTone(783.99, 0.22, 0.18, "sine", 0.07);
    } else if (type === "error") {
      playTone(210, 0.12, 0, "sawtooth", 0.04);
      playTone(170, 0.14, 0.1, "sawtooth", 0.04);
    } else if (type === "victory") {
      playTone(523.25, 0.16, 0, "sine", 0.08);
      playTone(659.25, 0.16, 0.12, "sine", 0.08);
      playTone(783.99, 0.18, 0.24, "sine", 0.08);
      playTone(1046.5, 0.35, 0.36, "triangle", 0.09);
    }
  } catch {
    // Ignore audio errors on restricted browsers
  }
}

function toggleSound() {
  gameState.soundEnabled = !gameState.soundEnabled;
  soundToggleBtn.textContent = gameState.soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
  if (gameState.soundEnabled) {
    playSound("switch");
  }
}

function spawnVictorySparkles() {
  gameState.victorySparkles = [];
  const colors = ["#fde047", "#4ade80", "#38bdf8", "#f472b6"];
  for (let i = 0; i < 28; i++) {
    gameState.victorySparkles.push({
      x: Math.random() * GAME_WIDTH,
      y: Math.random() * GAME_HEIGHT,
      vy: 22 + Math.random() * 28,
      radius: 3 + Math.random() * 4,
      phase: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
    });
  }
}

function returnToMainMenu() {
  gameState.screen = "welcome";
  gameState.victorySparkles = [];
  completionScreen.classList.add("hidden");
  finalVictoryScreen.classList.add("hidden");
  levelSelectScreen.classList.add("hidden");
  levelIntroScreen.classList.add("hidden");
  hudElement.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
}

function playAgainFromStart() {
  gameState.victorySparkles = [];
  finalVictoryScreen.classList.add("hidden");
  startSelectedLevel(0);
}

function updateEcosystemTargets(dt) {
  const envMult = getEnvironmentFlowMultiplier();

  for (const target of gameState.ecosystemTargets) {
    if (!target.isRestored) {
      let receiving = false;

      if (target.triggerSection) {
        const sw = getSwitchBySection(target.triggerSection);
        if (sw && sw.animProgress >= 0.75) {
          receiving = true;
        }
      } else if (target.triggerBranch) {
        const prog = gameState.branching.branchProgress[target.triggerBranch] || 0;
        if (prog >= (target.triggerT || 0.75)) {
          receiving = true;
        }
      } else if (gameState.water.flowProgress >= (target.triggerT || 0.75)) {
        receiving = true;
      }

      target.isReceivingWater = receiving;

      if (receiving) {
        if (!target.receivingNotified) {
          target.receivingNotified = true;
          showSwitchMessage(`Water reached ${target.name}! Restoring ecosystem...`, true);
        }

        // Fill individual target restoration progress (affected by weather)
        target.restoreProgress = Math.min(1, target.restoreProgress + dt * 0.85 * envMult);

        if (target.restoreProgress >= 1) {
          target.isRestored = true;
          if (!target.scored) {
            target.scored = true;
            gameState.score += target.points || 100;
            updateHUD();
            spawnFloatingText(target.x, target.y, `+${target.points || 100} 🌱`, "#86efac");
            showSwitchMessage(`Ecosystem Restored: ${target.name}! (+${target.points || 100})`, true);
            playSound("restore");
          }
        }
      }
    }
  }
}
function buildLevelSwitches(level) {
  const levelSwitches = level.switches || [];
  return levelSwitches.map((sw) => ({
    ...sw,
    isActive: false,
    activationStatus: "inactive", // "inactive" | "activating" | "active" | "deactivating"
    animProgress: 0, // 0 = inactive, 1 = active
    isAnimating: false,
  }));
}

function getSwitchBySection(sectionName) {
  return gameState.switches.find((sw) => sw.connectedSection === sectionName) || null;
}

function showSwitchMessage(text, isActive) {
  gameState.switchMessage.text = text;
  gameState.switchMessage.timer = 2.4;
  gameState.switchMessage.isActive = isActive;
}

// ---------------------------------------------------------
// 4B. RESOURCE MANAGEMENT SYSTEM (PHASE 6)
// ---------------------------------------------------------
function initLevelResources(level) {
  const cfg = level.resources || { energy: 60, tools: 4, waterReserve: 100 };
  const r = gameState.resources;

  r.startEnergy = cfg.energy;
  r.maxEnergy = cfg.energy;
  r.energy = cfg.energy;
  r.energyUsed = 0;

  r.startTools = cfg.tools;
  r.maxTools = cfg.tools;
  r.tools = cfg.tools;
  r.toolsUsed = 0;

  r.startWaterReserve = cfg.waterReserve;
  r.maxWaterReserve = cfg.waterReserve;
  r.waterReserve = cfg.waterReserve;
  r.waterUsed = 0;
  r.lowWaterWarned = false;

  updateResourceHUD();
}

function spawnFloatingText(x, y, text, color = "#fde047") {
  gameState.floatingTexts.push({
    x,
    y: y - 18,
    text,
    color,
    alpha: 1,
  });
}

function canUseTool(cost = 1) {
  return gameState.resources.tools >= cost;
}

function consumeTool(cost, x, y) {
  const r = gameState.resources;
  if (r.tools < cost) return false;

  r.tools = Math.max(0, r.tools - cost);
  r.toolsUsed += cost;
  updateResourceHUD();
  spawnFloatingText(x, y, `-${cost} 🔧`, "#fde047");

  if (r.tools === 1) {
    showSwitchMessage("Warning: Only 1 Tool remaining!", false);
  } else if (r.tools === 0) {
    showSwitchMessage("All Tools used!", false);
  } else {
    showSwitchMessage(`Used ${cost} Tool (${r.tools} remaining)`, true);
  }
  return true;
}

function canUseEnergy(cost = 0) {
  return gameState.resources.energy >= cost;
}

function consumeEnergy(cost, x, y) {
  const r = gameState.resources;
  if (r.energy < cost) return false;

  r.energy = Math.max(0, r.energy - cost);
  r.energyUsed += cost;
  updateResourceHUD();

  if (cost > 0) {
    spawnFloatingText(x, y, `-${cost} ⚡`, "#facc15");
    if (r.energy <= r.maxEnergy * 0.25 && r.energy > 0) {
      showSwitchMessage(`Low Energy! (${r.energy} left)`, false);
    }
  }
  return true;
}

function drainWaterReserve(dt) {
  const r = gameState.resources;
  if (r.waterReserve <= 0) return false;

  // Extra slight draw if bonus channels/gates are active
  const activeSwitches = gameState.switches.filter((sw) => sw.isActive).length;
  const baseDrain = r.waterDrainPerSecond + activeSwitches * 0.4;
  const weather = getCurrentWeather();
  const delta = baseDrain * weather.drainMultiplier * dt;

  if (delta < 0) {
    // Rainfall gently refills Water Reserve (capped at maxWaterReserve)
    r.waterReserve = Math.min(r.maxWaterReserve, r.waterReserve - delta);
  } else {
    r.waterReserve = Math.max(0, r.waterReserve - delta);
    r.waterUsed += delta;
  }

  if (!r.lowWaterWarned && r.waterReserve <= r.maxWaterReserve * 0.25 && r.waterReserve > 0) {
    r.lowWaterWarned = true;
    showSwitchMessage("Warning: Water Reserve is running low!", false);
  }

  if (r.waterReserve <= 0) {
    gameState.water.isFlowing = false;
    showSwitchMessage("Water Reserve depleted! Restart level to try again.", false);
    updateResourceHUD();
    return false;
  }

  updateResourceHUD();
  return true;
}

function updateResourceHUD() {
  const r = gameState.resources;

  const energyPct = r.maxEnergy > 0 ? Math.max(0, Math.min(100, (r.energy / r.maxEnergy) * 100)) : 0;
  hudEnergyBar.style.width = `${energyPct}%`;
  hudEnergyText.textContent = `${Math.ceil(r.energy)}/${r.maxEnergy}`;
  hudEnergyPill.classList.toggle("low-warning", r.energy <= r.maxEnergy * 0.25);

  hudToolsText.textContent = `${r.tools} / ${r.maxTools}`;
  hudToolsPill.classList.toggle("low-warning", r.tools <= 1);

  const waterPct =
    r.maxWaterReserve > 0
      ? Math.max(0, Math.min(100, (r.waterReserve / r.maxWaterReserve) * 100))
      : 0;
  hudWaterBar.style.width = `${waterPct}%`;
  hudWaterText.textContent = `${Math.ceil(waterPct)}%`;
  hudWaterPill.classList.toggle("low-warning", waterPct <= 25);
}

// ---------------------------------------------------------
// 4C. PUZZLE DEPENDENCY HELPERS (PHASE 7)
// ---------------------------------------------------------
function isObstacleLocked(obstacle) {
  if (!obstacle || !obstacle.requiresSwitchActive) return false;
  const requiredSwitch = gameState.switches.find(
    (sw) => sw.id === obstacle.requiresSwitchActive
  );
  return !requiredSwitch || !requiredSwitch.isActive;
}

function isSwitchLocked(switchObj) {
  if (!switchObj || !switchObj.requiresObstacleCleared) return false;
  const requiredObs = gameState.obstacles.find(
    (obs) => obs.id === switchObj.requiresObstacleCleared
  );
  return !requiredObs || !requiredObs.removed;
}

function getBlockingObstacle() {
  let earliest = null;
  for (const obs of gameState.obstacles) {
    if (!obs.removed && (!earliest || obs.t < earliest.t)) {
      earliest = obs;
    }
  }
  return earliest;
}

function activateSwitch(switchObj) {
  if (!switchObj || switchObj.isAnimating || switchObj.isActive) return false;

  // Phase 7: Check obstacle dependency before allowing switch activation
  if (isSwitchLocked(switchObj)) {
    playSound("error");
    showSwitchMessage(
      switchObj.lockMessage || "This switch is locked! Clear the required obstacle first.",
      false
    );
    return false;
  }

  const energyCost = switchObj.energyCost || 0;
  if (!canUseEnergy(energyCost)) {
    playSound("error");
    showSwitchMessage(
      `Not enough Energy! Need ${energyCost} ⚡ (have ${Math.ceil(gameState.resources.energy)} ⚡).`,
      false
    );
    return false;
  }

  consumeEnergy(energyCost, switchObj.x, switchObj.y);
  playSound("switch");

  // Phase 15: Optional one-time Water Reserve boost from refill valve switches
  if (switchObj.waterBoost && !switchObj.waterBoostApplied) {
    switchObj.waterBoostApplied = true;
    const r = gameState.resources;
    r.waterReserve = Math.min(r.maxWaterReserve, r.waterReserve + switchObj.waterBoost);
    updateResourceHUD();
    spawnFloatingText(switchObj.x, switchObj.y - 22, `+${switchObj.waterBoost}% 💧`, "#38bdf8");
  }

  switchObj.isActive = true;
  switchObj.isAnimating = true;
  switchObj.activationStatus = "activating";
  showSwitchMessage(`${switchObj.activeMessage} (-${energyCost} ⚡)`, true);
  return true;
}

function deactivateSwitch(switchObj) {
  if (!switchObj || switchObj.isAnimating || !switchObj.isActive) return false;
  switchObj.isActive = false;
  switchObj.isAnimating = true;
  switchObj.activationStatus = "deactivating";
  showSwitchMessage(switchObj.inactiveMessage, false);
  return true;
}

function toggleSwitch(switchObj) {
  if (!switchObj || switchObj.isAnimating) return false;
  return switchObj.isActive ? deactivateSwitch(switchObj) : activateSwitch(switchObj);
}

function applyFinalStageToLevel(level, stageIndex) {
  const stage = FINAL_STAGES[stageIndex] || FINAL_STAGES[0];
  level.obstacles = stage.obstacles;
  level.switches = stage.switches;
  level.terrainZones = stage.terrainZones;
  level.ecosystemTargets = stage.ecosystemTargets;
  level.currentStage = stage;
}

function loadLevel(levelIndex, preserveStage = false) {
  const safeIndex = Math.max(0, Math.min(levelIndex, LEVELS.length - 1));
  const level = LEVELS[safeIndex];

  if (level.isMultiStage) {
    if (!preserveStage) {
      gameState.finalChallenge.currentStageIndex = 0;
      gameState.finalChallenge.completedStages = {};
      gameState.finalChallenge.restoredTargetsTotal = 0;
      gameState.finalChallenge.stageStartResources = {
        energy: level.resources.energy,
        tools: level.resources.tools,
        waterReserve: level.resources.waterReserve,
      };
    }
    applyFinalStageToLevel(level, gameState.finalChallenge.currentStageIndex);
  }

  gameState.currentLevelIndex = safeIndex;
  gameState.elapsedTime = 0;
  gameState.clickRipples = [];
  gameState.removalParticles = [];
  gameState.hoveredObstacleId = null;
  gameState.hoveredSwitchId = null;
  gameState.restorationProgress = 0;
  gameState.levelCompleted = false;
  gameState.obstacles = buildLevelObstacles(level);
  gameState.switches = buildLevelSwitches(level);
  gameState.ecosystemTargets = buildLevelEcosystemTargets(level);
  gameState.switchMessage = { text: "", timer: 0, isActive: false };
  gameState.floatingTexts = [];

  // Phase 6 & 18: Initialize or restore stage-start resources
  if (level.isMultiStage && preserveStage) {
    const saved = gameState.finalChallenge.stageStartResources;
    initLevelResources({
      resources: {
        energy: saved.energy,
        tools: saved.tools,
        waterReserve: saved.waterReserve,
      },
    });
    // Preserve max bars from Level 5's full capacity
    gameState.resources.maxEnergy = level.resources.energy;
    gameState.resources.maxTools = level.resources.tools;
    gameState.resources.maxWaterReserve = level.resources.waterReserve;
    updateResourceHUD();
  } else {
    initLevelResources(level);
  }

  // Reset Phase 3 water-flow state for the level
  gameState.water.isFlowing = true;
  gameState.water.flowProgress = 0;
  gameState.water.hasReachedDestination = false;
  gameState.water.isDestinationActivated = false;

  // Reset Phase 9 & 17 branching state dynamically for 2 or 3 branches
  const initialBranchProgress = {};
  if (level.branches) {
    for (const br of level.branches) {
      initialBranchProgress[br.id] = 0;
    }
  }
  gameState.branching = {
    selectedBranchId: level.branches && level.branches.length > 0 ? level.branches[0].id : "north",
    trunkProgress: 0,
    branchProgress: initialBranchProgress,
    forkReachedNotified: false,
    hoveredBranchId: null,
  };

  // Reset Phase 14 environmental condition
  const cycle = getLevelWeatherCycle(level);
  gameState.environment = {
    conditionId: cycle[0],
    cycleTimer: 0,
    cycleDuration: 12,
    cycleIndex: 0,
  };

  completionScreen.classList.add("hidden");
  finalVictoryScreen.classList.add("hidden");
  continueNote.classList.add("hidden");
  gameState.victorySparkles = [];
  updateHUD();
}

function startSelectedLevel(levelIndex) {
  gameState.screen = "playing";
  gameState.score = 0;
  loadLevel(levelIndex);

  welcomeScreen.classList.add("hidden");
  levelSelectScreen.classList.add("hidden");
  levelIntroScreen.classList.add("hidden");
  hudElement.classList.remove("hidden");
}

function openLevelIntro(levelIndex) {
  const level = LEVELS[levelIndex];
  if (!level) return;

  const res = level.resources || { energy: 50, tools: 3, waterReserve: 95 };
  introBadge.textContent = `Level ${level.id} Unlocked!`;
  introTitle.textContent = `LEVEL ${level.id}: ${level.name.toUpperCase()}`;
  introSubtitle.textContent =
    level.id === 2
      ? "Clear the Mossy Bend obstacles and activate the right switches without wasting Energy!"
      : level.id === 3
        ? "Use both North Ridge and South Canyon branches to restore all 4 ecosystem targets: Forest, Farmland, Fish Habitat, and Wetland!"
        : level.id === 4
          ? "Clear Twin Boulders, balance Tools & Energy across both branches through shifting weather, and restore all 4 ecosystem targets!"
          : level.id === 5
            ? "Balance Energy, Tools, and Water Reserve carefully across both branches to restore the Heart of the Valley!"
            : "Clear the obstacles and guide the flowing river back to the dry ecosystem.";

  introResources.innerHTML = `
    <span class="intro-res-chip">⚡ ${res.energy} Energy</span>
    <span class="intro-res-chip">🔧 ${res.tools} Tools</span>
    <span class="intro-res-chip">💧 ${res.waterReserve}% Water</span>
  `;

  startLevelBtn.textContent = `▶ Start Level ${level.id}`;
  startLevelBtn.dataset.levelIndex = String(levelIndex);

  // Reset Phase 14 environmental condition
  const cycle = getLevelWeatherCycle(level);
  gameState.environment = {
    conditionId: cycle[0],
    cycleTimer: 0,
    cycleDuration: 12,
    cycleIndex: 0,
  };

  completionScreen.classList.add("hidden");
  levelSelectScreen.classList.add("hidden");
  welcomeScreen.classList.add("hidden");
  levelIntroScreen.classList.remove("hidden");
}

function renderLevelSelectGrid() {
  levelSelectGrid.innerHTML = "";

  LEVELS.forEach((lvl, idx) => {
    const isImplemented = lvl.id <= 5;
    const isUnlocked = isImplemented && lvl.id <= gameState.unlockedLevel;
    const isCompleted = Boolean(gameState.completedLevels[lvl.id]);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "level-tile";
    btn.disabled = !isUnlocked;

    const statusText = !isImplemented
      ? "Coming Soon"
      : isCompleted
        ? "✓ Completed"
        : isUnlocked
          ? "Unlocked"
          : "🔒 Locked";

    btn.innerHTML = `
      <span class="level-tile-num">Level ${lvl.id}</span>
      <span class="level-tile-name">${lvl.name}</span>
      <span class="level-tile-status">${statusText}</span>
    `;

    if (isUnlocked) {
      btn.addEventListener("click", () => {
        if (lvl.id >= 2) {
          openLevelIntro(idx);
        } else {
          startSelectedLevel(idx);
        }
      });
    }

    levelSelectGrid.appendChild(btn);
  });
}

function openLevelSelect() {
  renderLevelSelectGrid();
  // Reset Phase 14 environmental condition
  const cycle = getLevelWeatherCycle(level);
  gameState.environment = {
    conditionId: cycle[0],
    cycleTimer: 0,
    cycleDuration: 12,
    cycleIndex: 0,
  };

  completionScreen.classList.add("hidden");
  levelIntroScreen.classList.add("hidden");
  levelSelectScreen.classList.remove("hidden");
}

function startGame() {
  startSelectedLevel(0);
}

function restartLevel() {
  const level = getCurrentLevel();
  if (level.isMultiStage) {
    // If all 3 stages were completed, replay from Stage 1; otherwise restart current stage only
    const allDone =
      gameState.levelCompleted &&
      gameState.finalChallenge.currentStageIndex >= FINAL_STAGES.length - 1;
    if (allDone) {
      gameState.score = 0;
      loadLevel(gameState.currentLevelIndex, false);
    } else {
      loadLevel(gameState.currentLevelIndex, true);
    }
    return;
  }
  gameState.score = 0;
  loadLevel(gameState.currentLevelIndex);
}

function completeLevel() {
  if (gameState.levelCompleted) return;
  gameState.levelCompleted = true;
  gameState.hoveredObstacleId = null;

  const level = getCurrentLevel();
  gameState.completedLevels[level.id] = true;

  if (level.id === 1) {
    gameState.unlockedLevel = Math.max(gameState.unlockedLevel, 2);
    completionBadge.textContent = "Ecosystem Restored!";
    completionTitle.textContent = "LEVEL 1 COMPLETED";
    completionSubtitle.textContent =
      "The river reached the valley and brought life back to the ecosystem!";
    victorySummary.classList.add("hidden");
    continueNote.classList.add("hidden");
    continueBtn.classList.remove("hidden");
    completionRestartBtn.textContent = "↻ Restart Level";
    victoryLevelsBtn.classList.add("hidden");
  } else if (level.id === 2) {
    gameState.unlockedLevel = Math.max(gameState.unlockedLevel, 3);
    const clearedCount = gameState.obstacles.filter((o) => o.removed).length;
    const activeSwitches = gameState.switches.filter((s) => s.isActive).length;
    const r = gameState.resources;
    const waterPct = r.maxWaterReserve > 0 ? Math.ceil((r.waterReserve / r.maxWaterReserve) * 100) : 0;

    completionBadge.textContent = "Mossy Bend Restored!";
    completionTitle.textContent = "LEVEL 2 VICTORY!";
    completionSubtitle.textContent =
      "You mastered the combined obstacle, switch, and resource puzzles!";
    victorySummary.innerHTML = `
      <div><strong>Objectives:</strong> ${clearedCount}/${gameState.obstacles.length} Obstacles Cleared • ${activeSwitches} Switches Activated • Ecosystem Restored</div>
      <div><strong>Remaining Resources:</strong> ⚡ ${Math.ceil(r.energy)}/${r.maxEnergy} Energy • 🔧 ${r.tools}/${r.maxTools} Tools • 💧 ${waterPct}% Water</div>
    `;
    victorySummary.classList.remove("hidden");
    continueNote.classList.add("hidden");
    continueBtn.classList.remove("hidden");
    completionRestartBtn.textContent = "↻ Replay Level 2";
    victoryLevelsBtn.classList.remove("hidden");
  } else if (level.id === 3) {
    gameState.unlockedLevel = Math.max(gameState.unlockedLevel, 4);
    const clearedCount = gameState.obstacles.filter((o) => o.removed).length;
    const restoredNames = gameState.ecosystemTargets
      .filter((t) => t.isRestored)
      .map((t) => `✓ ${t.name}`)
      .join(" • ");
    const r = gameState.resources;
    const waterPct = r.maxWaterReserve > 0 ? Math.ceil((r.waterReserve / r.maxWaterReserve) * 100) : 0;

    completionBadge.textContent = "Boulder Gorge Restored!";
    completionTitle.textContent = "LEVEL 3 COMPLETED";
    completionSubtitle.textContent =
      "All 4 Boulder Gorge ecosystem targets have been restored!";
    victorySummary.innerHTML = `
      <div><strong>Restored Targets:</strong> ${restoredNames}</div>
      <div><strong>Progress:</strong> ${clearedCount}/${gameState.obstacles.length} Obstacles Cleared • ⚡ ${Math.ceil(r.energy)}/${r.maxEnergy} Energy • 🔧 ${r.tools}/${r.maxTools} Tools • 💧 ${waterPct}% Water</div>
    `;
    victorySummary.classList.remove("hidden");
    continueNote.classList.add("hidden");
    continueBtn.classList.remove("hidden");
    completionRestartBtn.textContent = "↻ Replay Level 3";
    victoryLevelsBtn.classList.remove("hidden");
  } else if (level.id === 4) {
    gameState.unlockedLevel = Math.max(gameState.unlockedLevel, 5);
    const clearedCount = gameState.obstacles.filter((o) => o.removed).length;
    const restoredNames = gameState.ecosystemTargets
      .filter((t) => t.isRestored)
      .map((t) => `✓ ${t.name}`)
      .join(" • ");
    const r = gameState.resources;
    const waterPct = r.maxWaterReserve > 0 ? Math.ceil((r.waterReserve / r.maxWaterReserve) * 100) : 0;

    completionBadge.textContent = "Fallen Timber Restored!";
    completionTitle.textContent = "LEVEL 4 COMPLETED";
    completionSubtitle.textContent =
      "You conquered all advanced obstacle patterns and restored Fallen Timber!";
    victorySummary.innerHTML = `
      <div><strong>Restored Targets:</strong> ${restoredNames}</div>
      <div><strong>Progress:</strong> ${clearedCount}/${gameState.obstacles.length} Obstacles Cleared • ⚡ ${Math.ceil(r.energy)}/${r.maxEnergy} Energy • 🔧 ${r.tools}/${r.maxTools} Tools • 💧 ${waterPct}% Water</div>
    `;
    victorySummary.classList.remove("hidden");
    continueNote.classList.add("hidden");
    continueBtn.classList.remove("hidden");
    completionRestartBtn.textContent = "↻ Replay Level 4";
    victoryLevelsBtn.classList.remove("hidden");
  } else if (level.id === 5) {
    const fc = gameState.finalChallenge;
    const stageIdx = fc.currentStageIndex;
    const stage = FINAL_STAGES[stageIdx];
    const restoredHere = gameState.ecosystemTargets.filter((t) => t.isRestored).length;
    if (!fc.completedStages[stageIdx]) {
      fc.completedStages[stageIdx] = true;
      fc.restoredTargetsTotal += restoredHere;
    }

    const r = gameState.resources;
    const waterPct = r.maxWaterReserve > 0 ? Math.ceil((r.waterReserve / r.maxWaterReserve) * 100) : 0;
    const isLastStage = stageIdx >= FINAL_STAGES.length - 1;

    if (!isLastStage) {
      completionBadge.textContent = `Stage ${stage.stageNumber} of ${FINAL_STAGES.length} Complete!`;
      completionTitle.textContent = `STAGE ${stage.stageNumber} COMPLETED`;
      completionSubtitle.textContent = `${stage.name} restored! Carry your remaining resources into Stage ${stage.stageNumber + 1}.`;
      victorySummary.innerHTML = `
        <div><strong>Stage Objective:</strong> ${stage.objective}</div>
        <div><strong>Carried-Over Resources:</strong> ⚡ ${Math.ceil(r.energy)} Energy • 🔧 ${r.tools} Tools • 💧 ${waterPct}% Water</div>
      `;
      victorySummary.classList.remove("hidden");
      continueNote.classList.add("hidden");
      continueBtn.textContent = `Continue to Stage ${stage.stageNumber + 1} ▶`;
      continueBtn.classList.remove("hidden");
      completionRestartBtn.textContent = `↻ Restart Stage ${stage.stageNumber}`;
      victoryLevelsBtn.classList.remove("hidden");
    } else {
      // Phase 20: Final Victory Screen when all 3 stages & all 4 targets are completed!
      playSound("victory");
      spawnVictorySparkles();
      finalVictoryScore.textContent = String(gameState.score);
      finalVictoryDetails.innerHTML = `
        <div><strong>Total Restoration Progress:</strong> 100% Complete • 5 / 5 Levels Completed (3 / 3 Final Stages)</div>
        <div><strong>Total Targets Restored:</strong> ${fc.restoredTargetsTotal} Ecosystem Targets • ⚡ ${Math.ceil(r.energy)}/${r.maxEnergy} • 🔧 ${r.tools}/${r.maxTools} • 💧 ${waterPct}%</div>
        <div class="final-targets-grid">
          <span class="final-target-chip">✓ Wetland Area</span>
          <span class="final-target-chip">✓ Fish Habitat</span>
          <span class="final-target-chip">✓ Forest Vegetation</span>
          <span class="final-target-chip">✓ Agricultural Land</span>
        </div>
      `;
      completionScreen.classList.add("hidden");
      finalVictoryScreen.classList.remove("hidden");
      return;
    }
  }

  playSound("victory");
  completionScore.textContent = String(gameState.score);
  completionScreen.classList.remove("hidden");
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateHUD() {
  const level = getCurrentLevel();
  hudLevel.textContent = `${level.id} / ${LEVELS.length}`;
  hudScore.textContent = String(gameState.score);
  hudTimer.textContent = formatTime(gameState.elapsedTime);
}

// ---------------------------------------------------------
// 5. MOUSE INTERACTION (RESPONSIVE COORDINATE MAPPING)
// ---------------------------------------------------------
function getCanvasCoordinates(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = GAME_WIDTH / rect.width;
  const scaleY = GAME_HEIGHT / rect.height;

  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function isPointInCircle(px, py, cx, cy, radius) {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= radius * radius;
}

function updateMouseHover() {
  if (!gameState.mouse.isInside || gameState.levelCompleted) {
    gameState.mouse.hoverTarget = null;
    gameState.hoveredObstacleId = null;
    gameState.hoveredSwitchId = null;
    return;
  }

  const level = getCurrentLevel();
  const { x, y } = gameState.mouse;

  // Check interactive gameplay obstacles first
  for (const obs of gameState.obstacles) {
    if (!obs.removed && isPointInCircle(x, y, obs.x, obs.y, obs.radius + 8)) {
      gameState.mouse.hoverTarget = "obstacle";
      gameState.hoveredObstacleId = obs.id;
      gameState.hoveredSwitchId = null;
      return;
    }
  }
  gameState.hoveredObstacleId = null;

  // Check environmental switches
  for (const sw of gameState.switches) {
    if (isPointInCircle(x, y, sw.x, sw.y, sw.radius + 10)) {
      gameState.mouse.hoverTarget = "switch";
      gameState.hoveredSwitchId = sw.id;
      gameState.branching.hoveredBranchId = null;
      return;
    }
  }
  gameState.hoveredSwitchId = null;

  // Phase 9: Check branching path selector pills & fork diverter
  if (level.hasBranches) {
    for (const branch of level.branches) {
      if (
        Math.abs(x - branch.labelPos.x) <= 95 &&
        Math.abs(y - branch.labelPos.y) <= 22
      ) {
        gameState.mouse.hoverTarget = "branch";
        gameState.branching.hoveredBranchId = branch.id;
        return;
      }
    }
    if (isPointInCircle(x, y, level.fork.x, level.fork.y, 32)) {
      gameState.mouse.hoverTarget = "fork";
      gameState.branching.hoveredBranchId = "fork";
      return;
    }
  }
  gameState.branching.hoveredBranchId = null;

  if (isPointInCircle(x, y, level.source.x, level.source.y, level.source.radius + 14)) {
    gameState.mouse.hoverTarget = "source";
  } else if (
    isPointInCircle(x, y, level.destination.x, level.destination.y, level.destination.radius + 10)
  ) {
    gameState.mouse.hoverTarget = "destination";
  } else {
    gameState.mouse.hoverTarget = null;
  }
}

function removeObstacle(obstacle) {
  if (obstacle.removed || obstacle.removing || gameState.levelCompleted) return;

  // Phase 7: Check switch dependency before allowing obstacle removal
  if (isObstacleLocked(obstacle)) {
    playSound("error");
    showSwitchMessage(
      obstacle.unlockMessage || "This obstacle is locked! Activate the required switch first.",
      false
    );
    return;
  }

  // Phase 6: Check & consume required tool before removing obstacle
  const toolCost = obstacle.toolCost || 0;
  if (toolCost > 0 && !canUseTool(toolCost)) {
    playSound("error");
    showSwitchMessage("Not enough Tools! Restart level to try again.", false);
    return;
  }

  if (toolCost > 0) {
    consumeTool(toolCost, obstacle.x, obstacle.y);
  }
  playSound("clear");

  // Update obstacle state immediately
  obstacle.removed = true;
  obstacle.removing = true;
  obstacle.removeProgress = 0;

  if (obstacle.unlocksHint) {
    showSwitchMessage(`${obstacle.label} cleared! ${obstacle.unlocksHint}`, true);
  }

  // Award points once (prevent duplicate points)
  if (!obstacle.scored) {
    obstacle.scored = true;
    gameState.score += obstacle.points;
    updateHUD();
  }

  // Spawn simple splash/earth removal particles
  const particleColor =
    obstacle.type === "rock"
      ? "#94a3b8"
      : obstacle.type === "log"
        ? "#b45309"
        : "#78350f";

  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const speed = 45 + (i % 3) * 25;
    gameState.removalParticles.push({
      x: obstacle.x,
      y: obstacle.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 15,
      size: 5 + (i % 3) * 2,
      alpha: 1,
      color: particleColor,
    });
  }
}

function setupInputListeners() {
  playBtn.addEventListener("click", startGame);
  restartBtn.addEventListener("click", restartLevel);
  completionRestartBtn.addEventListener("click", restartLevel);

  continueBtn.addEventListener("click", () => {
    const current = getCurrentLevel();
    if (current.isMultiStage && gameState.finalChallenge.currentStageIndex < FINAL_STAGES.length - 1) {
      // Carry over remaining resources into the next stage
      const r = gameState.resources;
      gameState.finalChallenge.stageStartResources = {
        energy: Math.ceil(r.energy),
        tools: r.tools,
        waterReserve: Math.ceil(r.waterReserve),
      };
      gameState.finalChallenge.currentStageIndex += 1;
      continueBtn.textContent = "Continue ▶";
      loadLevel(gameState.currentLevelIndex, true);
      return;
    }
    if (current.id === 1 && gameState.unlockedLevel >= 2) {
      openLevelIntro(1);
    } else if (current.id === 2 && gameState.unlockedLevel >= 3) {
      openLevelIntro(2);
    } else if (current.id === 3 && gameState.unlockedLevel >= 4) {
      openLevelIntro(3);
    } else if (current.id === 4 && gameState.unlockedLevel >= 5) {
      openLevelIntro(4);
    } else {
      continueNote.classList.remove("hidden");
    }
  });

  openLevelsBtn.addEventListener("click", openLevelSelect);
  closeLevelsBtn.addEventListener("click", () => {
    levelSelectScreen.classList.add("hidden");
    if (gameState.screen === "welcome") {
      welcomeScreen.classList.remove("hidden");
    }
  });

  startLevelBtn.addEventListener("click", () => {
    const idx = Number(startLevelBtn.dataset.levelIndex || 1);
    startSelectedLevel(idx);
  });

  victoryLevelsBtn.addEventListener("click", openLevelSelect);
  soundToggleBtn.addEventListener("click", toggleSound);
  playAgainBtn.addEventListener("click", playAgainFromStart);
  mainMenuBtn.addEventListener("click", returnToMainMenu);

  canvas.addEventListener("mousemove", (event) => {
    const pos = getCanvasCoordinates(event);
    gameState.mouse.x = pos.x;
    gameState.mouse.y = pos.y;
    gameState.mouse.isInside = true;
    updateMouseHover();
  });

  canvas.addEventListener("mouseleave", () => {
    gameState.mouse.isInside = false;
    gameState.mouse.hoverTarget = null;
    gameState.hoveredObstacleId = null;
    gameState.hoveredSwitchId = null;
  });

  canvas.addEventListener("click", (event) => {
    if (gameState.screen !== "playing" || gameState.levelCompleted) return;

    const pos = getCanvasCoordinates(event);
    let handled = false;

    // 1. Check if the player clicked an active gameplay obstacle
    for (const obs of gameState.obstacles) {
      if (!obs.removed && isPointInCircle(pos.x, pos.y, obs.x, obs.y, obs.radius + 8)) {
        removeObstacle(obs);
        handled = true;
        break;
      }
    }

    // 2. Check if the player clicked an environmental switch
    if (!handled) {
      for (const sw of gameState.switches) {
        if (isPointInCircle(pos.x, pos.y, sw.x, sw.y, sw.radius + 10)) {
          toggleSwitch(sw);
          handled = true;
          break;
        }
      }
    }

    // 3. Phase 9: Check if the player clicked a river branch selector or the fork diverter
    const level = getCurrentLevel();
    if (!handled && level.hasBranches) {
      for (const branch of level.branches) {
        if (
          Math.abs(pos.x - branch.labelPos.x) <= 95 &&
          Math.abs(pos.y - branch.labelPos.y) <= 22
        ) {
          selectRiverBranch(branch.id);
          handled = true;
          break;
        }
      }
      if (!handled && isPointInCircle(pos.x, pos.y, level.fork.x, level.fork.y, 32)) {
        const currentIdx = level.branches.findIndex(
          (b) => b.id === gameState.branching.selectedBranchId
        );
        const nextIdx = (currentIdx + 1) % level.branches.length;
        selectRiverBranch(level.branches[nextIdx].id);
      }
    }

    // Add a visual ripple so mouse clicks remain responsive
    gameState.clickRipples.push({
      x: pos.x,
      y: pos.y,
      radius: 6,
      alpha: 0.9,
    });
  });
}

// ---------------------------------------------------------
// 5B. RIVER CURVE & WATER-FLOW HELPERS (PHASE 3)
// ---------------------------------------------------------
function getRiverCurvePoints(level) {
  const { source, destination, curveOffsets } = level;
  return {
    p0: { x: source.x + 25, y: source.y },
    p1: curveOffsets ? { x: curveOffsets.cp1X, y: curveOffsets.cp1Y } : { x: 440, y: source.y - 75 },
    p2: curveOffsets ? { x: curveOffsets.cp2X, y: curveOffsets.cp2Y } : { x: 760, y: destination.y + 85 },
    p3: { x: destination.x - 45, y: destination.y },
  };
}

function getPointOnCubicBezier(t, p0, p1, p2, p3) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

function getTangentOnCubicBezier(t, p0, p1, p2, p3) {
  const u = 1 - t;
  const dx =
    3 * u * u * (p1.x - p0.x) +
    6 * u * t * (p2.x - p1.x) +
    3 * t * t * (p3.x - p2.x);
  const dy =
    3 * u * u * (p1.y - p0.y) +
    6 * u * t * (p2.y - p1.y) +
    3 * t * t * (p3.y - p2.y);

  return Math.atan2(dy, dx);
}

function getMaxAllowedWaterProgress() {
  let minBlockedT = 1.0;

  for (const obs of gameState.obstacles) {
    if (!obs.removed && obs.t < minBlockedT) {
      minBlockedT = obs.t;
    }
  }

  // If an obstacle is blocking the river, stop water right in front of it
  if (minBlockedT < 1.0) {
    return Math.max(0.05, minBlockedT - 0.045);
  }
  return 1.0;
}

function isRiverPathClear() {
  return gameState.obstacles.every((obs) => obs.removed);
}

// ---------------------------------------------------------
// PHASE 9: BRANCHING RIVER PATH HELPERS
// ---------------------------------------------------------
function selectRiverBranch(branchId) {
  const level = getCurrentLevel();
  if (!level.hasBranches || gameState.levelCompleted) return;
  const branch = level.branches.find((b) => b.id === branchId);
  if (!branch) return;

  gameState.branching.selectedBranchId = branchId;
  playSound("branch");
  const blocked = isBranchBlocked(branchId);
  showSwitchMessage(
    `Route selected: ${branch.name} (${blocked ? "Blocked by obstacle" : "Open"})`,
    !blocked
  );
}

function getMaxAllowedBranchProgress(branchId) {
  let minBlockedT = 1.0;
  for (const obs of gameState.obstacles) {
    if (obs.branchId === branchId && !obs.removed && obs.t < minBlockedT) {
      minBlockedT = obs.t;
    }
  }
  return minBlockedT < 1.0 ? Math.max(0.06, minBlockedT - 0.055) : 1.0;
}

function isBranchBlocked(branchId) {
  return gameState.obstacles.some((obs) => obs.branchId === branchId && !obs.removed);
}

// ---------------------------------------------------------
// PHASE 14: ENVIRONMENTAL CHALLENGE HELPERS
// ---------------------------------------------------------
function getLevelWeatherCycle(level) {
  if (level.isMultiStage && level.currentStage && level.currentStage.weatherCycle) {
    return level.currentStage.weatherCycle;
  }
  if (level.id === 1) return ["clear", "rainfall", "clear"];
  if (level.id === 2) return ["clear", "dry_weather", "rainfall", "clear"];
  if (level.id === 4) return ["dry_weather", "rainfall", "high_water", "clear"];
  return ["rainfall", "dry_weather", "high_water", "clear"];
}

function getCurrentWeather() {
  return WEATHER_CONDITIONS[gameState.environment.conditionId] || WEATHER_CONDITIONS.clear;
}

function getEnvironmentFlowMultiplier() {
  return getCurrentWeather().flowMultiplier;
}

function updateEnvironmentCondition(dt) {
  if (gameState.screen !== "playing" || gameState.levelCompleted) return;

  const env = gameState.environment;
  const cycle = getLevelWeatherCycle(getCurrentLevel());
  env.cycleTimer += dt;

  if (env.cycleTimer >= env.cycleDuration) {
    env.cycleTimer = 0;
    env.cycleIndex = (env.cycleIndex + 1) % cycle.length;
    const nextId = cycle[env.cycleIndex];
    if (nextId !== env.conditionId) {
      env.conditionId = nextId;
      const weather = getCurrentWeather();
      showSwitchMessage(weather.message, nextId !== "dry_weather");
    }
  }
}

// ---------------------------------------------------------
// PHASE 10: TERRAIN & WATER-DIRECTION HELPERS
// ---------------------------------------------------------
function getTerrainAtProgress(level, progress, branchId = null) {
  const zones = level.terrainZones || [];
  for (const z of zones) {
    if (branchId && z.branchId !== branchId) continue;
    if (!branchId && z.branchId) continue;
    if (progress >= z.startT && progress <= z.endT) {
      return TERRAIN_TYPES[z.type] || TERRAIN_TYPES.flat;
    }
  }
  return TERRAIN_TYPES.flat;
}

function getTerrainFlowMultiplier(level, progress, branchId = null) {
  const terrain = getTerrainAtProgress(level, progress, branchId);
  return terrain.speedMultiplier;
}

function getMaxAllowedTrunkProgress() {
  let minBlockedT = 1.0;
  for (const obs of gameState.obstacles) {
    if (obs.isTrunk && !obs.removed && obs.t < minBlockedT) {
      minBlockedT = obs.t;
    }
  }
  return minBlockedT < 1.0 ? Math.max(0.08, minBlockedT - 0.08) : 1.0;
}

function updateBranchingWater(dt) {
  const level = getCurrentLevel();
  const b = gameState.branching;

  // 1. Flow from River Source to River Fork (blocked if a trunk obstacle exists)
  const maxTrunk = getMaxAllowedTrunkProgress();
  if (b.trunkProgress < maxTrunk) {
    b.trunkProgress = Math.min(maxTrunk, b.trunkProgress + dt * 0.28);
    if (b.trunkProgress >= 1 && !b.forkReachedNotified) {
      b.forkReachedNotified = true;
      showSwitchMessage("Water reached the River Fork! Select a branch path.", true);
    }
    return;
  }
  if (b.trunkProgress < 1) {
    return;
  }

  // 2. Flow along the currently selected branch, modulated by terrain elevation
  const selectedId = b.selectedBranchId;
  const maxAllowed = getMaxAllowedBranchProgress(selectedId);
  const current = b.branchProgress[selectedId] || 0;
  const terrainMult = getTerrainFlowMultiplier(level, current, selectedId);

  if (current < maxAllowed) {
    b.branchProgress[selectedId] = Math.min(
      maxAllowed,
      current + dt * gameState.water.flowSpeed * terrainMult * getEnvironmentFlowMultiplier()
    );
  }

  // 3. Check if selected branch reached the Dry Ecosystem
  if (b.branchProgress[selectedId] >= 1) {
    b.branchProgress[selectedId] = 1;
    gameState.water.isDestinationActivated = true;

    if (areRequiredTargetsRestored()) {
      gameState.water.hasReachedDestination = true;
    } else if (!b.switchHintShown) {
      b.switchHintShown = true;
      showSwitchMessage(
        "Destination reached! Switch branches at the Fork to restore the remaining targets.",
        true
      );
    }
  }
}

function checkDestinationReached() {
  if (isRiverPathClear() && gameState.water.flowProgress >= 1) {
    gameState.water.flowProgress = 1;
    gameState.water.hasReachedDestination = true;
    gameState.water.isDestinationActivated = true;
  }
}

// ---------------------------------------------------------
// 6. UPDATE LOOP
// ---------------------------------------------------------
function update(dt) {
  // Animate flowing water, drifting clouds, and ambient wildlife continuously
  gameState.waterOffset = (gameState.waterOffset + dt * 65) % 1000;
  gameState.cloudOffset = (gameState.cloudOffset + dt * 18) % (GAME_WIDTH + 300);
  gameState.ambientTime += dt;

  // Update click ripples
  for (let i = gameState.clickRipples.length - 1; i >= 0; i--) {
    const ripple = gameState.clickRipples[i];
    ripple.radius += dt * 70;
    ripple.alpha -= dt * 1.4;
    if (ripple.alpha <= 0) {
      gameState.clickRipples.splice(i, 1);
    }
  }

  // Update obstacle removal animations
  for (const obs of gameState.obstacles) {
    if (obs.removing) {
      obs.removeProgress = Math.min(1, obs.removeProgress + dt * 3.4);
      if (obs.removeProgress >= 1) {
        obs.removing = false;
      }
    }
  }

  // Update removal splash/earth particles
  for (let i = gameState.removalParticles.length - 1; i >= 0; i--) {
    const p = gameState.removalParticles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 120 * dt;
    p.alpha -= dt * 2.1;
    if (p.alpha <= 0) {
      gameState.removalParticles.splice(i, 1);
    }
  }

  // Update Phase 5 switch activation/deactivation animations
  for (const sw of gameState.switches) {
    if (!sw.isAnimating) continue;
    const speed = 2.6;
    if (sw.isActive) {
      sw.animProgress = Math.min(1, sw.animProgress + dt * speed);
      if (sw.animProgress >= 1) {
        sw.isAnimating = false;
        sw.activationStatus = "active";
      }
    } else {
      sw.animProgress = Math.max(0, sw.animProgress - dt * speed);
      if (sw.animProgress <= 0) {
        sw.isAnimating = false;
        sw.activationStatus = "inactive";
      }
    }
  }

  // Update switch feedback message timer
  if (gameState.switchMessage.timer > 0) {
    gameState.switchMessage.timer = Math.max(0, gameState.switchMessage.timer - dt);
  }

  // Update floating resource consumption texts
  for (let i = gameState.floatingTexts.length - 1; i >= 0; i--) {
    const ft = gameState.floatingTexts[i];
    ft.y -= dt * 36;
    ft.alpha -= dt * 0.9;
    if (ft.alpha <= 0) {
      gameState.floatingTexts.splice(i, 1);
    }
  }

  // Phase 20: Update lightweight victory celebration sparkles
  for (const sp of gameState.victorySparkles) {
    sp.y -= sp.vy * dt;
    sp.x += Math.sin(gameState.ambientTime * 2 + sp.phase) * 18 * dt;
    if (sp.y < -12) {
      sp.y = GAME_HEIGHT + 12;
      sp.x = Math.random() * GAME_WIDTH;
    }
  }

  // Advance timer, weather, water-flow progress, and restoration while actively playing
  if (gameState.screen === "playing") {
    updateEnvironmentCondition(dt);

    if (!gameState.levelCompleted) {
      gameState.elapsedTime += dt;
      hudTimer.textContent = formatTime(gameState.elapsedTime);
    }

    if (gameState.water.isFlowing && !gameState.water.hasReachedDestination) {
      const hasWater = drainWaterReserve(dt);
      if (hasWater) {
        const level = getCurrentLevel();
        if (level.hasBranches) {
          updateBranchingWater(dt);
        } else {
          const maxProgress = getMaxAllowedWaterProgress();
          const terrainMult = getTerrainFlowMultiplier(level, gameState.water.flowProgress);
          if (gameState.water.flowProgress < maxProgress) {
            gameState.water.flowProgress = Math.min(
              maxProgress,
              gameState.water.flowProgress +
                dt * gameState.water.flowSpeed * terrainMult * getEnvironmentFlowMultiplier()
            );
          }
          checkDestinationReached();
        }
      }
    }

    // Phase 11: Update secondary ecosystem targets
    updateEcosystemTargets(dt);

    // Animate ecosystem restoration once water reaches the destination
    if (gameState.water.isDestinationActivated && !gameState.levelCompleted) {
      gameState.restorationProgress = Math.min(1, gameState.restorationProgress + dt * 0.9);
      if (gameState.restorationProgress >= 1 && areRequiredTargetsRestored()) {
        gameState.water.hasReachedDestination = true;
        completeLevel();
      }
    }
  }
}

// ---------------------------------------------------------
// 7. RENDERING (2D CARTOON NATURE ENVIRONMENT)
// ---------------------------------------------------------
function drawSkyAndSun() {
  const isMossy = getCurrentLevel().theme === "mossy";
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 320);

  if (isMossy) {
    // Warm golden-emerald canyon sky for Level 2
    skyGrad.addColorStop(0, "#38bdf8");
    skyGrad.addColorStop(0.6, "#a7f3d0");
    skyGrad.addColorStop(1, "#fef3c7");
  } else {
    skyGrad.addColorStop(0, "#67c6f3");
    skyGrad.addColorStop(0.65, "#bae6fd");
    skyGrad.addColorStop(1, "#e0f7e9");
  }

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, GAME_WIDTH, 320);

  // Warm cartoon sun
  const sunX = isMossy ? 220 : 1090;
  ctx.save();
  ctx.fillStyle = "rgba(253, 224, 71, 0.28)";
  ctx.beginPath();
  ctx.arc(sunX, 95, 68, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(sunX, 95, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.arc(28, -10, 32, 0, Math.PI * 2);
  ctx.arc(62, -2, 25, 0, Math.PI * 2);
  ctx.arc(30, 10, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawClouds() {
  const clouds = [
    { baseX: 160, y: 90, scale: 1.0 },
    { baseX: 540, y: 65, scale: 0.85 },
    { baseX: 900, y: 115, scale: 1.1 },
  ];

  for (const cloud of clouds) {
    const x = ((cloud.baseX + gameState.cloudOffset) % (GAME_WIDTH + 220)) - 110;
    drawCloud(x, cloud.y, cloud.scale);
  }
}

function drawMountains() {
  // Far mountain range (cool misty blue-green)
  ctx.save();
  ctx.fillStyle = "#7aa5b8";
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(130, 118);
  ctx.lineTo(275, 220);
  ctx.lineTo(430, 96);
  ctx.lineTo(610, 215);
  ctx.lineTo(790, 112);
  ctx.lineTo(960, 225);
  ctx.lineTo(1140, 128);
  ctx.lineTo(GAME_WIDTH, 210);
  ctx.lineTo(GAME_WIDTH, 280);
  ctx.lineTo(0, 280);
  ctx.closePath();
  ctx.fill();

  // Snow / mist caps on tallest far peaks
  ctx.fillStyle = "rgba(248, 250, 252, 0.8)";
  const peaks = [
    [130, 118, 38, 32],
    [430, 96, 46, 38],
    [790, 112, 42, 34],
    [1140, 128, 34, 28],
  ];
  for (const [px, py, w, h] of peaks) {
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - w, py + h);
    ctx.lineTo(px - w * 0.3, py + h * 0.72);
    ctx.lineTo(px, py + h * 0.95);
    ctx.lineTo(px + w * 0.35, py + h * 0.7);
    ctx.lineTo(px + w, py + h);
    ctx.closePath();
    ctx.fill();
  }

  // Closer mountain ridge (richer forest-teal)
  ctx.fillStyle = "#4d7c6f";
  ctx.beginPath();
  ctx.moveTo(0, 265);
  ctx.lineTo(95, 170);
  ctx.lineTo(235, 240);
  ctx.lineTo(360, 155);
  ctx.lineTo(525, 245);
  ctx.lineTo(695, 165);
  ctx.lineTo(865, 245);
  ctx.lineTo(1035, 175);
  ctx.lineTo(1210, 240);
  ctx.lineTo(GAME_WIDTH, 215);
  ctx.lineTo(GAME_WIDTH, 285);
  ctx.lineTo(0, 285);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawRollingHillsAndGround() {
  const isMossy = getCurrentLevel().theme === "mossy";

  // Distant hills (lush green on left, warmer dry tones on right)
  const hillGrad = ctx.createLinearGradient(0, 180, GAME_WIDTH, 260);
  if (isMossy) {
    hillGrad.addColorStop(0, "#10b981");
    hillGrad.addColorStop(0.55, "#4d7c0f");
    hillGrad.addColorStop(1, "#b45309");
  } else {
    hillGrad.addColorStop(0, "#4ade80");
    hillGrad.addColorStop(0.55, "#65a30d");
    hillGrad.addColorStop(1, "#ca8a04");
  }

  ctx.fillStyle = hillGrad;
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.quadraticCurveTo(220, 175, 470, 238);
  ctx.quadraticCurveTo(760, 178, 1010, 232);
  ctx.quadraticCurveTo(1160, 198, GAME_WIDTH, 242);
  ctx.lineTo(GAME_WIDTH, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();

  // Midground forest meadow transitioning to dry ecosystem soil
  const groundGrad = ctx.createLinearGradient(0, 260, GAME_WIDTH, 260);
  if (isMossy) {
    groundGrad.addColorStop(0, "#15803d");
    groundGrad.addColorStop(0.45, "#3f6212");
    groundGrad.addColorStop(0.75, "#92400e");
    groundGrad.addColorStop(1, "#a16207");
  } else {
    groundGrad.addColorStop(0, "#22c55e");
    groundGrad.addColorStop(0.45, "#4d7c0f");
    groundGrad.addColorStop(0.75, "#a16207");
    groundGrad.addColorStop(1, "#b45309");
  }

  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 250, GAME_WIDTH, GAME_HEIGHT - 250);

  // Soft meadow & soil contours
  ctx.fillStyle = "rgba(134, 239, 172, 0.14)";
  ctx.beginPath();
  ctx.ellipse(250, 560, 270, 80, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(163, 230, 53, 0.1)";
  ctx.beginPath();
  ctx.ellipse(580, 320, 220, 55, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(120, 53, 15, 0.25)";
  ctx.beginPath();
  ctx.ellipse(1060, 580, 240, 90, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCartoonTree(x, y, scale, foliageColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Trunk
  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.roundRect(-10, 10, 20, 52, 6);
  ctx.fill();

  // Layered foliage
  ctx.fillStyle = foliageColor;
  ctx.beginPath();
  ctx.arc(0, -10, 34, 0, Math.PI * 2);
  ctx.arc(-24, 8, 24, 0, Math.PI * 2);
  ctx.arc(24, 8, 24, 0, Math.PI * 2);
  ctx.fill();

  // Highlight
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.beginPath();
  ctx.arc(-10, -20, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawRock(x, y, rx, ry, color = "#64748b") {
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Highlight
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.beginPath();
  ctx.ellipse(-rx * 0.25, -ry * 0.28, rx * 0.45, ry * 0.3, -0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawPineTree(x, y, scale, foliageColor = "#166534") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Trunk
  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.roundRect(-7, 16, 14, 34, 4);
  ctx.fill();

  // Three stacked pine tiers
  ctx.fillStyle = foliageColor;
  const tiers = [
    [0, -48, 22, 32],
    [0, -28, 30, 34],
    [0, -6, 36, 34],
  ];
  for (const [tx, ty, halfW, h] of tiers) {
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - halfW, ty + h);
    ctx.lineTo(tx + halfW, ty + h);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawBush(x, y, scale = 1, color = "#16a34a") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-16, 4, 15, 0, Math.PI * 2);
  ctx.arc(0, -4, 19, 0, Math.PI * 2);
  ctx.arc(17, 4, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.beginPath();
  ctx.arc(-4, -9, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawFlowerCluster(x, y, petalColor = "#f472b6") {
  ctx.save();
  ctx.translate(x, y);

  // Small green leaves
  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.ellipse(-5, 4, 6, 3, -0.4, 0, Math.PI * 2);
  ctx.ellipse(5, 4, 6, 3, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // 5 petals
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * 5, Math.sin(angle) * 5 - 3, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(0, -3, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawGrassTuft(x, y, color = "#15803d") {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-5, -10, -8, -14);
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(0, -12, 1, -17);
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(6, -9, 9, -13);
  ctx.stroke();

  ctx.restore();
}

function drawDecorativeLog(x, y, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Log body
  ctx.fillStyle = "#78350f";
  ctx.beginPath();
  ctx.roundRect(-34, -10, 68, 20, 9);
  ctx.fill();

  // Bark highlight
  ctx.fillStyle = "#92400e";
  ctx.beginPath();
  ctx.roundRect(-28, -6, 52, 6, 4);
  ctx.fill();

  // Cut end ring
  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.ellipse(30, 0, 5, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Small moss patch on log
  ctx.fillStyle = "#4ade80";
  ctx.beginPath();
  ctx.ellipse(-10, -8, 12, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ---------------------------------------------------------
// DECORATIVE ENVIRONMENT OBJECTS (SEPARATE FROM GAMEPLAY OBSTACLES)
// ---------------------------------------------------------
function drawForestAndRocks() {
  // Background pine trees along the upper hillside
  drawPineTree(55, 220, 0.85, "#166534");
  drawPineTree(135, 200, 0.9, "#15803d");
  drawPineTree(255, 210, 0.8, "#166534");
  drawPineTree(410, 205, 0.78, "#3f6212");
  drawPineTree(615, 208, 0.72, "#4d7c0f");
  drawPineTree(810, 212, 0.7, "#65a30d");

  // Healthy green deciduous trees near the river source & meadow
  drawCartoonTree(75, 265, 1.0, "#15803d");
  drawCartoonTree(195, 232, 0.85, "#16a34a");
  drawCartoonTree(325, 245, 0.92, "#22c55e");
  drawCartoonTree(85, 595, 1.1, "#166534");
  drawCartoonTree(260, 625, 0.9, "#15803d");

  // Mid-valley trees
  drawCartoonTree(520, 230, 0.82, "#4d7c0f");
  drawCartoonTree(695, 242, 0.75, "#65a30d");

  // Bushes
  drawBush(125, 315, 0.95, "#16a34a");
  drawBush(370, 280, 0.85, "#22c55e");
  drawBush(175, 620, 1.05, "#15803d");
  drawBush(470, 610, 0.9, "#4d7c0f");
  drawBush(680, 290, 0.75, "#65a30d");

  // Decorative logs (purely scenic, separate from future obstacles)
  drawDecorativeLog(365, 555, -0.14);
  drawDecorativeLog(640, 295, 0.1);

  // Decorative rocks along the riverbanks and meadow
  drawRock(230, 505, 24, 15, "#64748b");
  drawRock(260, 514, 14, 10, "#94a3b8");
  drawRock(430, 310, 22, 14, "#475569");
  drawRock(590, 560, 28, 17, "#64748b");
  drawRock(622, 568, 16, 11, "#94a3b8");
  drawRock(815, 315, 25, 15, "#78716c");
  drawRock(930, 585, 28, 17, "#78716c");
  drawRock(965, 594, 15, 10, "#a8a29e");

  // Grass tufts (lush green on left, dry golden-brown near destination)
  const grassSpots = [
    [150, 540, "#16a34a"],
    [300, 485, "#15803d"],
    [415, 590, "#4d7c0f"],
    [545, 325, "#65a30d"],
    [720, 560, "#854d0e"],
    [910, 355, "#a16207"],
    [1020, 605, "#854d0e"],
    [1185, 565, "#92400e"],
  ];
  for (const [gx, gy, gColor] of grassSpots) {
    drawGrassTuft(gx, gy, gColor);
  }

  // Colorful wildflowers on the lush side of the valley
  drawFlowerCluster(210, 560, "#f472b6");
  drawFlowerCluster(240, 578, "#fde047");
  drawFlowerCluster(315, 515, "#c084fc");
  drawFlowerCluster(495, 585, "#fb7185");
  drawFlowerCluster(530, 350, "#facc15");
  drawFlowerCluster(735, 485, "#f472b6");

  // Level 2 extra mossy bend details (separate from gameplay obstacles)
  if (getCurrentLevel().theme === "mossy") {
    drawPineTree(940, 225, 0.78, "#3f6212");
    drawBush(290, 560, 1.0, "#15803d");
    drawBush(740, 240, 0.9, "#4d7c0f");
    drawDecorativeLog(500, 610, 0.08);
    drawRock(735, 585, 32, 18, "#475569");
    drawRock(330, 260, 24, 15, "#64748b");
    drawFlowerCluster(310, 580, "#38bdf8");
    drawFlowerCluster(665, 295, "#fde047");
  }
}

function drawWaterSegmentAlongCurve(p0, p1, p2, p3, progress, showChevrons = true) {
  if (progress <= 0.01) return;

  const steps = Math.max(8, Math.floor(progress * 36));
  const traceSubpath = (yOffset = 0) => {
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * progress;
      const pt = getPointOnCubicBezier(t, p0, p1, p2, p3);
      const wave = Math.sin(t * 20 - gameState.ambientTime * 4) * 1.4;
      if (i === 0) ctx.moveTo(pt.x, pt.y + yOffset);
      else ctx.lineTo(pt.x, pt.y + yOffset + wave);
    }
    ctx.stroke();
  };

  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 44;
  traceSubpath(0);

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 24;
  traceSubpath(0);

  ctx.setLineDash([18, 24]);
  ctx.lineDashOffset = -gameState.waterOffset * 0.8;
  ctx.strokeStyle = "rgba(224, 242, 254, 0.78)";
  ctx.lineWidth = 4;
  traceSubpath(-2);
  ctx.setLineDash([]);

  if (showChevrons) {
    const count = 4;
    for (let i = 0; i < count; i++) {
      const rawT = ((i / count) + gameState.ambientTime * 0.18) % 1;
      if (rawT > progress - 0.04) continue;
      const pos = getPointOnCubicBezier(rawT, p0, p1, p2, p3);
      const angle = getTangentOnCubicBezier(rawT, p0, p1, p2, p3);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(angle);
      ctx.strokeStyle = "rgba(240, 249, 255, 0.78)";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(4, 0);
      ctx.lineTo(-6, 6);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawBranchingRiverPaths(level) {
  const { source, fork, branches } = level;
  const bState = gameState.branching;

  // Trunk curve (Source -> Fork)
  const trunkP0 = { x: source.x + 25, y: source.y };
  const trunkP1 = { x: source.x + 110, y: source.y - 10 };
  const trunkP2 = { x: fork.x - 90, y: fork.y + 10 };
  const trunkP3 = { x: fork.x, y: fork.y };

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 1. Draw Trunk bed & water
  ctx.strokeStyle = "#78350f";
  ctx.lineWidth = 74;
  ctx.beginPath();
  ctx.moveTo(trunkP0.x, trunkP0.y);
  ctx.bezierCurveTo(trunkP1.x, trunkP1.y, trunkP2.x, trunkP2.y, trunkP3.x, trunkP3.y);
  ctx.stroke();

  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 58;
  ctx.stroke();

  drawWaterSegmentAlongCurve(trunkP0, trunkP1, trunkP2, trunkP3, bState.trunkProgress, true);

  // 2. Draw Each Branch (North Ridge & South Canyon)
  for (const branch of branches) {
    const { p0, p1, p2, p3 } = branch.curve;
    const isSelected = bState.selectedBranchId === branch.id;
    const isHovered = bState.hoveredBranchId === branch.id;
    const blocked = isBranchBlocked(branch.id);
    const progress = bState.branchProgress[branch.id] || 0;

    // Selection / hover outer halo
    if (isSelected || isHovered) {
      ctx.strokeStyle = isSelected ? "rgba(253, 224, 71, 0.55)" : "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 80;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
      ctx.stroke();
    }

    // Earthen bank & dry bed
    ctx.strokeStyle = isSelected ? "#78350f" : "#57534e";
    ctx.lineWidth = 68;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
    ctx.stroke();

    ctx.strokeStyle = blocked ? "#b45309" : "#d97706";
    ctx.lineWidth = 52;
    ctx.stroke();

    // Flowing water along this branch
    drawWaterSegmentAlongCurve(p0, p1, p2, p3, progress, isSelected);

    // Clickable Branch Selector Pill
    const lx = branch.labelPos.x;
    const ly = branch.labelPos.y;
    ctx.fillStyle = isSelected
      ? "rgba(20, 83, 45, 0.92)"
      : "rgba(30, 41, 59, 0.88)";
    ctx.strokeStyle = isSelected
      ? "#fde047"
      : isHovered
        ? "#e2e8f0"
        : blocked
          ? "#f87171"
          : "#4ade80";
    ctx.lineWidth = isSelected || isHovered ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(lx - 95, ly - 20, 190, 40, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSelected ? "#fde047" : "#f8fafc";
    ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const statusWord = blocked ? "BLOCKED" : "OPEN";
    const prefix = isSelected ? "★ " : "";
    ctx.fillText(`${prefix}${branch.name} • ${statusWord}`, lx, ly);
  }

  // 3. Clickable River Fork Diverter at fork position
  const forkHovered = bState.hoveredBranchId === "fork";
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = forkHovered ? "#fde047" : "#38bdf8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(fork.x, fork.y, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Arrow pointing toward selected branch (up-right for north, straight for central, down-right for south)
  const dirAngle =
    bState.selectedBranchId === "north"
      ? -0.65
      : bState.selectedBranchId === "central"
        ? 0
        : 0.65;
  ctx.save();
  ctx.translate(fork.x, fork.y);
  ctx.rotate(dirAngle);
  ctx.strokeStyle = "#fde047";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.lineTo(10, 0);
  ctx.moveTo(3, -7);
  ctx.lineTo(10, 0);
  ctx.lineTo(3, 7);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#e0f2fe";
  ctx.font = "bold 11px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("FORK (Click)", fork.x, fork.y - 35);

  ctx.restore();
}

function drawRiverPath(level) {
  if (level.hasBranches) {
    drawBranchingRiverPaths(level);
    return;
  }

  const { p0, p1, p2, p3 } = getRiverCurvePoints(level);
  const progress = gameState.water.flowProgress;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 1. Full earthen riverbank & dry sandy riverbed
  ctx.strokeStyle = "#78350f";
  ctx.lineWidth = 78;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
  ctx.stroke();

  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 62;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
  ctx.stroke();

  // Subtle dry riverbed guide ahead of the water
  ctx.setLineDash([12, 14]);
  ctx.strokeStyle = "rgba(146, 64, 14, 0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // 2. Flowing blue water up to current flowProgress
  if (progress > 0.01) {
    const steps = Math.max(8, Math.floor(progress * 48));

    const traceWaterSubpath = (yOffset = 0) => {
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * progress;
        const pt = getPointOnCubicBezier(t, p0, p1, p2, p3);
        const wave = Math.sin(t * 24 - gameState.ambientTime * 4) * 1.6;
        if (i === 0) {
          ctx.moveTo(pt.x, pt.y + yOffset);
        } else {
          ctx.lineTo(pt.x, pt.y + yOffset + wave);
        }
      }
      ctx.stroke();
    };

    // Deep blue water base
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 48;
    traceWaterSubpath(0);

    // Brighter mid-stream blue water
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 28;
    traceWaterSubpath(0);

    // Animated water wave streaks
    ctx.setLineDash([20, 26]);
    ctx.lineDashOffset = -gameState.waterOffset * 0.85;
    ctx.strokeStyle = "rgba(224, 242, 254, 0.78)";
    ctx.lineWidth = 5;
    traceWaterSubpath(-3);

    ctx.setLineDash([12, 32]);
    ctx.lineDashOffset = -gameState.waterOffset * 0.6 + 16;
    ctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
    ctx.lineWidth = 3;
    traceWaterSubpath(7);
    ctx.setLineDash([]);

    // 3. Subtle animated flow-direction indicators (chevrons gliding downstream)
    const indicatorCount = 6;
    for (let i = 0; i < indicatorCount; i++) {
      const rawT = ((i / indicatorCount) + gameState.ambientTime * 0.16) % 1;
      if (rawT > progress - 0.03) continue;

      const pos = getPointOnCubicBezier(rawT, p0, p1, p2, p3);
      const angle = getTangentOnCubicBezier(rawT, p0, p1, p2, p3);

      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(angle);
      ctx.strokeStyle = "rgba(240, 249, 255, 0.72)";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(4, 0);
      ctx.lineTo(-6, 6);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Foaming water front while advancing toward destination
    if (progress < 0.99) {
      const front = getPointOnCubicBezier(progress, p0, p1, p2, p3);
      const ripplePulse = (gameState.ambientTime * 2.2) % 1;
      ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
      ctx.beginPath();
      ctx.arc(front.x, front.y, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(224, 242, 254, ${0.85 - ripplePulse * 0.7})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(front.x, front.y, 14 + ripplePulse * 14, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawButterflies() {
  for (const b of gameState.butterflies) {
    const t = gameState.ambientTime * b.speed + b.phase;
    const x = b.baseX + Math.sin(t) * 26;
    const y = b.baseY + Math.cos(t * 1.6) * 14;
    const wingFlap = 0.45 + Math.abs(Math.sin(t * 7)) * 0.65;

    ctx.save();
    ctx.translate(x, y);

    // Left & right cartoon wings
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.ellipse(-5 * wingFlap, -3, 6 * wingFlap, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(5 * wingFlap, -3, 6 * wingFlap, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.8, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

function drawRiverSource(level) {
  const { x, y, radius } = level.source;
  const isHovered = gameState.mouse.hoverTarget === "source";

  ctx.save();

  // Stone rim around spring
  drawRock(x - 42, y - 34, 24, 18, "#475569");
  drawRock(x + 36, y - 38, 22, 16, "#64748b");
  drawRock(x - 38, y + 40, 26, 17, "#475569");

  // Outer water glow
  ctx.fillStyle = isHovered ? "rgba(125, 211, 252, 0.45)" : "rgba(56, 189, 248, 0.25)";
  ctx.beginPath();
  ctx.arc(x, y, radius + 12, 0, Math.PI * 2);
  ctx.fill();

  // Main flowing blue water pool
  const waterGrad = ctx.createRadialGradient(x - 12, y - 12, 8, x, y, radius);
  waterGrad.addColorStop(0, "#7dd3fc");
  waterGrad.addColorStop(0.65, "#0ea5e9");
  waterGrad.addColorStop(1, "#0369a1");

  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Animated water ripples continuously emerging from the source
  for (let i = 0; i < 2; i++) {
    const pulse = (gameState.waterOffset * 0.035 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(224, 242, 254, ${0.8 - pulse * 0.7})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 12 + pulse * (radius - 14), 0, Math.PI * 2);
    ctx.stroke();
  }

  // Continuous spring droplets entering from the left side
  for (let i = 0; i < 3; i++) {
    const dropPhase = (gameState.ambientTime * 1.6 + i * 0.33) % 1;
    const dx = x - 26 + dropPhase * 34;
    const dy = y - 14 + Math.sin(dropPhase * Math.PI) * -6 + i * 10;
    ctx.fillStyle = `rgba(224, 242, 254, ${1 - dropPhase * 0.6})`;
    ctx.beginPath();
    ctx.arc(dx, dy, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Short flowing stream emerging from the source
  ctx.strokeStyle = "#0ea5e9";
  ctx.lineWidth = 34;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + radius - 12, y);
  ctx.quadraticCurveTo(x + radius + 35, y - 8, x + radius + 68, y - 10);
  ctx.stroke();

  // Label
  ctx.fillStyle = "#f0f9ff";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("RIVER SOURCE", x, y - radius - 22);

  ctx.restore();
}

function drawObstacles() {
  if (gameState.screen !== "playing") return;

  const blockingObs = getBlockingObstacle();

  for (const obs of gameState.obstacles) {
    if (obs.removed && !obs.removing) continue;

    const locked = !obs.removed && isObstacleLocked(obs);
    const isBlocking = !obs.removed && blockingObs && blockingObs.id === obs.id;
    const isHovered = !obs.removed && gameState.hoveredObstacleId === obs.id;
    const scale = obs.removing ? Math.max(0.05, 1 - obs.removeProgress) : isHovered && !locked ? 1.08 : 1;
    const alpha = obs.removing ? Math.max(0, 1 - obs.removeProgress) : locked ? 0.78 : 1;

    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    // Interactive target ring: gray if locked, red/amber if actively blocking, gold if clearable
    const pulse = 0.5 + 0.5 * Math.sin(gameState.ambientTime * 4);
    ctx.strokeStyle = locked
      ? "rgba(148, 163, 184, 0.85)"
      : isHovered
        ? "#fde047"
        : isBlocking
          ? `rgba(248, 113, 113, ${0.55 + pulse * 0.4})`
          : `rgba(254, 240, 138, ${0.4 + pulse * 0.35})`;
    ctx.lineWidth = isHovered ? 4 : 2.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, obs.radius + 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (obs.type === "rock") {
      // Heavy river boulder obstacle
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.arc(0, 2, obs.radius - 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#64748b";
      ctx.beginPath();
      ctx.ellipse(-5, -4, obs.radius * 0.72, obs.radius * 0.58, -0.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
      ctx.beginPath();
      ctx.ellipse(-10, -12, 11, 6, -0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (obs.type === "log") {
      // Fallen timber blocking across the river
      ctx.save();
      ctx.rotate(obs.angle + Math.PI / 2);
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.roundRect(-38, -14, 76, 28, 12);
      ctx.fill();

      ctx.fillStyle = "#92400e";
      ctx.beginPath();
      ctx.roundRect(-30, -8, 56, 8, 5);
      ctx.fill();

      ctx.fillStyle = "#fde68a";
      ctx.beginPath();
      ctx.ellipse(34, 0, 6, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (obs.type === "mud") {
      // Thick mud block mound
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.ellipse(0, 4, obs.radius, obs.radius * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#92400e";
      ctx.beginPath();
      ctx.ellipse(-4, -3, obs.radius * 0.76, obs.radius * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#b45309";
      ctx.beginPath();
      ctx.ellipse(-10, -8, 10, 6, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (obs.type === "boulder_cluster") {
      // Phase 13: Twin Boulder Cluster blocking shared river trunk
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(-13, 4, 21, 0, Math.PI * 2);
      ctx.arc(14, -2, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#64748b";
      ctx.beginPath();
      ctx.arc(-15, 0, 14, 0, Math.PI * 2);
      ctx.arc(12, -5, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
      ctx.beginPath();
      ctx.ellipse(-19, -7, 7, 4, -0.3, 0, Math.PI * 2);
      ctx.ellipse(8, -11, 6, 3.5, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (obs.type === "beaver_dam") {
      // Phase 13: Interwoven Beaver Dam (timber + mud)
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.ellipse(0, 4, obs.radius, obs.radius * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-26, -10);
      ctx.lineTo(24, 12);
      ctx.moveTo(-24, 12);
      ctx.lineTo(26, -8);
      ctx.moveTo(-14, -18);
      ctx.lineTo(14, 16);
      ctx.stroke();

      ctx.fillStyle = "#92400e";
      ctx.beginPath();
      ctx.ellipse(0, -2, 16, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Lock badge or Blocking tag
    if (locked && !obs.removing) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
      ctx.beginPath();
      ctx.arc(obs.radius - 4, -obs.radius + 4, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "12px 'Segoe UI Emoji', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🔒", obs.radius - 4, -obs.radius + 5);
    } else if (isBlocking && !obs.removing) {
      ctx.fillStyle = "rgba(153, 27, 27, 0.88)";
      ctx.beginPath();
      ctx.roundRect(-36, obs.radius + 10, 72, 18, 9);
      ctx.fill();
      ctx.fillStyle = "#fecaca";
      ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("BLOCKING", 0, obs.radius + 19);
    }

    // Hover label
    if (isHovered && !obs.removing) {
      ctx.globalAlpha = 1;
      const labelText = locked
        ? "🔒 Locked (Need Switch)"
        : `Clear +${obs.points} (-${obs.toolCost || 1} 🔧)`;
      const boxW = locked ? 156 : 132;

      ctx.fillStyle = "rgba(15, 38, 24, 0.9)";
      ctx.beginPath();
      ctx.roundRect(-boxW / 2, -obs.radius - 34, boxW, 22, 11);
      ctx.fill();

      ctx.fillStyle = locked ? "#fca5a5" : "#fde047";
      ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(labelText, 0, -obs.radius - 23);
    }

    ctx.restore();
  }
}

function drawRemovalParticles() {
  for (const p of gameState.removalParticles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawEcosystemTargets() {
  if (gameState.screen !== "playing") return;

  for (const target of gameState.ecosystemTargets) {
    const { x, y, radius, isRestored, restoreProgress } = target;

    ctx.save();
    ctx.translate(x, y);

    // Outer status ring
    ctx.strokeStyle = isRestored ? "#4ade80" : "rgba(251, 191, 36, 0.7)";
    ctx.lineWidth = isRestored ? 3 : 2;
    ctx.setLineDash(isRestored ? [] : [5, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, radius + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (!isRestored) {
      // Dry / parched target appearance
      ctx.fillStyle = "#92400e";
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, -6);
      ctx.lineTo(0, 4);
      ctx.lineTo(14, -8);
      ctx.stroke();
    } else {
      // Restored lush appearance based on target type
      const p = Math.max(0.2, restoreProgress);
      if (target.type === "dry_pond" || target.type === "wetland") {
        ctx.fillStyle = "#16a34a";
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = target.type === "wetland" ? "#0284c7" : "#0ea5e9";
        ctx.beginPath();
        ctx.arc(0, 0, (radius - 7) * p, 0, Math.PI * 2);
        ctx.fill();

        if (target.type === "wetland") {
          drawGrassTuft(-14, 6, "#15803d");
          drawGrassTuft(14, 4, "#15803d");
        }
      } else if (target.type === "fish_habitat") {
        ctx.fillStyle = "#0369a1";
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(0, 0, (radius - 6) * p, 0, Math.PI * 2);
        ctx.fill();

        // Little swimming cartoon fish
        const swimX = Math.sin(gameState.ambientTime * 2.5) * 9;
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.ellipse(swimX, 0, 8, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(swimX - 7, 0);
        ctx.lineTo(swimX - 13, -4);
        ctx.lineTo(swimX - 13, 4);
        ctx.closePath();
        ctx.fill();
      } else if (target.type === "agriculture") {
        ctx.fillStyle = "#65a30d";
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        // Neat green crop rows
        ctx.strokeStyle = "#86efac";
        ctx.lineWidth = 3;
        for (let row = -12; row <= 12; row += 8) {
          ctx.beginPath();
          ctx.moveTo(-16 * p, row);
          ctx.lineTo(16 * p, row);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#16a34a";
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#4ade80";
        ctx.beginPath();
        ctx.arc(0, 0, (radius - 8) * p, 0, Math.PI * 2);
        ctx.fill();

        // Small blooms inside restored patch
        drawFlowerCluster(-10, -4, "#f472b6");
        drawFlowerCluster(10, 4, "#fde047");
      }
    }

    // Small target name label
    ctx.fillStyle = "rgba(15, 38, 24, 0.85)";
    ctx.beginPath();
    ctx.roundRect(-54, radius + 8, 108, 18, 9);
    ctx.fill();

    ctx.fillStyle = isRestored ? "#86efac" : "#fde68a";
    ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(isRestored ? `${target.name} ✓` : `${target.name} (DRY)`, 0, radius + 17);

    ctx.restore();
  }
}

function drawEnvironmentalEffects() {
  if (gameState.screen !== "playing") return;

  const weather = getCurrentWeather();
  ctx.save();

  if (weather.id === "rainfall") {
    // Cool rainy atmosphere tint
    ctx.fillStyle = "rgba(14, 116, 144, 0.12)";
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Lightweight diagonal rain streaks (32 lines, zero particle allocations)
    ctx.strokeStyle = "rgba(224, 242, 254, 0.45)";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (let i = 0; i < 32; i++) {
      const rx = ((i * 83 + gameState.ambientTime * 210) % (GAME_WIDTH + 80)) - 40;
      const ry = ((i * 59 + gameState.ambientTime * 520) % (GAME_HEIGHT + 60)) - 30;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 10, ry + 22);
      ctx.stroke();
    }
  } else if (weather.id === "dry_weather") {
    // Warm dry heatwave tint
    ctx.fillStyle = "rgba(245, 158, 11, 0.12)";
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  } else if (weather.id === "high_water") {
    // Cool surge mist
    ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }

  ctx.restore();
}

function drawWeatherBadge() {
  if (gameState.screen !== "playing") return;

  const weather = getCurrentWeather();
  const text = `${weather.icon} ${weather.label} • ${weather.effectNote}`;
  const boxW = Math.max(230, text.length * 7.2 + 24);
  const x = 16;
  const y = 94;

  ctx.save();
  ctx.fillStyle = "rgba(15, 38, 24, 0.84)";
  ctx.strokeStyle = weather.badgeColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, boxW, 28, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 12, y + 14);
  ctx.restore();
}

function getCircuitProgress() {
  const obsTotal = gameState.obstacles.length;
  const obsDone = gameState.obstacles.filter((o) => o.removed).length;
  const targetTotal = gameState.ecosystemTargets.length;
  const targetDone = gameState.ecosystemTargets.filter((t) => t.isRestored).length;
  const total = obsTotal + targetTotal;
  return total > 0 ? Math.round(((obsDone + targetDone) / total) * 100) : 0;
}

function drawRestorationChecklist() {
  if (gameState.screen !== "playing" || gameState.ecosystemTargets.length === 0) return;

  const level = getCurrentLevel();
  const targets = gameState.ecosystemTargets;
  const completed = targets.filter((t) => t.isRestored).length;
  const total = targets.length;
  const overallPct = Math.round(
    (targets.reduce((sum, t) => sum + (t.isRestored ? 1 : t.restoreProgress), 0) / total) * 100
  );
  const extraRow = level.isFinalCircuit ? 20 : 0;
  const boxW = 248;
  const boxH = 38 + total * 22 + extraRow;
  const x = GAME_WIDTH - boxW - 16;
  const y = 66;

  ctx.save();
  ctx.fillStyle = "rgba(15, 38, 24, 0.86)";
  ctx.strokeStyle = "rgba(134, 239, 172, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, boxW, boxH, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#dcfce7";
  ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`Targets: ${completed}/${total} (${overallPct}%)`, x + 12, y + 14);

  // Overall progress bar
  ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
  ctx.beginPath();
  ctx.roundRect(x + 136, y + 9, 98, 10, 5);
  ctx.fill();

  if (overallPct > 0) {
    ctx.fillStyle = "#4ade80";
    ctx.beginPath();
    ctx.roundRect(x + 136, y + 9, (98 * overallPct) / 100, 10, 5);
    ctx.fill();
  }

  // Individual target rows with mini progress bars
  targets.forEach((t, idx) => {
    const rowY = y + 34 + idx * 22;
    ctx.fillStyle = t.isRestored ? "#86efac" : t.isReceivingWater ? "#7dd3fc" : "#fde68a";
    ctx.font = "11px 'Trebuchet MS', sans-serif";
    ctx.fillText(`${t.isRestored ? "✓" : "○"} ${t.name}`, x + 12, rowY);

    // Mini individual progress bar
    const barX = x + 162;
    const barW = 72;
    ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
    ctx.beginPath();
    ctx.roundRect(barX, rowY - 4, barW, 8, 4);
    ctx.fill();

    const pct = t.isRestored ? 1 : t.restoreProgress;
    if (pct > 0) {
      ctx.fillStyle = t.isRestored ? "#4ade80" : "#38bdf8";
      ctx.beginPath();
      ctx.roundRect(barX, rowY - 4, barW * pct, 8, 4);
      ctx.fill();
    }
  });

  if (level.isFinalCircuit) {
    const circuitPct = getCircuitProgress();
    const rowY = y + 36 + total * 22;
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 11px 'Trebuchet MS', sans-serif";
    const stageLabel = level.isMultiStage
      ? `Stage ${gameState.finalChallenge.currentStageIndex + 1}/${FINAL_STAGES.length} • Circuit: ${circuitPct}%`
      : `Circuit Progress: ${circuitPct}%`;
    ctx.fillText(stageLabel, x + 12, rowY);
  }

  ctx.restore();
}

function drawDryEcosystem(level) {
  const { x, y, radius } = level.destination;
  const isHovered = gameState.mouse.hoverTarget === "destination";
  const isActivated = gameState.water.isDestinationActivated;
  const restore = gameState.restorationProgress;

  ctx.save();

  // Ground halo around destination: dry amber before water, lush green grass when restored
  if (isActivated && restore > 0) {
    ctx.fillStyle = `rgba(74, 222, 128, ${0.45 * restore})`;
    ctx.beginPath();
    ctx.arc(x, y, radius + 36 * restore, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = isActivated
    ? "rgba(56, 189, 248, 0.4)"
    : isHovered
      ? "rgba(251, 191, 36, 0.35)"
      : "rgba(180, 83, 9, 0.35)";
  ctx.beginPath();
  ctx.arc(x, y, radius + 10, 0, Math.PI * 2);
  ctx.fill();

  // Outer ring: transitions from dry earth to lush green grass bank
  ctx.fillStyle = isActivated ? "#16a34a" : "#92400e";
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Inner basin: dry cracked earth vs vibrant blue water pool
  ctx.fillStyle = isActivated ? "#0ea5e9" : "#b45309";
  ctx.beginPath();
  ctx.arc(x, y, radius - 12, 0, Math.PI * 2);
  ctx.fill();

  if (!isActivated) {
    // Dry soil cracks while waiting for water
    ctx.strokeStyle = "#451a03";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x - 32, y - 12);
    ctx.lineTo(x - 6, y + 4);
    ctx.lineTo(x + 28, y - 18);
    ctx.moveTo(x - 6, y + 4);
    ctx.lineTo(x + 8, y + 34);
    ctx.stroke();

    // Wilted dry sprout icon
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y + 18);
    ctx.quadraticCurveTo(x - 4, y - 8, x + 12, y - 18);
    ctx.stroke();

    ctx.fillStyle = "#a16207";
    ctx.beginPath();
    ctx.ellipse(x + 15, y - 15, 9, 5, 0.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Activated water ripple
    const pulse = (gameState.ambientTime * 1.4) % 1;
    ctx.strokeStyle = `rgba(224, 242, 254, ${0.85 - pulse * 0.7})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 16 + pulse * (radius - 22), 0, Math.PI * 2);
    ctx.stroke();

    // Blooming green plants & colorful flowers around the restored ecosystem
    const plantScale = Math.min(1, restore * 1.2);
    if (plantScale > 0.05) {
      const blooms = [
        [x - radius + 6, y - 24, "#f472b6"],
        [x + radius - 8, y - 28, "#fde047"],
        [x - radius + 12, y + 34, "#c084fc"],
        [x + radius - 10, y + 30, "#fb7185"],
      ];
      for (const [bx, by, bColor] of blooms) {
        drawGrassTuft(bx, by + 6, "#15803d");
        drawFlowerCluster(bx, by, bColor);
      }
    }
  }

  // Dashed target ring
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = isActivated
    ? "#86efac"
    : isHovered
      ? "#fde047"
      : "rgba(254, 243, 199, 0.65)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Label
  ctx.fillStyle = isActivated ? "#dcfce7" : "#fef3c7";
  ctx.font = "bold 15px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(isActivated ? "ECOSYSTEM RESTORED!" : "DRY ECOSYSTEM", x, y - radius - 18);

  ctx.restore();
}

function drawClickRipples() {
  for (const ripple of gameState.clickRipples) {
    ctx.save();
    ctx.strokeStyle = `rgba(224, 242, 254, ${ripple.alpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

// ---------------------------------------------------------
// PHASE 5: CONNECTED RIVER SECTIONS & ENVIRONMENTAL SWITCHES
// ---------------------------------------------------------
function drawConnectedRiverSections() {
  if (gameState.screen !== "playing") return;

  const channelSwitch = getSwitchBySection("channel");
  const secondarySwitch = getSwitchBySection("secondary_route");
  const gateSwitch = getSwitchBySection("river_gate");

  // 1. Small Water Channel (controlled by Wooden Lever)
  if (channelSwitch) {
    const p = channelSwitch.animProgress;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Dry earthen channel bed
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.moveTo(310, 355);
    ctx.quadraticCurveTo(360, 270, 475, 278);
    ctx.stroke();

    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(310, 355);
    ctx.quadraticCurveTo(360, 270, 475, 278);
    ctx.stroke();

    // Flowing blue water when active
    if (p > 0.02) {
      ctx.globalAlpha = p;
      ctx.strokeStyle = "#0ea5e9";
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(310, 355);
      ctx.quadraticCurveTo(360, 270, 475, 278);
      ctx.stroke();

      ctx.setLineDash([10, 14]);
      ctx.lineDashOffset = -gameState.waterOffset * 0.65;
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(310, 355);
      ctx.quadraticCurveTo(360, 270, 475, 278);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // 2. Secondary Water Route (controlled by Stone Pressure Switch)
  if (secondarySwitch) {
    const p = secondarySwitch.animProgress;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.strokeStyle = "#57534e";
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.moveTo(525, 405);
    ctx.quadraticCurveTo(645, 490, 775, 455);
    ctx.stroke();

    ctx.strokeStyle = "#a8a29e";
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(525, 405);
    ctx.quadraticCurveTo(645, 490, 775, 455);
    ctx.stroke();

    if (p > 0.02) {
      ctx.globalAlpha = p;
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(525, 405);
      ctx.quadraticCurveTo(645, 490, 775, 455);
      ctx.stroke();

      ctx.setLineDash([12, 16]);
      ctx.lineDashOffset = -gameState.waterOffset * 0.7;
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(525, 405);
      ctx.quadraticCurveTo(645, 490, 775, 455);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // 3. River Gate & Spillway (controlled by Water Gate Switch)
  if (gateSwitch) {
    const p = gateSwitch.animProgress;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Spillway channel
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.moveTo(870, 445);
    ctx.quadraticCurveTo(935, 385, 1005, 390);
    ctx.stroke();

    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(870, 445);
    ctx.quadraticCurveTo(935, 385, 1005, 390);
    ctx.stroke();

    if (p > 0.02) {
      ctx.globalAlpha = p;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(870, 445);
      ctx.quadraticCurveTo(935, 385, 1005, 390);
      ctx.stroke();

      ctx.setLineDash([10, 14]);
      ctx.lineDashOffset = -gameState.waterOffset * 0.75;
      ctx.strokeStyle = "#f0f9ff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(870, 445);
      ctx.quadraticCurveTo(935, 385, 1005, 390);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Physical sliding river gate at (925, 412)
    ctx.globalAlpha = 1;
    ctx.translate(925, 412);
    ctx.rotate(-0.45);
    const gateSlide = p * 22;

    // Gate posts
    ctx.fillStyle = "#475569";
    ctx.fillRect(-18, -16, 6, 32);
    ctx.fillRect(12, -16, 6, 32);

    // Gate barrier (slides up/open when active)
    ctx.fillStyle = p > 0.5 ? "#22c55e" : "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-14, -10 - gateSlide, 28, 20, 4);
    ctx.fill();

    ctx.restore();
  }

  // -------------------------------------------------------
  // Level 2 Connected River Sections ("Mossy Bend")
  // -------------------------------------------------------
  const mossySwitch = getSwitchBySection("mossy_channel");
  const canyonSwitch = getSwitchBySection("canyon_bypass");
  const bendGateSwitch = getSwitchBySection("bend_gate");

  if (mossySwitch) {
    const p = mossySwitch.animProgress;
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(350, 365);
    ctx.quadraticCurveTo(420, 275, 535, 295);
    ctx.stroke();

    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 16;
    ctx.stroke();

    if (p > 0.02) {
      ctx.globalAlpha = p;
      ctx.strokeStyle = "#0ea5e9";
      ctx.lineWidth = 15;
      ctx.stroke();
      ctx.setLineDash([10, 14]);
      ctx.lineDashOffset = -gameState.waterOffset * 0.65;
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  if (canyonSwitch) {
    const p = canyonSwitch.animProgress;
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#57534e";
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.moveTo(470, 420);
    ctx.quadraticCurveTo(590, 520, 725, 455);
    ctx.stroke();

    ctx.strokeStyle = "#a8a29e";
    ctx.lineWidth = 18;
    ctx.stroke();

    if (p > 0.02) {
      ctx.globalAlpha = p;
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 16;
      ctx.stroke();
      ctx.setLineDash([12, 16]);
      ctx.lineDashOffset = -gameState.waterOffset * 0.7;
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  if (bendGateSwitch) {
    const p = bendGateSwitch.animProgress;
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.moveTo(815, 385);
    ctx.quadraticCurveTo(915, 325, 995, 385);
    ctx.stroke();

    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 18;
    ctx.stroke();

    if (p > 0.02) {
      ctx.globalAlpha = p;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 16;
      ctx.stroke();
      ctx.setLineDash([10, 14]);
      ctx.lineDashOffset = -gameState.waterOffset * 0.75;
      ctx.strokeStyle = "#f0f9ff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Physical sliding gate at (895, 355)
    ctx.globalAlpha = 1;
    ctx.translate(895, 355);
    ctx.rotate(-0.2);
    const gateSlide = p * 22;
    ctx.fillStyle = "#475569";
    ctx.fillRect(-18, -16, 6, 32);
    ctx.fillRect(12, -16, 6, 32);
    ctx.fillStyle = p > 0.5 ? "#22c55e" : "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-14, -10 - gateSlide, 28, 20, 4);
    ctx.fill();
    ctx.restore();
  }

  // -------------------------------------------------------
  // Level 3 Connected Branch Sluice Visuals ("Boulder Gorge")
  // -------------------------------------------------------
  const northSluice = getSwitchBySection("north_sluice");
  if (northSluice) {
    const p = northSluice.animProgress;
    ctx.save();
    ctx.translate(745, 222);
    ctx.fillStyle = "#475569";
    ctx.fillRect(-18, -16, 6, 32);
    ctx.fillRect(12, -16, 6, 32);
    ctx.fillStyle = p > 0.5 ? "#22c55e" : "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-14, -10 - p * 20, 28, 20, 4);
    ctx.fill();
    ctx.restore();
  }

  const southGate = getSwitchBySection("south_gate");
  if (southGate) {
    const p = southGate.animProgress;
    ctx.save();
    ctx.translate(745, 555);
    ctx.fillStyle = "#475569";
    ctx.fillRect(-18, -16, 6, 32);
    ctx.fillRect(12, -16, 6, 32);
    ctx.fillStyle = p > 0.5 ? "#22c55e" : "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-14, -10 - p * 20, 28, 20, 4);
    ctx.fill();
    ctx.restore();
  }
}

function drawSwitches() {
  if (gameState.screen !== "playing") return;

  for (const sw of gameState.switches) {
    const locked = isSwitchLocked(sw);
    const isHovered = gameState.hoveredSwitchId === sw.id;
    const p = sw.animProgress;

    ctx.save();
    ctx.translate(sw.x, sw.y);
    if (locked) {
      ctx.globalAlpha = 0.68;
    }

    // Glow / highlight effect when activated or hovered
    if (!locked && (sw.isActive || isHovered)) {
      ctx.fillStyle = sw.isActive
        ? "rgba(74, 222, 128, 0.35)"
        : "rgba(253, 224, 71, 0.3)";
      ctx.beginPath();
      ctx.arc(0, 0, sw.radius + 10, 0, Math.PI * 2);
      ctx.fill();
    }

    // Interactive ring: gray dashed if locked, green if active, gold if hovered/available
    ctx.strokeStyle = locked
      ? "#94a3b8"
      : sw.isActive
        ? "#4ade80"
        : isHovered
          ? "#fde047"
          : "#e2e8f0";
    ctx.lineWidth = isHovered ? 3.5 : 2;
    if (locked) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, sw.radius + 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (sw.type === "wooden_lever") {
      // Wooden base platform
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.roundRect(-20, 4, 40, 14, 6);
      ctx.fill();

      // Lever arm tilts smoothly from -0.55 rad (inactive) to +0.55 rad (active)
      const leverAngle = -0.55 + p * 1.1;
      ctx.save();
      ctx.translate(0, 6);
      ctx.rotate(leverAngle);
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -24);
      ctx.stroke();

      // Handle knob: amber when inactive, bright green when active
      ctx.fillStyle = sw.isActive ? "#4ade80" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(0, -26, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (sw.type === "stone_pressure") {
      // Stone outer rim
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.roundRect(-22, -16, 44, 34, 10);
      ctx.fill();

      // Pressure plate depresses slightly when active
      const pressOffset = p * 5;
      ctx.fillStyle = sw.isActive ? "#22c55e" : "#94a3b8";
      ctx.beginPath();
      ctx.roundRect(-16, -12 + pressOffset, 32, 22, 7);
      ctx.fill();

      // Center rune dot
      ctx.fillStyle = sw.isActive ? "#dcfce7" : "#e2e8f0";
      ctx.beginPath();
      ctx.arc(0, -1 + pressOffset, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (sw.type === "water_gate") {
      // Valve housing
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();

      // Rotating wheel spokes
      ctx.save();
      ctx.rotate(p * Math.PI);
      ctx.strokeStyle = sw.isActive ? "#38bdf8" : "#f87171";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.moveTo(-15, 0);
      ctx.lineTo(15, 0);
      ctx.moveTo(0, -15);
      ctx.lineTo(0, 15);
      ctx.stroke();
      ctx.restore();

      // Center hub
      ctx.fillStyle = sw.isActive ? "#e0f2fe" : "#fecaca";
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Lock icon badge when switch is locked
    if (locked) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(30, 41, 59, 0.92)";
      ctx.beginPath();
      ctx.arc(sw.radius - 2, -sw.radius + 2, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "11px 'Segoe UI Emoji', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🔒", sw.radius - 2, -sw.radius + 3);
    }

    // Small status / hover label
    if (isHovered) {
      ctx.globalAlpha = 1;
      const hoverLabel = locked
        ? `🔒 ${sw.label} (Locked)`
        : sw.isActive
          ? `${sw.label} (ON)`
          : `${sw.label} (-${sw.energyCost || 0} ⚡)`;
      const boxW = Math.max(156, hoverLabel.length * 7.5 + 16);

      ctx.fillStyle = "rgba(15, 38, 24, 0.9)";
      ctx.beginPath();
      ctx.roundRect(-boxW / 2, -sw.radius - 34, boxW, 22, 11);
      ctx.fill();

      ctx.fillStyle = locked ? "#fca5a5" : sw.isActive ? "#86efac" : "#fde047";
      ctx.font = "bold 12px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(hoverLabel, 0, -sw.radius - 23);
    }

    ctx.restore();
  }
}

function drawSwitchFeedbackMessage() {
  if (gameState.screen !== "playing" || gameState.switchMessage.timer <= 0) return;

  const alpha = Math.min(1, gameState.switchMessage.timer * 1.5);
  ctx.save();
  ctx.globalAlpha = alpha;

  ctx.fillStyle = gameState.switchMessage.isActive
    ? "rgba(20, 83, 45, 0.9)"
    : "rgba(120, 53, 15, 0.9)";
  ctx.strokeStyle = gameState.switchMessage.isActive ? "#4ade80" : "#fbbf24";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.roundRect(GAME_WIDTH / 2 - 250, 108, 500, 36, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f0fdf4";
  ctx.font = "bold 14px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(gameState.switchMessage.text, GAME_WIDTH / 2, 126);

  ctx.restore();
}

function drawFloatingTexts() {
  for (const ft of gameState.floatingTexts) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.alpha);
    ctx.font = "bold 18px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }
}

function drawTerrainZones(level) {
  const zones = level.terrainZones || [];
  if (zones.length === 0) return;

  ctx.save();
  for (const zone of zones) {
    const info = TERRAIN_TYPES[zone.type];
    if (!info) continue;

    let curve;
    if (level.hasBranches && zone.branchId) {
      const branch = level.branches.find((b) => b.id === zone.branchId);
      if (!branch) continue;
      curve = branch.curve;
    } else if (!level.hasBranches && !zone.branchId) {
      curve = getRiverCurvePoints(level);
    } else {
      continue;
    }

    const midT = (zone.startT + zone.endT) * 0.5;
    const pt = getPointOnCubicBezier(midT, curve.p0, curve.p1, curve.p2, curve.p3);

    // Subtle terrain ground highlight under the river zone
    ctx.fillStyle = info.fillColor;
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y, 72, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Small elevation / terrain tag along the riverbank
    const tagY = zone.branchId === "north" ? pt.y - 52 : pt.y + 52;
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.beginPath();
    ctx.roundRect(pt.x - 36, tagY - 10, 72, 20, 10);
    ctx.fill();

    ctx.fillStyle = info.badgeColor;
    ctx.font = "bold 10px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(info.tag, pt.x, tagY);
  }
  ctx.restore();
}

function drawVictoryCelebration() {
  if (gameState.victorySparkles.length === 0) return;

  ctx.save();
  for (const sp of gameState.victorySparkles) {
    ctx.globalAlpha = 0.65 + 0.35 * Math.sin(gameState.ambientTime * 4 + sp.phase);
    ctx.fillStyle = sp.color;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawLevelBanner(level) {
  if (gameState.screen !== "playing") return;

  const activeBranchId = level.hasBranches ? gameState.branching.selectedBranchId : null;
  const activeProgress = level.hasBranches
    ? gameState.branching.branchProgress[activeBranchId] || 0
    : gameState.water.flowProgress;
  const currentTerrain = getTerrainAtProgress(level, activeProgress, activeBranchId);

  ctx.save();
  ctx.fillStyle = "rgba(15, 38, 24, 0.76)";
  ctx.beginPath();
  ctx.roundRect(GAME_WIDTH / 2 - 340, GAME_HEIGHT - 54, 680, 36, 18);
  ctx.fill();

  const levelTitle =
    level.isMultiStage && level.currentStage
      ? `Level ${level.id} (Stage ${level.currentStage.stageNumber}/${FINAL_STAGES.length}): ${level.currentStage.name}`
      : `Level ${level.id}: ${level.name}`;

  ctx.fillStyle = "#ecfdf5";
  ctx.font = "bold 14px 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    `${levelTitle}  •  Terrain: ${currentTerrain.label} (Elev ${currentTerrain.elevation})  •  ${currentTerrain.speedMultiplier.toFixed(1)}x Flow`,
    GAME_WIDTH / 2,
    GAME_HEIGHT - 36
  );
  ctx.restore();
}

function render() {
  const level = getCurrentLevel();

  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  drawSkyAndSun();
  drawClouds();
  drawMountains();
  drawRollingHillsAndGround();
  drawTerrainZones(level);
  drawConnectedRiverSections();
  drawRiverPath(level);
  drawObstacles();
  drawRemovalParticles();
  drawForestAndRocks();
  drawSwitches();
  drawRiverSource(level);
  drawEcosystemTargets();
  drawDryEcosystem(level);
  drawButterflies();
  drawEnvironmentalEffects();
  drawClickRipples();
  drawFloatingTexts();
  drawSwitchFeedbackMessage();
  drawWeatherBadge();
  drawRestorationChecklist();
  drawVictoryCelebration();
  drawLevelBanner(level);
}

// ---------------------------------------------------------
// 8. MAIN GAME LOOP (requestAnimationFrame)
// ---------------------------------------------------------
function gameLoop(timestamp) {
  if (!gameState.lastTimestamp) {
    gameState.lastTimestamp = timestamp;
  }

  // Cap delta time to avoid huge jumps when switching tabs
  const dt = Math.min((timestamp - gameState.lastTimestamp) / 1000, 0.1);
  gameState.lastTimestamp = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

// ---------------------------------------------------------
// 9. INITIALIZATION
// ---------------------------------------------------------
function init() {
  setupInputListeners();
  initLevelResources(getCurrentLevel());
  updateHUD();
  requestAnimationFrame(gameLoop);
}

init();
