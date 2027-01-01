import { motion } from "motion/react";
import { AMBER, GREEN } from "@/constants/theme";
import type { Pt } from "@pages/projects/covers/kit/sceneTokens";
import {
   CHROME_FILL,
   CHROME_GHOST,
   CHROME_HAIR,
   CHROME_LINE,
   FILL,
   box,
   dot,
   hop,
   journey,
   labelAt,
   looping,
   pathD,
   rounded,
   flashes,
} from "./canvasKit";
import type { Rect, Size } from "./canvasKit";
import { Layer, Wire } from "./CanvasLayer";

/*
 * SageMaker MLOps, a loop that never goes dark. The live scores slide off
 * their baseline, Model Monitor raises the drift alarm and the retrain edge
 * runs back to the trainers. Three candidates train, the ensemble has to fill
 * the quality gate past its threshold, the endpoint takes the new version and
 * the scores settle on the baseline again. It rests healthy.
 */

const LOOP = 6.5;
const animate = looping(LOOP);

interface Layout {
   size: Size;
   trainers: readonly [Rect, Rect, Rect];
   gate: Rect;
   endpoint: Rect;
   monitor: Rect;
   /** Trainers to gate, gate to endpoint, endpoint to monitor. */
   wires: string;
   promote: readonly Pt[];
   deploy: readonly Pt[];
   retrain: readonly Pt[];
}

const TALL: Layout = {
   size: [80, 112],
   trainers: [
      [11, 3, 20, 19],
      [33.5, 3, 20, 19],
      [56, 3, 20, 19],
   ],
   gate: [11, 32, 65, 21],
   endpoint: [11, 62, 65, 14],
   monitor: [11, 84, 65, 25],
   wires: "M21 22V27H66V22M43.5 22V32M43.5 53V62M43.5 76V84",
   promote: [
      [43.5, 22],
      [43.5, 32],
   ],
   deploy: [
      [43.5, 53],
      [43.5, 62],
   ],
   retrain: [
      [11, 96.5],
      [4, 96.5],
      [4, 12.5],
      [11, 12.5],
   ],
};

const WIDE: Layout = {
   size: [160, 80],
   trainers: [
      [4, 3, 30, 15],
      [4, 21, 30, 15],
      [4, 39, 30, 15],
   ],
   gate: [48, 14, 44, 29],
   endpoint: [106, 20, 50, 17],
   monitor: [64, 51, 92, 26],
   wires: "M34 10.5H41V46.5H34M34 28.5H48M92 28.5H106M131 37V51",
   promote: [
      [34, 28.5],
      [48, 28.5],
   ],
   deploy: [
      [92, 28.5],
      [106, 28.5],
   ],
   retrain: [
      [64, 66],
      [19, 66],
      [19, 54],
   ],
};

/* Beats, as fractions of the loop */
const DRIFTS = [0.06, 0.17] as const;
const ALARM = [0.17, 0.4] as const;
const RETRAIN = [0.24, 0.38] as const;
const TRAIN = 0.38;
const PROMOTE = [0.57, 0.63] as const;
const SCORE = [0.63, 0.73] as const;
const DEPLOY = [0.76, 0.82] as const;
const SETTLES = [0.84, 0.94] as const;

const bar = (rect: Rect, background: string) => (
   <span style={{ ...rounded(rect, 1), background }} />
);

/* One candidate: its loss curve over a training bar that runs again. */
const Trainer = ({
   rect,
   color,
   slot,
}: Readonly<{ rect: Rect; color: string; slot: number }>) => {
   const [, , w, h] = rect;
   const from = TRAIN + slot * 0.02;
   return (
      <div
         style={{
            ...rounded(rect, 3),
            border: `1px solid ${color}80`,
            background: `${color}12`,
         }}
      >
         <svg
            aria-hidden="true"
            width={w - 8}
            height={h - 10}
            viewBox="0 0 12 9"
            preserveAspectRatio="none"
            style={{ ...box(3, 2.5, w - 8, h - 10) }}
         >
            <path
               d="M0 1C2.5 1 2.5 7 6 7.2S10 8 12 8"
               fill="none"
               stroke={CHROME_GHOST}
               strokeWidth={1.2}
            />
         </svg>
         <span
            style={{
               ...rounded([3, h - 5.5, w - 8, 2], 1),
               background: CHROME_LINE,
            }}
         />
         <motion.span
            {...animate({
               times: [0, from - 0.03, from, 0.53 + slot * 0.015, 1],
               scaleX: [1, 1, 0, 1, 1],
            })}
            style={{
               ...rounded([3, h - 5.5, w - 8, 2], 1),
               background: color,
               transformOrigin: "left center",
            }}
         />
      </div>
   );
};

