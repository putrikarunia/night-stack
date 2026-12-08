---
name: round
description: "Run a round of work from one review call to the next: gather every piece of feedback into one list with who asked, build the changes, and keep a log the next round starts from. Use after a review or client call, at the start of a day, or when the person asks what's next."
---

# A round, from one review to the next

A lot of design work runs in rounds: a review call, a few days of changes, then the next review. The person may have zoned out in the call, or come back after a week. After a round they must be able to answer, in 10 minutes and without asking you: what's the goal, where are we, what did the call ask, what changed and where, what does each person need from me, and what do I say next time.

Every round has three outputs:

1. **The round log**, a file in the project such as `rounds/<workstream>.md`. It holds the goal, the timeline, every item from the call and what happened to it. The next round starts from it. Use [round-log.md](round-log.md).
2. **The map** on the canvas: what changed, pinned to the spot, built with [present](../present/SKILL.md).
3. **A short chat reply** with the links.

## 1. Every source, one list

Feedback rarely arrives in one place. Pull all of it into one list before you build anything:

- **The meeting notes and the full transcript.** Read the transcript, not just the summary. Summaries drop agreed rules, small fixes and who said what.
- **Screenshots of what was shared on screen.** When someone screen-shares a written review, the screenshots keep its exact words, which the transcript loses. Most meeting-notes tools keep them as attachments.
- **The person's private notes on the call.** A line like "I don't get this part" marks the item they'll need explained in plain words.
- **Lists teammates paste into the chat:** someone's typed notes, someone else's comments from the meeting chat. When a list and the transcript disagree on who said what, go by the transcript.
- **Other chats on the same work,** including notes the person sent while an agent was working.
- **The code:** the branch, the PR, what's merged, and whether the app runs.

Give every item one row, as fine-grained as one change, with **who asked**. Keep the person's own ideas as rows too, marked as theirs.

Why: a change nobody can trace back to who asked for it can't be defended in the next review, and an item that only lived in one source gets lost.

## 2. Write the round log

Paraphrase what people said. Never quote the transcript unless asked. Write it for someone who wasn't on the call:

- **The goal**, in the client's words, and the timeline with dates.
- **Where we are**: one line per round so far, ending with today.
- **Who needs what from the person**: the deliverable, when it's due and where to send it.
- **Every item from the call**: what came up, who raised it, what was decided, its status (Done, Open, Waiting on you, Not ours) and where it is on the map. Include what was agreed, other people's work and logistics.
- **Versions**: when there's more than one version of the flow, which version each change went into and what each didn't get.
- **Open questions**, each with who answers it.
- **Next touchpoint**: what happens, who's there, what the person presents, and why each change helps, in the client's terms.

## 3. Build

Say back what you understood first: which version each change goes into, the branch and PR, and the state of the design system. Split the items into fixes (the call said what to change) and open design (the call named a problem). Study the open ones first with [flow](../flow/SKILL.md), then build through every item and tick it in the log as you go. Run [verify](../verify/SKILL.md) before handing off.

**Every version gets the fix.** When feedback lands on one version of a flow, apply it to every version it touches, unless a version is a reference that stays as it is. Note who reviewed which version: reviewers sometimes open the wrong link, and their feedback still applies. When one version takes a pattern from another, mark it with the source version's name everywhere you show it ("From the stepped version").

Why: versions that drift apart get reviewed as different products, and the next call spends its time on fixes the other version already has.

## 4. Lay out the map

Build the "what changed" map with [present](../present/SKILL.md): one section per screen, each note linked to its spot, who asked on every change, and a table of every item from the call. Keep the text short: every line on the map is a label of a few words. The detail lives in the round log.

## 5. Reply

About 10 lines: the map link, one link per version, the PR, the top items for next time, and what you didn't check. Point to the map rather than retelling it.

## 6. Close the round

Update the round log: statuses, the new "Where we are" line, and what carries over. The next round starts there.
