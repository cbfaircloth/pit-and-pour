
export function formatSmokehouseRecipeLabel(recipeNumber) {
  return `THE SMOKEHOUSE · RECIPE #${String(recipeNumber).padStart(3, "0")}`;
}

export const birriaPulledPork = {
  id: "pecan-smoked-birria-pulled-pork",
  publishOrder: 8,
  title: "Pecan-Smoked Birria Pulled Pork",
  description: "Traditional pulled pork with a Mexican-inspired twist. Seasoned overnight with chipotle adobo, Cholula and birria seasoning, slow-smoked over pecan and finished in a flavorful birria braise until fall-apart tender.",
  image: "/images/food/birria-pulled-pork.jpg",
  category: "smokehouse",
  uncroppedImage: true,
  url: "/smokehouse/pecan-smoked-birria-pulled-pork",
  ingredients: ["pork shoulder", "Boston butt", "birria seasoning", "adobo sauce", "Cholula", "chipotle", "beef broth", "white onion", "garlic", "bay leaves", "pecan pellets"],
  tags: ["Pork", "Mexican Inspired", "Pellet Smoker", "Pecan Smoke", "Low & Slow"],
};

export const southernCheesyCottagePie = {
  id: "southern-cheesy-cottage-pie",
  publishOrder: 9,
  title: "Southern Cheesy Cottage Pie",
  description:
    "Seasoned ground beef and mixed vegetables in brown gravy, topped with garlic jalapeño mashed potatoes and sharp cheddar.",
  image: "/images/food/cottage-pie-oven.jpg",
  category: "kitchen",
  uncroppedImage: true,
  url: "/kitchen/southern-cheesy-cottage-pie",
  ingredients: ["ground beef", "mixed vegetables", "brown gravy", "russet potatoes", "sharp cheddar", "Garlic Butter Rub", "Garlic Jalapeño Rub"],
  tags: ["Beef", "Budget Friendly", "Family Dinner"],
};

export const recipes = [
  southernCheesyCottagePie,
  birriaPulledPork,
  {
    id: "cheesy-beef-rice",
    publishOrder: 2,
    title: "Cheesy Beef & Rice Skillet",
    description:
      "Two pounds of seasoned ground beef, tender rice, Rotel, and plenty of melted cheddar cheese. One skillet, easy ingredients, and a whole lot of good eating!",
    image: "/images/food/cheesy-beef-rice.jpeg",
    category: "kitchen",
    url: "/kitchen/cheesy-beef-rice",
    ingredients: [
      "ground beef",
      "rice",
      "Rotel",
      "cheddar cheese",
    ],
    tags: [
      "Beef",
      "Budget Friendly",
      "Family Dinner",
    ],
  },
  {
    id: "cheesy-sausage-potatoes",
    publishOrder: 1,
    title: "Cheesy Sausage & Potatoes Skillet",
    description:
      "Golden potatoes, browned smoked sausage, and plenty of melted cheddar cheese. An easy, hearty skillet dinner!",
    image: "/images/food/cheesy-potatoes-sausage.jpeg",
    category: "kitchen",
    url: "/kitchen/cheesy-sausage-potatoes",
    ingredients: [
      "smoked sausage",
      "potatoes",
      "cheddar cheese",
    ],
    tags: [
      "Pork",
      "Budget Friendly",
      "Family Dinner",
    ],
  },
  {
    id: "spare-ribs",
    publishOrder: 3,
    title: "Backyard Smoked Spare Ribs",
    description:
      "Two racks of spare ribs smoked on the Traeger Pro 34, wrapped with Butter Bath, and finished with BBQ sauce.",
    image: "/images/food/spare-ribs-after.jpeg",
    category: "smokehouse",
    url: "/smokehouse/spare-ribs",
    ingredients: [
      "spare ribs",
      "BBQ rub",
      "Butter Bath",
      "BBQ sauce",
    ],
    tags: [
      "Pork",
      "BBQ",
      "Pellet Smoker",
      "Low & Slow",
      "Weekend Cook",
    ],
  },
  {
    id: "korean-beef-bowl",
    publishOrder: 4,
    title: "Korean Beef Bowls",
    description:
      "Sweet and savory Korean-inspired ground beef served over fluffy white rice. A quick, affordable family dinner that's packed with flavor and ready in about 30 minutes!",
    image: "/images/food/korean-beef-bowl.jpeg",
    category: "kitchen",
    url: "/kitchen/korean-beef-bowl",
    ingredients: [
      "ground beef",
      "garlic",
      "ground ginger",
      "soy sauce",
      "light brown sugar",
      "sesame oil",
      "white rice",
      "green onions",
    ],
    tags: [
      "Beef",
      "Budget Friendly",
      "Family Dinner",
      "Quick & Easy",
    ],
  },
  {
    id: "mexican-pizza",
    publishOrder: 5,
    title: "Better-Than-the-Drive-Thru Mexican Pizza",
    description:
      "Crispy tortillas layered with seasoned ground beef, fat-free refried beans, red enchilada sauce, and plenty of melted cheese. A homemade twist on a fast-food favorite!",
    image: "/images/food/mexican-pizzas.jpeg",
    category: "kitchen",
    url: "/kitchen/mexican-pizza",
    ingredients: [
      "ground beef",
      "flour tortillas",
      "taco seasoning",
      "fat-free refried beans",
      "red enchilada sauce",
      "Mexican cheese blend",
      "tomatoes",
      "green onions",
    ],
    tags: [
      "Mexican Inspired",
      "Budget Friendly",
      "Family Dinner",
      "Beef",
    ],
  },
  {
    id: "esquites",
    publishOrder: 6,
    title: "Homemade Esquites (Mexican Street Corn)",
    description:
      "Golden skillet corn tossed with Mexican crema, Cotija cheese, lime, chili powder, and cilantro. An easy, flavorful side dish that pairs perfectly with homemade Mexican Pizza!",
    image: "/images/food/esquites.jpeg",
    category: "kitchen",
    url: "/kitchen/esquites",
    ingredients: [
      "frozen corn",
      "butter",
      "Mexican crema",
      "chili powder",
      "lime",
      "Cotija cheese",
      "cilantro",
      "garlic powder",
      "salt",
      "black pepper",
    ],
    tags: [
      "Mexican Inspired",
      "Side Dishes",
      "Budget Friendly",
      "Quick & Easy",
    ],
  },
  {
    id: "st-louis-cherry-cola-spare-ribs",
    publishOrder: 7,
    title: "St. Louis Style Smoked Cherry Cola Spare Ribs",
    description:
      "Two racks of spare ribs trimmed St. Louis style, seasoned with Cherry Cola rub, and smoked over pecan pellets with an extra smoke tube. Wrapped with Country Crock, honey, brown sugar, and apple juice, then finished with Blues Hog Raspberry Chipotle BBQ sauce. Sweet, smoky, tender, and just a little heat!",
    image: "/images/food/smoked-spare-ribs.jpeg",
    category: "smokehouse",
    url: "/smokehouse/st-louis-cherry-cola-spare-ribs",
    ingredients: [
      "pork spare ribs",
      "olive oil",
      "Fire & Smoke Society Cherry Cola BBQ Rub",
      "Country Crock buttery spread",
      "honey",
      "light brown sugar",
      "apple juice",
      "Blues Hog Raspberry Chipotle BBQ Sauce",
      "pecan wood pellets",
    ],
    tags: [
      "Pork",
      "BBQ",
      "St. Louis Style",
      "Pellet Smoker",
      "Pecan Smoke",
      "Low & Slow",
      "Weekend Cook",
    ],
  },
];
