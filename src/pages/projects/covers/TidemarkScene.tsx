import { useId } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { MotionStyle } from "motion/react";
import { GREEN, TEXT_SECONDARY } from "@/constants/theme";
import { Bar, Label, Panel, Shell, Wire } from "./kit/primitives";
import {
   DOTS,
   NON_SCALING,
   PANEL_SOLID,
   W06,
   W10,
   W16,
   W25,
   W40,
   W55,
   clock,
   loopProps,
   shown,
} from "./kit/sceneTokens";
import type { Box, Loop, TintProps } from "./kit/sceneTokens";

/*
 * tidemark: a chat with the plugin's box above the prompt, laid out like the
 * real one: the ask and its time left, the bar with a part per step, the ask
 * that comes next.
 * 1. Every line Claude adds to the chat reports a step, and only then does
 *    the bar move. The time left is a range, sure up to the end of the solid
 *    part and at most to the end of the faint one. It runs down all the time
 *    and drops with each report.
 * 2. The bar is full: DONE. The ask leaves and the one under it moves up,
 *    with an empty bar and a wide range.
 * 3. While that one runs, a new ask is typed and sent: it is NEXT.
 * This is the opening picture again, one ask further on. The titles then
 * trade places on spots where they look the same, so each part ends where it
 * began and the frozen Reduced frame is that picture. One 6 s loop, 11
 * animated nodes.
 */

const beat = clock(6);

/* the bar's parts fill here: three of the first ask, two of the next one */
const FILLS = [
   [0.07, 0.11],
   [0.17, 0.21],
   [0.27, 0.31],
   [0.62, 0.66],
   [0.84, 0.88],
];
const LEAVE = [0.42, 0.45];
const MOVE_UP = [0.46, 0.53];
const START = [0.54, 0.57];
const TYPE = [0.67, 0.76];
const SEND = [0.77, 0.83];
/* the running and the waiting title change hands, each on its own spot. At the
   top one fades in over the other before that one fades out: two bars on one
   spot have thicker edges, so neither may come or go in one frame */
const SWAP_TOP = [0.89, 0.92];
const OUT_TOP = [0.925, 0.96];
const SWAP_NEXT = [0.975, 0.985];

/* ---------- geometry ---------- */

const TEXT_X = 44;
const BOX: Box = [34, 46, 252, 66];
const PROMPT: Box = [26, 118, 268, 27];
const PROMPT_Y = 131.5;

/* the lines of the box */
const ASK_Y = 60;
const BAR_Y = 77;
const NEXT_Y = 97;
/* the waiting title stands behind its label */
const NEXT_X = 71;
const TITLE_W = 84;
/* the opacity of a waiting title */
const DIM = 0.6;

const PARTS = [0, 1, 2, 3, 4];
const PART_W = 25;
const PART_STEP = 29;
const PART_H = 6;
/* parts finished in the opening picture; the one after them runs */
const REST = 2;
const partX = (part: number) => TEXT_X + part * PART_STEP;
const lengthOf = (parts: number) =>
   parts === 0 ? 0 : parts * PART_STEP - (PART_STEP - PART_W);

const CLOCK_X = 205;
const RANGE_X = 215;
const RANGE_W = 61;
const LEAST = 15;
const MOST = 36;

/* far enough apart that the next bubble waits out of sight behind the box */
const LINE_H = 15;
/* one ask in the chat: its bubble, then a line for each step */
const STEP_LINES = [96, 132, 78, 118, 104];
const ASK_LINES = STEP_LINES.length + 1;
const CHAT_LINES = Array.from({ length: ASK_LINES + 3 }, (_, i) => i);

const ORIGIN_LEFT: MotionStyle = { originX: 0 };

/* ---------- timelines ---------- */

const [THIRD, FOURTH, FIFTH, FIRST, SECOND] = FILLS;

/* one line up for each step, and one for the bubble of the next ask */
const LINE_UPS = [
   [0.04, 0.08],
   [0.14, 0.18],
   [0.24, 0.28],
   [0.48, 0.52],
   [0.59, 0.63],
   [0.81, 0.85],
];
const SCROLL = beat({
   times: [0, ...LINE_UPS.flat(), 1],
   y: [0, ...LINE_UPS.flatMap((_, i) => [i, i + 1]), ASK_LINES].map(
      (lines) => -lines * LINE_H,
   ),
});

