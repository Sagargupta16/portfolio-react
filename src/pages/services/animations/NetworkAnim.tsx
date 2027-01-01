import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import type { Pt } from "@pages/projects/covers/kit/sceneTokens";
import {
   CHROME_FILL,
   CHROME_GHOST,
   CHROME_HAIR,
   CHROME_LINE,
   EMPTIED,
   FILL,
   back,
   box,
   dot,
   flashes,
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
 * Cloud Networking: Transit Gateway hub-and-spoke with central inspection.
 * Traffic between two spoke VPCs goes up one lane to the inspection VPC,
 * through the firewall and back down the other. A new VPC then onboards
 * itself (attachment, green pip) and its first packet takes the same way. The
 * data center hangs off the hub on its own dashed link. It rests with all
 * three spokes attached.
 */

const LOOP = 6.5;
const animate = looping(LOOP);

interface Layout {
   size: Size;
   inspect: Rect;
   inspectLabel: Pt;
   /** Firewall between the two lanes, and where its rules are listed. */
   wall: Rect;
   rules: Pt;
   hub: Rect;
   onPrem: Rect;
   link: readonly Pt[];
   spokes: readonly [Rect, Rect, Rect];
   /** Each spoke's attachment, from the VPC to the hub's edge. */
   attach: readonly [readonly Pt[], readonly Pt[], readonly Pt[]];
   /** Out of the hub, through the wall, back into the hub. */
   inspected: readonly Pt[];
}

const TALL: Layout = {
   size: [80, 112],
   inspect: [4, 3, 72, 31],
   inspectLabel: [9, 10],
   wall: [50, 8, 6, 21],
   rules: [9, 17],
   hub: [32, 46, 42, 15],
   onPrem: [4, 46, 17, 15],
   link: [
      [21, 53.5],
      [32, 53.5],
   ],
   spokes: [
      [4, 82, 21, 27],
      [29.5, 82, 21, 27],
      [55, 82, 21, 27],
   ],
   attach: [
      [
         [14.5, 82],
         [14.5, 71],
         [53, 71],
         [53, 61],
      ],
      [
         [40, 82],
         [40, 71],
         [53, 71],
         [53, 61],
      ],
      [
         [65.5, 82],
         [65.5, 71],
         [53, 71],
         [53, 61],
      ],
   ],
   inspected: [
      [44, 46],
      [44, 18.5],
      [62, 18.5],
      [62, 46],
   ],
};

const WIDE: Layout = {
   size: [160, 80],
   inspect: [112, 3, 44, 74],
   inspectLabel: [134, 11],
   wall: [118, 30, 32, 6],
   rules: [119, 54],
   hub: [58, 20, 36, 26],
   onPrem: [64, 59, 24, 18],
   link: [
      [76, 59],
      [76, 46],
   ],
   spokes: [
      [4, 3, 32, 21],
      [4, 29.5, 32, 21],
      [4, 56, 32, 21],
   ],
   attach: [
      [
         [36, 13.5],
         [47, 13.5],
         [47, 33],
         [58, 33],
      ],
      [
         [36, 40],
         [47, 40],
         [47, 33],
         [58, 33],
      ],
      [
         [36, 66.5],
         [47, 66.5],
         [47, 33],
         [58, 33],
      ],
   ],
   inspected: [
      [94, 24],
      [134, 24],
      [134, 42],
      [94, 42],
   ],
};

/* Beats, as fractions of the loop: one inspected trip, the new VPC joins,
   then its own trip. Both end in the second spoke. */
const FIRST = 0.12;
const JOIN = 0.48;
const SECOND = 0.6;
const LEG = 0.07;
const INSPECTION = 0.17;
const CROSSING = LEG + INSPECTION / 2;
const ARRIVAL = LEG * 2 + INSPECTION;

const inspectedTrip = (
   { attach, inspected }: Layout,
   from: number,
   at: number,
) => [
   ...hop(attach[from]!, at, at + LEG),
   ...hop(inspected, at + LEG, at + LEG + INSPECTION),
   ...hop([...attach[1]].reverse(), at + LEG + INSPECTION, at + ARRIVAL),
];

const windowAt = (beat: number, before: number, after: number) =>
   [FIRST, SECOND].map(
      (at) => [at + beat - before, at + beat + after] as const,
   );

const bar = (rect: Rect, background: string) => (
   <span key={rect.join()} style={{ ...rounded(rect, 1), background }} />
);

/* A VPC: its name and two subnets in each of two zones. */
const Spoke = ({
   rect,
   color,
   lit = false,
}: Readonly<{ rect: Rect; color: string; lit?: boolean }>) => {
   const [, , w, h] = rect;
   const cellW = (w - 11) / 2;
   const cellH = (h - 15) / 2;
   return (
      <div
         style={{
            ...rounded(rect, 3),
            border: `1px solid ${color}${lit ? "" : "80"}`,
            background: lit ? "#15303d" : `${color}12`,
         }}
      >
         {bar([3, 3, w * 0.35, 1.5], CHROME_GHOST)}
         {[0, 1, 2, 3].map((i) => (
            <span
               key={i}
               style={{
                  ...box(
                     3 + (i % 2) * (cellW + 2.5),
                     7.5 + Math.floor(i / 2) * (cellH + 2.5),
                     cellW,
                     cellH,
                  ),
                  borderRadius: 1,
                  background: lit ? `${color}b0` : `${color}45`,
               }}
            />
         ))}
      </div>
   );
};

const BRICKS = [0, 1, 2, 3];

const Firewall = ({
   rect: [x, y, w, h],
   background,
}: Readonly<{ rect: Rect; background: string }>) => {
   const upright = h > w;
   const pitch = (Math.max(w, h) + 1) / BRICKS.length;
   return BRICKS.map((i) =>
      bar(
         upright
            ? [x, y + i * pitch, w, pitch - 1]
            : [x + i * pitch, y, pitch - 1, h],
         background,
      ),
   );
};

const RULES = [24, 17, 21];

const Inspection = ({
   layout: { inspect, inspectLabel, wall, rules },
   color,
   wide,
}: Readonly<{ layout: Layout; color: string; wide: boolean }>) => (
   <>
      <div
         style={{
            ...rounded(inspect, 4),
            border: `1px solid ${CHROME_LINE}`,
            background: CHROME_FILL,
         }}
      />
      <span
         style={labelAt(inspectLabel, `${color}dd`, wide ? "middle" : "start")}
      >
         INSPECT
      </span>
      {RULES.map((w, i) => {
         const y = rules[1] + i * (wide ? 6.5 : 5);
         return (
            <span key={w}>
               <span style={dot([rules[0] + 1, y + 0.75], 2, `${color}b0`)} />
               {bar([rules[0] + 4, y, w, 1.5], CHROME_HAIR)}
            </span>
         );
      })}
      <Firewall rect={wall} background={CHROME_GHOST} />
   </>
);

const RACKS = [0, 1, 2];

const DataCenter = ({ rect }: Readonly<{ rect: Rect }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 5) / RACKS.length;
   return (
      <div
         style={{
            ...rounded(rect, 2.5),
            border: `1px solid ${CHROME_GHOST}`,
            background: CHROME_FILL,
         }}
      >
         {RACKS.map((i) => (
            <span
               key={i}
               style={{
                  ...box(2.5, 2.25 + i * pitch, w - 7, pitch - 1.25),
                  borderRadius: 0.5,
                  background: CHROME_HAIR,
               }}
            />
         ))}
      </div>
   );
};

