import {
  BlogPost,
  DestinationItem,
  EnquiryRecord,
  JobOpening,
  ServiceDetail,
  SiteSettings,
  TariffPackage,
  VehicleItem,
} from '../types';

export const ASSET_IMAGES = {
  fortunerHero: '/src/assets/images/hero_toyota_fortuner_1794903443590.jpg',
  luxurySedans: '/src/assets/images/luxury_sedan_fleet_1794903445977.jpg',
  volvoCoach: '/src/assets/images/luxury_volvo_coach_1794903446819.jpg',
  tempoTraveller: '/src/assets/images/tempo_traveller_minibus_1794903447685.jpg',
  weddingCar: '/src/assets/images/wedding_luxury_car_1794903448590.jpg',
  chauffeurCorporate: '/src/assets/images/chauffeur_corporate_1794903448440.jpg',
};

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  brandName: 'GHOSH TRAVELS',
  tagline: 'Try It! Ride It! Enjoy It!',
  managementName: 'Mr. Partha Ghosh',
  address: '46, Raja Dinendra Street, Maniktala, Kolkata – 700009, West Bengal, India',
  phonePrimary: '+91 90512 22248',
  phoneSecondary: '+91-33-23520070',
  whatsappNumber: '919051222248',
  email: 'travelindia46@gmail.com',
  heroSlides: [
    {
      id: 'slide-1',
      badge: 'Trusted Kolkata Chauffeur Fleet',
      headlineLine1: 'Get The Best',
      headlineHighlight: 'LUXURY CAR FOR',
      headlineLine3: 'RENT',
      supportingText:
        "Experience comfort, elegance and convenience with Kolkata's trusted car and coach rental service.",
      image: ASSET_IMAGES.fortunerHero,
      primaryCtaText: 'BOOK YOUR CAR',
      secondaryCtaText: 'EXPLORE OUR FLEET',
      serviceTarget: 'service-luxury-car',
    },
    {
      id: 'slide-2',
      badge: 'Executive & Business Travel',
      headlineLine1: 'Travel In Style',
      headlineHighlight: 'PREMIUM CAR',
      headlineLine3: 'RENTAL',
      supportingText:
        'Chauffeur-driven executive sedans, airport transfers, and corporate fleet solutions across Kolkata and East India.',
      image: ASSET_IMAGES.luxurySedans,
      primaryCtaText: 'BOOK YOUR CAR',
      secondaryCtaText: 'EXPLORE OUR FLEET',
      serviceTarget: 'service-premium-car',
    },
    {
      id: 'slide-3',
      badge: 'Group Tours & Event Charter',
      headlineLine1: 'Spacious AC',
      headlineHighlight: 'LUXURY COACH &',
      headlineLine3: 'BUS RENTAL',
      supportingText:
        'Chartered AC Volvo coaches, capsule buses, and 13–26 seater Tempo Travellers for corporate tours and outstation journeys.',
      image: ASSET_IMAGES.volvoCoach,
      primaryCtaText: 'BOOK YOUR CAR',
      secondaryCtaText: 'EXPLORE OUR FLEET',
      serviceTarget: 'service-luxury-coach',
    },
  ],
};

