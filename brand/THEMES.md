# EditOS colour themes (approved by Sarath 2026-12-05, both kept as presets)

The editOS one-shot engine has one switch: `const THEME` near the top of `stage_full.html`.
| THEME | World | Use |
|---|---|---|
| `'paper'` | the reference's own cream paper look | recreate a reference 1:1 |
| `'gold'` | **black-gold**: black world, soft gold grid | dark brand look, cuts straight into the black EditOS CTA |
| `'goldwhite'` | **gold + white**: white world, gold surfaces | light brand look |
The EditOS CTA end card is the same in every theme. A dark contrast section (editOS section 4) stays black-gold in both gold themes.

## Black-gold (`'gold'`)
- Background `paperGold()`: black #0B0A08 with a warm centre; fine grid 95 px white 3.5 %; main grid 190 px gold rgba(252,179,24,.15) 2.5 px with a soft glow; small white dots (32 %) at the main crossings. (Sarath asked for a soft grid; the first, stronger version was rejected.)
- Gold #EFA01E surfaces, bright gold #FCB318, amber #F17C04, deep #CA5900. Text #F1ECE2; text on gold #141414.
- Old teal accents become white. Text that is half on the background and half on a gold block is drawn twice (white, then dark clipped to the block).
- Preview grid page: `editos-build/gold/grid_gold_preview.html` (option A).

## Gold + white (`'goldwhite'`)
- Background `paperGW()`: white #FFFFFF with a champagne edge; fine grid 95 px champagne 8 %; main grid 190 px gold 18 % 3 px; amber dots 30 % at the crossings; faint paper fibre.
- White #FFFFFF · Ivory #FBF7EE (cards) · Champagne #F6E7C1 (tints, fine grid) · Gold #FCB318 (surfaces) · Amber gold #E8960C (big display words only) · Deep gold #8A5A00 (gold text on white, 5.9 : 1) · Warm ink #1C1408 (all text, 18 : 1).
- Palette sheet: `editos-build/gold/palette_gold_white.jpg` (+ `.html`).

## Using a theme on a new edit
Route every colour through the theme: surfaces → `GD.gold`, big display words → `GD.disp`, small gold text → `GD.txt`, second accent (where a reference uses a contrast colour) → `GD.white`, body text → `C.ink`, text on gold → `C.inkD`, backgrounds → `paper()`.
