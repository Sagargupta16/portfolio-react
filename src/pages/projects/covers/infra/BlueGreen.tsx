import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import {
   LINEAR,
   WHITE_18,
   WHITE_30,
   curveH,
   dotStyle,
   label,
   labelAt,
   loop,
   panel,
   rectAt,
   tintPanel,
} from "./tokens";
import type { Point, TintProps } from "./tokens";
import { FadeLayer, Packet, Stage, StageSvg, Wires } from "./primitives";
import type { Fade, Track } from "./primitives";

/*
 * Blue Green AWS Terraform: CodeDeploy ECS blue/green behind one ALB, two
 * full deployments per loop, because CodeDeploy alternates target groups.
 * Each half: replacement tasks start in the idle target group, a test
 * listener probe (white) reaches it, the TimeBasedCanary sends a share of the
 * live requests there while CANARY lights, then the prod listener switches:
 * the lit route, the traffic bars and every request move over, and the old
 * tasks drain and terminate. The second half mirrors the first, so the loop
 * closes on the state it opened with. 11 animated nodes.
 */

const CYCLE = 7;
const HALF = CYCLE / 2;

/* Users, the load balancer, and the two target groups, in stage units. */
const MID = 47;
const USERS = { x: 13, y: 27, w: 15, h: 40 };
const ALB = { x: 40, y: 29, w: 25, h: 36 };
const TG = { x: 91, w: 56, h: 34 };
const TG1_Y = 9;
const TG2_Y = 51;

const ENTRY: Point = [USERS.x + USERS.w, MID];
const EXIT: Point = [ALB.x + ALB.w, MID];
const TO_TG1: Point = [TG.x, TG1_Y + TG.h / 2];
const TO_TG2: Point = [TG.x, TG2_Y + TG.h / 2];
const UP = TO_TG1[1] - MID;
const DOWN = TO_TG2[1] - MID;
const ROUTE_1 = curveH(EXIT, TO_TG1);
const ROUTE_2 = curveH(EXIT, TO_TG2);

/* Seconds within one half: start tasks, canary window, shift, terminate. */
const START_AT = 0.3;
const PROBE_AT = 0.45;
const CANARY_FROM = 0.95;
const SHIFT_AT = 2;
const SWITCH = 0.25;
const DRAIN_AT = 2.6;
const DRAIN = 0.3;

/* seconds -> fraction of the cycle, clamped against float drift past 1 */
const frac = (s: number) => Math.min(1, s / CYCLE);

/* ---------------- request trips ---------------- */

const PERIOD = 1;
const TRAVEL = 0.9;
const REACH = TG.x - ENTRY[0];
/* When a request leaves the ALB, which is when its target is chosen. */
const TO_EXIT = (TRAVEL * (EXIT[0] - ENTRY[0])) / REACH;

/* Old and new target group per half: TG 1 serves first, then TG 2. */
const sides = (s: number) =>
   s % CYCLE < HALF ? ([UP, DOWN] as const) : ([DOWN, UP] as const);

/* The canary carrier takes the new side inside the window; everyone does
   after the shift. */
const target = (at: number, carrier: boolean) => {
   const [oldSide, newSide] = sides(at + TO_EXIT);
   const local = (at + TO_EXIT) % HALF;
   const moved = local >= SHIFT_AT || (carrier && local >= CANARY_FROM);
   return moved ? newSide : oldSide;
};

interface Trip {
   at: number;
   dy: number;
}

/* `offset` past CYCLE - TRAVEL leaves a request on its way as the loop
   closes; 0.6 puts that moment under the ALB, where nothing shows. */
const prodTrips = (offset: number, carrier: boolean): Trip[] =>
   Array.from({ length: CYCLE / PERIOD }, (_, i) => offset + i * PERIOD).map(
      (at) => ({ at, dy: target(at, carrier) }),
   );
const TRIPS_A = prodTrips(0.1, false);
const TRIPS_B = prodTrips(0.6, true);
/* test listener: one probe into the replacement tasks per half */
const TRIPS_PROBE = [PROBE_AT, HALF + PROBE_AT].map((at) => ({
   at,
   dy: sides(at)[1],
}));

/* Straight through the ALB, then along the route to the target group; it
   snaps back to the users while hidden. */
