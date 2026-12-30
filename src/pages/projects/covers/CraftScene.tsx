import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";
import { AMBER, GREEN } from "@/constants/theme";
import { Bar, Label, Panel, Shell, Trace, Wire } from "./kit/primitives";
import {
   NON_SCALING,
   PANEL_SOLID,
   RAILS,
   STAGE_H,
   STAGE_W,
   W10,
   W16,
   W25,
   W40,
   W55,
   W70,
   backAtFor,
   clock,
   layer,
   loopProps,
   pctY,
   shown,
} from "./kit/sceneTokens";
import type { Loop, TintProps } from "./kit/sceneTokens";

/*
 * craftsmanship: seven SKILL.md files hang in a rack over a workbench, in
 * README order (plan, guard, debug, verify, review, audit, ship). One piece of
 * work slides along the bench and the skill whose moment has come pulls down
 * its sheet, a lookup table:
 *   plan    lights first, before the work moves
 *   guard   finds DROP TABLE in its destructive commands, so a stop drops in
 *           front of the work until that row is confirmed
 *   verify  matches the change type; the work leans on the stop, is refused,
 *           and only passes once the thing has really run (the outline closes)
 *   ship    its checklist comes down ticked and the work is out
 * Debug, review and audit stay racked: a skill loads only on its trigger.
 * The loop opens on the shipped state, so the frozen Reduced frame is the
 * finished bench: it clears, then replays. A frozen loop has no transform,
 * so what moves is drawn at its rest spot and offset from there.
 */

const beat = clock(6);
const CLEAR = [0.05, 0.09];
const backAt = backAtFor(CLEAR);

/* rack: seven tabs, sheets pull down out of its lower edge */
const TAB_W = 32;
const RACK_Y = 16;
const RACK_H = 20;
const RACK_BOTTOM = RACK_Y + RACK_H;
const tabX = (i: number) => 43 + i * 39;
const [PLAN, GUARD, VERIFY, SHIP] = [0, 1, 3, 6].map(tabX);

const SHEET_W = 80;
const SHEET_H = 64;
const SHEET_BOTTOM = RACK_BOTTOM + SHEET_H;
const GUARD_X = 26;
const VERIFY_X = 120;
const SHIP_X = 214;
const ROW_Y = [62, 76, 90];

/* bench and the work on it */
const BENCH_Y = 142;
const WORK_TOP = BENCH_Y - 27;
const STOP_H = BENCH_Y - SHEET_BOTTOM;

const GUARD_IN = [0.2, 0.27];
const HELD = [0.29, 0.43];
const VERIFY_IN = [0.45, 0.53];
const REFUSED = [0.55, 0.58, 0.61];
const RUN = [0.61, 0.72];
const SHIP_IN = [0.76, 0.84];

/* The rack light and the work share their stops along the bench, hidden only
   while they go home; the work also leans on the verify stop. Offsets run from
   the ship tab, where both rest. */
const moving = (lean: number): Loop => {
   const frames: [number, number, number][] = [
      [0, SHIP, 1],
      [CLEAR[0], SHIP, 1],
      [CLEAR[1], SHIP, 0],
      [CLEAR[1] + 0.01, PLAN, 0],
      [0.13, PLAN, 1],
      [GUARD_IN[0], PLAN, 1],
      [GUARD_IN[1], GUARD, 1],
      [VERIFY_IN[0], GUARD, 1],
      [VERIFY_IN[1], VERIFY, 1],
      [REFUSED[0], VERIFY, 1],
      [REFUSED[1], VERIFY + lean, 1],
      [REFUSED[2], VERIFY, 1],
      [SHIP_IN[0], VERIFY, 1],
      [SHIP_IN[1], SHIP, 1],
      [1, SHIP, 1],
   ];
   return beat({
      times: frames.map(([t]) => t),
      x: frames.map(([, x]) => x - SHIP),
      opacity: frames.map(([, , o]) => o),
   });
};

