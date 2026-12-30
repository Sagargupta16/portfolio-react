import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import {
   Bar,
   Label,
   Packet,
   Panel,
   Shell,
   Trace,
   Wire,
} from "./kit/primitives";
import {
   INK,
   NON_SCALING,
   PANEL_SOLID,
   RAILS,
   STAGE_H,
   STAGE_W,
   W06,
   W10,
   W16,
   W25,
   W40,
   W55,
   W70,
   backAtFor,
   clock,
   comet,
   layer,
   line,
   loopProps,
   passAt,
   pctY,
   ride,
   route,
   sCurve,
   shown,
} from "./kit/sceneTokens";
import type { Cubic, Keys, Loop, Pt, Stop, TintProps } from "./kit/sceneTokens";

/*
 * confab: the chat window itself, with the chat list on the left, the shared
 * transcript and composer in the middle and the room's members on the right.
 * One baton runs the whole round, the way chat.py works its queue:
 * 1. Your message mentions @claude, and the baton flies to that member.
 * 2. It returns to the transcript and streams the reply; the mention at the
 *    end of the line sends it to the next member.
 * 3. Every reply a model pulled in spends one hop, so the budget in the top
 *    bar runs down until a reply mentions nobody and the round ends.
 * While the round runs, the chat has its green live dot and the composer
 * offers Stop. The third member is never mentioned, so it never speaks. The
 * loop opens on the finished round, which is also the frozen Reduced frame:
 * it clears, replays, then holds.
 */

const beat = clock(6);
const CLEAR = [0.03, 0.07];
const backAt = backAtFor(CLEAR);

/* ---------- layout ---------- */

const WIN_L = 26;
const WIN_R = 294;
const WIN_T = 16;
const WIN_B = 158;
const SIDE_X = 60;
const ROOM_X = 226;
const BAR_Y = 33;

const MSG_H = 17;
const TEXT_X = 86;
const YOU_Y = 46;

interface Seat {
   y: number;
   fill: string;
}

/* the room, top to bottom; a disc's fill is that member's identity */
const seatsOf = (tint: string) => ({
   claude: { y: 50, fill: tint },
   gpt: { y: 75, fill: W70 },
   mistral: { y: 100, fill: W16 },
   nova: { y: 125, fill: `${tint}66` },
});
const SEAT_X = 241;
const SEAT_R = 6.5;
const SEAT_Y = [50, 75, 125];

/* replies: row centre, streamed text width, where the line ends */
const REPLIES = [
   { y: 69, text: 76, end: 188 },
   { y: 92, text: 58, end: 176 },
   { y: 115, text: 84, end: 170 },
];

/* ---------- the relay, one continuous route ---------- */

const legs: Cubic[] = [];
let from: Pt = [203, YOU_Y];
REPLIES.forEach(({ y, end }, i) => {
   const seat: Pt = [SEAT_X, SEAT_Y[i]];
   const start: Pt = [TEXT_X, y];
   legs.push(sCurve(from, seat), sCurve(seat, start), line(start, [end, y]));
   from = [end, y];
});
const RELAY = route(...legs);

/* per reply: at the member, leaves it, first word, last word */
const TURNS = [
   [0.21, 0.24, 0.31, 0.41],
   [0.47, 0.5, 0.57, 0.66],
   [0.72, 0.75, 0.82, 0.91],
];
const STOPS: Stop[] = [
   [0.15, 0],
   ...TURNS.flatMap(([at, leave, first, last], i): Stop[] => {
      const [seat, start, end] = RELAY.ends.slice(i * 3, i * 3 + 3);
      return [
         [at, seat],
         [leave, seat],
         [first, start],
         [last, end],
      ];
   }),
];

/* text grows exactly under the baton, which is its caret */
const stream = (i: number): Keys => {
   const { text, end } = REPLIES[i];
   const [, , first, last] = TURNS[i];
   const reach = text / (end - TEXT_X);
   const steps = [0.1, 0.3, 0.5, 0.7, 0.9, 1];
   return {
      times: [
         0,
         ...CLEAR,
         first,
         ...steps.map((s) => passAt([first, 0], [last, 1], s * reach)),
         1,
      ],
      scaleX: [1, 1, 0, 0, ...steps, 1],
      ease: "linear",
   };
};

