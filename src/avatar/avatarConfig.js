/* ==========================================
   AVATAR CONFIG
   All coordinates are in the original avatar
   artwork space (1024 x 1536 px).
========================================== */

export const CANVAS = { w: 1024, h: 1536 };

/* Neck pivot the head turns around */
export const HEAD_PIVOT = { x: 512, y: 268 };

/* Eyes (used by the blink) */
export const EYES = [
  { cx: 472, cy: 140.5, rx: 20, ry: 8.5 },
  { cx: 536.5, cy: 138, rx: 20, ry: 8.5 },
];

/*
  Arms
  P    = elbow pivot (top of the visible forearm)
  E    = wrist end (where the hand attaches)
  rest = direction of the forearm at rest (degrees, 0 = pointing right,
         90 = pointing down)
  aim  = direction the hand points when it is raised
         left arm  -> up and to the right
         right arm -> up and to the left
*/
export const ARMS = {
  left: {
    P: { x: 309.5, y: 648 },
    E: { x: 334.5, y: 800 },
    elbowR: 33,
    side: 1,
  },
  right: {
    P: { x: 737.5, y: 635 },
    E: { x: 690, y: 809 },
    elbowR: 33,
    side: -1,
  },
};

export const HAND_LENGTH = 98;

/* Skin colours sampled from the artwork */
export const SKIN = {
  base: "#faa36e",
  light: "#fbb283",
  shade: "#e68f61",
  line: "#6e3b22",
};

/* Raised-arm poses (degrees above horizontal) */
export const POSE = {
  open: 50,
  closed: 19,
};

/* Head limits (degrees) */
export const HEAD = {
  yaw: 15,
  pitch: 8,
  roll: 3,
};