const tripKeys = (trips: Trip[]): { track: Track; fade: Fade } => {
   const x: number[] = [];
   const y: number[] = [];
   const times: number[] = [];
   const opacity: number[] = [];
   const fadeTimes: number[] = [];
   const push = (s: number, px: number, py: number) => {
      times.push(frac(s));
      x.push(px);
      y.push(py);
   };
   const show = (s: number, o: number) => {
      fadeTimes.push(frac(s));
      opacity.push(o);
   };
   const exitX = EXIT[0] - ENTRY[0];
   const last = trips[trips.length - 1]!;
   const ridden = CYCLE - last.at;
   const open = ridden < TRAVEL;
   const seamX = open ? (REACH * ridden) / TRAVEL : 0;

   push(0, seamX, 0);
   show(0, open ? 1 : 0);
   if (open) {
      const rest = TRAVEL - ridden;
      push(TO_EXIT - ridden, exitX, 0);
      push(rest, REACH, last.dy);
      show(rest - 0.05, 1);
      show(rest, 0);
   }
   for (const { at, dy } of trips) {
      push(at, 0, 0);
      show(at, 0);
      show(at + 0.05, 1);
      if (at === last.at && open) break;
      push(at + TO_EXIT, exitX, 0);
      push(at + TRAVEL, REACH, dy);
      show(at + TRAVEL - 0.05, 1);
      show(at + TRAVEL, 0);
      // wait for the next trip back at the users
      push(at + TRAVEL + 0.01, 0, 0);
   }
   push(CYCLE, seamX, 0);
   show(CYCLE, open ? 1 : 0);
   return {
      track: { x, y, times, xEase: LINEAR },
      fade: { opacity, times: fadeTimes },
   };
};

const KEYS_A = tripKeys(TRIPS_A);
const KEYS_B = tripKeys(TRIPS_B);
const KEYS_PROBE = tripKeys(TRIPS_PROBE);

const Requests = ({ tint }: TintProps) => (
   <>
      {[KEYS_A, KEYS_B].map((keys, i) => (
         <Packet
            key={i === 0 ? "a" : "b"}
            from={ENTRY}
            color={tint}
            dir="right"
            cycle={CYCLE}
            {...keys}
         />
      ))}
      <Packet
         from={ENTRY}
         color="rgba(255,255,255,0.8)"
         dir="right"
         cycle={CYCLE}
         {...KEYS_PROBE}
      />
   </>
);

/* ---------------- users and the ALB ---------------- */

const USER_YS = [MID - 11, MID, MID + 11];

const Users = () => (
   <>
      <div style={{ ...rectAt(USERS), ...panel(8) }} />
      <StageSvg>
         {USER_YS.map((y) => (
            <g key={y} fill="rgba(255,255,255,0.45)">
               <circle cx={USERS.x + USERS.w / 2} cy={y - 2} r={1.7} />
               <path
                  d={`M${USERS.x + USERS.w / 2 - 3.2} ${y + 3.4}a3.2 2.8 0 0 1 6.4 0z`}
               />
            </g>
         ))}
      </StageSvg>
   </>
);

/* Listener rows: prod in the tint, the test listener in white. */
const listener = (top: string, color: string) => (
   <div
      style={{
         position: "absolute",
         left: "16%",
         right: "16%",
         top,
         height: "17%",
         borderRadius: 3,
         border: `1px solid ${color}`,
      }}
   >
      <div
         style={{
            ...dotStyle(3, color),
            position: "absolute",
            right: 4,
            top: "calc(50% - 1.5px)",
         }}
      />
   </div>
);

const AlbNode = ({ tint }: TintProps) => (
   <div style={{ ...rectAt(ALB), ...tintPanel(tint, 8) }}>
      <span
         style={{
            ...label,
            position: "absolute",
            left: 0,
            right: 0,
            top: "14%",
            textAlign: "center",
            color: `${tint}ee`,
         }}
      >
         ALB
      </span>
      {listener("42%", tint)}
      {listener("68%", WHITE_30)}
   </div>
);

/* ---------------- target groups ---------------- */

const SERVE_TIMES = [
   0,
   frac(SHIFT_AT),
   frac(SHIFT_AT + SWITCH),
   frac(HALF + SHIFT_AT),
   frac(HALF + SHIFT_AT + SWITCH),
   1,
];
const SERVE_TG1 = [1, 1, 0, 0, 1, 1];
const SERVE_TG2 = [0, 0, 1, 1, 0, 0];

/* White tasks: the replacements before the shift, the old ones draining
   after it. TG 2's come up in the first half, TG 1's in the second. */
const DRAINING = [SHIFT_AT, SHIFT_AT + 0.1, DRAIN_AT, DRAIN_AT + DRAIN];
const STARTING = [START_AT, START_AT + 0.3, SHIFT_AT + SWITCH, SHIFT_AT + 0.5];
const PULSE = [0, 1, 1, 0];
const later = (s: number) => s + HALF;
const IDLE_TG1: Fade = {
   opacity: [0, ...PULSE, ...PULSE, 0],
   times: [0, ...DRAINING, ...STARTING.map(later), CYCLE].map(frac),
};
const IDLE_TG2: Fade = {
   opacity: [0, ...PULSE, ...PULSE, 0],
   times: [0, ...STARTING, ...DRAINING.map(later), CYCLE].map(frac),
};

