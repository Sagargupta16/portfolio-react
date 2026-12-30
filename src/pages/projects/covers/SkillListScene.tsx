import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { AMBER } from "@/constants/theme";
import { Bar, Label, Panel, Shell, Wire } from "./kit/primitives";
import {
   DOTS,
   INK,
   NON_SCALING,
   PANEL_SOLID,
   W10,
   W16,
   W25,
   W40,
   W55,
   W70,
   clock,
   label,
   layer,
   loopProps,
   pctX,
   pctY,
   shown,
} from "./kit/sceneTokens";
import type { Loop, TintProps } from "./kit/sceneTokens";

/*
 * Awesome Agent Skills, Checked: three submissions lie side by side above the
 * list's own website.
 * 1. check_submission.py reads across them in one pass. A SKILL.md whose
 *    frontmatter has a name and a description lights up; the repository
 *    without one turns amber and is turned away.
 * 2. build_site.py renders each passing row as a card, which slides out from
 *    under the site's header into the grid.
 * 3. A search leaves one card lit, the rest dim, and the card's Copy button
 *    (the install command) lights.
 * One 6 s loop, 11 animated nodes.
 */

const beat = clock(6);

const COL_X = [34, 121, 208];
const COL_W = 78;
const SHEET_Y = 18;
const SHEET_H = 50;
const FOLD = 9;

const SITE = { x: 26, y: 80, w: 268, h: 110 };
const SITE_HEAD_H = 32;
const SEARCH = { x: 34, y: 86, w: 165, h: 13 };
const CARD_Y = 116;
const CARD_H = 33;
const NEXT_ROW_Y = CARD_Y + CARD_H + 5;

/* a passing card starts hidden behind its sheet and drops into its slot */
const DROP = SHEET_Y + SHEET_H - CARD_H - CARD_Y;

/* ---------------- timeline ---------------- */

const SCAN = [0.06, 0.32];
const SCAN_FROM = COL_X[0] - 6;
const SCAN_RUN = 264;
/* when the reading line leaves a column */
const readAt = (col: number) =>
   SCAN[0] +
   ((SCAN[1] - SCAN[0]) * (COL_X[col] + COL_W * 0.8 - SCAN_FROM)) / SCAN_RUN;
const TYPE = 0.5;
const FILTER = 0.65;
const COPY = 0.74;
const CLEAR = 0.92;
const HOME = 0.97;

const READER = beat({
   times: [0, SCAN[0] - 0.02, SCAN[0], SCAN[1], SCAN[1] + 0.02, 1],
   opacity: [0, 0, 1, 1, 0, 0],
   x: [0, 0, 0, SCAN_RUN, SCAN_RUN, 0],
   ease: "linear",
});
const PASSED = [0, 2].map((col) => beat(shown(readAt(col), HOME)));
const FAILED = beat(shown(readAt(1), 0.44));
const TURNED_AWAY = beat({
   times: [0, 0.39, 0.45, CLEAR, HOME, 1],
   opacity: [1, 1, 0, 0, 1, 1],
   y: [0, 0, -10, 0, 0, 0],
});

/* the cards rest in the grid, clear at the top of the loop and drop in again */
const landing = (col: number, dim: number) => {
   const on = readAt(col) + 0.03;
   return beat({
      times: [
         0,
         0.02,
         0.05,
         0.06,
         on,
         on + 0.01,
         on + 0.14,
         FILTER,
         FILTER + 0.05,
         CLEAR,
         HOME,
         1,
      ],
      opacity: [1, 1, 0, 0, 0, 1, 1, 1, dim, dim, 1, 1],
      y: [0, 0, 0, DROP, DROP, DROP, 0, 0, 0, 0, 0, 0],
   });
};
const DIM = 0.25;
const FIRST = landing(0, DIM);
const MATCH = landing(2, 1);
const LISTED = beat({
   times: [0, FILTER, FILTER + 0.05, CLEAR, HOME, 1],
   opacity: [1, 1, DIM, DIM, 1, 1],
});
const FOUND = beat(shown(COPY, CLEAR));

/* the caret uncovers the query one letter at a time */
const QUERY = "TERRAFORM";
const LETTER = 5.7;
const typing = (): Loop => {
   const times = [0, TYPE];
   const x = [0, 0];
   for (let i = 1; i <= QUERY.length; i++) {
      const t = TYPE + i * 0.013;
      times.push(t - 0.002, t);
      x.push((i - 1) * LETTER, i * LETTER);
   }
   const end = QUERY.length * LETTER;
   times.push(CLEAR, CLEAR + 0.03, 1);
   x.push(end, 0, 0);
   return beat({ times, x, ease: "linear" });
};
const TYPING = typing();

/* ---------------- submissions ---------------- */

