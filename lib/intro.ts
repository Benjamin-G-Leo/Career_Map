// How long the first-visit intro plays, in milliseconds. The page timer, the converging
// stars and the artwork reveal all follow this one number, so changing it retimes the
// whole sequence together.
export const INTRO_MS = 7500;

// The animation was designed for 5 seconds; everything is scaled by this factor.
export const INTRO_SCALE = INTRO_MS / 5000;
