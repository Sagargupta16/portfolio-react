import { ScanEye } from "lucide-react";
import { toggleAnnotations, useAnnotationsOn } from "@utils/annotationsState";
import { getUiCopy } from "@data/copyShell";

const COPY = getUiCopy().nav;

/** "How it's built", always with its words: the eye alone says nothing. It
    sits in the bar where the bar has room, else inside the open menu. */
const NotesToggle = ({ onToggled }: { onToggled?: () => void }) => {
   const on = useAnnotationsOn();
   return (
      <button
         type="button"
         onClick={() => {
            toggleAnnotations();
            onToggled?.();
         }}
         className={`palette-trigger annotations-trigger${on ? " is-on" : ""}`}
         aria-pressed={on}
         title={COPY.notes_label}
      >
         <ScanEye size={14} aria-hidden="true" />
         <span>{COPY.notes}</span>
      </button>
   );
};

export default NotesToggle;
