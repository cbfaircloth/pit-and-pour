import { SmokehouseRecipe } from "../components/RecipeTemplate";
import { birriaPulledPork } from "../data/recipes";

const ingredientGroups = [
  {
    "title": "Pork",
    "items": [
      "1 pork shoulder or Boston butt",
      "2 packets Spanglish Asadero Beef Birria Seasoning, divided as needed"
    ]
  },
  {
    "title": "Binder",
    "items": [
      "3 tablespoons La Costeña adobo sauce",
      "2 tablespoons Cholula Original Hot Sauce",
      "1 finely minced chipotle pepper (optional)"
    ]
  },
  {
    "title": "Birria braising liquid",
    "items": [
      "3 cups low-sodium beef broth",
      "1 large white onion, sliced",
      "1 teaspoon jarred minced garlic (“jarlic”)",
      "2 tablespoons adobo sauce",
      "1 tablespoon Cholula Original Hot Sauce",
      "2 bay leaves",
      "Remaining birria seasoning, to taste",
      "1 minced chipotle pepper (optional)"
    ]
  }
];

const steps = [
  {
    "title": "Prepare the pork shoulder",
    "description": [
      "Pat the pork shoulder dry with paper towels.",
      "Using a sharp knife, lightly score the fat cap in a crosshatch pattern. This allows the binder and seasoning to get into the scored areas and provides more exposed surface for flavor."
    ]
  },
  {
    "title": "Apply the binder and seasoning",
    "description": [
      "Mix the adobo sauce and Cholula Original Hot Sauce together. Add a minced chipotle pepper if you want some additional heat.",
      "Apply the binder evenly across the entire pork shoulder, working it into the scored areas.",
      "Generously coat all sides with the birria seasoning, reserving some for the braising liquid.",
      "Cover and refrigerate overnight at 40°F or below."
    ]
  },
  {
    "title": "Fire up the smoker",
    "description": [
      "Preheat your smoker to 250°F using pecan pellets.",
      "Place the pork shoulder directly on the grates fat side up. Insert a temperature probe into the thickest portion of the meat, avoiding the bone."
    ]
  },
  {
    "title": "Build the bark",
    "description": [
      "Allow the pork shoulder to smoke undisturbed until it develops a deep, dark bark.",
      "If needed, increase the smoker temperature to 275°F to keep the cook moving.",
      "Once the internal temperature reaches approximately 160–165°F and the bark is well established, prepare the braising liquid."
    ]
  },
  {
    "title": "Prepare the birria braise",
    "description": [
      "In a deep disposable aluminum roasting pan, combine the beef broth, sliced onion, jarred minced garlic, adobo sauce, Cholula, bay leaves and remaining birria seasoning. Add the optional minced chipotle pepper for more heat.",
      "Mix everything together directly in the pan. There's no need to heat the braising mixture beforehand."
    ]
  },
  {
    "title": "Braise the pork shoulder",
    "description": [
      "Transfer the pork shoulder directly from the smoker into the aluminum pan containing the braising liquid.",
      "The liquid should surround the bottom portion of the shoulder without completely submerging it.",
      "Cover the pan tightly with heavy-duty aluminum foil and return it to the smoker.",
      "Increase the smoker temperature to 300°F."
    ]
  },
  {
    "title": "Cook until probe tender",
    "description": [
      "Continue cooking until the pork shoulder reaches approximately 200–205°F internally.",
      "Temperature is a guideline, not the finish line. Check several areas of the shoulder with a temperature probe. It should slide into the meat with very little resistance."
    ]
  },
  {
    "title": "Rest, shred and serve",
    "description": [
      "Remove the pork shoulder from the smoker and allow it to rest, covered, for 30–60 minutes.",
      "Transfer the shoulder to a clean aluminum pan for shredding. Remove the bone, if present, and any unwanted pieces of fat.",
      "Remove the bay leaves from the braising liquid and spoon some of the juices back into the shredded pork for additional moisture and flavor.",
      "Reserve the remaining liquid for dipping or serving."
    ]
  }
];

