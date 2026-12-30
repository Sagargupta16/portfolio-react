import type { ReactNode } from "react";
import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import { Bar, Label, Panel, Shell, Wire } from "./kit/primitives";
import {
   DOTS,
   INK,
   NON_SCALING,
   PANEL_SOLID,
   W06,
   W10,
   W25,
   W40,
   W55,
   backAtFor,
   clock,
   loopProps,
} from "./kit/sceneTokens";
import type { Box, Loop, TintProps } from "./kit/sceneTokens";

/*
 * zoetrope: the drum its name comes from, run as the plugin's own pipeline.
 * 1. Storyboard sketches enter the drum on the left.
 * 2. draw(t) turns each one into a finished frame in the viewing window, one
 *    still at a time, and the drawn stills leave on the right as the proof.
 * 3. The drum spins up. Every step lands exactly one frame on, so the strip
 *    seems to stand still and the stills run: the zoetrope effect itself.
 * 4. The film below is encoded with its scored sound, the QA checks pass one
 *    by one, and the file is delivered.
 * The loop opens on the delivered film, so the frozen Reduced frame is the
 * finished one: it rewinds, replays, then holds. One 6 s loop, 10 animated
 * nodes.
 */

const beat = clock(6);
const CLEAR = [0.05, 0.08];
const backAt = backAtFor(CLEAR);

/* ---------------- the runner, a pure function of its pose ---------------- */

const POSES = 8;

type Joint = readonly [x: number, y: number];

const limb = ([x, y]: Joint, len: number, angle: number): Joint => [
   x + len * Math.sin(angle),
   y + len * Math.cos(angle),
];
const joints = (...pts: Joint[]) =>
   `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}`;

const leg = (hip: Joint, phase: number) => {
   const thigh = 0.3 + 0.8 * Math.sin(phase);
   const bend = 0.25 + 1.3 * Math.max(0, Math.cos(phase));
   const knee = limb(hip, 11, thigh);
   return joints(hip, knee, limb(knee, 11, thigh - bend));
};
const arm = (shoulder: Joint, phase: number) => {
   const upper = -0.1 - 0.9 * Math.sin(phase);
   const elbow = limb(shoulder, 7.5, upper);
   return joints(shoulder, elbow, limb(elbow, 7, upper + 1.5));
};

const drawPose = (k: number) => {
   const phase = (k / POSES) * 2 * Math.PI;
   const hip: Joint = [-2, 2 - 1.6 * Math.cos(2 * phase)];
   const shoulder = limb(hip, 14, Math.PI - 0.28);
   return {
      near: joints(hip, shoulder) + leg(hip, phase) + arm(shoulder, phase),
      far: leg(hip, phase + Math.PI) + arm(shoulder, phase + Math.PI),
      head: limb(shoulder, 7, Math.PI - 0.35),
   };
};
const RUN = Array.from({ length: POSES }, (_, k) => drawPose(k));

/* ---------------- drum clock ---------------- */

/* [start, end] of each one-frame step, as fractions of the loop */
const STILLS = [0.09, 0.135, 0.18, 0.225, 0.27];
const SLIDE = 0.026;
const SPIN_FROM = 0.315;
const SPIN_STEPS = 40;
const SNAP = 0.0001;

const stepTimes = (): [number, number][] => [
   ...[0.017, 0.034, 0.05].map((t): [number, number] => [t - SNAP, t]),
   ...STILLS.map((t): [number, number] => [t, t + SLIDE]),
   ...Array.from({ length: SPIN_STEPS }, (_, i): [number, number] => {
      const t = SPIN_FROM + ((1 - SPIN_FROM) * i) / SPIN_STEPS;
      return [t - SNAP, t];
   }),
];

/* The strip repeats every POSES frames, so it wraps home unseen. */
const turn = (pitch: number): Loop => {
   const frames: [number, number][] = [[0, 0]];
   stepTimes().forEach(([from, to], i) => {
      const k = i % POSES;
      frames.push([from, k * pitch], [to, (k + 1) * pitch]);
      if (k === POSES - 1) frames.push([to + SNAP, 0]);
   });
   frames.push([1, 0]);
   return beat({
      times: frames.map(([t]) => t),
      x: frames.map(([, x]) => x),
   });
};

/* ---------------- geometry ---------------- */

const DRUM = { x: 40, w: 240, rim: 35, foot: 108, ry: 6 };
const DRUM_R = DRUM.x + DRUM.w;
const CELL_W = 29;
const BAND_Y = 66;
const BAND_H = 37;
const BAND_W = CELL_W * 3;
const VIEW: Box = [131, 43, 58, 64];
const [VIEW_X, VIEW_Y, VIEW_W, VIEW_H] = VIEW;
const FILM: Box = [40, 128, 240, 28];
const [FILM_X, FILM_Y, FILM_W, FILM_H] = FILM;

