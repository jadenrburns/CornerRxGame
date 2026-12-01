# Corner Rx art direction and personality

Read this before adding any new 3D object, character part, decoration, pet or UI piece, so it feels like it belongs next to the Polygon-style pharmacist and the existing pharmacy. Facts here come from the code and from things the owner said while building it; the owner's words win over anything in this file.

## The feel in one line
A friendly, cozy corner pharmacy: clean, calm, slightly playful. Chunky low-poly shapes in a soft teal-and-white world, lit softly, with warm small surprises (pets, a lofi tape radio, quirky patients). Never busy, never gritty, never realistic.

## Owner's rules (said in their own words while tuning the pharmacist)
- Things that "don't belong" get removed. Pockets, collar, wrist bands and extra shapes on the coat were all deleted; the coat is plain white and nothing else.
- Garments are **one piece** (no splits at the hip, no gaps at the armpit; overlap pieces so joints are hidden, never show a seam).
- Clothes are **baggy**, not fitted.
- "Looks worse" means: stop adding detail and go back to the cleaner version. Simplify first.
- Judge every change from several angles and in raised-arm or walking poses, not only the idle front view.
- Visual changes are held and shipped together; do not push look changes piecemeal without the owner saying so.

## Shape language
- Faceted low-poly: flat shading on (`flatShading: true`), so every face shows as a clean plane. Smooth normals only where a soft form is wanted (the coat is the one smooth-shaded piece).
- Low segment counts: 6 to 14 sides on round parts, 3 to 5 rings on tubes. If a curve looks too smooth next to the pharmacist, use fewer segments.
- Chunky proportions: slightly oversized heads, hands and feet, thick limbs, rounded-box bodies. No thin spikes, no tiny details that vanish at game distance (the camera is far; the smallest readable feature is about 5 cm).
- Simple faces: dark brow bars and small dark eye blocks, no mouths on most characters, nothing realistic. Hair is one solid chunky mass.
- Silhouette first: a new object must read from its outline alone at the game camera distance.
- Soft outline on hoverable things uses the inverted-hull helper in `world.js` (see the comment near "Soft outline").

## Color
- One palette per object. Characters use the 13-cell palette in `synty.js` (`SY_CELL`), one cell per triangle, no gradients across cells. Props use flat hex colors through the shared material helper in `world.js` (`MeshStandardMaterial`, `flatShading: true`, `roughness: 0.85`, `metalness: 0.05`); do not create one-off materials, reuse the helper so highlights and the blessing glow work.
- The world is cool and clean: white coat (#F4F7F8, shade #DCE4E8), teal scrubs (#2BA6A0), navy pants (#2E4057), stage and wall teal-greys (#CFE7E9, #E6EFF0). UI brand colors: teal #0E9A8E (dark mode #2CCDBB), amber #F1A20E, coral #E04F3A, ink #10292C. Use amber for rewards and warmth, coral for danger and alerts, teal for the pharmacy itself. Keep new objects inside these families; one saturated accent per object at most.
- Skin, hair and eye colors stay in the natural range the character creator offers; never neon on people.
- Every color needs a dark-theme look that still reads (the scene lighting changes with the theme, see `applyTheme`).

## Size and construction rules
- World units are meters, y up, characters face +z, origin at the feet. The pharmacist is the Synty body (cm) scaled 0.01 and then 1.2 to match the classic character; size new props against the counter (top at y 1.26) and a person (about 1.8 m before the 1.2).
- Round or deform nothing the player can't see. Build one piece where the real thing is one piece. Hide joints by overlapping parts, never leave gaps.
- Skinned clothing follows the rules in CLAUDE.md "Polygon pharmacist recipe" (weights by function, sleeves start inside the torso, no nearest-vertex weights).
- Accessories attach by bone anchors with the scales listed in that recipe; check size and clipping with `tools/synty-preview/render.js`.
- Performance: merge meshes, share geometry per kind, aim for a handful of draw calls per character. Phones are a target.

## Personality and voice
- Warm, helpful and a little cheeky, like a pharmacist who likes their regulars. Patients are ordinary people with small worries ("Doc wrote the brand name, can you match it?", "I read something scary online."); recurring characters have a quirk (Andy, Karen, regulars, the inspector). New characters get a one-line personality and a visible prop or posture that shows it, not extra clutter.
- Writing: plain language, short sentences, no em dashes, no medical results or incidence numbers in Therapeutics content, no scolding. Praise is small and specific.
- Motion: gentle and readable. Idle sway, soft bobbing, small pops when something unlocks. Nothing fast, jittery or aggressive. Pets are affectionate and a bit clumsy.
- Sound: lofi, warm, generated live (tape radio). No harsh effects.
- Rarity and rewards: common is plain, legendary adds glow and sparkle but keeps the same chunky shapes; rarity changes color and effects, not the art style.

## Before you call a new object done
1. Render it with the preview tool (or the shot scripts) at game camera distance and close up, in at least two poses or angles.
2. Compare it side by side with the pharmacist: same flat shading, same chunkiness, same palette family?
3. Remove anything that does not clearly belong. If in doubt, take it out.
4. Check the dark theme, a phone-sized view, and (for anything worn) a raised-arm pose.
5. Add the item to `gear.js` or `shop.js` with a stable id and run the related test (`te55` wardrobe, `te71` Polygon look, `te19`).
