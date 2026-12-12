const DRAG_THRESHOLD = 6;

/** Adds mouse panning to the web ScrollView while leaving touch and wheel scrolling native. */
export function enableMouseDrag(scroller: HTMLElement) {
  let start: { pointerId: number; x: number; y: number; offset: number } | undefined;
  let dragged = false;

  function onPointerDown(event: PointerEvent) {
    dragged = false;
    if (event.pointerType !== "mouse" || event.button !== 0 || !(event.target instanceof Element)) return;

    start = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, offset: scroller.scrollLeft };
    // Keep an ordinary click on the original card, even when the pointer lands on its text.
    event.target.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!start || event.pointerId !== start.pointerId) return;

    const dx = event.clientX - start.x;
    if (!dragged) {
      const dy = event.clientY - start.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < DRAG_THRESHOLD) return;

      dragged = true;
      if (Math.abs(dy) > Math.abs(dx)) {
        start = undefined;
        return;
      }
    }

    scroller.scrollLeft = start.offset - dx;
  }

  function onPointerEnd(event: PointerEvent) {
    if (event.pointerId === start?.pointerId) start = undefined;
  }

  function onClickCapture(event: MouseEvent) {
    // Keyboard and assistive-technology activation has no mouse click count.
    if (!dragged || event.detail === 0) return;
    dragged = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function preventImageDrag(event: DragEvent) {
    event.preventDefault();
  }

  scroller.addEventListener("pointerdown", onPointerDown);
  scroller.addEventListener("pointermove", onPointerMove);
  scroller.addEventListener("pointerup", onPointerEnd);
  scroller.addEventListener("pointercancel", onPointerEnd);
  scroller.addEventListener("dragstart", preventImageDrag);
  scroller.addEventListener("click", onClickCapture, true);
  return () => {
    scroller.removeEventListener("pointerdown", onPointerDown);
    scroller.removeEventListener("pointermove", onPointerMove);
    scroller.removeEventListener("pointerup", onPointerEnd);
    scroller.removeEventListener("pointercancel", onPointerEnd);
    scroller.removeEventListener("dragstart", preventImageDrag);
    scroller.removeEventListener("click", onClickCapture, true);
  };
}
