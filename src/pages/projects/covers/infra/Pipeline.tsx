import { motion } from "motion/react";
import useMotionPreference from "@hooks/useMotionPreference";
import { BG_PRIMARY, GREEN } from "@/constants/theme";
import {
   NON_SCALING,
   WHITE_18,
   WHITE_30,
   boxAt,
   curveH,
   dotStyle,
   label,
   loop,
   panel,
   rectAt,
   sweep,
   tintPanel,
} from "./tokens";
import type { Point, TintProps } from "./tokens";
import { FadeLayer, Packet, Stage, StageSvg, Wires } from "./primitives";

/*
 * Container Pipeline: the GitHub Actions run graph of main.yml on top, then
 * the AWS half of deploy.yml below it.
 * A push flows through the job graph while each column passes in dependency
 * order: black/flake8 and eslint/prettier, then pytest with coverage and the
 * Vite client build, then sonarQube-scan, then build-and-publish. The image
 * drops into ECR layer by layer, and update-service --force-new-deployment
 * rolls the ECS tasks one at a time until services-stable lights the service.
 * It rests on the finished release. One 6 s loop, 12 animated nodes.
 */

const CYCLE = 6;

/* ---------------- layout, in stage units ---------------- */

const JOB = { w: 27, h: 16 };
const COLS = [21, 54, 87, 120] as const;
const ROW_1 = 9;
const ROW_2 = 31;
const ROW_MID = (ROW_1 + ROW_2) / 2;

interface JobSpec {
   x: number;
   y: number;
   name?: string;
}
const LINT_PY: JobSpec = { x: COLS[0], y: ROW_1 };
const LINT_NODE: JobSpec = { x: COLS[0], y: ROW_2 };
const PYTEST: JobSpec = { x: COLS[1], y: ROW_1, name: "PYTEST" };
const CLIENT: JobSpec = { x: COLS[1], y: ROW_2 };
const SONAR: JobSpec = { x: COLS[2], y: ROW_MID, name: "SONAR" };
const PUBLISH: JobSpec = { x: COLS[3], y: ROW_MID };
const JOBS = [LINT_PY, LINT_NODE, PYTEST, CLIENT, SONAR, PUBLISH];

const COMMIT: Point = [12, ROW_MID + JOB.h / 2];
const ECR = { x: 115, y: 56, w: 32, h: 29 };
const ECS = { x: 21, y: 56, w: 76, h: 29 };
const DEPLOY_Y = ECR.y + ECR.h / 2;
const PUSH_X = PUBLISH.x + JOB.w / 2;
const PUSH_Y = PUBLISH.y + JOB.h;

const inOf = ({ x, y }: JobSpec): Point => [x, y + JOB.h / 2];
const outOf = ({ x, y }: JobSpec): Point => [x + JOB.w, y + JOB.h / 2];
const GRAPH = [
   curveH(COMMIT, inOf(LINT_PY)),
   curveH(COMMIT, inOf(LINT_NODE)),
   curveH(outOf(LINT_PY), inOf(PYTEST)),
   curveH(outOf(LINT_NODE), inOf(CLIENT)),
   curveH(outOf(PYTEST), inOf(SONAR)),
   curveH(outOf(CLIENT), inOf(SONAR)),
   curveH(outOf(SONAR), inOf(PUBLISH)),
];
const DEPLOY = [
   `M${PUSH_X} ${PUSH_Y}V${ECR.y}`,
   `M${ECR.x} ${DEPLOY_Y}H${ECS.x + ECS.w}`,
];

/* ---------------- beats, as fractions of the loop ---------------- */

const PASS_AT = [0.17, 0.28, 0.38, 0.47] as const;
const PUSH_AT = 0.5;
const LAYERS_AT = 0.57;
const PULL_AT = 0.64;
const ROLL_AT = [0.73, 0.79, 0.85];
const STABLE_AT = 0.91;

/* Done at rest, cleared as a new push lands, done again from `at`. */
const redo = (at: number, ramp = 0.03) => ({
   opacity: [1, 1, 0, 0, 1, 1],
   times: [0, 0.04, 0.08, at, at + ramp, 1],
});

