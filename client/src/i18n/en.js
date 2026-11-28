const en = {
  brand: {
    name: 'CeylonCompass',
    tagline: 'AI-Powered Smart Tourism & Accessibility for Sri Lanka',
  },
  nav: {
    home: 'Home',
    dashboard: 'Dashboard',
    destinations: 'Destinations',
    planner: 'AI Trip Planner',
    accessibility: 'Accessibility',
    map: 'Tourism Map',
    assistant: 'AI Assistant',
    planTripCta: 'Plan My Trip',
    languageLabel: 'Language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    eyebrow: 'Smart & Inclusive Travel Across Sri Lanka',
    heading: 'Discover Sri Lanka Your Way',
    subtitle:
      'Plan personalized island journeys with AI, explore curated cultural and natural wonders, and travel confidently with transparent accessibility verification.',
    searchPlaceholder: 'Search destinations or districts (e.g. Ella, Galle, Sigiriya)...',
    searchButton: 'Search',
    exploreCta: 'Explore Destinations',
    plannerCta: 'Open AI Trip Planner',
    searchValidationError: 'Please enter a destination, district, or keyword to search.',
    highlights: {
      aiTailored: 'AI-Crafted Itineraries',
      transparentAccess: 'Honest Accessibility Verification',
      trilingual: 'English, සිංහල & தமிழ்',
    },
  },
  popular: {
    eyebrow: 'Curated From Across The Island',
    title: 'Popular Destinations',
    subtitle:
      'Live destinations sourced directly from the CeylonCompass tourism directory. Explore heritage sites, hill country retreats, and coastal sanctuaries.',
    viewAll: 'View All Destinations',
    exploreDetails: 'Explore Details',
    loadingText: 'Loading Sri Lankan destinations...',
    emptyTitle: 'No destinations available yet',
    emptyDescription:
      'Destinations will appear here automatically once added to the CeylonCompass backend directory.',
    errorTitle: 'Unable to load live destinations',
    errorDescription:
      'We could not connect to the backend destination directory right now. Start the API server or retry below.',
    networkErrorDetail:
      'Backend server not reachable at the configured API endpoint. Ensure the Express server is running on port 5000.',
    retry: 'Try Again',
    districtFallback: 'Sri Lanka',
  },
  whyChoose: {
    eyebrow: 'Built For Modern Explorers',
    title: 'Why Choose CeylonCompass',
    subtitle:
      'Designed specifically for Sri Lanka’s rich geography, diverse travellers, and local tourism ecosystem.',
    items: {
      aiItineraries: {
        title: 'Intelligent Sri Lanka Trip Planning',
        description:
          'Generate realistic day-by-day itineraries tailored to your LKR budget, starting point, pace, and interests—complete with transparent AI reasoning.',
      },
      accessibilityFirst: {
        title: 'Verified Accessibility Transparency',
        description:
          'Check wheelchair access, ramps, elevators, accessible restrooms, and parking with clear Verified, Partially Verified, and Not Verified badges.',
      },
      interactiveMaps: {
        title: 'Island-Wide Interactive Mapping',
        description:
          'Visualize destinations, nearby local services, and trip routes on OpenStreetMap before you set out.',
      },
      multilingual: {
        title: 'Truly Multilingual Travel Companion',
        description:
          'Navigate the platform and chat with our AI Travel Assistant in English, Sinhala, or Tamil for effortless local and international travel.',
      },
    },
  },
  accessibilitySection: {
    eyebrow: 'Inclusive Tourism First',
    title: 'Travel Sri Lanka With Honest Accessibility Information',
    subtitle:
      'Accessibility should never be guesswork. CeylonCompass clearly distinguishes confirmed facilities from unverified locations—never displaying unknown amenities as guaranteed.',
    cta: 'Open Accessibility Assistant',
    exploreAccessibleCta: 'Filter Mobility-Friendly Places',
    imageAlt: 'Accessible timber and stone overlook overlooking misty Sri Lankan tea plantations',
    statuses: {
      verified: {
        label: 'Verified',
        description: 'Confirmed through structured accessibility records and source documentation.',
      },
      partiallyVerified: {
        label: 'Partially Verified',
        description: 'Some mobility features are recorded; travellers should review facility notes.',
      },
      notVerified: {
        label: 'Not Verified',
        description: 'Accessibility details have not been confirmed yet—never assumed available.',
      },
    },
    checklistTitle: 'Facilities Tracked Per Destination',
    checklist: {
      wheelchair: 'Wheelchair entry & pathways',
      restrooms: 'Accessible restroom availability',
      ramps: 'Ramps, handrails & elevators',
      parking: 'Dedicated accessible parking',
    },
  },
  aiPromo: {
    eyebrow: 'Personalised In Seconds',
    title: 'Let AI Craft Your Ideal Sri Lankan Itinerary',
    subtitle:
      'Tell CeylonCompass where you start, how many days you have, your LKR budget, mobility needs, and preferred language. Receive a structured schedule with estimated costs and map markers.',
    cta: 'Generate My Trip',
    secondaryCta: 'Ask AI Travel Assistant',
    imageAlt: 'Historic blue highland train crossing Nine Arch Bridge in Ella, Sri Lanka',
    features: [
      'Budget-aware plans calculated in Sri Lankan Rupees (LKR)',
      'Mobility & accessibility needs factored into every recommendation',
      'Clear AI explanations for why each destination fits your journey',
    ],
    previewLabel: 'Sample Planning Inputs',
    previewItems: {
      duration: 'Duration',
      durationVal: '3 – 14 Days',
      budget: 'Budget Currency',
      budgetVal: 'LKR Tailored',
      languages: 'Languages',
      languagesVal: 'EN / SI / TA',
    },
  },
  verification: {
    verified: 'Verified',
    partially_verified: 'Partially Verified',
    not_verified: 'Not Verified',
  },
  footer: {
    description:
      'Empowering local and international travellers to explore Sri Lanka with intelligent trip planning, trilingual guidance, and transparent accessibility data.',
    exploreTitle: 'Explore',
    toolsTitle: 'Smart Tools',
    contactTitle: 'Contact & Support',
    location: 'Colombo, Sri Lanka',
    email: 'hello@ceyloncompass.lk',
    hours: '24/7 AI Travel Support',
    copyright: 'CeylonCompass. Built for inclusive, smart tourism in Sri Lanka.',
    disclaimer: 'Accessibility statuses are shown strictly from verified records.',
  },
  common: {
    comingSoonPhase: 'Module ready for next development phase',
    backHome: 'Return to Home',
  },
};

export default en;
