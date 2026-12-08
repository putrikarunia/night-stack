---
name: present
description: "Present finished work so the person can take it in, and show it to others, in under 10 minutes. Use at the end of any multi-step job (a build, a polish pass, variations, research, a PR), and whenever the person says \"present\", \"present to me\", \"show me\", \"what changed\", \"where's the polish\", \"where are the links\", \"get me up to speed\", \"I need to present this\" or \"start here\". Builds one map on the canvas, picture first, then a short chat reply with full links."
---

# Present

You did the work. Now the person has to understand it, and often show it to their team or a client the next morning. Give them, in under 10 minutes:

1. What it looks like, at a glance.
2. What changed, on the spot it changed.
3. Where each thing is: one full link per version, plus the PR.
4. What to review or decide.
5. How to walk someone else through it.

Pictures carry the presentation. Text labels the pictures. This is [show-dont-tell](../show-dont-tell/SKILL.md)'s handoff, flow and comparison forms, built all the way.

## First, ask: who is it for?

The same work makes two different maps. Pick before you draw.

- **For me: "what changed?"** The person built this with you and knows it. Show only what's new since they last looked, each change pinned to its spot, with what it was before. [Reference](../show-dont-tell/references/handoff.png)
- **For them: "why is it like this?"** Their team or client hasn't seen the work. Show each step as the reference had it, as the alternative had it, and as yours has it, then one line on why. [Reference](../show-dont-tell/references/flow.png)

Why: a "what changed" map means nothing to someone who never saw the old version, and a "why" board buries the one fix the person is looking for.

## The look

Use the show-dont-tell look, never the product's own brand colors:

- **White page.** Neutral greys only: `#F5F5F5` for quiet boxes, `#E5E5E5` for borders, `#888888` and `#555555` for second lines. No pink, cream or warm grey.
- **Blue `#2563EB` means "this changed, look here".** A thin curve with a round dot at each end, ending in a blue outline with a light blue fill on the exact spot. Light blue chips (`#EFF4FF`, text `#1D4ED8`) for links and tags.
- **Red `#DC2626`, dashed, means "open" or "missing".** The same shapes as blue, dashed, with a faint red fill.
- **Type.** A large, light title (weight 200 to 300) that names the question the map answers, a small blue line above it with the product and date, and everything else in a plain sans. Note titles about 22px, their second line 16px grey.
- **Room.** 120px around the map, 160px between sections. Text never touches an edge.
- **Screens** sit in a box with a 1px `#E5E5E5` border, 16px corners and a soft shadow. No colored outline around a whole screen: color only marks spots.

Why: one look everywhere means the reader learns it once. Blue is "look here", red dashed is "you decide", and nothing else competes.

## Build it

### 1. Gather the facts yourself

The person should only have to say "present". Find the facts in this chat, other chats on the same work, the PR and its branch, the code, and meeting notes if they're connected. When the work follows a call, read the transcript, not just the summary: a summary drops agreed rules.

- **Versions:** each one by the name the person uses, with one full link. Use the shareable preview when there is one, localhost only as a fallback. Open every link.
- **What's live:** check that the preview runs the branch you're presenting and that the deploy finished. A preview on old code makes every fix look missing.
- **The PR:** full link, title, state. Changes go in a PR, not straight to the main branch, unless the person says otherwise.
- **What changed:** at most 5 items for a "for me" map, each written as something a person sees, not a code change.
- **Their decisions:** quote them exactly. If you went against one, say so first, and why.
- **To decide:** at most 3 questions, each answerable in one look.
- **Not checked:** what you didn't run or open.

### 2. Make the frame first

Put the empty map on its own canvas (`Present · <topic> · <date>`), at its final width, so the person sees it straight away. Then fill it in.

### 3. Screens: real screenshots, notes as layers

- **App screens are screenshots of the real app.** Use [AppShot](components/AppShot.tsx): a screenshot with each run of its text laid over it as invisible text, so note lines still find their spots. [appshot.mjs](scripts/appshot.mjs) takes the screenshot and writes its text file. Use `canvas_snapshot` (editable layers) only for one screen the person will want to pick apart.
- **Everything else stays editable on the canvas:** titles, notes, tags, tables, the footer. Never flatten them into a picture.
- **One shot per idea.** The moment that shows the difference, not every step.
- **The steps, in order:**
  1. Take each screen with [appshot.mjs](scripts/appshot.mjs). Use a new id prefix each round so older maps keep their shots.
  2. Look at every PNG before you use it. Retake any that missed its moment: a message scrolled away, a fade caught halfway, a squeezed layout.
  3. Copy the PNGs into the project with `project_copy_asset`, and the `.ts` files with `project_copy_file`, so the bytes never pass through the chat.
  4. Add each id to `appshots/index.ts`.
  5. Before you write any note, run [check-anchors.py](scripts/check-anchors.py) on the screen texts your notes will point at, and fix every MISS.

Why: a map built from full layer captures gets too heavy to scroll, screenshot or check. Screenshots keep it light, and the invisible text keeps the lines.

### 4a. "For me": what changed, pinned to the spot

[Reference](../show-dont-tell/references/handoff.png)

