import { useEffect, useRef } from "react";

/**
 * Drives a pile of sticky `.pile-item`s inside the returned ref. CSS does the
 * pinning; this supplies the heights it needs and eases covered items back.
 * Pass a `key` that changes whenever the set of items does.
 */
export function usePile(key) {
  const pileRef = useRef(null);

  useEffect(() => {
    const pile = pileRef.current;
    const items = [...pile.querySelectorAll(":scope > .pile-item")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const rects = items.map((item) => item.getBoundingClientRect());
      const covered = rects.map((rect, index) => {
        const next = rects[index + 1];
        if (!next || reducedMotion.matches) return 0;
        const visible = Math.min(rect.height, window.innerHeight);
        return Math.min(Math.max((rect.bottom - next.top) / visible, 0), 1);
      });

      // Walk back from the top of the pile so deeper items end up smaller.
      let depth = 0;
      for (let index = items.length - 1; index >= 0; index -= 1) {
        depth += covered[index];
        const panel = items[index].firstElementChild;
        panel.style.transform = depth ? `scale(${1 - depth * 0.035})` : "";
        panel.firstElementChild.style.opacity = covered[index]
          ? 1 - covered[index] * 0.7
          : "";
      }
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(() => {
      const tallest = Math.max(
        ...items.map(({ firstElementChild: panel }) => {
          const borders = panel.offsetHeight - panel.clientHeight;
          return panel.firstElementChild.offsetHeight + borders;
        }),
      );
      pile.style.setProperty("--pile-height", `${tallest}px`);
      items.forEach((item) =>
        item.style.setProperty("--item-height", `${item.offsetHeight}px`),
      );
      requestUpdate();
    });
    items.forEach((item) => {
      observer.observe(item);
      observer.observe(item.firstElementChild.firstElementChild);
    });

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [key]);

  return pileRef;
}

/** Scrolls back to an item when keyboard focus lands on it under the pile. */
export function uncoverPileItem(event) {
  const { target, currentTarget: pile } = event;
  const item = target.closest(".pile-item");
  if (!item || !target.matches(":focus-visible")) return;

  const rect = target.getBoundingClientRect();
  const hit = document.elementFromPoint(
    rect.left + rect.width / 2,
    rect.top + rect.height / 2,
  );
  // Nothing there means it is off screen, which the browser scrolls to itself.
  if (!hit || item.contains(hit)) return;
  event.stopPropagation();

  // Pinned boxes report their stuck position, so rebuild the natural one.
  const sheet = pile.closest(".sheet");
  let top =
    sheet.previousElementSibling.getBoundingClientRect().top +
    pile.getBoundingClientRect().top -
    sheet.getBoundingClientRect().top;
  for (const other of pile.children) {
    top += parseFloat(getComputedStyle(other).marginTop);
    if (other === item) break;
    top += other.offsetHeight;
  }

  // Land with the item just pinned; go further only if it outgrows the screen.
  const pin = Math.max(parseFloat(getComputedStyle(item).top) || 0, 0);
  const offsetInItem = rect.top - item.getBoundingClientRect().top;
  const excess = Math.max(item.offsetHeight - window.innerHeight, 0);
  const extra = Math.min(
    Math.max(offsetInItem - window.innerHeight * 0.7, 0),
    excess,
  );
  window.scrollBy(0, top - pin + extra);
}
