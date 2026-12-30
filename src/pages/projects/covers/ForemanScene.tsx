import type { ReactNode } from "react";
import { motion } from "motion/react";
import { AMBER, GREEN } from "@/constants/theme";
import { Bar, Label, Panel, Shell, Wire } from "./kit/primitives";
import {
   DOTS,
   PANEL_SOLID,
   W03,
   W06,
   W10,
   W16,
   W25,
   W40,
   W55,
   W70,
   backAtFor,
   clock,
   loopProps,
   shown,
} from "./kit/sceneTokens";
import type { Loop, Pt, TintProps } from "./kit/sceneTokens";

/*
 * foreman, playing examples/feature-plan.json: the plan's six subtasks are
 * written, `plan.py check` passes over them, then they leave the plan in
 * dependency waves for the lane of the model their kind routes to (map on
 * Haiku; two builders on Sonnet; docs on Haiku, review and verify on Sonnet).
 * In wave two one builder comes back wrong, so it climbs one tier to Opus and
 * the last wave waits for it. The board rim lights once: the single verify.
 * The loop opens on the finished run, so the frozen Reduced frame is the
 * whole plan done: it clears, replays, then holds. One 6 s loop.
 */

const beat = clock(6);
/* everything the run wrote fades out here at the top of every loop */
const CLEAR = [0.05, 0.09];
const backAt = backAtFor(CLEAR);

const CARD_W = 44;
const CARD_H = 15;
const PLAN_X = 36;
const rowY = (row: number) => 39 + row * 20;

/* board columns are waves, board lanes are model tiers */
const COLS = [110, 158, 206];
const COL_STEP = COLS[1] - COLS[0];
const LANE_X = 104;
const LANE_W = 190;
const LANE_H = 46;
const LANES: [string, number][] = [
   ["OPUS", 18],
   ["SONNET", 67],
   ["HAIKU", 116],
];
const OPUS_Y = 33.5;
const SONNET_Y = [73, 92];
const HAIKU_Y = 131.5;

const MAP: Pt = [COLS[0], HAIKU_Y];
const BUILD_API: Pt = [COLS[1], SONNET_Y[0]];
const BUILD_UI: Pt = [COLS[1], SONNET_Y[1]];
const RERUN: Pt = [COLS[1], OPUS_Y];
const DOCS: Pt = [COLS[2], HAIKU_Y];
const REVIEW: Pt = [COLS[2], SONNET_Y[0]];
const VERIFY: Pt = [COLS[2], SONNET_Y[1]];

/* launch and landing of each wave, then the climb between waves two and three */
const WAVE_1 = [0.29, 0.35];
const WAVE_2 = [0.42, 0.48];
const CLIMB = [0.58, 0.65];
const WAVE_3 = [0.71, 0.77];

/* A card fades in on its plan row, flies to its cell and stays there; the
   flight is keyed from the cell, where the card is drawn. */
const flight = (row: number, [x, y]: Pt, [go, land]: number[]): Loop => {
   const dx = PLAN_X - x;
   const dy = rowY(row) - y;
   const write = 0.1 + row * 0.012;
   return beat({
      times: [0, ...CLEAR, write, write + 0.03, go, land, 1],
      opacity: [1, 1, 0, 0, 1, 1, 1, 1],
      x: [0, 0, dx, dx, dx, dx, 0, 0],
      y: [0, 0, dy, dy, dy, dy, 0, 0],
   });
};

/* build-ui lands on Sonnet first, waits there, then climbs to Opus */
const climber = (row: number): Loop => {
   const dx = PLAN_X - RERUN[0];
   const dy = rowY(row) - RERUN[1];
   const drop = BUILD_UI[1] - RERUN[1];
   const write = 0.1 + row * 0.012;
   return beat({
      times: [0, ...CLEAR, write, write + 0.03, ...WAVE_2, ...CLIMB, 1],
      opacity: [1, 1, 0, 0, 1, 1, 1, 1, 1, 1],
      x: [0, 0, dx, dx, dx, dx, 0, 0, 0, 0],
      y: [0, 0, dy, dy, dy, dy, drop, drop, 0, 0],
   });
};

interface Unit {
   id: string;
   cell: Pt;
   /* name bar width */
   name: number;
   loop: Loop;
}

/* paint order: map crosses over the rows below it as it leaves */
const UNITS: Unit[] = [
   { id: "api", cell: BUILD_API, name: 20, loop: flight(1, BUILD_API, WAVE_2) },
   { id: "docs", cell: DOCS, name: 14, loop: flight(3, DOCS, WAVE_3) },
   { id: "review", cell: REVIEW, name: 19, loop: flight(4, REVIEW, WAVE_3) },
   { id: "verify", cell: VERIFY, name: 16, loop: flight(5, VERIFY, WAVE_3) },
   { id: "ui", cell: RERUN, name: 18, loop: climber(2) },
   { id: "map", cell: MAP, name: 13, loop: flight(0, MAP, WAVE_1) },
];

/* where the finished cards sit, by the moment their result is in */
const DONE: [Pt[], Loop][] = [
   [[MAP], beat(backAt(0.38, 0.02))],
   [[BUILD_API], beat(backAt(0.52, 0.02))],
   [[RERUN], beat(backAt(0.68, 0.02))],
   [[DOCS, REVIEW, VERIFY], beat(backAt(0.8, 0.02))],
];

