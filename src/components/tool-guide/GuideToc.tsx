"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./GuideToc.module.css";

type Group = { title: string; links: string[][] };
type Position = { left: number; top: number; width: number };

export function GuideToc({ groups, label = "説明書の目次" }: { groups: Group[]; label?: string }) {
  const slot = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [position, setPosition] = useState<Position | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!slot.current || window.innerWidth <= 900) {
        setPosition(null);
        return;
      }
      const rect = slot.current.getBoundingClientRect();
      const next = { left: rect.left, top: Math.max(20, rect.top), width: rect.width };
      setPosition(previous => previous?.left === next.left && previous.top === next.top && previous.width === next.width ? previous : next);
      dialog.current?.close();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);


  return <aside ref={slot} className={styles.slot}>
    <nav className={styles.desktop} aria-label={label} style={position ? { position: "fixed", ...position, maxHeight: `calc(100dvh - ${position.top + 20}px)` } : undefined}>
      <p className={styles.heading}>CONTENTS <span>目次</span></p>
      <TocLinks groups={groups} />
    </nav>
    <button type="button" className={styles.trigger} onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" aria-controls="guide-toc-dialog">☰ 目次</button>
    <dialog id="guide-toc-dialog" ref={dialog} className={styles.dialog} aria-labelledby="guide-toc-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.dialogHeader}><h2 id="guide-toc-title">目次</h2><button type="button" onClick={() => dialog.current?.close()} aria-label="目次を閉じる" autoFocus>閉じる ×</button></div>
      <nav aria-label={label}><TocLinks groups={groups} onNavigate={() => dialog.current?.close()} /></nav>
    </dialog>
  </aside>;
}

function TocLinks({ groups, onNavigate }: { groups: Group[]; onNavigate?: () => void }) {
  return <ol>{groups.map(group =>
    <li key={group.title}><p className={styles.groupTitle}>{group.title}</p><ol>{group.links.map(([id, label]) =>
      <li key={id}><a href={`#${id}`} onClick={onNavigate}>{label}</a></li>
    )}</ol></li>
  )}</ol>;
}
