// ===== WANDERWISE DATA =====
const destinationsData = [
  {
    id: "japan",
    country: "Japan",
    continent: "Asia",
    tagline: "Where ancient temples meet neon-lit futures",
    description: "A mesmerizing blend of ultra-modern cityscapes and deeply rooted traditions, Japan offers an experience unlike any other on Earth.",
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&auto=format&fit=crop",
    cities: ["tokyo", "kyoto", "osaka"],
    bestTime: "Mar–May, Oct–Nov",
    language: "Japanese",
    currency: "JPY ¥",
    rating: 4.9
  },
  {
    id: "france",
    country: "France",
    continent: "Europe",
    tagline: "Art, cuisine & timeless elegance",
    description: "From the boulevards of Paris to the lavender fields of Provence, France seduces every traveler with its effortless beauty.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
    cities: ["paris", "nice", "lyon"],
    bestTime: "Apr–Jun, Sep–Oct",
    language: "French",
    currency: "EUR €",
    rating: 4.8
  },
  {
    id: "morocco",
    country: "Morocco",
    continent: "Africa",
    tagline: "Colors, spices and desert mystique",
    description: "Morocco enchants with its vibrant souks, ornate riads, sweeping Sahara dunes and the endless warmth of its people.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&auto=format&fit=crop",
    cities: ["marrakech", "fes", "chefchaouen"],
    bestTime: "Mar–May, Sep–Nov",
    language: "Arabic, Berber",
    currency: "MAD",
    rating: 4.7
  },
  {
    id: "brazil",
    country: "Brazil",
    continent: "South America",
    tagline: "Samba, rainforests & golden beaches",
    description: "The world's most biodiverse country pulses with music, carnival energy, Amazonian wonders and sun-drenched coastlines.",
    image: "https://images.unsplash.com/photo-1564659907532-6b5f98c8e70f?w=800&auto=format&fit=crop",
    cities: ["rio", "saopaulo", "salvador"],
    bestTime: "Dec–Mar",
    language: "Portuguese",
    currency: "BRL R$",
    rating: 4.6
  },
  {
    id: "italy",
    country: "Italy",
    continent: "Europe",
    tagline: "La dolce vita — the sweet life",
    description: "Home to more UNESCO World Heritage Sites than any country on Earth, Italy wraps history, food and fashion into every cobblestone street.",
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&auto=format&fit=crop",
    cities: ["rome", "florence", "venice"],
    bestTime: "Apr–Jun, Sep–Oct",
    language: "Italian",
    currency: "EUR €",
    rating: 4.9
  },
  {
    id: "thailand",
    country: "Thailand",
    continent: "Asia",
    tagline: "Golden temples & turquoise seas",
    description: "Thailand offers jaw-dropping temple complexes, legendary street food, elephants and some of the world's most beautiful island beaches.",
    image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=800&auto=format&fit=crop",
    cities: ["bangkok", "chiangmai", "phuket"],
    bestTime: "Nov–Feb",
    language: "Thai",
    currency: "THB ฿",
    rating: 4.8
  }
];