const WRONG = beat(shown(0.52, 0.645, 0.02));
const SCAN = beat({
   times: [0, 0.18, 0.19, 0.26, 0.27, 1],
   opacity: [0, 0, 1, 1, 0, 0],
   y: [0, 0, 0, 118, 118, 0],
});
const PASSED = beat(backAt(0.26, 0.02));
const VERIFIED = beat(backAt(0.85));
/* the wave now running */
const WAVE = beat({
   times: [0, 0.27, 0.29, 0.4, 0.43, 0.69, 0.72, 0.84, 0.87, 1],
   opacity: [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
   x: [0, 0, 0, 0, 1, 1, 2, 2, 2, 0].map((w) => w * COL_STEP),
});

const Move = ({
   loop,
   children,
}: Readonly<{ loop: Loop; children: ReactNode }>) => (
   <motion.g {...loopProps(loop)}>{children}</motion.g>
);

const tick = (x: number, y: number) => `M${x},${y} l2.4,2.4 l4.6,-4.8`;

/* one subtask: an agent mark and its name */
const Card = ({ cell: [x, y], name }: Readonly<{ cell: Pt; name: number }>) => (
   <>
      <Panel
         box={[x, y, CARD_W, CARD_H]}
         rx={4}
         fill={PANEL_SOLID}
         stroke={W25}
      />
      <circle cx={x + 7} cy={y + CARD_H / 2} r={2} fill={W40} />
      <Bar box={[x + 12, y + 5.75, name, 3.5]} fill={W40} />
   </>
);

const Done = ({ cell: [x, y] }: Readonly<{ cell: Pt }>) => (
   <>
      <Panel
         box={[x, y, CARD_W, CARD_H]}
         rx={4}
         fill={`${GREEN}24`}
         stroke={GREEN}
      />
      <Wire d={tick(x + 34, y + CARD_H / 2)} stroke={GREEN} width={1.6} />
   </>
);

const Plan = () => (
   <>
      <Panel box={[26, 18, 64, 144]} rx={8} />
      <Wire d="M26,34.5 H90" />
      {UNITS.map(({ id }, row) => (
         <Panel
            key={id}
            box={[PLAN_X, rowY(row), CARD_W, CARD_H]}
            rx={4}
            fill="none"
            stroke={W06}
         />
      ))}
      <Move loop={PASSED}>
         <Wire d={tick(78, 26.5)} stroke={GREEN} width={1.6} />
      </Move>
   </>
);

const Board = ({ tint }: TintProps) => (
   <>
      {LANES.map(([name, y]) => (
         <Panel key={name} box={[LANE_X, y, LANE_W, LANE_H]} rx={7} />
      ))}
      <Move loop={WAVE}>
         <Panel
            box={[COLS[0] - 3, 21, CARD_W + 6, 138]}
            rx={6}
            fill={W03}
            stroke={W16}
         />
      </Move>
      {[MAP, BUILD_API, BUILD_UI, DOCS, REVIEW, VERIFY].map(([x, y]) => (
         <Panel
            key={`${x} ${y}`}
            box={[x, y, CARD_W, CARD_H]}
            rx={4}
            fill="none"
            stroke={W10}
         />
      ))}
      <Move loop={VERIFIED}>
         {LANES.map(([name, y]) => (
            <Panel
               key={name}
               box={[LANE_X, y, LANE_W, LANE_H]}
               rx={7}
               fill="none"
               stroke={`${tint}80`}
            />
         ))}
      </Move>
   </>
);

const Units = () => (
   <>
      {UNITS.map(({ id, cell, name, loop }) => (
         <Move key={id} loop={loop}>
            <Card cell={cell} name={name} />
            {id === "ui" && (
               <Move loop={WRONG}>
                  <Panel
                     box={[...RERUN, CARD_W, CARD_H]}
                     rx={4}
                     fill={`${AMBER}1f`}
                     stroke={AMBER}
                  />
                  <Wire
                     d={`M${RERUN[0] + 35},${RERUN[1] + 5} l5,5 m0,-5 l-5,5`}
                     stroke={AMBER}
                     width={1.6}
                  />
               </Move>
            )}
         </Move>
      ))}
      {DONE.map(([cells, loop]) => (
         <Move key={cells.join(" ")} loop={loop}>
            {cells.map((cell) => (
               <Done key={cell.join(" ")} cell={cell} />
            ))}
         </Move>
      ))}
   </>
);

const Stage = ({ tint }: TintProps) => (
   <>
      <Plan />
      <Board tint={tint} />
      <Units />
      {/* plan.py check, over the cards it reads */}
      <Move loop={SCAN}>
         <Bar box={[29, 37, 58, 2]} fill={tint} />
      </Move>
   </>
);

const ForemanScene = ({ tint }: Readonly<TintProps>) => (
   <Shell
      tint={tint}
      focus="58% 40%"
      texture={DOTS}
      stage={<Stage tint={tint} />}
   >
      <Label at={[33, 26.5]} color={W70}>
         PLAN.PY
      </Label>
      {LANES.map(([name, y]) => (
         <Label key={name} at={[256, y + LANE_H / 2]} color={W55}>
            {name}
         </Label>
      ))}
   </Shell>
);

export default ForemanScene;
