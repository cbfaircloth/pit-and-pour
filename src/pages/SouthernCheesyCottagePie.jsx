import RecipeTemplate from "../components/RecipeTemplate";
import { southernCheesyCottagePie } from "../data/recipes";

const photos = [
  {
    src: "/images/food/cottage-pie-layering.jpg",
    alt: "Ground beef and mixed vegetables in brown gravy spread in the baking dish",
    label: "PREPARATION",
    heading: "Layering the Filling",
  },
  {
    src: southernCheesyCottagePie.image,
    alt: "Cottage pie with golden melted cheddar in the baking dish",
    label: "FRESH FROM THE OVEN",
    heading: "Golden Cheddar Topping",
  },
  {
    src: "/images/food/cottage-pie-done.jpg",
    alt: "Finished cottage pie showing the beef filling, mashed potatoes, and cheddar layers",
    label: "FINISHED DISH",
    heading: "Ready to Serve",
  },
];

const ingredients = [
  "2 lbs 80/20 ground beef",
  "1 medium yellow onion, diced",
  "1 tablespoon Heath Riles Garlic Butter Rub, plus more to taste",
  "1 teaspoon black pepper",
  "2 tablespoons Worcestershire sauce",
  "2 tablespoons butter for the gravy",
  "2 tablespoons all-purpose flour",
  "1 packet brown gravy mix",
  "2 cups cold water or beef broth",
  "1 lb frozen mixed vegetables",
  "3 lbs russet potatoes",
  "6 tablespoons butter for the potatoes",
  "½–¾ cup milk",
  "1 tablespoon Heath Riles Garlic Jalapeño Rub, plus more to taste",
  "8 oz sharp cheddar, freshly shredded (about 2 cups), divided",
];

const steps = [
  {
    title: "Get everything ready.",
    description:
      "First things first, preheat your oven to 400°F and lightly grease a 9×13-inch baking dish. Dice your onion, shred the cheddar, and split it into two equal piles. Measure out a pound of mixed vegetables and leave them in the freezer until you need them.",
  },
  {
    title: "Get those potatoes boiling.",
    description:
      "Peel your potatoes and cut them into roughly 1-inch cubes. Put them in a large pot and cover them with about an inch of cold water. Bring the water to a boil over high heat, then turn it down to medium-high and let the potatoes cook for 15–20 minutes. If a fork slides right through, they're ready. While they cook, get started on the beef.",
  },
  {
    title: "Brown that beef.",
    description:
      "Grab a large, deep skillet and heat it over medium-high. Toss in the beef and onion and break the meat apart as it cooks. Give it 8–12 minutes, until it's browned and reaches 160°F. Drain off the extra grease, turn the heat down to medium, and stir in the Garlic Butter Rub, black pepper, and Worcestershire sauce.",
  },
  {
    title: "Stir up the gravy.",
    description:
      "Melt 2 tablespoons of butter right in the skillet with the beef. Sprinkle the flour over the meat and stir for 1–2 minutes. In a separate bowl, whisk the gravy packet into 2 cups of cold water or beef broth. Pour it into the skillet slowly while you stir, then bring it to a gentle simmer.",
  },
  {
    title: "Toss in the vegetables.",
    description:
      "Stir the frozen vegetables right into the skillet and let everything simmer uncovered for 7–10 minutes. You're looking for tender vegetables and a gravy thick enough to coat the filling. If it's still thin, give it a little more time. If it's too thick, add a splash of water. Taste it, add a little more Garlic Butter Rub if it needs it, and take the skillet off the heat.",
  },
  {
    title: "Make those cheesy mashed potatoes.",
    description:
      "Drain the potatoes and put them back in the warm pot off the heat. Add 6 tablespoons of butter, ½ cup milk, and the Garlic Jalapeño Rub, then mash until smooth. Stir in 1 cup of cheddar and let it melt. Add up to another ¼ cup milk if needed, keeping the potatoes thick enough to hold their shape. Give them a taste and add a little more rub if you like.",
  },
  {
    title: "Build the cottage pie.",
    description:
      "Spread the beef filling across the bottom of your baking dish. Spoon the mashed potatoes over it and gently spread them all the way to the edges. Run a fork across the top to make some little ridges, then scatter the remaining cup of cheddar over the potatoes.",
  },
  {
    title: "Get it in the oven.",
    description:
      "Slide the dish onto the middle rack and bake it uncovered at 400°F for 25–30 minutes. It's ready when the edges are bubbling and the pie is heated through.",
  },
  {
    title: "Let it rest, then dig in!",
    description:
      "Give the pie 10 minutes to rest before you scoop it out. That gives the gravy a chance to settle and makes it easier to serve.",
  },
];

export default function SouthernCheesyCottagePie() {
  return (
    <RecipeTemplate
      category="THE KITCHEN / FAMILY DINNERS"
      title={southernCheesyCottagePie.title}
      introduction="Sometimes you just need a good, hearty meal that doesn't break the bank or require a grocery list longer than your arm. This Southern Cheesy Cottage Pie checks all those boxes. I put a little Pit & Pour spin on a classic cottage pie by seasoning the ground beef with Heath Riles Garlic Butter Rub and the homemade mashed potatoes with his Garlic Jalapeño Rub. Throw in some mixed vegetables, a rich brown gravy, and plenty of sharp cheddar cheese, and you've got yourself some serious comfort food. Nothing fancy, just good eating!"
      details={[
        ["Prep Time", "15 minutes"],
        ["Cook Time", "45–50 minutes"],
        ["Servings", "6–8"],
      ]}
      photos={photos}
      ingredients={ingredients}
      steps={steps}
      tips={[
        "Both rubs contain salt, and the gravy mix and cheddar bring some of their own. Taste before adding any extra salt.",
        "If you only have 2 lbs of potatoes, use 4 tablespoons butter, ¼–½ cup milk, and 2 teaspoons Garlic Jalapeño Rub in the mash. Keep the other amounts the same.",
      ]}
    />
  );
}