// ===== CITY DATA =====
const citiesData = {
  // --- JAPAN ---
  tokyo: {
    name: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&auto=format&fit=crop",
    intro: "The world's most populous metropolis fuses centuries-old shrines with anime pop culture, Michelin-starred ramen shops and sky-piercing towers.",
    attractions: [
      { icon: "⛩️", name: "Senso-ji Temple", desc: "Tokyo's oldest temple in Asakusa with the iconic Kaminarimon thunder gate.", tag: "Must-See" },
      { icon: "🗼", name: "Tokyo Skytree", desc: "At 634 m, the world's tallest tower offers panoramic views across the city.", tag: "Iconic" },
      { icon: "🌸", name: "Shinjuku Gyoen", desc: "A stunning national park with 20,000 cherry trees and traditional Japanese gardens.", tag: "Nature" },
      { icon: "🏙️", name: "Shibuya Crossing", desc: "The world's busiest pedestrian crossing — pure urban theatre every 2 minutes.", tag: "Iconic" },
      { icon: "🎮", name: "Akihabara", desc: "Electric Town: the global hub for anime, manga, and vintage electronics.", tag: "Culture" },
      { icon: "🏯", name: "Edo-Tokyo Museum", desc: "Trace the city's transformation from Edo-era fishing village to megalopolis.", tag: "History" }
    ],
    food: [
      { icon: "🍜", name: "Ichiran Ramen", desc: "Solo dining booth system, deep rich tonkotsu broth. Queue expected — worth it.", tag: "⭐ 4.9" },
      { icon: "🍣", name: "Tsukiji Outer Market", desc: "Fresh sushi for breakfast straight from fishmongers. Get there before 9 AM.", tag: "⭐ 4.8" },
      { icon: "🍱", name: "Depachika", desc: "Department store basement food halls — the most extravagant food courts on earth.", tag: "⭐ 4.7" },
      { icon: "🍡", name: "Harajuku Takeshita St", desc: "Wild crepes, giant cotton candy and every flavour of mochi you can imagine.", tag: "Street" }
    ],
    hotels: [
      { icon: "🏨", name: "Aman Tokyo", desc: "Ultra-luxury sky retreat on floors 33-38 of a tower, with a Japanese garden-inspired spa.", tag: "Luxury" },
      { icon: "🛏️", name: "Shinjuku Granbell", desc: "Stylish boutique hotel with artsy rooms, rooftop bar and Shinjuku nightlife at your door.", tag: "Boutique" },
      { icon: "🏠", name: "Capsule Land Shinjuku", desc: "Authentic Japanese capsule hotel — minimalist pod sleeping, great communal baths.", tag: "Budget" },
      { icon: "🌅", name: "Park Hyatt Tokyo", desc: "The Lost in Translation hotel, 52 floors of panoramic views and impeccable service.", tag: "Premium" }
    ],
    tips: [
      { icon: "🚇", title: "IC Card is Essential", text: "Load a Suica or Pasmo card for seamless travel on every train, subway and bus across Japan." },
      { icon: "💴", title: "Cash is Still King", text: "Carry yen — many small restaurants and shrines don't accept cards. ATMs at 7-Eleven are foreigner-friendly." },
      { icon: "🙏", title: "Shrine Etiquette", text: "Bow at the torii gate, rinse hands at the temizuya, and never clap at a Buddhist temple (only Shinto shrines)." },
      { icon: "🗑️", title: "Zero Waste Culture", text: "Public bins are rare. Carry a small bag for your rubbish — it's the Tokyo way." },
      { icon: "🍜", title: "Slurp Your Noodles", text: "Slurping ramen loudly is a compliment to the chef, not a faux pas. Embrace it." }
    ]
  },
  kyoto: {
    name: "Kyoto",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&auto=format&fit=crop",
    intro: "Japan's ancient imperial capital is a living museum of geisha culture, bamboo groves, 1,600 Buddhist temples and glowing torii gate paths.",
    attractions: [
      { icon: "⛩️", name: "Fushimi Inari Shrine", desc: "10,000 vermillion torii gates winding up Mount Inari — most iconic sight in Japan.", tag: "Must-See" },
      { icon: "🎋", name: "Arashiyama Bamboo Grove", desc: "An ethereal cathedral of towering bamboo. Visit at dawn for a spiritual experience.", tag: "Nature" },
      { icon: "🏯", name: "Kinkaku-ji (Golden Pavilion)", desc: "A Zen temple clad entirely in gold leaf, reflected in a mirror pond.", tag: "Iconic" },
      { icon: "🌸", name: "Philosopher's Path", desc: "A 2 km canal-side walk lined with cherry trees — Japan's most romantic stroll.", tag: "Scenic" }
    ],
    food: [
      { icon: "🍵", name: "Kaiseki Dining", desc: "Kyoto's multi-course haute cuisine, each dish a work of art using seasonal ingredients.", tag: "⭐ 5.0" },
      { icon: "🍡", name: "Nishiki Market", desc: "Kyoto's Kitchen: 130 stalls of pickled vegetables, fresh tofu, grilled skewers and more.", tag: "⭐ 4.8" },
      { icon: "🍵", name: "Matcha Everything", desc: "Uji is the matcha capital. Try matcha soba, matcha parfait and matcha soft serve.", tag: "Local" }
    ],
    hotels: [
      { icon: "🏯", name: "Tawaraya Ryokan", desc: "Japan's most celebrated inn — tatami rooms, private onsens, kaiseki breakfast. 300 years of excellence.", tag: "Legend" },
      { icon: "🏠", name: "Piece Hostel Sanjo", desc: "Award-winning design hostel right in central Kyoto, popular with solo travellers.", tag: "Budget" }
    ],
    tips: [
      { icon: "🚲", title: "Rent a Bicycle", text: "Kyoto is flat and perfectly sized for cycling. Bike rentals are cheap and the best way to temple-hop." },
      { icon: "📅", title: "Book Ryokans Early", text: "Traditional inns book out 3-6 months ahead, especially during cherry blossom and autumn foliage seasons." },
      { icon: "🎎", title: "Geisha Etiquette", text: "In Gion, never chase, photograph or touch geiko and maiko. Observe respectfully from a distance." }
    ]
  },
  osaka: {
    name: "Osaka",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1590559899731-a382839e5549?w=900&auto=format&fit=crop",
    intro: "Japan's kitchen and comedy capital is louder, friendlier and more food-obsessed than anywhere else. Eat, repeat, eat again — that's Osaka.",
    attractions: [
      { icon: "🏯", name: "Osaka Castle", desc: "A magnificent 16th-century castle surrounded by a 1 km moat and 4,000 cherry trees.", tag: "Iconic" },
      { icon: "🎡", name: "Dotonbori", desc: "Neon-blazing entertainment strip along the canal, lined with restaurants and giant mascots.", tag: "Must-See" },
      { icon: "🦈", name: "Osaka Aquarium Kaiyukan", desc: "One of the world's largest — home to whale sharks in a 5-story glass tank.", tag: "Family" }
    ],
    food: [
      { icon: "🐙", name: "Takoyaki", desc: "Crispy octopus balls topped with bonito flakes and mayo. Osaka's soul food.", tag: "⭐ 4.9" },
      { icon: "🥞", name: "Okonomiyaki", desc: "Savoury cabbage pancakes layered with pork, seafood and Worcestershire-style sauce.", tag: "⭐ 4.8" }
    ],
    hotels: [
      { icon: "🏨", name: "Conrad Osaka", desc: "Soaring 40-floor tower in Nakanoshima with Michelin dining and spa.", tag: "Luxury" },
      { icon: "🛏️", name: "Cross Hotel Osaka", desc: "Centrally located, design-forward, great value in Shinsaibashi district.", tag: "Mid-Range" }
    ],
    tips: [
      { icon: "🍽️", title: "Eat Standing Up", text: "Many of Osaka's best food spots are standing (tachigui) counters. It's part of the culture — and faster!" },
      { icon: "💬", title: "Locals are Friendly", text: "Osakans are famously warm and talkative. A simple smile goes a long way." }
    ]
  },

  // --- FRANCE ---
  paris: {
    name: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&auto=format&fit=crop",
    intro: "The City of Light never loses its power to enchant — from the Eiffel Tower's glittering beacon to hidden courtyard cafés in Le Marais.",
    attractions: [
      { icon: "🗼", name: "Eiffel Tower", desc: "Gustave Eiffel's wrought-iron masterpiece — the world's most visited paid monument.", tag: "Iconic" },
      { icon: "🎨", name: "The Louvre", desc: "The world's largest art museum — home to the Mona Lisa and 35,000 works of art.", tag: "Must-See" },
      { icon: "⛪", name: "Notre-Dame Cathedral", desc: "Gothic masterpiece undergoing spectacular restoration after the 2019 fire.", tag: "Historic" },
      { icon: "🏛️", name: "Musée d'Orsay", desc: "The finest collection of Impressionist art on earth, housed in a glorious railway station.", tag: "Art" },
      { icon: "🌿", name: "Luxembourg Gardens", desc: "The quintessential Parisian afternoon: book, baguette, iron chair, dappled sunlight.", tag: "Relax" }
    ],
    food: [
      { icon: "🥐", name: "Du Pain et des Idées", desc: "Voted best bakery in Paris. The pistachio-chocolate croissant will ruin all others.", tag: "⭐ 5.0" },
      { icon: "🧀", name: "Fromageries Barthélemy", desc: "The fromager of choice for the Élysée Palace. 200+ French cheeses in a tiny Saint-Germain shop.", tag: "⭐ 4.9" },
      { icon: "🍷", name: "Cave à Michel", desc: "Natural wine bar in the 11th — no reservations, bring your own cheese, pure bliss.", tag: "Local" },
      { icon: "🥩", name: "Le Relais de l'Entrecôte", desc: "One dish on the menu: steak-frites with a secret walnut sauce. No menu needed.", tag: "⭐ 4.7" }
    ],
    hotels: [
      { icon: "✨", name: "Hôtel Costes", desc: "The most fashionable address in Paris — everyone from rock stars to runway models passes through.", tag: "Iconic" },
      { icon: "🏨", name: "Le Pigalle", desc: "Rock-and-roll boutique hotel in Montmartre. Vinyl collections in every room.", tag: "Boutique" },
      { icon: "🛏️", name: "Generator Paris", desc: "Design hostel near Canal Saint-Martin — excellent cocktail bar, great solo traveller vibe.", tag: "Budget" }
    ],
    tips: [
      { icon: "🗣️", title: "Say Bonjour First", text: "Always greet shopkeepers and waiters with 'Bonjour' before asking anything. It's non-negotiable etiquette." },
      { icon: "🚇", title: "Metro is King", text: "Paris's Métro is efficient and cheap. Get a carnet of 10 tickets or a weekly Navigo pass." },
      { icon: "🕐", title: "Lunch is Sacred", text: "Many locals take a proper 90-minute lunch break. Don't rush it. Order the plat du jour." },
      { icon: "🎟️", title: "Book Louvre Ahead", text: "Never queue at the pyramid — book timed entry online days in advance to skip hours of waiting." }
    ]
  },
  nice: {
    name: "Nice",
    country: "France",
    image: "https://images.unsplash.com/photo-1491166617655-0723a0663f3b?w=900&auto=format&fit=crop",
    intro: "The queen of the French Riviera combines azure Mediterranean beaches with a beautifully preserved Baroque old town and world-class art museums.",
    attractions: [
      { icon: "🏖️", name: "Promenade des Anglais", desc: "The world's most famous seafront boulevard, stretching 7 km along the turquoise Baie des Anges.", tag: "Iconic" },
      { icon: "🎨", name: "Matisse Museum", desc: "Dedicated to Nice native Henri Matisse — a joyful villa filled with bold colour and cut-outs.", tag: "Art" },
      { icon: "🏘️", name: "Vieux-Nice", desc: "Labyrinthine old town of apricot-washed Baroque buildings, filled with local life.", tag: "Culture" }
    ],
    food: [
      { icon: "🫓", name: "Socca", desc: "Crispy chickpea flour pancake, cooked in a wood-fired oven — Nice's iconic street snack.", tag: "Local" },
      { icon: "🥗", name: "Salade Niçoise", desc: "Order it here and nowhere else — it should never have cooked vegetables. Locals are strict about it.", tag: "Authentic" }
    ],
    hotels: [
      { icon: "🏨", name: "Hôtel Negresco", desc: "The grande dame of Nice — a Belle Époque palace on the Promenade with its famous pink dome.", tag: "Legend" }
    ],
    tips: [
      { icon: "🌊", title: "Pebble Beach Shoes", text: "Nice's beaches are pebbled, not sandy. Bring water shoes — your feet will thank you enormously." },
      { icon: "🚆", title: "Day Trip Central", text: "Nice is perfectly placed for day trips to Monaco (22 min), Cannes (40 min) and Èze village (30 min)." }
    ]
  },
  lyon: {
    name: "Lyon",
    country: "France",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=900&auto=format&fit=crop",
    intro: "The gastronomic capital of France sits at the confluence of two rivers, with a Renaissance old town, brilliant contemporary art and the world's greatest bouchons.",
    attractions: [
      { icon: "🏛️", name: "Vieux-Lyon", desc: "UNESCO-listed Renaissance district with 300 traboules — secret passageways between buildings.", tag: "UNESCO" },
      { icon: "🎭", name: "Musée des Confluences", desc: "Spectacularly futuristic science and society museum at the tip of the Presqu'île peninsula.", tag: "Art" }
    ],
    food: [
      { icon: "🍖", name: "Bouchon Lyonnais", desc: "Traditional Lyon bistros serving quenelles, andouillette and tarte praline. Reserve well ahead.", tag: "⭐ 4.9" }
    ],
    hotels: [
      { icon: "🏨", name: "Villa Florentine", desc: "A 17th-century convent transformed into a luxury hotel on the Fourvière hill, with city panoramas.", tag: "Luxury" }
    ],
    tips: [
      { icon: "💡", title: "Festival of Lights", text: "Book months ahead if visiting December 8th — Lyon's Fête des Lumières transforms the entire city into a light art gallery." }
    ]
  },

  // --- MOROCCO ---
  marrakech: {
    name: "Marrakech",
    country: "Morocco",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=900&auto=format&fit=crop",
    intro: "The Red City overwhelms the senses in the best way possible — cedar-scented souks, ornate fountains, the pounding rhythm of Jemaa el-Fna and saffron-spiced tagines.",
    attractions: [
      { icon: "🕌", name: "Jemaa el-Fna Square", desc: "The beating heart of Marrakech — acrobats, snake charmers, storytellers and 100 food stalls after dark.", tag: "Must-See" },
      { icon: "🌿", name: "Majorelle Garden", desc: "Yves Saint Laurent's cobalt-blue botanical sanctuary, with YSL Museum alongside.", tag: "Iconic" },
      { icon: "🏛️", name: "Bahia Palace", desc: "19th-century palace of intricate tilework, painted cedar ceilings and orange grove courtyards.", tag: "Historic" },
      { icon: "🛍️", name: "The Souks", desc: "Seventeen interconnected market areas covering everything from spices to leather to lanterns.", tag: "Culture" }
    ],
    food: [
      { icon: "🍲", name: "Nomad Restaurant", desc: "Modern Moroccan cuisine with rooftop views over the medina. The lamb pastilla is transcendent.", tag: "⭐ 4.8" },
      { icon: "🥙", name: "Mechoui Alley", desc: "Slow-roasted lamb pulled straight from underground clay pots. Bring cash, eat standing up.", tag: "Local" },
      { icon: "☕", name: "Café de France", desc: "Old-school café on the square for mint tea and people-watching — unbeatable terrace perch.", tag: "Classic" }
    ],
    hotels: [
      { icon: "🌺", name: "La Mamounia", desc: "Churchill's favourite hotel — palatial riad gardens, hammam, and legendary hospitality since 1923.", tag: "Legend" },
      { icon: "🏠", name: "Riad Yasmine", desc: "Instagram-famous Instagram-worthy tiled pool riad in the heart of the medina. Remarkable value.", tag: "Popular" },
      { icon: "🛏️", name: "Equity Point Marrakech", desc: "Award-winning hostel with a rooftop pool, central location and great social atmosphere.", tag: "Budget" }
    ],
    tips: [
      { icon: "🧭", title: "Hire a Guide", text: "For your first day in the souks, hire a licensed guide — it prevents harassment and unlocks hidden areas." },
      { icon: "💰", title: "Bargaining is Expected", text: "Never pay the first price. Friendly counter-offers at 40-50% of asking price are completely normal." },
      { icon: "👗", title: "Dress Respectfully", text: "Cover shoulders and knees in the medina. It's respectful and practical — the narrow streets create cool shade." },
      { icon: "🌅", title: "Dawn at Jemaa el-Fna", text: "Visit the square early morning for a completely different, peaceful atmosphere before the day crowds arrive." }
    ]
  },
  fes: {
    name: "Fès",
    country: "Morocco",
    image: "https://images.unsplash.com/photo-1580501170888-80668882d0d7?w=900&auto=format&fit=crop",
    intro: "The oldest of Morocco's Imperial Cities contains the world's largest car-free urban area — a medieval medina unchanged for a thousand years.",
    attractions: [
      { icon: "🏛️", name: "Fès el-Bali Medina", desc: "UNESCO-listed medieval city with 9,000 winding lanes, the world's oldest university and ancient madrasas.", tag: "UNESCO" },
      { icon: "🎨", name: "Chouara Tannery", desc: "The spectacular ancient leather dyeing pits — best viewed from riad rooftops overlooking the vats.", tag: "Iconic" }
    ],
    food: [
      { icon: "🍲", name: "Riad Rcif Restaurant", desc: "Traditional Fassi feast: bastilla, rfissa and couscous with seven vegetables. Stunning courtyard setting.", tag: "⭐ 4.7" }
    ],
    hotels: [
      { icon: "🏠", name: "Riad Laaroussa", desc: "17th-century riad with handpainted ceilings, a hammam and a stunning rooftop terrace.", tag: "Heritage" }
    ],
    tips: [
      { icon: "🗺️", title: "You WILL Get Lost", text: "Getting lost in Fès medina is part of the experience. Turn it into an adventure, not a panic. Locals are helpful." }
    ]
  },
  chefchaouen: {
    name: "Chefchaouen",
    country: "Morocco",
    image: "https://images.unsplash.com/photo-1548761208-b7896a6ff225?w=900&auto=format&fit=crop",
    intro: "The Blue Pearl of Morocco — a hilltop Rif mountain town where every wall, staircase and doorway is painted in a thousand shades of blue.",
    attractions: [
      { icon: "🔵", name: "The Blue Medina", desc: "Simply wandering the streets is the main attraction — every corner offers an extraordinary photo opportunity.", tag: "Iconic" },
      { icon: "🏔️", name: "Ras El Maa", desc: "A rushing mountain stream at the edge of the medina where locals do laundry and children splash.", tag: "Scenic" }
    ],
    food: [
      { icon: "🫕", name: "Restaurant Tissemlal", desc: "Brilliant home-style Moroccan cooking with terrace views across the blue rooftops.", tag: "⭐ 4.8" }
    ],
    hotels: [
      { icon: "🏠", name: "Dar Echchaouen", desc: "Charming riad right in the medina, with tiled courtyard, rooftop terrace and warm hospitality.", tag: "Boutique" }
    ],
    tips: [
      { icon: "🌅", title: "Shoot at Blue Hour", text: "The blue walls are most magical in early morning light or at dusk. Your phone camera will be in heaven." }
    ]
  },

  // --- ITALY ---
  rome: {
    name: "Rome",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&auto=format&fit=crop",
    intro: "The Eternal City layers 2,800 years of history one on top of another — Republic, Empire, Papal States and modern Italy, all visible in a single afternoon walk.",
    attractions: [
      { icon: "🏛️", name: "Colosseum", desc: "The largest amphitheatre ever built — where 50,000 Romans once roared for gladiatorial combat.", tag: "Must-See" },
      { icon: "⛲", name: "Trevi Fountain", desc: "Baroque masterpiece fed by one of Rome's ancient aqueducts. Toss a coin, make a wish.", tag: "Iconic" },
      { icon: "🏛️", name: "Pantheon", desc: "The best-preserved ancient Roman building — a perfectly proportioned dome, still mind-blowing after 2,000 years.", tag: "Historic" },
      { icon: "🎨", name: "Vatican Museums", desc: "Michelangelo's Sistine Chapel plus miles of priceless art — book months ahead.", tag: "World-Class" },
      { icon: "🌿", name: "Borghese Gallery", desc: "Bernini's astonishing marble sculptures in a Renaissance villa set in a park. Advance booking essential.", tag: "Art" }
    ],
    food: [
      { icon: "🍝", name: "Tonnarello", desc: "Trastevere institution for cacio e pepe and carbonara made the Roman way — no cream, no shortcuts.", tag: "⭐ 4.8" },
      { icon: "🍕", name: "Antico Forno Roscioli", desc: "Rome's most celebrated bakery and deli. The pizza bianca with mortadella is divine.", tag: "⭐ 4.9" },
      { icon: "🍦", name: "Giolitti", desc: "Gelato since 1900, supplier to the Italian parliament. Pistachio is mandatory.", tag: "Classic" }
    ],
    hotels: [
      { icon: "✨", name: "Hotel de Russie", desc: "Luxurious Rocco Forte property with a secret terraced garden near the Spanish Steps.", tag: "Luxury" },
      { icon: "🏠", name: "G-Rough", desc: "Boutique hotel in Piazza Navona with eclectic antique-filled rooms. Impossibly romantic.", tag: "Boutique" }
    ],
    tips: [
      { icon: "💧", title: "Nasoni Fountains", text: "Rome has 2,500 free drinking water fountains (nasoni). Fill your bottle anywhere — it's safe, cold and delicious." },
      { icon: "🎟️", title: "Book Everything", text: "Colosseum, Vatican Museums and Borghese Gallery all require advance reservations. Walk-ups are rarely possible." },
      { icon: "🛵", title: "Walk the Centro", text: "Rome's historic centre is compact. Walking between the Colosseum, Pantheon and Trevi Fountain takes under 30 minutes each way." }
    ]
  },
  florence: {
    name: "Florence",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1534359265607-b693ba7a40d6?w=900&auto=format&fit=crop",
    intro: "The cradle of the Renaissance is an open-air museum — Brunelleschi's dome, Botticelli's Venus, Michelangelo's David and the world's finest bistecca.",
    attractions: [
      { icon: "🎨", name: "Uffizi Gallery", desc: "The greatest collection of Renaissance art in the world — Botticelli, Leonardo, Raphael, Michelangelo.", tag: "Must-See" },
      { icon: "⛪", name: "Florence Cathedral", desc: "Brunelleschi's terracotta dome remains an engineering miracle 600 years after its completion.", tag: "Iconic" },
      { icon: "👨‍🎨", name: "Galleria dell'Accademia", desc: "Come face to face with Michelangelo's 5.2-metre David — one of art's great pilgrimages.", tag: "Pilgrimage" }
    ],
    food: [
      { icon: "🥩", name: "Buca Mario", desc: "Florence's oldest restaurant, established 1886. The Florentine T-bone steak is its raison d'être.", tag: "⭐ 4.7" },
      { icon: "🍷", name: "Cantinetta dei Verrazzano", desc: "Chianti-region wine bar in the city centre — 80 wines by the glass, excellent lampredotto sandwiches.", tag: "Local" }
    ],
    hotels: [
      { icon: "🏨", name: "Soprarno Suites", desc: "Elegant, book-lined rooms in an Oltrarno palazzo — feels like staying in a Florentine intellectual's home.", tag: "Character" }
    ],
    tips: [
      { icon: "🌅", title: "Climb for Views", text: "The climb up the Duomo dome (463 steps) or Giotto's Bell Tower gives the best views in Tuscany. Book well ahead." },
      { icon: "🚌", title: "Day Trips from Florence", text: "Siena (1.5 hrs), San Gimignano (1.5 hrs) and Cinque Terre (2.5 hrs) are all perfect day or overnight trips." }
    ]
  },
  venice: {
    name: "Venice",
    country: "Italy",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=900&auto=format&fit=crop",
    intro: "The floating city is sinking, singular and unlike anywhere else — a labyrinth of 118 islands connected by 400 bridges and defying logic since 421 AD.",
    attractions: [
      { icon: "⛪", name: "St. Mark's Basilica", desc: "Byzantine marvel covered in 8,000 sq m of glittering gold mosaics. Go early to avoid the crowds.", tag: "Iconic" },
      { icon: "🚤", name: "Grand Canal", desc: "Venice's main street — a 4 km S-curve flanked by 200 palazzi spanning 10 centuries of architecture.", tag: "Must-See" },
      { icon: "🎨", name: "Peggy Guggenheim Collection", desc: "Guggenheim's personal collection of 20th-century art in her palazzo right on the Grand Canal.", tag: "Art" }
    ],
    food: [
      { icon: "🥂", name: "Bacaro Bar Hopping", desc: "Venice's cicchetti (tapas) bars serve tiny plates of baccalà mantecato, fried mozzarella and prosecco by the glass.", tag: "Local" }
    ],
    hotels: [
      { icon: "🏨", name: "Aman Venice", desc: "A 16th-century palazzo with frescoed ballrooms, a private canal entrance and flawless butler service.", tag: "Legendary" }
    ],
    tips: [
      { icon: "🚶", title: "Get Deliberately Lost", text: "Put down Google Maps for an hour. Venice's back calli are where the magic lives — stumbling on a hidden campo is pure joy." },
      { icon: "💶", title: "Avoid Tourist Restaurants", text: "Any restaurant with photographs on menus and a host beckoning you inside near St. Mark's is a tourist trap. Walk two bridges away." }
    ]
  },

  // --- THAILAND ---
  bangkok: {
    name: "Bangkok",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=900&auto=format&fit=crop",
    intro: "Bangkok is a city of extremes — golden temples rising above 7-Eleven stores, Michelin-star restaurants next to street stalls, serene canals beside roaring motorways.",
    attractions: [
      { icon: "🏛️", name: "Grand Palace & Wat Phra Kaew", desc: "The gleaming royal complex houses the sacred Emerald Buddha — Thailand's most important site.", tag: "Must-See" },
      { icon: "⛩️", name: "Wat Arun", desc: "Temple of Dawn, encrusted with Chinese porcelain fragments — especially magical at sunset from across the river.", tag: "Iconic" },
      { icon: "🛍️", name: "Chatuchak Weekend Market", desc: "One of the world's largest markets: 15,000 stalls of everything imaginable over 35 acres.", tag: "Market" },
      { icon: "🌃", name: "Khao San Road", desc: "The legendary backpacker street — pad thai, buckets, live music and chaos at every hour.", tag: "Culture" }
    ],
    food: [
      { icon: "🍜", name: "Jay Fai", desc: "Thailand's only Michelin-starred street food cook — famous dry-style drunken noodles. Queue 4+ hours.", tag: "⭐ Michelin" },
      { icon: "🍲", name: "Or Tor Kor Market", desc: "Thailand's highest-quality fresh market — perfectly ripe fruit, prepared curries, fresh-grilled meats.", tag: "Local" },
      { icon: "🌮", name: "Pad Thai Thip Samai", desc: "Bangkok's most famous pad thai since 1966 — wrapped in egg and served with fresh shrimp broth.", tag: "⭐ 4.9" }
    ],
    hotels: [
      { icon: "✨", name: "Capella Bangkok", desc: "Riverside luxury set in two restored colonial buildings — private sala pool suites, exquisite Thai hospitality.", tag: "Ultra-Luxury" },
      { icon: "🏨", name: "Hotel Muse Bangkok", desc: "Art-deco boutique hotel in a heritage building — rooftop bar with skyline views, Langsuan location.", tag: "Boutique" },
      { icon: "🛏️", name: "NapPark Hostel", desc: "The best hostel in Bangkok — rooftop pool, private pods, central Banglamphu location.", tag: "Budget" }
    ],
    tips: [
      { icon: "🚤", title: "Use the River Boats", text: "The Chao Phraya Express and Klong Saen Saep canal boats beat Bangkok traffic and cost almost nothing." },
      { icon: "👕", title: "Cover Up at Temples", text: "Shoulders and knees must be covered. Sarongs are available at temple entrances but bringing your own is better." },
      { icon: "🌡️", title: "Heat & Humidity", text: "Bangkok averages 35°C with high humidity. Start sightseeing before 10 AM and find AC refuge in the afternoon." },
      { icon: "🚕", title: "Always Use Grab", text: "Never take unmetered taxis — use the Grab app for all journeys. Cheaper, safer and no negotiation needed." }
    ]
  },
  chiangmai: {
    name: "Chiang Mai",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1473154468580-1f2cbbfadab2?w=900&auto=format&fit=crop",
    intro: "Thailand's spiritual and artistic capital sits in a valley ringed by misty mountains, packed with 300 temples, the world's best cooking schools and elephant sanctuaries.",
    attractions: [
      { icon: "⛩️", name: "Doi Suthep Temple", desc: "A sacred golden chedi perched 1,073 m above the city — reached by a naga staircase of 309 steps.", tag: "Sacred" },
      { icon: "🐘", name: "Elephant Nature Park", desc: "An ethical elephant sanctuary rescuing logging and trekking animals. Feeding and bathing (no riding).", tag: "Ethical" },
      { icon: "🕌", name: "Old City Temples", desc: "300 temples including Wat Chedi Luang — a 15th-century chedi partly destroyed by earthquake, still majestic.", tag: "Culture" }
    ],
    food: [
      { icon: "🍜", name: "Khao Soi", desc: "Northern Thailand's signature dish: curry-broth egg noodles topped with crispy noodles. Try Khao Soi Islam.", tag: "Must-Try" },
      { icon: "🌙", name: "Sunday Night Market", desc: "Wualai Road transforms every Sunday into a 1 km arts, crafts and street food bazaar.", tag: "Local" }
    ],
    hotels: [
      { icon: "🌿", name: "137 Pillars House", desc: "A colonial teak mansion turned boutique retreat — 30 suites around a magnificent garden pool.", tag: "Heritage" }
    ],
    tips: [
      { icon: "🛺", title: "Rent a Songthaew", text: "The red shared trucks (songthaew) are the local way to get around the city cheaply — flag one down anywhere." },
      { icon: "🎓", title: "Take a Cooking Class", text: "Chiang Mai has the best Thai cooking schools in the country. Half-day classes include a market visit." }
    ]
  },
  phuket: {
    name: "Phuket",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=900&auto=format&fit=crop",
    intro: "Thailand's largest island ranges from powder-white Andaman beaches to limestone-karst-studded bays, lively beach towns and quiet fishing villages.",
    attractions: [
      { icon: "🏝️", name: "Phang Nga Bay", desc: "James Bond Island and its 40+ limestone towers rising from jade-green water — boat day trip essential.", tag: "Must-Do" },
      { icon: "🐠", name: "Similan Islands", desc: "Among Asia's best dive sites — coral gardens, whale sharks and manta rays in crystal-clear water.", tag: "Diving" },
      { icon: "🌅", name: "Kata Noi Beach", desc: "Phuket's most beautiful beach — a sheltered cove with soft sand and fewer crowds than Patong.", tag: "Beach" }
    ],
    food: [
      { icon: "🦞", name: "Kan Eang Pier", desc: "Sunset seafood dinner on the pier at Chalong Bay. Whole crab in yellow curry is the star dish.", tag: "⭐ 4.8" }
    ],
    hotels: [
      { icon: "🌊", name: "Trisara", desc: "Private-pool villas on a secluded north Phuket bay — voted Asia's best villa resort multiple times.", tag: "Elite" },
      { icon: "🏖️", name: "Kata Rocks", desc: "Clifftop infinity-pool villas above the Andaman Sea — spectacular views, private boat access.", tag: "Luxury" }
    ],
    tips: [
      { icon: "🌊", title: "Monsoon Awareness", text: "May–Oct brings heavy swells on the west coast. East coast beaches (Koh Yao) and islands are calmer then." },
      { icon: "🏍️", title: "Rent a Scooter Wisely", text: "Scooter hire is common but crash rates are high. Wear a helmet, stick to main roads, and go slowly." }
    ]
  },

  // --- BRAZIL ---
  rio: {
    name: "Rio de Janeiro",
    country: "Brazil",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=900&auto=format&fit=crop",
    intro: "Rio is simply one of the world's most beautiful cities — mountains, jungle, ocean and beaches colliding in a breathtaking natural amphitheatre.",
    attractions: [
      { icon: "✝️", name: "Christ the Redeemer", desc: "Atop Corcovado mountain, arms outstretched over the bay — one of the new Seven Wonders of the World.", tag: "Iconic" },
      { icon: "🏖️", name: "Copacabana Beach", desc: "4 km of golden urban sand. Volleyball, caipirinha vendors, football and the world's greatest body of people-watching.", tag: "Classic" },
      { icon: "🏔️", name: "Sugarloaf Mountain", desc: "Cable car to the summit for the most spectacular panorama in South America.", tag: "Views" },
      { icon: "🌿", name: "Tijuca National Park", desc: "The world's largest urban rainforest, within the city boundaries, with waterfalls and toucans.", tag: "Nature" }
    ],
    food: [
      { icon: "🥩", name: "Churrascaria Palace", desc: "Classic Rio churrascaria — waiters circulate with swords of grilled meat until you physically cannot continue.", tag: "Experience" },
      { icon: "🍹", name: "Bar do Mineiro", desc: "Santa Teresa neighbourhood institution — excellent feijoada (black bean stew) and caipirinhas at modest prices.", tag: "Local" }
    ],
    hotels: [
      { icon: "🏨", name: "Belmond Copacabana Palace", desc: "The iconic white palace on Copacabana beachfront — where presidents and rock stars stay since 1923.", tag: "Legend" }
    ],
    tips: [
      { icon: "💼", title: "Leave the Watch at Home", text: "Petty theft is common. Leave valuables at the hotel, carry only what you need and avoid flashing smartphones." },
      { icon: "🎉", title: "Carnival is Everything", text: "Carnival (Feb/March) requires booking hotel and sambadrome tickets 6-12 months in advance. Worth every penny." }
    ]
  },
  saopaulo: {
    name: "São Paulo",
    country: "Brazil",
    image: "https://images.unsplash.com/photo-1559628233-100c798642d4?w=900&auto=format&fit=crop",
    intro: "Brazil's megacity and financial capital is also its cultural powerhouse — the world's largest collection of Japanese diaspora, finest museums and South America's best restaurant scene.",
    attractions: [
      { icon: "🎨", name: "MASP", desc: "São Paulo's iconic art museum floats above Avenida Paulista on red concrete stilts. Free on Tuesdays.", tag: "Art" },
      { icon: "🌿", name: "Ibirapuera Park", desc: "São Paulo's Central Park — 160 hectares of urban green with modern art museums, cycling paths and jazz.", tag: "Relax" }
    ],
    food: [
      { icon: "🍣", name: "Liberdade Neighbourhood", desc: "The largest Japanese community outside Japan. Extraordinary sushi, ramen and izakayas on every corner.", tag: "Cultural" },
      { icon: "🍖", name: "D.O.M.", desc: "Chef Alex Atala's flagship uses exclusively Amazonian ingredients — possibly Brazil's most creative restaurant.", tag: "⭐ 4.9" }
    ],
    hotels: [
      { icon: "🏨", name: "Rosewood São Paulo", desc: "A shimmering crystalline tower in Cidade Matarazzo — São Paulo's most theatrical luxury hotel.", tag: "Design" }
    ],
    tips: [
      { icon: "🚇", title: "The Metro Works", text: "SP's metro is clean, fast and safe. Line 4 connects the airport (Guarulhos) to Paulista for a fraction of taxi prices." }
    ]
  },
  salvador: {
    name: "Salvador",
    country: "Brazil",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=900&auto=format&fit=crop",
    intro: "The original capital of Brazil pulsates with African culture, Bahian cuisine, capoeira, candomblé and the most joyful street parties in the country.",
    attractions: [
      { icon: "🏘️", name: "Pelourinho", desc: "UNESCO-listed historic centre of cobblestone streets, colourful colonial buildings and drums every Tuesday night.", tag: "UNESCO" },
      { icon: "💃", name: "Capoeira Shows", desc: "Watch the Afro-Brazilian martial art / dance in its home city. Mestre Bimba's academy is the original.", tag: "Culture" }
    ],
    food: [
      { icon: "🫕", name: "Acarajé", desc: "Bahia's iconic street food — deep-fried black-eyed pea fritters stuffed with shrimp and vatapá. Get them from a baianas vendor.", tag: "Must-Try" }
    ],
    hotels: [
      { icon: "🏠", name: "Fera Palace Hotel", desc: "A restored 1934 Art Déco palace right in the Pelourinho, with a rooftop pool overlooking the bay.", tag: "Heritage" }
    ],
    tips: [
      { icon: "🎉", title: "Carnival in Salvador", text: "Salvador's Carnival is arguably more accessible than Rio's — you buy a camarote and follow a trio elétrico float for hours of dancing." }
    ]
  }
};