const RUN = beat({
   times: [0, ...LEAVE, ...START, 1],
   opacity: [1, 1, 0, 0, 1, 1],
});
/* emptied while the bar is hidden */
const FILL = beat({
   times: [0, ...THIRD, ...FOURTH, ...FIFTH, 0.47, 0.5, ...FIRST, ...SECOND, 1],
   scaleX: [2, 2, 3, 3, 4, 4, 5, 5, 0, 0, 1, 1, 2, 2].map(
      (parts) => lengthOf(parts) / lengthOf(REST),
   ),
});
/* a slow run-down between the steps, a drop with each of them */
const LEFT = beat({
   times: [0, ...THIRD, ...FOURTH, ...FIFTH, 0.47, 0.5, ...FIRST, ...SECOND, 1],
   scaleX: [
      1, 0.92, 0.72, 0.65, 0.45, 0.38, 0, 0, 1.65, 1.55, 1.32, 1.2, 1.04, 1,
   ],
});

/* the running part as [time, part, opacity]: it breathes, is gone while the
   fill passes over it and comes back one part further on */
const LOW = 0.3;
const HIGH = 0.65;
const BREATH: [number, number, number][] = [
   [0, 2, HIGH],
   [0.07, 2, LOW],
   [0.1, 2, 0],
   [0.115, 3, 0],
   [0.135, 3, HIGH],
   [0.17, 3, LOW],
   [0.2, 3, 0],
   [0.215, 4, 0],
   [0.235, 4, HIGH],
   [0.27, 4, LOW],
   [0.3, 4, 0],
   [0.5, 0, 0],
   [0.54, 0, LOW],
   [0.585, 0, HIGH],
   [0.62, 0, LOW],
   [0.65, 0, 0],
   [0.665, 1, 0],
   [0.69, 1, LOW],
   [0.765, 1, HIGH],
   [0.84, 1, LOW],
   [0.87, 1, 0],
   [0.885, 2, 0],
   [0.905, 2, LOW],
   [1, 2, HIGH],
];
const RUNNING = beat({
   times: BREATH.map(([t]) => t),
   x: BREATH.map(([, part]) => (part - REST) * PART_STEP),
   opacity: BREATH.map(([, , o]) => o),
});

const DONE = beat(shown(FIFTH[1], 0.48));
const WAITING = beat({
   times: [0, MOVE_UP[0], 0.49, 0.81, 0.84, 1],
   opacity: [1, 1, 0, 0, 1, 1],
});

/* the title that is running when the loop opens */
const TITLE_NOW = beat({
   times: [0, LEAVE[1], 0.48, ...SWAP_TOP, 1],
   opacity: [1, 1, 0, 0, 1, 1],
});
/* the waiting one: it moves up, then goes back down while hidden */
const TITLE_NEXT = beat({
   times: [0, ...MOVE_UP, ...OUT_TOP, 0.967, ...SWAP_NEXT, 1],
   x: [0, 0, 1, 1, 1, 0, 0, 0, 0].map((up) => up * (TEXT_X - NEXT_X)),
   y: [0, 0, 1, 1, 1, 0, 0, 0, 0].map((up) => up * (ASK_Y - NEXT_Y)),
   opacity: [DIM, DIM, 1, 1, 0, 0, 0, DIM, DIM],
});
/* the typed one: it grows in the prompt and flies to the line below */
const TITLE_TYPED = beat({
   times: [0, TYPE[0] - 0.005, ...TYPE, ...SEND, ...SWAP_NEXT, 1],
   x: [1, 1, 1, 1, 1, 0, 0, 0, 1].map((below) => below * (48 - NEXT_X)),
   y: [1, 1, 1, 1, 1, 0, 0, 0, 1].map((below) => below * (PROMPT_Y - NEXT_Y)),
   scaleX: [0, 0, 0, 1, 1, 1, 1, 1, 0],
   opacity: [0, 0, 1, 1, 1, DIM, DIM, 0, 0],
});

/* ---------- parts ---------- */

const Move = ({
   loop,
   style,
   children,
}: Readonly<{ loop: Loop; style?: MotionStyle; children: ReactNode }>) => (
   <motion.g style={style} {...loopProps(loop)}>
      {children}
   </motion.g>
);

/* shows its children only inside the shape */
const Clip = ({
   shape,
   children,
}: Readonly<{ shape: ReactNode; children: ReactNode }>) => {
   const id = useId();
   return (
      <>
         <defs>
            <clipPath id={id}>{shape}</clipPath>
         </defs>
         <g clipPath={`url(#${id})`}>{children}</g>
      </>
   );
};

/* an opaque colour, so that two titles on one spot look like one */
const Title = ({ x, y }: Readonly<{ x: number; y: number }>) => (
   <Bar box={[x, y - 2.5, TITLE_W, 5]} fill={TEXT_SECONDARY} />
);

const ChatLine = ({ line }: Readonly<{ line: number }>) => {
   const y = 7 + line * LINE_H;
   const step = line % ASK_LINES;
   if (step === 0) {
      return (
         <>
            <Bar box={[198, y - 5.5, 88, 11]} fill={W10} />
            <Bar box={[207, y - 1.5, 70, 3]} fill={W25} />
         </>
      );
   }
   return (
      <>
         <circle cx={37} cy={y} r={1.8} fill={W40} />
         <Bar box={[TEXT_X, y - 1.5, STEP_LINES[step - 1], 3]} fill={W16} />
      </>
   );
};

