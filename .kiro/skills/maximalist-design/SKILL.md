---
name: maximalist-design
description: Design bold, dense, decorative frontend interfaces in a vintage-advertising / retro-print MAXIMALIST aesthetic — the opposite of clean minimalism. Think old magazine and newspaper ads, mid-century packaging, 70s/80s/90s print, halftone and grain, loud color, mixed typefaces, badges, starbursts, ribbons, collage, and texture. Use when the user asks for a maximalist, retro, vintage, "old-school ad", zine, or "not minimal / make it loud" look. Produces working HTML/CSS (or framework code) that is deliberately busy yet still legible and accessible.
---

# Maximalist Design (vintage-advertising / retro-print)

Minimalism removes until nothing is left to take away. **Maximalism earns its
density** — every layer, texture, and typeface is a deliberate reference to
printed advertising from the 1950s–1990s. The goal is a page that feels like a
loud magazine spread or an old product ad, not a sterile SaaS landing page.

Deliberately busy is the point. But **busy is not the same as sloppy** — this
takes *more* craft than minimalism, not less. Reference the period, control the
chaos, keep it readable.

## 1. Pick a period + palette first

Commit to one era; it sets everything else.

- **1950s diner / mid-century**: cream paper, tomato red, teal, mustard, charcoal.
  Rounded slab serifs, atomic starbursts, "NEW!" badges.
- **1970s earth**: burnt orange, avocado, harvest gold, brown, warm beige.
  Chunky rounded display type (think Cooper Black), grainy photos.
- **1980s neon / VHS**: hot pink, cyan, black, chrome gradients, grids, sunsets.
  Italic condensed sans, airbrush glow.
- **1990s zine / grunge / early-web**: xerox black-and-white, spot colors,
  ransom-note type, tape, stickers, pixel/dither.
- **Vintage newsprint ad**: aged paper `#efe7d3`, black ink, one spot red,
  halftone photos, ornate borders, tiny legal text.

Use 4–6 committed colors. Aged paper or off-white backgrounds read more "print"
than pure white. Add a spot color that punches.

## 2. Typography — mix, don't match

Minimalism uses one or two faces. Maximalism uses **three to five**, with
contrast in category and size:

- A loud **display** face (fat slab, condensed grotesque, or script) for hero words.
- A **script / handwritten** accent for "genuine!", ribbons, signatures.
- A **workhorse serif or grotesque** for body.
- Optionally a **mono / stencil / pixel** for tags, prices, legal lines.

Techniques: dramatic size jumps, all-caps with tight tracking, arched/curved text
along a path, outlined + filled layered type, drop shadows and offset "print
misregistration" shadows, oversized numerals, text set in a burst or banner.

Fontshare / Google candidates: Anton, Archivo Black, Alfa Slab One, Bebas Neue,
Cooper-style, Pacifico/Caveat (script), DM Serif Display, Rubik Mono, VT323.

## 3. Texture is mandatory

Flat = modern. Texture = vintage. Layer at least two:

- **Paper grain / noise** — SVG `feTurbulence` filter or a tiling noise PNG at low
  opacity over the whole page.
- **Halftone dots** — `radial-gradient` dot pattern, or `background-image` of dots,
  masked over images/blocks.
- **Duotone / posterize photos** — `filter: grayscale(1) contrast(1.2)` +
  `mix-blend-mode: multiply` over a spot color; or CSS/SVG duotone.
- **Print misregistration** — offset duplicate text in a second color behind the main.
- **Aged edges** — subtle vignette, torn/tape edges, slightly rotated elements.

```css
/* paper grain overlay */
.grain::after {
  content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .08;
  background-image: url("data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>\
<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter>\
<rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
  mix-blend-mode: multiply;
}
/* halftone */
.halftone { background-image: radial-gradient(circle, #0003 22%, transparent 23%);
  background-size: 8px 8px; }
```

## 4. Ornament & devices

The furniture of old ads — use several:

- **Badges / seals / starbursts** ("As Seen On TV!", "50% OFF", "Money-Back
  Guarantee") — SVG bursts and stamps, often rotated.
- **Ribbons and banners** across corners.
- **Thick decorative borders**, double rules, corner flourishes, dividers.
- **Coupons** with dashed cut-lines and scissor icons.
- **Pointing hands (☞), arrows, "NEW", price tags, sunburst rays.**
- **Stickers/tape** overlapping panel edges (slight rotation, drop shadow).

## 5. Layout — fill the space, but compose it

- **Collage / grid-break**: overlapping panels, rotated cards, elements bleeding
  off the edge. Use CSS grid with intentional overlaps (`grid-area` + negative
  margins / `transform: rotate()`).
- **Dense but zoned**: give each loud element its own panel/border so density
  reads as "packed magazine page," not "random pile."
- **Asymmetry and diagonal energy**; avoid the perfectly centered single column.
- **Repeat motifs** (a marquee strip, a recurring badge) to tie chaos together.
- A scrolling **marquee / ticker** strip is very on-theme (respect reduced motion).

## 6. Keep it usable (non-negotiable)

Loud must not mean unusable:

- **Contrast**: body text still needs WCAG AA (4.5:1). Put busy textures *behind*
  solid panels where text sits, not under the text itself.
- **One focal hierarchy per screen**: even maximalism has a clear "read me first."
  Density ≠ every element shouting equally.
- **Visible keyboard focus**, real semantic HTML, alt text on decorative-but-
  meaningful imagery, `aria-hidden` on pure ornament.
- **Respect `prefers-reduced-motion`**: freeze marquees, spins, and glows.
- Test at mobile widths — collage layouts break; define how panels restack.

## 7. Process

1. Pick era + palette + 3–5 fonts. State the reference explicitly.
2. Block the layout as zoned panels; decide where things overlap/bleed/rotate.
3. Lay in base type and color; establish the one focal hierarchy.
4. Add texture (grain + halftone/duotone) — this is what sells "vintage."
5. Add ornament (badges, ribbons, borders, stickers) — 3–5 devices, not 30.
6. Pass for legibility, contrast, focus states, reduced motion, mobile restack.
7. Chanel's rule *in reverse*: add one more accessory than feels comfortable —
   then make sure the body copy is still perfectly readable.

## Do / Don't

- **Do** commit to a specific era; generic "retro" reads as costume.
- **Do** layer texture — flatness kills the vintage feel instantly.
- **Do** keep text on solid panels above the noise.
- **Don't** sacrifice legibility, contrast, or focus states for the look.
- **Don't** just scatter emoji/stickers randomly — every device references the era.
- **Don't** animate everything; pick a couple of moments, honor reduced motion.
