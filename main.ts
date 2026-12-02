import { mkdirSync, writeFileSync } from "node:fs";

// Brown-Butter Five-Pound Banana Cake.
// Deterministic: no network, no randomness, no environment reads,
// no timestamps. Writes exactly one recipe text to /output/entry.txt.
const RECIPE = `1 lb (454 g) each of flour, butter, sugar, eggs, very ripe bananas. 9 large eggs shelled, 4 large bananas peeled. Two 9x5-in pans: 5 lb will not fit one tin.
1. Heat oven to 175C (350F); grease and line pans.
2. Brown butter to amber and nutty, 5 min; cool 10 min.
3. Beat butter and sugar 3 min; add eggs one at a time, then mashed bananas.
4. Fold in flour and 2 tsp baking soda - soda lifts acidic bananas; split between pans.
5. Bake middle rack 55-65 min. Done when a skewer shows moist crumbs, not clean (clean means overbaked), top springs back, centre 96C/205F.
6. Cool 15 min in pans, then on a rack.
Butter-yellow crumb, toffee crust, honeyed banana.
Variations: (1) Espresso-mocha marble: 2 tsp instant espresso + 60 g cocoa swirled through half. (2) Lime-coconut: zest of 1 lime + 80 g toasted coconut folded in.
Tips: Pull at moist crumbs; carryover heat finishes the cake. Room-temp ingredients emulsify; cold batter sinks. Mash, never blend; black-skinned bananas make jammy pockets.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
