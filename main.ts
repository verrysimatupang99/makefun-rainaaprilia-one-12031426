import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const recipe = `CHIVE-GRUYERE OMELETTE (1)
Eggs: 3 large. Extras: 15g water, 1g salt, 15g butter. Filling: 25g finely grated Gruyere, 15g creme fraiche, 3g snipped chives.
1. Whisk eggs, water and salt 45 sec until smooth.
2. Heat a 20cm nonstick pan on medium-low 90 sec. Add butter; it should foam, not brown.
3. Pour in eggs. With a spatula, stir small, fast circles, scraping bottom, 60-75 sec until glossy soft curds form; level.
4. Cover half with cheese and chives; dot with creme fraiche. Cook untouched over medium-low 30 sec: edge set but centre shiny.
5. Fold in half. Off heat, rest 45 sec: fluffy, custardy inside, pale gold outside.
VARIATIONS (use at step 4):
1. Kimchi-cheddar: 25g sharp cheddar, 30g squeezed chopped kimchi, 5g scallion.
2. Miso-corn: 40g drained sweetcorn and the Gruyere; add 5g white miso at step 1.
TIPS
1. If butter browns, cool pan 30 sec: high heat makes eggs rubbery.
2. Fold while centre shines; the pan finishes it.
3. Water steams for lift; grated cheese melts off heat.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), recipe, 'utf8');
