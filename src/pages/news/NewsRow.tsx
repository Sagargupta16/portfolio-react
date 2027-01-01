import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { NewsItem } from "@/types";
import { newsHash } from "../../../scripts/lib/news-hash.js";
import NewsNode from "./NewsNode";
import { shortDate } from "./newsDate";
import { NEWS_TYPES } from "./newsTypes";

/** One thin line: node on the rail, date, type icon, text, arrow, hash. */
const NewsRow = ({
   item,
   revealDelay,
}: Readonly<{
   item: NewsItem;
   /** Seconds to wait before this row's node pops in, so the rail fills top to bottom. */
   revealDelay: number;
}>) => {
   const meta = NEWS_TYPES[item.type];
   const Icon = meta.icon;
   const className = `news-row news-row--${item.impact ?? "normal"}`;
   const style = { "--news-tone": meta.tone } as CSSProperties;
   const body = (
      <>
         <NewsNode revealDelay={revealDelay} />
         <time className="news-date" dateTime={item.date}>
            {shortDate(item.date)}
         </time>
         <Icon size={14} aria-hidden="true" className="news-icon" />
         <span className="sr-only">{meta.label}: </span>
         <span className="news-text" title={item.text}>
            {item.text}
         </span>
         {item.link && (
            <ArrowUpRight
               size={13}
               aria-hidden="true"
               className="news-row-arrow"
            />
         )}
         {/* A stable 7-char "commit hash" per item, so the list reads like
             `git log --graph` and each row keeps its id across builds. */}
         <span aria-hidden="true" className="news-hash">
            {newsHash(item)}
         </span>
      </>
   );

   return item.link ? (
      <a
         href={item.link}
         target="_blank"
         rel="noopener noreferrer"
         className={className}
         style={style}
      >
         {body}
      </a>
   ) : (
      <div className={className} style={style}>
         {body}
      </div>
   );
};

export default NewsRow;