const sheetD = (x: number) =>
   `M${x + 4},${SHEET_Y} H${x + COL_W - FOLD} L${x + COL_W},${SHEET_Y + FOLD} V${SHEET_Y + SHEET_H - 4} q0,4 -4,4 H${x + 4} q-4,0 -4,-4 V${SHEET_Y + 4} q0,-4 4,-4 Z`;
const foldD = (x: number) =>
   `M${x + COL_W - FOLD},${SHEET_Y} V${SHEET_Y + FOLD} H${x + COL_W}`;

const Sheet = ({
   x,
   fill,
   stroke,
}: Readonly<{ x: number; fill: string; stroke: string }>) => (
   <>
      <path
         d={sheetD(x)}
         fill={fill}
         stroke={stroke}
         vectorEffect={NON_SCALING}
      />
      <Wire d={foldD(x)} stroke={stroke} />
   </>
);

/* frontmatter: a name line and a description line */
const Frontmatter = ({
   x,
   keys,
   values,
}: Readonly<{ x: number; keys: string; values: string }>) => (
   <>
      <Bar box={[x + 8, SHEET_Y + 20, 11, 3.5]} fill={keys} />
      <Bar box={[x + 22, SHEET_Y + 20, 24, 3.5]} fill={values} />
      <Bar box={[x + 8, SHEET_Y + 28, 17, 3.5]} fill={keys} />
      <Bar box={[x + 28, SHEET_Y + 28, 38, 3.5]} fill={values} />
   </>
);

const Stamp = ({
   x,
   color,
   mark,
}: Readonly<{ x: number; color: string; mark: string }>) => (
   <g transform={`translate(${x + COL_W - 11} ${SHEET_Y + SHEET_H - 10})`}>
      <circle r={5} fill={color} />
      <Wire d={mark} stroke={INK} width={1.6} />
   </g>
);
const TICK = "M-2.2,0.1 L-0.6,1.8 L2.3,-1.6";
const CROSS = "M-1.8,-1.8 L1.8,1.8 M1.8,-1.8 L-1.8,1.8";

const Skill = ({ x, tint, loop }: TintProps & { x: number; loop: Loop }) => (
   <>
      <Sheet x={x} fill={PANEL_SOLID} stroke={W25} />
      <Frontmatter x={x} keys={W16} values={W25} />
      <Bar box={[x + 8, SHEET_Y + 39, 34, 3]} fill={W10} />
      <motion.g {...loopProps(loop)}>
         <Sheet x={x} fill={`${tint}14`} stroke={`${tint}b3`} />
         <Frontmatter x={x} keys={`${tint}80`} values={tint} />
         <Stamp x={x} color={tint} mark={TICK} />
      </motion.g>
   </>
);

/* a repository that holds prose but no SKILL.md */
const NoSkill = ({ x }: Readonly<{ x: number }>) => (
   <>
      <path
         d={sheetD(x)}
         fill="none"
         stroke={W10}
         strokeDasharray="3 3"
         vectorEffect={NON_SCALING}
      />
      <motion.g {...loopProps(TURNED_AWAY)}>
         <Sheet x={x} fill={PANEL_SOLID} stroke={W25} />
         {[58, 50, 60, 34].map((w, i) => (
            <Bar key={w} box={[x + 8, SHEET_Y + 18 + i * 7, w, 3]} fill={W10} />
         ))}
         <motion.g {...loopProps(FAILED)}>
            <Sheet x={x} fill={`${AMBER}14`} stroke={`${AMBER}b3`} />
            <Stamp x={x} color={AMBER} mark={CROSS} />
         </motion.g>
      </motion.g>
   </>
);

/* ---------------- website ---------------- */

/* one site card: name, description, agent chip, Copy button */
const Card = ({
   x,
   y = CARD_Y,
   tint,
   name = 30,
   stroke = W16,
}: TintProps & { x: number; y?: number; name?: number; stroke?: string }) => (
   <>
      <Panel
         box={[x, y, COL_W, CARD_H]}
         rx={4}
         fill={PANEL_SOLID}
         stroke={stroke}
      />
      <Bar box={[x + 7, y + 6, name, 4]} fill={W55} />
      <Bar box={[x + 7, y + 14, 58, 2.5]} fill={W16} />
      <rect
         x={x + 7}
         y={y + 22}
         width={20}
         height={6}
         rx={2}
         fill={`${tint}4d`}
      />
      <Panel box={[x + 50, y + 21, 21, 8]} rx={2.5} stroke={W25} />
   </>
);

/* category pills, under the search field and the two selects */
const CATS = [24, 32, 20, 36, 28, 40, 26];
const catX = (i: number) =>
   SEARCH.x + CATS.slice(0, i).reduce((sum, w) => sum + w + 5, 0);

