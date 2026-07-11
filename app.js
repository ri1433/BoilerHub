// BoilerHub — v2.0 | Python-backed persistent storage | All dynamic values
// Run server.py first, then open http://localhost:8765

// ═══════════════════════════════════════════════════════════════════════════════
// 1. STATIC DATA: Recipes, Budget Items, Tips (never changes at runtime)
// ═══════════════════════════════════════════════════════════════════════════════
const recipes = [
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
    }
];

const budgetItems = [
    { id: "eggs",             name: "Large Eggs (18-count)",          store: "Pay-Less",      price: 4.29,  defaultQty: 2,  unit: "pack" },
    { id: "greek-yogurt",     name: "Greek Yogurt (32oz Tub)",        store: "Pay-Less",      price: 3.49,  defaultQty: 3,  unit: "tub" },
    { id: "tofu",             name: "Extra-Firm Tofu (14oz)",         store: "Fresh Thyme",   price: 1.79,  defaultQty: 6,  unit: "block" },
    { id: "paneer",           name: "Frozen Paneer Block (400g)",      store: "Masala Grocery",price: 4.49,  defaultQty: 3,  unit: "pack" },
    { id: "rotisserie-chicken",name:"Rotisserie Cooked Chicken",       store: "Pay-Less",      price: 6.99,  defaultQty: 2,  unit: "chicken" },
    { id: "oats",             name: "Rolled Oats (42oz canister)",    store: "Fresh Thyme",   price: 3.59,  defaultQty: 1,  unit: "canister" },
    { id: "whole-pasta",      name: "Whole Wheat Pasta (16oz)",       store: "Pay-Less",      price: 1.25,  defaultQty: 3,  unit: "box" },
    { id: "marinara",         name: "Marinara Pasta Sauce (24oz)",    store: "Pay-Less",      price: 1.89,  defaultQty: 2,  unit: "jar" },
    { id: "basmati-rice",     name: "Basmati Rice (10lb Bag)",        store: "Masala Grocery",price: 12.99, defaultQty: 1,  unit: "bag" },
    { id: "canned-chickpeas", name: "Canned Chickpeas (15oz)",        store: "Pay-Less",      price: 0.79,  defaultQty: 8,  unit: "can" },
    { id: "coconut-milk",     name: "Canned Coconut Milk (14oz)",     store: "Pay-Less",      price: 1.49,  defaultQty: 3,  unit: "can" },
    { id: "spinach",          name: "Fresh Spinach (16oz Tub)",       store: "Fresh Thyme",   price: 2.99,  defaultQty: 3,  unit: "tub" },
    { id: "frozen-veggies",   name: "Frozen Mixed Veggies (12oz)",    store: "Pay-Less",      price: 1.25,  defaultQty: 4,  unit: "bag" },
    { id: "bananas",          name: "Fresh Bananas (per lb)",         store: "Fresh Thyme",   price: 0.55,  defaultQty: 8,  unit: "lbs" },
    { id: "onions-potatoes",  name: "Onions & Potatoes Combo",        store: "Pay-Less",      price: 5.49,  defaultQty: 1,  unit: "bulk buy" },
    { id: "milk",             name: "Milk (1 Gallon)",                store: "Pay-Less",      price: 2.99,  defaultQty: 2,  unit: "gallon" },
    { id: "peanut-butter",    name: "Creamy Peanut Butter (16oz)",    store: "Pay-Less",      price: 1.99,  defaultQty: 1,  unit: "jar" }
];

const purdueTips = [
    "CityBus Salisbury 4B stops directly in front of Station 21 and drops off right at PMU. Rides are 100% free with your Purdue BoilerCard!",
    "Fresh Thyme's weekly sale ads run Wednesday through the following Wednesday. On Thursdays, both flyers are active — always shop Thursday evenings to stack double discounts!",
    "Since Pay-Less is owned by Kroger, use the Kroger mobile app. Clip digital coupons before checking out for frequent $1.00 off yogurt, bread, and egg deals!",
    "Masala Indian Grocery on Sagamore Pkwy has fresh pre-made Idli/Dosa batter in the fridge. A quick dosa with eggs or paneer is a high-protein, fast meal!",
    "Never buy expensive raw chicken breast. Pay-Less and Meijer sell hot cooked rotisserie chickens for ~$7. Shred & freeze immediately — 4-5 servings at ~$1.40 each.",
    "Meijer's free mPerks rewards app tracks your purchases and gives you cash discounts (e.g. $5 off your next trip) plus weekly coupons."
];

// ═══════════════════════════════════════════════════════════════════════════════
// 2. APPLICATION STATE (populated from server on load)
// ═══════════════════════════════════════════════════════════════════════════════
let activeTab = "dashboard";
let currentTipIndex = 0;
let isCookOnceEatTwice = true;
let checkedGroceries = {};
let customQuantities = {};

// Initialize default quantities
budgetItems.forEach(item => { customQuantities[item.id] = item.defaultQty; });

let plannerState = {
    "Monday":    { breakfast: "oats-pb-banana",       lunch: "pasta-creamy-tofu",        dinner: "pasta-creamy-tofu" },
    "Tuesday":   { breakfast: "oats-pb-banana",       lunch: "pasta-creamy-tofu",        dinner: "scramble-wrap" },
    "Wednesday": { breakfast: "oats-overnight-berry", lunch: "mediterranean-bowl-tofu",  dinner: "mediterranean-bowl-tofu" },
    "Thursday":  { breakfast: "oats-overnight-berry", lunch: "mediterranean-bowl-tofu",  dinner: "paneer-tikka-wrap" },
    "Friday":    { breakfast: "oats-pb-banana",       lunch: "paneer-tikka-wrap",        dinner: "pasta-chicken" },
    "Saturday":  { breakfast: "oats-savory-egg",      lunch: "pasta-chicken",            dinner: "mediterranean-bowl-chicken" },
    "Sunday":    { breakfast: "oats-overnight-berry", lunch: "mediterranean-bowl-chicken",dinner: "chickpea-curry" }
};

let coursesState = [
    { code: "SYS 500", name: "Systems Engineering",              prof: "Dr. A. Smith", loc: "Rawls Hall 2020",  schedule: "Mon/Wed 1:30 PM - 2:45 PM",  credits: 3 },
    { code: "MGMT 600",name: "Financial Management",             prof: "Dr. B. Jones", loc: "Rawls Hall 1010",  schedule: "Tue/Thu 10:30 AM - 11:45 AM",credits: 3 },
    { code: "IE 546",  name: "Economic Decisions in Engineering",prof: "Dr. C. Davis", loc: "Grissom Hall 130", schedule: "Mon/Wed 3:00 PM - 4:15 PM",  credits: 3 }
];

let assignmentsState = [
    { id: "task-1", title: "Homework 1 - Requirements Engineering", course: "SYS 500",       due: "2026-09-10", completed: false },
    { id: "task-2", title: "Case Study 1 - Cash Flow Analysis",     course: "MGMT 600",      due: "2026-09-15", completed: false },
    { id: "task-3", title: "IE 546 Midterm Prep Quiz",              course: "IE 546",        due: "2026-09-22", completed: false },
    { id: "task-4", title: "Purchase Textbooks",                    course: "General Tasks", due: "2026-08-30", completed: true }
];

let calendarEventsState = [
    { id: "cal-e-1",  title: "SYS 500 Class",          type: "class",  day: "Monday",    time: "1:30 PM",  desc: "Rawls 2020" },
    { id: "cal-e-2",  title: "IE 546 Class",            type: "class",  day: "Monday",    time: "3:00 PM",  desc: "Grissom 130" },
    { id: "cal-e-3",  title: "MGMT 600 Class",          type: "class",  day: "Tuesday",   time: "10:30 AM", desc: "Rawls 1010" },
    { id: "cal-e-4",  title: "SYS 500 Class",           type: "class",  day: "Wednesday", time: "1:30 PM",  desc: "Rawls 2020" },
    { id: "cal-e-5",  title: "IE 546 Class",            type: "class",  day: "Wednesday", time: "3:00 PM",  desc: "Grissom 130" },
    { id: "cal-e-6",  title: "MGMT 600 Class",          type: "class",  day: "Thursday",  time: "10:30 AM", desc: "Rawls 1010" },
    { id: "cal-e-7",  title: "Trash & Recycling Duty",  type: "chore",  day: "Tuesday",   time: "7:00 PM",  desc: "Rishith's turn this week" },
    { id: "cal-e-8",  title: "Kitchen Counter Wipe",    type: "chore",  day: "Thursday",  time: "6:00 PM",  desc: "Rotate: Rishith & B" },
    { id: "cal-e-9",  title: "Common Room Vacuuming",   type: "chore",  day: "Saturday",  time: "11:00 AM", desc: "Shared deep clean" },
    { id: "cal-e-10", title: "Fridge Shelf Wipe",       type: "chore",  day: "Sunday",    time: "5:00 PM",  desc: "Shared chore" }
];

let expensesState = [
    { id: "exp-1", desc: "Purdue Bookstore Textbooks",  amount: 145.00, category: "academic", date: "2026-08-25" },
    { id: "exp-2", desc: "Boba Tea at State Street",    amount: 6.50,   category: "dining",   date: "2026-08-27" },
    { id: "exp-3", desc: "Target Run (Indian Spices)",  amount: 18.50,  category: "misc",     date: "2026-08-28" }
];

let fixedCostsState = { rent: 650, utilities: 50, internet: 20, budget_limit: 1000 };

// Job Tracker State
let jobsState = [];
let jobSettingsState = { role: "Product Management Intern", location: "USA", term: "Spring 2027", keywords: ["product management", "PM intern", "product intern", "APM", "associate product manager"], jobTypes: ["remote", "onsite", "hybrid"], autoScrape: true };
let jobListingsState = [];
let lastSeenListingIds = new Set();


// ═══════════════════════════════════════════════════════════════════════════════
// 3. SERVER PERSISTENCE ENGINE  (replaces localStorage)
// ═══════════════════════════════════════════════════════════════════════════════
const SERVER_URL = "http://localhost:8765";
let serverAvailable = false;

async function serverSave(key, value) {
    if (!serverAvailable) return;
    try {
        await fetch(`${SERVER_URL}/api/save`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key, value })
        });
    } catch (e) {
        console.warn("[BoilerHub] Server save failed — is server.py running?", e.message);
    }
}

