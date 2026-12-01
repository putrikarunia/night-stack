"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Links each note to the exact spot it describes on a screen: the note's title gets a
// highlight box, a solid curve sweeps across the gutter, and a thin dashed lead runs inside
// the screen to an outline on the spot.
// The lead looks for a clear lane: it runs along the nearest height where no text sits between
// the screen's edge and the spot, then turns into the spot, so it never strikes through a row.
//
// Place it as the last child of a row whose children are:
//   [0] the notes column -> each child is one note
//   [1] the screen       -> an AppShot, a canvas snapshot, or a box around one
// `links` is a list separated by ";". Each entry is "Note text => Screen text".
// Start an entry with "?" for an open question: it draws dashed, in questionColor.
// Note text matches the note's title; Screen text matches a whole text run on the screen.
// End either side with "*" to match the start of a run, and with "@2" to take the second match.
//
// With `from`, the row has three columns: [0] what was asked (one item per child),
// [1] the notes, [2] the screen. `from` lists "Asked text => Note text" pairs, and each draws a
// curve from the request to the note that answers it, so a reader can follow a request
// from the meeting to the change to its spot on the screen.

interface NoteLinksProps {
  links?: string;
  /** "Asked text => Note text" pairs separated by ";", for a row with a requests column first */
  from?: string;
  /** The color of the request-to-note curves */
  fromColor?: string;
  color?: string;
  questionColor?: string;
  /**
   * Heavier lines, dots and spot outlines, for colors softer than a bright blue. Use it when the
   * note titles carry their own solid pill, so no outline is drawn around them.
   */
  strong?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

type Box = { x: number; y: number; w: number; h: number };
type Link = {
  question: boolean;
  title: Box;
  target: Box;
  notesEdge: number;
  screenEdge: number;
  laneY: number;
};
type FromLink = { call: Box; title: Box; callEdge: number; notesStart: number };

function findText(root: Element | null | undefined, wanted: string): Element | null {
  if (!root) return null;
  // "Text@2" picks the second visible match, for text that repeats on a screen
  const nthMatch = wanted.match(/@(\d+)$/);
  let skip = nthMatch ? Number(nthMatch[1]) - 1 : 0;
  if (nthMatch) wanted = wanted.slice(0, -nthMatch[0].length);
  const prefix = wanted.endsWith("*");
  const target = (prefix ? wanted.slice(0, -1) : wanted).trim();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const text = (node.textContent || "").replace(/\s+/g, " ").trim();
    if (text && (prefix ? text.startsWith(target) : text === target)) {
      const el = node.parentElement;
      const r = el?.getBoundingClientRect();
      if (el && r && r.width > 0 && r.height > 0) {
        if (skip === 0) return el;
        skip--;
      }
    }
    node = walker.nextNode();
  }
  return null;
}

