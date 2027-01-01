import type { CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import type { NewsItem } from "@/types";
import { getSectionCopy } from "@data/sections";
import { fillTemplate } from "@utils/fillTemplate";
import { newsHash } from "../../../scripts/lib/news-hash.js";
import NewsNode from "./NewsNode";
import { shortDate } from "./newsDate";
import { NEWS_TYPES } from "./newsTypes";

interface NewsRunRowProps {
   /** Consecutive accepted answers, newest first. */
   items: NewsItem[];
   open: boolean;
   onToggle: (button: HTMLElement) => void;
   revealDelay: number;
}

/** One line for a run of accepted answers; pressing it lists them below. */
const NewsRunRow = ({
   items,
   open,
   onToggle,
   revealDelay,
}: Readonly<NewsRunRowProps>) => {
   const newest = items[0];
   const oldest = items[items.length - 1];
   const { icon: Icon, tone } = NEWS_TYPES.community;

   return (
      <button
         type="button"
         className="news-row news-row--minor news-row--run"
         style={{ "--news-tone": tone } as CSSProperties}
         aria-expanded={open}
         onClick={(event) => onToggle(event.currentTarget)}
      >
         <NewsNode revealDelay={revealDelay} />
         <time className="news-date" dateTime={newest.date}>
            {shortDate(newest.date)}
         </time>
         <Icon size={14} aria-hidden="true" className="news-icon" />
         <span className="news-text">
            {fillTemplate(getSectionCopy("news").filters.answers_run, {
               count: items.length,
            })}
            <span className="news-run-dates">
               {shortDate(oldest.date)} - {shortDate(newest.date)}
            </span>
         </span>
         <ChevronDown
            size={14}
            aria-hidden="true"
            className="news-run-chevron"
         />
         <span aria-hidden="true" className="news-hash">
            {newsHash(oldest)}..{newsHash(newest)}
         </span>
      </button>
   );
};

export default NewsRunRow;