async function serverLoad() {
    try {
        const resp = await fetch(`${SERVER_URL}/api/load`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        serverAvailable = true;
        return await resp.json();
    } catch (e) {
        console.warn("[BoilerHub] Server not reachable — running in demo mode (data won't persist).", e.message);
        showServerBanner(false);
        serverAvailable = false;
        return null;
    }
}

function showServerBanner(connected) {
    const existing = document.getElementById("server-banner");
    if (existing) existing.remove();
    if (connected) return; // Only show if NOT connected

    const banner = document.createElement("div");
    banner.id = "server-banner";
    banner.style.cssText = `
        position: fixed; bottom: 16px; right: 16px; z-index: 9999;
        background: #1e293b; border: 1px solid #f59e0b; border-radius: 10px;
        padding: 12px 16px; max-width: 320px; font-size: 12px;
        color: #94a3b8; display: flex; gap: 10px; align-items: flex-start;
        box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    `;
    banner.innerHTML = `
        <span style="font-size:20px;">⚠️</span>
        <div>
            <strong style="color:#f59e0b;">Server not running</strong><br>
            Data won't persist across refreshes.<br>
            Run <code style="background:#0f172a;padding:2px 6px;border-radius:4px;">python3 server.py</code> then open <a href="http://localhost:8765" style="color:#60a5fa;">localhost:8765</a>
        </div>
        <button onclick="this.parentElement.remove()" style="background:none;border:none;color:#64748b;cursor:pointer;font-size:16px;line-height:1;">×</button>
    `;
    document.body.appendChild(banner);
}

// Batch save all state to server
async function saveAllState() {
    await Promise.all([
        serverSave("planner", plannerState),
        serverSave("expenses", expensesState),
        serverSave("fixed_costs", fixedCostsState),
        serverSave("courses", coursesState),
        serverSave("assignments", assignmentsState),
        serverSave("calendar", calendarEventsState),
        serverSave("groceries_checked", checkedGroceries),
        serverSave("quantities", customQuantities),
        serverSave("jobs", jobsState),
        serverSave("job_settings", jobSettingsState),
        serverSave("job_listings", jobListingsState)
    ]);
}

// Apply server data to state
function applyServerData(data) {
    if (!data) return;
    if (data.planner) plannerState = data.planner;
    if (data.courses) coursesState = data.courses;
    if (data.assignments) assignmentsState = data.assignments;
    if (data.calendar) calendarEventsState = data.calendar;
    if (data.expenses) expensesState = data.expenses;
    if (data.fixed_costs) fixedCostsState = data.fixed_costs;
    if (data.groceries_checked) checkedGroceries = data.groceries_checked;
    if (data.quantities && Object.keys(data.quantities).length > 0) {
        customQuantities = data.quantities;
    }
    if (data.jobs) jobsState = data.jobs;
    if (data.job_settings) jobSettingsState = data.job_settings;
    if (data.job_listings) jobListingsState = data.job_listings;
    // Initialize last seen listing IDs
    lastSeenListingIds = new Set(jobListingsState.map(l => l.id));
}


// ═══════════════════════════════════════════════════════════════════════════════
// 4. INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════════
const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

document.addEventListener("DOMContentLoaded", async () => {
    // 1. Load data from server (falls back to defaults if server offline)
    const serverData = await serverLoad();
    applyServerData(serverData);
    if (serverAvailable) showServerBanner(true);

    // 2. Navigation
    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => switchTab(item.getAttribute("data-tab")));
    });

    const sidebarToggle = document.getElementById("sidebar-toggle");
    if (sidebarToggle) {
        sidebarToggle.addEventListener("click", () => {
            document.querySelector(".sidebar").classList.toggle("collapsed");
        });
    }

    // 3. Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    // 4. Tip rotation
    const nextTipBtn = document.getElementById("next-tip-btn");
    if (nextTipBtn) nextTipBtn.addEventListener("click", showNextTip);

    // 5. Planner controls
    const cookToggle = document.getElementById("cook-once-eat-twice-toggle");
    if (cookToggle) {
        cookToggle.checked = isCookOnceEatTwice;
        cookToggle.addEventListener("change", e => {
            isCookOnceEatTwice = e.target.checked;
            if (isCookOnceEatTwice) applyCookOnceEatTwiceLogic();
            saveAllState();
        });
    }
    bindEl("clear-planner-btn", "click", clearPlanner);
    bindEl("export-grocery-btn", "click", () => switchTab("groceries"));
    bindEl("reset-checklist-btn", "click", resetGroceryChecklist);

    // 6. Recipe book filters
    bindEl("recipe-search-input", "input", filterRecipes);
    bindEl("filter-category", "change", filterRecipes);
    bindEl("filter-protein", "change", filterRecipes);
    bindEl("filter-diet", "change", filterRecipes);

    // 7. Modals
    bindEl("modal-close-btn", "click", closeRecipeModal);
    bindEl("selector-close-btn", "click", closeSelectorModal);
    bindEl("assignment-close-btn", "click", closeAssignmentModal);
    bindEl("assignment-form", "submit", saveAssignment);
    bindEl("assignment-delete-btn", "click", deleteAssignmentFromModal);

    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", e => {
            if (e.target.classList.contains("modal-overlay")) {
                closeRecipeModal();
                closeSelectorModal();
                closeAssignmentModal();
            }
        });
    });

    // 8. Grocery store tabs
    document.querySelectorAll(".store-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => switchStoreTab(btn.getAttribute("data-store")));
    });

    // 9. Academics
    bindEl("add-course-form", "submit", handleAddCourse);
    bindEl("clear-completed-tasks-btn", "click", clearCompletedAssignments);
    bindEl("dash-go-academics", "click", () => switchTab("academics"));

    // 10. Calendar
    bindEl("add-event-form", "submit", handleAddCalendarEvent);
    bindEl("calendar-event-filter", "change", renderVisualCalendar);

    // 11. Finances
    bindEl("add-expense-form", "submit", handleAddExpense);
    bindEl("fixed-costs-form", "submit", handleUpdateFixedCosts);
    bindEl("clear-ledger-btn", "click", handleResetLedger);

    // 12. Data Center — now uses server CSV exports
    bindEl("csv-export-meals",     "click", () => downloadCSV("meals"));
    bindEl("csv-export-classes",   "click", () => downloadCSV("classes"));
    bindEl("csv-export-calendar",  "click", () => downloadCSV("calendar"));
    bindEl("csv-export-expenses",  "click", () => downloadCSV("expenses"));
    bindEl("csv-export-assignments","click", () => downloadCSV("assignments"));
    bindEl("csv-export-jobs",      "click", () => downloadCSV("jobs"));
    bindEl("csv-export-job-listings","click", () => downloadCSV("job_listings"));
    bindEl("csv-import-submit",    "click", handleCSVImport);
    bindEl("clear-local-db-btn",   "click", handleResetAllData);

    // 13. Dashboard CLICKABLE STAT CARDS
    bindEl("stat-card-protein", "click", () => switchTab("planner"));
    bindEl("stat-card-budget",  "click", () => switchTab("expenses"));
    bindEl("stat-card-classes", "click", () => switchTab("academics"));
    bindEl("stat-card-jobs",    "click", () => switchTab("jobs"));

    // 14. Pre-fill form defaults
    setVal("cost-rent",      fixedCostsState.rent);
    setVal("cost-utilities", fixedCostsState.utilities);
    setVal("cost-internet",  fixedCostsState.internet);

    const todayStr = new Date().toISOString().substring(0, 10);
    setVal("assignment-due", todayStr);
    setVal("expense-date-input", todayStr);

    // 15. Initial renders
    renderPurdueTip();
    renderPlanner();
    renderRecipeBook();
    renderGroceryChecklist();
    renderBudgetCalculator();
    renderCoursesHub();
    renderVisualCalendar();
    renderExpensesLedger();
    updateDashboardStats();

    // 16. Job Tracker initialization
    bindEl("add-job-form", "submit", handleAddJob);
    bindEl("save-job-settings-btn", "click", handleSaveJobSettings);
    bindEl("job-pipeline-filter", "change", renderJobPipeline);
    bindEl("refresh-listings-btn", "click", refreshJobListings);
    const jobStatusSelect = document.getElementById("job-status-input");
    if (jobStatusSelect) {
        jobStatusSelect.addEventListener("change", () => {
            const fields = document.getElementById("job-interview-fields");
            if (fields) fields.style.display = jobStatusSelect.value === "interview" ? "flex" : "none";
        });
    }
    renderJobSettings();
    renderJobPipeline();
    renderJobListingsFeed();
    initJobNotifications();
});

// Null-safe element bind helper
function bindEl(id, event, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, fn);
}

function setVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val;
}


