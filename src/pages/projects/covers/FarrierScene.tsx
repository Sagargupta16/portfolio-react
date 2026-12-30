import type { CSSProperties } from "react";
import { motion } from "motion/react";
import type { MotionStyle } from "motion/react";
import { AMBER } from "@/constants/theme";
import { Bar, Label, Packet, Panel, Shell, Wire } from "./kit/primitives";
import {
   DOTS,
   INK,
   NON_SCALING,
   PANEL_SOLID,
   W03,
   W10,
   W16,
   W25,
   W40,
   W55,
   backAtFor,
   clock,
   label,
   layer,
   loopProps,
   pct,
   pctX,
   pctY,
   shown,
} from "./kit/sceneTokens";
import type { Keys, Loop, TintProps } from "./kit/sceneTokens";

/*
 * farrier: one instruction file, twice. The green LIVE frame marks the side
 * Claude Code reads, and it moves only at the end.
 * 1. scan flags two faults in before/: a broken line and an overgrown block.
 * 2. start copies the file to after/, faults included; before/ stays as it is.
 * 3. The repair edits the copy only: the break is mended, the block is
 *    trimmed and the lines below it close up.
 * 4. prove sends the same prompts, from the middle, to both sides. The old
 *    file misses some, the copy passes.
 * 5. apply moves the frame to after/, and undo brings it back.
 * The loop opens on the finished repair, so the frozen Reduced frame is the
 * result, and undo is what rewinds it. A frozen loop has no transform, so
 * what moves is drawn at its rest spot. One 6 s loop, 13 animated nodes.
 */

const beat = clock(6);

/* undo, then everything the run made clears; it resets while hidden */
const UNDO = [0.07, 0.14];
const CLEAR = [0.15, 0.19];
const RESET = [0.2, 0.22];
const COPY = [0.32, 0.42];
const MEND = [0.46, 0.52];
const TRIM = [0.54, 0.59];
const CLOSE_UP = [0.57, 0.63];
const TRIPS = [0.65, 0.71, 0.77];
const TRIP = 0.05;
const APPLY = [0.86, 0.93];

/* ---------- geometry ---------- */

const BEFORE_X = 30;
const AFTER_X = 198;
const SHIFT = AFTER_X - BEFORE_X;
const SHEET_W = 92;
const SHEET_Y = 22;
const SHEET_H = 124;
const HEAD_Y = 31;
const RULE_Y = 40;
const ROW_H = 4;

/* line bars as [row centre, width]; the faulty ones are drawn apart */
const HEAD_ROWS: [number, number][] = [
   [51, 40],
   [60, 68],
];
const BROKEN_Y = 71;
const BLOCK: [number, number][] = [
   [82, 72],
   [91, 62],
];
const TAIL_ROWS: [number, number][] = [
   [102, 34],
   [111, 70],
   [120, 56],
   [129, 64],
];
const TAIL_RISE = 20;

/* the prompts, and where each side's result lands on the way to its sheet */
const MID = 160;
const PROMPT_Y = [62, 91, 120];
const CHIP_W = 28;
const CHIP_H = 16;
const RESULT_DX = 26;
const RESULT_R = 5;
/* below the prompts, clear of the LIVE tag as the frame passes */
const UNDO_Y = 139;
/* which prompts the old file already got right */
const OLD_PASSES = [false, true, false];

const ORIGIN_LEFT: MotionStyle = { originX: 0 };

/* ---------- timelines ---------- */

const backAt = backAtFor(CLEAR);

/* finished at rest, rewound while the copy is hidden, done again in `span` */
const redo = ([on, off]: number[], done: number, raw: number) => ({
   times: [0, ...RESET, on, off, 1],
   track: [done, done, raw, raw, done, done],
});

const mend = redo(MEND, 1, 0);
const trim = redo(TRIM, 0, 1);
const rise = redo(CLOSE_UP, 0, TAIL_RISE);

const FLAGS = [0.22, 0.26].map((at) => beat(backAt(at, 0.03)));
const COPIED = beat({
   times: [0, ...CLEAR, 0.29, COPY[0], COPY[1], 1],
   x: [0, 0, 0, -SHIFT, -SHIFT, 0, 0],
   opacity: [1, 1, 0, 0, 1, 1, 1],
});
const MENDED = beat({ times: mend.times, scaleX: mend.track });
const TRIMMED = beat({
   times: trim.times,
   scaleX: trim.track,
   opacity: trim.track,
});
const RISEN = beat({ times: rise.times, y: rise.track });
const RESULTS = TRIPS.map((on) => beat(backAt(on + TRIP, 0.02)));
const LIVE = beat({
   times: [0, ...UNDO, ...APPLY, 1],
   x: [0, 0, -SHIFT, -SHIFT, 0, 0].map(pctX),
});
const UNDONE = beat(shown(0.04, 0.2));

