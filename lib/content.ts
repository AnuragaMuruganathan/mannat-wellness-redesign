export const contact = {
  whatsappDisplay: "+62 811 3961 8006",
  // wa.me expects the country code without the trunk "0"
  whatsappNumber: "6281139618006",
  instagram: "https://www.instagram.com/mannat_wellness/",
  instagramHandle: "@mannat_wellness",
  facebook: "https://facebook.com/mannatwellness",
  kenranBooking: "https://booking.kenranubud.com",
  nattis: "https://nattisrestaurant.com",
  kenranAddress: "Kenran Resort, Tegallalang, Bali",
  kenranMaps: "https://www.google.com/maps/search/?api=1&query=Kenran+Resort+Ubud+Bali",
  office: "PT. Mannat Trading Indonesia, Sahid Sudirman Center, Jakarta",
};

export const navLinks = [
  { label: "About", id: "about" },
  { label: "Locations", id: "locations" },
  { label: "YTT 200", href: "/ytt-200" },
  { label: "Retreat", href: "/retreats/2-day-couples" },
  { label: "Experiences", id: "experiences" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
] as const;

export type Photo = { src: string; alt: string };

export const about = {
  mission: {
    title: "Heal, Renew, Thrive",
    text: "Ancient wisdom meets modern practice, guided by skilled and compassionate practitioners.",
    points: ["Ancient wisdom", "Modern practice", "Compassionate care"],
    image: { src: "/images/about/beach-sunset.webp", alt: "Hands in a meditation mudra by the water" },
  },
  why: {
    title: "Why Mannat",
    text: "Personal care and holistic programs inside a 5-star resort, among rice paddies and jungle.",
    points: ["Expert practitioners", "5-star setting", "Tailored programs"],
    image: { src: "/images/about/why-us-tall.webp", alt: "Infinity pool winding through the trees at Kenran Resort" },
  },
  avatars: ["/images/about/hands-heart.webp", "/images/about/why-us.webp", "/images/about/mission.webp"],
};

export const locations = [
  {
    name: "Kenran Resort",
    place: "Main centre · Kenderan, Ubud",
    facts: ["Rice paddies & jungle", "Petanu River", "Indoor & outdoor shalas", "Infinity pools"],
    images: [
      { src: "/images/locations/kenran-2.webp", alt: "Tiered pools and thatched pavilions above the jungle" },
      { src: "/images/locations/kenran-pool-loungers.webp", alt: "Pool deck with loungers facing the valley" },
      { src: "/images/locations/kenran-terrace.webp", alt: "Stone garden terrace with loungers" },
    ],
    cta: { label: "Kenran rooms only", href: contact.kenranBooking },
  },
  {
    name: "Royal Casa Ganesha",
    place: "Near Ubud centre",
    facts: ["Large pool", "Two restaurants", "Rooms for every budget", "Purpose-built shalas"],
    images: [
      { src: "/images/locations/rcg-1.webp", alt: "Bamboo entrance pavilion" },
      { src: "/images/locations/rcg-2.webp", alt: "Aerial view of the resort among rice fields" },
      { src: "/images/locations/rcg-pool.webp", alt: "Pool with loungers at sunset" },
    ],
  },
];

export const programs = [
  {
    title: "200 Hour Yoga Teacher Training",
    short: "YTT 200",
    href: "/ytt-200",
    image: "/images/retreat/villa-1.webp",
    line: "Become a certified teacher while living Balinese culture.",
    facts: [
      { k: "Dates", v: "Jan 6–26" },
      { k: "Length", v: "21 days" },
      { k: "From", v: "$2,800" },
    ],
    badge: "Yoga Alliance",
  },
  {
    title: "2 Day Couple’s Retreat",
    short: "Couple’s Retreat",
    href: "/retreats/2-day-couples",
    image: "/images/retreat/petal-bed.webp",
    line: "Yoga, meditation and deep relaxation for two at Kenran Resort.",
    facts: [
      { k: "Level", v: "Beginner" },
      { k: "Stay", v: "1 night" },
      { k: "Meals", v: "3 meals" },
    ],
    badge: "Kenran Resort",
  },
];

export const experiences = [
  { title: "Healing touch", image: "/images/experiences/healing-touch.webp", alt: "Therapist giving a Thai massage on the deck" },
  { title: "Deep relaxation", image: "/images/retreat/villa-2.webp", alt: "Guest resting on a yoga mat on the shala deck" },
  { title: "Sunrise practice", image: "/images/experiences/sunrise-practice.webp", alt: "Two students in crow pose on a jungle deck" },
  { title: "Rice terrace walks", image: "/images/locations/rice-terrace.webp", alt: "Tegallalang rice terraces" },
  { title: "Waterfall trips", image: "/images/experiences/waterfall.webp", alt: "Waterfall in a mossy gorge" },
];

export const team = [
  { name: "Ida Risi", role: "Spiritual guide & healer", image: "/images/team/ida-risi.webp" },
  { name: "Ni Kadek", role: "E-RYT 500 · YTT lead", image: "/images/team/ni-kadek.webp" },
  { name: "Gaurav Negi", role: "E-RYT 200 · RYT 500", image: "/images/team/gaurav.webp" },
  { name: "Lisa McKnight", role: "RYT 500", image: "/images/team/lisa.webp" },
  { name: "Sanjay Kumar", role: "M.A. Yoga, India", image: "/images/team/sanjay.webp" },
  { name: "Rifkal", role: "Psychologist & palmist", image: "/images/team/rifkal.webp" },
  { name: "Yogi", role: "Ananda Marga", image: "/images/team/yogi.webp" },
];

export const logoStory = [
  { title: "The yogi", text: "Seated in a triangle: mind, body and soul." },
  { title: "Seven colours", text: "The visible spectrum, one for each chakra." },
  { title: "Diya & lotus", text: "Each “a” is a lamp; the lotus is rebirth." },
];

export const footerLinks = [
  { label: "Yoga Training", href: "/ytt-200" },
  { label: "Couple’s Retreat", href: "/retreats/2-day-couples" },
  { label: "Programs", href: "/#programs" },
  { label: "Locations", href: "/#locations" },
  { label: "Natti’s", href: contact.nattis },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/#contact" },
];

export const bookingOptions = [
  "Couple’s Retreat",
  "YTT 200 · Private room",
  "YTT 200 · Twin share",
  "Yoga classes",
  "Custom retreat",
] as const;

export type BookingOption = (typeof bookingOptions)[number];

export const ytt = {
  title: "200 Hour Yoga Teacher Training",
  line: "Your teaching journey starts here, in Ubud, Bali.",
  dates: "Jan 6–26, 2027",
  highlights: [
    { icon: "award", title: "Yoga Alliance", text: "Internationally recognised certificate." },
    { icon: "calendar", title: "21 days, 20 nights", text: "Resort stay near Ubud centre." },
    { icon: "salad", title: "3 yogic meals", text: "Vegetarian, daily, from Natti’s." },
    { icon: "book", title: "Full curriculum", text: "Asana, pranayama, anatomy, philosophy." },
    { icon: "flower", title: "Balinese culture", text: "Ceremonies, rituals and offerings." },
    { icon: "users", title: "Community", text: "Bond with trainees and locals." },
  ],
  schedule: [
    { t: "6:00 am", v: "Meditation" },
    { t: "7:00 am", v: "Asana practice" },
    { t: "8:30 am", v: "Pranayama" },
    { t: "9:00 am", v: "Breakfast" },
    { t: "10:00 am", v: "Yoga history" },
    { t: "11:00 am", v: "Yoga philosophy" },
    { t: "12:00 pm", v: "Lunch" },
    { t: "1:30 pm", v: "Anatomy" },
    { t: "6:00 pm", v: "Dinner" },
  ],
  workshops: ["Welcome & graduation ceremonies", "Kirtan", "Active meditation", "Dance yoga", "Laughing yoga", "Balinese offering"],
  stay: {
    name: "Royal Casa Ganesha Resort",
    text: "A shala over the rice fields, an infinity pool and a rooftop for sunrise yoga.",
    amenities: ["Private rooms", "Air conditioning", "Airport transfer", "24h front desk", "Room service", "Free WiFi"],
    arrival: [
      { k: "Check-in", v: "2:00 pm" },
      { k: "Check-out", v: "12:00 pm" },
      { k: "Airport", v: "Denpasar" },
      { k: "Teaching", v: "English" },
    ],
    diets: ["Ayurvedic", "Vegan", "Vegetarian", "Gluten-free", "Lactose-free"],
  },
  packages: [
    { name: "Private Double Room", features: ["Your own room", "Private bathroom", "Rice field views"], price: "$3,050", option: "YTT 200 · Private room" as BookingOption },
    { name: "Shared Twin Room", features: ["Shared with a trainee", "Private bathroom", "Best value"], price: "$2,800", option: "YTT 200 · Twin share" as BookingOption },
  ],
  included: ["Yoga Alliance certificate", "21 days of training", "3 vegetarian meals daily", "Course manual", "Extra workshops", "Accommodation"],
  excluded: ["Travel insurance", "Flights & travel", "Visa", "Personal expenses"],
  extras: ["Waterfall temple trip", "Healing & reading", "Reiki", "Tarot", "Photoshoot", "Social media coaching"],
  deposit: "30% non-refundable deposit, balance due 10 days before arrival.",
  teacher: {
    name: "Ni Kadek Artuti Pradnya",
    role: "E-RYT 500 · Yoga Alliance",
    text: "Sivananda-trained in Rishikesh, Yin certified, studying Buddhi and Bhakti yoga since 2012.",
    image: "/images/team/ni-kadek.webp",
  },
};

export const retreat = {
  title: "2 Day Couple’s Retreat",
  line: "Yoga, meditation and deep relaxation at the 5-star Kenran Resort.",
  highlights: [
    { icon: "yoga", title: "Yoga classes" },
    { icon: "meditation", title: "Meditation & rest" },
    { icon: "villa", title: "1 night villa" },
    { icon: "meals", title: "3 Ayurvedic meals" },
  ],
  days: [
    {
      day: "Day 1",
      items: ["Warm welcome", "Guided relaxation to set intentions", "Dinner at Natti’s", "Free time by the pool"],
    },
    {
      day: "Day 2",
      items: ["Morning meditation & yoga", "Leisurely breakfast", "Lunch & free time", "Check-out"],
    },
  ],
  included: ["Yoga class", "Meditation & guided relaxation", "3 Ayurvedic meals", "Infinity pool access", "Drinks & detox juices", "1 night accommodation"],
  excluded: ["Flights", "Travel insurance", "Airport transfer", "Visa fee", "Extra treatments"],
  extras: ["Extra nights", "Melukat", "Waterfall visit", "Motorbike hire", "Reiki", "Energy reading", "Tarot", "Photography"],
  stay: [
    { k: "Villa", v: "Private pool, near Kenran" },
    { k: "Check-in", v: "2:00 pm · out 12:00 pm" },
    { k: "Level", v: "Beginner friendly" },
    { k: "Transfer", v: "Rp 327,980 per person" },
  ],
  gallery: [
    { src: "/images/locations/kenran-balcony.webp", alt: "Villa balcony with daybed over the jungle" },
    { src: "/images/locations/kenran-4.webp", alt: "Twin beds under a carved bamboo ceiling" },
    { src: "/images/locations/kenran-terrace.webp", alt: "Stone garden terrace with loungers" },
  ],
};
