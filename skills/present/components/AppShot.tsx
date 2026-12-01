import * as React from "react";
import { SHOTS } from "./appshots";

// A screenshot of the real app, with each run of its text laid over the picture as invisible text
// in the same place. NoteLinks finds its spots and clear lanes by text, so its lines still land on
// the screenshot, and the map stays light: one picture per screen instead of thousands of layers.
//
// scripts/appshot.mjs writes each screen's data to appshots/<id>.ts:
// [x, y, w, h, fontSize, fontWeight, lineHeight, wraps, text] per text run, in page order.
// Add the new file to appshots/index.ts, then place <AppShot shot="<id>" scale={0.6} /> in a screen box.
export type Shot = { w: number; h: number; src: string; t: (number | string)[][] };

export default function AppShot({ shot, scale = 1, absolute = false }: { shot: string; scale?: number; absolute?: boolean }) {
  const s = SHOTS[shot];
  if (!s) return <div style={{ padding: 24, color: "#991B1B" }}>No screenshot named {shot}</div>;
  return (
    <div
      style={{
        position: absolute ? "absolute" : "relative",
        left: 0,
        top: 0,
        width: s.w * scale,
        height: s.h * scale,
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, width: s.w, height: s.h, transform: scale === 1 ? undefined : `scale(${scale})`, transformOrigin: "0 0" }}>
        <img src={s.src} alt="" style={{ position: "absolute", left: 0, top: 0, width: s.w, height: s.h, display: "block" }} />
        {s.t.map(([x, y, w, h, fs, fw, lh, wraps, text], i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: x as number,
              top: y as number,
              width: w as number,
              height: h as number,
              fontSize: fs as number,
              fontWeight: fw as number,
              lineHeight: `${lh}px`,
              whiteSpace: wraps ? "normal" : "nowrap",
              overflow: "hidden",
              color: "transparent",
            }}
          >
            {text as string}
          </span>
        ))}
      </div>
    </div>
  );
}