/* one packet per side: each prompt in turn, sliding home while hidden */
const outbound = (dir: 1 | -1): Keys => {
   const from = MID + (dir * CHIP_W) / 2;
   const to = MID + dir * (MID - BEFORE_X - SHEET_W);
   const frames: [number, number, number, number][] = [
      [0, from, PROMPT_Y[0], 0],
   ];
   TRIPS.forEach((on, i) => {
      const y = PROMPT_Y[i];
      frames.push(
         [on - 0.005, from, y, 0],
         [on, from, y, 1],
         [on + TRIP - 0.005, to, y, 1],
         [on + TRIP, to, y, 0],
      );
   });
   frames.push([1, from, PROMPT_Y[0], 0]);
   return {
      times: frames.map(([t]) => t),
      x: frames.map(([, x]) => pctX(x)),
      y: frames.map(([, , y]) => pctY(y)),
      opacity: frames.map(([, , , o]) => o),
      ease: "linear",
   };
};
const TO_BEFORE = beat(outbound(-1));
const TO_AFTER = beat(outbound(1));

/* ---------- the file ---------- */

const Rows = ({
   x,
   rows,
   fill,
}: Readonly<{ x: number; rows: [number, number][]; fill: string }>) => (
   <>
      {rows.map(([y, w]) => (
         <Bar key={y} box={[x + 10, y - ROW_H / 2, w, ROW_H]} fill={fill} />
      ))}
   </>
);

/* a line with a piece missing: a path that no longer resolves */
const Broken = ({ x, fill }: Readonly<{ x: number; fill: string }>) => (
   <>
      <Bar box={[x + 10, BROKEN_Y - 2, 30, ROW_H]} fill={fill} />
      <Bar box={[x + 52, BROKEN_Y - 2, 22, ROW_H]} fill={fill} />
   </>
);

const Sheet = ({ x, fill }: Readonly<{ x: number; fill: string }>) => (
   <>
      <Panel box={[x, SHEET_Y, SHEET_W, SHEET_H]} fill={fill} stroke={W16} />
      <Wire d={`M${x},${RULE_Y} H${x + SHEET_W}`} />
      <Rows x={x} rows={HEAD_ROWS} fill={W25} />
   </>
);

const Fault = ({
   loop,
   children,
}: Readonly<{ loop: Loop; children: React.ReactNode }>) => (
   <motion.g {...loopProps(loop)}>{children}</motion.g>
);

const Before = () => (
   <>
      <Sheet x={BEFORE_X} fill={PANEL_SOLID} />
      <Broken x={BEFORE_X} fill={W25} />
      <Rows x={BEFORE_X} rows={BLOCK} fill={W25} />
      <Rows x={BEFORE_X} rows={TAIL_ROWS} fill={W25} />
      <Fault loop={FLAGS[0]}>
         <Broken x={BEFORE_X} fill={AMBER} />
      </Fault>
      <Fault loop={FLAGS[1]}>
         <Rows x={BEFORE_X} rows={BLOCK} fill={AMBER} />
      </Fault>
   </>
);

const After = ({ tint }: TintProps) => (
   <motion.g {...loopProps(COPIED)}>
      <Sheet x={AFTER_X} fill={PANEL_SOLID} />
      <Broken x={AFTER_X} fill={AMBER} />
      <motion.g style={ORIGIN_LEFT} {...loopProps(MENDED)}>
         <Bar box={[AFTER_X + 10, BROKEN_Y - 2, 64, ROW_H]} fill={tint} />
      </motion.g>
      <motion.g style={ORIGIN_LEFT} {...loopProps(TRIMMED)}>
         <Rows x={AFTER_X} rows={BLOCK} fill={AMBER} />
      </motion.g>
      <motion.g {...loopProps(RISEN)}>
         <g transform={`translate(0 ${-TAIL_RISE})`}>
            <Rows x={AFTER_X} rows={TAIL_ROWS} fill={W25} />
         </g>
      </motion.g>
   </motion.g>
);

/* ---------- the test ---------- */

