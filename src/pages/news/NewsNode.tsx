import { motion } from "motion/react";
import useMotionPreference from "@hooks/useMotionPreference";

const NODE_HIDDEN = { opacity: 0, scale: 0.3 };
const NODE_SHOWN = { opacity: 1, scale: 1 };
const NODE_VIEWPORT = { once: true, margin: "0px 0px -8% 0px" } as const;
const NODE_TRANSITION = {
   type: "spring",
   stiffness: 520,
   damping: 26,
} as const;

/** Commit node on the graph rail (the rail is the row's li::before). Pops in
 *  once when scrolled into view; Reduced shows it as is. */
const NewsNode = ({ revealDelay }: Readonly<{ revealDelay: number }>) => {
   const { reducedMotion } = useMotionPreference();
   return (
      <motion.span
         aria-hidden="true"
         className="news-node"
         initial={reducedMotion ? false : NODE_HIDDEN}
         whileInView={NODE_SHOWN}
         viewport={NODE_VIEWPORT}
         transition={{ ...NODE_TRANSITION, delay: revealDelay }}
      />
   );
};

export default NewsNode;