/* Share of live traffic: a slice for the canary, then all of it. */
const SLICE = 0.3;
const SHARE_STEPS = [CANARY_FROM, CANARY_FROM + 0.2, SHIFT_AT, SHIFT_AT + 0.35];
const SHARE_TIMES = [0, ...SHARE_STEPS, ...SHARE_STEPS.map(later), CYCLE].map(
   frac,
);
const SHARE_TG1 = [1, 1, 1 - SLICE, 1 - SLICE, 0, 0, SLICE, SLICE, 1, 1];
const SHARE_TG2 = SHARE_TG1.map((share) => 1 - share);

const TASKS = [0, 1, 2, 3];
const task = (i: number, look: CSSProperties) => (
   <div
      key={i}
      style={{
         position: "absolute",
         left: `${9 + i * 21.5}%`,
         top: "52%",
         width: "17.5%",
         height: "32%",
         borderRadius: 4,
         ...look,
      }}
   />
);

interface GroupProps extends TintProps {
   y: number;
   name: string;
   route: string;
   serve: number[];
   idle: Fade;
   share: number[];
}

const TargetGroup = ({
   tint,
   y,
   name,
   route,
   serve,
   idle,
   share,
}: GroupProps) => {
   const box = rectAt({ ...TG, y });
   return (
      <>
         <div style={{ ...box, ...panel(8) }}>
            {TASKS.map((i) => task(i, { border: `1px dashed ${WHITE_18}` }))}
            <FadeLayer cycle={CYCLE} fade={idle}>
               {TASKS.map((i) => task(i, { background: "rgb(139 144 147)" }))}
            </FadeLayer>
         </div>
         {/* live: its route from the ALB, its frame and its tasks */}
         <FadeLayer cycle={CYCLE} fade={{ opacity: serve, times: SERVE_TIMES }}>
            <StageSvg>
               <path d={route} fill="none" stroke={tint} strokeWidth={1} />
            </StageSvg>
            <div
               style={{
                  ...box,
                  borderRadius: 8,
                  border: `1px solid ${tint}`,
                  background: `${tint}1a`,
               }}
            >
               {TASKS.map((i) => task(i, { background: tint }))}
               <div
                  style={{
                     ...dotStyle(5, GREEN),
                     position: "absolute",
                     right: "9%",
                     top: "13%",
                  }}
               />
            </div>
         </FadeLayer>
         <div style={box}>
            <span
               style={{
                  ...label,
                  position: "absolute",
                  left: "10%",
                  top: "12%",
               }}
            >
               {name}
            </span>
            <div
               style={{
                  position: "absolute",
                  left: "10%",
                  right: "10%",
                  top: "35%",
                  height: 3,
                  borderRadius: 1.5,
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.1)",
               }}
            >
               <motion.div
                  initial={{ scaleX: share[0] }}
                  animate={{ scaleX: share }}
                  transition={loop(CYCLE, SHARE_TIMES)}
                  style={{
                     height: "100%",
                     transformOrigin: "left center",
                     background: tint,
                  }}
               />
            </div>
         </div>
      </>
   );
};

/* ---------------- canary ---------------- */

const CANARY_WINDOW = [
   CANARY_FROM,
   CANARY_FROM + 0.15,
   SHIFT_AT - 0.1,
   SHIFT_AT + 0.1,
];
const CANARY_PULSE = [0.3, 1, 1, 0.3];
const CANARY: Fade = {
   opacity: [0.3, ...CANARY_PULSE, ...CANARY_PULSE, 0.3],
   times: [0, ...CANARY_WINDOW, ...CANARY_WINDOW.map(later), CYCLE].map(frac),
};

const CanaryLabel = ({ tint }: TintProps) => (
   <span style={labelAt([TG.x + TG.w / 2, MID], -4, tint)}>
      <motion.span
         initial={{ opacity: CANARY.opacity[0] }}
         animate={{ opacity: CANARY.opacity }}
         transition={loop(CYCLE, CANARY.times)}
         style={{ display: "block" }}
      >
         CANARY
      </motion.span>
   </span>
);

export default function BlueGreen({ tint }: Readonly<TintProps>) {
   return (
      <Stage tint={tint} focus={[104, MID]} backdrop="grid" drift>
         <StageSvg>
            <Wires
               paths={[`M${ENTRY[0]} ${MID}H${ALB.x}`, ROUTE_1, ROUTE_2]}
               stroke={WHITE_18}
            />
         </StageSvg>
         <TargetGroup
            tint={tint}
            y={TG1_Y}
            name="TG 1"
            route={ROUTE_1}
            serve={SERVE_TG1}
            idle={IDLE_TG1}
            share={SHARE_TG1}
         />
         <TargetGroup
            tint={tint}
            y={TG2_Y}
            name="TG 2"
            route={ROUTE_2}
            serve={SERVE_TG2}
            idle={IDLE_TG2}
            share={SHARE_TG2}
         />
         <Requests tint={tint} />
         <Users />
         <AlbNode tint={tint} />
         <CanaryLabel tint={tint} />
      </Stage>
   );
}
