import BourbonReviewTemplate from "../components/BourbonReviewTemplate";

const photos = [
  {
    src: "/images/bourbon/greenriver-bottle-glass-ice.jpg",
    alt: "Green River Wheated Bourbon bottle beside a glass of bourbon over ice",
    label: "01 / THE BOTTLE",
    title: "Green River Wheated Bourbon",
    description: "The bottle and the pour.",
  },
  {
    src: "/images/bourbon/greenriver-bottle.jpg",
    alt: "Close-up of the Green River Wheated Bourbon bottle",
    label: "02 / THE DETAILS",
    title: "A Closer Look",
    description: "Green River Wheated Bourbon at 90 proof.",
  },
  {
    src: "/images/bourbon/greenriver-glass.jpg",
    alt: "A glass of Green River Wheated Bourbon over ice",
    label: "03 / THE POUR",
    title: "On the Rocks",
    description: "Another bourbon on ice, as usual.",
  },
];

const introduction = [
  "I've had some good bourbon from Green River, and their Wheated Bourbon is no exception. Coming in at 90 proof and costing me $34.95, this is one of those bottles that proves you don't have to spend a ridiculous amount of money to get a good pour.",
  "Tonight, I'm enjoying it the way I usually enjoy my bourbon — on the rocks.",
];

const details = [
  { label: "THE BOTTLE", value: "Green River Wheated Bourbon" },
  { label: "PROOF", value: "90 Proof (45% ABV)" },
  { label: "MY PREFERENCE", value: "On the Rocks" },
  { label: "PRICE PAID", value: "$34.95" },
  { label: "WOULD I BUY AGAIN?", value: "Absolutely!" },
];

const tastingNotes = [
  {
    title: "The Nose",
    paragraphs: [
      "Right off the nose, I'm picking up some sweet honey and maple notes. It's a pleasant combination that gives you a little preview of the sweetness you're about to experience.",
    ],
  },
  {
    title: "The First Sip",
    paragraphs: [
      "That first sip is a soft one. The sweetness bounces around on the tongue before you're greeted with a little kick of spice on the backend.",
      "It's a nice balance between sweetness and spice, with neither one overpowering the other.",
    ],
  },
  {
    title: "The Burn & Finish",
    paragraphs: [
      "There's a gentle burn that makes itself known, but it's nothing overwhelming.",
      "The flavor sticks around for a moment before going down the hatch, leaving you wanting another sip. And that's certainly not a bad thing!",
    ],
  },
  {
    title: "How I Drink It",
    paragraphs: [
      "As usual, I'm drinking this one on the rocks.",
      "As the ice starts melting, it takes away a significant amount of that burn and leaves behind a sweet, tasty sip. For me, that's where this bourbon really shines.",
    ],
  },
];

const finalPour = [
  "Green River makes some good stuff, and this Wheated Bourbon is another example of that.",
  "Between the honey and maple on the nose, the sweetness on the tongue, and that little kick of spice on the backend, there's a lot to appreciate about this bottle.",
  "At $34.95, I really can't complain.",
  <strong>Would I buy another bottle? Absolutely!</strong>,
  <><strong>My Verdict:</strong> A soft, sweet, flavorful bourbon with just enough spice and warmth to keep things interesting. Well worth the price and definitely deserving of another spot on my shelf.</>,
];

export default function GreenRiverWheated() {
  return (
    <BourbonReviewTemplate
      title="Green River Wheated Bourbon — Worth Every Penny"
      introduction={introduction}
      details={details}
      photos={photos}
      tastingNotes={tastingNotes}
      finalPour={finalPour}
    />
  );
}
