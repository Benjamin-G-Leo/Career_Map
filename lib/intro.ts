// How long the first-visit intro plays, in milliseconds. The page timer, the converging
// stars and the artwork reveal all follow this one number, so changing it retimes the
// whole sequence together.
export const INTRO_MS = 10000;

// The animation was designed for 5 seconds; everything is scaled by this factor.
export const INTRO_SCALE = INTRO_MS / 5000;

// How long the artwork takes to dissolve while the home page fades in, once the intro ends.
export const LEAVE_MS = 1300;
