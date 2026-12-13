# Gate objects: contract between Blender and the gallery

Every door of Galeri 17 ends inside a 3D object modelled in Blender. The object opens, the camera travels into one
flat face of it (`WINDOW`), and that face already shows the first frame of the world behind the door. When the face
fills the screen the gallery swaps to the live world, so the hand-off has no visible cut. 2D screen wipes are not
allowed anywhere in this pipeline.

The gallery code (`galeri/web/arcade.js`, `galeri/web/portal.js`) is written by the integrator. Blender agents deliver
only GLB files, their generator scripts, textures and review renders, and never edit `galeri/web/`, `galeri/index.html`,
`models/`, `world/`, `studio/rooms/` or anything under `outputs/`. Never run `film/rooms.py` or
`studio/textures_rooms.py`; they overwrite the Atrium models. Never `npm install`.

Blender: `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python <script>`.
The helpers in `studio/lib/smki.py` (bevelled `box`, `cyl`, `prism`, `slab`, `tube`, `mat`, `ease`, `armature`,
`skin`, `export`) are free to reuse; `studio/rooms/b4.py` and `studio/tex_b4.py` show the house style (procedural
geometry plus textures drawn with Pillow, exported with baked animation).

## Room frame (all room gates)

Author in Blender units = metres, Blender Z up. The glTF exporter's default +Y-up conversion is expected.

- Origin: centre of the podium, on the room floor.
- The room entrance (door) is toward Blender -Y, the back wall toward +Y. The camera enters from -Y and looks along +Y.
- Floor z = 0. Ceiling underside z = 4.10. A round ceiling light (radius 1.20) hangs at z = 3.99 over the podium.
- Inner side walls (bookcases) at x = -2.65 and x = +2.65. Door plane y = -3.64. Back wall y = +3.12 (it carries the
  course name, the chapter title and a brass frame, 2.95 m wide, 3.87 m high, centred at z = 2.05).
- Podium: round, radius 0.94 at the base, top surface at z = 1.236 with a 0.916 radius black cap. The gate object
  stands on this top surface. Footprint within a 0.85 m radius, top no higher than z = 3.0.
- Room lighting in the browser: image-based light from a neutral room environment, a warm hemisphere light, one
  directional light from above front, and a warm point light that travels with the camera. Do not rely on baked
  direct light; bake ambient occlusion into the base colour or an ORM texture and let the browser light the rest.

The same GLB is used in all room instances, rotated about the vertical axis; it is never mirrored.

## Required nodes

- `CAM`: a perspective camera, vertical field of view 65 degrees (sensor fit vertical), animated in the `gate` clip.
  - First frame (t = 0) must be exactly the gallery's room-entry pose: location (0, -2.26, 1.955), looking along +Y,
    level, no roll. The gallery blends into the track from there, so a different first frame causes a jump.
  - Last frame looks straight at the centre of `WINDOW` along its normal, with `WINDOW` filling a 16:9 frame (it may
    overfill slightly). The gallery adjusts the final distance to the viewer's screen shape over the last quarter.
  - The path between follows the object: it should feel like walking up to the object, then leaning into the opening
    as the object opens. Ease in and out; no roll above 4 degrees; no part of the object may pass through the lens.
- `WINDOW`: exactly one mesh with this object name and a material also named `WINDOW`.
  - Rigid and planar. The one exception is the bench book spread, which may sag up to 15 mm.
  - Rectangular, aspect between 1.5 and 1.9 (16:9 is ideal), with UV (0,0) at the bottom-left and (1,1) at the
    top-right as seen by `CAM` in the last frame, and its front face toward `CAM`.
  - Its base colour texture is what the face shows before it opens (printed text, glass, a lit screen); the gallery
    blends that into the destination image during the `reveal` window given below.
  - It may be animated, for example a sheet sliding out of a printer, but must be at rest during the last 25 percent
    of the clip.
- Moving parts are separate objects or bones. All motion lives in one animation clip named `gate`, baked to keyframes
  at 30 fps (`export_force_sampling`). The camera track is in the same clip.

Export recipe verified on Blender 5.2.2: keyframe each object normally, then move every object's action into an NLA
track named `gate` (`tr = o.animation_data.nla_tracks.new(); tr.name = 'gate'; tr.strips.new('gate', 1, action);
o.animation_data.action = None`) and export with `export_animation_mode='NLA_TRACKS', export_merge_animation='NLA_TRACK',
export_force_sampling=True, export_cameras=True, export_extras=True`. That yields one glTF animation named `gate`.
A working minimal example: /private/tmp/claude-501/s/936940330508/scratchpad/gate/test_gate.py.

## Root extras

Set a custom property `gate` on the root empty (it exports as glTF extras) holding this JSON:

```json
{"code": "S02", "duration": 3.2, "reveal": [1.6, 2.3], "windowAspect": 1.778, "motion": "one sentence"}
```

`reveal` is the time span (seconds) over which `WINDOW` changes from its own texture to the destination.

## Detail and budget

- Bevel every visible edge (1 to 5 mm), model real panels, screws, hinges, seams, engraved or printed labels. No raw
  cubes. The camera ends 20 to 40 cm from `WINDOW`, so everything within that distance must hold up in close-up.
- Textures: base colour (JPEG), normal map, and occlusion-roughness-metallic, at most 1024 x 1024 per material
  (one 2048 texture allowed for the face the camera ends on). Use texture atlases.
- Per GLB: at most 700 KB (bench and book: 1 MB), 80 000 triangles, 14 materials.
- Text on objects is Indonesian, in standard words, with no "&" and no abbreviations a student would not say aloud.
  Course terms that are names (ISO/IEC 27001, Annex A, SoA, UCD) stay as they are.

## Proof required before reporting

1. Render three stills from `CAM` at t = 0, at the middle of `reveal`, and at the last frame to
   `galeri/blender/review/<code>_0.png`, `_1.png`, `_2.png` (Cycles or EEVEE, about 1280 x 720), with a dark
   placeholder room around the podium, and look at each one yourself.
2. Check each GLB with `node galeri/blender/check_gate.mjs <file>`. It prints the nodes, the clip length, triangles,
   materials, file size and extras, and exits with code 1 if the contract is broken.
3. Report: file paths and sizes, triangle counts, clip length, the reveal span, one sentence on the motion, and
   anything that does not meet this contract.
