---
name: verify
description: "Polish, verify and pressure-test a change before handoff: find every place the pattern occurs, script every path in a real browser, compare steps side by side, and report what works, what's broken and what wasn't tested. Use for 'check every case', 'polish everything', or before presenting any multi-step change."
---

# Verify before you show

Use this before [present](../present/SKILL.md). For a small tweak, check the changed screen and every other place the same pattern occurs. For end-to-end work, use the table from [flow](../flow/SKILL.md).

## 1. Find every affected occurrence

- Trace the shared component, state and styling through every caller, route, variant and version. Search by component name, data condition and visible label, so copies built from different parts are checked too.
- Build a path list from the real conditions and routes: each affected version's true entry, its success path and every reachable outcome the change touches. Record impossible combinations, with the reason.
- Check edited values, Back and return, cancel, save and return, reload, disabled and loading states, empty and error states, and the final review or submit.

## 2. Pressure-test the behavior

- Start with a plausible person and goal. Ask why this appears now, for whom, and what changes when the input or role is different. Treat ordering and defaults as decisions that need a reason.
- Check what the product can know at that step. Before the person has picked the thing they're working on, show only what's true for anything.
- Follow state past the click: answers that hide or show others, changed answers that break later choices, approvals, handoffs, counts, labels, and what the person sees on return.
- **Never show a total an answer can change.** If one answer can add ten questions, "31 of 34" will be wrong, and people count. Say what was done, give an upper bound ("Up to 7 more questions may come up"), or add a "+" where a section can grow.
- Write down the questions a stakeholder will ask (what triggers this, who acts next, what if the data is missing, why it's worth it) with a short answer and a way to show it. A question with no evidence becomes an open decision for the person.

## 3. Run every case, then look at every step

Check by script whatever a script can check. Use your eyes for what it can't: whether the steps look like one flow.

- **List the cases from the decision, not from the code.** One row per question, field or step the change reaches, one column per thing a person can do there. Write what should happen from the decision or the call, or the test only proves the code does what it does.
- **Script them in a real browser.**
  - Work in a scratch folder outside every repo, such as `/tmp/<run>/`, and run `npm i playwright` there. If Playwright's own Chromium isn't installed, launch the Chrome already on the computer with `chromium.launch({ channel: "chrome" })`, as [present's appshot.mjs](../present/scripts/appshot.mjs) does.
  - Start each case in a fresh browser page, because many prototypes keep answers in session storage.
  - Find controls by their label, not by CSS.
  - Log one line per check ("favorites tile: 1", "question counter shown: 0") and collect console errors.
  - A case the script couldn't run is "not tested", never a pass.
- **Walk each version from its real start to its end in one script.** For a conversational flow, loop until the end: answer what's asked, pick a candidate when one is offered, skip a reason when one is asked, else approve.
- **Deep links can fake a state.** A step reached by link can look skipped or unvisited. Check any per-step state on the real route too.
- **Before you call something a regression, measure it on the main branch.** Swap in main's version of the file, measure, and swap yours back. If it was already broken, report it as already there, not as yours.
- **When a layout changes on one step, capture every step in the flow and put them side by side.** Compare where the title, buttons, cards and spacing sit. Searching the code can't find this, because steps that should match can be built from different parts.

**Show the result at a glance** in one frame on the canvas:

1. One line: how many cases work, how many are broken, how many weren't tested.
2. The steps side by side, with each difference marked on the spot.
3. A grid of the cases: questions down, actions across, each cell Works, Broken, Not tested or Doesn't apply. Broken rows first, each with its screenshot.

## 4. Look at the rendered screens

- Measure shared edges, text baselines, icon and title alignment, padding, gaps, table columns and dividers. Check long data, scrolling and narrow widths.
- When something is added to a start page, check that the main action still shows without scrolling at common laptop sizes (1440 × 780 and 1280 × 720).
- Give every line a job: a divider that doesn't help a reader goes.
- Compare the live app with the captures, so a capture glitch gets fixed in the capture and a real bug gets fixed in the app.

## 5. Check the way in, and report

- Start from the real cover or entry screen and click through to the change in every version. A deep link alone leaves the entry unverified.
- Retake the cover and the screens the change touched.
- Record which build you verified, and what's still unchecked. A passing build is evidence of a different thing than a live walkthrough.
