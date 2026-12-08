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
- When you reject a direction, it drops it for good.
- It builds effects for real instead of faking them with shortcuts.
- It stays in its own frame when several chats share a canvas, and acts on the work in focus when you say "this".
- It looks at every frame (and key frames of motion) before showing it.
- Plain words, and the person first.
- It explains a name the first time it shows up, and marks anything it made up as sample data.
- When it works on its own, it keeps going, then hands off with one map: what changed, what to review and what's still open.

Say "night-stack" (or "do it end to end") and it runs the whole chain, from a review call to a presented build: **round** → **flow** → build → **verify** → **present**.

### show-dont-tell

When the answer has a shape, your agent shows the shape. Short answers stay in chat. Everything else goes on the canvas, picked by what the answer is:

| Data → a chart you can explore | Comparison → side by side, with lines |
| --- | --- |
| ![Data](skills/show-dont-tell/references/data.png) | ![Comparison](skills/show-dont-tell/references/comparison.png) |
| **Handoff → notes pinned to the spot** | **Flow → steps in a row, versions in rows** |
| ![Handoff](skills/show-dont-tell/references/handoff.png) | ![Flow](skills/show-dont-tell/references/flow.png) |
| **Structure → a diagram** | **Options → directions side by side** |
| ![Structure](skills/show-dont-tell/references/structure.png) | ![Options](skills/show-dont-tell/references/options.png) |

### present

When the work is done, your agent builds one map you can take in, and show to others, in under 10 minutes. It asks who it's for first:

- **For you: what changed.** One section per screen, in the order you'd click through, each note with a line to the exact spot it changed. A polish pass shows before and after, side by side.
- **For your team or client: why it's like this.** Each step as the reference had it, as the alternative had it, and as yours has it, with one plain line on why.

![What changed, pinned to the spot](skills/show-dont-tell/references/handoff.png)

App screens are real screenshots, so the map stays light, and the notes stay editable on the canvas. The reply in chat is a few lines: the map, one link per version, the PR, and what to review.

### round

After a review or client call, your agent gathers every piece of feedback into one list: the transcript, screenshots of what was shared on screen, your private notes, and the lists your teammates paste in. Each item gets who asked for it. It keeps a round log, so the next round starts where this one ended, and every version of the flow gets the fix, not just the one that was reviewed.

### flow

For a change that spans a whole flow: start on a clean branch, trace every step and case to where it came from, check the design system before adding a rule, study the options before any code, then build, verify and present.

### verify

Before anything is shown: find every place the pattern occurs, script every path in a real browser from start to end, check the regressions against the main branch first, and report what works, what's broken and what wasn't tested, at a glance.

More skills are on the way.

## License

MIT