const SMALL_TURN = turn(CELL_W);
const LARGE_TURN = turn(VIEW_W);

const SLIT_PITCH = 15;
const SLITS = Array.from({ length: 33 }, (_, i) => i * SLIT_PITCH - 249);
const SLITS_TURN = beat({
   times: [0, 0.05, 0.09, 0.3, 0.36, 1],
   x: [0, 15, 18, 30, 45, 240],
   ease: "linear",
});

/* ---------------- film track ---------------- */

const WAVE_MID = 145;
const WAVE = Array.from({ length: 56 }, (_, i) => {
   const phrase = 0.45 + 0.55 * Math.sin((i / 55) * Math.PI);
   const accent = i % 7 === 0 ? 1 : 0.35 + 0.4 * Math.abs(Math.sin(i * 1.9));
   return { x: 48 + i * 4.08, h: 7.5 * phrase * accent };
});
const WAVE_D = WAVE.map(
   ({ x, h }) =>
      `M${x.toFixed(1)},${(WAVE_MID - h).toFixed(1)}V${(WAVE_MID + h).toFixed(1)}`,
).join("");
const SCENES: [number, number][] = [
   [47, 48],
   [98, 70],
   [171, 40],
   [214, 59],
];

const ENCODE = beat({
   times: [0, 0.05, 0.1, 0.34, 0.7, 1],
   x: [0, 0, -FILM_W, -FILM_W, 0, 0],
});
const CHECKS = [48, 60, 72, 84];
const PASSED = CHECKS.map((_, i) => beat(backAt(0.7 + i * 0.03, 0.02)));
const DELIVERED = beat(backAt(0.82));

/* ---------------- parts ---------------- */

interface RunnerProps {
   pose: number;
   at: Joint;
   scale: number;
   color: string;
   width: number;
}

const Runner = ({ pose, at, scale, color, width }: RunnerProps) => {
   const { near, far, head } = RUN[pose];
   const stroke = {
      fill: "none",
      stroke: color,
      strokeWidth: width,
      strokeLinecap: "round",
      strokeLinejoin: "round",
   } as const;
   return (
      <g transform={`translate(${at[0]} ${at[1]}) scale(${scale})`}>
         <path d={far} {...stroke} opacity={0.45} />
         <path d={near} {...stroke} />
         <circle cx={head[0]} cy={head[1]} r={4} fill={color} />
      </g>
   );
};

/* A clipped opening onto the turning strip. Cells run right to left, so a
   strip moving right brings the next pose to every cell. */
const Opening = ({
   box: [x, y, w, h],
   pitch,
   loop,
   cell,
}: {
   box: Box;
   pitch: number;
   loop: Loop;
   cell: (left: number, pose: number) => ReactNode;
}) => {
   const shown = Math.round(w / pitch);
   const cells = Array.from({ length: shown + POSES }, (_, i) => i - POSES);
   return (
      <svg x={x} y={y} width={w} height={h} overflow="hidden">
         <motion.g {...loopProps(loop)}>
            {cells.map((i) => (
               <g key={i}>{cell(i * pitch, (POSES * 2 - i) % POSES)}</g>
            ))}
         </motion.g>
      </svg>
   );
};

interface CellLook {
   color: string;
   edge: string;
   width: number;
   fill: string;
   dash?: string;
}

const SKETCH: CellLook = {
   color: W40,
   edge: W25,
   width: 1.6,
   fill: "none",
   dash: "3 3",
};

const Band = ({ x, look }: { x: number; look: CellLook }) => (
   <Opening
      box={[x, BAND_Y, BAND_W, BAND_H]}
      pitch={CELL_W}
      loop={SMALL_TURN}
      cell={(left, pose) => (
         <>
            <rect
               x={left + 2}
               y={1}
               width={CELL_W - 4}
               height={BAND_H - 2}
               rx={2}
               fill={look.fill}
               stroke={look.edge}
               strokeDasharray={look.dash}
               vectorEffect={NON_SCALING}
            />
            <Runner
               pose={pose}
               at={[left + CELL_W / 2, 18.5]}
               scale={0.6}
               color={look.color}
               width={look.width}
            />
         </>
      )}
   />
);

