export type PackageDay = {
  day: number;
  title: string;
  description: string;
  image: string;
};

export type TravelPackage = {
  id: string;
  province: string;
  title: string;
  tagline: string;
  coverImage: string;
  durationDays: number;
  priceFromUsd: number;
  highlights: string[];
  itinerary: PackageDay[];
};

export const packages: TravelPackage[] = [
  {
    id: "siem-reap-3-day-explorer",
    province: "Siem Reap",
    title: "Siem Reap 3-Day Explorer",
    tagline:
      "Sunrise temples, hidden ruins, and the electric nights of Pub Street.",
    coverImage: "/angkorwat.jpg",
    durationDays: 3,
    priceFromUsd: 220,
    highlights: [
      "Sunrise at Angkor Wat",
      "The Bayon's stone faces",
      "Tonle Sap floating villages",
      "Pub Street nightlife",
    ],
    itinerary: [
      {
        day: 1,
        title: "Sunrise at Angkor Wat",
        description:
          "Start before dawn to watch the sun rise behind Angkor Wat's five towers. Spend the morning exploring the main temple complex, then rest through the midday heat before an afternoon visit to Angkor Thom's south gate.",
        image: "/angkorwat.jpg",
      },
      {
        day: 2,
        title: "The Bayon and Ta Prohm",
        description:
          "Wander among the 200 serene stone faces of the Bayon, then head to Ta Prohm, where centuries-old silk-cotton trees grow through the temple ruins. In the evening, catch a Phare Cambodian Circus show back in town.",
        image: "/bayon.jpg",
      },
      {
        day: 3,
        title: "Tonle Sap and Pub Street",
        description:
          "Take a morning boat tour through the floating villages of Tonle Sap Lake, Southeast Asia's largest freshwater lake. Spend the afternoon at leisure before closing the trip with dinner and drinks on Pub Street.",
        image: "/pub_street.jpg",
      },
    ],
  },
  {
    id: "mondulkiri-highlands-trek",
    province: "Mondulkiri",
    title: "Mondulkiri Highlands Trek",
    tagline:
      "Misty highlands, thundering waterfalls, and an ethical elephant sanctuary.",
    coverImage: "/Bousra.jpg",
    durationDays: 3,
    priceFromUsd: 260,
    highlights: [
      "Bou Sra double-drop waterfall",
      "Ethical elephant sanctuary walk",
      "Bunong village visit",
      "Highland coffee plantation",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival and Bou Sra Waterfall",
        description:
          "Arrive in Sen Monorom and head straight for Bou Sra, Cambodia's tallest and most dramatic waterfall. Explore both the lower and upper tiers before settling into a highland guesthouse for the night.",
        image: "/Bousra.jpg",
      },
      {
        day: 2,
        title: "Elephant Valley Sanctuary",
        description:
          "Spend the day at an ethical elephant sanctuary, observing rescued elephants roam and bathe freely in the forest. No riding, just quiet observation alongside the local Bunong caretakers.",
        image: "/elephant.jpg",
      },
      {
        day: 3,
        title: "Bunong Village and Coffee Trail",
        description:
          "Visit a traditional Bunong village for an ox-cart ride and a look at indigenous highland life, then finish with a tasting at a family-run highland coffee plantation before heading back.",
        image: "/coffee.jpg",
      },
    ],
  },
  {
    id: "kampot-riverside-retreat",
    province: "Kampot",
    title: "Kampot Riverside Retreat",
    tagline:
      "A slow-paced escape along the river, through pepper farms, and up into cool mountain air.",
    coverImage: "/tonle-sap.jpg",
    durationDays: 2,
    priceFromUsd: 140,
    highlights: [
      "Kampot pepper farm tour",
      "Sunset river cruise",
      "Old French Quarter walk",
      "Bokor National Park day trip",
    ],
    itinerary: [
      {
        day: 1,
        title: "Pepper Farms and Sunset Cruise",
        description:
          "Tour a Kampot pepper plantation to learn how the region's famous export is grown and harvested. As evening falls, board a boat for a sunset cruise along the Kampot River, keeping an eye out for glowing plankton after dark.",
        image: "/tonle-sap.jpg",
      },
      {
        day: 2,
        title: "Bokor National Park",
        description:
          "Head up into the cool air of Bokor National Park to explore the fog-wrapped ruins of an abandoned French hill station, then wind down back in town with a walk through Kampot's fading colonial-era Old Quarter.",
        image: "/forest.jpg",
      },
    ],
  },
];

export function getPackageById(id: string): TravelPackage | undefined {
  return packages.find((pkg) => pkg.id === id);
}
