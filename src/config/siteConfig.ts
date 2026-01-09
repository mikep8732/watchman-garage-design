// Watchman Garage Doors - Site Configuration
// Edit this file to customize your website content

export const siteConfig = {
  businessName: "Watchman Garage Doors",
  tagline: "Reliable Garage Door Repair & Installation",
  phone: "(256) 384-5544",
  email: "watchmangaragedoors@gmail.com",
  
  // Service Area
  primaryArea: "Madison County, Alabama",
  serviceAreas: [
    "Huntsville",
    "Madison",
    "Harvest",
    "Meridianville",
    "Hazel Green",
    "Owens Cross Roads",
    "New Market",
    "Athens",
    "Decatur",
  ],
  
  // Business Hours (no emergency/24-7 claims)
  hours: {
    weekdays: "Monday - Thursday: 7:00 AM - 7:00 PM",
    friday: "Friday: 7:00 AM - 3:00 PM",
    saturday: "Saturday: Closed",
    sunday: "Sunday: Closed",
    note: "Same-day service available when schedule permits",
  },

  // Trust badges / value props
  trustBadges: [
    { label: "Same-Day Available", sublabel: "When Schedule Permits" },
    { label: "Safety-First Repairs", sublabel: "Proper Procedures Always" },
    { label: "Quality Parts", sublabel: "Built to Last" },
    { label: "Clear Communication", sublabel: "No Surprises" },
  ],

  // Brands we service (editable)
  brands: [
    "LiftMaster",
    "Chamberlain",
    "Genie",
    "Clopay",
    "Amarr",
    "Wayne Dalton",
  ],

  // Social links (add when available)
  social: {
    google: "", // Google Business Profile URL
    facebook: "",
    instagram: "",
    yelp: "",
  },

  // SEO defaults
  seo: {
    defaultTitle: "Watchman Garage Doors | Reliable Garage Door Repair in Madison County, AL",
    defaultDescription: "Professional garage door repair and installation in Huntsville, Madison, and surrounding areas. Same-day service available. Safety-first repairs with quality parts.",
  },
};

// Services configuration
export const servicesConfig = [
  {
    id: "tune-up",
    title: "Tune-Up & Maintenance",
    shortDesc: "Keep your door running smoothly with preventive maintenance—lubrication, hardware inspection, and balance testing.",
    icon: "Wrench",
    symptoms: [
      "Door makes squeaking or grinding noises",
      "Door moves unevenly or jerks",
      "It's been over a year since last service",
    ],
    whatWeDo: [
      "Lubricate all moving parts",
      "Inspect and tighten hardware",
      "Test door balance and alignment",
      "Check safety features",
    ],
    safetyNote: null,
  },
  {
    id: "broken-spring",
    title: "Broken Spring Replacement",
    shortDesc: "Fast, safe replacement of broken torsion springs. We carry springs for most door sizes and weights.",
    icon: "Zap",
    symptoms: [
      "Loud bang from garage",
      "Door won't open or feels extremely heavy",
      "Visible gap in spring above door",
    ],
    whatWeDo: [
      "Safely release spring tension",
      "Remove broken spring(s)",
      "Install new matched springs",
      "Test and adjust tension",
    ],
    safetyNote: "Garage door springs are under extreme tension. Never attempt to repair or adjust springs yourself—serious injury can result.",
  },
  {
    id: "cable-repair",
    title: "Cable Repair / Off-Track Door",
    shortDesc: "Fix broken, frayed, or popped cables and get off-track doors back running safely.",
    icon: "Settings",
    symptoms: [
      "Door hangs crooked or at an angle",
      "Cable hanging loose or frayed",
      "Door jumped off the track",
    ],
    whatWeDo: [
      "Inspect cables and drums",
      "Replace damaged cables",
      "Realign door on tracks",
      "Test for smooth operation",
    ],
    safetyNote: "Cables work with springs under high tension. Professional repair is strongly recommended.",
  },
  {
    id: "roller-replacement",
    title: "Roller Replacement",
    shortDesc: "Reduce noise and improve door operation with new rollers—nylon or steel options available.",
    icon: "CircleDot",
    symptoms: [
      "Door is noisy when opening/closing",
      "Visible wear on roller wheels",
      "Door shakes or vibrates",
    ],
    whatWeDo: [
      "Remove worn rollers",
      "Install new quality rollers",
      "Lubricate for quiet operation",
      "Test door movement",
    ],
    safetyNote: null,
  },
  {
    id: "opener-repair",
    title: "Opener Repair & Installation",
    shortDesc: "Repair your existing opener or upgrade to a new quiet belt-drive with smart features.",
    icon: "Cog",
    symptoms: [
      "Opener runs but door doesn't move",
      "Remote or wall button not working",
      "Opener makes grinding noise",
      "Want a quieter or smarter opener",
    ],
    whatWeDo: [
      "Diagnose opener issues",
      "Repair or replace motors and gears",
      "Install new openers (belt or chain drive)",
      "Set up smart controls and WiFi",
    ],
    safetyNote: null,
  },
  {
    id: "sensor-alignment",
    title: "Sensor Alignment & Safety Issues",
    shortDesc: "Fix safety sensor problems to ensure your door reverses properly when something is in the way.",
    icon: "Eye",
    symptoms: [
      "Door reverses when closing",
      "Sensor lights blinking",
      "Door won't close with remote",
    ],
    whatWeDo: [
      "Clean and align sensors",
      "Check wiring connections",
      "Test safety reverse function",
      "Replace faulty sensors if needed",
    ],
    safetyNote: null,
  },
  {
    id: "programming",
    title: "Remote & Keypad Programming",
    shortDesc: "Program new remotes, keypads, or vehicle HomeLink systems for convenient access.",
    icon: "Radio",
    symptoms: [
      "Lost or broken remote",
      "Need additional remotes",
      "Keypad stopped working",
      "New vehicle needs programming",
    ],
    whatWeDo: [
      "Program new remotes to opener",
      "Set up wireless keypads",
      "Configure HomeLink in vehicles",
      "Replace keypad batteries or units",
    ],
    safetyNote: null,
  },
  {
    id: "new-door",
    title: "New Garage Door Installation",
    shortDesc: "Upgrade your curb appeal with a new garage door—multiple styles, insulation options, and window configurations.",
    icon: "DoorOpen",
    symptoms: [
      "Door is damaged or dented",
      "Poor insulation or drafts",
      "Outdated style hurts curb appeal",
      "Building a new home or garage",
    ],
    whatWeDo: [
      "Help select the right door style",
      "Professional measurement and fit",
      "Complete installation with hardware",
      "Set up opener and accessories",
    ],
    safetyNote: null,
  },
];