const Drum = ({ tint }: TintProps) => {
   const { x, w, rim, foot, ry } = DRUM;
   const arc = `A${w / 2},${ry} 0 0`;
   const drawn: CellLook = {
      color: `${tint}cc`,
      edge: `${tint}59`,
      width: 3,
      fill: `${tint}14`,
   };
   return (
      <>
         <Wire d={`M160,${foot + ry} V${FILM_Y}`} stroke={W25} />
         <path
            d={`M${x},${rim} V${foot} ${arc} 0 ${DRUM_R},${foot} V${rim} ${arc} 1 ${x},${rim}`}
            fill={PANEL_SOLID}
            stroke={W25}
            vectorEffect={NON_SCALING}
         />
         <ellipse
            cx={160}
            cy={rim}
            rx={w / 2}
            ry={ry}
            fill={INK}
            stroke={W25}
            vectorEffect={NON_SCALING}
         />
         <svg x={x + 4} y={47} width={w - 8} height={13} overflow="hidden">
            <motion.g {...loopProps(SLITS_TURN)}>
               {SLITS.map((s) => (
                  <rect
                     key={s}
                     x={s}
                     y={0}
                     width={3}
                     height={13}
                     rx={1.5}
                     fill={INK}
                     stroke={W40}
                     vectorEffect={NON_SCALING}
                  />
               ))}
            </motion.g>
         </svg>
         <Band x={VIEW_X - BAND_W} look={SKETCH} />
         <Band x={VIEW_X + VIEW_W} look={drawn} />
      </>
   );
};

const Viewer = ({ tint }: TintProps) => (
   <>
      <Panel box={VIEW} rx={5} fill={INK} stroke="none" />
      <Panel box={VIEW} rx={5} fill={`${tint}1f`} stroke="none" />
      <Wire d={`M${VIEW_X + 7},99.5 H${VIEW_X + VIEW_W - 7}`} stroke={W25} />
      <Opening
         box={[VIEW_X, VIEW_Y, VIEW_W, VIEW_H]}
         pitch={VIEW_W}
         loop={LARGE_TURN}
         cell={(left, pose) => (
            <Runner
               pose={pose}
               at={[left + VIEW_W / 2, 31]}
               scale={1.06}
               color={tint}
               width={3.6}
            />
         )}
      />
      <Panel box={VIEW} rx={5} fill="none" stroke={tint} />
   </>
);

const Film = ({ tint }: TintProps) => (
   <>
      <Panel box={FILM} rx={5} fill={PANEL_SOLID} />
      {SCENES.map(([x, w]) => (
         <Bar key={x} box={[x, 132, w, 3]} fill={`${tint}99`} />
      ))}
      <Wire d={WAVE_D} stroke={tint} width={2} />
      {/* not encoded yet: a cover that the write head pushes off the track,
          drawn where it rests, just past the end */}
      <svg
         x={FILM_X + 1}
         y={FILM_Y + 1}
         width={FILM_W - 2}
         height={FILM_H - 2}
         overflow="hidden"
      >
         <motion.g {...loopProps(ENCODE)}>
            <rect
               x={FILM_W}
               width={FILM_W}
               height={FILM_H}
               fill={PANEL_SOLID}
            />
            <rect x={FILM_W} width={1.5} height={FILM_H} fill={tint} />
         </motion.g>
      </svg>
      {SCENES.map(([x, w]) => (
         <Bar key={x} box={[x, 132, w, 3]} fill={W06} />
      ))}
      <Wire d={WAVE_D} stroke={W10} width={2} />
      {CHECKS.map((x, i) => {
         const tick = `M${x - 3},120 l2.4,2.4 l4.2,-4.8`;
         return (
            <g key={x}>
               <Wire d={tick} stroke={W25} width={1.5} />
               <motion.g {...loopProps(PASSED[i])}>
                  <Wire d={tick} stroke={GREEN} width={1.5} />
               </motion.g>
            </g>
         );
      })}
   </>
);

export default function ZoetropeScene({ tint }: Readonly<TintProps>) {
   return (
      <Shell
         tint={tint}
         focus="50% 38%"
         texture={DOTS}
         stage={
            <>
               <Drum tint={tint} />
               <Viewer tint={tint} />
               <Film tint={tint} />
            </>
         }
      >
         <Label at={[87, 21]} color={W55} centered>
            STORYBOARD
         </Label>
         <Label at={[160, 21]} color={tint} centered>
            DRAW(T)
         </Label>
         <Label at={[233, 21]} color={`${tint}b3`} centered>
            PROOF
         </Label>
         <Label at={[252, 120]} color={GREEN} centered loop={DELIVERED}>
            DELIVERED
         </Label>
      </Shell>
   );
}
