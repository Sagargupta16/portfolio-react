import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import type { Keys, Pt } from "@pages/projects/covers/kit/sceneTokens";
import {
   CHROME_FILL,
   CHROME_GHOST,
   CHROME_HAIR,
   CHROME_LINE,
   MICRO_LABEL,
   box,
   dot,
   looping,
   trip,
} from "./canvasKit";

/*
 * Terraform delivery, end to end. A module change writes its plan, the run
 * passes three gates (tftest in the middle) and reaches the ALB, which moves
 * live requests from the blue target group to the green one. It rests on the
 * finished release: green serving, every gate passed.
 *
 * The same beats play on two canvases: tall beside the copy on desktop, wide
 * in the strip above it on phones.
 */

const LOOP = 6.5;
const animate = looping(LOOP);

type Rect = readonly [x: number, y: number, w: number, h: number];

interface Layout {
   size: readonly [w: number, h: number];
   module: Rect;
   gates: readonly [Pt, Pt, Pt];
   alb: Rect;
   blue: Rect;
   green: Rect;
   /** Module to gates to ALB, and the path the run takes along it. */
   wires: string;
   run: readonly Pt[];
   /** ALB to each target group; the live one is lit and carries requests. */
   toBlue: readonly Pt[];
   toGreen: readonly Pt[];
}

const TALL: Layout = {
   size: [80, 112],
   module: [5, 3, 70, 29],
   gates: [
      [14, 45],
      [40, 45],
      [66, 45],
   ],
   alb: [23, 58, 34, 12],
   blue: [5, 84, 32, 26],
   green: [43, 84, 32, 26],
   wires: "M14 32V45H66V64H57",
   run: [
      [14, 32],
      [14, 45],
      [40, 45],
      [66, 45],
      [66, 64],
      [57, 64],
   ],
   toBlue: [
      [40, 70],
      [40, 77],
      [21, 77],
      [21, 84],
   ],
   toGreen: [
      [40, 70],
      [40, 77],
      [59, 77],
      [59, 84],
   ],
};

const WIDE: Layout = {
   size: [160, 80],
   module: [5, 6, 54, 34],
   gates: [
      [13, 61],
      [32, 61],
      [51, 61],
   ],
   alb: [73, 33, 32, 14],
   blue: [121, 5, 34, 31],
   green: [121, 44, 34, 31],
   wires: "M13 40V61H66V40H73",
   run: [
      [13, 40],
      [13, 61],
      [32, 61],
      [51, 61],
      [66, 61],
      [66, 40],
      [73, 40],
   ],
   toBlue: [
      [105, 40],
      [113, 40],
      [113, 20],
      [121, 20],
   ],
   toGreen: [
      [105, 40],
      [113, 40],
      [113, 60],
      [121, 60],
   ],
};

/* Beats, as fractions of the loop: the last release clears, the plan writes,
   the run goes through the gates, and the listener switches. */
const CLEAR = [0.05, 0.09] as const;
const PLAN_AT = [0.13, 0.17, 0.21];
const GATE_AT = [0.33, 0.39, 0.45];
const SWITCH_AT = 0.55;

/* Full at rest, emptied by the clear, back from `at`. */
const back = (at: number, ramp: number) => [0, ...CLEAR, at, at + ramp, 1];
const EMPTIED = [1, 1, 0, 0, 1, 1];

const DRAINED = 0.22;
const BLUE_LIVE: Keys = {
   times: [0, ...CLEAR, SWITCH_AT, SWITCH_AT + 0.08, 1],
   opacity: [DRAINED, DRAINED, 1, 1, DRAINED, DRAINED],
};
const GREEN_LIVE: Keys = {
   times: back(SWITCH_AT, 0.05),
   opacity: EMPTIED,
};

