import type { NewsItem } from "@/types";

/** What one line of the feed stands for: an item, or a folded run of them. */
export type NewsEntry =
   | { kind: "item"; key: string; year: string; item: NewsItem }
   | { kind: "run"; key: string; year: string; items: NewsItem[] };

// Shorter runs read fine as they are.
const MIN_RUN = 3;
// The text the discussions sync writes for an accepted answer.
const isAcceptedAnswer = ({ text }: NewsItem) =>
   text.startsWith("Accepted answer on ");

const keyOf = (item: NewsItem) => `${item.date}-${item.text}`;
export const yearOf = (item: NewsItem) => item.date.slice(0, 4);

export const itemEntry = (item: NewsItem): NewsEntry => ({
   kind: "item",
   key: keyOf(item),
   year: yearOf(item),
   item,
});

/** Folds consecutive accepted answers of one year, so they never bury the
 *  launches and merges around them. */
export const foldAnswerRuns = (news: NewsItem[]): NewsEntry[] => {
   const entries: NewsEntry[] = [];
   let run: NewsItem[] = [];
   const flush = () => {
      if (run.length >= MIN_RUN) {
         // Keyed by its oldest item: new answers join at the top of the run.
         const oldest = run[run.length - 1];
         entries.push({
            kind: "run",
            key: `run-${keyOf(oldest)}`,
            year: yearOf(oldest),
            items: run,
         });
      } else {
         entries.push(...run.map(itemEntry));
      }
      run = [];
   };
   for (const item of news) {
      if (run.length > 0 && yearOf(run[0]) !== yearOf(item)) flush();
      if (isAcceptedAnswer(item)) {
         run.push(item);
      } else {
         flush();
         entries.push(itemEntry(item));
      }
   }
   flush();
   return entries;
};