/* ---------------- workflow graph ---------------- */

const RUN_TIMES = [0, 0.06, 0.1, 0.47, 0.52, 1];

/* The run in progress: px dashes along every job edge. Reduced leaves them
   out, since strokeDashoffset runs on the JS frameloop the freeze cannot
   pause. */
const Run = ({ tint }: Readonly<TintProps>) => {
   const { reducedMotion } = useMotionPreference();
   if (reducedMotion) return null;
   return (
      <motion.path
         d={GRAPH.join(" ")}
         fill="none"
         stroke={tint}
         strokeDasharray="3 6"
         vectorEffect={NON_SCALING}
         initial={{ strokeDashoffset: 0, opacity: 0 }}
         animate={{ strokeDashoffset: [0, -144], opacity: [0, 0, 1, 1, 0, 0] }}
         transition={{
            strokeDashoffset: sweep(CYCLE),
            opacity: loop(CYCLE, RUN_TIMES),
         }}
      />
   );
};

/* Two step lines under the job's name. */
const Steps = ({ color }: { color: string }) => (
   <>
      {["52%", "36%"].map((width, i) => (
         <div
            key={width}
            style={{
               position: "absolute",
               left: "12%",
               top: `${52 + i * 20}%`,
               width,
               height: 2,
               borderRadius: 1,
               background: color,
            }}
         />
      ))}
   </>
);

const STATUS = { position: "absolute", left: "11%", top: "20%" } as const;

/* A queued job: grey status dot, its name and its steps. */
const Job = ({ job }: { job: JobSpec }) => (
   <div style={{ ...rectAt({ ...job, ...JOB }), ...panel(5) }}>
      <div style={{ ...STATUS, ...dotStyle(4, WHITE_30) }} />
      {job.name ? (
         <span
            style={{
               ...label,
               position: "absolute",
               left: "26%",
               top: "14%",
               letterSpacing: "0.02em",
            }}
         >
            {job.name}
         </span>
      ) : (
         <div
            style={{
               position: "absolute",
               left: "28%",
               top: "22%",
               width: "46%",
               height: 2.5,
               borderRadius: 1,
               background: WHITE_30,
            }}
         />
      )}
      <Steps color={WHITE_18} />
   </div>
);

/* One node per graph column: its jobs succeed together. */
const Column = ({
   at,
   jobs,
   tint,
}: TintProps & { at: number; jobs: JobSpec[] }) => (
   <FadeLayer cycle={CYCLE} fade={redo(at)}>
      {jobs.map((job) => (
         <div
            key={`${job.x},${job.y}`}
            style={{
               ...rectAt({ ...job, ...JOB }),
               borderRadius: 5,
               border: `1px solid ${tint}80`,
            }}
         >
            <div style={{ ...STATUS, ...dotStyle(4, GREEN) }} />
            <Steps color={tint} />
         </div>
      ))}
   </FadeLayer>
);

const Graph = ({ tint }: TintProps) => (
   <>
      <div
         style={{
            ...boxAt(COMMIT, 9, 9),
            borderRadius: "50%",
            border: `2px solid ${tint}`,
            background: BG_PRIMARY,
         }}
      />
      {JOBS.map((job) => (
         <Job key={`${job.x},${job.y}`} job={job} />
      ))}
      <Column tint={tint} at={PASS_AT[0]} jobs={[LINT_PY, LINT_NODE]} />
      <Column tint={tint} at={PASS_AT[1]} jobs={[PYTEST, CLIENT]} />
      <Column tint={tint} at={PASS_AT[2]} jobs={[SONAR]} />
      <Column tint={tint} at={PASS_AT[3]} jobs={[PUBLISH]} />
   </>
);

/* ---------------- ECR and ECS ---------------- */