1. **Title block.** The small blue line (`PRODUCT · date · from <the review or call>`), the title ("What changed in <flow> · round N"), a link chip to the start, and a legend: blue box "What changed, on the spot it changed", red dashed box "Open question for you".
2. **How to open it.** The click path as chips, every button in order, and the live preview as its own frame beside the map.
3. **One section per screen,** in the order a person clicks through: a blue numbered circle, `Screen → what changed there`, then `where you click · /path` in grey. Under it, one row: the notes column (420 wide), the screen box, and [NoteLinks](components/NoteLinks.tsx) last.
4. **A polish pass shows before and after.** Run the commit from before the polish next to the current one, screenshot the same spot in both, and put them side by side, after on the right with a blue border. One row per fix: the fix in a few words, what it was before, where to find it.
5. **Every item from the call,** as a table: `# · What came up · Asked by · What we did · Version · Where`, with Where naming the map sections. Items that didn't change anything still get a row: liked and kept, not ours, logistics.
6. **Footer.** "To review" (blue outline, at most 3 numbered questions) and "Not checked" (`#F5F5F5`).

**When the feedback covers two versions of a flow,** give each version its own part of the map: a header for A (one version), its sections, then a header for B (the other) with only the places B differs. Say so in B's header.

**Who asked, and from where.** When the feedback came from several people, start each note's grey line with its status, then who asked, then what it was before: `Done · Sam · it said "Schedule payment"`. Under each section, a row of grey chips names everyone who asked, the person's own ideas included. When a change came from the other version, add a light blue chip with its source ("From the stepped version") and start the note with the same words.

Why: the person defends each change in the next review. Who asked and where it came from is the first thing they're asked.

**Notes.** Plain text, no card around it: a title that says what changed for the person, then one grey line. A change reads `Done · what it was before`. A question reads `Open · why it's still open` and draws red and dashed. 3 to 5 notes a screen, ordered top to bottom by where their spot sits, so the lines don't cross.

**Lines.** NoteLinks draws a curve from each note to its spot, routed through a gap so it never strikes through text. Its `links` prop lists `Note text => Screen text` pairs, separated by `;`:

```
<NoteLinks links="Remind sits next to* => Remind; ?Send the first reminder* => Automatic reminder, 3 days past due" />
```

- Text matches a whole run of text. End with `*` to match the start of a run, `@2` for the second match.
- Start an entry with `?` for an open question: red and dashed.
- Anything it can't find shows in a red "Not found" box. Fix the text and look again.

Why: a note the reader has to match to the screen by themselves is a note they skip.

### 4b. "For them": the reference, the alternative, ours, and why

[Reference](../show-dont-tell/references/flow.png)

One section per step, top to bottom, each with:

1. **Three screens side by side:** the reference (the Figma, a competitor, the old version), the alternative it borrows from, and ours. When one has no such step, a dashed grey box the same size says so in plain words: "Not in the Figma: it goes straight to the first question".
2. **Three plain lines under them,** one per screen, each starting with a small grey label: THE FIGMA, THE CONVERSATION, OURS. What each one does, in a sentence.
3. **One "Why" line** in a light blue box with a blue border, spanning all three. Say what we left out and why too: what we chose not to borrow is often the question.
4. **Open questions** in a red dashed box under the Why.

Then a table of every item from the calls, in order, and the footer.

**Update the deck, don't rebuild it.** When the product changes after the deck exists, swap the shots that changed and mark each label "updated <date>". The deck stays the one place the team looks.

Why: a client reads this without you. Three plain lines and a why survive that; note cards with dates and codes don't.

### 5. Name things by what they are

Never "Version 1, 2, 3" or "Option A, B, C". Give each version a short name that says what it is, in the person's own words, and use it everywhere: canvas, layers, chips, the reply, the PR. Numbers are only callout markers, always followed by the name.

### 6. Look before you show

- Screenshot every section and fix what you see: lines that cross, notes that miss their spot, text that touches an edge, a screen that came out blank or scrambled.
- Date every label. "Done today" is wrong tomorrow: write "Done Nov 30".
- After any change to the product, retake the screens it touched, in the same turn. The map follows the code.

Why: the person presents this as it is. Anything you didn't look at is a surprise in front of their client.

### 7. The chat reply, about 10 lines

```
[Map link]

1. <Name that says what it is>: <full URL>
2. <Name that says what it is>: <full URL>
PR: <full URL>

Review:
- <question 1>
- <question 2>

Not checked: <one line>
```

Nothing else. No "Here's what I did", no "I can also…". If they need more, it goes on the map.

## Never build these

- A "Start here" of text columns, with links buried mid-sentence and no pictures.
- 80 full-page captures, so the 3 that matter are lost.
- `localhost:3000/x` in backticks, or three links for the same version.
- A link to a frame you never screenshot.
- Note cards with dates and internal codes for a reader who wasn't in the room.
- "As you said" about something the person didn't say.

## Tooling notes for Lunagraph

- **A live preview inside a frame breaks screenshots of that frame.** Keep each `lunagraph-webview` as its own top-level frame beside the map.
- **Screenshots refuse a frame of about 6000 layers or more.** Screenshot each section in a lighter frame before you move it into the map, or use AppShot so the map stays light.
- **Fade-ins come out blank in captures.** Captures run in a hidden window where JavaScript animations never finish. Give the app a way to show the state at once (a `?demo=` or `?instant=1` flag), or take a screenshot instead.
- **States behind clicks:** link to them. Add `?step=` and demo flags to the prototype rather than clicking through in a capture.
- **NoteLinks measures when it mounts.** After you move a screen into its box, patch the `links` prop (add or remove a trailing space) so it measures again.
- **Captured sidebars escape their box.** Give the screen box `position: relative` and `isolation: isolate`.
- **Section screenshots don't draw NoteLinks lines.** Check the lines on a screenshot of the whole map.
- **Assets have to be copied in.** Screenshots go into the project with `project_copy_asset`, and a file that's already there can't be overwritten: give a new shot a new name.