/* the chat scrolls out at the top of the card and in from behind the box */
const Chat = () => (
   <Clip shape={<rect x={26} y={0} width={268} height={BOX[1]} />}>
      <Move loop={SCROLL}>
         {CHAT_LINES.map((line) => (
            <ChatLine key={line} line={line} />
         ))}
      </Move>
   </Clip>
);

const Steps = ({ tint }: TintProps) => {
   const y = BAR_Y - PART_H / 2;
   const parts = PARTS.map((part) => (
      <Bar key={part} box={[partX(part), y, PART_W, PART_H]} fill={W10} />
   ));
   return (
      <>
         {parts}
         <Clip shape={parts}>
            <Move loop={RUNNING}>
               <rect
                  x={partX(REST)}
                  y={y}
                  width={PART_W}
                  height={PART_H}
                  fill={tint}
               />
            </Move>
            <Move loop={FILL} style={ORIGIN_LEFT}>
               <rect
                  x={TEXT_X}
                  y={y}
                  width={lengthOf(REST)}
                  height={PART_H}
                  fill={tint}
               />
            </Move>
         </Clip>
         {/* the name of the step */}
         <Bar box={[196, BAR_Y - 1.75, 48, 3.5]} fill={W25} />
      </>
   );
};

const TimeLeft = ({ tint }: TintProps) => {
   const y = ASK_Y - 2.5;
   const track = <Bar box={[RANGE_X, y, RANGE_W, 5]} fill={W06} />;
   return (
      <>
         <circle
            cx={CLOCK_X}
            cy={ASK_Y}
            r={4.2}
            fill="none"
            stroke={W55}
            vectorEffect={NON_SCALING}
         />
         <Wire d={`M${CLOCK_X},${ASK_Y - 2.3} v2.3 l1.8,1`} stroke={W55} />
         {track}
         <Clip shape={track}>
            <Move loop={LEFT} style={ORIGIN_LEFT}>
               <rect x={RANGE_X} y={y} width={LEAST} height={5} fill={tint} />
               <rect
                  x={RANGE_X + LEAST}
                  y={y}
                  width={MOST - LEAST}
                  height={5}
                  fill={`${tint}59`}
               />
            </Move>
         </Clip>
      </>
   );
};

const Prompt = () => (
   <>
      <Panel box={PROMPT} rx={8} fill={PANEL_SOLID} stroke={W16} />
      <Wire d={`M36,${PROMPT_Y - 3.4} l3.4,3.4 l-3.4,3.4`} stroke={W40} />
      <Panel box={[271, PROMPT_Y - 7.5, 15, 15]} rx={4} fill={W06} />
      <Wire
         d={`M278.5,${PROMPT_Y + 3.4} v-6.8 m-2.8,2.8 l2.8,-2.8 l2.8,2.8`}
         stroke={W55}
      />
   </>
);

const Stage = ({ tint }: TintProps) => (
   <>
      <Chat />
      <Panel box={BOX} rx={8} fill={PANEL_SOLID} stroke={W25} />
      <Move loop={RUN}>
         <TimeLeft tint={tint} />
         <Steps tint={tint} />
      </Move>
      {/* in place of the time left */}
      <Move loop={DONE}>
         <rect
            x={198}
            y={ASK_Y - 6}
            width={84}
            height={12}
            fill={PANEL_SOLID}
         />
         <Wire
            d={`M243,${ASK_Y + 0.2} l2.2,2.2 l4.2,-4.6`}
            stroke={GREEN}
            width={1.6}
         />
      </Move>
      <Prompt />
      <Move loop={TITLE_NEXT}>
         <Title x={NEXT_X} y={NEXT_Y} />
      </Move>
      <Move loop={TITLE_TYPED} style={ORIGIN_LEFT}>
         <Title x={NEXT_X} y={NEXT_Y} />
      </Move>
      <Move loop={TITLE_NOW}>
         <Title x={TEXT_X} y={ASK_Y} />
      </Move>
   </>
);

const TidemarkScene = ({ tint }: Readonly<TintProps>) => (
   <Shell
      tint={tint}
      focus="34% 38%"
      texture={DOTS}
      stage={<Stage tint={tint} />}
   >
      <Label at={[265, ASK_Y]} color={GREEN} centered loop={DONE}>
         DONE
      </Label>
      <Label at={[TEXT_X, NEXT_Y]} color={W55} loop={WAITING}>
         NEXT
      </Label>
   </Shell>
);

export default TidemarkScene;
