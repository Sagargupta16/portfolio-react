import { createStore } from "./createStore";

/* Open/closed flag for the command palette, shared by the global Cmd/Ctrl+K
   listener, the nav triggers and the palette itself. */

const palette = createStore(false);

let opener: Element | null = null;

export const setPaletteOpen = (next: boolean) => {
   if (next && !palette.get()) opener = document.activeElement;
   palette.set(next);
};

/** Radix returns focus to a dialog's own trigger; the palette has none, so
    closing it would drop keyboard focus on the body. */
export const focusPaletteOpener = () => {
   if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
};

export const usePaletteOpen = palette.useValue;
