import { Fragment, useEffect, useRef } from "react";

/**
 * Stacks sections like sheets of paper: each one pins once it has been read to
 * its end, and the next slides up over it. Scrolling itself stays native.
 *
 * Ids sit on zero-height anchors because a pinned sheet no longer marks its own
 * place on the page, so in-page links could not scroll back to it.
 */
export default function SheetStack({ sheets }) {
  const stackRef = useRef(null);

  useEffect(() => {
    const elements = [...stackRef.current.querySelectorAll(":scope > .sheet")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    // The covered sheet eases back slightly as the next one lands on it.
    const update = () => {
      frame = 0;
      const rects = elements.map((element) => element.getBoundingClientRect());
      elements.forEach((element, index) => {
        const next = rects[index + 1];
        if (!next) return;
        const { bottom, height } = rects[index];
        const visible = Math.min(height, window.innerHeight);
        const covered = Math.min(Math.max((bottom - next.top) / visible, 0), 1);
        const content = element.firstElementChild;
        const isActive = covered > 0 && !reducedMotion.matches;
        content.style.transform = isActive ? `scale(${1 - covered * 0.05})` : "";
        content.style.opacity = isActive ? 1 - covered * 0.6 : "";
      });
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    // CSS pins a sheet by its bottom edge, which needs its height.
    const resizeObserver = new ResizeObserver(() => {
      elements.forEach((element) =>
        element.style.setProperty("--sheet-height", `${element.offsetHeight}px`),
      );
      requestUpdate();
    });
    elements.forEach((element) => resizeObserver.observe(element));

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  // The sections do not exist yet when the browser first looks for a #link.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return undefined;
    // Two frames on, sheet and project heights have settled.
    let frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Tabbing backwards can land on a control hidden under a later sheet.
  const uncoverFocused = (event) => {
    const { target } = event;
    const sheet = target.closest(".sheet");
    const nextSheet = sheet?.nextElementSibling?.nextElementSibling;
    if (!nextSheet || !target.matches(":focus-visible")) return;

    const rect = target.getBoundingClientRect();
    if (nextSheet.getBoundingClientRect().top >= rect.bottom) return;

    const anchorTop = sheet.previousElementSibling.getBoundingClientRect().top;
    const offsetInSheet = rect.top - sheet.getBoundingClientRect().top;
    window.scrollBy(0, anchorTop + offsetInSheet - window.innerHeight / 3);
  };

  return (
    <main id="main" ref={stackRef} onFocus={uncoverFocused}>
      {sheets.map(({ id, content }) => (
        <Fragment key={id}>
          <div id={id} />
          <div className="sheet">
            <div className="sheet-content">{content}</div>
          </div>
        </Fragment>
      ))}
    </main>
  );
}
