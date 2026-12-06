// Content for the KNN Travels site.
// TODO(KNN): phone, email, address, stats and "since" are carried over from the previous template.
// Replace them with KNN Travels' real details before launch.
// PACKAGE PRICES, DURATIONS AND ITINERARIES ARE INDICATIVE PLACEHOLDERS: replace them with live rates.

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;

export const img = {
  makkah: u("1565552645632-d725f8bfc19a"),
  madinah: u("1591604129939-f1efa4d9f7fa"),
  dubai: u("1512453979798-5ea266f8880c"),
  istanbul: u("1524231757912-21f4fe3a7200"),
  blueMosque: u("1541432901042-2d8bd64b4a9b"),
  cappadocia: u("1641128324972-af3212f0f6bd"),
  maldives: u("1514282401047-d79a71a590e8"),
  kualaLumpur: u("1596422846543-75c6fc197f07"),
  singapore: u("1525625293386-3f8f99389edd"),
  thailand: u("1528181304800-259b08848526"),
  london: u("1513635269975-59663e0ac1ad"),
  switzerland: u("1530122037265-a5f1f91d3b99"),
  paris: u("1502602898657-3e91760cbb34"),
  canada: u("1503614472-8c93d56e92ce"),
  bali: u("1537996194471-e657df975ab4"),
  wing: u("1436491865332-7a61a109cc05"),
  beach: u("1507525428034-b723cf961d3e"),
  egypt: u("1539650116574-8efeb43e2750"),
  georgia: u("1565008576549-57569a49371d"),
  team: u("1521737604893-d14cc237f11d"),
  takeoff: u("1544016768-982d1554f0b9"),
  // Northern Pakistan, Unsplash License: Hunza Valley (8qCtP97jgoE) and a braided river valley (Zl7SGXzmGzY).
  hunza: u("1514558427911-8e293bebf18c"),
  riverValley: u("1667922210719-566cbfec2b11"),
  // Local photos, Unsplash License, location checked on each photo page.
  swatLake: u("1597350340158-6b2c2ff93a3e"), // Swat (tLQilJWfTd4)
  swatKayak: u("1624911657909-02c92101eebc"), // Swat (vpAbA4jdHYk)
  peshawarAlley: u("1690015695305-a5e0218125a8"), // Peshawar (YV84gS6ht9A)
  peshawarStreet: u("1681230744440-9bb4dfe84c73"), // Peshawar (plF_gK0zNyg)
  hannaLake: u("1622592292759-329197268452"), // Hanna Lake, Quetta (wAKS54BB7nk)
  quettaFlock: u("1601363128380-11aadd16f366"), // Quetta (pR1e8mfThW0)
};

// Khudai Noor Nasar's own photos and reel covers, from the KNN Travels Instagram.
export const knnPhotos = {
  portrait: "/knn/khudai-noor-nasar.webp",
  reelOnTheRoad: "/knn/reel-on-the-road.webp",
  reelSwatOrKohat: "/knn/reel-swat-or-kohat.webp",
};

export const site = {
  name: "KNN Travels",
  tagline: "Every journey, a story",
  // TODO(KNN): add the KNN Travels licence number. Licence badges stay hidden while this is empty.
  licence: "",
  // TODO(KNN): demo number for now. Replace with KNN's own mobile/WhatsApp before launch.
  phoneDisplay: "+92 300 2661456",
  phoneHref: "tel:+923002661456",
  whatsapp: "923002661456",
  email: "info@knntravels.com",
  // KNN Travels' public channels (handle @knntravels). Instagram and YouTube verified from the live profiles.
  social: {
    facebook: "https://www.facebook.com/knntravels",
    instagram: "https://www.instagram.com/knntravels/",
    tiktok: "https://www.tiktok.com/@knntravels",
    youtube: "https://www.youtube.com/@KNNTravels",
  },
};

