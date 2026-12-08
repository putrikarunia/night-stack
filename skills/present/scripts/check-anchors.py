"""Check NoteLinks anchors against AppShot text runs before you write them on the canvas.

    python3 check-anchors.py <appshots folder> anchors.json

anchors.json maps each screen id to the screen texts its notes point at:

    {"vendors-start": ["Add vendor", "Remind*", "Overdue@2"]}

The rules match NoteLinks: plain text matches a whole run, a trailing * matches the start of
a run, and @N takes the Nth match. Fix every line printed MISS before you place the notes.
"""
import json
import re
import sys


def runs(folder, shot_id):
    """The text runs of one screen, from the .ts file appshot.mjs wrote."""
    source = open(f"{folder}/{shot_id}.ts").read()
    data = json.loads(source[source.index("{") : source.rindex("}") + 1])
    return [r[8].strip() for r in data["t"]]


folder, anchors_file = sys.argv[1], sys.argv[2]
missing = 0
for shot_id, anchors in json.load(open(anchors_file)).items():
    texts = runs(folder, shot_id)
    for anchor in anchors:
        nth, text = 1, anchor
        m = re.search(r"@(\d+)$", text)
        if m:
            nth, text = int(m.group(1)), text[: m.start()]
        prefix = text.endswith("*")
        text = text[:-1].strip() if prefix else text
        hits = [t for t in texts if (t.startswith(text) if prefix else t == text)]
        ok = len(hits) >= nth
        missing += not ok
        print("OK  " if ok else "MISS", shot_id, anchor, f"({len(hits)} matches)")
sys.exit(1 if missing else 0)
