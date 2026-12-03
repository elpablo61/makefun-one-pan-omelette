import { mkdirSync, writeFileSync } from "node:fs";

const entry = `THE 7:40 OMELETTE
Maya fries this every morning at 7:40, one pan, three eggs, zero fuss.
You need: 3 eggs, 1 tbsp butter, 2 tbsp milk, 30 g cheddar, 40 g ham, 1 tbsp chives, salt, pepper.
1. Whisk eggs, milk, salt and pepper for 30 seconds until pale and frothy.
2. Melt butter in a 20 cm pan over medium heat, 1 minute, until it foams.
3. Pour in the eggs. Stir slowly for 20 seconds, then leave them alone.
4. Scatter cheddar, ham and chives over the half-set eggs.
5. Low heat, 90 seconds, until the edges turn golden and the centre still shines. Fold in thirds and slide onto a warm plate.
Variations: (1) Mushroom-thyme: swap the ham for 50 g sauteed mushrooms and a pinch of thyme. (2) Tomato-basil: swap cheddar for 30 g mozzarella and add 4 halved cherry tomatoes.
Tips: (1) Medium heat only: high heat browns it before it sets. (2) Take it off while the centre glistens; it finishes on the plate. (3) Warm the ham first, cold filling cools the pan and turns the eggs rubbery.
`;

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
writeFileSync(`${process.env.MAKEFUN_OUTPUT_DIR ?? "/output"}/entry.txt`, entry, "utf8");
