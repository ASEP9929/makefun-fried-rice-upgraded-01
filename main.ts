import { writeFileSync, mkdirSync } from "node:fs";

const entry = `SMOKY MISO-BUTTER FRIED RICE (serves 2)

Sauce: 1 tbsp white miso, 1 tbsp soy, 1 tsp gochujang, 1 tsp honey, 1 tsp sesame oil. Protein: 150 g diced chicken thigh. Veg: 80 g charred sweetcorn, 60 g peas, 2 spring onions. Egg: 2, beaten. Aromatics: 3 garlic cloves, 1 tbsp grated ginger, 1 red chilli, 1 lime wedge.

1. Whisk sauce. Brown 1 tbsp butter, 1 min, medium heat. 2. Fry chicken in the brown butter on high heat, 4 min, set aside. 3. Scramble eggs 1 min, set aside. 4. Fry garlic, ginger, chilli 30 sec; add 400 g day-old rice, press flat, char 2 min. 5. Add sauce, corn, peas and chicken; toss on high heat 3 min. 6. Fold in egg and spring onions, squeeze over the lime.

Variations: swap chicken for 150 g prawns; stir in 60 g kimchi and grated cheddar for a tangy melt.

Tips: (1) Use cold day-old rice. (2) Spread rice thin; leave it so a smoky crust forms. (3) Pour sauce around the wok edge so it sizzles, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