export const stats = [
  { value: "100", label: "Years on the road", note: "Since a nomad great-grandfather" },
  { value: "20+", label: "Years in journalism", note: "Reporting from the hardest places" },
  { value: "195", label: "Countries for visas", note: "Visa filing worldwide" },
  { value: "1", label: "Promise", note: "Every journey, a story" },
];

export type Category = "umrah" | "holiday";

// Local = inside Pakistan, where KNN Travels films and travels. The site shows Local by default.
export type Scope = "local" | "international";
export const scopes: { key: Scope; label: string }[] = [
  { key: "local", label: "Local · Pakistan" },
  { key: "international", label: "International" },
];

export type Destination = {
  slug: string;
  name: string;
  region: string;
  image: string;
  scope: Scope;
};

export const destinations: Destination[] = [
  { slug: "hunza", name: "Hunza Valley", region: "Gilgit-Baltistan", image: img.hunza, scope: "local" },
  { slug: "swat", name: "Swat Valley", region: "Khyber Pakhtunkhwa", image: img.swatLake, scope: "local" },
  { slug: "peshawar", name: "Peshawar", region: "Old city and food streets", image: img.peshawarAlley, scope: "local" },
  { slug: "quetta", name: "Quetta and Khanozai", region: "Balochistan", image: img.hannaLake, scope: "local" },
  { slug: "saudi-arabia", name: "Saudi Arabia", region: "Makkah and Madinah", image: img.makkah, scope: "international" },
  { slug: "turkey", name: "Turkey", region: "Europe and Asia", image: img.cappadocia, scope: "international" },
  { slug: "uae", name: "Dubai", region: "United Arab Emirates", image: img.dubai, scope: "international" },
  { slug: "maldives", name: "Maldives", region: "Indian Ocean", image: img.maldives, scope: "international" },
  { slug: "malaysia", name: "Malaysia", region: "Southeast Asia", image: img.kualaLumpur, scope: "international" },
  { slug: "thailand", name: "Thailand", region: "Southeast Asia", image: img.thailand, scope: "international" },
  { slug: "georgia", name: "Georgia", region: "Caucasus", image: img.georgia, scope: "international" },
  { slug: "europe", name: "Europe", region: "Switzerland and France", image: img.switzerland, scope: "international" },
  { slug: "egypt", name: "Egypt", region: "North Africa", image: img.egypt, scope: "international" },
];

export type Package = {
  slug: string;
  title: string;
  destination: string;
  category: Category;
  region: string;
  days: number;
  nights: number;
  price: number;
  wasPrice?: number;
  image: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: { title: string; detail: string }[];
};