const RIDE = 0.07;
const ride = (at: number) => [0, at, at + RIDE, 1];
const rideFade = (at: number) => ({
   opacity: [0, 0, 1, 1, 0, 0],
   times: [0, at, at + 0.01, at + RIDE - 0.01, at + RIDE, 1],
});
const PUSH_BY = ECR.y - PUSH_Y;
const PULL_BY = ECS.x + ECS.w - ECR.x;

/* docker push into ECR, then the new task definition pulls it into ECS. */
const Image = ({ tint }: TintProps) => (
   <>
      <Packet
         from={[PUSH_X, PUSH_Y]}
         color={tint}
         dir="down"
         cycle={CYCLE}
         track={{ y: [0, 0, PUSH_BY, PUSH_BY], times: ride(PUSH_AT) }}
         fade={rideFade(PUSH_AT)}
      />
      <Packet
         from={[ECR.x, DEPLOY_Y]}
         color={tint}
         dir="left"
         cycle={CYCLE}
         track={{ x: [0, 0, PULL_BY, PULL_BY], times: ride(PULL_AT) }}
         fade={rideFade(PULL_AT)}
      />
   </>
);

/* Image layers, base at the bottom. */
const LAYER_ALPHAS = ["ff", "b3", "73"];
const layers = (colors: string[]) =>
   colors.map((background, i) => (
      <div
         key={background}
         style={{
            position: "absolute",
            left: "13%",
            right: "13%",
            top: `${42 + i * 17}%`,
            height: "12%",
            borderRadius: 2,
            background,
         }}
      />
   ));

const nameTag = (text: string, color?: string) => (
   <span
      style={{
         ...label,
         position: "absolute",
         left: 7,
         top: "13%",
         ...(color && { color }),
      }}
   >
      {text}
   </span>
);

const Registry = ({ tint }: TintProps) => (
   <div style={{ ...rectAt(ECR), ...tintPanel(tint, 7) }}>
      {nameTag("ECR", `${tint}ee`)}
      {layers([0.1, 0.09, 0.08].map((a) => `rgba(255,255,255,${a})`))}
      <FadeLayer cycle={CYCLE} fade={redo(LAYERS_AT, 0.05)}>
         {layers(LAYER_ALPHAS.map((alpha) => `${tint}${alpha}`))}
      </FadeLayer>
   </div>
);

/* One task slot: the old task stays until its replacement is up. */
const Task = ({ i, tint }: TintProps & { i: number }) => {
   const roll = redo(ROLL_AT[i]!, 0.04);
   return (
      <div
         style={{
            position: "absolute",
            left: `${6 + i * 30.5}%`,
            top: "42%",
            width: "27%",
            height: "42%",
            borderRadius: 5,
            background: "rgb(74 81 85)",
         }}
      >
         <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: roll.opacity, scale: [1, 1, 1, 0.6, 1, 1] }}
            transition={loop(CYCLE, roll.times)}
            style={{
               position: "absolute",
               inset: 0,
               borderRadius: 5,
               background: tint,
            }}
         />
      </div>
   );
};

/* update-service, then aws ecs wait services-stable */
const Service = ({ tint }: TintProps) => {
   const corner = { position: "absolute", right: 7, top: "15%" } as const;
   return (
      <div style={{ ...rectAt(ECS), ...panel(7) }}>
         {nameTag("ECS")}
         <div style={{ ...corner, ...dotStyle(5, WHITE_30) }} />
         {ROLL_AT.map((at, i) => (
            <Task key={at} i={i} tint={tint} />
         ))}
         <FadeLayer cycle={CYCLE} fade={redo(STABLE_AT)}>
            <div style={{ ...corner, ...dotStyle(5, GREEN) }} />
         </FadeLayer>
      </div>
   );
};

export default function Pipeline({ tint }: Readonly<TintProps>) {
   return (
      <Stage tint={tint} focus={[100, 50]} backdrop="grid" drift>
         <StageSvg>
            <Wires paths={[...GRAPH, ...DEPLOY]} stroke={WHITE_18} />
            <Run tint={tint} />
         </StageSvg>
         <Image tint={tint} />
         <Graph tint={tint} />
         <Registry tint={tint} />
         <Service tint={tint} />
      </Stage>
   );
}