/* a sheet is up behind the rack until its moment, then stays down */
const UP = pctY(-SHEET_H - 2);
const pulled = ([on, off]: number[]): Loop =>
   beat({
      times: [0, ...CLEAR, on, off, 1],
      y: ["0%", "0%", UP, UP, "0%", "0%"],
   });

/* a stop slides out of the sheet onto the bench and back */
const stop = (on: number, off: number): Loop =>
   beat({
      times: [0, on - 0.03, on, off, off + 0.03, 1],
      y: [-STOP_H, -STOP_H, 0, 0, -STOP_H, -STOP_H],
      opacity: [0, 0, 1, 1, 0, 0],
   });

const LIGHT = moving(0);
const WORK = moving(4);
const GUARD_SHEET = pulled(GUARD_IN);
const VERIFY_SHEET = pulled(VERIFY_IN);
const SHIP_SHEET = pulled(SHIP_IN);
const HOLD = beat(shown(HELD[0] - 0.02, HELD[1] + 0.03));
const GUARD_STOP = stop(HELD[0], HELD[1]);
const VERIFY_STOP = stop(VERIFY_IN[1], RUN[1]);
const MATCHED = beat(backAt(VERIFY_IN[1]));
const RAN = beat({
   times: [0, ...CLEAR, ...RUN, 1],
   pathLength: [1, 1, 0, 0, 1, 1],
   opacity: [1, 0, 0, 1, 1, 1],
});
const DONE = beat(backAt(RUN[1], 0.03));
/* the go-ahead lands just before the stop lifts */
const CONFIRMED = beat(backAt(HELD[1] - 0.04, 0.02));

/* one glyph per skill, drawn around the tab centre */
const GLYPHS = [
   /* plan: numbered steps */
   "M-5,-4 H-4 M-1,-4 H5 M-5,0 H-4 M-1,0 H5 M-5,4 H-4 M-1,4 H3",
   /* guard: shield */
   "M0,-5.5 L5,-3.5 V0 Q5,4 0,6 Q-5,4 -5,0 V-3.5 Z",
   /* debug: narrow to one spot */
   "M-5,-2 V-5 H-2 M2,-5 H5 V-2 M5,2 V5 H2 M-2,5 H-5 V2 M-0.6,0 H0.6",
   /* verify: run it */
   "M-3.5,-5 L5,0 L-3.5,5 Z",
   /* review: a comment on the diff */
   "M-5.5,-4.5 H5.5 V3 H-1 L-4,5.5 V3 H-5.5 Z M-2.5,-1 H2.5",
   /* audit: look through the repo */
   "M2.5,-1 A3.5,3.5 0 1 1 -4.5,-1 A3.5,3.5 0 1 1 2.5,-1 M1.6,1.6 L5.5,5.5",
   /* ship: out and up */
   "M0,2.5 V-5.5 M-3.5,-2 L0,-5.5 L3.5,-2 M-5.5,2 V5.5 H5.5 V2",
];

const Rack = ({ tint }: TintProps) => (
   <>
      {GLYPHS.map((d, i) => (
         <g key={d} transform={`translate(${tabX(i)} ${RACK_Y + RACK_H / 2})`}>
            <Panel
               box={[-TAB_W / 2, -RACK_H / 2, TAB_W, RACK_H]}
               rx={4}
               fill={PANEL_SOLID}
            />
            <Wire d={d} stroke={W55} />
         </g>
      ))}
      <motion.g {...loopProps(LIGHT)}>
         <Panel
            box={[SHIP - TAB_W / 2, RACK_Y, TAB_W, RACK_H]}
            rx={4}
            fill={`${tint}26`}
            stroke={tint}
         />
      </motion.g>
   </>
);

/* everything above the rack's lower edge is behind the rack */
const behindRack: CSSProperties = {
   ...layer,
   clipPath: `inset(${pctY(RACK_BOTTOM + 1)} 0 0 0)`,
};
const svgFill: CSSProperties = { ...layer, width: "100%", height: "100%" };