/** The tight boxes of every visible run of text under root, for finding clear lanes */
function textRects(root: Element): DOMRect[] {
  const rects: DOMRect[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let node = walker.nextNode();
  while (node) {
    if ((node.textContent || "").trim()) {
      range.selectNodeContents(node);
      for (const r of Array.from(range.getClientRects())) {
        if (r.width > 0 && r.height > 0) rects.push(r);
      }
    }
    node = walker.nextNode();
  }
  return rects;
}

export function NoteLinks({
  links = "",
  from = "",
  fromColor = "#7b7b8c",
  color = "#2563EB",
  questionColor = "#DC2626",
  strong = false,
  className,
  style,
}: NoteLinksProps) {
  const line = strong ? 3 : 2;
  const edge = strong ? 2.5 : 1.5;
  const dot = strong ? 6 : 4.5;
  const spotFill = strong ? 0.16 : 0.12;
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [drawn, setDrawn] = useState<Link[]>([]);
  const [drawnFrom, setDrawnFrom] = useState<FromLink[]>([]);
  const [notFound, setNotFound] = useState<string[]>([]);

  // Measured before the first paint, so a capture of the frame always includes the lines
  useLayoutEffect(() => {
    const el = ref.current;
    // The canvas can wrap an instance, so climb to the row that holds the notes, the screen and this overlay.
    let row = el?.parentElement ?? null;
    while (row && row.children.length < 3) row = row.parentElement;
    if (!el || !row) return;

    const measure = () => {
      const rowRect = row.getBoundingClientRect();
      const origin = el.getBoundingClientRect();
      const scale = row.offsetWidth ? rowRect.width / row.offsetWidth : 1;
      const toLocal = (r: DOMRect): Box => ({
        x: (r.left - origin.left) / scale,
        y: (r.top - origin.top) / scale,
        w: r.width / scale,
        h: r.height / scale,
      });
      const hasCall = from.trim().length > 0;
      const call = hasCall ? row.children[0] : null;
      const notes = row.children[hasCall ? 1 : 0];
      const screen = row.children[hasCall ? 2 : 1];
      if (!notes || !screen) return;
      const notesBox = toLocal(notes.getBoundingClientRect());
      const screenBox = toLocal(screen.getBoundingClientRect());
      const blockers = textRects(screen).map(toLocal);

      const next: Link[] = [];
      const lost: string[] = [];
      for (const raw of links.split(";")) {
        let entry = raw.trim();
        if (!entry) continue;
        const question = entry.startsWith("?");
        if (question) entry = entry.slice(1);
        const [noteText, screenText] = entry.split("=>").map((s) => s.trim());
        const title = findText(notes, noteText);
        const target = findText(screen, screenText);
        if (!title) lost.push(noteText);
        if (!target) lost.push(screenText);
        if (!title || !target) continue;
        const t = toLocal(target.getBoundingClientRect());

        // The nearest height, out to 160px above or below the spot, where a line from the
        // screen's edge to just inside the spot crosses no text other than the spot's own.
        const own = (b: Box) => b.x >= t.x - 2 && b.x + b.w <= t.x + t.w + 2 && b.y >= t.y - 2 && b.y + b.h <= t.y + t.h + 2;
        const x1 = screenBox.x;
        const x2 = t.x + Math.min(18, t.w / 2);
        // The lead runs along y, then drops at x2 onto the spot's top or bottom: both legs must miss text
        const clear = (y: number) =>
          blockers.every((b) => {
            if (own(b)) return true;
            const acrossRow = !(b.x > x2 || b.x + b.w < x1 || y < b.y - 4 || y > b.y + b.h + 4);
            const top = Math.min(y, t.y);
            const bottom = Math.max(y, t.y + t.h);
            const acrossDrop = !(x2 < b.x - 3 || x2 > b.x + b.w + 3 || bottom < b.y || top > b.y + b.h);
            return !acrossRow && !acrossDrop;
          });
        const center = t.y + t.h / 2;
        let laneY = center;
        for (let d = 0; d <= 160; d += 2) {
          if (clear(center - d)) { laneY = center - d; break; }
          if (clear(center + d)) { laneY = center + d; break; }
        }
        next.push({ question, title: toLocal(title.getBoundingClientRect()), target: t, notesEdge: notesBox.x + notesBox.w, screenEdge: x1, laneY });
      }
      const nextFrom: FromLink[] = [];
      if (call) {
        const callBox = toLocal(call.getBoundingClientRect());
        for (const raw of from.split(";")) {
          const entry = raw.trim();
          if (!entry) continue;
          const [callText, noteText] = entry.split("=>").map((s) => s.trim());
          const item = findText(call, callText);
          const title = findText(notes, noteText);
          if (!item) lost.push(callText);
          if (!title) lost.push(noteText);
          if (!item || !title) continue;
          nextFrom.push({
            call: toLocal(item.getBoundingClientRect()),
            title: toLocal(title.getBoundingClientRect()),
            callEdge: callBox.x + callBox.w,
            notesStart: notesBox.x,
          });
        }
      }
      setSize({ w: row.offsetWidth, h: row.offsetHeight });
      setDrawn(next);
      setDrawnFrom(nextFrom);
      setNotFound(lost);
    };

    measure();
    const timers = [300, 1000, 2500, 5000].map((t) => window.setTimeout(measure, t));
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => {
      timers.forEach(window.clearTimeout);
      observer.disconnect();
    };
  }, [links, from]);

  const pad = 5;
  const box = (b: Box, c: string, dash: string | undefined, fill: number, key: string) => (
    <rect
      key={key}
      x={b.x - pad}
      y={b.y - pad}
      width={b.w + pad * 2}
      height={b.h + pad * 2}
      rx={5}
      fill={c}
      fillOpacity={fill}
      stroke={c}
      strokeWidth={edge}
      strokeDasharray={dash}
    />
  );

  return (
    // Above the screen's own stacking (captured sidebars and headers carry z-index 10 to 50)
    <div ref={ref} className={className} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 100, ...style }}>
      <svg width={size.w} height={size.h} style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }} fill="none">
        {drawnFrom.map((f, i) => {
          // From the request's first line to the note title's middle
          const y1 = f.call.y + Math.min(f.call.h / 2, 14);
          const y2 = f.title.y + f.title.h / 2;
          const mid = (f.callEdge + f.notesStart) / 2;
          return (
            <g key={`from-${i}`}>
              <path d={`M${f.call.x + f.call.w + 6} ${y1} H${f.callEdge}`} stroke={fromColor} strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="3 4" />
              <path d={`M${f.callEdge} ${y1} C${mid} ${y1} ${mid} ${y2} ${f.notesStart} ${y2}`} stroke={fromColor} strokeWidth={edge} />
              {f.title.x - 6 > f.notesStart ? (
                <path d={`M${f.notesStart} ${y2} H${f.title.x - 6}`} stroke={fromColor} strokeWidth={edge} />
              ) : null}
              <circle cx={f.callEdge} cy={y1} r={dot - 1} fill={fromColor} />
              <circle cx={f.notesStart} cy={y2} r={dot - 1} fill={fromColor} />
            </g>
          );
        })}
        {drawn.map((d, i) => {
          const c = d.question ? questionColor : color;
          const dash = d.question ? "6 5" : undefined;
          const t = d.target;
          const ty = t.y + t.h / 2;
          const y1 = d.title.y + d.title.h / 2;
          const titleRight = d.title.x + d.title.w + pad;
          const mid = (d.notesEdge + d.screenEdge) / 2;

          // Inside the screen: along the lane, then into the spot. On the spot's own height the lead
          // ends at its left side; otherwise it turns a rounded corner and drops onto its top or bottom.
          const ly = d.laneY;
          let lead: string;
          if (Math.abs(ly - ty) < 1) {
            lead = `M${d.screenEdge} ${ly} H${t.x - pad}`;
          } else {
            const above = ly < ty;
            const cx = t.x + Math.min(18, t.w / 2);
            const r = Math.min(10, Math.abs(ly - ty) / 2);
            const edgeY = above ? t.y - pad : t.y + t.h + pad;
            lead = `M${d.screenEdge} ${ly} H${cx - r} Q${cx} ${ly} ${cx} ${ly + (above ? r : -r)} V${edgeY}`;
          }
          return (
            <g key={i}>
              {strong ? null : box(d.title, c, dash, d.question ? 0.06 : 0.1, "title")}
              {titleRight < d.notesEdge ? (
                <path d={`M${titleRight} ${y1} H${d.notesEdge}`} stroke={c} strokeOpacity={strong ? 0.7 : 0.45} strokeWidth={edge} strokeDasharray="3 4" />
              ) : null}
              <path d={`M${d.notesEdge} ${y1} C${mid} ${y1} ${mid} ${ly} ${d.screenEdge} ${ly}`} stroke={c} strokeWidth={line} strokeDasharray={dash} />
              {/* A white halo keeps the lead readable over the screen's tinted surfaces */}
              <path d={lead} stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={edge + 3.5} strokeLinejoin="round" />
              <path d={lead} stroke={c} strokeOpacity={0.9} strokeWidth={edge} strokeDasharray="4 3" strokeLinejoin="round" />
              {box(t, c, dash, d.question ? 0.06 : spotFill, "spot")}
              <circle cx={d.notesEdge} cy={y1} r={dot} fill={c} />
              <circle cx={d.screenEdge} cy={ly} r={dot} fill={c} />
            </g>
          );
        })}
      </svg>
      {notFound.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            padding: "8px 12px",
            background: "#FEF2F2",
            color: "#991B1B",
            fontSize: 13,
            fontFamily: "Inter, system-ui, sans-serif",
            borderRadius: 6,
            maxWidth: 480,
          }}
        >
          Not found: {notFound.join(" · ")}
        </div>
      )}
    </div>
  );
}