const BATON = beat(ride(RELAY, STOPS));
const TRAIL = beat(comet(STOPS, 0.05));
const SENT = beat({
   times: [0, ...CLEAR, 0.08, 0.14, 1],
   opacity: [1, 1, 0, 0, 1, 1],
   y: ["0%", "0%", "0%", pctY(22), "0%", "0%"],
});
const BUBBLES = TURNS.map(([, leave]) => beat(backAt(leave)));
const STREAMS = TURNS.map((_, i) => beat(stream(i)));
/* a mention lights when the caret reaches it */
const MENTIONS = [0, 1].map((i) => beat(backAt(TURNS[i][3] - 0.04, 0.03)));

/* one highlight, moved between members while it is hidden */
const SPEAKING = beat({
   times: [
      0,
      ...TURNS.flatMap(([at, , , last]) => [at - 0.02, at, last, last + 0.02]),
      1,
   ],
   opacity: [0, ...TURNS.flatMap(() => [0, 1, 1, 0]), 0],
   y: [0, ...SEAT_Y.flatMap((y) => Array<number>(4).fill(y - SEAT_Y[0])), 0],
});
const HOPS = beat({
   times: [0, ...CLEAR, TURNS[1][0], 0.5, TURNS[2][0], 0.75, 1],
   scaleX: [0, 0, 1, 1, 0.5, 0.5, 0, 0],
});
const RUNNING = beat(shown(0.12, 0.93));

/* ---------- parts ---------- */

const Disc = ({
   at,
   r,
   fill,
}: Readonly<{ at: Pt; r: number; fill: string }>) => (
   <>
      <circle cx={at[0]} cy={at[1]} r={r} fill={INK} />
      <circle
         cx={at[0]}
         cy={at[1]}
         r={r}
         fill={fill}
         stroke={W25}
         vectorEffect={NON_SCALING}
      />
   </>
);

/* chat list, top bar and composer */
const Chrome = ({ tint }: TintProps) => (
   <>
      <Panel
         box={[WIN_L, WIN_T, WIN_R - WIN_L, WIN_B - WIN_T]}
         fill={PANEL_SOLID}
         stroke={W16}
      />
      <Wire
         d={`M${SIDE_X},${WIN_T} V${WIN_B} M${ROOM_X},${BAR_Y} V${WIN_B} M${SIDE_X},${BAR_Y} H${WIN_R}`}
      />
      <Bar box={[32, 23, 16, 3.5]} fill={W40} />
      <Panel box={[30, 38, 26, 13]} rx={3} fill={W06} />
      {[44.5, 60, 74, 88].map((y, i) => (
         <Bar
            key={y}
            box={[34, y - 1.5, [12, 16, 11, 14][i], 3]}
            fill={i === 0 ? W40 : W16}
         />
      ))}
      <Bar box={[67, 23, 44, 3.5]} fill={W40} />
      <Panel box={[66, 135, 154, 17]} rx={4} />
      <Bar box={[73, 142, 62, 3]} fill={W10} />
      <rect x={205} y={138} width={11} height={11} rx={3} fill={tint} />
      <Wire
         d="M210.5,146.5 V140.8 M208,143.2 L210.5,140.7 L213,143.2"
         stroke={INK}
         width={1.4}
      />
   </>
);

/* the round is on: a live dot on the open chat, Stop in the composer */
const Running = () => (
   <motion.g {...loopProps(RUNNING)}>
      <circle cx={51.5} cy={44.5} r={1.8} fill={GREEN} />
      <rect x={205} y={138} width={11} height={11} rx={3} fill={PANEL_SOLID} />
      <rect x={205} y={138} width={11} height={11} rx={3} fill={W16} />
      <rect x={208.5} y={141.5} width={4} height={4} rx={0.8} fill={W70} />
   </motion.g>
);

