# Room build brief (shared by every room agent)

Project: `/Users/macbookpro/Documents/Codex/2026-12-12/new-chat/smki-anatomy-v2`, the SMKI "Atrium 17" Three.js hall.
Nine desks hold one room model each: desk 0 = H, desks 1 to 7 = B1 to B7, desk 8 = F. The student reads a
lesson in a side drawer; every paragraph of that lesson will drive one camera shot and one object state.
Your job is to make your room's objects studio-grade and to author those shots inside the model.

## Read first

- `design/prompts/B51.md`: the item prompt template and the level of detail expected. Follow its 11 headings.
- `studio/rooms/b4.py` and `studio/rooms/b7.py`: the two finished studio-grade builders. Copy their approach
  (procedural geometry through `studio/lib/smki.py`, generated texture atlases, `K.register`, `K.export`).
- `studio/lib/smki.py`: shared helpers. Do NOT edit it; other agents use it at the same time. Put any new helper
  in your own room module.
- `../SMKI_V2_Brief/SMKI_V2.plan.json` (`assets`): ids, engine (GLB clip or RT runtime), clip name, behaviour.
  `node qa/check-glb.mjs <ROOM>` checks your GLB against it; clip names and engines must match.
- `../StudioInteraktif/MOTION.md`: motion rules from the earlier GPT/Codex design (timings, no continuous focus
  changes, no auto-rotation while reading).
- `data/lesson/<desk>.json`: the paragraphs your shots serve. Read only; never edit.
- Course data for printed text: `data/ucd.json`, `data/annex.json`, `js/data/tour.js`, `js/data/chapters.js`,
  `js/logic/risk.js`, and `../work/text.json` (slide text by file and page). Printed text must come from these
  sources verbatim. Anything invented (names, signatures, stamps) must be marked fictional on the object or be
  generic ("DITERIMA AUDITOR").

## Deliverables

1. `design/prompts/<ITEMID>.md` for every item id of your room (plan ids, e.g. B11 to B16), written in formal
   Indonesian like B51.md, 600 to 850 words each, before you model that item. Concrete numbers in mm, colours as
   hex, real-world reference object, printed text, small details, motion with timings, camera shots, budget,
   acceptance. No metaphors, no marketing words.
2. `studio/rooms/<room>.py` (+ `studio/tex_<room>.py` if you generate textures). Build with
   `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --threads 4
   --python-exit-code 1 --python studio/build.py -- <ROOM>`. Output `models/<ROOM>.glb`, `studio/<ROOM>.blend`,
   `studio/build/<ROOM>.json`. Name new textures `studio/tex/<room>_*.png|jpg` only.
3. Camera empties inside the GLB (see below), at least one per paragraph of the desk's lesson (shots may be
   reused by several paragraphs).
4. `design/beats/<desk>.json` (schema below).
5. Review renders `qa/review/<ROOM>_*.png`: rest, each clip end, and every camera shot at 1920 x 1080 with a
   55 degree vertical field of view. Look at them yourself and fix what is wrong before reporting.
6. A final report (see the end).

## Camera empties

- Empty `CAM_<ITEMID>_s<NN>` at the camera position and empty `CAM_<ITEMID>_s<NN>_t` at the look target, e.g.
  `CAM_B51_s03` and `CAM_B51_s03_t`. Use `CAM_<ROOM>_s<NN>` for shots of the whole room.
- Parent them to the room root, or to a moving part if the shot must follow it. They must be in the exported
  collection so they become glTF nodes. Extras are not exported, so the runtime derives the framing radius from
  the camera-to-target distance at 55 degrees vertical FOV; place the camera at exactly the distance where the
  subject fills the frame on a 16:9 screen with a small margin.
- The runtime adds a horizontal offset for the reading drawer, so keep the subject centred in your render.
- Camera distance to any surface must stay above 4 mm of real size (the near plane is close but not zero).
- Shots must read the printed text that the paragraph talks about. Close-ups are the point of this work.

## Beat file `design/beats/<desk>.json`

```json
{"desk": 5, "room": "B5",
 "beats": [
  [ {"cam": "CAM_B51_s01", "play": ["DrawHR"], "set": {}, "why": "short reason"} ],
  [ ... one object per paragraph of section 2 ... ]
 ]}
```

- `beats[i][j]` belongs to `data/lesson/<desk>.json` `bagian[i].p[j]`; the counts must match exactly.
- `cam`: a camera empty name in your GLB, or `"overview"` for the default whole-desk view. Use overview for
  paragraphs with no fitting object; never invent a motion to fill a paragraph.
- `play`: GLB clip names that should be at their end state for that paragraph (all other clips return to rest).
  Omit `play` to keep the previous state.
- `set`: runtime parameters for RT nodes (listed per room in your task). Omit when unused.
- Consecutive paragraphs on the same subject should keep the same camera, so the view moves only when the topic
  moves.

## Constraints

- Real-world scale and materials; no toy scale, no logos or real brands, no invented course facts.
- Budget per room: at most 40,000 triangles and 70 draw calls (meshes x materials), textures at most 2048 px,
  GLB at most 3.5 MB. Prefer one or two atlas materials per room; merge static parts that never move.
- Keep every clip name and RT node name listed in your task. The runtime (`js/rig.js`, `world/atrium.js`) is not
  yours to edit; the lead integrates your nodes after you report.
- Do not touch `js/`, `world/`, `data/`, `models/` of other rooms, `film/`, `studio/textures_rooms.py`,
  `studio/lib/`, or another room's builder. Never run `film/rooms.py` (it overwrites every room GLB).
- `node qa/check-glb.mjs <ROOM>` must pass before you report.

## Final report (keep it short and factual)

Files written; triangles, draw calls, GLB size; clip names and durations; every RT node name with its pivot,
axis and what a runtime parameter should do to it (parameter name, range, units); every camera empty and the
paragraphs it serves; anything you could not do or are unsure of.
