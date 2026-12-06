import { ARMS, CANVAS, HEAD, POSE } from "./avatarConfig";

/* ==========================================
   AVATAR ENGINE
   - Head follows the pointer (spring smoothed)
   - Clap when an interactive element is used
   - Occasional blink
   Only runs requestAnimationFrame while something
   is actually moving, so it costs nothing at rest.
========================================== */

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button",
  "summary",
  "select",
  "label",
  "input[type='submit']",
  "input[type='button']",
  "input[type='checkbox']",
  "input[type='radio']",
  "[role='button']",
  "[role='tab']",
  "[role='link']",
  "[role='menuitem']",
  "[role='switch']",
  "[data-clap]",
].join(",");

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeIn = (t) => t * t;
const easeOut = (t) => 1 - (1 - t) * (1 - t);

const deg = (rad) => (rad * 180) / Math.PI;

/* Direction of each forearm at rest */
function restAngle(arm) {
  return deg(Math.atan2(arm.E.y - arm.P.y, arm.E.x - arm.P.x));
}

const REST_L = restAngle(ARMS.left);
const REST_R = restAngle(ARMS.right);

/* Rotation (CSS degrees) that points a forearm `phi` degrees above
   horizontal, towards the middle of the body */
const rotLeft = (phi) => -phi - REST_L;
const rotRight = (phi) => 180 + phi - REST_R;

/* Critically damped spring (Unity-style SmoothDamp) */
function smoothDamp(current, target, state, smoothTime, dt) {
  const omega = 2 / smoothTime;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (state.v + omega * change) * dt;
  state.v = (state.v - omega * temp) * exp;
  return target + (change + temp) * exp;
}

/* ------------------------------------------
   Clap timeline (milliseconds)
------------------------------------------ */
const T_RAISE = 420;
const T_CLAP = 300;
const CLAPS = 3;
const T_LOWER = 480;
const T_TOTAL = T_RAISE + T_CLAP * CLAPS + 80 + T_LOWER;

/* returns { rotL, rotR, hand, impact } for time t of the clap */
function clapFrame(t) {
  const openL = rotLeft(POSE.open);
  const openR = rotRight(POSE.open);
  const closedL = rotLeft(POSE.closed);
  const closedR = rotRight(POSE.closed);

  if (t < T_RAISE) {
    const p = t / T_RAISE;
    const e = easeInOut(p);
    return {
      rotL: lerp(0, openL, e),
      rotR: lerp(0, openR, e),
      hand: clamp(p * 3.2, 0, 1),
      impact: 0,
    };
  }

  const tc = t - T_RAISE;
  if (tc < T_CLAP * CLAPS) {
    const p = (tc % T_CLAP) / T_CLAP;
    /* 0 -> 0.42 close, 0.42 -> 1 open again */
    let k;
    if (p < 0.42) k = easeIn(p / 0.42);
    else k = 1 - easeOut((p - 0.42) / 0.58);
    const impact = p < 0.42 ? Math.max(0, (p - 0.3) / 0.12) : Math.max(0, 1 - (p - 0.42) / 0.18);
    return {
      rotL: lerp(openL, closedL, k),
      rotR: lerp(openR, closedR, k),
      hand: 1,
      impact,
    };
  }

  const tl = tc - T_CLAP * CLAPS - 80;
  if (tl < 0) return { rotL: openL, rotR: openR, hand: 1, impact: 0 };

  const p = clamp(tl / T_LOWER, 0, 1);
  const e = easeInOut(p);
  return {
    rotL: lerp(openL, 0, e),
    rotR: lerp(openR, 0, e),
    hand: clamp((1 - p) * 3.2, 0, 1),
    impact: 0,
  };
}

/* ==========================================
   ENGINE
========================================== */