export const INITIAL_SERVICES: ServiceDetail[] = [
  {
    id: 'service-luxury-car',
    slug: 'luxury-car-rental',
    title: 'Luxury Car Rental',
    shortTitle: 'Luxury Car Rental',
    heroHeading: 'EXPERIENCE LUXURY CAR RENTAL',
    shortDescription: 'Executive cars for premium travel experiences.',
    fullDescription:
      'Experience sophisticated travel with our luxury chauffeur-driven car rental services. Choose from premium executive vehicles for business travel, personal occasions and special journeys. We have the resolution to provide the best Kolkata luxury car rental service for your premium rides at reasonable rates.',
    vehicleCategoriesLabel: 'Featured Vehicles',
    vehicleCategories: [
      'BMW 5 Series',
      'BMW 7 Series',
      'Audi A6',
      'Audi Q7',
      'Mercedes-Benz E-Class',
    ],
    features: [
      'Luxury interiors',
      'Executive travel experience',
      'Chauffeur-driven transportation',
      'Ideal for VIP guests and special events',
      'Professional travel arrangements',
    ],
    ctaText: 'ENQUIRE FOR LUXURY CARS',
    heroImage: ASSET_IMAGES.luxurySedans,
    galleryImages: [
      ASSET_IMAGES.luxurySedans,
      ASSET_IMAGES.fortunerHero,
      ASSET_IMAGES.chauffeurCorporate,
    ],
    seoTitle: 'Luxury Car Rental in Kolkata | BMW, Audi, Mercedes – Ghosh Travels',
    seoDescription:
      'Hire chauffeur-driven luxury cars in Kolkata including BMW 5 Series, BMW 7 Series, Audi A6, Audi Q7, and Mercedes-Benz E-Class with Ghosh Travels.',
    referenceUrl: 'https://ghoshtravels.com/services/details/eccbc87e4b5ce2fe28308fd9f2a7baf3/',
  },
  {
    id: 'service-premium-car',
    slug: 'premium-car-rental',
    title: 'Premium Car Rental',
    shortTitle: 'Premium Car Rental',
    heroHeading: 'PREMIUM CAR RENTAL SERVICES',
    shortDescription: 'Comfortable and stylish cars for everyday and business travel.',
    fullDescription:
      'Enjoy reliable, comfortable and stylish travel with our premium car rental solutions. We offer a range of quality vehicles for local travel, airport transfers, outstation trips and personal transportation. Our premium vehicles are sleek and well-maintained with ample legroom and luggage space.',
    vehicleCategoriesLabel: 'Featured Vehicles',
    vehicleCategories: [
      'Swift Dzire',
      'Honda City',
      'Toyota Corolla Altis',
      'Toyota Camry',
      'Skoda',
      'Ambassador',
    ],
    features: [
      'Comfortable seating',
      'Professional chauffeur service',
      'Local and outstation bookings',
      'Airport and railway station transfers',
      'Personal and business travel',
    ],
    ctaText: 'BOOK A PREMIUM CAR',
    heroImage: ASSET_IMAGES.fortunerHero,
    galleryImages: [
      ASSET_IMAGES.fortunerHero,
      ASSET_IMAGES.luxurySedans,
      ASSET_IMAGES.chauffeurCorporate,
    ],
    seoTitle: 'Premium Car Rental in Kolkata | Dzire, City, Camry – Ghosh Travels',
    seoDescription:
      'Book reliable premium sedans and SUVs in Kolkata for airport transfers, local 10Hr/100Km packages, and outstation trips.',
    referenceUrl: 'https://ghoshtravels.com/services/details/a87ff679a2f3e71d9181a67b7542122c/',
  },
  {
    id: 'service-luxury-coach',
    slug: 'luxury-coach-rental',
    title: 'Luxury Coach Rental',
    shortTitle: 'Luxury Coach Rental',
    heroHeading: 'LUXURY COACH RENTAL IN KOLKATA',
    shortDescription: 'Premium AC coaches for group journeys and events.',
    fullDescription:
      'Travel together in comfort and style with our premium luxury coach rental services. We provide comfortable, spacious and well-equipped coaches for group travel, corporate events, tours and special occasions across Kolkata and East India.',
    vehicleCategoriesLabel: 'Vehicle Categories',
    vehicleCategories: [
      'Chartered AC Volvo Sleeper Coaches',
      'Capsule Buses',
      'Mid-size Luxury Coaches',
      'Coaches accommodating up to 50 passengers',
    ],
    features: [
      'Air-conditioned travel',
      'Spacious seating arrangements',
      'Group transportation',
      'Suitable for corporate events',
      'Outstation travel',
      'Professional transportation support',
    ],
    ctaText: 'ENQUIRE FOR LUXURY COACH',
    heroImage: ASSET_IMAGES.volvoCoach,
    galleryImages: [
      ASSET_IMAGES.volvoCoach,
      ASSET_IMAGES.tempoTraveller,
      ASSET_IMAGES.chauffeurCorporate,
    ],
    seoTitle: 'Luxury Coach & AC Volvo Bus Rental in Kolkata – Ghosh Travels',
    seoDescription:
      'Rent Chartered AC Volvo sleeper coaches, capsule buses, and 50-seater luxury coaches in Kolkata for group tours and corporate events.',
    referenceUrl: 'https://ghoshtravels.com/services/details/1679091c5a880faf6fb5e6087eb1b2dc/',
  },
  {
    id: 'service-mini-bus',
    slug: 'mini-bus-rental',
    title: 'Mini Bus Rental',
    shortTitle: 'Mini Bus Rental',
    heroHeading: 'MINI BUS & TEMPO TRAVELLER RENTAL',
    shortDescription: 'Spacious vehicles for family trips, corporate tours and group travel.',
    fullDescription:
      'Choose our mini bus rental services for comfortable group journeys, family outings, corporate transportation, sightseeing and outstation trips. Available in multiple seating configurations with AC and Non-AC options.',
    vehicleCategoriesLabel: 'Available Vehicles',
    vehicleCategories: [
      '16 Seater AC / Non-AC Tempo Traveller',
      '20 Seater AC / Non-AC Tempo Traveller',
      '26 Seater AC / Non-AC Tempo Traveller',
      '13 Seater Tata Winger',
      'Maruti Vans',
    ],
    features: [
      'Multiple seating options',
      'AC and Non-AC options',
      'Ideal for group tours',
      'Family and corporate travel',
      'Outstation transportation',
    ],
    ctaText: 'BOOK A MINI BUS',
    heroImage: ASSET_IMAGES.tempoTraveller,
    galleryImages: [
      ASSET_IMAGES.tempoTraveller,
      ASSET_IMAGES.volvoCoach,
      ASSET_IMAGES.fortunerHero,
    ],
    seoTitle: 'Mini Bus & Tempo Traveller Rental in Kolkata (13 to 26 Seater) – Ghosh Travels',
    seoDescription:
      'Hire 16, 20, and 26 seater AC/Non-AC Tempo Travellers and 13 seater Tata Winger mini buses in Kolkata for family picnics and outstation tours.',
    referenceUrl: 'https://ghoshtravels.com/services/details/8f14e45fceea167a5a36dedd4bea2543/',
  },
  {
    id: 'service-corporate',
    slug: 'corporate-car-booking',
    title: 'Corporate Car Booking',
    shortTitle: 'Corporate Car Booking',
    heroHeading: 'CORPORATE CAR RENTAL & FLEET MANAGEMENT',
    shortDescription: 'Professional transportation solutions for businesses.',
    fullDescription:
      'Professional corporate transportation solutions designed for businesses, organisations and institutions. Ghosh Travels provides executive transport, fleet management and dedicated vehicle arrangements with Government-sponsored agencies and B2C corporate tie-ups.',
    vehicleCategoriesLabel: 'Vehicle Options',
    vehicleCategories: [
      'Executive Sedans',
      'Premium Sedans',
      'SUVs and MUVs',
      'Luxury Cars',
    ],
    features: [
      'Corporate fleet management',
      'Executive car booking',
      'VIP delegate transportation',
      'Seminar and conference transportation',
      'Employee pickup and drop',
      'Business meetings and events',
    ],
    ctaText: 'REQUEST CORPORATE QUOTATION',
    heroImage: ASSET_IMAGES.chauffeurCorporate,
    galleryImages: [
      ASSET_IMAGES.chauffeurCorporate,
      ASSET_IMAGES.luxurySedans,
      ASSET_IMAGES.fortunerHero,
    ],
    seoTitle: 'Corporate Car Rental & Fleet Management in Kolkata – Ghosh Travels',
    seoDescription:
      'Dedicated corporate car rental, VIP delegate transport, conference logistics, and employee cab services in Kolkata managed by Mr. Partha Ghosh.',
    referenceUrl: 'https://ghoshtravels.com/services/details/c9f0f895fb98ab9159f51fd0297e236d/',
  },
  {
    id: 'service-wedding-car',
    slug: 'wedding-car-rental',
    title: 'Wedding Car Rental',
    shortTitle: 'Wedding Car Rental',
    heroHeading: 'MAKE YOUR SPECIAL DAY MORE MEMORABLE',
    shortDescription: 'Elegant luxury cars for memorable wedding celebrations.',
    fullDescription:
      'Add elegance and sophistication to your wedding celebrations with our luxury wedding car rental services. Choose premium and classic vehicles for wedding ceremonies, bridal and groom entry, guest transportation and special occasions.',
    vehicleCategoriesLabel: 'Featured Vehicles',
    vehicleCategories: [
      'BMW',
      'Audi',
      'Skoda',
      'Premium Luxury Sedans',
      'Vintage and Classic Rides',
    ],
    features: [
      'Wedding transportation',
      'Luxury bridal and groom entry vehicles',
      'Decorated vehicle arrangements',
      'Guest transportation',
      'Customised booking requirements',
    ],
    ctaText: 'PLAN YOUR WEDDING RIDE',
    heroImage: ASSET_IMAGES.weddingCar,
    galleryImages: [
      ASSET_IMAGES.weddingCar,
      ASSET_IMAGES.luxurySedans,
      ASSET_IMAGES.chauffeurCorporate,
    ],
    seoTitle: 'Wedding Car Rental in Kolkata | Luxury Bridal & Groom Cars – Ghosh Travels',
    seoDescription:
      'Book decorated luxury wedding cars in Kolkata including Audi, BMW, Skoda, and classic vintage rides for wedding ceremonies and VIP guest transport.',
    referenceUrl: 'https://ghoshtravels.com/services/details/e4da3b7fbbce2345d7772b0674a318d5/',
  },
];

