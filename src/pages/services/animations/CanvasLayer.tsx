import type { ReactNode } from "react";
import { FILL } from "./canvasKit";
import type { Size } from "./canvasKit";

/* Lines drawn in canvas units over a whole two-shape canvas. */
export const Layer = ({
   size: [w, h],
   children,
}: Readonly<{ size: Size; children: ReactNode }>) => (
   <svg
      aria-hidden="true"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={FILL}
   >
      {children}
   </svg>
);

export const Wire = ({
   d,
   color,
   dashed = false,
}: Readonly<{ d: string; color: string; dashed?: boolean }>) => (
   <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1}
      strokeDasharray={dashed ? "2 2" : undefined}
   />
);
