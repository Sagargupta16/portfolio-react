import { motion } from "motion/react";
import { AMBER, GREEN } from "@/constants/theme";
import { passAt } from "@pages/projects/covers/kit/sceneTokens";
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
   hop,
   journey,
   labelAt,
   looping,
   rounded,
   flashes,
} from "./canvasKit";
import type { Rect, Size } from "./canvasKit";
import { Layer, Wire } from "./CanvasLayer";

/*
 * Landing Zones & Cloud Governance. An account is vended into its OU, the SCP
 * guardrail sweeps every account and each one reports compliant to Security
 * Hub. One account then raises a finding, which reaches the hub and is
 * remediated. It rests on the governed organization, all green.
 */

const LOOP = 6.5;
const animate = looping(LOOP);

interface Layout {
   size: Size;
   root: Rect;
   ous: readonly [Rect, Rect];
   accounts: readonly [Rect, Rect, Rect, Rect];
   /** The guardrail at rest, and how far it sweeps. */
   rail: Rect;
   sweep: Pt;
   hub: Rect;
   hubLabel: Pt;
   pips: readonly [Pt, Pt, Pt, Pt];
   wires: string;
   /** The finding's way from its account to the hub. */
   report: readonly Pt[];
}

const TALL: Layout = {
   size: [80, 112],
   root: [24, 3, 32, 13],
   ous: [
      [4, 25, 34, 59],
      [42, 25, 34, 59],
   ],
   accounts: [
      [8, 37, 23, 20],
      [8, 60, 23, 20],
      [49, 37, 23, 20],
      [49, 60, 23, 20],
   ],
   rail: [4, 30.5, 72, 1.5],
   sweep: [0, 51],
   hub: [4, 93, 72, 16],
   hubLabel: [9, 101],
   pips: [
      [43, 101],
      [51, 101],
      [59, 101],
      [67, 101],
   ],
   wires: "M40 16V20.5M21 25V20.5H59V25M21 84V93M59 84V93",
   report: [
      [21, 80],
      [21, 93],
   ],
};

const WIDE: Layout = {
   size: [160, 80],
   root: [4, 29, 25, 22],
   ous: [
      [41, 3, 74, 34],
      [41, 43, 74, 34],
   ],
   accounts: [
      [49, 7, 28, 24],
      [82, 7, 28, 24],
      [49, 49, 28, 24],
      [82, 49, 28, 24],
   ],
   rail: [44, 3, 1.5, 74],
   sweep: [67.5, 0],
   hub: [127, 3, 29, 74],
   hubLabel: [141.5, 11],
   pips: [
      [135, 26],
      [135, 38],
      [135, 50],
      [135, 62],
   ],
   wires: "M29 40H35M41 20H35V60H41M115 20H127M115 60H127",
   report: [
      [110, 20],
      [127, 20],
   ],
};

/* Beats, as fractions of the loop */
const VENDED = 3;
const FLAGGED = 1;
const VEND_AT = 0.13;
const SWEEP = [0.22, 0.42] as const;
const RETURN = [0.47, 0.57] as const;
const FINDING = [0.64, 0.82] as const;

const centre = ([x, y, w, h]: Rect): Pt => [x + w / 2, y + h / 2];

/* When the guardrail's sweep crosses the middle of an account. */
const coveredAt = ({ rail, sweep, accounts }: Layout, slot: number) => {
   const axis = sweep[0] ? 0 : 1;
   const share = (centre(accounts[slot]!)[axis] - rail[axis]) / sweep[axis];
   return passAt([SWEEP[0], 0], [SWEEP[1], 1], share);
};

const bar = (rect: Rect, background: string) => (
   <span style={{ ...rounded(rect, 1), background }} />
);

const Root = ({ rect, color }: Readonly<{ rect: Rect; color: string }>) => {
   const [, , w, h] = rect;
   const mid = h / 2;
   return (
      <div
         style={{
            ...rounded(rect, 4),
            border: `1px solid ${color}90`,
            background: `${color}1a`,
         }}
      >
         <span
            style={{
               ...box(4, mid - 3.5, 5, 5),
               borderRadius: 1.5,
               background: color,
            }}
         />
         {bar([12, mid - 3, w - 18, 1.5], CHROME_GHOST)}
         {bar([12, mid, w - 22, 1.5], CHROME_HAIR)}
      </div>
   );
};

const OrgUnit = ({ rect }: Readonly<{ rect: Rect }>) => (
   <div
      style={{
         ...rounded(rect, 4),
         border: `1px dashed ${CHROME_LINE}`,
      }}
   />
);

const WORKLOADS = [0, 1, 2];

