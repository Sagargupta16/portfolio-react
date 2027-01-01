/* Renders body copy with the first occurrence of each glossary term as a
   Gloss trigger, so non-technical readers can look up cloud jargon in place.
   Strings without glossary terms render unchanged. Punctuation right after a
   term stays on the term's line, or a comma can wrap onto the next one. */

import { GLOSSARY_BY_TERM, segmentGloss } from "@utils/glossary";
import Gloss from "./Gloss";

const TRAILING_PUNCTUATION = /^[,.;:)]+/;

const GlossText = ({ text }: { text: string }) => {
   const segments = segmentGloss(text);
   const punctuationAt = (index: number) =>
      TRAILING_PUNCTUATION.exec(segments[index]?.text ?? "")?.[0] ?? "";

   return (
      <>
         {segments.map(({ at, text: part, term }, i) => {
            const entry = term ? GLOSSARY_BY_TERM.get(term) : undefined;
            if (entry) {
               return (
                  <span key={at} style={{ whiteSpace: "nowrap" }}>
                     <Gloss term={entry.term} definition={entry.definition}>
                        {part}
                     </Gloss>
                     {punctuationAt(i + 1)}
                  </span>
               );
            }
            const moved = i > 0 && segments[i - 1].term ? punctuationAt(i) : "";
            return <span key={at}>{part.slice(moved.length)}</span>;
         })}
      </>
   );
};

export default GlossText;