interface SheetProps extends TintProps {
   x: number;
   /* where the table's first column ends */
   column: number;
   name: string;
   loop: Loop;
   children: ReactNode;
   text?: ReactNode;
}

/* A skill sheet: its name, then a two-column table. */
const Sheet = ({
   x,
   column,
   name,
   tint,
   loop,
   children,
   text,
}: Readonly<SheetProps>) => (
   <motion.div style={layer} {...loopProps(loop)}>
      <svg
         viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
         preserveAspectRatio="none"
         style={svgFill}
      >
         <Panel
            box={[x, RACK_BOTTOM - 6, SHEET_W, SHEET_H + 6]}
            rx={5}
            fill={PANEL_SOLID}
            stroke={W16}
         />
         <Wire
            d={`M${x},54 H${x + SHEET_W} M${x + column},54 V${SHEET_BOTTOM} M${x},69 H${x + SHEET_W} M${x},83 H${x + SHEET_W}`}
         />
         {children}
      </svg>
      <Label at={[x + 7, 46]} color={tint}>
         {name}
      </Label>
      {text}
   </motion.div>
);

const RowLight = ({ x, color }: { x: number; color: string }) => (
   <Panel
      box={[x + 1, ROW_Y[1] - 7, SHEET_W - 2, 14]}
      rx={0}
      fill={`${color}26`}
      stroke={`${color}a6`}
   />
);

/* change type, then its minimum verification as three steps */
const VerifyRow = ({ row, fill }: { row: number; fill: string }) => (
   <>
      <Bar box={[VERIFY_X + 6, ROW_Y[row] - 1.75, 15, 3.5]} fill={fill} />
      {[33, 48, 63].map((dx) => (
         <Bar
            key={dx}
            box={[VERIFY_X + dx, ROW_Y[row] - 1.75, 11, 3.5]}
            fill={fill}
         />
      ))}
   </>
);

const tick = (x: number, y: number) => `M${x},${y} l2.5,2.5 l4.5,-5`;

const Sheets = ({ tint }: TintProps) => (
   <div style={behindRack}>
      <Sheet
         x={GUARD_X}
         column={62}
         name="GUARD"
         tint={tint}
         loop={GUARD_SHEET}
         text={
            <Label at={[GUARD_X + 6, ROW_Y[1]]} color={W70}>
               DROP TABLE
            </Label>
         }
      >
         <motion.g {...loopProps(HOLD)}>
            <RowLight x={GUARD_X} color={AMBER} />
         </motion.g>
         <Bar box={[GUARD_X + 7, ROW_Y[0] - 1.75, 34, 3.5]} fill={W16} />
         <Bar box={[GUARD_X + 7, ROW_Y[2] - 1.75, 42, 3.5]} fill={W16} />
         {ROW_Y.map((y) => (
            <Panel
               key={y}
               box={[GUARD_X + 67, y - 4, 8, 8]}
               rx={2}
               stroke={W25}
            />
         ))}
         <motion.g {...loopProps(CONFIRMED)}>
            <Wire
               d={tick(GUARD_X + 67.5, ROW_Y[1])}
               stroke={GREEN}
               width={1.5}
            />
         </motion.g>
      </Sheet>
      <Sheet
         x={VERIFY_X}
         column={27}
         name="VERIFY"
         tint={tint}
         loop={VERIFY_SHEET}
      >
         {ROW_Y.map((y, i) => (
            <VerifyRow key={y} row={i} fill={W16} />
         ))}
         <motion.g {...loopProps(MATCHED)}>
            <RowLight x={VERIFY_X} color={tint} />
            <VerifyRow row={1} fill={W70} />
         </motion.g>
      </Sheet>
      <Sheet x={SHIP_X} column={19} name="SHIP" tint={tint} loop={SHIP_SHEET}>
         {ROW_Y.map((y, i) => (
            <Bar
               key={y}
               box={[SHIP_X + 26, y - 1.75, [44, 32, 38][i], 3.5]}
               fill={W25}
            />
         ))}
         <Wire
            d={ROW_Y.map((y) => tick(SHIP_X + 6, y)).join(" ")}
            stroke={GREEN}
            width={1.5}
         />
      </Sheet>
   </div>
);

