/* ============================================================
   PLOT CONFIGURATION — EDIT THIS FILE TO CHANGE ANYTHING
   ============================================================
   This is the ONLY file you need to edit for:
   - Plot colors (Available / Booked / Registered / Villa)
   - Which plots are Booked / Registered / Villa
   - Price per sqft
   ============================================================ */

// 1. ───── COLORS ─────────────────────────────────────────────
// Change Tailwind color classes here. Format: bg-{color}-{shade}
// Examples: bg-emerald-500, bg-blue-600, bg-rose-500, bg-yellow-400
export const PLOT_COLORS = {
  available: {
    grid:   "bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-600",
    legend: "bg-emerald-500",
    filter: "bg-emerald-500 text-white",
    modal:  "bg-emerald-600",
  },
  booked: {
    grid:   "bg-amber-500 hover:bg-amber-400 text-white border-amber-600",
    legend: "bg-amber-500",
    filter: "bg-amber-500 text-white",
    modal:  "bg-amber-600",
  },
  registered: {
    grid:   "bg-red-500 text-white border-red-600 cursor-default",
    legend: "bg-red-500",
    filter: "bg-red-500 text-white",
    modal:  "bg-red-600",
  },
  villa: {
    grid:   "bg-violet-600 hover:bg-violet-500 text-white border-violet-700",
    legend: "bg-violet-600",
    filter: "bg-violet-600 text-white",
    modal:  "bg-violet-700",
  },
};

// 2. ───── PLOT STATUS LISTS ──────────────────────────────────
// Just add/remove plot numbers from these arrays.
export const REGISTERED_PLOTS: number[] = [11, 24];

export const BOOKED_PLOTS: number[] = [
  2, 3, 4, 5, 7, 9, 10, 12, 13,
  25, 27, 28, 29, 30,
  41, 42, 43, 45,
  60, 86, 87, 88, 92, 98, 99,
];

export const VILLA_PLOTS: number[] = [3, 27, 44];

// Corner plots (premium location).
export const CORNER_PLOTS: number[] = [
  1, 2, 9, 16, 23, 24, 42, 43, 60, 61,
  72, 73, 76, 80, 83, 87, 97, 98, 108, 116,
];

// 3. ───── PRICING ────────────────────────────────────────────
export const PRICE_PER_SQFT = 2299;
