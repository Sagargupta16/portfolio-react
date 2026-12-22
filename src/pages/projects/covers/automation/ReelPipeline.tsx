import { motion } from "motion/react";
import {
   CYCLE,
   NON_SCALING,
   WHITE_05,
   WHITE_14,
   WHITE_22,
   WHITE_35,
   WHITE_55,
   curve,
   loop,
   vcurve,
   vcurvePoints,
} from "./sceneTokens";
import type { PipelineProps, Point } from "./sceneTokens";
import {
   CronGlyph,
   Label,
   Packet,
   Panel,
   Pop,
   Rule,
   SceneSvg,
   Wire,
} from "./primitives";

/* Instagram Autopilot (src/flows, queue mode): a scheduler tick reads the
   release queue, takes the next finished Reel off the front, Composio
   publishes it, and the post plays. The other Reels wait their turn, and the
   published one leaves a dashed receipt so it can never go out twice.
   Reads as a Z: queue top left, Reels below it, the post on the right. */

/* Queue panel: header with the cron dial, then the five release entries. */
const PANEL = { x: 136, y: 120, w: 420, h: 290 };
const HEADER_Y = PANEL.y + 46;
const ENTRY_X = PANEL.x + 44;
const ENTRY_TOP = PANEL.y + 108;
const ENTRY_PITCH = 38;
const ENTRY_WIDTHS = [330, 246, 296, 204, 268];

/* Five portrait Reels; the first one is next out. */
const TILE_W = 104;
const TILE_H = 130;
const TILE_RX = 10;
const TILE_PITCH = 128;
const STRIP_X = 136;
const STRIP_MID = 590;
const TILE_TOP = STRIP_MID - TILE_H / 2;
const SLOTS = [0, 1, 2, 3, 4];
const NEXT = 0;
const WAITING = SLOTS.filter((slot) => slot !== NEXT);
const slotX = (slot: number) => STRIP_X + slot * TILE_PITCH;

/* The post card: header, 4:5 image well, actions and the play bar, caption. */
const POST = { x: 1104, y: 110, w: 360, h: 740 };
const POST_HEAD_Y = POST.y + 52;
const IMAGE = { x: 1120, y: 206, w: 328, h: 410 };
const IMAGE_MID_X = IMAGE.x + IMAGE.w / 2;
const IMAGE_MID_Y = IMAGE.y + IMAGE.h / 2;
const LAND_SCALE = IMAGE.w / TILE_W;
const ACTION_Y = IMAGE.y + IMAGE.h + 44;
const ACTION_XS = [IMAGE.x + 20, IMAGE.x + 60, IMAGE.x + 100];
const BAR_Y = IMAGE.y + IMAGE.h - 24;
const BAR_X = IMAGE.x + 24;
const BAR_W = IMAGE.w - 48;
const CAPTION = [
   { y: ACTION_Y + 52, w: 260, color: WHITE_35 },
   { y: ACTION_Y + 88, w: 290, color: WHITE_14 },
   { y: ACTION_Y + 124, w: 200, color: WHITE_14 },
];

/* Panel bottom down into the strip, then strip across to the post. */
const WIRE_IN: [Point, Point] = [
   [PANEL.x + PANEL.w / 2, PANEL.y + PANEL.h],
   [slotX(NEXT) + TILE_W / 2, TILE_TOP],
];
const WIRE_OUT: [Point, Point] = [
   [slotX(4) + TILE_W, STRIP_MID],
   [POST.x, IMAGE_MID_Y],
];

/* Beats, cycle seconds. */
const PICK_AT = 1.55;
const FLY_AT = 2.1;
const LAND_AT = 2.75;
const PLAY_END = 5.1;
const RESET = 5.35;

interface Box {
   x: number;
   y: number;
   w: number;
   h: number;
}

/* A tiny photo: sky, sun and a ridge, so a slide reads as an image. */
const Photo = ({ tint, x, y, w, h }: Box & { tint: string }) => (
   <>
      <rect x={x} y={y} width={w} height={h} rx={w / 10} fill={`${tint}24`} />
      <circle
         cx={x + w * 0.7}
         cy={y + h * 0.28}
         r={w * 0.09}
         fill={`${tint}66`}
      />
      <path
         d={`M${x} ${y + h} L${x} ${y + h * 0.74} L${x + w * 0.34} ${y + h * 0.56} L${x + w * 0.56} ${y + h * 0.72} L${x + w} ${y + h * 0.5} L${x + w} ${y + h} Z`}
         fill={`${tint}40`}
      />
   </>
);

/* The five queue entries type in as one group from the left. */
const Entries = () => (
   <motion.g
      animate={{ scaleX: [0, 0, 1, 1, 0, 0] }}
      transition={loop(0, 0.25, 1, RESET, RESET + 0.4, CYCLE)}
      style={{ originX: 0 }}
   >
      {ENTRY_WIDTHS.map((w, i) => (
         <Rule
            key={w}
            x={ENTRY_X}
            y={ENTRY_TOP + i * ENTRY_PITCH}
            w={w}
            color={i === 0 ? WHITE_55 : WHITE_35}
         />
      ))}
   </motion.g>
);

const PLAY_GLYPH = 15;

/* A Reel: the photo, its hairline frame and a play mark. */
const Reel = ({ tint, slot }: Readonly<{ tint: string; slot: number }>) => {
   const x = slotX(slot);
   const cx = x + TILE_W / 2;
   return (
      <>
         <Photo tint={tint} x={x} y={TILE_TOP} w={TILE_W} h={TILE_H} />
         <rect
            x={x}
            y={TILE_TOP}
            width={TILE_W}
            height={TILE_H}
            rx={TILE_RX}
            fill="none"
            stroke={`${tint}80`}
            strokeWidth={1}
            vectorEffect={NON_SCALING}
         />
         <path
            d={`M${cx - PLAY_GLYPH * 0.7} ${STRIP_MID - PLAY_GLYPH} L${cx + PLAY_GLYPH} ${STRIP_MID} L${cx - PLAY_GLYPH * 0.7} ${STRIP_MID + PLAY_GLYPH} Z`}
            fill={WHITE_55}
         />
      </>
   );
};

