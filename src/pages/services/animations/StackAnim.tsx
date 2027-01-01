import type { ReactNode } from "react";
import { motion } from "motion/react";
import { GREEN } from "@/constants/theme";
import type { Pt } from "@pages/projects/covers/kit/sceneTokens";
import {
   CHROME_GHOST,
   CHROME_HAIR,
   CHROME_LINE,
   EMPTIED,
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
 * Full-Stack Projects: one write, seen everywhere. The browser sends a
 * request to FastAPI, the row commits in Postgres, the response puts it on
 * the page and the open WebSocket pushes it to the phone. It rests with the
 * same new row on all three.
 */

const LOOP = 6;
const animate = looping(LOOP);

interface Layout {
   size: Size;
   browser: Rect;
   phone: Rect;
   api: Rect;
   table: Rect;
   /** Browser to API, API to table, and the socket from API to phone. */
   request: readonly Pt[];
   query: readonly Pt[];
   socket: readonly Pt[];
   live: Pt;
}

const TALL: Layout = {
   size: [80, 112],
   browser: [4, 3, 49, 40],
   phone: [58, 9, 18, 34],
   api: [4, 55, 72, 15],
   table: [4, 82, 72, 27],
   request: [
      [28, 43],
      [28, 55],
   ],
   query: [
      [28, 70],
      [28, 82],
   ],
   socket: [
      [67, 55],
      [67, 43],
   ],
   live: [67, 62.5],
};

const WIDE: Layout = {
   size: [160, 80],
   browser: [4, 12, 50, 56],
   phone: [126, 46, 19, 31],
   api: [64, 31, 38, 18],
   table: [114, 3, 42, 36],
   request: [
      [54, 40],
      [64, 40],
   ],
   query: [
      [83, 31],
      [83, 20],
      [114, 20],
   ],
   socket: [
      [83, 49],
      [83, 62],
      [126, 62],
   ],
   live: [83, 49],
};

/* Beats, as fractions of the loop */
const REQUEST = [0.13, 0.21] as const;
const QUERY = [0.24, 0.32] as const;
const COMMIT_AT = 0.32;
const ROWS = [0.37, 0.44] as const;
const RESPONSE = [0.47, 0.54] as const;
const RENDER_AT = 0.54;
const PUSH = [0.59, 0.69] as const;
const SYNC_AT = 0.69;

const reversed = (path: readonly Pt[]) => [...path].reverse();

const frame = (rect: Rect, color: string, radius: number) => ({
   ...rounded(rect, radius),
   border: `1px solid ${color}80`,
   background: `${color}12`,
});

/* A row that arrives: cleared at the top of the loop, grown back from `at`. */
const NewRow = ({
   at,
   rect,
   children,
}: Readonly<{ at: number; rect: Rect; children: ReactNode }>) => (
   <motion.div
      {...animate({
         times: back(at, 0.05),
         scaleX: EMPTIED,
         opacity: EMPTIED,
      })}
      style={{ ...box(...rect), transformOrigin: "left center" }}
   >
      {children}
   </motion.div>
);

const SEEDED = [0, 1];

/* A list entry: an icon and its text. */
const Entry = ({
   rect: [x, y, w, h],
   icon,
   fill,
}: Readonly<{ rect: Rect; icon: string; fill: string }>) => (
   <div style={{ ...rounded([x, y, w, h], 1.5), background: fill }}>
      <span
         style={{
            ...box(1.5, h / 2 - 1.5, 3, 3),
            borderRadius: 1,
            background: icon,
         }}
      />
      <span
         style={{
            ...rounded([6.5, h / 2 - 0.75, (w - 9) * 0.75, 1.5], 1),
            background: icon,
         }}
      />
   </div>
);

const Browser = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 12) / 3;
   const row: Rect = [4, 10 + pitch * 2, w - 10, pitch - 2];
   return (
      <div style={frame(rect, color, 4)}>
         {[4, 7.5, 11].map((x) => (
            <span key={x} style={dot([x, 3.5], 2, CHROME_GHOST)} />
         ))}
         <span
            style={{
               ...rounded([15, 2, w - 21, 3], 1.5),
               background: CHROME_LINE,
            }}
         />
         <span style={{ ...box(0, 7, w - 2, 1), background: `${color}45` }} />
         {SEEDED.map((i) => (
            <Entry
               key={i}
               rect={[4, 10 + i * pitch, w - 10, pitch - 2]}
               icon={CHROME_GHOST}
               fill={CHROME_LINE}
            />
         ))}
         <NewRow at={RENDER_AT} rect={row}>
            <Entry
               rect={[0, 0, row[2], row[3]]}
               icon="#fff"
               fill={`${color}a0`}
            />
         </NewRow>
      </div>
   );
};