// ═══════════════════════════════════════════════════════════════════════════════
// 5. CSV DOWNLOAD (via server endpoint)
// ═══════════════════════════════════════════════════════════════════════════════
function downloadCSV(type) {
    if (serverAvailable) {
        window.location.href = `${SERVER_URL}/api/export/${type}`;
    } else {
        // Fallback: generate inline CSV
        const csv = buildInlineCSV(type);
        const blob = new Blob(["\ufeff" + csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `BoilerHub_${type}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

function buildInlineCSV(type) {
    const rows = [];
    if (type === "expenses") {
        rows.push(["Description", "Amount ($)", "Category", "Date"]);
        expensesState.forEach(e => rows.push([e.desc, e.amount, e.category, e.date]));
    } else if (type === "classes") {
        rows.push(["Code", "Name", "Professor", "Location", "Schedule", "Credits"]);
        coursesState.forEach(c => rows.push([c.code, c.name, c.prof, c.loc, c.schedule, c.credits]));
    } else if (type === "calendar") {
        rows.push(["Title", "Type", "Day", "Time", "Details"]);
        calendarEventsState.forEach(e => rows.push([e.title, e.type, e.day, e.time, e.desc]));
    } else if (type === "meals") {
        rows.push(["Day", "Breakfast", "Lunch", "Dinner"]);
        daysOfWeek.forEach(day => {
            const d = plannerState[day] || {};
            rows.push([day, d.breakfast || "", d.lunch || "", d.dinner || ""]);
        });
    } else if (type === "assignments") {
        rows.push(["Title", "Course", "Due Date", "Completed"]);
        assignmentsState.forEach(a => rows.push([a.title, a.course, a.due, a.completed ? "Yes" : "No"]));
    }
    return rows.map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
}

function parseCSV(text) {
    const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) return [];
    const headers = lines[0].split(",").map(h => h.replace(/^["']|["']$/g, "").trim());
    const data = [];
    for (let i = 1; i < lines.length; i++) {
        let cols = [], insideQuote = false, entry = "", line = lines[i];
        for (let ci = 0; ci < line.length; ci++) {
            const ch = line[ci];
            if (ch === '"' || ch === "'") { insideQuote = !insideQuote; }
            else if (ch === "," && !insideQuote) { cols.push(entry.trim()); entry = ""; }
            else { entry += ch; }
        }
        cols.push(entry.trim());
        const row = {};
        headers.forEach((h, idx) => { row[h] = (cols[idx] || "").replace(/^["']|["']$/g, ""); });
        data.push(row);
    }
    return data;
}


// ═══════════════════════════════════════════════════════════════════════════════
// 6. TAB CONTROL & THEME
// ═══════════════════════════════════════════════════════════════════════════════
function switchTab(tabId) {
    activeTab = tabId;
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
    });
    document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.toggle("active", pane.id === tabId);
    });

    const titles = {
        dashboard:  { title: "Dashboard",              desc: "Welcome back! Here is your high-protein overview for today." },
        planner:    { title: "Weekly Meal Planner",    desc: "Plan your meals. Mon–Sun nutrition auto-tallies." },
        recipes:    { title: "Recipe Book",            desc: "Discover high-protein, student-friendly, low-waste recipes." },
        groceries:  { title: "Grocery List",           desc: "Shopping checklist auto-generated from your planned meals, grouped by store." },
        academics:  { title: "Academic Hub",           desc: "Track your core MEM classes, schedules, locations, and homework." },
        calendar:   { title: "Calendar & Schedule",    desc: "Track class times, assignment deadlines, and shared roommate chores." },
        expenses:   { title: "Expense Ledger",         desc: "Track rent, utilities, grocery budgets, and variable student spending." },
        datacenter: { title: "Data Center",            desc: "Export to Excel (CSV) or import data from saved spreadsheets." },
        jobs:       { title: "Job Tracker",             desc: "Track applications, interviews, and auto-scraped PM internship listings." }
    };

    const t = titles[tabId] || { title: tabId, desc: "" };
    const titleEl = document.getElementById("current-tab-title");
    const descEl  = document.getElementById("current-tab-desc");
    if (titleEl) titleEl.textContent = t.title;
    if (descEl)  descEl.textContent  = t.desc;

    // Re-renders on tab switch
    if (tabId === "groceries")  renderGroceryChecklist();
    if (tabId === "calendar")   renderVisualCalendar();
    if (tabId === "academics")  renderCoursesHub();
    if (tabId === "expenses")  { renderExpensesLedger(); renderBudgetCalculator(); }
    if (tabId === "dashboard")  updateDashboardStats();
    if (tabId === "jobs")      { renderJobPipeline(); renderJobListingsFeed(); renderJobSettings(); }

    const vp = document.querySelector(".content-viewport");
    if (vp) vp.scrollTop = 0;
}

function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains("dark-theme");
    body.classList.toggle("dark-theme", !isDark);
    body.classList.toggle("light-theme",  isDark);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.innerHTML = `<span class="material-symbols-outlined">${isDark ? "dark_mode" : "light_mode"}</span>`;
}

function renderPurdueTip() {
    const el = document.querySelector(".tip-content");
    if (el) el.textContent = `"${purdueTips[currentTipIndex]}"`;
}

function showNextTip() {
    currentTipIndex = (currentTipIndex + 1) % purdueTips.length;
    renderPurdueTip();
}


// ═══════════════════════════════════════════════════════════════════════════════
// 7. MEAL PLANNER
// ═══════════════════════════════════════════════════════════════════════════════
function renderPlanner() {
    const container = document.getElementById("planner-days-container");
    if (!container) return;
    container.innerHTML = "";

    daysOfWeek.forEach(day => {
        const dayPlan = plannerState[day] || { breakfast: null, lunch: null, dinner: null };
        const row = document.createElement("div");
        row.className = "planner-grid-row";

        const dayCol = document.createElement("div");
        dayCol.className = "planner-day-col";
        const isToday = day === getTodayName();
        dayCol.innerHTML = `<span class="planner-day-name">${day}</span>${isToday ? '<span class="badge badge-gold mt-1">Today</span>' : '<span class="planner-day-sub">Fall 2026</span>'}`;
        row.appendChild(dayCol);

        ["breakfast", "lunch", "dinner"].forEach(mealType => {
            const recipeId = dayPlan[mealType];
            const recipeObj = recipes.find(r => r.id === recipeId);
            const mealCol = document.createElement("div");
            mealCol.className = "planner-meal-slot";
            mealCol.setAttribute("data-day", day);
            mealCol.setAttribute("data-meal", mealType);

            let isLeftoverSlot = false;
            if (isCookOnceEatTwice && mealType === "lunch") {
                const prevDay = getPreviousDay(day);
                if (plannerState[prevDay] && plannerState[prevDay].dinner === recipeId && recipeId) isLeftoverSlot = true;
            }

            if (recipeObj) {
                mealCol.innerHTML = `
                    <div class="planner-meal-title text-sm">${recipeObj.name}</div>
                    <div class="flex-row justify-between align-center mt-1">
                        <span class="planner-meal-protein">${recipeObj.protein}g Protein</span>
                        ${isLeftoverSlot ? '<span class="badge badge-blue text-xs" style="padding:1px 4px;font-size:9px;">Leftovers</span>' : ''}
                    </div>`;
            } else {
                mealCol.innerHTML = `<div class="planner-meal-empty text-muted"><span class="material-symbols-outlined">add_circle</span><span>Add Meal</span></div>`;
            }
            mealCol.addEventListener("click", () => openSelectorModal(day, mealType));
            row.appendChild(mealCol);
        });

        const statsCol = document.createElement("div");
        statsCol.className = "planner-day-protein-col";
        const dp = calculateDailyProtein(day);
        const cls = dp >= 80 ? "text-green" : dp >= 50 ? "text-gold" : "text-red";
        statsCol.innerHTML = `<span class="planner-day-protein-val ${cls}">${dp}g</span><span class="text-xs text-muted">Protein</span>`;
        row.appendChild(statsCol);
        container.appendChild(row);
    });
}

function calculateDailyProtein(day) {
    const dayPlan = plannerState[day];
    if (!dayPlan) return 0;
    return ["breakfast", "lunch", "dinner"].reduce((total, meal) => {
        const r = recipes.find(r => r.id === dayPlan[meal]);
        return total + (r ? r.protein : 0);
    }, 0);
}

function getPreviousDay(day) {
    const idx = daysOfWeek.indexOf(day);
    return idx === 0 ? "Sunday" : daysOfWeek[idx - 1];
}

function getNextDay(day) {
    const idx = daysOfWeek.indexOf(day);
    return idx === 6 ? "Monday" : daysOfWeek[idx + 1];
}

function getTodayName() {
    return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()];
}

function applyCookOnceEatTwiceLogic() {
    daysOfWeek.forEach(day => {
        const nextDay = getNextDay(day);
        if (plannerState[day] && plannerState[day].dinner) {
            plannerState[nextDay].lunch = plannerState[day].dinner;
        }
    });
    saveAllState();
    renderPlanner();
    updateDashboardStats();
    renderGroceryChecklist();
}

// Meal Selector Modal
let currentSelectorDay = "", currentSelectorMeal = "";

function openSelectorModal(day, mealType) {
    currentSelectorDay = day;
    currentSelectorMeal = mealType;
    const modal = document.getElementById("selector-modal");
    const label = document.getElementById("selector-slot-label");
    const listContainer = document.getElementById("selector-list");
    if (!modal || !label || !listContainer) return;

    label.textContent = `Choose a meal for ${day} ${mealType.charAt(0).toUpperCase() + mealType.slice(1)}`;
    listContainer.innerHTML = "";

    const clearBtn = document.createElement("button");
    clearBtn.className = "selector-option-btn";
    clearBtn.innerHTML = `<div><span class="selector-option-title text-red">Clear Slot</span><span class="selector-option-meta display-block">Leave this slot empty</span></div><span class="material-symbols-outlined text-red">remove_circle</span>`;
    clearBtn.addEventListener("click", () => selectMealForPlanner(null));
    listContainer.appendChild(clearBtn);

    const filtered = mealType === "breakfast" ? recipes.filter(r => r.category === "breakfast") : recipes.filter(r => r.category !== "breakfast");
    filtered.forEach(recipe => {
        const btn = document.createElement("button");
        btn.className = "selector-option-btn";
        btn.innerHTML = `<div><span class="selector-option-title">${recipe.name}</span><span class="selector-option-meta display-block">${recipe.time} • $${recipe.cost.toFixed(2)}/serv</span></div><span class="selector-option-prot">${recipe.protein}g P</span>`;
        btn.addEventListener("click", () => selectMealForPlanner(recipe.id));
        listContainer.appendChild(btn);
    });
    modal.classList.add("active");
}

function closeSelectorModal() {
    const modal = document.getElementById("selector-modal");
    if (modal) modal.classList.remove("active");
}

function selectMealForPlanner(recipeId) {
    if (!plannerState[currentSelectorDay]) plannerState[currentSelectorDay] = {};
    plannerState[currentSelectorDay][currentSelectorMeal] = recipeId;
    if (isCookOnceEatTwice && currentSelectorMeal === "dinner") {
        const nextDay = getNextDay(currentSelectorDay);
        if (!plannerState[nextDay]) plannerState[nextDay] = {};
        plannerState[nextDay].lunch = recipeId;
    }
    saveAllState();
    closeSelectorModal();
    renderPlanner();
    updateDashboardStats();
    renderGroceryChecklist();
}

function clearPlanner() {
    if (confirm("Reset your weekly meal planner?")) {
        daysOfWeek.forEach(day => { plannerState[day] = { breakfast: null, lunch: null, dinner: null }; });
        saveAllState();
        renderPlanner();
        updateDashboardStats();
        renderGroceryChecklist();
    }
}


// ═══════════════════════════════════════════════════════════════════════════════
// 8. RECIPE BOOK — FIXED
// ═══════════════════════════════════════════════════════════════════════════════
function renderRecipeBook(filteredList) {
    if (!filteredList) filteredList = recipes;
    const container = document.getElementById("recipe-list-container");
    if (!container) return;
    container.innerHTML = "";

    if (filteredList.length === 0) {
        container.innerHTML = `<div class="card w-full text-center text-muted" style="grid-column:1/-1;padding:24px;">No recipes matched your search criteria.</div>`;
        return;
    }

    filteredList.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "card recipe-card";
        const badgeColor = recipe.diet === "egg-chicken" ? "badge-blue" : "badge-green";
        card.innerHTML = `
            <div class="recipe-header">
                <span class="recipe-category">${recipe.categoryLabel}</span>
                <span class="badge ${badgeColor}">${recipe.dietLabel}</span>
            </div>
            <h4 class="recipe-title">${recipe.name}</h4>
            <p class="text-xs text-muted mb-4">${recipe.desc.substring(0, 100)}...</p>
            <div class="recipe-meta-row">
                <div class="recipe-meta-item"><span class="material-symbols-outlined icon-inline">schedule</span><span>${recipe.time}</span></div>
                <div class="recipe-meta-item"><span class="material-symbols-outlined icon-inline">dining</span><span>${recipe.calories} kcal</span></div>
            </div>
            <div class="recipe-footer">
                <span class="recipe-protein-tag">${recipe.protein}g Protein</span>
                <span class="recipe-cost-tag">$${recipe.cost.toFixed(2)}/serv</span>
            </div>`;
        card.style.cursor = "pointer";
        card.addEventListener("click", () => openRecipeModal(recipe.id));
        container.appendChild(card);
    });
}

function filterRecipes() {
    const search = (document.getElementById("recipe-search-input")?.value || "").toLowerCase();
    const cat    = document.getElementById("filter-category")?.value || "all";
    const prot   = document.getElementById("filter-protein")?.value || "all";
    const diet   = document.getElementById("filter-diet")?.value || "all";

    const filtered = recipes.filter(recipe => {
        const matchSearch = recipe.name.toLowerCase().includes(search) ||
                            recipe.desc.toLowerCase().includes(search) ||
                            recipe.ingredients.some(i => i.name.toLowerCase().includes(search));
        const matchCat  = cat === "all" || recipe.category === cat;
        const matchProt = prot === "all" ? true : prot === "high" ? recipe.protein > 25 : (recipe.protein >= 15 && recipe.protein <= 25);
        const matchDiet = diet === "all" || recipe.diet === diet;
        return matchSearch && matchCat && matchProt && matchDiet;
    });
    renderRecipeBook(filtered);
}

function openRecipeModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    const modal   = document.getElementById("recipe-modal");
    const content = document.getElementById("modal-content-area");
    if (!modal || !content) return;

    const badgeColor = recipe.diet === "egg-chicken" ? "badge-blue" : "badge-green";
    content.innerHTML = `
        <div class="recipe-modal-hdr">
            <span class="recipe-category">${recipe.categoryLabel}</span>
            <h3 class="recipe-modal-title">${recipe.name}</h3>
            <span class="badge ${badgeColor} mt-2">${recipe.dietLabel}</span>
        </div>
        <div class="recipe-modal-stat-grid">
            <div class="recipe-modal-stat-box"><span class="recipe-modal-stat-lbl">Protein</span><span class="recipe-modal-stat-val text-gold font-bold">${recipe.protein}g</span></div>
            <div class="recipe-modal-stat-box"><span class="recipe-modal-stat-lbl">Calories</span><span class="recipe-modal-stat-val text-blue">${recipe.calories}</span></div>
            <div class="recipe-modal-stat-box"><span class="recipe-modal-stat-lbl">Prep Time</span><span class="recipe-modal-stat-val text-orange">${recipe.time}</span></div>
            <div class="recipe-modal-stat-box"><span class="recipe-modal-stat-lbl">Est. Cost</span><span class="recipe-modal-stat-val text-green">$${recipe.cost.toFixed(2)}</span></div>
        </div>
        <p class="text-sm text-muted mb-6">${recipe.desc}</p>
        <div class="recipe-section-title"><span class="material-symbols-outlined">shopping_basket</span><span>Ingredients</span></div>
        <div class="recipe-ingredients-list mb-6">
            ${recipe.ingredients.map(ing => `<div class="recipe-ingredient-item"><span>${ing.name}</span><span class="font-semibold text-muted">${ing.amount}</span></div>`).join("")}
        </div>
        <div class="recipe-section-title"><span class="material-symbols-outlined">flatware</span><span>Step-by-Step Instructions</span></div>
        <div class="recipe-steps-list mb-6">
            ${recipe.steps.map((step, i) => `<div class="recipe-step-item"><span class="recipe-step-num">${i+1}</span><span>${step}</span></div>`).join("")}
        </div>
        <div class="card bg-gold-dark border-gold p-4 mt-6">
            <div class="flex-row gap-2 align-center"><span class="material-symbols-outlined text-gold">savings</span><strong class="text-sm text-gold">Student Efficiency Tip</strong></div>
            <p class="text-xs text-muted mt-2">${recipe.efficiencyTip}</p>
        </div>`;
    modal.classList.add("active");
}

function closeRecipeModal() {
    const modal = document.getElementById("recipe-modal");
    if (modal) modal.classList.remove("active");
}


// ═══════════════════════════════════════════════════════════════════════════════
// 9. GROCERY CHECKLIST
// ═══════════════════════════════════════════════════════════════════════════════
function renderGroceryChecklist() {
    const listContainer = document.getElementById("grocery-checklist-sections");
    if (!listContainer) return;
    listContainer.innerHTML = "";

    const mealCounts = {};
    daysOfWeek.forEach(day => {
        ["breakfast", "lunch", "dinner"].forEach(meal => {
            const id = plannerState[day]?.[meal];
            if (id) mealCounts[id] = (mealCounts[id] || 0) + 1;
        });
    });

    const ingredientStoreMap = {}, ingredientUnitMap = {};
    budgetItems.forEach(item => {
        ingredientStoreMap[item.name.toLowerCase()] = item.store;
        ingredientUnitMap[item.name.toLowerCase()] = item.unit;
    });

    const gathered = {};
    Object.keys(mealCounts).forEach(recipeId => {
        const count = mealCounts[recipeId];
        const recipe = recipes.find(r => r.id === recipeId);
        if (!recipe) return;
        recipe.ingredients.forEach(ing => {
            const staple = findStapleItem(ing.name);
            if (staple) {
                const fraction = getIngredientFraction(ing.name, ing.amount, staple.id);
                gathered[staple.name] = (gathered[staple.name] || 0) + (fraction * count);
            }
        });
    });

    ["Fresh Thyme", "Pay-Less", "Masala Grocery"].forEach(store => {
        const section = document.createElement("div");
        section.className = "grocery-store-section";
        const icon = store === "Fresh Thyme" ? "directions_walk" : store === "Pay-Less" ? "directions_bus" : "lunch_dining";
        section.innerHTML = `<div class="grocery-store-title"><span class="material-symbols-outlined text-gold">${icon}</span><span>${store} Group</span></div><div class="grocery-checklist" id="checklist-${store.replace(/ /g,"-")}"></div>`;

        const itemsBox = section.querySelector(".grocery-checklist");
        let count = 0;

        Object.keys(gathered).forEach(name => {
            const itemStore = ingredientStoreMap[name.toLowerCase()] || "Pay-Less";
            if (itemStore !== store) return;
            const totalRaw = gathered[name];
            const unit = ingredientUnitMap[name.toLowerCase()] || "units";
            let displayQty = "";
            if (["pack","tub","block","canister","box","jar","can","bag","chicken"].includes(unit)) {
                const v = Math.ceil(totalRaw);
                displayQty = `${v} ${unit}${v > 1 && !unit.endsWith("s") ? "s" : ""}`;
            } else if (unit === "lbs") {
                displayQty = `${totalRaw.toFixed(1)} lbs`;
            } else {
                displayQty = `${Math.ceil(totalRaw)} ${unit}`;
            }

            const isChecked = checkedGroceries[name] || false;
            const label = document.createElement("label");
            label.className = "grocery-checkbox-label";
            label.innerHTML = `<input type="checkbox" ${isChecked ? "checked" : ""}><span class="grocery-item-text" style="${isChecked ? "text-decoration:line-through;color:var(--text-muted);" : ""}">${name}</span><span class="grocery-item-qty">${displayQty}</span>`;
            label.querySelector("input").addEventListener("change", e => {
                checkedGroceries[name] = e.target.checked;
                serverSave("groceries_checked", checkedGroceries);
                label.querySelector(".grocery-item-text").style.textDecoration = e.target.checked ? "line-through" : "none";
                label.querySelector(".grocery-item-text").style.color = e.target.checked ? "var(--text-muted)" : "var(--text)";
            });
            itemsBox.appendChild(label);
            count++;
        });

        if (count > 0) listContainer.appendChild(section);
    });

    if (listContainer.children.length === 0) {
        listContainer.innerHTML = `<div class="card text-center p-6 text-muted"><span class="material-symbols-outlined text-4xl mb-2">restaurant</span><p>Add meals in the Weekly Planner to generate your grocery list.</p></div>`;
    }
}

function findStapleItem(ingName) {
    const n = ingName.toLowerCase();
    if (n.includes("egg"))           return budgetItems.find(i => i.id === "eggs");
    if (n.includes("greek yogurt"))  return budgetItems.find(i => i.id === "greek-yogurt");
    if (n.includes("tofu"))          return budgetItems.find(i => i.id === "tofu");
    if (n.includes("paneer"))        return budgetItems.find(i => i.id === "paneer");
    if (n.includes("chicken"))       return budgetItems.find(i => i.id === "rotisserie-chicken");
    if (n.includes("oat"))           return budgetItems.find(i => i.id === "oats");
    if (n.includes("pasta") && n.includes("wheat")) return budgetItems.find(i => i.id === "whole-pasta");
    if (n.includes("marinara") || n.includes("sauce")) return budgetItems.find(i => i.id === "marinara");
    if (n.includes("rice"))          return budgetItems.find(i => i.id === "basmati-rice");
    if (n.includes("chickpea"))      return budgetItems.find(i => i.id === "canned-chickpeas");
    if (n.includes("coconut milk"))  return budgetItems.find(i => i.id === "coconut-milk");
    if (n.includes("spinach"))       return budgetItems.find(i => i.id === "spinach");
    if (n.includes("veggie") || n.includes("vegetables")) return budgetItems.find(i => i.id === "frozen-veggies");
    if (n.includes("banana"))        return budgetItems.find(i => i.id === "bananas");
    if (n.includes("onion") || n.includes("tomato")) return budgetItems.find(i => i.id === "onions-potatoes");
    if (n.includes("milk"))          return budgetItems.find(i => i.id === "milk");
    if (n.includes("peanut butter")) return budgetItems.find(i => i.id === "peanut-butter");
    return null;
}

function getIngredientFraction(name, amount, id) {
    const a = amount.toLowerCase();
    if (id === "eggs")          return a.includes("3") ? 3/18 : 1/18;
    if (id === "greek-yogurt")  return a.includes("1/2") ? 0.125 : a.includes("1/3") ? 0.08 : 0.05;
    if (id === "tofu")          return 0.5;
    if (id === "paneer")        return 0.25;
    if (id === "rotisserie-chicken") return 0.25;
    if (id === "oats")          return 0.03;
    if (id === "whole-pasta")   return 0.125;
    if (id === "marinara")      return 0.16;
    if (id === "basmati-rice")  return 0.01;
    if (id === "canned-chickpeas") return 0.5;
    if (id === "coconut-milk")  return 0.25;
    if (id === "spinach")       return 0.1;
    if (id === "frozen-veggies")return 0.08;
    if (id === "bananas")       return 0.2;
    if (id === "onions-potatoes") return 0.1;
    if (id === "milk")          return a.includes("1/2") ? 0.03 : 0.06;
    if (id === "peanut-butter") return 0.03;
    return 0.1;
}

function resetGroceryChecklist() {
    checkedGroceries = {};
    serverSave("groceries_checked", checkedGroceries);
    renderGroceryChecklist();
}

function switchStoreTab(storeId) {
    document.querySelectorAll(".store-tab-btn").forEach(btn => btn.classList.toggle("active", btn.getAttribute("data-store") === storeId));
    document.querySelectorAll(".store-pane").forEach(pane => pane.classList.toggle("active", pane.id === `store-${storeId}`));
}


// ═══════════════════════════════════════════════════════════════════════════════
// 10. GROCERY BUDGET CALCULATOR — IMPLEMENTED (was missing, causing JS crash)
// ═══════════════════════════════════════════════════════════════════════════════
function renderBudgetCalculator() {
    const container = document.getElementById("calculator-items-container");
    if (!container) return;
    container.innerHTML = "";

    let total = 0;
    budgetItems.forEach(item => {
        const qty = customQuantities[item.id] ?? item.defaultQty;
        const cost = item.price * qty;
        total += cost;

        const row = document.createElement("div");
        row.className = "calculator-item-row";
        row.innerHTML = `
            <div class="calc-item-name">
                <span class="font-semibold text-sm">${item.name}</span>
                <span class="text-xs text-muted">${item.store}</span>
            </div>
            <div class="calc-item-price text-center text-sm">$${item.price.toFixed(2)} / ${item.unit}</div>
            <div class="calc-item-qty text-center">
                <div class="qty-control">
                    <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
                    <span class="qty-val" id="qty-val-${item.id}">${qty}</span>
                    <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
                </div>
            </div>
            <div class="calc-item-total text-right font-semibold text-sm" id="calc-cost-${item.id}">$${cost.toFixed(2)}</div>`;
        container.appendChild(row);
    });

    // Bind quantity buttons
    container.querySelectorAll(".qty-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const delta = parseInt(btn.getAttribute("data-delta"));
            customQuantities[id] = Math.max(0, (customQuantities[id] || 0) + delta);
            const item = budgetItems.find(i => i.id === id);
            const newCost = item.price * customQuantities[id];
            document.getElementById(`qty-val-${id}`).textContent = customQuantities[id];
            document.getElementById(`calc-cost-${id}`).textContent = `$${newCost.toFixed(2)}`;
            serverSave("quantities", customQuantities);
            updateBudgetCalcTotal();
            updateDashboardStats();
        });
    });

    updateBudgetCalcTotal();
}

function updateBudgetCalcTotal() {
    let total = 0;
    budgetItems.forEach(item => {
        total += item.price * (customQuantities[item.id] ?? item.defaultQty);
    });

    const badge = document.getElementById("budget-calc-total-badge");
    const bar   = document.getElementById("calc-budget-bar");
    const warn  = document.getElementById("budget-calc-warning");
    const valEl = document.getElementById("budget-calc-value-indicator");

    if (badge) badge.textContent = `Total: $${total.toFixed(2)}/mo`;
    if (valEl) valEl.textContent = `$${total.toFixed(2)} / month`;
    if (bar) {
        const pct = Math.min(100, (total / 200) * 100);
        bar.style.width = `${pct}%`;
        bar.style.backgroundColor = total > 200 ? "var(--danger)" : total > 150 ? "var(--warning)" : "var(--success)";
    }
    if (warn) {
        if (total > 200) { warn.className = "text-red font-semibold"; warn.textContent = `Over $200 grocery budget by $${(total-200).toFixed(2)}!`; }
        else if (total > 150) { warn.className = "text-gold font-semibold"; warn.textContent = `Within target range ($150-$200)`; }
        else { warn.className = "text-green font-semibold"; warn.textContent = "Under $150 — great savings!"; }
    }
}


// ═══════════════════════════════════════════════════════════════════════════════
// 11. ACADEMICS HUB
// ═══════════════════════════════════════════════════════════════════════════════
function renderCoursesHub() {
    const coursesContainer = document.getElementById("courses-container");
    const countBadge       = document.getElementById("course-count-badge");
    const selectDropdown   = document.getElementById("assignment-course-select");
    if (!coursesContainer) return;

    coursesContainer.innerHTML = "";
    if (countBadge) countBadge.textContent = `${coursesState.length} Course${coursesState.length !== 1 ? "s" : ""}`;

    if (selectDropdown) {
        selectDropdown.innerHTML = '<option value="General Tasks">General Tasks</option>';
        coursesState.forEach(c => {
            selectDropdown.innerHTML += `<option value="${c.code}">${c.code}</option>`;
        });
    }

    if (coursesState.length === 0) {
        coursesContainer.innerHTML = `<div class="card w-full text-center text-muted" style="grid-column:1/-1;padding:24px;">No courses registered. Add your fall semester classes below.</div>`;
    } else {
        coursesState.forEach(course => {
            const card = document.createElement("div");
            card.className = "course-card";
            card.innerHTML = `
                <button class="course-delete-btn" onclick="deleteCourse('${course.code}')" title="Delete"><span class="material-symbols-outlined">delete</span></button>
                <div class="course-card-hdr"><span class="course-code">${course.code}</span><span class="badge badge-blue text-xs">${course.credits} Credits</span></div>
                <h4 class="course-name">${course.name}</h4>
                <div class="course-meta-line mt-auto"><span class="material-symbols-outlined">person</span><span>${course.prof}</span></div>
                <div class="course-meta-line"><span class="material-symbols-outlined">location_on</span><span>${course.loc}</span></div>
                <div class="course-meta-line"><span class="material-symbols-outlined">schedule</span><span>${course.schedule}</span></div>`;
            coursesContainer.appendChild(card);
        });
    }
    renderAssignmentsChecklist();
}

function handleAddCourse(e) {
    e.preventDefault();
    const code     = document.getElementById("course-code").value.trim().toUpperCase();
    const name     = document.getElementById("course-name").value.trim();
    const prof     = document.getElementById("course-prof").value.trim();
    const loc      = document.getElementById("course-loc").value.trim();
    const schedule = document.getElementById("course-schedule").value.trim();
    const credits  = parseInt(document.getElementById("course-credits").value);

    if (coursesState.some(c => c.code === code)) { alert("This course code is already added!"); return; }
    coursesState.push({ code, name, prof, loc, schedule, credits });
    scheduleClassesInCalendar(code, schedule, loc);
    saveAllState();
    renderCoursesHub();
    renderVisualCalendar();
    updateDashboardStats();
    e.target.reset();
}

window.deleteCourse = function(courseCode) {
    if (confirm(`Delete ${courseCode}? This will also remove its calendar sessions.`)) {
        coursesState = coursesState.filter(c => c.code !== courseCode);
        calendarEventsState = calendarEventsState.filter(e => !(e.type === "class" && e.title.includes(courseCode)));
        saveAllState();
        renderCoursesHub();
        renderVisualCalendar();
        updateDashboardStats();
    }
};

function scheduleClassesInCalendar(code, scheduleStr, loc) {
    const daysMap = { Mon:"Monday", Tue:"Tuesday", Wed:"Wednesday", Thu:"Thursday", Fri:"Friday", Sat:"Saturday", Sun:"Sunday" };
    const timeMatch = scheduleStr.match(/(\d+:\d+\s*(?:AM|PM|am|pm))/);
    const timeStr = timeMatch ? timeMatch[1].toUpperCase() : "12:00 PM";
    Object.keys(daysMap).forEach(dayKey => {
        if (scheduleStr.toLowerCase().includes(dayKey.toLowerCase())) {
            const eventId = `cal-e-class-${code}-${dayKey}`.toLowerCase();
            if (!calendarEventsState.some(e => e.id === eventId)) {
                calendarEventsState.push({ id: eventId, title: `${code} Lecture`, type: "class", day: daysMap[dayKey], time: timeStr, desc: loc });
            }
        }
    });
}

function renderAssignmentsChecklist() {
    const container = document.getElementById("assignments-container");
    if (!container) return;
    container.innerHTML = "";

    const sorted = [...assignmentsState].sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return new Date(a.due) - new Date(b.due);
    });

    const total = assignmentsState.length;
    const done  = assignmentsState.filter(a => a.completed).length;
    const pct   = total === 0 ? 0 : Math.round((done / total) * 100);
    const taskBar   = document.getElementById("task-progress-bar");
    const taskLabel = document.getElementById("task-pct-label");
    if (taskBar)   taskBar.style.width = `${pct}%`;
    if (taskLabel) taskLabel.textContent = `${pct}% (${done}/${total})`;

    if (sorted.length === 0) {
        container.innerHTML = `<p class="text-sm text-muted text-center py-4">No assignments logged yet.</p>`;
        return;
    }

    sorted.forEach(task => {
        const row = document.createElement("div");
        row.className = `assignment-item ${task.completed ? "completed" : ""}`;
        row.innerHTML = `
            <input type="checkbox" class="assignment-checkbox" ${task.completed ? "checked" : ""}>
            <div class="assignment-details">
                <span class="assignment-title-text">${task.title}</span>
                <div class="assignment-meta-row">
                    <span class="badge ${task.course === "General Tasks" ? "badge-gold" : "badge-blue"}">${task.course}</span>
                    <span>Due: ${formatDate(task.due)}</span>
                </div>
            </div>
            <button class="assignment-delete" onclick="deleteAssignment('${task.id}')"><span class="material-symbols-outlined" style="font-size:16px;">delete</span></button>`;
        row.querySelector(".assignment-checkbox").addEventListener("change", e => {
            task.completed = e.target.checked;
            saveAllState();
            renderAssignmentsChecklist();
            updateDashboardStats();
        });
        container.appendChild(row);
    });
}

function handleAddAssignment(e) {
    e.preventDefault();
    const titleEl = document.getElementById("assignment-title");
    if (!titleEl) return;
    const title = titleEl.value.trim();
    if (!title) return;

    // Default to 'General Tasks' and today's date for a clean notes-style entry
    const courseSelect = document.getElementById("assignment-course-select");
    const course = courseSelect ? courseSelect.value : "General Tasks";

    const dueInput = document.getElementById("assignment-due");
    const due = dueInput ? dueInput.value : new Date().toISOString().substring(0, 10);

    const id = `task-${Date.now()}`;
    assignmentsState.push({ id, title, course, due, completed: false });
    calendarEventsState.push({ id: `cal-e-deadline-${id}`, title: `DL: ${title}`, type: "deadline", day: getDayOfWeekFromDateString(due), time: "11:59 PM", desc: `Course: ${course}` });
    
    saveAllState();
    renderAssignmentsChecklist();
    renderVisualCalendar();
    updateDashboardStats();
    titleEl.value = "";
}

window.deleteAssignment = function(taskId) {
    assignmentsState = assignmentsState.filter(a => a.id !== taskId);
    calendarEventsState = calendarEventsState.filter(e => e.id !== `cal-e-deadline-${taskId}`);
    saveAllState();
    renderAssignmentsChecklist();
    renderVisualCalendar();
    updateDashboardStats();
};

function handleClearCompletedAssignments() {
    if (confirm("Clear all completed assignments?")) {
        const completedIds = assignmentsState.filter(a => a.completed).map(a => a.id);
        assignmentsState = assignmentsState.filter(a => !a.completed);
        calendarEventsState = calendarEventsState.filter(e => {
            const match = e.id.match(/cal-e-deadline-(task-\d+)/);
            return !(match && completedIds.includes(match[1]));
        });
        saveAllState();
        renderAssignmentsChecklist();
        renderVisualCalendar();
        updateDashboardStats();
    }
}


// ═══════════════════════════════════════════════════════════════════════════════
// 12. CALENDAR
// ═══════════════════════════════════════════════════════════════════════════════
function renderVisualCalendar() {
    const container = document.getElementById("weekly-calendar-container");
    if (!container) return;
    container.innerHTML = "";
    const filter = document.getElementById("calendar-event-filter")?.value || "all";

    daysOfWeek.forEach(day => {
        const col = document.createElement("div");
        col.className = "calendar-day-col";
        const isToday = day === getTodayName();
        col.innerHTML = `<div class="calendar-day-hdr ${isToday ? "today" : ""}">${day}</div>`;

        const eventsList = document.createElement("div");
        eventsList.className = "calendar-events-list";

        let dayEvents = calendarEventsState.filter(e => e.day === day);
        if (filter !== "all") dayEvents = dayEvents.filter(e => e.type === filter);
        dayEvents.sort((a, b) => compareTimes(a.time, b.time));

        dayEvents.forEach(evt => {
            const chip = document.createElement("div");
            chip.className = `calendar-event-chip type-${evt.type}`;
            chip.innerHTML = `
                <button class="calendar-event-delete" onclick="deleteCalendarEvent('${evt.id}')"><span class="material-symbols-outlined" style="font-size:11px;">close</span></button>
                <span class="calendar-event-time">${evt.time}</span>
                <span class="calendar-event-title">${evt.title}</span>
                ${evt.desc ? `<span class="text-xs text-muted" style="font-size:9px;">${evt.desc}</span>` : ""}`;
            eventsList.appendChild(chip);
        });
        col.appendChild(eventsList);
        container.appendChild(col);
    });
}

function handleAddCalendarEvent(e) {
    e.preventDefault();
    const title = document.getElementById("event-title").value.trim();
    const type  = document.getElementById("event-type").value;
    const day   = document.getElementById("event-day").value;
    const time  = document.getElementById("event-time").value.trim();
    const desc  = document.getElementById("event-desc").value.trim();
    calendarEventsState.push({ id: `cal-e-${Date.now()}`, title, type, day, time, desc });
    saveAllState();
    renderVisualCalendar();
    updateDashboardStats();
    document.getElementById("event-title").value = "";
    document.getElementById("event-time").value  = "";
    document.getElementById("event-desc").value  = "";
}

window.deleteCalendarEvent = function(eventId) {
    calendarEventsState = calendarEventsState.filter(e => e.id !== eventId);
    saveAllState();
    renderVisualCalendar();
    updateDashboardStats();
};


// ═══════════════════════════════════════════════════════════════════════════════
// 13. EXPENSE LEDGER — FULLY DYNAMIC
// ═══════════════════════════════════════════════════════════════════════════════
function renderExpensesLedger() {
    const container = document.getElementById("variable-expenses-container");
    if (!container) return;
    container.innerHTML = "";

    const sorted = [...expensesState].sort((a, b) => new Date(b.date) - new Date(a.date));

    if (sorted.length === 0) {
        container.innerHTML = `<div class="text-center text-muted p-4 text-sm w-full">No variable expenses logged yet.</div>`;
    }

    sorted.forEach(exp => {
        const row = document.createElement("div");
        row.className = "expense-row";
        const icons = { academic: "auto_stories", dining: "local_cafe", transport: "directions_bus", misc: "shopping_basket" };
        const icon = icons[exp.category] || "shopping_basket";
        row.innerHTML = `
            <div class="expense-desc-cell">
                <button class="expense-delete-btn" onclick="deleteExpense('${exp.id}')"><span class="material-symbols-outlined text-muted" style="font-size:14px;">delete</span></button>
                <span>${exp.desc}</span>
            </div>
            <div class="expense-category-cell">
                <span class="badge badge-gold" style="font-size:10px;display:inline-flex;align-items:center;gap:3px;">
                    <span class="material-symbols-outlined" style="font-size:11px;">${icon}</span>
                    <span>${exp.category}</span>
                </span>
            </div>
            <div class="expense-date-cell">${formatDate(exp.date)}</div>
            <div class="expense-amount-cell text-red">$${exp.amount.toFixed(2)}</div>`;
        container.appendChild(row);
    });

    updateOverallFinances();
}

function handleAddExpense(e) {
    e.preventDefault();
    const desc     = document.getElementById("expense-desc-input").value.trim();
    const amount   = parseFloat(document.getElementById("expense-amount-input").value);
    const category = document.getElementById("expense-category-input").value;
    const date     = document.getElementById("expense-date-input").value;
    const id       = `exp-${Date.now()}`;

    expensesState.push({ id, desc, amount, category, date });
    saveAllState();
    renderExpensesLedger();
    updateDashboardStats();

    document.getElementById("expense-desc-input").value   = "";
    document.getElementById("expense-amount-input").value = "";
}

window.deleteExpense = function(expId) {
    expensesState = expensesState.filter(e => e.id !== expId);
    saveAllState();
    renderExpensesLedger();
    updateDashboardStats();
};

function handleUpdateFixedCosts(e) {
    e.preventDefault();
    fixedCostsState.rent       = parseFloat(document.getElementById("cost-rent").value) || 0;
    fixedCostsState.utilities  = parseFloat(document.getElementById("cost-utilities").value) || 0;
    fixedCostsState.internet   = parseFloat(document.getElementById("cost-internet").value) || 0;
    saveAllState();
    updateOverallFinances();
    updateDashboardStats();
    alert("Fixed costs updated and saved!");
}

function handleResetLedger() {
    if (confirm("Reset all variable expenses? This cannot be undone.")) {
        expensesState = [];
        saveAllState();
        renderExpensesLedger();
        updateDashboardStats();
    }
}

function updateOverallFinances() {
    let groceriesCost = 0;
    budgetItems.forEach(item => { groceriesCost += item.price * (customQuantities[item.id] || 0); });

    const fixed    = fixedCostsState.rent + fixedCostsState.utilities + fixedCostsState.internet;
    const variable = expensesState.reduce((sum, e) => sum + e.amount, 0);
    const total    = groceriesCost + fixed + variable;
    const limit    = fixedCostsState.budget_limit || 1000;

    setInnerText("total-wallet-badge",         `Total Spend: $${total.toFixed(2)}/mo`);
    setInnerHTML("wallet-budget-value-indicator", `$${total.toFixed(2)} / $${limit.toLocaleString()}`);
    setInnerHTML("header-fin-indicator",        `Wallet: <strong>$${total.toFixed(2)}</strong> / $${limit.toLocaleString()}`);

    const pct = Math.min(100, (total / limit) * 100);
    const bar  = document.getElementById("wallet-budget-bar");
    const warn = document.getElementById("wallet-budget-warning");
    if (bar) {
        bar.style.width = `${pct}%`;
        bar.style.backgroundColor = total > limit ? "var(--danger)" : "var(--primary)";
    }
    if (warn) {
        if (total > limit) {
            warn.className = "text-red font-semibold";
            warn.textContent = `Exceeds monthly allowance by $${(total - limit).toFixed(2)}!`;
        } else {
            warn.className = "text-green font-semibold";
            warn.textContent = `Within budget (Remaining: $${(limit - total).toFixed(2)})`;
        }
    }
}


// ═══════════════════════════════════════════════════════════════════════════════
// 14. DASHBOARD — FULLY DYNAMIC STAT CARDS
// ═══════════════════════════════════════════════════════════════════════════════
function updateDashboardStats() {
    // Protein calculation
    let totalProtein = 0, plannedCount = 0;
    daysOfWeek.forEach(day => {
        ["breakfast", "lunch", "dinner"].forEach(meal => {
            const id = plannerState[day]?.[meal];
            const r  = recipes.find(r => r.id === id);
            if (r) { totalProtein += r.protein; plannedCount++; }
        });
    });
    const avgProtein = Math.round(totalProtein / 7);

    setInnerText("avg-protein", avgProtein);
    const protBar = document.getElementById("protein-progress");
    if (protBar) protBar.style.width = `${Math.min(100, (avgProtein / 80) * 100)}%`;
    const pCountLabel = document.getElementById("planned-count-label");
    if (pCountLabel) pCountLabel.textContent = `${plannedCount} / 21 meals`;

    // Protein card meta color
    const protMeta = document.querySelector("#stat-card-protein .stat-meta");
    if (protMeta) {
        if (avgProtein >= 80) {
            protMeta.className = "stat-meta text-green";
            protMeta.innerHTML = '<span class="material-symbols-outlined icon-inline">trending_up</span> Over the 80g student threshold!';
        } else {
            protMeta.className = "stat-meta text-gold";
            protMeta.innerHTML = `<span class="material-symbols-outlined icon-inline">info</span> ${80 - avgProtein}g below target — add more meals`;
        }
    }

    // Budget calculation — fully dynamic
    let groceries = 0;
    budgetItems.forEach(item => { groceries += item.price * (customQuantities[item.id] || 0); });
    const fixed    = fixedCostsState.rent + fixedCostsState.utilities + fixedCostsState.internet;
    const variable = expensesState.reduce((sum, e) => sum + e.amount, 0);
    const total    = groceries + fixed + variable;
    const limit    = fixedCostsState.budget_limit || 1000;

    setInnerText("dash-spent", total.toFixed(2));
    const budBar = document.getElementById("budget-progress");
    if (budBar) budBar.style.width = `${Math.min(100, (total / limit) * 100)}%`;
    const budMeta = document.getElementById("budget-meta");
    if (budMeta) {
        const rem = limit - total;
        budMeta.className = rem >= 0 ? "stat-meta text-muted" : "stat-meta text-red";
        budMeta.textContent = rem >= 0 ? `Remaining: $${rem.toFixed(2)} (Under budget)` : `Over limit: +$${Math.abs(rem).toFixed(2)}`;
    }

    // Header wallet badge — always computed
    setInnerHTML("header-fin-indicator", `Wallet: <strong>$${total.toFixed(2)}</strong> / $${limit.toLocaleString()}`);

    // Dynamic course count on stat card
    const classCardVal = document.getElementById("stat-card-class-count");
    if (classCardVal) classCardVal.textContent = coursesState.length;

    // Today's meal schedule
    const today = getTodayName();
    const todayLabel = document.getElementById("today-day-label");
    if (todayLabel) todayLabel.textContent = today;

    ["b", "l", "d"].forEach((slot, i) => {
        const mealKey = ["breakfast", "lunch", "dinner"][i];
        const r = recipes.find(r => r.id === plannerState[today]?.[mealKey]);
        const nameEl = document.getElementById(`today-${slot}-name`);
        const protEl = document.getElementById(`today-${slot}-protein`);
        if (nameEl) nameEl.textContent = r ? r.name : "No meal scheduled";
        if (protEl) protEl.textContent = r ? `${r.protein}g Protein` : "—";
    });

    // Today's schedule widget
    renderDashboardTimeline(today);
    renderDashboardAssignments();

    // Job Tracker dashboard stats
    const activeStatuses = ["discovered", "applied", "interview"];
    const activeCount = jobsState.filter(j => activeStatuses.includes(j.status)).length;
    const appliedCount = jobsState.filter(j => j.status === "applied").length;
    const interviewCount = jobsState.filter(j => j.status === "interview").length;
    const offerCount = jobsState.filter(j => j.status === "offer").length;

    setInnerText("dash-active-apps", activeCount);
    setInnerText("dash-applied-count", appliedCount);
    setInnerText("dash-interview-count", interviewCount);
    setInnerText("dash-offer-count", offerCount);

    // Upcoming interviews widget
    const interviewJobs = jobsState.filter(j => j.status === "interview" && j.interviewDate);
    interviewJobs.sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate));

    const interviewBadge = document.getElementById("interview-count-badge");
    if (interviewBadge) interviewBadge.textContent = `${interviewJobs.length} Scheduled`;

    const interviewContainer = document.getElementById("dash-interviews-container");
    if (interviewContainer) {
        if (interviewJobs.length === 0) {
            interviewContainer.innerHTML = `<p class="text-sm text-muted">No interviews scheduled yet. Track jobs and set interview dates in the Job Tracker.</p>`;
        } else {
            interviewContainer.innerHTML = "";
            interviewJobs.forEach(job => {
                const div = document.createElement("div");
                div.className = "dash-interview-item";
                div.innerHTML = `
                    <div class="dash-interview-dot"></div>
                    <div class="dash-interview-info">
                        <h4>${job.title}</h4>
                        <p>${job.company}${job.interviewTime ? ` • ${job.interviewTime}` : ""}</p>
                    </div>
                    <div class="dash-interview-date">${formatDate(job.interviewDate)}</div>`;
                interviewContainer.appendChild(div);
            });
        }
    }
}

function renderDashboardTimeline(day) {
    const container = document.getElementById("dash-schedule-container");
    if (!container) return;
    container.innerHTML = "";
    let events = calendarEventsState.filter(e => e.day === day);
    events.sort((a, b) => compareTimes(a.time, b.time));

    if (events.length === 0) {
        container.innerHTML = `<p class="text-xs text-muted text-center py-6">No classes or chores scheduled today!</p>`;
        return;
    }
    events.forEach(evt => {
        const row = document.createElement("div");
        row.className = "dash-item-row";
        const badge = evt.type === "chore" ? "badge-gold" : evt.type === "deadline" ? "badge-red" : evt.type === "interview" ? "badge-purple" : "badge-blue";
        row.innerHTML = `
            <div class="flex-column">
                <span class="text-sm font-semibold">${evt.title}</span>
                <span class="text-xs text-muted">${evt.desc || ""}</span>
            </div>
            <div class="flex-column align-center">
                <span class="badge ${badge} text-xs">${evt.type.toUpperCase()}</span>
                <span class="text-xs text-muted mt-1 font-semibold">${evt.time}</span>
            </div>`;
        container.appendChild(row);
    });
}

function renderDashboardAssignments() {
    const container = document.getElementById("dash-assignments-container");
    if (!container) return;
    container.innerHTML = "";

    const items = assignmentsState.filter(a => !a.completed)
                                   .sort((a, b) => new Date(a.due) - new Date(b.due))
                                   .slice(0, 3);

    if (items.length === 0) {
        container.innerHTML = `<p class="text-xs text-muted text-center py-6">All assignments completed! 🎉</p>`;
        return;
    }
    items.forEach(task => {
        const row = document.createElement("div");
        row.className = "dash-item-row";
        row.innerHTML = `
            <div class="flex-column" style="max-width:75%;">
                <span class="text-xs font-semibold">${task.title}</span>
                <span class="text-xs text-muted mt-1">${task.course} • Due: ${formatDate(task.due)}</span>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="completeAssignmentQuick('${task.id}')" style="padding:4px 8px;font-size:10px;">Done</button>`;
        container.appendChild(row);
    });
}

window.completeAssignmentQuick = function(taskId) {
    const task = assignmentsState.find(a => a.id === taskId);
    if (task) { task.completed = true; saveAllState(); renderAssignmentsChecklist(); updateDashboardStats(); }
};


// ═══════════════════════════════════════════════════════════════════════════════
// 15. CSV IMPORT
// ═══════════════════════════════════════════════════════════════════════════════
function handleCSVImport() {
    const fileInput  = document.getElementById("import-file-input");
    const importType = document.getElementById("import-type")?.value;
    if (!fileInput?.files?.length) { alert("Please choose a CSV file!"); return; }

    const reader = new FileReader();
    reader.onload = e => {
        const parsed = parseCSV(e.target.result);
        if (!parsed.length) { alert("No valid rows found."); return; }
        let added = 0;

        if (importType === "classes") {
            parsed.forEach(row => {
                const code = (row.Code || row.code || "").toUpperCase();
                const name = row.Name || row.name || "";
                if (code && name && !coursesState.some(c => c.code === code)) {
                    const schedule = row.Schedule || "";
                    const loc = row.Location || row.loc || "";
                    coursesState.push({ code, name, prof: row.Professor || "", loc, schedule, credits: parseInt(row.Credits) || 3 });
                    scheduleClassesInCalendar(code, schedule, loc);
                    added++;
                }
            });
            saveAllState(); renderCoursesHub();
        } else if (importType === "calendar") {
            parsed.forEach(row => {
                const title = row.Title || row.title || "";
                const day   = row.Day || row.day || "Monday";
                if (title && day) { calendarEventsState.push({ id: `cal-e-${Date.now()}-${Math.random().toString(36).substr(2,4)}`, title, type: row.Type||row.type||"other", day, time: row.Time||row.time||"12:00 PM", desc: row.Details||row.desc||"" }); added++; }
            });
            saveAllState(); renderVisualCalendar();
        } else if (importType === "expenses") {
            parsed.forEach(row => {
                const desc   = row.Description || row.desc || "";
                const amount = parseFloat(row.Amount || row.amount) || 0;
                if (desc && amount > 0) { expensesState.push({ id: `exp-${Date.now()}-${Math.random().toString(36).substr(2,4)}`, desc, amount, category: row.Category || row.category || "misc", date: row.Date || row.date || new Date().toISOString().substring(0,10) }); added++; }
            });
            saveAllState(); renderExpensesLedger();
        }
        updateDashboardStats();
        alert(`Imported ${added} rows successfully!`);
        fileInput.value = "";
    };
    reader.readAsText(fileInput.files[0]);
}

function handleResetAllData() {
    if (confirm("CRITICAL WARNING: This will reset ALL data (courses, expenses, calendar, planner) back to defaults. This deletes the data files on disk. Proceed?")) {
        if (serverAvailable) {
            // Delete data files by saving empty/default state
            Promise.all([
                serverSave("expenses", []),
                serverSave("courses", []),
                serverSave("assignments", []),
                serverSave("calendar", calendarEventsState.filter(e => ["chore"].includes(e.type))),
                serverSave("groceries_checked", {}),
                serverSave("quantities", {})
            ]).then(() => location.reload());
        } else {
            location.reload();
        }
    }
}


// ═══════════════════════════════════════════════════════════════════════════════
// 16. HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
function setInnerText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function setInnerHTML(id, val) { const el = document.getElementById(id); if (el) el.innerHTML = val; }

function getDayOfWeekFromDateString(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getDay()];
}

function compareTimes(tA, tB) {
    const parse = t => {
        const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
        if (!m) return 0;
        let h = parseInt(m[1]);
        const min = parseInt(m[2]), ampm = m[3].toUpperCase();
        if (ampm === "PM" && h !== 12) h += 12;
        if (ampm === "AM" && h === 12) h = 0;
        return h * 60 + min;
    };
    return parse(tA) - parse(tB);
}

function formatDate(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    if (isNaN(d.getTime())) return dateStr;
    return `${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]} ${d.getDate()}`;
}


// ═══════════════════════════════════════════════════════════════════════════════
// 17. JOB TRACKER MODULE
// ═══════════════════════════════════════════════════════════════════════════════

const JOB_STATUSES = [
    { key: "discovered", label: "Discovered", color: "#60a5fa" },
    { key: "applied",    label: "Applied",    color: "#d9b873" },
    { key: "interview",  label: "Interview",  color: "#a78bfa" },
    { key: "offer",      label: "Offer",      color: "#22c55e" },
    { key: "rejected",   label: "Rejected",   color: "#ef4444" }
];

const JOB_STATUS_FLOW = ["discovered", "applied", "interview", "offer"];

function getJobTypeChipClass(jobType) {
    if (jobType === "remote") return "chip-remote";
    if (jobType === "hybrid") return "chip-hybrid";
    if (jobType === "onsite") return "chip-onsite";
    return "";
}

function getJobTypeLabel(jobType) {
    if (jobType === "remote") return "🏠 Remote";
    if (jobType === "hybrid") return "🏢 Hybrid";
    if (jobType === "onsite") return "🏢 Onsite";
    return jobType || "—";
}

// ── Render Kanban Pipeline ──────────────────────────────────────────────────
function renderJobPipeline() {
    const container = document.getElementById("job-pipeline-container");
    if (!container) return;
    container.innerHTML = "";

    const filterVal = document.getElementById("job-pipeline-filter")?.value || "all";

    JOB_STATUSES.forEach(status => {
        const col = document.createElement("div");
        col.className = `pipeline-column pipeline-col-${status.key}`;

        if (filterVal !== "all" && filterVal !== status.key) {
            col.style.display = "none";
        }

        const jobs = jobsState.filter(j => j.status === status.key);

        col.innerHTML = `
            <div class="pipeline-column-header">
                <h4>${status.label}</h4>
                <span class="pipeline-column-count">${jobs.length}</span>
            </div>`;

        const body = document.createElement("div");
        body.className = "pipeline-column-body";
        body.dataset.status = status.key;
        
        // Drag-and-drop column listeners
        body.addEventListener("dragover", e => {
            e.preventDefault();
            body.classList.add("drag-over");
        });
        body.addEventListener("dragleave", e => {
            body.classList.remove("drag-over");
        });
        body.addEventListener("drop", e => {
            e.preventDefault();
            body.classList.remove("drag-over");
            const jobId = e.dataTransfer.getData("text/plain");
            const job = jobsState.find(j => j.id === jobId);
            if (job && job.status !== status.key) {
                job.status = status.key;
                if (status.key === 'applied' && !job.dateApplied) {
                    job.dateApplied = new Date().toISOString().split("T")[0];
                }
                serverSave("jobs", jobsState);
                renderJobPipeline();
                updateDashboardStats();
            }
        });

        jobs.forEach(job => {
            body.appendChild(createJobCard(job));
        });

        if (jobs.length === 0) {
            body.innerHTML += `<p class="text-xs text-muted text-center" style="opacity:0.5;padding:20px 0;">No applications</p>`;
        }

        col.appendChild(body);
        container.appendChild(col);
    });

    // Update count label
    const countLabel = document.getElementById("job-pipeline-count");
    if (countLabel) countLabel.textContent = `${jobsState.length} application${jobsState.length !== 1 ? "s" : ""}`;

    // Update pipeline summary stats
    renderJobStatsSummary();
}

function createJobCard(job) {
    const card = document.createElement("div");
    card.className = "job-card";
    card.setAttribute("data-status", job.status);
    card.setAttribute("draggable", "true");
    
    card.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", job.id);
        e.dataTransfer.effectAllowed = "move";
        setTimeout(() => card.classList.add("dragging"), 0);
    });
    card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
    });

    const nextStatus = JOB_STATUS_FLOW[JOB_STATUS_FLOW.indexOf(job.status) + 1];

    let metaChips = "";
    if (job.salary) metaChips += `<span class="job-card-chip chip-salary"><span class="material-symbols-outlined">payments</span>${job.salary}</span>`;
    if (job.jobType) metaChips += `<span class="job-card-chip ${getJobTypeChipClass(job.jobType)}">${getJobTypeLabel(job.jobType)}</span>`;
    if (job.location) metaChips += `<span class="job-card-chip"><span class="material-symbols-outlined">location_on</span>${job.location}</span>`;
    if (job.startDate) metaChips += `<span class="job-card-chip"><span class="material-symbols-outlined">calendar_today</span>${job.startDate}</span>`;
    if (job.interviewDate && job.status === "interview") {
        metaChips += `<span class="job-card-chip chip-interview-date"><span class="material-symbols-outlined">event</span>${formatDate(job.interviewDate)}${job.interviewTime ? ` ${job.interviewTime}` : ""}</span>`;
    }

    let actions = "";
    if (job.url) actions += `<button onclick="window.open('${job.url}', '_blank')"><span class="material-symbols-outlined">open_in_new</span>View</button>`;
    if (nextStatus) actions += `<button class="btn-status-next" onclick="updateJobStatus('${job.id}', '${nextStatus}')"><span class="material-symbols-outlined">arrow_forward</span>${JOB_STATUSES.find(s => s.key === nextStatus)?.label}</button>`;
    if (job.status !== "rejected") actions += `<button class="btn-danger" onclick="updateJobStatus('${job.id}', 'rejected')"><span class="material-symbols-outlined">close</span>Reject</button>`;
    actions += `<button onclick="deleteJob('${job.id}')"><span class="material-symbols-outlined">delete</span></button>`;

    card.innerHTML = `
        <div class="job-card-company">${job.company}</div>
        <div class="job-card-title">${job.title}</div>
        <div class="job-card-meta">${metaChips}</div>
        ${job.notes ? `<p class="text-xs text-muted" style="margin-bottom:6px;">${job.notes}</p>` : ""}
        <div class="text-xs text-muted" style="margin-bottom:4px;">
            <span>Source: ${job.source || "—"}</span>
            ${job.dateApplied ? ` • Applied: ${formatDate(job.dateApplied)}` : ""}
        </div>
        <div class="job-card-actions">${actions}</div>`;

    return card;
}

function renderJobStatsSummary() {
    const container = document.getElementById("job-stats-summary");
    if (!container) return;

    container.innerHTML = JOB_STATUSES.map(status => {
        const count = jobsState.filter(j => j.status === status.key).length;
        return `<div class="job-stat-item">
            <div class="stat-dot" style="background:${status.color}"></div>
            <span class="stat-label">${status.label}</span>
            <span class="stat-count">${count}</span>
        </div>`;
    }).join("");
}


// ── Add Job Handler ─────────────────────────────────────────────────────────
function handleAddJob(e) {
    if (e) e.preventDefault();

    const title = document.getElementById("job-title-input")?.value?.trim();
    const company = document.getElementById("job-company-input")?.value?.trim();
    if (!title || !company) { alert("Please enter at least a job title and company."); return; }

    const status = document.getElementById("job-status-input")?.value || "discovered";
    const todayStr = new Date().toISOString().substring(0, 10);

    const job = {
        id: `job-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        title,
        company,
        location: document.getElementById("job-location-input")?.value?.trim() || "",
        jobType: document.getElementById("job-type-input")?.value || "onsite",
        salary: document.getElementById("job-salary-input")?.value?.trim() || "",
        startDate: document.getElementById("job-start-input")?.value?.trim() || "",
        url: document.getElementById("job-url-input")?.value?.trim() || "",
        source: document.getElementById("job-source-input")?.value || "Manual",
        status,
        dateFound: todayStr,
        dateApplied: status === "applied" || status === "interview" || status === "offer" ? todayStr : "",
        interviewDate: document.getElementById("job-interview-date-input")?.value || "",
        interviewTime: document.getElementById("job-interview-time-input")?.value?.trim() || "",
        notes: document.getElementById("job-notes-input")?.value?.trim() || "",
        remote: document.getElementById("job-type-input")?.value === "remote"
    };

    jobsState.push(job);

    // If interview, sync to calendar
    if (job.status === "interview" && job.interviewDate) {
        syncInterviewToCalendar(job);
    }

    saveAllState();
    renderJobPipeline();
    updateDashboardStats();

    // Reset form
    document.getElementById("add-job-form")?.reset();
    const interviewFields = document.getElementById("job-interview-fields");
    if (interviewFields) interviewFields.style.display = "none";

    showToast("Application Added", `${job.title} at ${job.company} added to ${JOB_STATUSES.find(s => s.key === status)?.label || status}.`);
}


// ── Status Change ───────────────────────────────────────────────────────────
window.updateJobStatus = function(jobId, newStatus) {
    const job = jobsState.find(j => j.id === jobId);
    if (!job) return;

    const oldStatus = job.status;
    job.status = newStatus;

    if (newStatus === "applied" && !job.dateApplied) {
        job.dateApplied = new Date().toISOString().substring(0, 10);
    }

    // If moving to interview, prompt for date if not set
    if (newStatus === "interview" && !job.interviewDate) {
        const dateStr = prompt("Interview date (YYYY-MM-DD):");
        if (dateStr) {
            job.interviewDate = dateStr;
            const timeStr = prompt("Interview time (e.g. 2:00 PM):");
            if (timeStr) job.interviewTime = timeStr;
            syncInterviewToCalendar(job);
        }
    }

    // If moving away from interview, remove calendar event
    if (oldStatus === "interview" && newStatus !== "interview") {
        removeInterviewFromCalendar(jobId);
    }

    saveAllState();
    renderJobPipeline();
    updateDashboardStats();
    showToast("Status Updated", `${job.company} — ${job.title} moved to ${JOB_STATUSES.find(s => s.key === newStatus)?.label}.`);
};


// ── Delete Job ──────────────────────────────────────────────────────────────
window.deleteJob = function(jobId) {
    if (!confirm("Remove this application from your tracker?")) return;
    const job = jobsState.find(j => j.id === jobId);
    jobsState = jobsState.filter(j => j.id !== jobId);
    if (job?.status === "interview") removeInterviewFromCalendar(jobId);
    saveAllState();
    renderJobPipeline();
    updateDashboardStats();
};


// ── Interview ↔ Calendar Sync ───────────────────────────────────────────────
function syncInterviewToCalendar(job) {
    // Remove any existing interview event for this job first
    removeInterviewFromCalendar(job.id);

    if (!job.interviewDate) return;

    const day = getDayOfWeekFromDateString(job.interviewDate);
    const calEvent = {
        id: `cal-interview-${job.id}`,
        title: `Interview — ${job.company}`,
        type: "interview",
        day: day,
        time: job.interviewTime || "12:00 PM",
        desc: `${job.title} | ${job.location || "Location TBD"} | ${job.url || ""}`
    };

    calendarEventsState.push(calEvent);
    saveAllState();
    renderVisualCalendar();
}

function removeInterviewFromCalendar(jobId) {
    const calId = `cal-interview-${jobId}`;
    calendarEventsState = calendarEventsState.filter(e => e.id !== calId);
}


// ── Job Settings ────────────────────────────────────────────────────────────
function renderJobSettings() {
    setVal("job-setting-role", jobSettingsState.role || "");
    setVal("job-setting-location", jobSettingsState.location || "");
    setVal("job-setting-term", jobSettingsState.term || "");
    setVal("job-setting-keywords", (jobSettingsState.keywords || []).join(", "));
}

function handleSaveJobSettings() {
    jobSettingsState.role = document.getElementById("job-setting-role")?.value?.trim() || "";
    jobSettingsState.location = document.getElementById("job-setting-location")?.value?.trim() || "";
    jobSettingsState.term = document.getElementById("job-setting-term")?.value?.trim() || "";
    const kwStr = document.getElementById("job-setting-keywords")?.value || "";
    jobSettingsState.keywords = kwStr.split(",").map(k => k.trim()).filter(k => k.length > 0);
    saveAllState();
    showToast("Settings Saved", `Search parameters updated: ${jobSettingsState.role} in ${jobSettingsState.location}.`);
}


// ── Scraped Listings Feed ───────────────────────────────────────────────────
function renderJobListingsFeed() {
    const container = document.getElementById("job-listings-container");
    if (!container) return;

    if (jobListingsState.length === 0) {
        container.innerHTML = `
            <div class="empty-listings-placeholder">
                <span class="material-symbols-outlined" style="font-size:48px;opacity:0.3;">search</span>
                <p class="text-muted mt-2">No scraped listings yet. Set up the GitHub Action to start auto-fetching jobs matching your search parameters.</p>
            </div>`;
        return;
    }

    container.innerHTML = "";
    const trackedIds = new Set(jobsState.map(j => j.url));

    jobListingsState.forEach(listing => {
        const isTracked = trackedIds.has(listing.url);
        const isNew = !lastSeenListingIds.has(listing.id);
        const card = document.createElement("div");
        card.className = `listing-card${isNew ? " listing-new" : ""}`;

        let metaChips = "";
        if (listing.salary) metaChips += `<span class="job-card-chip chip-salary"><span class="material-symbols-outlined">payments</span>${listing.salary}</span>`;
        if (listing.jobType) metaChips += `<span class="job-card-chip ${getJobTypeChipClass(listing.jobType)}">${getJobTypeLabel(listing.jobType)}</span>`;
        if (listing.location) metaChips += `<span class="job-card-chip"><span class="material-symbols-outlined">location_on</span>${listing.location}</span>`;
        if (listing.startDate) metaChips += `<span class="job-card-chip"><span class="material-symbols-outlined">calendar_today</span>${listing.startDate}</span>`;

        card.innerHTML = `
            ${isNew ? '<span class="listing-new-badge">New</span>' : ""}
            <div class="listing-company">${listing.company || "Unknown"}</div>
            <div class="listing-title">${listing.title}</div>
            <div class="listing-meta">${metaChips}</div>
            <div class="text-xs text-muted mb-3">Source: ${listing.source || "—"} • Found: ${listing.dateFound ? formatDate(listing.dateFound) : "—"}</div>
            <div class="listing-actions">
                ${listing.url ? `<button class="btn btn-secondary btn-sm" onclick="window.open('${listing.url}', '_blank')"><span class="material-symbols-outlined">open_in_new</span><span>View</span></button>` : ""}
                ${isTracked ? `<button class="btn btn-secondary btn-sm" disabled><span class="material-symbols-outlined">check</span><span>Tracked</span></button>` : `<button class="btn btn-primary btn-sm" onclick="trackListing('${listing.id}')"><span class="material-symbols-outlined">add</span><span>Track</span></button>`}
            </div>`;

        container.appendChild(card);
    });

    // Update last-updated label
    const lastUpdated = document.getElementById("listings-last-updated");
    if (lastUpdated && jobListingsState.length > 0) {
        const dates = jobListingsState.map(l => l.dateFound).filter(Boolean).sort();
        lastUpdated.textContent = `Last updated: ${dates.length ? formatDate(dates[dates.length - 1]) : "Unknown"}`;
    }
}

window.trackListing = function(listingId) {
    const listing = jobListingsState.find(l => l.id === listingId);
    if (!listing) return;

    const job = {
        id: `job-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        title: listing.title,
        company: listing.company || "Unknown",
        location: listing.location || "",
        jobType: listing.jobType || "",
        salary: listing.salary || "",
        startDate: listing.startDate || "",
        url: listing.url || "",
        source: listing.source || "Scraper",
        status: "discovered",
        dateFound: listing.dateFound || new Date().toISOString().substring(0, 10),
        dateApplied: "",
        interviewDate: "",
        interviewTime: "",
        notes: "Auto-imported from scraped listings.",
        remote: listing.jobType === "remote"
    };

    jobsState.push(job);
    saveAllState();
    renderJobPipeline();
    renderJobListingsFeed();
    updateDashboardStats();
    showToast("Job Tracked", `${job.title} at ${job.company} added to your pipeline.`);
};

async function refreshJobListings() {
    if (!serverAvailable) {
        showToast("Server Offline", "Start server.py to load scraped listings.");
        return;
    }
    try {
        const resp = await fetch(`${SERVER_URL}/api/load`);
        const data = await resp.json();
        if (data.job_listings) {
            const oldIds = new Set(jobListingsState.map(l => l.id));
            jobListingsState = data.job_listings;
            // Check for new listings
            const newOnes = jobListingsState.filter(l => !oldIds.has(l.id));
            if (newOnes.length > 0) {
                showToast("New Listings!", `${newOnes.length} new job listing${newOnes.length > 1 ? "s" : ""} found matching your search.`);
                fireBrowserNotification(`${newOnes.length} new PM intern listing${newOnes.length > 1 ? "s" : ""} found!`);
            }
            lastSeenListingIds = new Set(jobListingsState.map(l => l.id));
            renderJobListingsFeed();
        }
    } catch (e) {
        console.warn("[BoilerHub] Failed to refresh listings:", e);
    }
}


// ── Notification System ─────────────────────────────────────────────────────
function initJobNotifications() {
    // Request browser notification permission
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }

    // Poll for new listings every 5 minutes
    setInterval(async () => {
        if (!serverAvailable) return;
        try {
            const resp = await fetch(`${SERVER_URL}/api/load`);
            const data = await resp.json();
            if (data.job_listings) {
                const oldIds = new Set(jobListingsState.map(l => l.id));
                const newOnes = data.job_listings.filter(l => !oldIds.has(l.id));
                if (newOnes.length > 0) {
                    jobListingsState = data.job_listings;
                    lastSeenListingIds = new Set(jobListingsState.map(l => l.id));
                    renderJobListingsFeed();
                    showToast("New Listings!", `${newOnes.length} new listing${newOnes.length > 1 ? "s" : ""} matching "${jobSettingsState.role}".`);
                    fireBrowserNotification(`${newOnes.length} new ${jobSettingsState.role} listing${newOnes.length > 1 ? "s" : ""} found!`);
                }
            }
        } catch (e) { /* silent */ }
    }, 5 * 60 * 1000); // Every 5 minutes
}

function fireBrowserNotification(message) {
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("BoilerHub Job Alert 🚀", {
            body: message,
            icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💼</text></svg>"
        });
    }
}

function showToast(title, message) {
    // Remove existing toasts
    document.querySelectorAll(".notification-toast").forEach(t => t.remove());

    const toast = document.createElement("div");
    toast.className = "notification-toast";
    toast.innerHTML = `
        <span class="material-symbols-outlined toast-icon">notifications</span>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <button class="toast-close" onclick="this.parentElement.classList.add('toast-hiding'); setTimeout(() => this.parentElement.remove(), 300);">×</button>`;
    document.body.appendChild(toast);

    // Auto-dismiss after 6 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.classList.add("toast-hiding");
            setTimeout(() => toast.remove(), 300);
        }
    }, 6000);
}


// ── CSV builders for jobs (inline fallback) ─────────────────────────────────
// Extend the existing buildInlineCSV function
const _originalBuildInlineCSV = typeof buildInlineCSV === "function" ? buildInlineCSV : null;

function buildInlineCSVJobs(type) {
    const rows = [];
    if (type === "jobs") {
        rows.push(["Title", "Company", "Location", "Job Type", "Salary", "Start Date", "URL", "Source", "Status", "Date Found", "Date Applied", "Interview Date", "Interview Time", "Notes"]);
        jobsState.forEach(j => rows.push([j.title, j.company, j.location, j.jobType, j.salary, j.startDate, j.url, j.source, j.status, j.dateFound, j.dateApplied, j.interviewDate, j.interviewTime, j.notes]));
    } else if (type === "job_listings") {
        rows.push(["Title", "Company", "Location", "Job Type", "Salary", "Start Date", "URL", "Source", "Date Found"]);
        jobListingsState.forEach(j => rows.push([j.title, j.company, j.location, j.jobType, j.salary, j.startDate, j.url, j.source, j.dateFound]));
    }
    if (rows.length > 0) {
        return rows.map(row => row.map(c => `"${String(c || "").replace(/"/g, '""')}"`).join(",")).join("\n");
    }
    return null;
}