const Prompt = ({ y }: Readonly<{ y: number }>) => {
   const x = MID - CHIP_W / 2;
   return (
      <>
         <Wire d={`M${BEFORE_X + SHEET_W},${y} H${AFTER_X}`} stroke={W16} />
         <Panel
            box={[x, y - CHIP_H / 2, CHIP_W, CHIP_H]}
            rx={5}
            fill={PANEL_SOLID}
            stroke={W40}
         />
         <Bar box={[x + 6, y - 4, 16, 2.5]} fill={W55} />
         <Bar box={[x + 6, y + 1.5, 10, 2.5]} fill={W25} />
         {[-RESULT_DX, RESULT_DX].map((dx) => (
            <circle
               key={dx}
               cx={MID + dx}
               cy={y}
               r={RESULT_R}
               fill={INK}
               stroke={W25}
               vectorEffect={NON_SCALING}
            />
         ))}
      </>
   );
};

const tick = (x: number, y: number) =>
   `M${x - 2.4},${y + 0.2} L${x - 0.6},${y + 2} L${x + 2.5},${y - 1.8}`;
const cross = (x: number, y: number) =>
   `M${x - 1.8},${y - 1.8} L${x + 1.8},${y + 1.8} M${x + 1.8},${y - 1.8} L${x - 1.8},${y + 1.8}`;

/* both answers to one prompt, side by side */
const Result = ({ i, tint }: TintProps & { i: number }) => {
   const y = PROMPT_Y[i];
   const old = MID - RESULT_DX;
   const fresh = MID + RESULT_DX;
   return (
      <motion.g {...loopProps(RESULTS[i])}>
         <Wire
            d={OLD_PASSES[i] ? tick(old, y) : cross(old, y)}
            stroke={W55}
            width={1.4}
         />
         <circle cx={fresh} cy={y} r={RESULT_R} fill={tint} />
         <Wire d={tick(fresh, y)} stroke={INK} width={1.6} />
      </motion.g>
   );
};

const Stage = ({ tint }: TintProps) => (
   <>
      <rect
         x={AFTER_X}
         y={SHEET_Y}
         width={SHEET_W}
         height={SHEET_H}
         rx={7}
         fill={W03}
         stroke={W16}
         strokeDasharray="3 3"
         vectorEffect={NON_SCALING}
      />
      <Wire d={`M${AFTER_X},${RULE_Y} H${AFTER_X + SHEET_W}`} stroke={W10} />
      <Before />
      {PROMPT_Y.map((y, i) => (
         <g key={y}>
            <Prompt y={y} />
            <Result i={i} tint={tint} />
         </g>
      ))}
      {/* last, so the copy passes over the prompts on its way across */}
      <After tint={tint} />
   </>
);

/* ---------- the live side ---------- */

const FRAME_GAP = 3;
const frame = (tint: string): CSSProperties => ({
   position: "absolute",
   boxSizing: "border-box",
   left: pctX(BEFORE_X - FRAME_GAP),
   top: pctY(SHEET_Y - FRAME_GAP),
   width: pctX(SHEET_W + FRAME_GAP * 2),
   height: pctY(SHEET_H + FRAME_GAP * 2),
   border: `1.5px solid ${tint}`,
   borderRadius: 10,
});
const liveTag = (tint: string): CSSProperties => ({
   ...label,
   right: pct(FRAME_GAP + 7, SHEET_W + FRAME_GAP * 2),
   top: pct(HEAD_Y - SHEET_Y + FRAME_GAP, SHEET_H + FRAME_GAP * 2),
   transform: "translateY(-50%)",
   color: tint,
});

const LiveFrame = ({ tint }: TintProps) => (
   <motion.div style={layer} {...loopProps(LIVE)}>
      <div style={{ ...layer, transform: `translateX(${pctX(SHIFT)})` }}>
         <div style={frame(tint)}>
            <span style={liveTag(tint)}>LIVE</span>
         </div>
      </div>
   </motion.div>
);

const FarrierScene = ({ tint }: Readonly<TintProps>) => (
   <Shell
      tint={tint}
      focus="76% 42%"
      texture={DOTS}
      stage={<Stage tint={tint} />}
   >
      <Packet color={tint} loop={TO_BEFORE} />
      <Packet color={tint} loop={TO_AFTER} />
      <Label at={[BEFORE_X + 9, HEAD_Y]}>BEFORE</Label>
      <Label at={[AFTER_X + 9, HEAD_Y]}>AFTER</Label>
      <Label at={[MID, UNDO_Y]} color={tint} centered loop={UNDONE}>
         UNDO
      </Label>
      <LiveFrame tint={tint} />
   </Shell>
);

export default FarrierScene;
