import { useCallback, useLayoutEffect, useRef } from "react";

const top = (element: Element) => element.getClientRects()[0]?.top;

/** Text opening above or before a word would push it away. Hold it, and the page scrolls to keep it still. */
export function useHeldPosition() {
  const held = useRef<{ element: Element; top: number } | null>(null);

  useLayoutEffect(() => {
    if (!held.current) return;
    const { element, top: before } = held.current;
    held.current = null;
    const after = top(element);
    if (after !== undefined && after !== before) window.scrollBy(0, after - before);
  });

  return useCallback((element: Element | null | undefined) => {
    const now = element ? top(element) : undefined;
    if (element && now !== undefined) held.current = { element, top: now };
  }, []);
}
