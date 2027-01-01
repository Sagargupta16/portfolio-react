import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import { W40, W55 } from "@pages/projects/covers/kit/sceneTokens";
import type { Pt } from "@pages/projects/covers/kit/sceneTokens";
import {
   CHROME_GHOST,
   CHROME_HAIR,
   CHROME_LINE,
   EMPTIED,
   FILL,
   back,
   box,
   dot,
   hop,
   journey,
   labelAt,
   looping,
   pathD,
   rounded,
} from "./canvasKit";
import type { Rect, Size } from "./canvasKit";
import { Layer, Wire } from "./CanvasLayer";

/*
 * AI Agents & Developer Tooling. The agent session calls a tool on an MCP
 * server, one row of the tool list answers and a result with an ok dot comes
 * back. The agent writes its change, the change has to clear a hook, and it
 * lands as the head commit. It rests on that commit.
 */

const LOOP = 6;
const animate = looping(LOOP);

interface Layout {
   size: Size;
   server: Rect;
   agent: Rect;
   /** Lanes between them: the call to the server, the result back. */
   call: readonly [Pt, Pt];
   result: readonly [Pt, Pt];
   /** The change's way from the session through the hook to the rail. */
   out: Pt;
   atHook: Pt;
   head: Pt;
   hook: Rect;
   hookLabel: Pt;
   rail: readonly [Pt, Pt];
   commits: readonly Pt[];
}

const TALL: Layout = {
   size: [80, 112],
   server: [4, 3, 72, 30],
   agent: [4, 45, 72, 31],
   call: [
      [26, 45],
      [26, 33],
   ],
   result: [
      [54, 33],
      [54, 45],
   ],
   out: [60, 76],
   atHook: [60, 88],
   head: [60, 103],
   hook: [44, 86.5, 32, 3],
   hookLabel: [40, 88],
   rail: [
      [4, 103],
      [76, 103],
   ],
   commits: [
      [12, 103],
      [28, 103],
      [44, 103],
   ],
};

const WIDE: Layout = {
   size: [160, 80],
   server: [4, 3, 58, 42],
   agent: [82, 3, 74, 42],
   call: [
      [82, 16],
      [62, 16],
   ],
   result: [
      [62, 32],
      [82, 32],
   ],
   out: [130, 45],
   atHook: [130, 57],
   head: [130, 72],
   hook: [110, 55.5, 40, 3],
   hookLabel: [106, 57],
   rail: [
      [4, 72],
      [156, 72],
   ],
   commits: [
      [18, 72],
      [46, 72],
      [74, 72],
      [102, 72],
   ],
};

/* Beats, as fractions of the loop */
const CALL = [0.12, 0.2] as const;
const ANSWER = 0.2;
const RESULT = [0.28, 0.39] as const;
const WRITE = [0.42, 0.47, 0.52];
const HOOK_AT = 0.65;
const LAND = 0.75;

/* The change waits at the hook until it passes. */
const changeStops = ({ out, atHook, head }: Layout) =>
   [
      [0.57, out, 0],
      [0.58, out, 1],
      [0.63, atHook, 1],
      [0.68, atHook, 1],
      [LAND, head, 1],
      [LAND + 0.01, head, 0],
   ] as const;

const TOOLS = [0.62, 0.48, 0.7];
const ACTIVE = 1;

const panel = (rect: Rect, color: string) => ({
   ...rounded(rect, 4),
   border: `1px solid ${color}80`,
   background: `${color}12`,
});

/* The server's tool list; the tool that answers lights up. */
const ToolServer = ({
   rect,
   color,
}: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 13) / TOOLS.length;
   const row = (i: number, icon: string, line: string) => (
      <>
         <span
            style={{
               ...box(4, 11 + i * pitch, 3.5, 3.5),
               borderRadius: 1,
               background: icon,
            }}
         />
         <span
            style={{
               ...rounded(
                  [10, 11 + i * pitch, (w - 16) * TOOLS[i]!, 3.5],
                  1.75,
               ),
               background: line,
            }}
         />
      </>
   );
   return (
      <div style={panel(rect, color)}>
         <span style={labelAt([4, 5.5], `${color}dd`)}>MCP</span>
         <span
            style={{
               ...rounded([w - 20, 4.75, 14, 1.5], 1),
               background: CHROME_HAIR,
            }}
         />
         {TOOLS.map((share, i) => (
            <span key={share}>{row(i, CHROME_GHOST, CHROME_LINE)}</span>
         ))}
         <motion.div
            {...animate({ times: back(ANSWER, 0.03), opacity: EMPTIED })}
            style={FILL}
         >
            {row(ACTIVE, color, color)}
         </motion.div>
      </div>
   );
};