export const packages: Package[] = [
  {
    slug: "hunza-karakoram",
    title: "Hunza and the Karakoram",
    destination: "hunza",
    category: "holiday",
    region: "Gilgit-Baltistan",
    days: 7,
    nights: 6,
    price: 95000,
    image: img.hunza,
    gallery: [img.hunza, img.riverValley],
    summary:
      "Up the Karakoram Highway to Hunza: centuries-old forts, the turquoise water of Attabad Lake, the Passu Cones and apricot orchards, with time to sit with the families who live there.",
    highlights: ["Baltit and Altit forts", "Attabad Lake and Passu Cones", "Khunjerab Pass day trip"],
    includes: [
      "Private car with an experienced mountain driver",
      "6 nights in hotels and guesthouses with breakfast",
      "Local guide in Hunza",
      "Fort entry tickets",
    ],
    excludes: ["Flights to Gilgit or Islamabad", "Lunch and dinner", "Khunjerab National Park fee"],
    itinerary: [
      { title: "Islamabad to Chilas", detail: "Drive north along the Karakoram Highway, following the Indus." },
      { title: "Chilas to Karimabad", detail: "Past Nanga Parbat viewpoint and into Hunza. Evening walk in Karimabad bazaar." },
      { title: "Baltit and Altit forts", detail: "Two royal forts and the old village lanes around them, with stories from local elders." },
      { title: "Attabad Lake and Passu", detail: "Boat ride on Attabad Lake, then the Passu Cones and the Hussaini suspension bridge." },
      { title: "Khunjerab Pass", detail: "Day trip to the China border at 4,693 m, weather permitting." },
      { title: "Back down the KKH", detail: "Return south with stops wherever the road has a story to tell." },
    ],
  },
  {
    slug: "swat-valley-discovery",
    title: "Swat Valley Discovery",
    destination: "swat",
    category: "holiday",
    region: "Khyber Pakhtunkhwa",
    days: 5,
    nights: 4,
    price: 65000,
    image: img.swatLake,
    gallery: [img.swatLake, img.swatKayak],
    summary:
      "Swat beyond the postcard: Buddhist ruins from the Gandhara era, the pine forests of Malam Jabba, river towns of Bahrain and Kalam, and the lakes above them.",
    highlights: ["Gandhara heritage sites", "Kalam and Mahodand Lake", "Village tea with local families"],
    includes: ["Private car and driver", "4 nights in hotels with breakfast", "Local guide in Swat", "Museum and site entry"],
    excludes: ["Travel to Islamabad or Peshawar", "Lunch and dinner", "Jeep hire to the upper lakes"],
    itinerary: [
      { title: "Into Swat", detail: "Over the Malakand Pass to Mingora. Afternoon at the Swat Museum." },
      { title: "Gandhara trail", detail: "Butkara stupa and nearby Buddhist sites, with the history behind them." },
      { title: "Malam Jabba", detail: "Pine forests and mountain views, then down to the river town of Bahrain." },
      { title: "Kalam and Mahodand Lake", detail: "Jeep up the Ushu valley to Mahodand Lake." },
      { title: "Return", detail: "Drive back with a stop for Swat's famous river trout." },
    ],
  },
  {
    slug: "peshawar-food-and-history",
    title: "Peshawar: Food and Old City",
    destination: "peshawar",
    category: "holiday",
    region: "Khyber Pakhtunkhwa",
    days: 3,
    nights: 2,
    price: 35000,
    image: img.peshawarAlley,
    gallery: [img.peshawarAlley, img.peshawarStreet],
    summary:
      "One of the oldest living cities in South Asia, eaten one street at a time: Namak Mandi tikka, Qissa Khwani's storytellers' bazaar, Mughal mosques and old havelis.",
    highlights: ["Namak Mandi food trail", "Qissa Khwani Bazaar", "Mahabat Khan Mosque and Sethi House"],
    includes: ["Local storyteller guide", "2 nights hotel with breakfast", "Food trail tastings", "City transport"],
    excludes: ["Travel to Peshawar", "Meals beyond the food trail"],
    itinerary: [
      { title: "The walled city", detail: "Qissa Khwani Bazaar, Chowk Yadgar and the lanes of the old city." },
      { title: "Mosques and havelis", detail: "Mahabat Khan Mosque and Sethi House, then dinner at Namak Mandi." },
      { title: "Markets and farewell", detail: "Morning in the spice and copper bazaars, kehwa, and departure." },
    ],
  },
  {
    slug: "quetta-khanozai-highlands",
    title: "Quetta and Khanozai Highlands",
    destination: "quetta",
    category: "holiday",
    region: "Balochistan",
    days: 4,
    nights: 3,
    price: 55000,
    image: img.hannaLake,
    gallery: [img.hannaLake, img.quettaFlock],
    summary:
      "The highlands of Balochistan: Hanna Lake, Quetta's dry-fruit bazaars, the juniper forests of Ziarat and Khanozai, the village known for its remarkable literacy.",
    highlights: ["Hanna Lake", "Khanozai village visit", "Ziarat juniper forest"],
    includes: ["Private car and driver", "3 nights hotel with breakfast", "Local guide", "Site entry"],
    excludes: ["Flights to Quetta", "Lunch and dinner"],
    itinerary: [
      { title: "Quetta", detail: "Arrive, then Hanna Lake and the Urak valley orchards." },
      { title: "Bazaars and food", detail: "Kandahari Bazaar, dry fruits, and Quetta's famous sajji." },
      { title: "Khanozai", detail: "Drive to Khanozai and meet the community behind its literacy story." },
      { title: "Ziarat and return", detail: "Juniper forests and the Quaid-e-Azam Residency, then back to Quetta." },
    ],
  },
  {
    slug: "economy-umrah-15-days",
    title: "Economy Umrah",
    destination: "saudi-arabia",
    category: "umrah",
    region: "Makkah and Madinah",
    days: 15,
    nights: 14,
    price: 285000,
    image: img.makkah,
    gallery: [img.makkah, img.madinah],
    summary:
      "A complete 15 day Umrah with visa, return flights, shared hotels a short walk from the Haram and guided ziyarat in both holy cities.",
    highlights: ["Umrah visa processing", "Ziyarat in Makkah and Madinah", "Group guidance in Urdu"],
    includes: [
      "Umrah visa and insurance",
      "Return economy flights from Karachi, Lahore or Islamabad",
      "10 nights Makkah, 4 nights Madinah",
      "Airport and intercity transport by AC coach",
      "Ziyarat tours with a guide",
    ],
    excludes: ["Meals unless stated", "Personal shopping", "Excess baggage"],
    itinerary: [
      { title: "Arrive in Jeddah", detail: "Meet and assist at the airport, transfer to your Makkah hotel and perform Umrah with the group." },
      { title: "Makkah", detail: "Days for prayers at Masjid al-Haram, with one guided ziyarat of the historic sites." },
      { title: "Travel to Madinah", detail: "Coach transfer to Madinah, check in close to Masjid an-Nabawi." },
      { title: "Madinah", detail: "Prayers, Riaz ul Jannah visit as permitted, and ziyarat of Quba and Uhud." },
      { title: "Fly home", detail: "Transfer to Madinah or Jeddah airport for your return flight." },
    ],
  },
  {
    slug: "premium-umrah-10-days",
    title: "Premium Umrah",
    destination: "saudi-arabia",
    category: "umrah",
    region: "Makkah and Madinah",
    days: 10,
    nights: 9,
    price: 465000,
    wasPrice: 510000,
    image: img.madinah,
    gallery: [img.madinah, img.makkah],
    summary:
      "Five star hotels facing the Haram, private transfers and a dedicated coordinator for families who want every detail handled.",
    highlights: ["Haram view hotels", "Private GMC transfers", "Dedicated coordinator"],
    includes: [
      "Umrah visa and insurance",
      "Return flights on a direct carrier",
      "5 nights Makkah, 4 nights Madinah in five star hotels",
      "Daily breakfast",
      "Private transfers throughout",
    ],
    excludes: ["Lunch and dinner", "Personal expenses"],
    itinerary: [
      { title: "Arrive in Jeddah", detail: "Private transfer to Makkah, check in and Umrah with your coordinator." },
      { title: "Makkah", detail: "Free days for worship, with an optional private ziyarat." },
      { title: "Madinah by private car", detail: "Comfortable private transfer, check in near Masjid an-Nabawi." },
      { title: "Madinah", detail: "Prayers and guided ziyarat at your own pace." },
      { title: "Return", detail: "Private transfer to the airport for your flight home." },
    ],
  },
  {
    slug: "dubai-city-break",
    title: "Dubai City Break",
    destination: "uae",
    category: "holiday",
    region: "United Arab Emirates",
    days: 5,
    nights: 4,
    price: 145000,
    image: img.dubai,
    gallery: [img.dubai, img.beach],
    summary: "Four nights in Dubai with visa, desert safari, a Marina dhow dinner and a morning at the top of Burj Khalifa.",
    highlights: ["Same week visa", "Desert safari with BBQ dinner", "Burj Khalifa entry"],
    includes: ["UAE tourist visa", "4 nights four star hotel with breakfast", "Desert safari", "Marina dhow cruise dinner", "Airport transfers"],
    excludes: ["Flights (quoted separately)", "Tourism Dirham fee"],
    itinerary: [
      { title: "Arrive in Dubai", detail: "Airport pickup and hotel check in. Evening at leisure." },
      { title: "City tour and Burj Khalifa", detail: "Half day city tour ending at the 124th floor observation deck." },
      { title: "Desert safari", detail: "Dune drive, camel ride and BBQ dinner at a desert camp." },
      { title: "Marina and dhow dinner", detail: "Free day, then a dinner cruise along Dubai Marina." },
      { title: "Departure", detail: "Check out and transfer to the airport." },
    ],
  },
  {
    slug: "turkey-istanbul-cappadocia",
    title: "Istanbul and Cappadocia",
    destination: "turkey",
    category: "holiday",
    region: "Turkey",
    days: 8,
    nights: 7,
    price: 389000,
    wasPrice: 420000,
    image: img.cappadocia,
    gallery: [img.cappadocia, img.blueMosque, img.istanbul],
    summary: "Escorted cultural tour through Istanbul's old city, a Bosphorus cruise and two nights among Cappadocia's fairy chimneys.",
    highlights: ["Escorted cultural tour", "Bosphorus cruise", "Cappadocia cave hotel"],
    includes: ["Turkey e-visa assistance", "4 nights Istanbul, 3 nights Cappadocia", "Domestic flight to Kayseri", "Daily breakfast", "Guided tours"],
    excludes: ["International flights", "Hot air balloon ride (optional)"],
    itinerary: [
      { title: "Arrive in Istanbul", detail: "Transfer to your hotel in Sultanahmet." },
      { title: "Old city", detail: "Blue Mosque, Hagia Sophia, Topkapi Palace and the Grand Bazaar." },
      { title: "Bosphorus", detail: "Cruise between Europe and Asia, then free time in Taksim." },
      { title: "Fly to Cappadocia", detail: "Short flight to Kayseri and transfer to a cave hotel." },
      { title: "Cappadocia valleys", detail: "Goreme open air museum, underground city and sunset viewpoints." },
      { title: "Return to Istanbul", detail: "Fly back for a final night and departure." },
    ],
  },
  {
    slug: "malaysia-singapore",
    title: "Malaysia and Singapore",
    destination: "malaysia",
    category: "holiday",
    region: "Southeast Asia",
    days: 7,
    nights: 6,
    price: 268000,
    image: img.kualaLumpur,
    gallery: [img.kualaLumpur, img.singapore],
    summary: "Kuala Lumpur, Genting Highlands and Singapore in one week, with coach transfers between the two cities.",
    highlights: ["Petronas Towers", "Genting day trip", "Singapore city tour"],
    includes: ["Malaysia and Singapore visa assistance", "3 nights Kuala Lumpur, 3 nights Singapore", "Daily breakfast", "Coach KL to Singapore", "City tours"],
    excludes: ["International flights", "Theme park tickets"],
    itinerary: [
      { title: "Arrive in Kuala Lumpur", detail: "Airport pickup and hotel check in." },
      { title: "KL city and Genting", detail: "Petronas Towers, Batu Caves and a day at Genting Highlands." },
      { title: "Coach to Singapore", detail: "Comfortable coach across the causeway." },
      { title: "Singapore", detail: "Marina Bay, Gardens by the Bay and Sentosa at leisure." },
      { title: "Departure", detail: "Transfer to Changi airport." },
    ],
  },
  {
    slug: "thailand-bangkok-phuket",
    title: "Bangkok and Phuket",
    destination: "thailand",
    category: "holiday",
    region: "Thailand",
    days: 6,
    nights: 5,
    price: 189000,
    image: img.thailand,
    gallery: [img.thailand, img.beach],
    summary: "Temples and markets in Bangkok followed by three beach nights in Phuket, including a Phi Phi island boat trip.",
    highlights: ["Grand Palace", "Phi Phi island tour", "Beachfront stay"],
    includes: ["Thailand visa assistance", "2 nights Bangkok, 3 nights Phuket", "Daily breakfast", "Domestic flight", "Island tour with lunch"],
    excludes: ["International flights", "Personal expenses"],
    itinerary: [
      { title: "Arrive in Bangkok", detail: "Transfer to your hotel, evening river cruise." },
      { title: "Temples and markets", detail: "Grand Palace, Wat Arun and a floating market." },
      { title: "Fly to Phuket", detail: "Short flight and beach hotel check in." },
      { title: "Phi Phi islands", detail: "Speedboat tour with snorkelling and lunch." },
      { title: "Departure", detail: "Transfer to Phuket airport." },
    ],
  },
  {
    slug: "maldives-honeymoon",
    title: "Maldives Honeymoon",
    destination: "maldives",
    category: "holiday",
    region: "Indian Ocean",
    days: 5,
    nights: 4,
    price: 425000,
    image: img.maldives,
    gallery: [img.maldives, img.beach],
    summary: "Four nights in a water villa with half board, speedboat transfers and a sunset cruise for two.",
    highlights: ["Water villa", "Half board", "Sunset cruise"],
    includes: ["Visa on arrival guidance", "4 nights water villa", "Breakfast and dinner", "Speedboat transfers", "Sunset cruise"],
    excludes: ["International flights", "Green tax"],
    itinerary: [
      { title: "Arrive in Male", detail: "Speedboat to your resort and villa check in." },
      { title: "Island days", detail: "Snorkelling, spa and lagoon time at your own pace." },
      { title: "Sunset cruise", detail: "Evening cruise with dolphin spotting." },
      { title: "Departure", detail: "Speedboat back to Male airport." },
    ],
  },
  {
    slug: "georgia-tbilisi-gudauri",
    title: "Tbilisi and Gudauri",
    destination: "georgia",
    category: "holiday",
    region: "Georgia",
    days: 6,
    nights: 5,
    price: 215000,
    image: img.georgia,
    gallery: [img.georgia],
    summary: "Old Tbilisi, the Kazbegi mountain road and a night in Gudauri.",
    highlights: ["Old Tbilisi walk", "Kazbegi day trip", "Mountain stay"],
    includes: ["E-visa assistance", "4 nights Tbilisi, 1 night Gudauri", "Daily breakfast", "Private transfers", "Guided tours"],
    excludes: ["International flights", "Cable car tickets"],
    itinerary: [
      { title: "Arrive in Tbilisi", detail: "Airport pickup and hotel check in." },
      { title: "Old Tbilisi", detail: "Narikala fortress, sulphur baths and the old town." },
      { title: "Kazbegi and Gudauri", detail: "Mountain road to Gergeti Trinity church, overnight in Gudauri." },
      { title: "Mtskheta", detail: "Historic capital and Jvari monastery on the way back." },
      { title: "Departure", detail: "Transfer to Tbilisi airport." },
    ],
  },
  {
    slug: "switzerland-paris",
    title: "Switzerland and Paris",
    destination: "europe",
    category: "holiday",
    region: "Europe",
    days: 10,
    nights: 9,
    price: 895000,
    image: img.switzerland,
    gallery: [img.switzerland, img.paris],
    summary: "Lucerne, Interlaken and Mount Titlis, then Paris by high speed train. Schengen file preparation included.",
    highlights: ["Schengen visa file", "Mount Titlis", "Paris by TGV"],
    includes: ["Schengen visa file preparation", "6 nights Switzerland, 3 nights Paris", "Daily breakfast", "Swiss Travel Pass", "Train to Paris"],
    excludes: ["International flights", "Embassy and VFS fees"],
    itinerary: [
      { title: "Arrive in Zurich", detail: "Train to Lucerne and hotel check in." },
      { title: "Lucerne and Titlis", detail: "Chapel Bridge and a cable car to Mount Titlis." },
      { title: "Interlaken", detail: "Lakes, Jungfrau region views and free time." },
      { title: "Train to Paris", detail: "High speed train to Paris." },
      { title: "Paris", detail: "Eiffel Tower, the Louvre and a Seine cruise." },
      { title: "Departure", detail: "Transfer to Charles de Gaulle." },
    ],
  },
  {
    slug: "egypt-cairo-nile",
    title: "Cairo and the Nile",
    destination: "egypt",
    category: "holiday",
    region: "Egypt",
    days: 7,
    nights: 6,
    price: 335000,
    image: img.egypt,
    gallery: [img.egypt],
    summary: "The pyramids of Giza, Islamic Cairo and a three night Nile cruise from Luxor to Aswan.",
    highlights: ["Giza pyramids", "Nile cruise", "Islamic Cairo"],
    includes: ["Egypt visa assistance", "3 nights Cairo, 3 nights Nile cruise", "Meals on the cruise", "Egyptologist guide", "Domestic flights"],
    excludes: ["International flights", "Tips"],
    itinerary: [
      { title: "Arrive in Cairo", detail: "Transfer to your hotel." },
      { title: "Giza and Islamic Cairo", detail: "Pyramids, Sphinx, Al-Azhar and Khan el-Khalili." },
      { title: "Fly to Luxor", detail: "Board the cruise and visit Karnak temple." },
      { title: "Nile cruise", detail: "Edfu and Kom Ombo on the way to Aswan." },
      { title: "Departure", detail: "Fly back to Cairo for your flight home." },
    ],
  },
];