/* The next Reel: lights up when the tick picks it, then flies into the post
   and grows to fill its image well. Its slot keeps a dashed receipt. */
const NextReel = ({ tint }: Readonly<{ tint: string }>) => {
   const dx = IMAGE_MID_X - (slotX(NEXT) + TILE_W / 2);
   const dy = IMAGE_MID_Y - STRIP_MID;
   const s = LAND_SCALE;
   return (
      <motion.g
         animate={{
            opacity: [0.45, 0.45, 1, 1, 1, 0, 0, 0, 0.45],
            x: [0, 0, 0, 0, dx, dx, 0, 0, 0],
            y: [0, 0, 0, 0, dy, dy, 0, 0, 0],
            scale: [1, 1, 1.06, 1.06, s, s, 1, 1, 1],
         }}
         transition={loop(
            0,
            PICK_AT,
            PICK_AT + 0.2,
            FLY_AT,
            LAND_AT,
            LAND_AT + 0.3,
            5.6,
            5.75,
            CYCLE,
         )}
      >
         <Reel tint={tint} slot={NEXT} />
      </motion.g>
   );
};

const Receipt = () => (
   <rect
      x={slotX(NEXT)}
      y={TILE_TOP}
      width={TILE_W}
      height={TILE_H}
      rx={TILE_RX}
      fill="none"
      stroke={WHITE_22}
      strokeWidth={1}
      strokeDasharray="4 4"
      vectorEffect={NON_SCALING}
   />
);

/* Published post: the Reel fills the image well while its play bar runs. */
const POST_FADE = loop(0, LAND_AT, LAND_AT + 0.2, RESET, 5.7, CYCLE);
const SHOWN = [0, 0, 1, 1, 0, 0];

const PostReel = ({ tint }: Readonly<{ tint: string }>) => (
   <motion.g animate={{ opacity: SHOWN }} transition={POST_FADE}>
      <Photo tint={tint} {...IMAGE} />
      <Rule x={BAR_X} y={BAR_Y} w={BAR_W} color={WHITE_22} />
      <motion.g
         animate={{ scaleX: [0, 0, 1, 1, 0] }}
         transition={loop(0, LAND_AT + 0.3, PLAY_END, 5.75, CYCLE)}
         style={{ originX: 0 }}
      >
         <Rule x={BAR_X} y={BAR_Y} w={BAR_W} color={WHITE_55} />
      </motion.g>
   </motion.g>
);

/* Like, comment and share. */
const ActionRow = () => (
   <>
      {ACTION_XS.map((cx) => (
         <circle
            key={cx}
            cx={cx}
            cy={ACTION_Y}
            r={10}
            fill="none"
            stroke={WHITE_35}
            strokeWidth={1}
            vectorEffect={NON_SCALING}
         />
      ))}
   </>
);

/* Post frame: avatar and handle, the empty image well, the caption. */
const PostFrame = () => (
   <>
      <Panel {...POST} stroke={WHITE_14} />
      <circle
         cx={POST.x + 48}
         cy={POST_HEAD_Y}
         r={18}
         fill="none"
         stroke={WHITE_35}
         strokeWidth={1}
         vectorEffect={NON_SCALING}
      />
      <Rule x={POST.x + 82} y={POST_HEAD_Y} w={120} color={WHITE_35} />
      <rect
         x={IMAGE.x}
         y={IMAGE.y}
         width={IMAGE.w}
         height={IMAGE.h}
         rx={TILE_RX}
         fill={WHITE_05}
      />
      {CAPTION.map((line) => (
         <Rule
            key={line.y}
            x={IMAGE.x + 6}
            y={line.y}
            w={line.w}
            color={line.color}
         />
      ))}
   </>
);

const ReelPipeline = ({ tint }: PipelineProps) => {
   const caption = `${tint}b3`;
   return (
      <>
         <SceneSvg>
            <Wire d={vcurve(...WIRE_IN)} color={`${tint}40`} />
            <Wire d={curve(...WIRE_OUT)} color={`${tint}40`} />
            <Panel {...PANEL} />
            <Rule x={PANEL.x + 76} y={HEADER_Y} w={110} color={WHITE_22} />
            <Entries />
            <Receipt />
            <g opacity={0.45}>
               {WAITING.map((slot) => (
                  <Reel key={slot} tint={tint} slot={slot} />
               ))}
            </g>
            <PostFrame />
            <PostReel tint={tint} />
            <ActionRow />
            <NextReel tint={tint} />
         </SceneSvg>
         <CronGlyph tint={tint} x={PANEL.x + 44} y={HEADER_Y} />
         <Packet
            tint={tint}
            points={vcurvePoints(...WIRE_IN, 5)}
            from={1}
            to={1.5}
            heading="down"
         />
         <Pop x={POST.x + POST.w - 40} y={POST_HEAD_Y} at={3.1} until={RESET} />
         <Label x={PANEL.x} y={80} text="QUEUE" color={caption} />
         <Label x={STRIP_X} y={488} text="REELS" color={caption} />
         <Label
            x={POST.x + POST.w}
            y={80}
            text="COMPOSIO"
            color={caption}
            align="end"
         />
      </>
   );
};

export default ReelPipeline;
