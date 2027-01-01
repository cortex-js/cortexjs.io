import React, { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";

const defaults = { width: 65, height: 60 };
const minShare = 25;
const maxShare = 75;

export default function WorkbenchPanes({ editorRef, children }) {
  const [stacked, setStacked] = useState(false);
  const [shares, setShares] = useState(defaults);
  const grabOffset = useRef(0);
  const axis = stacked ? "height" : "width";
  const value = shares[axis];

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 760px)");
    const sync = () => setStacked(narrow.matches);
    sync();
    narrow.addEventListener("change", sync);
    return () => narrow.removeEventListener("change", sync);
  }, []);

  function resize(percent) {
    const next = Math.max(minShare, Math.min(maxShare, Math.round(percent)));
    setShares((current) =>
      current[axis] === next ? current : { ...current, [axis]: next },
    );
  }

  function startDrag(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    const handle = event.currentTarget;
    const bounds = handle.getBoundingClientRect();
    grabOffset.current = stacked ? event.clientY - bounds.top : event.clientX - bounds.left;
    handle.setPointerCapture(event.pointerId);
  }

  function drag(event) {
    const handle = event.currentTarget;
    if (!event.isPrimary || !handle.hasPointerCapture(event.pointerId)) return;
    const panes = handle.parentElement.getBoundingClientRect();
    const space = panes[axis] - handle.getBoundingClientRect()[axis];
    const position = stacked ? event.clientY - panes.top : event.clientX - panes.left;
    if (space > 0) resize(((position - grabOffset.current) / space) * 100);
  }

  function handleKey(event) {
    const decrease = stacked ? "ArrowUp" : "ArrowLeft";
    const increase = stacked ? "ArrowDown" : "ArrowRight";
    const target = {
      [decrease]: value - 5,
      [increase]: value + 5,
      Home: minShare,
      End: maxShare,
      Enter: defaults[axis],
    }[event.key];
    if (typeof target !== "number") return;
    event.preventDefault();
    resize(target);
  }

  return (
    <div className={styles.panes}
      style={{ "--source-width": shares.width, "--source-height": shares.height }}>
      <section id="playground-source" className={styles.source} aria-labelledby="source-heading">
        <div className={styles.paneHeader}>
          <h2 id="source-heading">Epsil source</h2>
        </div>
        <div className={styles.editor} ref={editorRef} />
      </section>
      <div
        className={styles.divider}
        role="separator"
        tabIndex={0}
        aria-labelledby="source-heading"
        aria-controls="playground-source"
        aria-orientation={stacked ? "horizontal" : "vertical"}
        aria-valuemin={minShare}
        aria-valuemax={maxShare}
        aria-valuenow={value}
        aria-valuetext={`${value}% of the workspace for source`}
        title="Drag or use the arrow keys to resize. Double-click or press Enter to restore the split."
        onPointerDown={startDrag}
        onPointerMove={drag}
        onDoubleClick={() => resize(defaults[axis])}
        onKeyDown={handleKey}
      />
      {children}
    </div>
  );
}