export const INITIAL_VEHICLES: VehicleItem[] = [
  // A. Hatchbacks & Sedans
  {
    id: 'veh-swift-dzire',
    name: 'Maruti Suzuki Swift Dzire',
    category: 'Hatchbacks & Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Popular compact sedan ideal for Kolkata local city packages (₹4,000 for 10 Hrs / 100 Km), railway transfers, and outstation journeys.',
    highlights: ['Local 10Hr/100Km Base: ₹4,000', 'Chauffeur Driven', 'Airport & City Transfers'],
    image: '/assets/aistudio/image_70ad8917.png',
    serviceId: 'service-premium-car',
    active: true,
  },
  {
    id: 'veh-honda-city',
    name: 'Honda City',
    category: 'Hatchbacks & Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Refined and comfortable sedan suited for corporate executives, airport pickups, and smooth highway travel.',
    highlights: ['Spacious Rear Cabin', 'Chauffeur Driven', 'Business & Personal Travel'],
    image: '/assets/aistudio/image_a6df10e7.png',
    serviceId: 'service-premium-car',
    active: true,
  },
  {
    id: 'veh-indica',
    name: 'Tata Indica',
    category: 'Hatchbacks & Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'Contact for Details',
    shortDescription:
      'Economical hatchback option for local city errands, point-to-point drops, and daily Kolkata commutes.',
    highlights: ['Budget Friendly', 'City Point-to-Point', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_c332a07e.png',
    serviceId: 'service-premium-car',
    active: true,
  },
  {
    id: 'veh-indigo',
    name: 'Tata Indigo',
    category: 'Hatchbacks & Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'Contact for Details',
    shortDescription:
      'Dependable entry-level sedan for railway station transfers, local duty, and short outstation trips.',
    highlights: ['Practical Boot Space', 'Local & Outstation', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_1c7fd3d7.png',
    serviceId: 'service-premium-car',
    active: true,
  },
  {
    id: 'veh-ambassador',
    name: 'Hindustan Ambassador',
    category: 'Hatchbacks & Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'Contact for Details',
    shortDescription:
      'Iconic heritage Kolkata sedan cherished for classic city tours, official protocol travel, and traditional occasions.',
    highlights: ['Classic Heritage Ride', 'Generous Rear Seat Comfort', 'Protocol & City Tours'],
    image: '/assets/aistudio/image_6d31e660.png',
    serviceId: 'service-premium-car',
    active: true,
  },

  // B. Executive Sedans
  {
    id: 'veh-corolla-altis',
    name: 'Toyota Corolla Altis',
    category: 'Executive Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Executive sedan offering plush ride quality for corporate guests, conferences, and local packages.',
    highlights: ['Executive Sedan Package: ₹6,500 – ₹8,000', 'VIP Corporate Transit', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_3101aa88.png',
    serviceId: 'service-corporate',
    active: true,
  },
  {
    id: 'veh-toyota-camry',
    name: 'Toyota Camry',
    category: 'Executive Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Flagship executive saloon delivering whisper-quiet cabin comfort for senior executives and dignitaries.',
    highlights: ['Executive Sedan Package: ₹6,500 – ₹8,000', 'Diplomats & CXO Travel', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_ed2144e1.png',
    serviceId: 'service-corporate',
    active: true,
  },
  {
    id: 'veh-skoda',
    name: 'Skoda Executive Sedan',
    category: 'Executive Sedans',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'European executive styling ideal for both corporate bookings and elegant wedding car arrangements.',
    highlights: ['Executive Sedan Package: ₹6,500 – ₹8,000', 'Wedding & Corporate Ready', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_94caf68d.png',
    serviceId: 'service-premium-car',
    active: true,
  },

  // C. SUVs & MUVs
  {
    id: 'veh-toyota-fortuner',
    name: 'Toyota Fortuner',
    category: 'SUVs & MUVs',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Commanding luxury SUV with bold road presence for VIP movement, corporate roadshows, and highway journeys.',
    highlights: ['Custom / Route Based Tariff', 'Commanding Road Presence', 'Local & Outstation'],
    image: '/assets/aistudio/image_00ff5c77.png',
    serviceId: 'service-luxury-car',
    active: true,
  },
  {
    id: 'veh-toyota-innova',
    name: 'Toyota Innova',
    category: 'SUVs & MUVs',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'India’s most trusted MUV for long-distance outstation family travel to Digha, Mandarmani, Puri, and Tarapith.',
    highlights: ['Custom / Route Based Tariff', 'Outstation & Airport Favorite', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_c0cbfdb2.png',
    serviceId: 'service-premium-car',
    active: true,
  },
  {
    id: 'veh-mahindra-scorpio',
    name: 'Mahindra Scorpio',
    category: 'SUVs & MUVs',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Rugged and dependable SUV built for outstation routes, site visits, and group travel across West Bengal.',
    highlights: ['Custom / Route Based Tariff', 'Sturdy Highway Cruiser', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_0f48c577.png',
    serviceId: 'service-corporate',
    active: true,
  },
  {
    id: 'veh-mahindra-xuv',
    name: 'Mahindra XUV',
    category: 'SUVs & MUVs',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Modern feature-rich SUV suitable for family vacations, executive highway travel, and event delegations.',
    highlights: ['Custom / Route Based Tariff', 'Modern Cabin Comfort', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_92ea1bb8.png',
    serviceId: 'service-premium-car',
    active: true,
  },
  {
    id: 'veh-tata-sumo',
    name: 'Tata Sumo',
    category: 'SUVs & MUVs',
    seatingCapacity: 'Contact for Details',
    acInfo: 'Contact for Details',
    shortDescription:
      'Practical multi-utility vehicle for project teams, institutional transport, and regional travel.',
    highlights: ['Custom / Route Based Tariff', 'Institutional & Team Transit', 'Chauffeur Driven'],
    image: '/assets/aistudio/image_51f7c63e.png',
    serviceId: 'service-corporate',
    active: true,
  },

  // D. Luxury Cars
  {
    id: 'veh-bmw-5',
    name: 'BMW 5 Series',
    category: 'Luxury Cars',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Dynamic luxury business sedan combining executive prestige with supreme rear-seat comfort.',
    highlights: ['Luxury Package: ₹16,000 – ₹24,000', 'VIP & Wedding Favourite', 'Uniformed Chauffeur'],
    image: '/assets/aistudio/image_feade70a.png',
    serviceId: 'service-luxury-car',
    active: true,
  },
  {
    id: 'veh-bmw-7',
    name: 'BMW 7 Series',
    category: 'Luxury Cars',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Pinnacle flagship luxury limousine for celebrity guests, royal weddings, and diplomatic delegations.',
    highlights: ['Luxury Package: ₹16,000 – ₹24,000', 'Flagship Luxury Limousine', 'Uniformed Chauffeur'],
    image: '/assets/aistudio/image_e19f0dc3.png',
    serviceId: 'service-luxury-car',
    active: true,
  },
  {
    id: 'veh-audi-a6',
    name: 'Audi A6',
    category: 'Luxury Cars',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Sophisticated German luxury sedan highly sought-after for grand bridal and groom wedding entries and VIP transfers.',
    highlights: ['Luxury Package: ₹16,000 – ₹24,000', 'Bridal & Groom Entry Choice', 'Uniformed Chauffeur'],
    image: '/assets/aistudio/image_398dea8c.png',
    serviceId: 'service-wedding-car',
    active: true,
  },
  {
    id: 'veh-audi-q7',
    name: 'Audi Q7',
    category: 'Luxury Cars',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'Full-size luxury quattro SUV offering commanding presence and first-class comfort for special occasions.',
    highlights: ['Luxury Package: ₹16,000 – ₹24,000', 'Full-Size Luxury SUV', 'Uniformed Chauffeur'],
    image: '/assets/aistudio/image_04bd00bf.png',
    serviceId: 'service-luxury-car',
    active: true,
  },
  {
    id: 'veh-mercedes-e',
    name: 'Mercedes-Benz E-Class',
    category: 'Luxury Cars',
    seatingCapacity: 'Contact for Details',
    acInfo: 'AC Available',
    shortDescription:
      'The gold standard of chauffeur-driven luxury sedans in Kolkata for corporate leaders and milestone events.',
    highlights: ['Luxury Package: ₹16,000 – ₹24,000', 'Signature Rear Lounge', 'Uniformed Chauffeur'],
    image: '/assets/aistudio/image_df088aa8.png',
    serviceId: 'service-luxury-car',
    active: true,
  },

  // E. Mini Buses & Coaches
  {
    id: 'veh-tata-winger-13',
    name: 'Tata Winger 13 Seater',
    category: 'Mini Buses & Coaches',
    seatingCapacity: '13 Seater',
    acInfo: 'AC / Non-AC Options',
    shortDescription:
      'Compact 13-seater passenger van ideal for airport group transfers, family pilgrimages, and city sightseeing.',
    highlights: ['Confirmed 13 Seater Capacity', 'High Roof Cabin', 'Contact for Tariff'],
    image: '/assets/aistudio/image_4b5cdf9e.png',
    serviceId: 'service-mini-bus',
    active: true,
  },
  {
    id: 'veh-tempo-16',
    name: 'Tempo Traveller 16 Seater',
    category: 'Mini Buses & Coaches',
    seatingCapacity: '16 Seater',
    acInfo: 'AC / Non-AC Options',
    shortDescription:
      'Spacious 16-seater Tempo Traveller with pushback seats and ample luggage carrier for outstation group tours.',
    highlights: ['Confirmed 16 Seater Capacity', 'AC & Non-AC Available', 'Contact for Tariff'],
    image: '/assets/aistudio/image_2fc1c1f8.png',
    serviceId: 'service-mini-bus',
    active: true,
  },
  {
    id: 'veh-tempo-20',
    name: 'Tempo Traveller 20 Seater',
    category: 'Mini Buses & Coaches',
    seatingCapacity: '20 Seater',
    acInfo: 'AC / Non-AC Options',
    shortDescription:
      'Mid-sized 20-seater Tempo Traveller engineered for corporate team outings, wedding guest movement, and tours.',
    highlights: ['Confirmed 20 Seater Capacity', 'AC & Non-AC Available', 'Contact for Tariff'],
    image: '/assets/aistudio/image_fcc271c7.png',
    serviceId: 'service-mini-bus',
    active: true,
  },
  {
    id: 'veh-tempo-26',
    name: 'Tempo Traveller 26 Seater',
    category: 'Mini Buses & Coaches',
    seatingCapacity: '26 Seater',
    acInfo: 'AC / Non-AC Options',
    shortDescription:
      'Large 26-seater Tempo Traveller minibus for extended families, institutional excursions, and event delegations.',
    highlights: ['Confirmed 26 Seater Capacity', 'AC & Non-AC Available', 'Contact for Tariff'],
    image: '/assets/aistudio/image_81723eae.png',
    serviceId: 'service-mini-bus',
    active: true,
  },
  {
    id: 'veh-volvo-coach',
    name: 'Chartered AC Volvo Coaches',
    category: 'Mini Buses & Coaches',
    seatingCapacity: 'Up to 50 Passengers',
    acInfo: 'Full Air-Conditioned',
    shortDescription:
      'Premium Chartered AC Volvo Sleeper and Semi-Sleeper coaches with air suspension for long-distance luxury group travel.',
    highlights: ['Accommodates up to 50 Passengers', 'Air-Conditioned Travel', 'Contact for Tariff'],
    image: '/assets/aistudio/image_af55a98c.png',
    serviceId: 'service-luxury-coach',
    active: true,
  },
  {
    id: 'veh-luxury-coach',
    name: 'Capsule Buses & Luxury Coaches',
    category: 'Mini Buses & Coaches',
    seatingCapacity: 'Up to 50 Passengers',
    acInfo: 'Full Air-Conditioned',
    shortDescription:
      'Mid-size luxury coaches and capsule buses tailored for corporate conferences, destination weddings, and excursions.',
    highlights: ['Accommodates up to 50 Passengers', 'Spacious Seating Arrangements', 'Contact for Tariff'],
    image: '/assets/aistudio/image_00d62a8d.png',
    serviceId: 'service-luxury-coach',
    active: true,
  },
];

export const INITIAL_TARIFFS: TariffPackage[] = [
  {
    id: 'tariff-1',
    category: 'Hatchbacks & Sedans',
    models: 'Swift Dzire',
    baseTariff: '₹4,000',
    packageDuration: '10 Hours / 100 KM',
    notes: 'Ideal for Kolkata city errands, shopping, and local business visits.',
  },
  {
    id: 'tariff-2',
    category: 'Executive Sedans',
    models: 'Toyota Corolla Altis, Toyota Camry, Skoda',
    baseTariff: '₹6,500 – ₹8,000',
    packageDuration: '10 Hours / 100 KM',
    notes: 'Preferred for corporate executives, diplomatic guests, and special events.',
  },
  {
    id: 'tariff-3',
    category: 'SUVs & MUVs',
    models: 'Innova, Fortuner, Scorpio, XUV, Tata Sumo',
    baseTariff: 'Custom / Route Based',
    packageDuration: '10 Hours / 100 KM or Outstation',
    notes: 'Tailored quotation based on model selection, route, and travel duration.',
  },
  {
    id: 'tariff-4',
    category: 'Luxury Cars',
    models: 'BMW 5 Series, Audi A6/Q7, Mercedes E-Class, BMW 7 Series',
    baseTariff: '₹16,000 – ₹24,000',
    packageDuration: '10 Hours / 100 KM',
    notes: 'Chauffeur-driven flagship luxury fleet for VIP movement and weddings.',
  },
  {
    id: 'tariff-5',
    category: 'Mini Buses & Coaches',
    models: 'Tempo Travellers (16/20/26 Seater), Tata Winger (13 Seater), Volvo & Luxury Coaches',
    baseTariff: 'Contact for Tariff',
    packageDuration: 'Custom Charter / Group Package',
    notes: 'Custom group charter rates based on seating capacity, AC/Non-AC preference, and itinerary.',
  },
];

export const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: 'dest-digha',
    name: 'Digha',
    state: 'West Bengal',
    distanceFromKolkata: 'Approx. 185 km via NH16 & NH116B',
    bestFor: 'Weekend Family Beach Getaways & Group Picnics',
    description:
      'West Bengal’s most popular seaside resort town, famous for its shallow sand beaches, New Digha marine aquarium, Udaipur beach drive, and fresh coastal cuisine.',
    highlights: ['New Digha & Old Digha Beaches', 'Shankarpur & Tajpur Coastal Drive', 'Same-Day or Weekend Round Trips'],
    image: ASSET_IMAGES.fortunerHero,
  },
  {
    id: 'dest-mandarmani',
    name: 'Mandarmani',
    state: 'West Bengal',
    distanceFromKolkata: 'Approx. 175 km via Kolaghat & Contai',
    bestFor: 'Luxury Beach Resorts & Corporate Offsites',
    description:
      'Serene coastal retreat along the Bay of Bengal known for beachfront resorts, red crab shorelines, and relaxing weekend drives from Kolkata in SUVs or Tempo Travellers.',
    highlights: ['Beachfront Resort Transfers', 'Ideal for SUVs & Tempo Travellers', 'Flexible Weekend Itineraries'],
    image: ASSET_IMAGES.tempoTraveller,
  },
  {
    id: 'dest-puri',
    name: 'Puri',
    state: 'Odisha',
    distanceFromKolkata: 'Approx. 500 km via NH16 Golden Quadrilateral',
    bestFor: 'Shree Jagannath Temple Pilgrimage & Konark Coastal Tour',
    description:
      'Sacred pilgrimage and coastal destination in Odisha. Travel comfortably with your family or group across smooth highways to Puri, Konark Sun Temple, and Chilika Lake.',
    highlights: ['Jagannath Temple & Golden Beach', 'Konark Sun Temple & Raghurajpur', 'Bhubaneswar & Chilika Sightseeing'],
    image: ASSET_IMAGES.volvoCoach,
  },
  {
    id: 'dest-tarapith',
    name: 'Tarapith',
    state: 'West Bengal (Birbhum)',
    distanceFromKolkata: 'Approx. 225 km via Durgapur Expressway (NH19)',
    bestFor: 'Spiritual Pilgrimage & Shantiniketan Excursion',
    description:
      'Revered Shakti Peeth temple town in Birbhum district. Book a chauffeur-driven sedan, Innova, or Tempo Traveller for a peaceful family darshan with optional stopover at Bolpur Shantiniketan.',
    highlights: ['Maa Tara Temple Darshan', 'Optional Shantiniketan & Bakreshwar Stop', 'Early Morning Pickup from Kolkata'],
    image: ASSET_IMAGES.luxurySedans,
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Sample Corporate Client Placeholder',
    role: 'Administration & Travel Desk Coordinator, Salt Lake Sector V',
    rating: 5,
    isSamplePlaceholder: true,
    comment:
      'Sample Review Placeholder: We booked three executive sedans and a 20-seater AC Tempo Traveller for our annual corporate seminar in Kolkata. Punctual chauffeurs, clean vehicles, and seamless coordination.',
  },
  {
    id: 'test-2',
    name: 'Sample Family Traveller Placeholder',
    role: 'Outstation Family Trip – Kolkata to Mandarmani',
    rating: 5,
    isSamplePlaceholder: true,
    comment:
      'Sample Review Placeholder: Hired an AC SUV from Maniktala for a 3-day family trip to Mandarmani and Digha. The driver was courteous, well-versed with the highway route, and made our journey very comfortable.',
  },
  {
    id: 'test-3',
    name: 'Sample Wedding Host Placeholder',
    role: 'Wedding Car Booking – Ballygunge, Kolkata',
    rating: 5,
    isSamplePlaceholder: true,
    comment:
      'Sample Review Placeholder: Booked a luxury Audi sedan for the groom entry and two mini buses for outstation wedding guests. The floral decoration and on-time arrival exceeded our expectations.',
  },
];

export const INITIAL_JOBS: JobOpening[] = [
  {
    id: 'job-digital-marketing',
    title: 'Digital Marketing Executive',
    department: 'Marketing & Growth',
    location: 'Maniktala, Kolkata (On-site)',
    type: 'Full-Time',
    experience: '1 – 3 Years',
    description:
      'Manage search engine optimization (SEO), Google Business Profile, social media campaigns, and lead generation for Ghosh Travels across Kolkata and West Bengal.',
    responsibilities: [
      'Plan and execute local SEO strategies for car and coach rental keywords in Kolkata.',
      'Manage social media channels, blog content publishing, and online brand reputation.',
      'Monitor website enquiries, campaign ROI, and seasonal travel promotions.',
      'Coordinate with the fleet booking desk to highlight featured luxury and outstation packages.',
    ],
    requirements: [
      'Proven experience in SEO, Google Ads, and social media management.',
      'Strong written communication skills in English (knowledge of Bengali & Hindi is a plus).',
      'Familiarity with travel, hospitality, or automotive service industries preferred.',
    ],
    isSampleListing: true,
    active: true,
  },
  {
    id: 'job-sales-executive',
    title: 'Sales Executive (Corporate & Fleet Bookings)',
    department: 'Sales & Client Relations',
    location: 'Maniktala, Kolkata (On-site / Field)',
    type: 'Full-Time',
    experience: '1 – 4 Years',
    description:
      'Develop B2B corporate accounts, event management partnerships, and institutional transportation contracts while assisting retail customers with custom travel quotations.',
    responsibilities: [
      'Identify and onboard corporate clients, hotels, and event organizers requiring regular fleet services.',
      'Prepare accurate rental quotations for local packages, outstation trips, and luxury coach charters.',
      'Follow up on incoming website and WhatsApp enquiries to ensure prompt customer communication.',
      'Coordinate with Mr. Partha Ghosh and fleet supervisors for smooth vehicle dispatch.',
    ],
    requirements: [
      'Experience in B2B corporate sales, travel agency operations, or fleet management.',
      'Excellent negotiation, telephone etiquette, and client servicing skills.',
      'Ability to handle corporate billing enquiries and custom itinerary requests.',
    ],
    isSampleListing: true,
    active: true,
  },
];

export const DEFAULT_SEO_BLOG_POST: BlogPost = {
  id: 'seed-kolkata-car-tempo-volvo-guide',
  slug: 'complete-guide-car-tempo-traveller-ac-volvo-coach-rental-kolkata',
  title: 'Complete Guide to Car, Tempo Traveller & AC Volvo Coach Rental in Kolkata',
  category: 'Car Rental Guides',
  cover_image: ASSET_IMAGES.volvoCoach,
  excerpt:
    'Everything you need to know about booking chauffeur-driven sedans, luxury wedding cars, 20-seater AC Tempo Travellers, and AC Volvo coaches in Kolkata for airport pickups, corporate travel, and outstation tours.',
  seo_keywords: [
    'car rental in Kolkata',
    'Kolkata airport cab pickup',
    'luxury wedding car hire Kolkata',
    '20-seater AC Tempo Traveller on rent',
    'AC Volvo bus rental Kolkata',
    'corporate car booking Salt Lake Sector V',
    'outstation cab from Kolkata to Digha',
    'Maniktala car rental',
  ],
  content: `Planning group travel, an executive itinerary, or a family getaway starts with choosing the right vehicle and a dependable local fleet operator. Whether you need a punctual **car rental in Kolkata** for a business meeting or a spacious chartered coach for a 45-member family pilgrimage, this comprehensive guide walks you through vehicle selection, local packages, and outstation planning across West Bengal and East India.

## 1. Choosing the Right Vehicle for Local City Travel & Airport Transfers

Kolkata's traffic corridors—from North Kolkata and Park Street to New Town and EM Bypass—demand experienced chauffeurs who know alternate routes and timing windows.

- **Hatchbacks & Executive Sedans (Swift Dzire, Honda City, Corolla Altis, Toyota Camry):** Ideal for solo travellers, couples, and 3–4 passenger families looking for comfortable 10 Hours / 100 KM local city packages or point-to-point transfers.
- **Kolkata Airport Cab Pickup (NSCBI Airport – CCU):** Pre-booked chauffeur pickups eliminate surge pricing and arrival-gate queues. Sharing your flight number lets our dispatch desk track delays and stage your vehicle right outside the terminal.
- **Maniktala Car Rental & Central Dispatch:** Operating from **46, Raja Dinendra Street, Maniktala**, Ghosh Travels ensures rapid vehicle reporting across North Kolkata, Shyambazar, Sealdah Station, Howrah Junction, Salt Lake, and South Kolkata.

## 2. Corporate Car Booking in Salt Lake Sector V, Rajarhat & New Town

Modern IT parks, government-sponsored agencies, and enterprise offices cannot afford last-minute cancellations or inconsistent cab quality. Dedicated **corporate car booking in Salt Lake Sector V** and Rajarhat provides:

1. **Uniformed, route-verified chauffeurs** trained in executive etiquette and punctuality.
2. **VIP delegate fleet options** including Toyota Fortuner, Skoda Superb, BMW 5 Series, Audi A6, and Mercedes-Benz E-Class.
3. **Structured billing and 24/7 dispatch coordination** for multi-day conferences, airport shuttles, and daily leadership commutes.

## 3. Luxury Wedding Car Hire in Kolkata

From traditional North Kolkata heritage venues to star hotels along EM Bypass, your wedding entry deserves timeless elegance. With **luxury wedding car hire in Kolkata**, couples and families can choose between flagship BMW, Audi, and Mercedes-Benz sedans, SUVs for the groom's procession, or classic Ambassadors for vintage Bengali ceremony themes.

> **Booking Tip:** During peak Bengali wedding months (November to February and April to May), reserve your preferred luxury model 2–3 weeks ahead and share your floral ribbon palette early so decoration is completed prior to pickup.

## 4. Group Travel: 20-Seater AC Tempo Traveller on Rent & Mini Buses

When travelling with 10 to 26 people—such as joint families, school excursions, wedding guests, or corporate offsites—splitting into four separate cars increases fuel costs and breaks up the fun. Booking a **20-seater AC Tempo Traveller on rent** (alongside 13-seater Tata Winger, 16-seater, and 26-seater options) keeps everyone together with pushback seats, generous overhead and rear luggage racks, and powerful multi-vent air conditioning built for Bengal summers.

## 5. Large-Group Charter: AC Volvo Bus Rental in Kolkata

For 35 to 50+ passengers attending destination weddings, institutional conferences, college tours, or multi-day East India itineraries, an **AC Volvo bus rental in Kolkata** delivers unmatched highway comfort. Air-suspension ride quality, wide panoramic windows, reclining pushback seating, and dedicated undercarriage luggage bays ensure even overnight journeys feel effortless.

## 6. Popular Outstation Cab Routes from Kolkata

Booking a chauffeur-driven **outstation cab from Kolkata to Digha, Mandarmani, Puri, and Tarapith** gives your group complete door-to-door convenience and flexible meal or sightseeing stops:

- **Digha & Mandarmani (180–185 km · ~4.5 hrs):** Leave Kolkata around 5:30 AM via Kona Expressway and NH16 to reach the beach before midday. SUVs (Innova/Fortuner) and 16–20 seater Tempo Travellers are the top picks.
- **Tarapith & Shantiniketan (215–225 km · ~5.5 hrs):** Ideal for senior-citizen-friendly family darshan at Maa Tara Temple, with an optional afternoon stop at Bolpur Shantiniketan.
- **Puri, Konark & Bhubaneswar (~500 km · Overnight / Multi-Day):** Best experienced in a Toyota Innova, 20-seater AC Tempo Traveller, or Chartered AC Volvo Coach so everyone arrives rested for Shree Jagannath Temple darshan and the Marine Drive coastal highway.

## How to Get an Instant Custom Quotation

Ready to plan your next ride? Share your **pickup location, destination, travel date, return schedule (for round trips), and passenger count** through our online booking portal or call our 24x7 dispatch desk at **+91 90512 22248**. Under the direct supervision of Mr. Partha Ghosh, our team will confirm vehicle availability and send a transparent, tailored tariff quotation.`,
  author: 'Ghosh Travels Editorial Desk',
  created_at: '2026-12-01T09:30:00Z',
  read_time: '6 min read',
  published: true,
};

export const INITIAL_BLOGS: BlogPost[] = [
  DEFAULT_SEO_BLOG_POST,
  {
    id: 'blog-1',
    slug: 'complete-guide-luxury-car-rental-kolkata-weddings-events',
    title: 'Complete Guide to Hiring a Luxury Car in Kolkata for Weddings & VIP Events',
    category: 'Car Rental Guides',
    cover_image: ASSET_IMAGES.weddingCar,
    excerpt:
      'Planning a grand wedding ceremony or hosting corporate dignitaries in Kolkata? Learn how to choose the right chauffeur-driven BMW, Audi, or Mercedes-Benz sedan.',
    seo_keywords: [
      'luxury wedding car hire Kolkata',
      'BMW Audi Mercedes rental Kolkata',
      'chauffeur-driven wedding cars',
    ],
    content: [
      'Whether it is a traditional Bengali wedding in North Kolkata, a grand reception at a star hotel on EM Bypass, or a high-profile corporate summit in New Town, arriving in a chauffeur-driven luxury car sets an unmistakable tone of elegance.',
      'At Ghosh Travels, our luxury fleet includes the BMW 5 Series, BMW 7 Series, Audi A6, Audi Q7, and Mercedes-Benz E-Class. Each vehicle is thoroughly detailed before dispatch and driven by an experienced, uniformed chauffeur familiar with Kolkata’s ceremonial venues and business corridors.',
      'When booking a wedding car in Kolkata, we recommend reserving your preferred model at least 2 to 3 weeks in advance during peak wedding months (November to February). If you require floral ribbon decoration on the hood, mention your colour palette when submitting your enquiry so our team can coordinate the setup prior to pickup.',
      'For local Kolkata luxury bookings, our standard base package covers 10 Hours / 100 KM (ranging from ₹16,000 to ₹24,000 depending on the flagship model), giving you ample flexibility for pre-wedding photography, baraat arrival, and bidaai transfers.',
    ].join('\n\n'),
    author: 'Ghosh Travels Editorial Desk',
    created_at: '2026-10-14T10:00:00Z',
    read_time: '4 min read',
    published: true,
  },
  {
    id: 'blog-2',
    slug: 'kolkata-to-digha-mandarmani-road-trip-vehicle-guide',
    title: 'Kolkata to Digha & Mandarmani Road Trip: Choosing Between an SUV and a Tempo Traveller',
    category: 'Outstation Guides',
    cover_image: ASSET_IMAGES.tempoTraveller,
    excerpt:
      'Planning a coastal weekend getaway from Kolkata with family or colleagues? Compare seating comfort, luggage space, and highway convenience for Digha and Mandarmani.',
    seo_keywords: [
      'outstation cab from Kolkata to Digha',
      'Mandarmani road trip car rental',
      '20-seater AC Tempo Traveller on rent',
    ],
    content: [
      'Digha and Mandarmani remain the most loved weekend coastal escapes from Kolkata. Departing early in the morning from Maniktala, Salt Lake, or Howrah via Kona Expressway and NH16 allows you to reach the sea breeze in roughly 4 to 4.5 hours.',
      'For families of 4 to 6 passengers, an SUV or MUV such as the Toyota Innova, Toyota Fortuner, or Mahindra XUV offers plush suspension, generous boot space, and effortless highway cruising.',
      'When travelling with 8 to 25 people—such as joint families, neighbourhood clubs, or corporate offsite teams—booking a single 13-seater Tata Winger or a 16/20/26-seater AC Tempo Traveller keeps everyone together in one vehicle, making the road trip far more enjoyable and economical than splitting into multiple small cars.',
      'Reach out to Ghosh Travels with your travel dates, pickup address in Kolkata, and headcount to receive a customized round-trip outstation quotation.',
    ].join('\n\n'),
    author: 'Ghosh Travels Editorial Desk',
    created_at: '2026-11-02T10:00:00Z',
    read_time: '5 min read',
    published: true,
  },
  {
    id: 'blog-3',
    slug: 'corporate-car-rental-fleet-management-kolkata-businesses',
    title: 'Why Growing Businesses in Kolkata Prefer Dedicated Corporate Car Rental Partners',
    category: 'Kolkata Travel',
    cover_image: ASSET_IMAGES.chauffeurCorporate,
    excerpt:
      'From Netaji Subhash Chandra Bose International Airport pickups to multi-day conference shuttles, discover how structured fleet management streamlines corporate mobility.',
    seo_keywords: [
      'corporate car booking Salt Lake Sector V',
      'Kolkata airport cab pickup',
      'car rental in Kolkata',
    ],
    content: [
      'Coordinate-heavy corporate events, visiting international delegates, and daily executive movements require absolute punctuality. Relying on ad-hoc ride-hailing apps during peak office hours in Salt Lake Sector V, Rajarhat, or Park Street often leads to last-minute cancellations and inconsistent vehicle quality.',
      'Under the management of Mr. Partha Ghosh, Ghosh Travels partners with government-sponsored agencies, institutional bodies, and B2C enterprises to deliver dependable corporate transportation across Kolkata.',
      'Our corporate desk provides a unified solution covering executive sedans (Toyota Camry, Corolla Altis, Honda City), luxury cars for board members, and AC Volvo coaches for seminar delegates—backed by transparent billing and 24/7 dispatch coordination.',
    ].join('\n\n'),
    author: 'Ghosh Travels Editorial Desk',
    created_at: '2026-11-10T10:00:00Z',
    read_time: '4 min read',
    published: true,
  },
  {
    id: 'blog-4',
    slug: 'pilgrimage-road-trip-kolkata-to-tarapith-and-puri',
    title: 'Planning a Comfortable Family Pilgrimage from Kolkata to Tarapith or Puri',
    category: 'Travel Tips',
    cover_image: ASSET_IMAGES.volvoCoach,
    excerpt:
      'Helpful travel tips for senior citizens and families booking chauffeur-driven cars or mini buses for temple visits to Tarapith and Jagannath Puri.',
    seo_keywords: [
      'outstation cab from Kolkata to Tarapith',
      'Kolkata to Puri Volvo bus rental',
      'AC Volvo bus rental Kolkata',
    ],
    content: [
      'Spiritual journeys with elders and children call for patient, experienced chauffeurs and well-maintained air-conditioned vehicles. Two of the most requested pilgrimage routes from Kolkata are Maa Tara Temple in Tarapith (Birbhum) and Shree Jagannath Temple in Puri (Odisha).',
      'For a Tarapith trip, departing Kolkata around 5:30 AM via NH19 allows you to complete darshan comfortably and optionally visit Bolpur Shantiniketan on the return leg.',
      'For Puri, Konark, and Bhubaneswar excursions, our 16 to 26 seater Tempo Travellers and Chartered AC Volvo Coaches are ideal for large family groups and cultural associations.',
    ].join('\n\n'),
    author: 'Ghosh Travels Editorial Desk',
    created_at: '2026-11-15T10:00:00Z',
    read_time: '4 min read',
    published: true,
  },
];

export const INITIAL_ENQUIRIES: EnquiryRecord[] = [
  {
    id: 'enq-1001',
    referenceNumber: 'GT-2026-4812',
    createdAt: '2026-11-16 14:20',
    status: 'Confirmed',
    sourcePage: 'Book Your Cab Portal',
    customerName: 'Subrata Chatterjee',
    phone: '+91-9830123456',
    email: 'subrata.c@example.com',
    journeyType: 'Wedding Booking',
    selectedService: 'Wedding Car Rental',
    selectedVehicle: 'Audi A6',
    pickupLocation: 'Salt Lake Sector II, Kolkata',
    destination: 'Raichak / Vedic Village Wedding Venue',
    travelDate: '2026-12-04',
    pickupTime: '16:00',
    tripMode: 'Round Trip',
    passengers: '4',
    decorationRequirements: 'White and gold fresh floral hood arrangement requested.',
    message: 'Need luxury bridal & groom car for evening wedding ceremony.',
    internalNotes: 'Spoke with client; floral vendor notified and chauffeur assigned.',
  },
  {
    id: 'enq-1002',
    referenceNumber: 'GT-2026-4895',
    createdAt: '2026-11-16 18:05',
    status: 'Contacted',
    sourcePage: 'Mini Bus Rental Service Page',
    customerName: 'Ananya Sengupta',
    phone: '+91-9874112233',
    email: 'ananya.sengupta@example.com',
    journeyType: 'Outstation Trip',
    selectedService: 'Mini Bus Rental',
    selectedVehicle: 'Tempo Traveller 20 Seater',
    pickupLocation: 'Maniktala Main Road, Kolkata',
    destination: 'Mandarmani',
    travelDate: '2026-11-28',
    returnDate: '2026-11-30',
    tripMode: 'Round Trip',
    passengers: '18',
    acPreference: 'AC',
    message: '3-day family weekend trip to Mandarmani beachfront resort. Please share quotation.',
    internalNotes: 'Custom outstation quotation prepared; awaiting client confirmation.',
  },
  {
    id: 'enq-1003',
    referenceNumber: 'GT-2026-4920',
    createdAt: '2026-11-17 09:30',
    status: 'New',
    sourcePage: 'Corporate Car Booking Page',
    customerName: 'Vikramaditya Roy',
    phone: '+91-9007554433',
    email: 'v.roy@corp-kolkata.in',
    companyName: 'Eastern Infra & Logistics Pvt. Ltd.',
    designation: 'VP Operations',
    journeyType: 'Corporate Booking',
    selectedService: 'Corporate Car Booking',
    selectedVehicle: 'Toyota Camry',
    pickupLocation: 'NSCBI Airport Kolkata (CCU)',
    destination: 'Taj Bengal, Alipore & Sector V Offices',
    travelDate: '2026-11-24',
    rentalDuration: '3 Days (10 Hours / 100 KM Package)',
    passengers: '3',
    message: 'Require 2 executive sedans for visiting board members for 3 days.',
    internalNotes: 'New corporate enquiry received today.',
  },
];
