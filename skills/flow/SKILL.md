---
name: flow
description: "Run a change end to end across a whole user flow: trace every step and case to where it came from, design before code, build, verify every path and present. Use for 'do it end to end', 'run the whole flow', 'check all paths', or a change that spans several steps or versions."
---

# Run the whole flow

Use this when a change spans a flow, or a pattern repeats across one. Use [round](../round/SKILL.md) for the call that started it, [verify](../verify/SKILL.md) before handoff and [present](../present/SKILL.md) at the end.

## 1. Start from a clean place

- If the current branch has someone's uncommitted work that isn't this job, leave it alone. Make a git worktree off the main branch on a new branch (`git worktree add .worktrees/<name> -b <branch> origin/main`), install its dependencies there and run its own dev server on a free port. A symlinked `node_modules` can break some bundlers: install for real.
- Check which folder a running port serves before you trust what it shows (`lsof -p <pid> | grep cwd`). Another worktree's server may already sit on the port you expected.

Why: building on top of someone's half-done branch mixes two jobs into one PR, and a server from the wrong folder makes every fix look missing.

## 2. Establish the baseline

- Say which versions and entry points are in scope, what success looks like, and the branch and design-system state. Quote the person's decisions exactly.
- Read the sources for the change: the call (with [round](../round/SKILL.md)), the chats, the current code. Walk each named reference from its real start. When there are several versions of the same flow (a reference design, a conversational version, a stepped version), line up the same user job across them, even when the steps have different names.
- Find out why things are the way they are: `git log --follow`, `git blame`, `git log -S`, and the PR discussions. A diff proves what changed, and a commit message or PR thread says why. Label anything you infer as inferred.
- **Before you add a rule, search the design system for it.** It may already exist, and the work just broke it.

## 3. Trace every step

Keep a working table, one row per step and per materially different outcome:

| Step and scenario | What the user is trying to do | Entry, trigger and next state | What each version does | Chosen behavior and why | Versions and surfaces affected | Verified result |
| --- | --- | --- | --- | --- | --- | --- |

- For each step, ask who knows the answer, when they'd have it, what they can act on, and what they see later.
- For a step that's moved, merged, new or dropped, name the reason and the outcome the user still needs.
- Keep assumptions visible so the person can challenge them. Keep made-up prototype data marked as sample data.

## 4. Design before code

- **Size it by what's open.** A call that named a new problem, a new moment in the flow or a new person is new work: research, study, then build. A choice is settled only by a decision you can cite, or a pattern already used for the same job.
- **Research** our own screens first, then how other products solve the same job, with real screenshots.
- **Study** the options on the canvas before any code. Working alone doesn't skip this: pick the strongest and keep going.

## 5. Build, verify, hand off

1. Build through the real entry points, in every version in scope, with the system's components. Apply each pattern everywhere it occurs.
2. Update any cover, intro or onboarding copy the change affects, and retake any cover picture that shows something you removed.
3. Commit, push and open a PR so there's a shareable preview. Flag any shared-component change for its owner in the PR.
4. Run [verify](../verify/SKILL.md) with the full table. Fix and replay what failed.
5. Finish with [present](../present/SKILL.md): the "what changed" map for the person, and the comparison deck when they'll present it to others.

Explain any name from a call, a field or an outside service in a few plain words the first time it shows up. Look up a name you don't know before you put it in the product.

Why: a reader who meets an unexplained name stops understanding the whole section, not just the name.
