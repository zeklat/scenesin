# Motion Graphic Style (`motion-graphic`)

Luxury monochrome editorial motion graphics built for high-retention Reels, Shorts, and 16:9 YouTube essays (inspired by Apple / Dan Koe / MagnatesMedia / magazine typography).

## Visual DNA
- **Monochrome First:** Warm satin paper (`#E9E7E1`), soft archival grey (`#F3F2EF`), deep ink (`#0F0E13`), and **one single brand accent color** (default `#D97757` clay terracotta) used only for emphasis (highlighters, hero numbers, pen circles).
- **Dappled Sunlight & Film Grain:** Layered `/vendor/overlays/leaves.png` drifting slowly in multiply mode + organic `/vendor/overlays/grain.png` texture + minimal barcode/catalog footer metadata.
- **5-Tier Mixed Editorial Typography** (all served from `/vendor/fonts/`):
  1. `Inter Light` (connector words, 44–56px)
  2. `Inter Black` (nouns & names, 96–160px)
  3. `Playfair Display Italic` / `Pinyon Script` (emotional keywords, 96–168px)
  4. `Anton` (giant stacked thesis numbers/stats, 140–280px)
  5. `JetBrains Mono` (tracked editorial micro-labels, 18–28px)
- **Word-Onset Blur-Pop:** Key words land on exact spoken onset with motion-blur ease (`blur 14px → 0`, `scale 1.08 → 1.0`).
- **Studio SFX:** Pair with `subboom`, `riser`, `swish`, `impact`, `sweepdown` in `scripts/mix.py`.