/* The run rests on each gate while it passes. */
const runKeys = ([from, ...rest]: readonly Pt[]): Keys => {
   const gates = rest.slice(0, 3);
   const toAlb = rest.slice(3);
   const last = toAlb[toAlb.length - 1]!;
   return {
      ...trip([
         [0, from!, 0],
         [0.28, from!, 0],
         [0.29, from!, 1],
         ...gates.flatMap(
            (at, i) =>
               [
                  [GATE_AT[i]!, at, 1],
                  [GATE_AT[i]! + 0.025, at, 1],
               ] as const,
         ),
         ...toAlb.map(
            (at, i) =>
               [0.475 + (0.06 * (i + 1)) / toAlb.length, at, 1] as const,
         ),
         [0.55, last, 0],
         [1, last, 0],
      ]),
      ease: "linear",
   };
};

/* One request at a time, always to the group that is live. */
const TRIP = 0.07;
const BLUE_TRIPS = [0.1, 0.19, 0.28, 0.37, 0.46];
const GREEN_TRIPS = [0.61, 0.7, 0.79, 0.88];
const requestKeys = ({ toBlue, toGreen }: Layout): Keys => {
   const trips = [
      ...BLUE_TRIPS.map((at) => ({ at, path: toBlue })),
      ...GREEN_TRIPS.map((at) => ({ at, path: toGreen })),
   ];
   const end = toGreen[3]!;
   return {
      ...trip([
         [0, toBlue[0]!, 0],
         ...trips.flatMap(
            ({ at, path }) =>
               [
                  [at, path[0]!, 0],
                  [at + 0.005, path[0]!, 1],
                  [at + 0.02, path[1]!, 1],
                  [at + 0.05, path[2]!, 1],
                  [at + TRIP - 0.005, path[3]!, 1],
                  [at + TRIP, path[3]!, 0],
               ] as const,
         ),
         [1, end, 0],
      ]),
      ease: "linear",
   };
};

const pathD = (points: readonly Pt[]) =>
   `M${points.map(([x, y]) => `${x} ${y}`).join("L")}`;

const Wire = ({ d, color }: Readonly<{ d: string; color: string }>) => (
   <path d={d} fill="none" stroke={color} strokeWidth={1} />
);

const Layer = ({
   size: [w, h],
   children,
}: Readonly<{ size: Layout["size"]; children: ReactNode }>) => (
   <svg
      aria-hidden="true"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", inset: 0 }}
   >
      {children}
   </svg>
);

const rounded = (rect: Rect, radius: number): CSSProperties => ({
   ...box(...rect),
   borderRadius: radius,
});

/* Plan rows: the added resources, as shares of the module's width. */
const PLAN_ROWS = [0.52, 0.66, 0.4];

const Module = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 12) / 3;
   return (
      <div
         style={{
            ...rounded(rect, 4),
            border: `1px solid ${color}90`,
            background: `${color}12`,
         }}
      >
         <span
            style={{ ...box(4, 3.5, 3, 3), borderRadius: 1, background: color }}
         />
         <span
            style={{
               ...box(9, 4.25, w * 0.34, 1.5),
               borderRadius: 1,
               background: CHROME_GHOST,
            }}
         />
         {PLAN_ROWS.map((share, i) => (
            <motion.span
               key={share}
               {...animate({
                  times: back(PLAN_AT[i]!, 0.06),
                  scaleX: EMPTIED,
               })}
               style={{
                  ...box(4, 9 + i * pitch, w * share + 6, 4),
                  transformOrigin: "left center",
               }}
            >
               <span style={{ ...box(0, 1.5, 3, 1), background: color }} />
               <span style={{ ...box(1, 0.5, 1, 3), background: color }} />
               <span
                  style={{
                     ...box(6, 1, w * share, 2),
                     borderRadius: 1,
                     background: `${color}cc`,
                  }}
               />
            </motion.span>
         ))}
      </div>
   );
};

const GATE = 10;

const Gate = ({ at, passAt }: Readonly<{ at: Pt; passAt: number }>) => (
   <>
      <div
         style={{
            ...dot(at, GATE, "#0d1418"),
            border: `1px solid ${CHROME_GHOST}`,
         }}
      />
      <motion.div
         {...animate({ times: back(passAt, 0.025), opacity: EMPTIED })}
         style={{
            ...dot(at, GATE, "#10281b"),
            border: `1px solid ${GREEN}`,
         }}
      >
         <svg
            aria-hidden="true"
            viewBox="0 0 8 8"
            style={{ display: "block", width: "100%", height: "100%" }}
         >
            <path
               d="M2 4.2L3.5 5.7L6.1 2.6"
               fill="none"
               stroke={GREEN}
               strokeWidth={1.2}
               strokeLinecap="round"
               strokeLinejoin="round"
            />
         </svg>
      </motion.div>
   </>
);

