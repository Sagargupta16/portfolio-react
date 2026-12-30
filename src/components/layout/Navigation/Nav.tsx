import { useState, useEffect } from "react";
import useScrolledPast from "@hooks/useScrolledPast";
import useSectionNavigation from "@hooks/useSectionNavigation";
import { NAV_SECTIONS } from "@/constants/sections";
import NavBar from "./NavBar";

// Scroll offset (px) past which the bar picks up its solid background. The
// bar itself stays fixed at the top; it never slides away on scroll.
const SCROLLED_AFTER = 50;

const STOP_IDS = ["hero", ...NAV_SECTIONS.map(({ id }) => id)];

const Nav = () => {
   const { navigateToSection } = useSectionNavigation();
   const [activeSection, setActiveSection] = useState("hero");
   const scrolled = useScrolledPast(SCROLLED_AFTER);

   // The current section is the last one whose top has passed the line 40% down
   // the screen. The box above that line is open-ended, so a jump that skips
   // sections (End, the scrollbar) and the footer below Contact still resolve.
   // DeferredSection keeps each anchor mounted while its content loads.
   useEffect(() => {
      const passed = new Set<string>();
      const observer = new IntersectionObserver(
         (entries) => {
            for (const { isIntersecting, target } of entries) {
               if (isIntersecting) passed.add(target.id);
               else passed.delete(target.id);
            }
            setActiveSection(
               STOP_IDS.findLast((id) => passed.has(id)) ?? "hero",
            );
         },
         { rootMargin: "1000000px 0px -60% 0px" },
      );
      for (const id of STOP_IDS) {
         const element = document.getElementById(id);
         if (element) observer.observe(element);
      }
      return () => observer.disconnect();
   }, []);

   return (
      <NavBar
         scrolled={scrolled}
         activeSection={activeSection}
         onNavigate={navigateToSection}
      />
   );
};

export default Nav;