interface NetworkAnimProps {
   color: string;
   /** The phone strip's canvas; tall otherwise. */
   wide?: boolean;
}

const NetworkAnim = ({ color, wide = false }: Readonly<NetworkAnimProps>) => {
   const layout = wide ? WIDE : TALL;
   const { size, hub, spokes, attach } = layout;
   const [first, second, joined] = spokes;
   return (
      <div style={{ position: "relative", width: size[0], height: size[1] }}>
         <Layer size={size}>
            <Wire d={pathD(attach[0]) + pathD(attach[1])} color={CHROME_HAIR} />
            <Wire d={pathD(layout.link)} color={CHROME_GHOST} dashed />
         </Layer>
         <Inspection layout={layout} color={color} wide={wide} />
         <Layer size={size}>
            <Wire d={pathD(layout.inspected)} color={`${color}70`} />
         </Layer>
         <motion.div
            {...animate(flashes(...windowAt(CROSSING, 0.035, 0.05)))}
            style={FILL}
         >
            <Firewall rect={layout.wall} background={color} />
         </motion.div>
         <DataCenter rect={layout.onPrem} />
         <Spoke rect={first} color={color} />
         <Spoke rect={second} color={color} />
         <motion.div
            {...animate(flashes(...windowAt(ARRIVAL, 0.01, 0.08)))}
            style={FILL}
         >
            <Spoke rect={second} color={color} lit />
         </motion.div>

         <motion.div
            {...animate({
               times: back(JOIN, 0.05),
               opacity: EMPTIED,
               x: wide ? [0, 0, -6, -6, 0, 0] : undefined,
               y: wide ? undefined : [0, 0, 6, 6, 0, 0],
            })}
            style={FILL}
         >
            <Spoke rect={joined} color={color} />
         </motion.div>
         <motion.div
            {...animate({ times: back(JOIN + 0.06, 0.03), opacity: EMPTIED })}
            style={FILL}
         >
            <Layer size={size}>
               <Wire d={pathD(attach[2].slice(0, 3))} color={color} />
            </Layer>
            <span
               style={dot([joined[0] + joined[2] - 4, joined[1] + 4], 4, GREEN)}
            />
         </motion.div>

         <motion.span
            {...animate(
               journey(
                  inspectedTrip(layout, 0, FIRST),
                  inspectedTrip(layout, 2, SECOND),
               ),
            )}
            style={dot([0, 0], 4, "#fff")}
         />
         <div
            style={{
               ...rounded(hub, 7.5),
               border: `1px solid ${color}`,
               background: "#143040",
               display: "grid",
               placeItems: "center",
            }}
         >
            <span
               style={{
                  ...labelAt([0, 0], color),
                  position: "static",
                  transform: "none",
               }}
            >
               TGW
            </span>
         </div>
      </div>
   );
};

export default NetworkAnim;
