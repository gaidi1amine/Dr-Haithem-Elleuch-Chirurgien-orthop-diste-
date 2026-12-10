# Creative direction: dr-haithem-elleuch (Mode B preview, FR, one page)

## 1. Concept
The joint as the starting point: patients arrive with a place that hurts, not a specialty name. The site reads like a surgeon's annotated anatomical plate: precise lines, small technical labels, the mark a surgeon draws on the skin before operating.

## 2. Personality
Exact, calm, reassuring. Never clinical-cold, never "sport-energy" loud.

## 3. The one memorable thing
"Où avez-vous mal ?": a line-drawn articulated figure (bones as strokes, joints as rings) where each joint is a real button; choosing one marks it with a violet surgical-marker ring and shows what Dr Elleuch treats there, with the call/RDV action. On mobile the same as a row of joint chips above the panel.

## 4. Tokens
- Colour: bone #EEEDE8 (paper), graphite #15191C (ink), lightbox #0F1518 (dark plate section), marker violet #5A3FC0 (accent, the surgical skin-marker; solid only, never gradient), steel #5E676D (muted), line #CFCDC5.
- Display: Schibsted Grotesk Variable (sturdy, editorial, not the default Inter look). Body: Public Sans Variable (clear, public-health legibility). Labels: IBM Plex Mono 400/500 for anatomical annotations, hours and numbers.
- Scale: h1 clamp(2.6rem, 7vw, 5.6rem) / h2 clamp(1.8rem, 4vw, 3rem) / body 1.0625rem; measure 62ch.
- Grid: 12 col, max 76rem, gutter 1.25→2rem. Radius 2px (instrument-like); no shadows; 1px lines.
- Light page, one dark "lightbox" band for the joint selector (like reading a radiograph).

## 5. Image direction
No client photos yet: no stock surgeons, no AI people. Authored SVG figure + typography. Full site: real portrait and cabinet photos (asked).

## 6. Layout (mobile first)
```
[preview notice]
[header: Dr Haithem Elleuch / Chirurgien orthopédiste · [Appeler]]
HERO  h1 "Genou, épaule, coude : votre chirurgien à Ennasr."  short line: arthroscopie, prothèses, traumatologie du sport
      [Appeler 50 801 481] [Rendez-vous med.tn]  · ★ 5,0 · 147 avis Google (verified)
LIGHTBOX  "Où avez-vous mal ?"  figure + joint buttons | panel: joint name, what he treats, [Appeler] [WhatsApp]
PARCOURS  consultation → examen/imagerie → traitement (non chirurgical d'abord : infiltration, attelle) → chirurgie si nécessaire  (sequence is real → numbering allowed)
LE CHIRURGIEN  annotated credentials list (mono labels: CHU La Rabta, Marseille, Paris-Créteil, Tunis, Sfax)
CE QU'EN DISENT LES PATIENTS  3 short review excerpts, no names, + link to Google
PRATIQUE  hours table (tabular), CNAM, paiement, address + landmark + map facade, garde 24/7
FOOTER
[sticky mobile bar: Appeler | WhatsApp]
```

## 7. Motion
One: the marker ring draws itself (stroke-dashoffset 400ms) around the chosen joint. Reduced motion: appears instantly. Buttons: underline/colour change, no lift.

## 8. Conversion
Primary "Appeler le cabinet" (tel:+21650801481). Secondary "Prendre RDV sur med.tn" (he already uses it) and WhatsApp prefilled "Bonjour Docteur, je souhaite un rendez-vous pour mon {joint}." Sticky bar on mobile.

## 9. Arabic
Out of scope for the preview (offered in the full site).

## 10. Default check
Default would be: sky-blue hero, portrait right, stats row, service cards with icons. Changed: no portrait, no metrics (only verified 5,0/147), joint selector instead of service cards, bone/graphite/violet instead of medical blue, mono anatomical labels. Differs from the other studio sites (navy+gold Archivo, ink+yellow Bricolage, green Newsreader serif).
Assumptions: per-joint treatment lists are grouped from the med.tn general list (e.g. "prothèses articulaires" shown for genou/épaule); to confirm with him.

## 11. Critique log
Round 1 (QA 2026-12-10, desktop+mobile full screenshots): map facade had no frame (scoped class on child) → wrapped; hours wrapped mid-time in hero legend → two lines; h2 too light next to h1 → weight 650; mobile header phone button broke on 2 lines → hidden < 48rem (sticky dock covers it); figure too tall on mobile → max 13rem; contrast of mono labels on #e4e2db failed axe → muted darkened to #4d555b; tap targets (rating, Google link, map button, brand) → ≥ 44 px.
Round 2 (browser pane, 375 px): first screen shows who/what/how to act + rating; chips, figure hits and panels stay in sync (aria-pressed, ring, panel); practical block legible. Gate B met. Open: real portrait/cabinet photos would replace the hero legend's knee drawing in the full site.

## v2 (2026-12-10, after operator feedback): stages 2a, 2b, 6b applied
- **2a assets:** found on med.tn his professional portrait (1023×1423) and his business card (logo: navy femur + sand tibia; email; cabinet line 23 508 550). Downloaded with the operator's OK. Maps photo is unusable (Street View); Facebook is not public.
- **Direction change:** his real brand replaces the violet: navy #1E284B, sand #B5A88E, paper #F2F0EB, deep navy #141A33. Display face Fraunces Variable (editorial serif with italic sand accents); body Public Sans; labels IBM Plex Mono. Logo redrawn as SVG (Logo.astro); to be replaced by his original file.
- **2b additions:** Function Health (cinematic hero, big serif, floating pill nav, proof in hero) and Sword Health (layered overlap, serif). See research/inspiration.md "Adopt v2".
- **6b premium pass:**
  - Navy hero with grain and soft sand light, his portrait in an arch frame, a floating Google proof card and a vertical address plaque.
  - Staged entrance: headline lines rise from masks, then the portrait, then the card.
  - Floating pill header that turns into frosted paper on scroll, with a live "open now" dot.
  - Varied scroll reveals (up, fade, wipe, rise), and the steps line draws itself.
  - Joint selector: sand marker ring with a pulse, panel crossfade, arrow-key navigation; the choice pre-fills the form.
  - WhatsApp request form with validation and a success state; "aujourd'hui" badge in the hours table.
  - Duotone second portrait and the Arabic name watermark from his card.
  - Pill buttons with fill-sweep and arrow micro-motion; floating mobile dock.
  - All motion uses transform/opacity, with reduced-motion fallbacks.
- **Critique round 3:** fixed the logo overflowing its badge (scoped CSS didn't reach the child SVG → inline size), the preview notice wrapping under the header on mobile (shortened), the vertical plaque overlapping the photo (in vertical writing mode, inline-end means bottom → physical right), the clipped Arabic watermark, and the brand link's accessible-name mismatch. QA 0 errors / 0 warnings. Gate B met.