/* An account: its name and three workloads; lit once it is compliant. */
const Account = ({
   rect,
   tone,
   fill,
}: Readonly<{ rect: Rect; tone?: string; fill: string }>) => {
   const [, , w, h] = rect;
   return (
      <div
         style={{
            ...rounded(rect, 3),
            border: `1px solid ${tone ?? CHROME_LINE}`,
            background: fill,
         }}
      >
         {bar([3, 3.5, w * 0.4, 1.5], CHROME_GHOST)}
         {WORKLOADS.map((i) => (
            <span
               key={i}
               style={{
                  ...box(3 + i * 6, h - 9, 4, 4),
                  borderRadius: 1,
                  background: tone ? `${tone}b0` : CHROME_HAIR,
               }}
            />
         ))}
      </div>
   );
};

/* An account's state and its pip in the hub change together. */
const State = ({
   rect,
   pip,
   tone,
   light,
}: Readonly<{ rect: Rect; pip: Pt; tone: string; light: string }>) => {
   const [x, y, w] = rect;
   return (
      <>
         <Account rect={rect} tone={tone} fill="#15232b" />
         <span style={dot([x + w - 4.5, y + 4.5], 4, light)} />
         <span style={dot(pip, 4.5, light)} />
      </>
   );
};

const Guardrail = ({
   layout: { rail, sweep },
   color,
}: Readonly<{ layout: Layout; color: string }>) => (
   <motion.div
      {...animate({
         times: [0, ...SWEEP, ...RETURN, 1],
         x: [0, 0, sweep[0], sweep[0], 0, 0],
         y: [0, 0, sweep[1], sweep[1], 0, 0],
      })}
      style={FILL}
   >
      <span style={{ ...rounded(rail, 1), background: color }} />
      <span
         style={{
            ...labelAt(centre(rail), color, "middle"),
            padding: "1.5px 2px",
            borderRadius: 2,
            border: `1px solid ${color}`,
            background: "#10202a",
         }}
      >
         SCP
      </span>
   </motion.div>
);

interface GovernanceAnimProps {
   color: string;
   /** The phone strip's canvas; tall otherwise. */
   wide?: boolean;
}

const GovernanceAnim = ({
   color,
   wide = false,
}: Readonly<GovernanceAnimProps>) => {
   const layout = wide ? WIDE : TALL;
   const { size, accounts, hub, pips } = layout;
   const vended = accounts[VENDED];
   const [vendedX, vendedY] = centre(vended);
   return (
      <div style={{ position: "relative", width: size[0], height: size[1] }}>
         <Layer size={size}>
            <Wire d={layout.wires} color={CHROME_HAIR} />
         </Layer>
         <Root rect={layout.root} color={color} />
         {layout.ous.map((rect) => (
            <OrgUnit key={rect.join()} rect={rect} />
         ))}

         <div
            style={{
               ...rounded(hub, 4),
               border: `1px solid ${CHROME_LINE}`,
               background: CHROME_FILL,
            }}
         />
         <span
            style={labelAt(
               layout.hubLabel,
               `${color}dd`,
               wide ? "middle" : "start",
            )}
         >
            SEC HUB
         </span>
         {pips.map((at) => (
            <span key={at.join()} style={dot(at, 4.5, CHROME_HAIR)} />
         ))}
         {wide
            ? pips.map(([x, y]) => (
                 <span
                    key={y}
                    style={{
                       ...rounded([x + 5, y - 0.75, 11, 1.5], 1),
                       background: CHROME_HAIR,
                    }}
                 />
              ))
            : null}

         {accounts.slice(0, VENDED).map((rect) => (
            <Account key={rect.join()} rect={rect} fill={CHROME_FILL} />
         ))}
         <motion.div
            {...animate({
               times: back(VEND_AT, 0.05),
               opacity: EMPTIED,
               scale: [1, 1, 0.7, 0.7, 1, 1],
            })}
            style={{ ...FILL, transformOrigin: `${vendedX}px ${vendedY}px` }}
         >
            <Account rect={vended} fill={CHROME_FILL} />
         </motion.div>

         {accounts.map((rect, slot) => (
            <motion.div
               key={rect.join()}
               {...animate({
                  times: back(coveredAt(layout, slot), 0.03),
                  opacity: EMPTIED,
               })}
               style={FILL}
            >
               <State
                  rect={rect}
                  pip={pips[slot]!}
                  tone={color}
                  light={GREEN}
               />
            </motion.div>
         ))}
         <motion.div {...animate(flashes(FINDING))} style={FILL}>
            <State
               rect={accounts[FLAGGED]}
               pip={pips[FLAGGED]}
               tone={AMBER}
               light={AMBER}
            />
         </motion.div>
         <motion.span
            {...animate(
               journey(hop(layout.report, FINDING[0], FINDING[0] + 0.08)),
            )}
            style={dot([0, 0], 3.5, AMBER)}
         />
         <Guardrail layout={layout} color={color} />
      </div>
   );
};

export default GovernanceAnim;