const TASKS = [0, 1, 2];

/* Three ECS tasks under a name stroke and a health dot. */
const TargetGroup = ({
   rect,
   color,
   live = false,
}: Readonly<{ rect: Rect; color: string; live?: boolean }>) => {
   const [, , w, h] = rect;
   const task = 6;
   const gap = (w - 10 - task * 3) / 2;
   return (
      <div
         style={{
            ...rounded(rect, 4),
            border: `1px solid ${live ? color : CHROME_LINE}`,
            background: live ? `${color}1f` : CHROME_FILL,
         }}
      >
         <span
            style={{
               ...box(4, 4.5, 10, 1.5),
               borderRadius: 1,
               background: live ? `${color}b0` : CHROME_HAIR,
            }}
         />
         <span style={dot([w - 6, 5.25], 3.5, live ? color : CHROME_HAIR)} />
         {TASKS.map((i) => (
            <span
               key={i}
               style={{
                  ...box(4 + i * (task + gap), h - task - 6, task, task),
                  borderRadius: 1.5,
                  background: live ? color : CHROME_HAIR,
               }}
            />
         ))}
      </div>
   );
};

interface PipelineAnimProps {
   color: string;
   /** The phone strip's canvas; tall otherwise. */
   wide?: boolean;
}

const PipelineAnim = ({ color, wide = false }: Readonly<PipelineAnimProps>) => {
   const layout = wide ? WIDE : TALL;
   const { size, gates, alb } = layout;
   const fill: CSSProperties = { position: "absolute", inset: 0 };
   return (
      <div style={{ position: "relative", width: size[0], height: size[1] }}>
         <Layer size={size}>
            <Wire d={layout.wires} color={CHROME_HAIR} />
            <Wire d={pathD(layout.toBlue)} color={CHROME_HAIR} />
            <Wire d={pathD(layout.toGreen)} color={CHROME_HAIR} />
         </Layer>

         <Module rect={layout.module} color={color} />
         <TargetGroup rect={layout.blue} color={color} />
         <TargetGroup rect={layout.green} color={GREEN} />

         <motion.div {...animate(BLUE_LIVE)} style={fill}>
            <Layer size={size}>
               <Wire d={pathD(layout.toBlue)} color={color} />
            </Layer>
            <TargetGroup rect={layout.blue} color={color} live />
         </motion.div>
         <motion.div {...animate(GREEN_LIVE)} style={fill}>
            <Layer size={size}>
               <Wire d={pathD(layout.toGreen)} color={GREEN} />
            </Layer>
            <TargetGroup rect={layout.green} color={GREEN} live />
         </motion.div>

         <motion.span
            {...animate(requestKeys(layout))}
            style={dot([0, 0], 3.5, "#fff")}
         />

         {gates.map((at, i) => (
            <Gate key={at[0]} at={at} passAt={GATE_AT[i]!} />
         ))}
         <span
            style={{
               ...MICRO_LABEL,
               left: gates[1][0],
               top: gates[1][1] - GATE / 2 - 1.5,
               transform: "translate(-50%, -100%)",
               color: `${color}dd`,
            }}
         >
            TFTEST
         </span>
         <motion.span
            {...animate(runKeys(layout.run))}
            style={dot([0, 0], 4, color)}
         />

         <div
            style={{
               ...rounded(alb, alb[3] / 2),
               border: `1px solid ${CHROME_GHOST}`,
               background: "#182126",
               display: "grid",
               placeItems: "center",
            }}
         >
            <span
               style={{
                  ...MICRO_LABEL,
                  position: "static",
                  color: "rgba(255,255,255,0.8)",
               }}
            >
               ALB
            </span>
         </div>
      </div>
   );
};

export default PipelineAnim;