export const services = [
  { key: "visa", title: "Visa processing", body: "Tourist, business, medical and family visit files for 195 countries." },
  { key: "umrah", title: "Umrah and Hajj", body: "Group and private Umrah packages, with visa, flights and hotels." },
  { key: "tickets", title: "Air tickets", body: "Domestic and international fares on all major airlines." },
  { key: "mobile", title: "Mobile visa facility", body: "Our team comes to you to collect documents and biometrics." },
  { key: "attestation", title: "Document attestation", body: "MOFA, HEC and embassy attestation handled end to end." },
  { key: "lounge", title: "Premium lounge", body: "A quiet lounge for application submission and file review." },
  { key: "courier", title: "Courier service", body: "Passports and documents collected and returned safely." },
  { key: "check", title: "Application check", body: "A visa expert reviews your file before you submit it." },
];

export type VisaCountry = { name: string; code: string; type: string };

export const visaCountries: VisaCountry[] = [
  { name: "United Kingdom", code: "gb", type: "Visitor and business" },
  { name: "United States", code: "us", type: "B1/B2 visitor" },
  { name: "Canada", code: "ca", type: "Visitor and study" },
  { name: "Schengen", code: "eu", type: "Short stay" },
  { name: "Australia", code: "au", type: "Visitor" },
  { name: "Saudi Arabia", code: "sa", type: "Umrah and visit" },
  { name: "United Arab Emirates", code: "ae", type: "Tourist" },
  { name: "Turkey", code: "tr", type: "E-visa and sticker" },
  { name: "Malaysia", code: "my", type: "E-visa" },
  { name: "Thailand", code: "th", type: "Tourist" },
  { name: "Singapore", code: "sg", type: "Tourist" },
  { name: "China", code: "cn", type: "Tourist and business" },
  { name: "Japan", code: "jp", type: "Tourist" },
  { name: "Azerbaijan", code: "az", type: "E-visa" },
  { name: "Georgia", code: "ge", type: "E-visa" },
  { name: "Egypt", code: "eg", type: "Tourist" },
  { name: "Qatar", code: "qa", type: "Visit" },
  { name: "New Zealand", code: "nz", type: "Visitor" },
];

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-US")}`;

export const packagesFor = (destination: string) => packages.filter((p) => p.destination === destination);

export const scopeOfDestination = (slug: string): Scope =>
  destinations.find((d) => d.slug === slug)?.scope ?? "international";
export const scopeOf = (p: Package): Scope => scopeOfDestination(p.destination);
