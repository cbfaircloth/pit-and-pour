import BourbonReviewTemplate from "../components/BourbonReviewTemplate";

const photos = [
  {
    src: "/images/bourbon/eaglerare.webp",
    alt: "Eagle Rare 10 Year bottle beside a glass of bourbon over ice",
    label: "01 / THE BOTTLE",
    title: "Eagle Rare 10 Year",
    description: "One of the two bottles I got for Christmas.",
  },
  {
    src: "/images/bourbon/eaglerare_bottle.webp",
    alt: "Silver eagle and 10-year age statement on the black Eagle Rare label",
    label: "02 / THE DETAILS",
    title: "A Closer Look",
    description: "Ten years old and bottled at 90 proof.",
  },
  {
    src: "/images/bourbon/eaglerare_ice.webp",
    alt: "Amber bourbon and ice in an etched rocks glass",
    label: "03 / THE POUR",
    title: "On the Rocks",
    description: "A little less tingle with every sip as the ice melts.",
  },
];

const introduction = [
  "I got two bottles of Eagle Rare 10 Year for Christmas. Two guys I think the world of picked out the exact same bourbon for me. After that first sip, I was mighty glad I had a second bottle!",
  "Since both bottles were gifts, I couldn't tell you what either of the guys paid. I've seen it as low as $49. Other places run anywhere from $58 to $114, with the average hanging around $70 from what I've seen.",
];

const details = [
  { label: "THE BOTTLE", value: "Eagle Rare 10 Year" },
  { label: "PROOF", value: "90 Proof (45% ABV)" },
  { label: "MY PREFERENCE", value: "On the Rocks" },
  { label: "PRICE PAID", value: "Christmas Gift" },
  { label: "WOULD I BUY IT?", value: "100% Yes!" },
];

const tastingNotes = [
  {
    title: "The Nose",
    paragraphs: [
      "Right off the nose, I get a subtle brush of floral notes, a little orange peel, some maple and a touch of honey.",
    ],
  },
  {
    title: "The First Sip",
    paragraphs: [
      "That first sip is absolutely delicious. It starts off sweet, then mellows into a little tingle of spice on the back end.",
    ],
  },
  {
    title: "The Burn & Finish",
    paragraphs: [
      "That tingle hangs around just long enough to tickle the tongue. It goes down smooth with a sweet swallow.",
    ],
  },
  {
    title: "How I Drink It",
    paragraphs: [
      "I'm enjoying this one on the rocks. As the ice melts, it turns the knob down on that tingle. The burn dies down, and I'm left with a sweet sip of 90 proof to enjoy.",
    ],
  },
];

const finalPour = [
  "I can just picture myself sitting by the smoke pit with a glass of this in my hand, listening to the wood crackle while I've got some meat smoking for tomorrow night's dinner. How peaceful would that be?",
  "Or give me a slow fire, a few good friends and a bottle of Eagle Rare. We could sit there for hours, sharing a laugh and bringing up old memories.",
  "Two excellent Christmas gifts from two guys I think the world of. Fellas, you picked one heck of a sipper.",
  <strong>I didn't buy either of these bottles. Would I buy one? 100%!</strong>,
  <strong>10/10. Highly recommend!</strong>,
];

export default function EagleRare10() {
  return (
    <BourbonReviewTemplate
      title="Eagle Rare 10 Year — A Christmas Gift Worth Getting Twice"
      introduction={introduction}
      details={details}
      photos={photos}
      tastingNotes={tastingNotes}
      finalPour={finalPour}
    />
  );
}