export function createAvatarEngine(els) {
  const { stage, head, armLeft, armRight, handLeft, handRight, lids } = els;

  const reduceMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)");

  const isReduced = () => !!(reduceMotion && reduceMotion.matches);

  /* ----- state ----- */
  const target = { yaw: 0, pitch: 0, roll: 0, shift: 0 };
  const cur = { yaw: 0, pitch: 0, roll: 0, shift: 0 };
  const vel = {
    yaw: { v: 0 },
    pitch: { v: 0 },
    roll: { v: 0 },
    shift: { v: 0 },
  };

  let rafId = 0;
  let lastTs = 0;
  let clapStart = -1;
  let lastClapEnd = -1e9;
  let idleTimer = 0;
  let blinkTimer = 0;
  let headCenter = { x: 0, y: 0 };
  let perspective = 600;
  let stageH = 300;
  let destroyed = false;
  let armsPrepared = false;

  /* ----- layout cache ----- */
  function measure() {
    const r = stage.getBoundingClientRect();
    stageH = r.height || 300;
    /* head centre in the artwork ~ (512, 150) */
    headCenter = {
      x: r.left + (512 / CANVAS.w) * r.width,
      y: r.top + (150 / CANVAS.h) * r.height,
    };
    perspective = stageH * 2.2;
  }

  /* ----- rendering ----- */
  function applyHead(extraPitch) {
    const shiftPx = cur.shift * stageH * 0.012;
    head.style.transform =
      `perspective(${perspective}px) translate3d(${shiftPx.toFixed(2)}px,0,0) ` +
      `rotateX(${(cur.pitch + extraPitch).toFixed(2)}deg) ` +
      `rotateY(${cur.yaw.toFixed(2)}deg) ` +
      `rotateZ(${cur.roll.toFixed(2)}deg)`;
  }

  function applyArms(frame) {
    armLeft.style.transform = `rotate(${frame.rotL.toFixed(2)}deg)`;
    armRight.style.transform = `rotate(${frame.rotR.toFixed(2)}deg)`;
    const o = frame.hand.toFixed(3);
    const s = (0.7 + 0.3 * frame.hand).toFixed(3);
    handLeft.style.opacity = o;
    handRight.style.opacity = o;
    handLeft.style.transform = `scale(${s})`;
    handRight.style.transform = `scale(${s})`;
  }

  function prepareArms(on) {
    if (on === armsPrepared) return;
    armsPrepared = on;
    const v = on ? "transform" : "";
    armLeft.style.willChange = v;
    armRight.style.willChange = v;
    handLeft.style.willChange = on ? "transform, opacity" : "";
    handRight.style.willChange = on ? "transform, opacity" : "";
  }

  /* ----- main loop ----- */
  function frame(ts) {
    rafId = 0;
    if (destroyed) return;

    const dt = clamp((ts - (lastTs || ts - 16)) / 1000, 0.001, 0.05);
    lastTs = ts;

    let extraPitch = 0;
    let moving = false;

    /* head springs */
    const st = 0.24;
    cur.yaw = smoothDamp(cur.yaw, target.yaw, vel.yaw, st, dt);
    cur.pitch = smoothDamp(cur.pitch, target.pitch, vel.pitch, st * 1.1, dt);
    cur.roll = smoothDamp(cur.roll, target.roll, vel.roll, st * 1.3, dt);
    cur.shift = smoothDamp(cur.shift, target.shift, vel.shift, st, dt);

    if (
      Math.abs(cur.yaw - target.yaw) > 0.02 ||
      Math.abs(cur.pitch - target.pitch) > 0.02 ||
      Math.abs(cur.roll - target.roll) > 0.02 ||
      Math.abs(cur.shift - target.shift) > 0.005 ||
      Math.abs(vel.yaw.v) > 0.02 ||
      Math.abs(vel.pitch.v) > 0.02
    ) {
      moving = true;
    }

    /* clap */
    if (clapStart >= 0) {
      const t = ts - clapStart;
      if (t >= T_TOTAL) {
        applyArms({ rotL: 0, rotR: 0, hand: 0 });
        prepareArms(false);
        clapStart = -1;
        lastClapEnd = ts;
      } else {
        const f = clapFrame(t);
        applyArms(f);
        /* tiny happy nod on every clap */
        extraPitch = -2.2 * f.impact - 2 * Math.sin(clamp(t / T_TOTAL, 0, 1) * Math.PI);
        moving = true;
      }
    }

    applyHead(extraPitch);

    if (moving) rafId = requestAnimationFrame(frame);
    else lastTs = 0;
  }

  function wake() {
    if (!rafId && !destroyed && !document.hidden) {
      rafId = requestAnimationFrame(frame);
    }
  }

  /* ----- pointer -> head target ----- */
  function lookAt(x, y) {
    if (isReduced()) return;

    const W = window.innerWidth || 1;
    const H = window.innerHeight || 1;

    /* soft-limited -1..1 */
    const nx = Math.tanh((x - headCenter.x) / (W * 0.38));
    const ny = Math.tanh((y - headCenter.y) / (H * 0.45));

    target.yaw = nx * HEAD.yaw;
    /* cursor above -> look up (positive rotateX) */
    target.pitch = -ny * HEAD.pitch * (ny < 0 ? 0.85 : 0.6);
    target.roll = nx * HEAD.roll;
    target.shift = nx;

    clearTimeout(idleTimer);
    idleTimer = setTimeout(lookForward, 4500);
    wake();
  }

  function lookForward() {
    target.yaw = 0;
    target.pitch = 0;
    target.roll = 0;
    target.shift = 0;
    wake();
  }

  /* ----- blink ----- */
  function blink() {
    if (destroyed || isReduced()) return;
    if (!lids || !lids.length || document.hidden) return;

    lids.forEach((lid) => {
      if (!lid.animate) return;
      lid.animate(
        [
          { transform: "scaleY(0)" },
          { transform: "scaleY(1)", offset: 0.4 },
          { transform: "scaleY(1)", offset: 0.55 },
          { transform: "scaleY(0)" },
        ],
        { duration: 190, easing: "ease-in-out" }
      );
    });
  }

  function scheduleBlink() {
    clearTimeout(blinkTimer);
    const delay = 2600 + Math.random() * 3800;
    blinkTimer = setTimeout(() => {
      blink();
      /* sometimes a double blink */
      if (Math.random() < 0.18) setTimeout(blink, 260);
      scheduleBlink();
    }, delay);
  }

  /* ----- clap trigger ----- */
  function clap() {
    if (destroyed || isReduced() || document.hidden) return;
    const now = performance.now();
    if (clapStart >= 0) return;
    if (now - lastClapEnd < 700) return;

    prepareArms(true);
    clapStart = now;
    blink();
    wake();
  }

  function isClickable(el) {
    let node = el;
    for (let i = 0; node && node !== document.body && i < 6; i += 1) {
      if (node.nodeType !== 1) break;
      if (node.matches && node.matches(INTERACTIVE_SELECTOR)) {
        return !node.disabled && node.getAttribute("aria-disabled") !== "true";
      }
      /* custom clickable cards / divs */
      try {
        if (getComputedStyle(node).cursor === "pointer") return true;
      } catch (e) {
        /* ignore */
      }
      node = node.parentElement;
    }
    return false;
  }

  /* ----- listeners ----- */
  const onPointerMove = (e) => lookAt(e.clientX, e.clientY);
  const onPointerDown = (e) => lookAt(e.clientX, e.clientY);
  const onPointerLeave = () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(lookForward, 900);
  };
  const onClick = (e) => {
    if (e.isTrusted === false) return;
    if (isClickable(e.target)) clap();
  };
  const onSubmit = () => clap();
  const onResize = () => {
    measure();
    applyHead(0);
  };
  const onVisibility = () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;
    } else {
      scheduleBlink();
      wake();
    }
  };

  measure();
  applyHead(0);

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave, {
    passive: true,
  });
  document.addEventListener("click", onClick, { capture: true, passive: true });
  document.addEventListener("submit", onSubmit, { capture: true, passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  scheduleBlink();

  return {
    clap,
    lookAt,
    /* debugging / manual poses */
    _setClapTime(t) {
      const f = clapFrame(t);
      applyArms(f);
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(idleTimer);
      clearTimeout(blinkTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("submit", onSubmit, { capture: true });
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