const SiteHead = () => (
   <>
      <Panel
         box={[SITE.x, SITE.y, SITE.w, SITE_HEAD_H]}
         fill={PANEL_SOLID}
         stroke="none"
      />
      <Wire
         d={`M${SITE.x + 7},${SITE.y} H${SITE.x + SITE.w - 7}`}
         stroke={W16}
      />
      {[204, 247].map((x) => (
         <g key={x}>
            <Panel box={[x, SEARCH.y, 39, SEARCH.h]} rx={4} stroke={W16} />
            <Bar box={[x + 6, SEARCH.y + 5, 18, 3]} fill={W25} />
            <Wire d={`M${x + 29},${SEARCH.y + 5.5} l2,2 l2,-2`} stroke={W40} />
         </g>
      ))}
      {CATS.map((w, i) => (
         <Bar key={w} box={[catX(i), 103.5, w, 5]} fill={i === 0 ? W70 : W10} />
      ))}
   </>
);

const Site = ({ tint }: TintProps) => (
   <>
      <Panel box={[SITE.x, SITE.y, SITE.w, SITE.h]} stroke={W16} />
      <motion.g {...loopProps(LISTED)}>
         <Card x={COL_X[1]} tint={tint} name={38} />
         {COL_X.map((x, i) => (
            <Card key={x} x={x} y={NEXT_ROW_Y} tint={tint} name={26 + i * 7} />
         ))}
      </motion.g>
      <motion.g {...loopProps(FIRST)}>
         <Card x={COL_X[0]} tint={tint} />
      </motion.g>
      <motion.g {...loopProps(MATCH)}>
         <Card x={COL_X[2]} tint={tint} name={34} />
      </motion.g>
      <motion.g {...loopProps(FOUND)}>
         <Panel
            box={[COL_X[2], CARD_Y, COL_W, CARD_H]}
            rx={4}
            fill={`${tint}14`}
            stroke={tint}
         />
         <rect
            x={COL_X[2] + 50}
            y={CARD_Y + 21}
            width={21}
            height={8}
            rx={2.5}
            fill={tint}
         />
      </motion.g>
      <SiteHead />
   </>
);

const Stage = ({ tint }: TintProps) => (
   <>
      <Site tint={tint} />
      <Skill x={COL_X[0]} tint={tint} loop={PASSED[0]} />
      <NoSkill x={COL_X[1]} />
      <Skill x={COL_X[2]} tint={tint} loop={PASSED[1]} />
      <motion.rect
         x={SCAN_FROM}
         y={SHEET_Y - 4}
         width={2}
         height={SHEET_H + 8}
         rx={1}
         fill={tint}
         {...loopProps(READER)}
      />
   </>
);

/* ---------------- search field ---------------- */

const searchBox = (tint: string): CSSProperties => ({
   position: "absolute",
   left: pctX(SEARCH.x),
   top: pctY(SEARCH.y),
   width: pctX(SEARCH.w),
   height: pctY(SEARCH.h),
   boxSizing: "border-box",
   overflow: "hidden",
   borderRadius: 4,
   border: `1px solid ${tint}80`,
   background: PANEL_SOLID,
});
const QUERY_X = 19;
const query: CSSProperties = {
   ...label,
   left: QUERY_X,
   top: "50%",
   transform: "translateY(-50%)",
   color: W70,
};
const lens: CSSProperties = {
   position: "absolute",
   left: 6,
   top: "50%",
   width: 8,
   height: 8,
   marginTop: -4,
};
/* the caret is the left edge of the cover that hides the untyped letters */
const caret = (tint: string): CSSProperties => ({
   ...layer,
   left: QUERY_X - 1,
   borderLeft: `1.5px solid ${tint}`,
   background: PANEL_SOLID,
});

const Search = ({ tint }: TintProps) => (
   <div style={searchBox(tint)}>
      <svg viewBox="0 0 8 8" fill="none" stroke={W55} style={lens}>
         <circle cx={3.4} cy={3.4} r={2.6} />
         <path d="M5.4,5.4 L7.6,7.6" />
      </svg>
      <span style={query}>{QUERY}</span>
      <motion.span style={caret(tint)} {...loopProps(TYPING)} />
   </div>
);

const SkillListScene = ({ tint }: Readonly<TintProps>) => (
   <Shell
      tint={tint}
      focus="50% 24%"
      texture={DOTS}
      stage={<Stage tint={tint} />}
   >
      <Label at={[COL_X[0] + 8, SHEET_Y + 11]} color={W70}>
         SKILL.MD
      </Label>
      <Label at={[COL_X[1] + 7, SHEET_Y + 11]} color={AMBER} loop={FAILED}>
         NO SKILL.MD
      </Label>
      <Label at={[COL_X[2] + 8, SHEET_Y + 11]} color={W70}>
         SKILL.MD
      </Label>
      <Search tint={tint} />
   </Shell>
);

export default SkillListScene;
