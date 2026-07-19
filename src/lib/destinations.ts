export type Category = "city" | "beach" | "nature" | "culture";

export type BudgetLineItem = {
  label: string;
  amount: string;
};

export type Destination = {
  id: string;
  location: string;
  locationTag: string;
  title: string;
  description: string;
  map?: string;
  image: string;
  category: Category;
  badge?: string;
  badgeStyle: "light" | "emerald" | "amber";
  detail: {
    heroTag: string;
    tagline: string;
    about: string[];
    gallery: string[];
    bestSeason: string;
    topAttractions: string[];
    budgetPerDayUsd: number;
    budgetPerDayKhr: string;
    budgetBreakdown: BudgetLineItem[];
  };
};

export const categories: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "city", label: "City" },
  { id: "beach", label: "Beach & Island" },
  { id: "nature", label: "Nature & Adventure" },
  { id: "culture", label: "Culture & History" },
];

export const categoryLabels: Record<Category, string> = {
  city: "City",
  beach: "Beach & Island",
  nature: "Nature & Adventure",
  culture: "Culture & History",
};

export const destinations: Destination[] = [
  {
    id: "royal-palace",
    location: "PHNOM PENH",
    locationTag: "City",
    title: "The Royal Palace",
    description: "Explore the shimmering golden spires and the…",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8322268523125!2d104.9286771735642!3d11.563882244178663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0xf8f1809319cea6df!2sRoyal%20Palace%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1784120525825!5m2!1sen!2skh" ,
    image: "/royal-palace.webp",
    category: "city",
    badge: "TRENDING",
    badgeStyle: "light",
    detail: {
      heroTag: "Royal Landmark",
      tagline:
        "The official residence of the King of Cambodia, a dazzling complex of golden spires and sacred halls.",
      about: [
        "The Royal Palace has served as the residence of the King of Cambodia since it was built in the 1860s. The complex is a striking showcase of classical Khmer architecture, with soaring golden roofs and intricately decorated pavilions set among manicured gardens.",
        "Within its walls sits the Silver Pagoda, home to a collection of priceless Buddhist artifacts, including a life-sized gold Buddha encrusted with nearly 10,000 diamonds. Visitors can explore the Throne Hall, royal treasury, and the palace grounds, which remain an active site for royal ceremonies today.",
      ],
      gallery: ["/palace1.jpeg", "/palace2.jpg", "/palace3.jpeg"],
      bestSeason:
        "The ideal time to visit is during the Dry Season (November to February), when cool mornings make it comfortable to explore the open-air courtyards. Arrive early to avoid the midday heat and tour groups.",
      topAttractions: [
        "The Silver Pagoda",
        "Throne Hall",
        "Napoleon III Villa",
        "Royal Treasury",
      ],
      budgetPerDayUsd: 60,
      budgetPerDayKhr: "~ 245,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$30.00" },
        { label: "Dining & Street Food", amount: "$15.00" },
        { label: "Local Transport", amount: "$8.00" },
        { label: "Activities", amount: "$7.00" },
      ],
    },
  },
  {
    id: "pub-street",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3881.927078770259!2d103.8521601735964!3d13.354810306363898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3110176565345cf5%3A0x8b34e613032754ea!2sStreet%2008%2C%20Krong%20Siem%20Reap!5e0!3m2!1sen!2skh!4v1784120692049!5m2!1sen!2skh" ,
    location: "SIEM REAP",
    locationTag: "City",
    title: "Pub Street",
    description: "The electric nightlife center of Siem Reap, famous for…",
    image: "/pub_street.jpg",
    category: "city",
    badgeStyle: "light",
    detail: {
      heroTag: "Nightlife Hub",
      tagline:
        "The electric nightlife heart of Siem Reap, where neon lights, live music, and street food collide.",
      about: [
        "Pub Street is the beating heart of Siem Reap's nightlife, a pedestrian strip packed with bars, live music venues, and open-air restaurants. By day it's a relaxed spot for a coffee or foot massage; by night it transforms into a neon-lit party street.",
        "Just steps away, the Old Market and surrounding night markets offer local handicrafts, silk scarves, and Khmer street food, from fried spiders to fresh fruit shakes, making the area a one-stop introduction to Siem Reap's modern culture.",
      ],
      gallery: ["/street1.jpg", "/street2.jpeg", "/street3.jpeg"],
      bestSeason:
        "Pub Street is lively year-round since most activity happens indoors or under cover. The Dry Season (November to February) offers the most pleasant evening temperatures for walking the strip.",
      topAttractions: [
        "Old Market (Psar Chas)",
        "Angkor Night Market",
        "Temple Club",
        "Khmer BBQ street stalls",
      ],
      budgetPerDayUsd: 45,
      budgetPerDayKhr: "~ 184,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$20.00" },
        { label: "Dining & Drinks", amount: "$15.00" },
        { label: "Local Transport", amount: "$5.00" },
        { label: "Shopping", amount: "$5.00" },
      ],
    },
  },
  {
    id: "bamboo-train",
    location: "BATTAMBANG",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.4747948409645!2d103.21478447359081!3d13.069067712736837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3105498c558af879%3A0x294ea645bc43afa1!2sBamboo%20Train%20Battambang!5e0!3m2!1sen!2skh!4v1784120807557!5m2!1sen!2skh" ,
    locationTag: "City",
    title: "Bamboo Train",
    description: "A unique and thrilling heritage rail experience through the…",
    image: "/bamboo-train.webp",
    category: "city",
    badgeStyle: "light",
    detail: {
      heroTag: "Heritage Rail",
      tagline:
        "A one-of-a-kind bamboo-platform rail experience gliding through the Battambang countryside.",
      about: [
        "The Bamboo Train, or norry, is a uniquely Cambodian invention: a bamboo platform powered by a small motor that runs along a single, warped rail line left over from the French colonial era. It carries passengers through rice paddies and rural villages at surprising speed.",
        "When two trains meet, the one with fewer passengers is disassembled and lifted off the track to let the other pass, a charming ritual that's become part of the experience itself. The route ends near a small brick factory where visitors can watch traditional kiln work.",
      ],
      gallery: ["/train1.jpeg", "/train2.jpeg", "/train3.jpeg"],
      bestSeason:
        "Best visited during the Dry Season (November to February) for clear countryside views. Early morning rides avoid both the heat and the crowds.",
      topAttractions: [
        "Norry bamboo rail ride",
        "O Dambong brick kilns",
        "Battambang riverside promenade",
        "Phare Ponleu Selpak circus",
      ],
      budgetPerDayUsd: 35,
      budgetPerDayKhr: "~ 143,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$15.00" },
        { label: "Dining & Street Food", amount: "$10.00" },
        { label: "Local Transport", amount: "$5.00" },
        { label: "Activities", amount: "$5.00" },
      ],
    },
  },
  {
    id: "kampot-river",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1003338.4072074759!2d103.66302859140794!3d10.789036489577587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310905ad816f8233%3A0xfcf397aabf9d3301!2sKampot%20Province!5e0!3m2!1sen!2skh!4v1784120948419!5m2!1sen!2skh" ,
    location: "KAMPOT",
    locationTag: "City",
    title: "Kampot River",
    description: "Relax by the peaceful riverside, famous for its…",
    image: "/kampot-river.jpeg",
    category: "city",
    badgeStyle: "light",
    detail: {
      heroTag: "Riverside Retreat",
      tagline:
        "A laid-back riverside town famous for its pepper plantations, colonial architecture, and sunset cruises.",
      about: [
        "Kampot sits along a quiet river lined with faded French colonial shophouses, giving the whole town a relaxed, unhurried atmosphere. It's best known worldwide for Kampot pepper, grown on nearby plantations and prized by chefs internationally.",
        "Sunset boat cruises along the river are a Kampot ritual, offering views of limestone karsts and, on lucky evenings, bioluminescent plankton lighting up the water. The nearby Bokor Mountain adds a cool-climate day trip option.",
      ],
      gallery: ["/river1.jpeg", "/river2.jpeg", "/river3.jpeg"],
      bestSeason:
        "The Dry Season (November to February) offers the clearest skies for river sunset cruises. Visit a pepper farm in the early morning to avoid the afternoon heat.",
      topAttractions: [
        "Kampot Pepper Farms",
        "Sunset river cruise",
        "Old French Quarter",
        "Bokor National Park day trip",
      ],
      budgetPerDayUsd: 30,
      budgetPerDayKhr: "~ 123,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$12.00" },
        { label: "Dining & Street Food", amount: "$10.00" },
        { label: "Local Transport", amount: "$4.00" },
        { label: "Activities", amount: "$4.00" },
      ],
    },
  },
  {
    id: "long-beach",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125447.76839529732!2d103.16590672979358!3d10.71574965432753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3107c1eb6f5622a1%3A0x836af75a469a1d58!2sKoh%20Rong!5e0!3m2!1sen!2skh!4v1784121091821!5m2!1sen!2skh" ,
    location: "KOH RONG",
    locationTag: "Island",
    title: "Long Beach",
    description: "7 kilometers of untouched white sand and turquoise…",
    image: "/longbeach.jpeg",
    category: "beach",
    badge: "TOP RATED",
    badgeStyle: "emerald",
    detail: {
      heroTag: "Island Paradise",
      tagline:
        "7 kilometers of untouched white sand and turquoise water on Cambodia's most beloved island.",
      about: [
        "Long Beach (Sok San Beach) stretches for seven uninterrupted kilometers along the western coast of Koh Rong, one of the longest and least developed beaches in Southeast Asia. Powder-soft white sand meets clear, shallow turquoise water.",
        "Away from the party scene of Koh Rong's main pier town, Long Beach remains largely undeveloped, with only a handful of eco-bungalow resorts. At night, the shallows often glow with bioluminescent plankton, a highlight for many visitors.",
      ],
      gallery: ["/long1.jpeg", "/long2.jpeg", "/long3.jpeg"],
      bestSeason:
        "The Dry Season (November to April) offers calm seas and sunny skies, ideal for swimming and boat transfers from the mainland.",
      topAttractions: [
        "Sok San Beach sunset",
        "Bioluminescent plankton swim",
        "Snorkeling at nearby reefs",
        "Island-hopping to Koh Rong Samloem",
      ],
      budgetPerDayUsd: 40,
      budgetPerDayKhr: "~ 164,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$20.00" },
        { label: "Dining & Street Food", amount: "$10.00" },
        { label: "Boat Transport", amount: "$7.00" },
        { label: "Activities", amount: "$3.00" },
      ],
    },
  },
  {
    id: "saracen-bay",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62751.054607463506!2d103.26787803249712!3d10.583792849052898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3107eede3706b249%3A0xf4bc7be5df0f6e74!2sKoh%20Rong%20Sanloem!5e0!3m2!1sen!2skh!4v1784121598937!5m2!1sen!2skh" ,
    location: "SANLOEM",
    locationTag: "Island",
    title: "Saracen Bay",
    description: "A crescent of calm, shallow waters and boutique resorts…",
    image: "/saracen-bay.jpeg",
    category: "beach",
    badgeStyle: "light",
    detail: {
      heroTag: "Quiet Bay",
      tagline:
        "A crescent-shaped bay of calm, shallow waters lined with boutique resorts on Koh Rong Samloem.",
      about: [
        "Saracen Bay on Koh Rong Samloem offers a quieter, more upscale alternative to Koh Rong's main beaches. The gently sloping, shallow water makes it ideal for swimming, while the shoreline is dotted with boutique eco-resorts and beachfront restaurants.",
        "With fewer boats and no late-night parties, Saracen Bay attracts travelers looking to unwind. Kayaking, paddleboarding, and short jungle treks to the island's other coves are popular half-day activities.",
      ],
      gallery: ["/beach1.jpeg", "/beach2.jpg", "/beach3.jpeg"],
      bestSeason:
        "Visit during the Dry Season (November to April) for the calmest waters and best snorkeling visibility.",
      topAttractions: [
        "Saracen Bay sunset",
        "Kayaking and paddleboarding",
        "Jungle trek to Lazy Beach",
        "Beachfront seafood dinners",
      ],
      budgetPerDayUsd: 45,
      budgetPerDayKhr: "~ 184,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$25.00" },
        { label: "Dining & Street Food", amount: "$10.00" },
        { label: "Boat Transport", amount: "$7.00" },
        { label: "Activities", amount: "$3.00" },
      ],
    },
  },
  {
    id: "kep-beach",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.2769065919456!2d104.29135412354749!3d10.478823514615623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109cd5132319143%3A0x1d51ede4f6efea9!2sKep%20Beach!5e0!3m2!1sen!2skh!4v1784121688931!5m2!1sen!2skh" ,
    location: "KEP",
    locationTag: "Beach",
    title: "Kep Beach",
    description: "Known for its world-famous crab market and serene,…",
    image: "/kep-beach.jpeg",
    category: "beach",
    badgeStyle: "light",
    detail: {
      heroTag: "Coastal Charm",
      tagline:
        "A serene seaside town known for its famous crab market and crumbling colonial villas.",
      about: [
        "Kep is a small, relaxed coastal town best known for its crab market, where vendors serve Kampot-pepper crab caught fresh from the bay just meters away. The town's pebbly beach and quiet promenade make it a favorite for a slower pace of travel.",
        "Scattered throughout Kep are the ruins of abandoned French and Khmer Rouge-era villas, slowly being reclaimed by jungle, offering an atmospheric contrast to the town's laid-back seafood culture.",
      ],
      gallery: ["/kep1.jpeg", "/kep2.jpeg", "/kep3.jpeg"],
      bestSeason:
        "The Dry Season (November to February) is best for calm seas and comfortable seaside walks along the promenade.",
      topAttractions: [
        "Kep Crab Market",
        "Abandoned villa ruins",
        "Kep National Park trail",
        "Rabbit Island day trip",
      ],
      budgetPerDayUsd: 35,
      budgetPerDayKhr: "~ 143,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$15.00" },
        { label: "Dining & Seafood", amount: "$12.00" },
        { label: "Local Transport", amount: "$4.00" },
        { label: "Activities", amount: "$4.00" },
      ],
    },
  },
  {
    id: "otres-beach",
    location: "SIHANOUKVILLE",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31376.905557185295!2d103.53079986340663!3d10.570314520070623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310809ddbbbdc483%3A0xd82e2ec4eacbd102!2sOtres%20Beach!5e0!3m2!1sen!2skh!4v1784121955950!5m2!1sen!2skh",
    locationTag: "Beach",
    title: "Otres Beach",
    description: "A chilled-out stretch of sand with boutique bars, organic…",
    image: "/otres-beach.jpeg",
    category: "beach",
    badgeStyle: "light",
    detail: {
      heroTag: "Boho Beach",
      tagline:
        "A chilled-out stretch of sand with boutique bars, organic cafes, and a laid-back boho atmosphere.",
      about: [
        "Otres Beach is the mellow, boho counterpart to Sihanoukville's busier strips, favored by long-term travelers and digital nomads. Wooden beach bars, hammocks, and organic cafes line the shore rather than high-rise development.",
        "The beach splits into two areas, Otres 1 and Otres 2, each with its own laid-back character, from live-music bars to quiet yoga retreats, all within walking distance of soft sand and calm water.",
      ],
      gallery: ["/teas1.jpg", "/teas2.webp", "/teas3.webp"],
      bestSeason:
        "The Dry Season (November to April) offers the best beach weather, though Otres stays pleasant most of the year.",
      topAttractions: [
        "Otres 1 beach bars",
        "Otres 2 sunset yoga",
        "Otres Market (weekends)",
        "Boat trips to nearby islands",
      ],
      budgetPerDayUsd: 30,
      budgetPerDayKhr: "~ 123,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$12.00" },
        { label: "Dining & Street Food", amount: "$10.00" },
        { label: "Local Transport", amount: "$4.00" },
        { label: "Activities", amount: "$4.00" },
      ],
    },
  },
  {
    id: "bou-sra-waterfall",
    location: "MONDULKIRI",
    locationTag: "Adventure",
    title: "Bou Sra Waterfall",
    description: "Cambodia's most famous double-drop waterfall,…",
    map: " https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2062.8985019388556!2d107.41635669837397!3d12.566825218128264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31725dbd6bdc8991%3A0x568a7d3584200743!2sBousra%20Waterfall!5e0!3m2!1sen!2skh!4v1783826413880!5m2!1sen!2skh",
    image: "/Bousra.jpg",
    category: "nature",
    badge: "SEASONAL",
    badgeStyle: "amber",
    detail: {
      heroTag: "Waterfall",
      tagline:
        "Cambodia's most famous double-drop waterfall, cascading through the misty highlands of Mondulkiri.",
      about: [
        "Bou Sra Waterfall is Cambodia's tallest and most spectacular waterfall, falling in two dramatic tiers through dense highland jungle. The thunderous lower tier is easily accessible, while a short jungle trail leads to the equally impressive upper tier.",
        "The surrounding Bou Sra area is home to the indigenous Bunong people, and visitors can combine a waterfall visit with a traditional ox-cart ride or a stop at a nearby coffee plantation.",
      ],
      gallery: ["/busra1.png", "/busra2.png", "/people.png"],
      bestSeason:
        "Visit during or just after the Wet Season (June to October) when water flow is at its most powerful. The Dry Season offers easier trails but a much thinner cascade.",
      topAttractions: [
        "Bou Sra lower and upper tiers",
        "Bunong village visit",
        "Highland coffee plantations",
        "Ox-cart jungle rides",
      ],
      budgetPerDayUsd: 40,
      budgetPerDayKhr: "~ 164,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$18.00" },
        { label: "Dining & Street Food", amount: "$10.00" },
        { label: "Local Transport", amount: "$8.00" },
        { label: "Activities", amount: "$4.00" },
      ],
    },
  },
  {
    id: "cardamom-mts",
    location: "KOH KONG",
    locationTag: "Nature",
    title: "Cardamom Mts",
    description: "One of Southeast Asia's last great wildernesses, perfect…",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125068.69922771573!2d102.94935586583262!3d11.595030153292727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310670106f53dec9%3A0x90de152aa14531b1!2sKhemarak%20Phoumin!5e0!3m2!1sen!2skh!4v1783826826382!5m2!1sen!2skh",
    image: "/forest.jpg",
    category: "nature",
    badgeStyle: "light",
    detail: {
      heroTag: "Wilderness",
      tagline:
        "One of Southeast Asia's last great wildernesses, home to dense rainforest and rare wildlife.",
      about: [
        "The Cardamom Mountains form one of the largest remaining rainforest wildernesses in mainland Southeast Asia, sheltering species like the Asian elephant, clouded leopard, and pileated gibbon. Community-based ecotourism projects offer trekking and river tours deep into the range.",
        "Multi-day treks pass through remote villages, cross rivers by traditional boat, and camp under thick jungle canopy, making the Cardamoms one of Cambodia's premier destinations for serious adventure travel.",
      ],
      gallery: ["/waterfall1.png", "/tatai.png", "/kirirom.png", "/gipart.png" ,"/ah.png"],
      bestSeason:
        "The Dry Season (November to April) offers safer river crossings and more accessible trekking trails.",
      topAttractions: [
        "Chi Phat ecotourism trails",
        "Tatai River boat tours",
        "Wildlife spotting treks",
        "Areng Valley community stays",
      ],
      budgetPerDayUsd: 45,
      budgetPerDayKhr: "~ 184,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$15.00" },
        { label: "Guided Trekking", amount: "$20.00" },
        { label: "Dining", amount: "$7.00" },
        { label: "Local Transport", amount: "$3.00" },
      ],
    },
  },
  {
    id: "bokor-national-park",
    location: "KAMPOT",
    locationTag: "Nature",
    title: "Bokor National Park",
    description: "Cool mountain air, panoramic coastal views, and mysterious",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125486.38633367103!2d103.88239334335937!3d10.622139599999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31085b030562e995%3A0xc6bfec8ef7ef76f8!2sBokor%20Hill%20Station!5e0!3m2!1sen!2skh!4v1783827044057!5m2!1sen!2skh",
    image: "/bokor-national-park.jpg",
   
    

    category: "nature",
    badgeStyle: "light",
    detail: {
      heroTag: "Mountain Park",
      tagline:
        "Cool mountain air, panoramic coastal views, and the mysterious ruins of an abandoned hill station.",
      about: [
        "Bokor National Park sits atop a plateau overlooking the Gulf of Thailand, offering a noticeably cooler climate than the coast below. At its summit lies Bokor Hill Station, a French colonial resort abandoned in the 1970s, its crumbling casino and church now wrapped in fog and jungle.",
        "The park is also home to waterfalls, hiking trails, and populations of native wildlife, making it a popular day trip from Kampot for both history and nature.",
      ],
      gallery: ["/grandma.jpg", "/church.jpg", "/inclouding.jpg", "/pagoda.jpg","/pepperfarm.jpg"],
      bestSeason:
        "Visit during the Dry Season (November to February) for the clearest views; the summit is often shrouded in mist during the Wet Season.",
      topAttractions: [
        "Bokor Hill Station ruins",
        "Wat Sampov Pram",
        "Popokvil Waterfall",
        "Old French Catholic Church",
      ],
      budgetPerDayUsd: 30,
      budgetPerDayKhr: "~ 123,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$12.00" },
        { label: "Dining & Street Food", amount: "$8.00" },
        { label: "Local Transport", amount: "$7.00" },
        { label: "Activities", amount: "$3.00" },
      ],
    },
  },
  {
    id: "elephant-valley",
    location: "MONDULKIRI",
    locationTag: "Adventure",
    title: "Elephant Valley",
    description: "An ethical sanctuary where you can observe rescued…",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3895.9699939585435!2d107.17562497360035!3d12.451719226066036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3172f0cfac1c8777%3A0x697a241e12a34b21!2sELIE%20%26%20The%20Elephant%20Valley%20Project!5e0!3m2!1sen!2skh!4v1783827199660!5m2!1sen!2skh",
    image: "/elephant.jpg",
    category: "nature",
    badgeStyle: "light",
    detail: {
      heroTag: "Ethical Sanctuary",
      tagline:
        "An ethical sanctuary where rescued elephants roam freely through Mondulkiri's forested valleys.",
      about: [
        "Elephant Valley Project is a pioneering ethical sanctuary where former logging and tourism elephants are rehabilitated and allowed to roam free in a forested valley. Unlike riding camps, visitors observe the elephants from a respectful distance as they bathe, forage, and socialize naturally.",
        "The sanctuary also supports the local Bunong community through employment and forest conservation, making a visit here both a wildlife experience and a way to support sustainable tourism in the region.",
      ],
      gallery: [
        "/elephant3.png",
        "/elephant1.png",
        "/elephant2.png"
      ],
      bestSeason:
        "The Dry Season (November to February) offers the coolest, most comfortable trekking conditions to observe the elephants.",
      topAttractions: [
        "Elephant observation walk",
        "Bunong village visit",
        "Forest waterfall swim",
        "Highland coffee tasting",
      ],
      budgetPerDayUsd: 55,
      budgetPerDayKhr: "~ 225,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$20.00" },
        { label: "Sanctuary Visit", amount: "$25.00" },
        { label: "Dining", amount: "$7.00" },
        { label: "Local Transport", amount: "$3.00" },
      ],
    },
  },
  {
    id: "angkor-wat",
    location: "SIEM REAP",
    locationTag: "Heritage",
    title: "Angkor Wat",
    description: "The world's largest religious monument and a breathtaking",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3880.9976164977234!2d103.86441077361833!3d13.412474505062214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3110168aea9a272d%3A0x3eaba81157b0418d!2sAngkor%20Wat!5e0!3m2!1sen!2skh!4v1783827297119!5m2!1sen!2skh",
    image: "/angkor1.png",
    category: "culture",
    badge: "MUST VISIT",
    badgeStyle: "light",
    detail: {
      heroTag: "UNESCO World Heritage",
      tagline:
        "The gateway to the ancient world, where mystical temple ruins meet vibrant modern Cambodian culture.",
      about: [
        "Siem Reap is the soul of Cambodia, a city that seamlessly blends the ancient majesty of the Khmer Empire with the bustling energy of a modern travel hub. At its heart lies the Angkor Archaeological Park, a sprawling complex of stone temples, intricate bas-reliefs, and hidden jungle shrines that transport visitors back to the 12th century.",
        "Beyond the temples, Siem Reap offers a rich tapestry of experiences. From the floating villages of Tonle Sap Lake to the artisanal workshops of Les Artisans d'Angkor, the city is a testament to the resilience and creativity of the Cambodian people. At night, the town transforms with the neon glow of Pub Street and the refined flavors of high-end Khmer gastronomy.",
      ],
      gallery: [
        "/angkorwat.jpg",
        "/bayon.jpg",
        "/taprom1.jpg",
        "/taprom.png",
        "/taprom2.png",
      ],
      bestSeason:
        'The ideal time to visit is during the Dry Season (November to February). The weather is cool and pleasant, perfect for long days exploring temples. For fewer crowds, consider the "Green Season" (May to October) when the landscapes are lush and vibrant.',
      topAttractions: [
        "Angkor Wat Main Temple",
        "Bayon (The Temple of Faces)",
        "Phare, The Cambodian Circus",
        "Banteay Srei (Pink Sandstone)",
      ],
      budgetPerDayUsd: 85,
      budgetPerDayKhr: "~ 345,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$45.00" },
        { label: "Dining & Street Food", amount: "$20.00" },
        { label: "Local Transport", amount: "$10.00" },
        { label: "Activities", amount: "$10.00" },
      ],
    },
  },
  {
    id: "wat-ek-phnom",
    location: "BATTAMBANG",
    locationTag: "History",
    title: "Wat Ek Phnom",
    description: "An atmospheric 11th-century Angkorian temple featuring…",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3884.9948122969054!2d103.18542967361348!3d13.162726910662139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31054a8fab96cad1%3A0x7ebd23a06dfe5208!2sEk%20Phnom%20Pagoda!5e0!3m2!1sen!2skh!4v1783827462076!5m2!1sen!2skh" ,
    image: "/wat-ek-phnom.jpeg",
    category: "culture",
    badgeStyle: "light",
    detail: {
      heroTag: "Ancient Temple",
      tagline:
        "An atmospheric 11th-century Angkorian temple standing beside a towering modern reclining Buddha.",
      about: [
        "Wat Ek Phnom is a partially ruined 11th-century Angkorian temple set on the outskirts of Battambang, notable for its finely carved lintels and quiet, rarely-crowded atmosphere compared to Siem Reap's major sites.",
        "Right beside the ancient ruins stands a huge modern reclining Buddha statue and an active pagoda, creating a striking juxtaposition between centuries-old stonework and contemporary Khmer Buddhist practice.",
      ],
      gallery: [
        "/pagoda2.png",
        "/sompov.png",
        "/river.png",
        "/ekphnom.png",
        "/psa.png",
      ],
      bestSeason:
        "Best visited in the Dry Season (November to February) for comfortable temple exploring in the open sun.",
      topAttractions: [
        "Wat Ek Phnom ruins",
        "Reclining Buddha statue",
        "Carved sandstone lintels",
        "Boat ride along Sangkae River",
      ],
      budgetPerDayUsd: 30,
      budgetPerDayKhr: "~ 123,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$12.00" },
        { label: "Dining & Street Food", amount: "$8.00" },
        { label: "Local Transport", amount: "$6.00" },
        { label: "Activities", amount: "$4.00" },
      ],
    },
  },
  {
    id: "phnom-chisor",
    location: "KAMPOT",
    locationTag: "Culture",
    title: "Phnom Chisor",
    description: "A magnificent Angkorian hilltop temple offering…",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7828.112966447043!2d104.81843233562198!3d11.183453881119892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31096f982cc2a05f%3A0x832a4136ab4de7c!2sChisor%20Mountain%20Temple!5e0!3m2!1sen!2skh!4v1783827542995!5m2!1sen!2skh",
    image: "/phnom-chisor.jpeg",
    category: "culture",
    badgeStyle: "light",
    detail: {
      heroTag: "Hilltop Temple",
      tagline:
        "A magnificent Angkorian hilltop temple offering sweeping views across the Cambodian countryside.",
      about: [
        "Phnom Chisor is a 10th-century brick and laterite temple perched atop a lone hill rising from the flat surrounding plains. The climb of several hundred steps rewards visitors with panoramic views over rice paddies stretching to the horizon.",
        "Far less visited than the temples of Angkor, Phnom Chisor retains a peaceful, contemplative atmosphere, with an active modern pagoda sharing the hilltop alongside the ancient ruins.",
      ],
      gallery: [
        "/gisor1.png",
        "/bati.png",
        "/tamao.png",
        "/phnomda.png",
        "/tamok.png",
      ],
      bestSeason:
        "The Dry Season (November to February) offers the clearest countryside views from the summit and safer footing on the stairs.",
      topAttractions: [
        "Phnom Chisor summit temple",
        "Countryside viewpoint",
        "Sen Nokor Buddhist site",
        "Local hilltop pagoda",
      ],
      budgetPerDayUsd: 25,
      budgetPerDayKhr: "~ 102,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$10.00" },
        { label: "Dining & Street Food", amount: "$7.00" },
        { label: "Local Transport", amount: "$5.00" },
        { label: "Activities", amount: "$3.00" },
      ],
    },
  },
  {
    id: "national-museum",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994631.0431867368!2d103.07472498845976!3d12.46544760872874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514824227a9d%3A0xb8be437d2b4aa725!2sNational%20Museum%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1784123381792!5m2!1sen!2skh",
    location: "PHNOM PENH",
    locationTag: "History",
    title: "National Museum",
    description: "The home of Cambodia's cultural treasures, housed in",
    image: "/national-museum.jpg",
    category: "culture",
    badgeStyle: "light",
    detail: {
      heroTag: "Museum",
      tagline:
        "The home of Cambodia's cultural treasures, housed in a striking terracotta-red traditional building.",
      about: [
        "The National Museum of Cambodia holds the world's largest collection of Khmer art, spanning from prehistoric artifacts to sculptures from the Angkor era. The building itself, designed in traditional Khmer style with a distinctive terracotta facade, is a landmark of Phnom Penh.",
        "Highlights include an extensive collection of sandstone and bronze statues rescued from temples across the country, offering essential context for understanding the artistry behind sites like Angkor Wat.",
      ],
      gallery: ["/museum.png", "/museum1.png", "/museum2.png"],
      bestSeason:
        "Open year-round as an indoor museum; the Dry Season (November to February) pairs well with combining it with other outdoor Phnom Penh sights.",
      topAttractions: [
        "Angkorian sculpture galleries",
        "Central courtyard garden",
        "Bronze Buddha collection",
        "Museum gift shop",
      ],
      budgetPerDayUsd: 55,
      budgetPerDayKhr: "~ 225,000 KHR",
      budgetBreakdown: [
        { label: "Accommodation", amount: "$28.00" },
        { label: "Dining & Street Food", amount: "$15.00" },
        { label: "Local Transport", amount: "$7.00" },
        { label: "Activities", amount: "$5.00" },
      ],
    },
  },
];

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((destination) => destination.id === id);
}