// FAQ configuration
export const faqConfig = [
  {
    question: "Why won't my garage door open all the way?",
    answer: "This is often caused by a broken spring, misaligned tracks, or an issue with the opener's travel limits. If the door suddenly became very heavy, a spring may have broken. We recommend having it inspected rather than forcing it.",
  },
  {
    question: "How do I know if my garage door spring is broken?",
    answer: "Common signs include: a loud bang from the garage, the door feels extremely heavy when lifting manually, you can see a visible gap in the spring coils, or the door opens only a few inches. If you notice any of these, stop using the door and call for service.",
  },
  {
    question: "Is it safe to use my garage door with a broken spring?",
    answer: "No. Operating a door with a broken spring puts strain on your opener and can cause the door to fall unexpectedly. It's also dangerous to attempt opening manually since the door's full weight (often 150-300+ lbs) is unsupported.",
  },
  {
    question: "Why is my garage door so loud or shaking?",
    answer: "Noise usually comes from worn rollers, loose hardware, or lack of lubrication. Shaking can indicate bent tracks or balance issues. A tune-up often resolves these problems and extends the life of your door system.",
  },
  {
    question: "Why do my safety sensors keep stopping the door?",
    answer: "The sensors at the bottom of your door frame may be misaligned, dirty, or have a wiring issue. Check that nothing is blocking the sensors and that their lights are solid (not blinking). If issues persist, we can diagnose and fix it.",
  },
  {
    question: "How often should I have my garage door serviced?",
    answer: "We recommend annual maintenance to catch problems early, lubricate moving parts, and ensure safety features work correctly. Regular tune-ups can prevent costly repairs and extend the life of your door and opener.",
  },
  {
    question: "What size garage door do I have and why does it matter?",
    answer: "Standard single doors are typically 8x7 or 9x7 feet. Double doors are usually 16x7 feet. Door size affects spring requirements, opener power needed, and replacement costs. We can help determine the right specifications.",
  },
  {
    question: "Do you offer same-day service?",
    answer: "Yes, same-day service is available when our schedule permits. Call us and we'll do our best to get to you as quickly as possible.",
  },
];
