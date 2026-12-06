"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { createAvatarEngine } from "../avatar/avatarEngine";
import {
  ARMS,
  CANVAS,
  EYES,
  HAND_LENGTH,
  HEAD_PIVOT,
  SKIN,
} from "../avatar/avatarConfig";

/* ==========================================
   HELPERS
========================================== */

const pct = (value, total) => `${((value / total) * 100).toFixed(3)}%`;

const origin = (p) => `${pct(p.x, CANVAS.w)} ${pct(p.y, CANVAS.h)}`;

const VIEWBOX = `0 0 ${CANVAS.w} ${CANVAS.h}`;

/* Angle (deg) a forearm points at rest */
const axisAngle = (arm) =>
  Number(
    (
      (Math.atan2(arm.E.y - arm.P.y, arm.E.x - arm.P.x) * 180) /
      Math.PI
    ).toFixed(3)
  );

/* ==========================================
   HAND (drawn in the arm's rest direction)
   Local x = along the forearm, local y = across
========================================== */

function Hand({ arm, id, handRef }) {
  const angle = axisAngle(arm);
  const s = arm.side;
  const L = HAND_LENGTH;

  /* flat, fingers-together hand + thumb on the inner side */
  const palm =
    `M -8 ${-19 * s} ` +
    `C 8 ${-19 * s} 20 ${-24 * s} 38 ${-25 * s} ` +
    `C 62 ${-26 * s} 84 ${-21 * s} ${L} ${-9 * s} ` +
    `C ${L + 6} ${-3 * s} ${L + 6} ${5 * s} ${L} ${10 * s} ` +
    `C 86 ${21 * s} 62 ${25 * s} 38 ${25 * s} ` +
    `C 20 ${25 * s} 8 ${20 * s} -8 ${19 * s} Z`;

  const thumb =
    `M 14 ${21 * s} ` +
    `C 24 ${34 * s} 44 ${38 * s} 56 ${30 * s} ` +
    `C 60 ${26 * s} 52 ${22 * s} 42 ${23 * s} Z`;

  return (
    <svg
      ref={handRef}
      className="pf-avatar-layer pf-avatar-hand"
      viewBox={VIEWBOX}
      style={{
        opacity: 0,
        transformOrigin: origin(arm.E),
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`pf-hand-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.light} />
          <stop offset="100%" stopColor={SKIN.shade} />
        </linearGradient>
      </defs>

      <g transform={`translate(${arm.E.x} ${arm.E.y}) rotate(${angle})`}>
        <path
          d={thumb}
          fill={`url(#pf-hand-${id})`}
          stroke={SKIN.line}
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d={palm}
          fill={`url(#pf-hand-${id})`}
          stroke={SKIN.line}
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {[-10, 0, 10].map((y) => (
          <path
            key={y}
            d={`M ${L * 0.62} ${y * s} L ${L - 3} ${y * s * 0.8}`}
            stroke={SKIN.line}
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </g>
    </svg>
  );
}

/* ==========================================
   COMPONENT
========================================== */

export default function AvatarCompanion() {
  const stageRef = useRef(null);
  const headRef = useRef(null);
  const armLeftRef = useRef(null);
  const armRightRef = useRef(null);
  const handLeftRef = useRef(null);
  const handRightRef = useRef(null);
  const lidsRef = useRef([]);

  useEffect(() => {
    const engine = createAvatarEngine({
      stage: stageRef.current,
      head: headRef.current,
      armLeft: armLeftRef.current,
      armRight: armRightRef.current,
      handLeft: handLeftRef.current,
      handRight: handRightRef.current,
      lids: lidsRef.current.filter(Boolean),
    });

    /* handy for quick testing from the browser console */
    window.__avatar = engine;

    return () => {
      engine.destroy();
      if (window.__avatar === engine) delete window.__avatar;
    };
  }, []);

  return (
    <div className="pf-avatar" aria-hidden="true">
      <style>{CSS}</style>

      <div className="pf-avatar-glow" />

      <div ref={stageRef} className="pf-avatar-stage">
        {/* Body (head + forearms removed) */}
        <img
          className="pf-avatar-layer"
          src="/avatar/base.webp"
          alt=""
          draggable="false"
          decoding="async"
        />

        {/* LEFT ARM */}
        <div
          ref={armLeftRef}
          className="pf-avatar-layer"
          style={{ transformOrigin: origin(ARMS.left.P) }}
        >
          <svg className="pf-avatar-layer" viewBox={VIEWBOX}>
            <circle
              cx={ARMS.left.P.x}
              cy={ARMS.left.P.y}
              r={ARMS.left.elbowR}
              fill={SKIN.base}
              stroke={SKIN.line}
              strokeWidth="3"
            />
          </svg>
          <img
            className="pf-avatar-layer"
            src="/avatar/arm-left.webp"
            alt=""
            draggable="false"
            decoding="async"
          />
          <Hand arm={ARMS.left} id="l" handRef={handLeftRef} />
        </div>

        {/* RIGHT ARM */}
        <div
          ref={armRightRef}
          className="pf-avatar-layer"
          style={{ transformOrigin: origin(ARMS.right.P) }}
        >
          <svg className="pf-avatar-layer" viewBox={VIEWBOX}>
            <circle
              cx={ARMS.right.P.x}
              cy={ARMS.right.P.y}
              r={ARMS.right.elbowR}
              fill={SKIN.base}
              stroke={SKIN.line}
              strokeWidth="3"
            />
          </svg>
          <img
            className="pf-avatar-layer"
            src="/avatar/arm-right.webp"
            alt=""
            draggable="false"
            decoding="async"
          />
          <Hand arm={ARMS.right} id="r" handRef={handRightRef} />
        </div>

        {/* Rolled sleeves sit above the arms so the elbows stay hidden */}
        <img
          className="pf-avatar-layer"
          src="/avatar/cuff-left.webp"
          alt=""
          draggable="false"
          decoding="async"
        />
        <img
          className="pf-avatar-layer"
          src="/avatar/cuff-right.webp"
          alt=""
          draggable="false"
          decoding="async"
        />

        {/* HEAD */}
        <div
          ref={headRef}
          className="pf-avatar-layer pf-avatar-head"
          style={{ transformOrigin: origin(HEAD_PIVOT) }}
        >
          <img
            className="pf-avatar-layer"
            src="/avatar/head.webp"
            alt=""
            draggable="false"
            decoding="async"
          />

          {/* Eyelids (blink) */}
          <svg className="pf-avatar-layer" viewBox={VIEWBOX}>
            <defs>
              <linearGradient id="pf-lid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dc8a62" />
                <stop offset="100%" stopColor="#c97550" />
              </linearGradient>
            </defs>
            {EYES.map((eye, i) => (
              <g
                key={i}
                ref={(el) => {
                  lidsRef.current[i] = el;
                }}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "50% 0%",
                  transform: "scaleY(0)",
                }}
              >
                <ellipse
                  cx={eye.cx}
                  cy={eye.cy}
                  rx={eye.rx - 1}
                  ry={eye.ry}
                  fill="url(#pf-lid)"
                />
                <path
                  d={`M ${eye.cx - eye.rx + 3} ${eye.cy + eye.ry - 2} Q ${eye.cx} ${eye.cy + eye.ry + 1.5} ${eye.cx + eye.rx - 3} ${eye.cy + eye.ry - 2}`}
                  fill="none"
                  stroke="#3a2217"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   STYLES
========================================== */

const CSS = `
.pf-avatar{
  position:fixed;
  left:clamp(2px,1vw,18px);
  bottom:0;
  z-index:40;
  pointer-events:none;
  user-select:none;
  -webkit-user-select:none;
  contain:layout style;
  --pf-avatar-h:clamp(150px,min(31vh,40vw),290px);
}
.pf-avatar-stage{
  position:relative;
  height:var(--pf-avatar-h);
  aspect-ratio:${CANVAS.w}/${CANVAS.h};
  transform-origin:50% 100%;
  animation:pf-avatar-breathe 5.2s ease-in-out infinite;
}
.pf-avatar-layer{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  display:block;
  user-select:none;
  -webkit-user-drag:none;
  overflow:visible;
}
.pf-avatar-head{ will-change:transform; }
.pf-avatar-hand{ pointer-events:none; }

/* soft ground shadow / halo so the dark outfit reads on any theme */
.pf-avatar-glow{
  position:absolute;
  left:50%;
  bottom:-6%;
  width:120%;
  height:70%;
  transform:translateX(-50%);
  background:radial-gradient(closest-side,rgba(0,0,0,.16),rgba(0,0,0,0) 72%);
  opacity:.9;
}
[data-mode="dark"] .pf-avatar-glow{
  background:radial-gradient(closest-side,rgba(255,255,255,.17),rgba(255,255,255,0) 72%);
}

@keyframes pf-avatar-breathe{
  0%,100%{ transform:scaleY(1); }
  50%{ transform:scaleY(1.005); }
}

@media (max-width:640px){
  .pf-avatar{ --pf-avatar-h:clamp(120px,min(21vh,36vw),170px); }
}
@media (max-height:480px){
  .pf-avatar{ --pf-avatar-h:clamp(100px,34vh,150px); }
}
@media (prefers-reduced-motion:reduce){
  .pf-avatar-stage{ animation:none; }
}
@media print{
  .pf-avatar{ display:none; }
}
`;