const Room = ({ tint }: TintProps) => (
   <>
      <motion.g {...loopProps(SPEAKING)}>
         <Panel
            box={[230, SEAT_Y[0] - 10.5, 60, 21]}
            rx={5}
            fill={`${tint}24`}
            stroke={`${tint}99`}
         />
      </motion.g>
      {Object.values<Seat>(seatsOf(tint)).map(({ y, fill }, i) => (
         <g key={y}>
            <Disc at={[SEAT_X, y]} r={SEAT_R} fill={fill} />
            <Bar
               box={[253, y - 4.5, [26, 18, 28, 22][i], 3.5]}
               fill={i === 2 ? W16 : W40}
            />
            <Bar box={[253, y + 2, [18, 24, 16, 26][i], 2.5]} fill={W10} />
         </g>
      ))}
      {/* the hop cap, one cell per reply a model may pull in */}
      <Bar box={[260, 22, 28, 5]} fill={W10} />
      <motion.g style={{ originX: 0 }} {...loopProps(HOPS)}>
         <Bar box={[260, 22, 28, 5]} fill={tint} />
      </motion.g>
      <rect x={273} y={21.5} width={2} height={6} fill={PANEL_SOLID} />
   </>
);

interface ReplyProps {
   row: number;
   fill: string;
}

const Reply = ({ row, fill }: Readonly<ReplyProps>) => {
   const { y, text, end } = REPLIES[row];
   return (
      <motion.g {...loopProps(BUBBLES[row])}>
         <Disc at={[70, y]} r={4.5} fill={fill} />
         <Panel
            box={[79, y - MSG_H / 2, end + 7 - 79, MSG_H]}
            rx={4}
            fill={W06}
            stroke={W16}
         />
         <motion.g style={{ originX: 0 }} {...loopProps(STREAMS[row])}>
            <Bar box={[TEXT_X, y - 2, text, 4]} fill={W40} />
         </motion.g>
      </motion.g>
   );
};

const Stage = ({ tint }: TintProps) => {
   const { claude, gpt, nova } = seatsOf(tint);
   return (
      <>
         <Chrome tint={tint} />
         <Running />
         <Room tint={tint} />
         {[claude, gpt, nova].map(({ y, fill }, i) => (
            <Reply key={y} row={i} fill={fill} />
         ))}
         <Trace d={RELAY.d} color={`${tint}66`} width={1.6} loop={TRAIL} />
      </>
   );
};

const svgFill: CSSProperties = { ...layer, width: "100%", height: "100%" };

/* your message rises out of the composer side, bubble and mention together */
const YourMessage = ({ tint, loop }: TintProps & { loop: Loop }) => (
   <motion.div style={layer} {...loopProps(loop)}>
      <svg
         viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
         preserveAspectRatio="none"
         style={svgFill}
      >
         <Panel
            box={[118, YOU_Y - MSG_H / 2, 91, MSG_H]}
            rx={4}
            fill={`${tint}2e`}
            stroke={`${tint}77`}
         />
         <Bar box={[125, YOU_Y - 2, 36, 4]} fill={W55} />
      </svg>
      <Label at={[166, YOU_Y]} color={tint}>
         @CLAUDE
      </Label>
   </motion.div>
);

const ConfabScene = ({ tint }: Readonly<TintProps>) => (
   <Shell
      tint={tint}
      focus="62% 42%"
      texture={RAILS}
      stage={<Stage tint={tint} />}
   >
      <YourMessage tint={tint} loop={SENT} />
      <Label at={[166, REPLIES[0].y]} color={tint} loop={MENTIONS[0]}>
         @GPT
      </Label>
      <Label at={[148, REPLIES[1].y]} color={tint} loop={MENTIONS[1]}>
         @NOVA
      </Label>
      <Label at={[236, 24.5]} color={W55}>
         HOPS
      </Label>
      <Packet color={tint} loop={BATON} />
   </Shell>
);

export default ConfabScene;
