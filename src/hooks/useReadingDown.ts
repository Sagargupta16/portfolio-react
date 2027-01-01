import { useEffect, useState } from "react";

// A smaller move is finger jitter, not a change of direction.
const TURN_PX = 12;
const PAGE_END_PX = 80;

/**
 * True while the page is being scrolled down, until the reader scrolls back up
 * or reaches the end. Phones and tablets use it to keep the floating buttons off the text.
 */
const useReadingDown = (): boolean => {
   const [down, setDown] = useState(false);

   useEffect(() => {
      let turnedAt = window.scrollY;
      const onScroll = () => {
         const y = window.scrollY;
         const end = document.documentElement.scrollHeight - window.innerHeight;
         if (y > end - PAGE_END_PX) setDown(false);
         else if (Math.abs(y - turnedAt) >= TURN_PX) setDown(y > turnedAt);
         else return;
         turnedAt = y;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   return down;
};

export default useReadingDown;