const ADDED = [0.72, 0.5, 0.62];

/* The session: its prompt, then the lines the agent adds. */
const AgentSession = ({
   rect,
   color,
}: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 13) / ADDED.length;
   return (
      <div style={panel(rect, color)}>
         <svg
            aria-hidden="true"
            width={4}
            height={6}
            viewBox="0 0 4 6"
            style={{ position: "absolute", left: 4, top: 3 }}
         >
            <path
               d="M0.5 0.5L3 3L0.5 5.5"
               fill="none"
               stroke={color}
               strokeWidth={1.2}
               strokeLinecap="round"
            />
         </svg>
         <span
            style={{ ...rounded([11, 5, w * 0.45, 2], 1), background: W40 }}
         />
         {ADDED.map((share, i) => (
            <motion.span
               key={share}
               {...animate({ times: back(WRITE[i]!, 0.05), scaleX: EMPTIED })}
               style={{
                  ...box(4, 12 + i * pitch, w - 10, 4),
                  transformOrigin: "left center",
               }}
            >
               <span style={{ ...box(0, 1.5, 3, 1), background: GREEN }} />
               <span style={{ ...box(1, 0.5, 1, 3), background: GREEN }} />
               <span
                  style={{
                     ...rounded([7, 1, (w - 18) * share, 2], 1),
                     background: `${color}cc`,
                  }}
               />
            </motion.span>
         ))}
      </div>
   );
};

/* The structured result, with its ok dot. */
const Result = ({
   lane: [from, to],
   color,
}: Readonly<{ lane: readonly [Pt, Pt]; color: string }>) => (
   <motion.div {...animate(journey(hop([from, to], ...RESULT)))} style={FILL}>
      <div
         style={{
            ...rounded([-6, -3, 12, 6], 3),
            border: `1px solid ${color}`,
            background: "#15303d",
         }}
      >
         <span style={dot([3, 2], 2.5, GREEN)} />
         <span
            style={{ ...rounded([5.25, 1.25, 3.5, 1.5], 1), background: W55 }}
         />
      </div>
   </motion.div>
);

interface AgentToolAnimProps {
   color: string;
   /** The phone strip's canvas; tall otherwise. */
   wide?: boolean;
}

const AgentToolAnim = ({
   color,
   wide = false,
}: Readonly<AgentToolAnimProps>) => {
   const layout = wide ? WIDE : TALL;
   const { size, hook, head } = layout;
   return (
      <div style={{ position: "relative", width: size[0], height: size[1] }}>
         <Layer size={size}>
            <Wire d={pathD(layout.call)} color={CHROME_GHOST} />
            <Wire d={pathD(layout.result)} color={CHROME_GHOST} />
            <Wire d={pathD([layout.out, head])} color={CHROME_GHOST} />
            <Wire d={pathD(layout.rail)} color={CHROME_GHOST} />
         </Layer>
         <ToolServer rect={layout.server} color={color} />
         <AgentSession rect={layout.agent} color={color} />

         <span style={labelAt(layout.hookLabel, W55, "end")}>HOOK</span>
         <span style={{ ...rounded(hook, 1.5), background: "#3b464b" }} />
         <motion.span
            {...animate({ times: back(HOOK_AT, 0.02), opacity: EMPTIED })}
            style={{ ...rounded(hook, 1.5), background: GREEN }}
         />
         {layout.commits.map((at) => (
            <span key={at.join()} style={dot(at, 4.5, "#8a9499")} />
         ))}
         <motion.span
            {...animate({
               times: [0, 0.05, 0.09, LAND, LAND + 0.03, LAND + 0.07, 1],
               opacity: [1, 1, 0, 0, 1, 1, 1],
               scale: [1, 1, 0.5, 0.5, 1.35, 1, 1],
            })}
            style={{
               ...dot(head, 8, color),
               border: "2px solid #0e1a22",
               outline: `1px solid ${color}`,
            }}
         />

         <Result lane={layout.result} color={color} />
         <motion.span
            {...animate(
               journey(hop(layout.call, ...CALL), changeStops(layout)),
            )}
            style={dot([0, 0], 4, "#fff")}
         />
      </div>
   );
};

export default AgentToolAnim;