// Patch buildInlineCSV to handle job types
const _origCSV = buildInlineCSV;
buildInlineCSV = function(type) {
    const jobCSV = buildInlineCSVJobs(type);
    if (jobCSV !== null) return jobCSV;
    return _origCSV(type);
};


// ── CSV Import for jobs ─────────────────────────────────────────────────────
// Extend existing handleCSVImport
const _origHandleCSVImport = handleCSVImport;
handleCSVImport = function() {
    const importType = document.getElementById("import-type")?.value;
    if (importType === "jobs") {
        const fileInput = document.getElementById("import-file-input");
        if (!fileInput?.files?.length) { alert("Please choose a CSV file!"); return; }
        const reader = new FileReader();
        reader.onload = e => {
            const parsed = parseCSV(e.target.result);
            if (!parsed.length) { alert("No valid rows found."); return; }
            let added = 0;
            parsed.forEach(row => {
                const title = row.Title || row.title || "";
                const company = row.Company || row.company || "";
                if (title && company) {
                    jobsState.push({
                        id: `job-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
                        title, company,
                        location: row.Location || row.location || "",
                        jobType: row["Job Type"] || row.jobType || "onsite",
                        salary: row.Salary || row.salary || "",
                        startDate: row["Start Date"] || row.startDate || "",
                        url: row.URL || row.url || "",
                        source: row.Source || row.source || "CSV Import",
                        status: row.Status || row.status || "discovered",
                        dateFound: row["Date Found"] || row.dateFound || new Date().toISOString().substring(0, 10),
                        dateApplied: row["Date Applied"] || row.dateApplied || "",
                        interviewDate: row["Interview Date"] || row.interviewDate || "",
                        interviewTime: row["Interview Time"] || row.interviewTime || "",
                        notes: row.Notes || row.notes || "",
                        remote: (row["Job Type"] || row.jobType || "").toLowerCase() === "remote"
                    });
                    added++;
                }
            });
            saveAllState();
            renderJobPipeline();
            updateDashboardStats();
            alert(`Imported ${added} job applications successfully!`);
            fileInput.value = "";
        };
        reader.readAsText(fileInput.files[0]);
    } else {
        _origHandleCSVImport();
    }
};

