/** Hover / focus callbacks shared by timeline clips and cut-list cells (both open the hover card). */
export interface HoverHandlers {
  enter(index: number, el: HTMLElement, pointerType: string): void;
  leave(index: number): void;
  focus(index: number, el: HTMLElement): void;
  blur(index: number): void;
}

/** Spreads the hover handlers onto an element for scene `k`. */
export function hoverProps(h: HoverHandlers, k: number) {
  return {
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => h.enter(k, e.currentTarget, e.pointerType),
    onPointerLeave: () => h.leave(k),
    onFocus: (e: React.FocusEvent<HTMLElement>) => h.focus(k, e.currentTarget),
    onBlur: () => h.blur(k),
  };
}
