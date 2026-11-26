# night-stack

Put your agent in night mode: skills that make it work like me.

Whether you're working right next to it or it's been running all night, your agent shows you what it did instead of sending a wall of text. These are the skills I use every day in [Lunagraph](https://lunagraph.com), where my agent and I design and build on one canvas.

By Putri Karunia ([@putrikarunian](https://x.com/putrikarunian)), founder of [@lunagraphHQ](https://x.com/lunagraphHQ).

## Install

**1. Get Lunagraph.** Download it from [lunagraph.com/download](https://lunagraph.com/download) and open it. Its chat runs on the agent you already pay for: Claude Code, Codex, Cursor or OpenCode.

**2. Add the skills.** In your terminal, run:

```
npx skills add putrikarunia/night-stack -g
```

When it asks which agents, pick the one you use in Lunagraph. `-g` adds the skills for every project.

**3. Turn it on.** Open a project in Lunagraph, start a chat and say "night mode on".

## Skills

### night-mode

Say "night mode on", and your agent works the way I do until you say "night mode off":

- Answers with a shape go on the canvas, not in a wall of text.
- When a direction isn't right after a round or two, it lays out three to five side by side.
- It never edits a version you liked. It copies it and changes the copy.
- It looks at every frame before showing it.
- Plain words, and the person first.
- When it works on its own, it keeps going, then hands off with one map: what changed, what to review and what's still open.

### show-dont-tell

When the answer has a shape, your agent shows the shape. Short answers stay in chat. Everything else goes on the canvas, picked by what the answer is:

| Data → a chart you can explore | Comparison → side by side, with lines |
| --- | --- |
| ![Data](skills/show-dont-tell/references/data.png) | ![Comparison](skills/show-dont-tell/references/comparison.png) |
| **Handoff → notes pinned to the spot** | **Flow → steps in a row, versions in rows** |
| ![Handoff](skills/show-dont-tell/references/handoff.png) | ![Flow](skills/show-dont-tell/references/flow.png) |
| **Structure → a diagram** | **Options → directions side by side** |
| ![Structure](skills/show-dont-tell/references/structure.png) | ![Options](skills/show-dont-tell/references/options.png) |

More skills are on the way.

## License

MIT