const photos = [
  {
    src: "/images/food/porkshoulder-seasoning.jpg",
    alt: "Crosshatched pork shoulder coated with birria seasoning",
    label: "THE PREP",
    heading: "Scored and Seasoned",
    description: "The crosshatched shoulder is coated with chipotle adobo, Cholula, and birria seasoning before an overnight rest in the fridge.",
  },
  {
    src: "/images/food/braising-liquid.jpg",
    alt: "Birria braising liquid in an aluminum roasting pan",
    label: "THE BRAISE",
    heading: "Birria Braising Liquid",
    description: "Beef broth, onion, garlic, adobo, and spices are mixed directly in the roasting pan.",
  },
  {
    src: "/images/food/meat-transfer.jpg",
    alt: "Cooked pork shoulder in a clean aluminum pan",
    label: "READY TO SHRED",
    heading: "From the Braise to the Shredding Pan",
    description: "The pork shoulder rests covered before it goes into a clean pan for shredding.",
  },
  {
    src: birriaPulledPork.image,
    alt: "Finished pecan-smoked birria pulled pork",
    label: "THE FINISHED PORK",
    heading: "Pecan-Smoked Birria Pulled Pork",
    description: "Shredded pork tossed with the juices from the birria braise.",
  },
];

const recipeDetails = [
  [
    "Prep time",
    "15 minutes"
  ],
  [
    "Marinating time",
    "Overnight"
  ],
  [
    "Estimated cook time",
    "8–10 hours"
  ],
  [
    "Rest time",
    "30–60 minutes"
  ],
  [
    "Wood",
    "Pecan"
  ],
  [
    "Difficulty",
    "Intermediate"
  ]
];

const servingSuggestions = [
  "Quesabirria tacos with melted Oaxaca cheese",
  "Birria pulled pork rice bowls",
  "Loaded nachos",
  "Burritos",
  "Pulled pork sandwiches",
  "Straight out of the pan — no judgment here!"
];

const recommendedSides = [
  "Mexican street corn",
  "Cilantro lime rice",
  "Seasoned black beans",
  "Mexican cabbage slaw"
];

const tips = [
  "I like to score the fat cap before I put the binder and seasoning on so I can really work both into those little cuts. Give the shoulder a night in the fridge, then put it on the smoker fat side up. I went with pecan pellets for this cook because they give the pork a little sweetness along with the smoke. Easy on the extra chipotle unless you really like some heat!",
  "I used a teaspoon of jarlic in the braise. It works in a pinch! I mixed the braise right in the pan and put it on the smoker without warming it up. The adobo and Cholula did the job without olive oil or apple cider vinegar. I use the temperature to tell me when to start checking, then let the probe tell me when it’s done. When it slides in with hardly any resistance, you’re there. And whatever you do, save those juices. Spoon some back into the pork after you shred it and keep the rest for dipping. There’s a whole lot of flavor in that pan!",
];

export default function PecanSmokedBirriaPulledPork() {
  return (
    <SmokehouseRecipe
      recipeNumber={3}
      title={birriaPulledPork.title}
      introduction={
        <>
          <em>Slow smoked. Chile braised. A whole lot of flavor.</em>
          <br /><br />
          I wanted to do something a little different from traditional pulled pork, so I decided to give a pork shoulder the birria treatment. Instead of the usual BBQ rub and mustard binder, I went with chipotle peppers in adobo sauce, Cholula and birria seasoning.
          <br /><br />
          After several hours of pecan smoke, I finished the pork in a homemade birria-style braising liquid. The end result was juicy, tender pulled pork packed with smoky, savory flavor and a little heat.
          <br /><br />
          This one definitely earned a spot in my recipe collection.
        </>
      }
      details={recipeDetails}
      photos={photos}
      ingredientGroups={ingredientGroups}
      steps={steps}
      tipTitle="Tips from The Pit"
      tips={tips}
      closingNote="Who says pulled pork has to be traditional BBQ every time?"
    >
      <h2>Serving suggestions</h2>
      <ul>
        {servingSuggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}
      </ul>
      <h2>Recommended sides</h2>
      <ul>
        {recommendedSides.map((side) => <li key={side}>{side}</li>)}
      </ul>
    </SmokehouseRecipe>
  );
}