const Phone = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 11) / 3;
   return (
      <div style={frame(rect, color, 4)}>
         <span
            style={{
               ...rounded([w / 2 - 3.5, 2, 5, 1.5], 1),
               background: CHROME_GHOST,
            }}
         />
         {SEEDED.map((i) => (
            <span
               key={i}
               style={{
                  ...rounded([2.5, 6.5 + i * pitch, w - 7, pitch - 2], 1.5),
                  background: CHROME_LINE,
               }}
            />
         ))}
         <NewRow at={SYNC_AT} rect={[2.5, 6.5 + 2 * pitch, w - 7, pitch - 2]}>
            <span
               style={{
                  ...rounded([0, 0, w - 7, pitch - 2], 1.5),
                  background: `${color}a0`,
               }}
            />
         </NewRow>
      </div>
   );
};

const COLUMNS = [0.16, 0.4, 0.22];

/* One table row, as its three columns. */
const Cells = ({
   width,
   y,
   height,
   fill,
}: Readonly<{ width: number; y: number; height: number; fill: string }>) => {
   const free = width - 4;
   return COLUMNS.map((share, i) => {
      const before = COLUMNS.slice(0, i).reduce((sum, s) => sum + s, 0);
      return (
         <span
            key={share}
            style={{
               ...rounded(
                  [
                     (free * before) / 0.78 + i * 2,
                     y,
                     (free * share) / 0.78,
                     height,
                  ],
                  1,
               ),
               background: fill,
            }}
         />
      );
   });
};

const Table = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const pitch = (h - 13) / 3;
   const width = w - 10;
   return (
      <div style={frame(rect, color, 4)}>
         <span style={labelAt([4, 5], `${color}dd`)}>POSTGRES</span>
         <span style={{ ...box(0, 9, w - 2, 1), background: `${color}45` }} />
         <div style={box(4, 12, width, h - 14)}>
            {SEEDED.map((i) => (
               <Cells
                  key={i}
                  width={width}
                  y={i * pitch}
                  height={pitch - 2}
                  fill={CHROME_HAIR}
               />
            ))}
         </div>
         <NewRow at={COMMIT_AT} rect={[4, 12 + 2 * pitch, width, pitch - 2]}>
            <Cells width={width} y={0} height={pitch - 2} fill={color} />
         </NewRow>
      </div>
   );
};

interface StackAnimProps {
   color: string;
   /** The phone strip's canvas; tall otherwise. */
   wide?: boolean;
}

const StackAnim = ({ color, wide = false }: Readonly<StackAnimProps>) => {
   const layout = wide ? WIDE : TALL;
   const { size, api, request, query, socket } = layout;
   const labelAnchor: Pt = [api[0] + api[2] / 2, api[1] + api[3] / 2];
   return (
      <div style={{ position: "relative", width: size[0], height: size[1] }}>
         <Layer size={size}>
            <Wire d={pathD(request)} color={CHROME_GHOST} />
            <Wire d={pathD(query)} color={CHROME_GHOST} />
            <Wire d={pathD(socket)} color={`${GREEN}a0`} dashed />
         </Layer>
         <Browser rect={layout.browser} color={color} />
         <Phone rect={layout.phone} color={color} />
         <Table rect={layout.table} color={color} />

         <div
            style={{
               ...rounded(api, 5),
               border: `1px solid ${color}90`,
               background: "#12242f",
            }}
         />
         {/* The API answers: once for the write, once for the response. */}
         <motion.div
            {...animate(
               flashes([REQUEST[1] - 0.01, 0.27], [ROWS[1] - 0.01, 0.5]),
            )}
            style={{
               ...rounded(api, 5),
               border: `1px solid ${color}`,
               background: `${color}30`,
            }}
         />
         <span style={labelAt(labelAnchor, color, "middle")}>FASTAPI</span>
         <motion.span
            {...animate({
               times: [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1],
               scale: [1, 0.7, 1, 0.7, 1, 0.7, 1, 0.7, 1],
            })}
            style={dot(layout.live, 4.5, GREEN)}
         />

         <motion.span
            {...animate(
               journey(
                  hop(request, ...REQUEST),
                  hop(query, ...QUERY),
                  hop(reversed(query), ...ROWS),
                  hop(reversed(request), ...RESPONSE),
                  hop(socket, ...PUSH),
               ),
            )}
            style={dot([0, 0], 4, "#fff")}
         />
      </div>
   );
};

export default StackAnim;