/* The ensemble's score has to pass the threshold mark. */
const Gate = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const track: Rect = [4, h - 9.5, w - 10, 4];
   return (
      <div
         style={{
            ...rounded(rect, 4),
            border: `1px solid ${color}80`,
            background: `${color}12`,
         }}
      >
         <span style={labelAt([4, 6], `${color}dd`)}>GATE</span>
         <span style={dot([w - 7, 6], 5, CHROME_HAIR)} />
         <motion.span
            {...animate({
               times: [0, TRAIN, TRAIN + 0.03, SCORE[1], SCORE[1] + 0.02, 1],
               opacity: [1, 1, 0, 0, 1, 1],
            })}
            style={dot([w - 7, 6], 5, GREEN)}
         />
         <span style={{ ...rounded(track, 2), background: CHROME_LINE }} />
         <motion.span
            {...animate({
               times: [0, TRAIN, TRAIN + 0.05, ...SCORE, 1],
               scaleX: [1, 1, 0, 0, 1, 1],
            })}
            style={{
               ...rounded([track[0], track[1], track[2] * 0.92, track[3]], 2),
               background: color,
               transformOrigin: "left center",
            }}
         />
         <span
            style={{
               ...box(4 + track[2] * 0.72, track[1] - 2, 1, 8),
               background: "#fff",
            }}
         />
      </div>
   );
};

const VARIANTS = [0, 1, 2];

/* The live endpoint; its instances blink over to the new version. */
const Endpoint = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const mid = h / 2 - 1;
   const cells = (fill: string) =>
      VARIANTS.map((i) => (
         <span
            key={i}
            style={{
               ...box(w - 30 + i * 8.5, mid - 2.5, 6, 5),
               borderRadius: 1.5,
               background: fill,
            }}
         />
      ));
   return (
      <div
         style={{
            ...rounded(rect, h / 2),
            border: `1px solid ${GREEN}80`,
            background: `${GREEN}14`,
         }}
      >
         <span style={dot([7.5, mid], 4, GREEN)} />
         {bar([12.5, mid - 0.75, w * 0.16, 1.5], CHROME_GHOST)}
         {cells(CHROME_HAIR)}
         <motion.div
            {...animate({
               times: [0, DEPLOY[1] - 0.03, DEPLOY[1], DEPLOY[1] + 0.05, 1],
               opacity: [1, 1, 0, 1, 1],
            })}
            style={FILL}
         >
            {cells(color)}
         </motion.div>
      </div>
   );
};

/* Model Monitor: live scores against the baseline they were trained on. */
const DRIFT = 14;
const curveD = (w: number) =>
   `M0 15C${w / 4} 15 ${w / 3} 1 ${w / 2} 1S${(w * 3) / 4} 15 ${w} 15`;

const Monitor = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [x, y, w, h] = rect;
   const base = y + h - 19.5;
   const left = x + 9 + (w > h * 3 ? 15 : 0);
   const curve = curveD(x + w - 6 - DRIFT - left);
   const size: Size = [x + w, y + h];
   return (
      <>
         <div
            style={{
               ...rounded(rect, 4),
               border: `1px solid ${CHROME_LINE}`,
               background: CHROME_FILL,
            }}
         />
         <Layer size={size}>
            <path
               d={`M${left} ${base + 15.5}H${x + w - 5}`}
               stroke={CHROME_HAIR}
            />
            <path
               d={curve}
               transform={`translate(${left} ${base})`}
               fill={CHROME_LINE}
               stroke={CHROME_GHOST}
            />
         </Layer>
         <motion.div
            {...animate({
               times: [0, ...DRIFTS, ...SETTLES, 1],
               x: [0, 0, DRIFT, DRIFT, 0, 0],
            })}
            style={FILL}
         >
            <Layer size={size}>
               <path
                  d={curve}
                  transform={`translate(${left} ${base})`}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.5}
               />
            </Layer>
         </motion.div>
      </>
   );
};

interface MlopsLoopAnimProps {
   color: string;
   /** The phone strip's canvas; tall otherwise. */
   wide?: boolean;
}

const MlopsLoopAnim = ({
   color,
   wide = false,
}: Readonly<MlopsLoopAnimProps>) => {
   const layout = wide ? WIDE : TALL;
   const { size, monitor } = layout;
   const alarmAt: Pt = [monitor[0] + 4, monitor[1] + 6];
   return (
      <div style={{ position: "relative", width: size[0], height: size[1] }}>
         <Layer size={size}>
            <Wire d={layout.wires} color={CHROME_HAIR} />
            <Wire d={pathD(layout.retrain)} color={CHROME_GHOST} dashed />
         </Layer>
         {layout.trainers.map((rect, slot) => (
            <Trainer key={rect.join()} rect={rect} color={color} slot={slot} />
         ))}
         <Gate rect={layout.gate} color={color} />
         <Endpoint rect={layout.endpoint} color={color} />
         <Monitor rect={monitor} color={color} />

         <span style={labelAt(alarmAt, "rgba(255,255,255,0.5)")}>DRIFT</span>
         <motion.div {...animate(flashes(ALARM))} style={FILL}>
            <Layer size={size}>
               <Wire d={pathD(layout.retrain)} color={AMBER} dashed />
            </Layer>
            <div
               style={{
                  ...rounded(monitor, 4),
                  border: `1px solid ${AMBER}`,
               }}
            />
            <span style={labelAt(alarmAt, AMBER)}>DRIFT</span>
         </motion.div>

         <motion.span
            {...animate(
               journey(
                  hop(layout.retrain, ...RETRAIN),
                  hop(layout.promote, ...PROMOTE),
                  hop(layout.deploy, ...DEPLOY),
               ),
            )}
            style={dot([0, 0], 4, "#fff")}
         />
      </div>
   );
};

export default MlopsLoopAnim;
