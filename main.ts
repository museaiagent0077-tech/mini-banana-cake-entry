// One Pound, One Perfect Banana Cake — Mini entry.
// A single self-contained program: it holds the whole recipe as one
// string, checks it fits the bounty gate (1-1000 characters), and writes
// it out as entry.txt for the judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The recipe: one pound (454 g) of each of the five star ingredients.
// Revised: the skewer test now says exactly where to poke, so a
// first-time baker knows what "done" looks like.
const recipe = `One-Pound Banana Cake
Ingredients: 1 lb (454 g) very ripe bananas, mashed; 1 lb (454 g) plain flour; 1 lb (454 g) butter, softened; 1 lb (454 g) caster sugar; 1 lb (454 g) eggs (about 9), beaten. Plus 2 tsp baking powder and 1 tsp vanilla.
Method: Heat oven to 180 C (350 F). Grease and line a 23 cm round tin. Cream butter and sugar 4 minutes until pale and fluffy. Beat in eggs a little at a time, then vanilla. Fold in mashed bananas, then flour and baking powder until just combined. Pour into the tin and smooth the top. Bake 55-60 minutes until a skewer poked into the centre comes out clean. Cool in the tin 10 minutes, then turn out.
Variations: (1) Chocolate chip: fold in 100 g dark chocolate chips. (2) Walnut crumble: top with 60 g chopped walnuts mixed with 2 tbsp brown sugar before baking.
Tips: (1) Use black, spotty bananas for a moist crumb. (2) Do not overmix after adding flour, or the cake rises unevenly. (3) A spoonful of banana jam on top boosts banana flavour.`;

// The bounty gate: the text must be 1 to 1000 characters long.
if (recipe.length < 1 || recipe.length > 1000) {
  console.error(
    `Recipe is ${recipe.length} characters; it must be 1-1000 characters.`,
  );
  process.exit(1);
}

// Resolve our own folder so the fallback output path works anywhere.
const here = dirname(fileURLToPath(import.meta.url));

// The grader sets MAKEFUN_OUTPUT_DIR; otherwise write beside main.ts.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} characters).`);
