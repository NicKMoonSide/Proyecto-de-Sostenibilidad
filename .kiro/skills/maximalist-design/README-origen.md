# Maximalist Design — vintage-advertising / retro-print skill

A [Claude Code agent skill](https://code.claude.com/docs/en/skills) for designing **bold, dense, decorative web interfaces** in the style of printed advertising from the 1950s–1990s — the deliberate opposite of clean minimalism. Old magazine ads, mid-century packaging, halftone and grain, loud color, mixed typefaces, starbursts, ribbons, coupons, and collage — while staying legible, accessible, and responsive.

> Deliberately busy is the point. But busy is not the same as sloppy — this takes *more* craft than minimalism, not less.

## Contents

| Path | What it is |
|---|---|
| [`SKILL.md`](SKILL.md) | The skill itself — era palettes, typography mixing, texture recipes, ornament devices, layout rules, and the usability guardrails |
| [`examples/comet/`](examples/comet/) | **COMET Cherry-Lime Cream Soda** — a complete example landing page built with the skill (1950s atomic / mid-century era) |
| [`media/`](media/) | Screenshots and a scroll-through video of the example |

## Install

Copy `SKILL.md` into your Claude Code skills directory:

```
# personal (all projects)
~/.claude/skills/maximalist-design/SKILL.md

# or per-project
<project>/.claude/skills/maximalist-design/SKILL.md
```

Then invoke it with `/maximalist-design`, or let Claude trigger it automatically when you ask for a "maximalist", "retro", "vintage ad", or "make it loud, not minimal" look.

## Example: COMET — "The Space-Age Refresher"

A 1957 back-of-magazine soda ad as a landing page. Everything in it demonstrates a technique from the skill:

- **Era commitment** — Sputnik-era atomic optimism: teal sunray panel, cherry spot color, mustard and lime accents on aged cream paper
- **Type mixing** — italic condensed display with print-misregistration offset shadow, slab headings, script accents, mono legal lines
- **Mandatory texture** — SVG `feTurbulence` paper grain over the whole page + halftone dot washes
- **Period devices** — atomic "NEW! 1957" starburst, corner ribbon bleeding off the edge, dashed clip-out coupon, circular money-back rubber stamp (SVG `textPath`), marquee ticker
- **Hand-drawn SVG hero** — contour glass bottle with cherry→lime gradient liquid, crown cap, foam line, and animated rising fizz
- **Guardrails kept** — body copy on solid panels (WCAG AA), visible focus states, `prefers-reduced-motion` freezes the ticker/sunrays/bubbles, panels restack on mobile

### Desktop

![COMET landing page hero at desktop width](media/comet-desktop-hero.png)

Full page: [`media/comet-desktop-full.png`](media/comet-desktop-full.png)

### Mobile restack

The collage panels drop their rotation and restack to a single column below 860px:

![COMET landing page at mobile width](media/comet-mobile-full.png)

 

 
## The method in one paragraph

Pick one era and commit (its palette sets everything else) → mix 3–5 typefaces across categories → layer at least two textures (grain + halftone/duotone) → add 3–5 period ornament devices → compose density into zoned panels with diagonal energy → then verify contrast, focus states, reduced motion, and the mobile restack. Chanel's rule in reverse: add one more accessory than feels comfortable — then make sure the body copy is still perfectly readable.