const Stop = ({ x, color, loop }: { x: number; color: string; loop: Loop }) => (
   <motion.g {...loopProps(loop)}>
      <Wire
         d={`M${x},${SHEET_BOTTOM + 2} V${BENCH_Y - 2}`}
         stroke={color}
         width={3}
      />
   </motion.g>
);

/* work outline from the top centre round, so a run closes the ring */
const L = -15;
const RING = `M0,${WORK_TOP} H${-L - 4} Q${-L},${WORK_TOP} ${-L},${WORK_TOP + 4} V${BENCH_Y - 5} Q${-L},${BENCH_Y - 1} ${-L - 4},${BENCH_Y - 1} H${L + 4} Q${L},${BENCH_Y - 1} ${L},${BENCH_Y - 5} V${WORK_TOP + 4} Q${L},${WORK_TOP} ${L + 4},${WORK_TOP} Z`;

/* the change itself: a small file with a few edited lines */
const Work = ({ tint }: TintProps) => (
   <motion.g {...loopProps(WORK)}>
      <g transform={`translate(${SHIP} 0)`}>
         <path
            d={RING}
            fill={PANEL_SOLID}
            stroke={W40}
            vectorEffect={NON_SCALING}
         />
         <Bar box={[L + 6, WORK_TOP + 6, 12, 3]} fill={W40} />
         <Bar box={[L + 6, WORK_TOP + 12, 18, 3]} fill={tint} />
         <Bar box={[L + 6, WORK_TOP + 18, 9, 3]} fill={W40} />
         <motion.g {...loopProps(HOLD)}>
            <path
               d={RING}
               fill={`${AMBER}33`}
               stroke={AMBER}
               vectorEffect={NON_SCALING}
            />
         </motion.g>
         <Trace d={RING} color={GREEN} width={2} loop={RAN} />
         <motion.g {...loopProps(DONE)}>
            <path d={RING} fill={PANEL_SOLID} />
            <path d={RING} fill={`${GREEN}26`} />
            <Wire
               d={`M-6,${WORK_TOP + 13} l4.5,4.5 l8,-9`}
               stroke={GREEN}
               width={2}
            />
         </motion.g>
      </g>
   </motion.g>
);

const Stage = ({ tint }: TintProps) => (
   <>
      {/* where a sheet will hang, so the bench stays balanced while it is up */}
      {[GUARD_X, VERIFY_X, SHIP_X].map((x) => (
         <path
            key={x}
            d={`M${x},${RACK_BOTTOM} v${SHEET_H} h${SHEET_W} v${-SHEET_H}`}
            fill="none"
            stroke={W10}
            strokeDasharray="3 3"
            vectorEffect={NON_SCALING}
         />
      ))}
      <Rack tint={tint} />
      <Panel box={[26, BENCH_Y, 268, 8]} rx={2} stroke={W25} />
      <Wire d="M40,150 V166 M280,150 V166 M40,160 H280" />
      <Stop x={GUARD + 20} color={AMBER} loop={GUARD_STOP} />
      <Stop x={VERIFY + 21} color={W70} loop={VERIFY_STOP} />
      <Work tint={tint} />
   </>
);

const CraftScene = ({ tint }: Readonly<TintProps>) => (
   <Shell
      tint={tint}
      focus="50% 62%"
      texture={RAILS}
      stage={<Stage tint={tint} />}
   >
      <Sheets tint={tint} />
   </Shell>
);

export default CraftScene;
