export const RECIPES = [
    {
        id: "oats-pb-banana",
        name: "Peanut Butter Banana Protein Oats",
        category: "breakfast", categoryLabel: "Breakfast (Oats)",
        protein: 25, calories: 450, cost: 0.95, time: "5 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A warm, creamy oatmeal packed with healthy fats from peanut butter and protein from Greek yogurt stirred in at the end. Sweetened naturally with ripe bananas.",
        ingredients: [
            { name: "Rolled Oats (bulk from Fresh Thyme)", amount: "1/2 cup" },
            { name: "Milk or Water (Pay-Less)", amount: "1 cup" },
            { name: "Greek Yogurt (Pay-Less, plain/vanilla)", amount: "1/2 cup" },
            { name: "Peanut Butter (Pay-Less)", amount: "1 tbsp" },
            { name: "Banana (Fresh Thyme)", amount: "1/2" },
            { name: "Chia Seeds (optional, Fresh Thyme)", amount: "1 tsp" }
        ],
        steps: [
            "Combine rolled oats and milk/water in a microwave-safe bowl.",
            "Microwave on high for 1.5 to 2 minutes, monitoring to prevent boiling over.",
            "Remove from microwave and immediately stir in the peanut butter and Greek yogurt until completely integrated and creamy. The heat will melt the peanut butter.",
            "Top with sliced banana and a sprinkle of chia seeds. Serve warm."
        ],
        efficiencyTip: "Stirring Greek yogurt into hot oatmeal is an easy way to add 12g of protein without buying expensive protein powder."
    },
    {
        id: "oats-savory-egg",
        name: "Savory Masala Oats with Soft-Boiled Egg",
        category: "breakfast", categoryLabel: "Breakfast (Oats)",
        protein: 22, calories: 380, cost: 1.15, time: "10 mins",
        diet: "egg-chicken", dietLabel: "Contains Eggs",
        desc: "A savory twist on morning oats, cooking them in turmeric and cumin with frozen vegetables and spinach, topped with a rich soft-boiled egg.",
        ingredients: [
            { name: "Rolled Oats (Fresh Thyme)", amount: "1/2 cup" },
            { name: "Water", amount: "1 cup" },
            { name: "Frozen Mixed Veggies (Pay-Less)", amount: "1/4 cup" },
            { name: "Fresh Spinach (Fresh Thyme, chopped)", amount: "1/2 cup" },
            { name: "Turmeric, Cumin, & Salt (Masala Grocery)", amount: "1/4 tsp each" },
            { name: "Large Egg (Pay-Less)", amount: "1" }
        ],
        steps: [
            "Bring a small pot of water to a boil. Gently add the egg and boil for 6.5 minutes for a soft yolk. Immediately place in cold water, peel, and set aside.",
            "In another small saucepan, bring 1 cup of water to a boil. Add the frozen mixed vegetables, chopped spinach, turmeric, cumin, and salt.",
            "Stir in the rolled oats. Reduce heat to medium-low and cook for 3-4 minutes, stirring frequently, until the oats are thick and savory.",
            "Pour the savory oats into a bowl. Slice the soft-boiled egg in half and place on top. Season with black pepper or hot sauce if desired."
        ],
        efficiencyTip: "This recipe utilizes frozen vegetables, which last forever and ensure zero student food waste."
    },
    {
        id: "oats-overnight-berry",
        name: "Berry Overnight Protein Oats",
        category: "breakfast", categoryLabel: "Breakfast (Oats)",
        protein: 24, calories: 410, cost: 1.25, time: "5 mins prep",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "The ultimate student time-saver. Mix it the night before and grab it straight from the fridge in the morning. Made high-protein with Greek yogurt.",
        ingredients: [
            { name: "Rolled Oats (Fresh Thyme)", amount: "1/2 cup" },
            { name: "Milk (Pay-Less)", amount: "1/2 cup" },
            { name: "Greek Yogurt (Pay-Less)", amount: "1/2 cup" },
            { name: "Frozen Berries (Meijer/Pay-Less)", amount: "1/3 cup" },
            { name: "Honey or Maple Syrup (Pay-Less)", amount: "1 tbsp" }
        ],
        steps: [
            "In a mason jar, small container, or bowl, mix together the rolled oats, milk, Greek yogurt, and honey until fully combined.",
            "Top with the frozen berries. (No need to thaw; they will thaw overnight in the fridge and release delicious sweet juices).",
            "Seal or cover the container and place it in the refrigerator for at least 6 hours (or overnight).",
            "In the morning, stir and eat cold. Add a splash of milk if you prefer a thinner consistency."
        ],
        efficiencyTip: "Buying frozen berries in bulk at Meijer is much cheaper than buying fresh berries, which spoil quickly in a shared fridge."
    },
    {
        id: "pasta-creamy-tofu",
        name: "Creamy Tomato Tofu Pasta",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 32, calories: 620, cost: 1.75, time: "20 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A rich pasta dish featuring whole wheat pasta and pan-seared tofu. The creaminess comes from Greek yogurt folded into hot marinara, creating a high-protein pink sauce.",
        ingredients: [
            { name: "Whole Wheat Pasta (Pay-Less)", amount: "2 oz" },
            { name: "Extra-Firm Tofu (Pay-Less/Fresh Thyme)", amount: "1/2 block (7 oz)" },
            { name: "Marinara Sauce (Pay-Less, jarred)", amount: "1/2 cup" },
            { name: "Greek Yogurt (Pay-Less)", amount: "1/3 cup" },
            { name: "Fresh Spinach (Fresh Thyme)", amount: "1 cup" },
            { name: "Olive Oil & Italian Seasoning", amount: "1 tsp" }
        ],
        steps: [
            "Cook pasta in boiling salted water according to instructions (about 9 mins). Drain and set aside.",
            "Cut tofu into bite-sized cubes. Press lightly with a clean paper towel. Sauté in olive oil with a pinch of salt and Italian seasoning in a skillet for 6-8 minutes until golden.",
            "In a medium saucepan, warm the marinara sauce on low heat. Once warm, turn off the heat completely and stir in the Greek yogurt until smooth and pink.",
            "Toss the hot pasta, seared tofu, and fresh spinach directly into the warm sauce. The spinach will wilt gently. Serve immediately or pack half for tomorrow's lunch."
        ],
        efficiencyTip: "Greek yogurt replaces heavy cream in this recipe, cutting fat, adding 8g of protein, and using up your bulk yogurt tub!"
    },
    {
        id: "pasta-chicken",
        name: "Creamy Tomato Chicken Pasta",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 42, calories: 650, cost: 2.35, time: "15 mins",
        diet: "egg-chicken", dietLabel: "Contains Chicken",
        desc: "An ultra-fast version of our high-protein pasta using pre-cooked shredded rotisserie chicken. Perfect for evenings when you have zero energy to cook.",
        ingredients: [
            { name: "Whole Wheat Pasta (Pay-Less)", amount: "2 oz" },
            { name: "Shredded Rotisserie Chicken (Pay-Less/Meijer)", amount: "4 oz (approx 1 cup)" },
            { name: "Marinara Sauce (Pay-Less)", amount: "1/2 cup" },
            { name: "Greek Yogurt (Pay-Less)", amount: "1/3 cup" },
            { name: "Fresh Spinach (Fresh Thyme)", amount: "1 cup" }
        ],
        steps: [
            "Cook pasta in boiling salted water. Drain.",
            "In a saucepan, heat the marinara sauce on low. Add the shredded rotisserie chicken to heat it through.",
            "Turn off the heat, stir in the Greek yogurt and fresh spinach until smooth and combined.",
            "Add the cooked pasta, toss to coat, and enjoy. Perfect for dividing: eat half tonight, and pack half for tomorrow's lunch!"
        ],
        efficiencyTip: "Using pre-cooked rotisserie chicken cuts cooking time by 10 minutes and completely avoids raw chicken preparation in a shared kitchen."
    },
    {
        id: "chickpea-curry",
        name: "Chickpea & Spinach Coconut Curry",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 18, calories: 540, cost: 1.35, time: "20 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A warm, aromatic South-Asian-inspired curry. Canned chickpeas simmered in coconut milk, onions, tomatoes, and curry powder, loaded with spinach and served over rice.",
        ingredients: [
            { name: "Canned Chickpeas (Pay-Less, rinsed)", amount: "1/2 can" },
            { name: "Light Coconut Milk (Pay-Less, canned)", amount: "1/4 can" },
            { name: "Fresh Spinach (Fresh Thyme)", amount: "1 cup" },
            { name: "Onion & Roma Tomato (Fresh Thyme)", amount: "1/2 onion, 1 tomato" },
            { name: "Curry Powder or Garam Masala (Masala Grocery)", amount: "1 tsp" },
            { name: "Basmati or Ponni Rice (Masala Grocery)", amount: "1 cup cooked" }
        ],
        steps: [
            "Finely dice the onion and tomato. Sauté onion in a pot with 1 tsp oil for 3 mins, then add tomato and cook for another 2 mins.",
            "Add curry powder/garam masala and salt. Cook for 30 seconds until fragrant.",
            "Pour in the rinsed chickpeas and coconut milk. Bring to a simmer, cover, and cook on low heat for 10 minutes.",
            "Stir in the fresh spinach until it wilts (about 1 minute). Serve hot over a bed of cooked rice."
        ],
        efficiencyTip: "Canned chickpeas cost only $0.80 per can, making this one of the most budget-friendly, high-fiber protein meals you can cook."
    },
    {
        id: "scramble-wrap",
        name: "High-Protein Egg & Spinach Wrap",
        category: "lunch", categoryLabel: "Quick Lunch / On-the-Go",
        protein: 28, calories: 490, cost: 1.20, time: "10 mins",
        diet: "egg-chicken", dietLabel: "Contains Eggs",
        desc: "A rapid, warm wrap loaded with scrambled eggs, melted cheese, spinach, and fresh tomatoes inside a whole wheat tortilla.",
        ingredients: [
            { name: "Large Eggs (Pay-Less)", amount: "3" },
            { name: "Fresh Spinach (Fresh Thyme)", amount: "1 cup" },
            { name: "Whole Wheat Tortilla (Pay-Less)", amount: "1 large" },
            { name: "Cheddar Cheese (Pay-Less)", amount: "1 slice" },
            { name: "Roma Tomato (Fresh Thyme, diced)", amount: "1/2" }
        ],
        steps: [
            "Whisk three eggs in a bowl with a pinch of salt and black pepper.",
            "Sauté diced tomato and spinach in a non-stick skillet on medium heat for 2 minutes until the spinach wilts.",
            "Pour in the eggs and stir continuously for 3 minutes to scramble them with the veggies.",
            "Lay the tortilla flat, place the cheese slice in the center, and spoon the warm scrambled eggs on top. Fold in the sides and roll up. Optionally toast the wrap on the hot skillet for 1 minute per side."
        ],
        efficiencyTip: "Eating 3 eggs provides 18g of highly bioavailable protein, and wrapping it makes it portable for class."
    },
    {
        id: "paneer-tikka-wrap",
        name: "Paneer Tikka Skillet Wrap",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 30, calories: 590, cost: 1.95, time: "15 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "Indian paneer cubes and sliced peppers sautéed in a hot skillet with tandoori spices, wrapped in a tortilla with a cooling Greek yogurt spread.",
        ingredients: [
            { name: "Paneer (Masala Indian Grocery)", amount: "100g (3.5 oz)" },
            { name: "Bell Pepper & Onion (Fresh Thyme)", amount: "1/2 pepper, 1/2 onion" },
            { name: "Tandoori or Tikka Masala Spice (Masala Grocery)", amount: "1 tbsp" },
            { name: "Whole Wheat Tortilla (Pay-Less)", amount: "1 large" },
            { name: "Greek Yogurt (Pay-Less, for spread)", amount: "1 tbsp" }
        ],
        steps: [
            "Cut paneer into cubes. Slice the bell pepper and onion into thin strips.",
            "Toss paneer and veggies in a bowl with 1 tsp of oil and the tandoori/tikka spice mix.",
            "Heat a non-stick skillet on high. Sauté the paneer and vegetable mixture for 6-8 minutes, tossing frequently, until veggies are tender-crisp and paneer is seared on the edges.",
            "Spread Greek yogurt onto the tortilla. Fill with paneer tikka, roll tightly, and cut in half."
        ],
        efficiencyTip: "Buying large blocks of frozen paneer at Masala Indian Grocery is highly cost-effective and lasts in the freezer for months."
    },
    {
        id: "mediterranean-bowl-tofu",
        name: "Mediterranean Tofu Salad Bowl",
        category: "lunch", categoryLabel: "Quick Lunch / On-the-Go",
        protein: 26, calories: 480, cost: 1.65, time: "15 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A cold, crisp salad bowl packed with cubed tofu, canned chickpeas, diced cucumbers, and tomatoes, tossed in olive oil and lemon juice, topped with yogurt.",
        ingredients: [
            { name: "Extra-Firm Tofu (Pay-Less/Fresh Thyme)", amount: "1/2 block" },
            { name: "Canned Chickpeas (Pay-Less, rinsed)", amount: "1/2 can" },
            { name: "Cucumber & Tomato (Fresh Thyme, diced)", amount: "1/2 cup each" },
            { name: "Olive Oil & Lemon Juice (Pay-Less)", amount: "1 tbsp" },
            { name: "Greek Yogurt (Pay-Less, as dressing)", amount: "2 tbsp" }
        ],
        steps: [
            "Drain tofu and press out water with a towel. Cut into bite-sized cubes.",
            "In a large bowl or meal-prep container, combine tofu cubes, rinsed chickpeas, diced cucumber, and diced tomatoes.",
            "Whisk olive oil and lemon juice with salt and pepper in a cup, then pour over the bowl and toss.",
            "Top with a dollop of Greek yogurt as a healthy cream dressing. Store in the fridge."
        ],
        efficiencyTip: "This is a cold salad, making it the perfect pack-ahead lunch since you don't need a microwave on campus."
    },
    {
        id: "mediterranean-bowl-chicken",
        name: "Mediterranean Chicken Salad Bowl",
        category: "lunch", categoryLabel: "Quick Lunch / On-the-Go",
        protein: 36, calories: 510, cost: 2.25, time: "10 mins",
        diet: "egg-chicken", dietLabel: "Contains Chicken",
        desc: "A cold, nutritious salad bowl highlighting pre-cooked rotisserie chicken, chickpeas, diced fresh vegetables, and a light dressing.",
        ingredients: [
            { name: "Shredded Rotisserie Chicken (Pay-Less/Meijer)", amount: "4 oz (1 cup)" },
            { name: "Canned Chickpeas (Pay-Less, rinsed)", amount: "1/2 can" },
            { name: "Cucumber & Tomato (Fresh Thyme, diced)", amount: "1/2 cup each" },
            { name: "Olive Oil & Lemon Juice (Pay-Less)", amount: "1 tbsp" },
            { name: "Greek Yogurt (Pay-Less, as dressing)", amount: "2 tbsp" }
        ],
        steps: [
            "Combine pre-cooked shredded rotisserie chicken, rinsed chickpeas, diced cucumber, and diced tomato in a bowl.",
            "Drizzle with olive oil and fresh lemon juice. Season with salt and pepper.",
            "Add a spoonful of Greek yogurt. Mix well and serve immediately or pack for a high-protein lunch."
        ],
        efficiencyTip: "Rotisserie chicken is pre-seasoned, adding immediate roasted flavor to simple cold salad bowls."
    },
    {
        id: "chicken-rice-bowl",
        name: "High-Protein Meal Prep Chicken & Rice",
        category: "lunch", categoryLabel: "Quick Lunch / On-the-Go",
        protein: 48, calories: 550, cost: 2.10, time: "25 mins",
        diet: "egg-chicken", dietLabel: "Contains Chicken",
        desc: "A bodybuilder classic adapted for students. Tender chicken breast cooked with taco seasoning, served over brown rice with black beans and corn.",
        ingredients: [
            { name: "Chicken Breast (Pay-Less)", amount: "6 oz" },
            { name: "Brown Rice (cooked, Pay-Less)", amount: "1 cup" },
            { name: "Black Beans (canned, rinsed)", amount: "1/2 cup" },
            { name: "Canned Corn (rinsed)", amount: "1/4 cup" },
            { name: "Taco Seasoning packet", amount: "1 tbsp" }
        ],
        steps: [
            "Dice chicken breast into bite-sized pieces and toss with taco seasoning.",
            "Heat a skillet with a splash of oil and cook chicken for 7-10 minutes until done.",
            "Assemble bowl with cooked rice, black beans, corn, and chicken.",
            "Garnish with salsa if desired. Excellent for multi-day meal prepping."
        ],
        efficiencyTip: "Meal prepping chicken breast in bulk on Sunday saves hours during the busy academic week."
    },
    {
        id: "lentil-soup-spiced",
        name: "Spiced Red Lentil Soup",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 18, calories: 340, cost: 1.00, time: "25 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A warming, budget-friendly lentil soup spiced with cumin, turmeric, and a squeeze of lemon. Perfect for cold Indiana evenings.",
        ingredients: [
            { name: "Red Lentils (Masala Grocery)", amount: "3/4 cup" },
            { name: "Onion (Fresh Thyme, diced)", amount: "1/2" },
            { name: "Garlic (Fresh Thyme, minced)", amount: "2 cloves" },
            { name: "Canned Diced Tomatoes (Pay-Less)", amount: "1/2 can" },
            { name: "Cumin & Turmeric (Masala Grocery)", amount: "1/2 tsp each" },
            { name: "Vegetable Broth or Water", amount: "2 cups" },
            { name: "Lemon Juice", amount: "1 tbsp" }
        ],
        steps: [
            "Sauté diced onion and garlic in a pot with a drizzle of oil until softened (3 mins).",
            "Add cumin and turmeric, stir for 30 seconds until fragrant.",
            "Add rinsed red lentils, diced tomatoes, and broth. Bring to a boil.",
            "Reduce heat and simmer for 18-20 minutes until lentils are very soft.",
            "Mash slightly with a spoon for a creamy texture. Stir in lemon juice and season with salt."
        ],
        efficiencyTip: "Red lentils cook faster than any other legume — no soaking required. A bag from Masala Grocery costs under $3 and makes 6+ servings."
    },
    {
        id: "egg-fried-rice",
        name: "Quick Egg Fried Rice",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 20, calories: 420, cost: 1.30, time: "10 mins",
        diet: "egg-chicken", dietLabel: "Contains Eggs",
        desc: "Use leftover rice to whip up a savory egg fried rice with frozen veggies and soy sauce in under 10 minutes.",
        ingredients: [
            { name: "Cooked Rice (leftover, Pay-Less)", amount: "1.5 cups" },
            { name: "Large Eggs (Pay-Less)", amount: "2" },
            { name: "Frozen Mixed Veggies (Pay-Less)", amount: "1/2 cup" },
            { name: "Soy Sauce", amount: "1 tbsp" },
            { name: "Sesame Oil (optional)", amount: "1/2 tsp" },
            { name: "Green Onion (Fresh Thyme)", amount: "1 stalk" }
        ],
        steps: [
            "Heat oil in a large skillet or wok over high heat.",
            "Scramble eggs, break into small pieces, and push to side.",
            "Add frozen veggies and cook 2 minutes. Add cold leftover rice.",
            "Toss everything together, add soy sauce and sesame oil. Stir-fry 3 minutes.",
            "Top with sliced green onion and serve immediately."
        ],
        efficiencyTip: "Day-old refrigerated rice fries much better than fresh rice. Always make extra rice specifically for fried rice the next day."
    },
    {
        id: "black-bean-quesadilla",
        name: "Black Bean & Cheese Quesadilla",
        category: "lunch", categoryLabel: "Quick Lunch / On-the-Go",
        protein: 22, calories: 480, cost: 1.40, time: "8 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A crispy, protein-packed quesadilla filled with seasoned black beans, melted cheddar, and a dollop of Greek yogurt as sour cream.",
        ingredients: [
            { name: "Whole Wheat Tortilla (Pay-Less)", amount: "1 large" },
            { name: "Canned Black Beans (Pay-Less, rinsed)", amount: "1/3 can" },
            { name: "Cheddar Cheese (Pay-Less, shredded)", amount: "1/4 cup" },
            { name: "Cumin & Chili Powder", amount: "1/4 tsp each" },
            { name: "Greek Yogurt (as sour cream)", amount: "2 tbsp" }
        ],
        steps: [
            "Mash black beans slightly with a fork, mix in cumin and chili powder.",
            "Spread bean mixture on half the tortilla, top with shredded cheese.",
            "Fold tortilla in half and cook in a dry skillet 2-3 mins per side until golden.",
            "Slice into wedges and serve with Greek yogurt on the side."
        ],
        efficiencyTip: "Canned black beans are the cheapest protein source per gram at Pay-Less. One can makes 2-3 quesadillas."
    },
    {
        id: "banana-smoothie-bowl",
        name: "Banana Protein Smoothie Bowl",
        category: "breakfast", categoryLabel: "Breakfast (Quick)",
        protein: 28, calories: 390, cost: 1.10, time: "5 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A thick, frozen banana smoothie bowl topped with granola and chia seeds. Blends up in 30 seconds for a no-cook high-protein breakfast.",
        ingredients: [
            { name: "Frozen Banana (Fresh Thyme)", amount: "1 large" },
            { name: "Greek Yogurt (Pay-Less)", amount: "3/4 cup" },
            { name: "Milk (Pay-Less)", amount: "1/4 cup" },
            { name: "Peanut Butter (Pay-Less)", amount: "1 tbsp" },
            { name: "Granola or Oats (topping)", amount: "2 tbsp" },
            { name: "Chia Seeds (Fresh Thyme)", amount: "1 tsp" }
        ],
        steps: [
            "Blend frozen banana, Greek yogurt, milk, and peanut butter until thick and smooth.",
            "Pour into a bowl (should be thicker than a drinkable smoothie).",
            "Top with granola, chia seeds, and optional extra banana slices.",
            "Eat immediately with a spoon."
        ],
        efficiencyTip: "Peel and freeze ripe bananas in bulk when they go on sale. They last months and are perfect for instant smoothie bowls."
    },
    {
        id: "tofu-stir-fry",
        name: "Crispy Tofu Veggie Stir Fry",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 26, calories: 400, cost: 1.80, time: "20 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "Press, cube, and pan-fry tofu until golden, then toss with colorful veggies and a simple soy-ginger sauce over rice.",
        ingredients: [
            { name: "Extra-Firm Tofu (Pay-Less/Fresh Thyme)", amount: "1/2 block" },
            { name: "Bell Pepper & Broccoli (Fresh Thyme)", amount: "1 cup mixed" },
            { name: "Soy Sauce", amount: "1.5 tbsp" },
            { name: "Fresh Ginger (grated)", amount: "1 tsp" },
            { name: "Cornstarch", amount: "1 tbsp" },
            { name: "Basmati Rice (cooked)", amount: "1 cup" }
        ],
        steps: [
            "Press tofu for 10 minutes, cube, and toss in cornstarch.",
            "Pan-fry tofu in oil over medium-high heat until golden on all sides (8 mins).",
            "Remove tofu and sauté vegetables in the same pan for 3 mins.",
            "Add soy sauce, ginger, and tofu back. Toss to coat.",
            "Serve over cooked rice."
        ],
        efficiencyTip: "Pressing tofu with a heavy book wrapped in paper towels removes water and makes it crispy without deep frying."
    },
    {
        id: "chicken-burrito-bowl",
        name: "Chicken Burrito Power Bowl",
        category: "lunch", categoryLabel: "Quick Lunch / On-the-Go",
        protein: 42, calories: 560, cost: 2.40, time: "15 mins",
        diet: "egg-chicken", dietLabel: "Contains Chicken",
        desc: "A Chipotle-style burrito bowl made at home for a fraction of the cost. Seasoned chicken, rice, beans, corn, and Greek yogurt crema.",
        ingredients: [
            { name: "Chicken Breast (Pay-Less)", amount: "5 oz" },
            { name: "Brown Rice (cooked)", amount: "1 cup" },
            { name: "Black Beans (canned, rinsed)", amount: "1/4 cup" },
            { name: "Canned Corn (rinsed)", amount: "1/4 cup" },
            { name: "Taco Seasoning", amount: "1 tbsp" },
            { name: "Greek Yogurt (as crema)", amount: "2 tbsp" },
            { name: "Roma Tomato (diced)", amount: "1/2" }
        ],
        steps: [
            "Season diced chicken with taco seasoning and cook in a skillet 7-8 mins.",
            "Layer rice in a bowl, top with chicken, black beans, corn, and diced tomato.",
            "Drizzle with a mixture of Greek yogurt and a squeeze of lime.",
            "Add hot sauce to taste. Can be meal-prepped for 3-4 days."
        ],
        efficiencyTip: "This bowl costs ~$2.40 vs $10+ at Chipotle. Meal prep 4 at once on Sunday to save even more."
    },
    {
        id: "avocado-egg-toast",
        name: "Avocado Toast with Fried Egg",
        category: "breakfast", categoryLabel: "Breakfast (Quick)",
        protein: 18, calories: 350, cost: 1.60, time: "7 mins",
        diet: "egg-chicken", dietLabel: "Contains Eggs",
        desc: "Classic avocado toast elevated with a perfectly fried egg, everything bagel seasoning, and a drizzle of hot sauce.",
        ingredients: [
            { name: "Whole Wheat Bread (Pay-Less)", amount: "2 slices" },
            { name: "Ripe Avocado", amount: "1/2" },
            { name: "Large Egg (Pay-Less)", amount: "1" },
            { name: "Everything Bagel Seasoning", amount: "1/2 tsp" },
            { name: "Lemon Juice", amount: "a squeeze" }
        ],
        steps: [
            "Toast bread slices until golden.",
            "Mash avocado with a fork, mix in lemon juice and salt.",
            "Fry egg sunny-side up in a non-stick pan.",
            "Spread mashed avocado on toast, top with fried egg, and sprinkle with seasoning."
        ],
        efficiencyTip: "Buy avocados slightly unripe and ripen at home to avoid the premium on ripe ones at the store."
    },
    {
        id: "masala-rice-raita",
        name: "Spiced Masala Rice with Raita",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 16, calories: 450, cost: 0.90, time: "20 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "Fragrant basmati rice cooked with whole spices, peas, and onion, served with a cooling yogurt raita. A comforting taste of home.",
        ingredients: [
            { name: "Basmati Rice (Masala Grocery)", amount: "1 cup" },
            { name: "Onion (Fresh Thyme, sliced)", amount: "1/2" },
            { name: "Frozen Peas (Pay-Less)", amount: "1/4 cup" },
            { name: "Cumin Seeds & Bay Leaf (Masala Grocery)", amount: "1/2 tsp + 1" },
            { name: "Turmeric & Garam Masala", amount: "1/4 tsp each" },
            { name: "Greek Yogurt (for raita)", amount: "1/2 cup" },
            { name: "Cucumber (diced, for raita)", amount: "1/4 cup" }
        ],
        steps: [
            "Rinse rice until water runs clear. Soak 10 minutes if possible.",
            "Heat oil, add cumin seeds and bay leaf until they splutter.",
            "Add sliced onion, cook until golden. Add spices and peas.",
            "Add drained rice and 1.5 cups water. Bring to boil, then cover and simmer 12 mins.",
            "Mix yogurt with diced cucumber, cumin, and salt for raita. Serve alongside."
        ],
        efficiencyTip: "A 10 lb bag of basmati from Masala Indian Grocery costs ~$12 and lasts an entire semester."
    },
    {
        id: "pasta-primavera",
        name: "Veggie Pasta Primavera",
        category: "dinner", categoryLabel: "Hearty Dinner / Prep",
        protein: 20, calories: 480, cost: 1.50, time: "18 mins",
        diet: "vegetarian", dietLabel: "Vegetarian",
        desc: "A colorful pasta loaded with seasonal vegetables in a light olive oil and garlic sauce with a generous dusting of parmesan.",
        ingredients: [
            { name: "Whole Wheat Pasta (Pay-Less)", amount: "2 oz" },
            { name: "Zucchini & Bell Pepper (Fresh Thyme)", amount: "1/2 cup each" },
            { name: "Cherry Tomatoes (Fresh Thyme)", amount: "1/2 cup" },
            { name: "Garlic (minced)", amount: "2 cloves" },
            { name: "Olive Oil", amount: "1 tbsp" },
            { name: "Parmesan Cheese (grated)", amount: "2 tbsp" },
            { name: "Fresh Spinach (Fresh Thyme)", amount: "1 cup" }
        ],
        steps: [
            "Cook pasta according to package directions. Reserve 1/4 cup pasta water.",
            "Sauté garlic in olive oil for 30 seconds. Add zucchini and bell pepper, cook 4 mins.",
            "Add cherry tomatoes and spinach, cook until spinach wilts.",
            "Toss in drained pasta with a splash of reserved pasta water. Season generously.",
            "Top with parmesan and serve warm."
        ],
        efficiencyTip: "Pasta water contains starch that helps sauces cling to noodles — always save some before draining."
    }
];
