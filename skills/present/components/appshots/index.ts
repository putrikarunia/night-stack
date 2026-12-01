import type { Shot } from "../AppShot";

// One import per screen that scripts/appshot.mjs wrote, keyed by its id.
// Data files are .ts, not .json: JSON imports don't register on the Lunagraph canvas.
//
// import start from "./start";
// import review from "./review";

export const SHOTS: Record<string, Shot> = {
  // start,
  // review,
};
