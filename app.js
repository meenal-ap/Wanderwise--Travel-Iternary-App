// ===== WANDERWISE APP.JS =====

// ── Header scroll effect ──────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('mainHeader')
    .classList.toggle('scrolled', window.scrollY > 20);
  updateActiveNav();
  revealOnScroll();
});

// ── Active nav on scroll ──────────────────────────────────────
function updateActiveNav() {
  const sections = ['home','destinations','itinerary','tips'];
  const links    = document.querySelectorAll('.nav-link');
  let current    = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  links.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
  });
}

// ── Smooth scroll for anchor links ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior:'smooth', block:'start' });
    }
  });
});

// ── Mobile nav ────────────────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.toggle('open');
});
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
}

// ── Reveal on scroll ─────────────────────────────────────────
function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80)
      el.classList.add('visible');
  });
}
window.addEventListener('load', revealOnScroll);

// ──────────────────────────────────────────────────────────────
// DESTINATIONS RENDER
// ──────────────────────────────────────────────────────────────
function renderDestinations(filter = 'all') {
  const grid = document.getElementById('destinationsGrid');
  const data = filter === 'all'
    ? destinationsData
    : destinationsData.filter(d => d.continent === filter);

  grid.innerHTML = data.map(dest => `
    <div class="dest-card reveal" data-continent="${dest.continent}">
      <div class="dest-card-img">
        <img src="${dest.image}" alt="${dest.country}" loading="lazy"/>
        <span class="dest-card-badge">${dest.continent}</span>
      </div>
      <div class="dest-card-body">
        <h3>${dest.country}</h3>
        <div class="dest-meta">
          <span>🗣 ${dest.language}</span>
          <span>💱 ${dest.currency}</span>
          <span>📅 ${dest.bestTime}</span>
        </div>
        <p>${dest.tagline}</p>
        <div class="dest-card-footer">
          <div class="dest-cities">
            ${dest.cities.map(c => `
              <a class="city-chip" onclick="openCityModal('${c}')">${cityLabel(c)}</a>
            `).join('')}
          </div>
          <button class="dest-arrow" onclick="openCityModal('${dest.cities[0]}')" title="Explore">→</button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-trigger reveal for new cards
  setTimeout(revealOnScroll, 50);
}

function cityLabel(id) {
  const map = {
    tokyo:'Tokyo', kyoto:'Kyoto', osaka:'Osaka',
    paris:'Paris', nice:'Nice', lyon:'Lyon',
    marrakech:'Marrakech', fes:'Fès', chefchaouen:'Chefchaouen',
    rome:'Rome', florence:'Florence', venice:'Venice',
    bangkok:'Bangkok', chiangmai:'Chiang Mai', phuket:'Phuket',
    rio:'Rio', saopaulo:'São Paulo', salvador:'Salvador'
  };
  return map[id] || id;
}

// Filter buttons
document.getElementById('filterBar').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDestinations(btn.dataset.filter);
});

renderDestinations(); // Initial render

// ──────────────────────────────────────────────────────────────
// CITY MODAL
// ──────────────────────────────────────────────────────────────
function openCityModal(cityId) {
  const city = citiesData[cityId];
  if (!city) return;

  // Hero
  document.getElementById('modalImg').src   = city.image;
  document.getElementById('modalTitle').textContent = city.name;
  document.getElementById('modalIntro').textContent  = city.intro;

  // Attractions
  document.getElementById('attractionsGrid').innerHTML = (city.attractions || []).map(item => `
    <div class="info-card">
      <div class="info-card-icon">${item.icon}</div>
      <h4>${item.name}</h4>
      <p>${item.desc}</p>
      ${item.tag ? `<span class="tag">${item.tag}</span>` : ''}
    </div>
  `).join('') || '<p style="color:var(--muted)">Coming soon.</p>';

  // Food
  document.getElementById('foodGrid').innerHTML = (city.food || []).map(item => `
    <div class="info-card">
      <div class="info-card-icon">${item.icon}</div>
      <h4>${item.name}</h4>
      <p>${item.desc}</p>
      ${item.tag ? `<span class="tag">${item.tag}</span>` : ''}
    </div>
  `).join('') || '<p style="color:var(--muted)">Coming soon.</p>';

  // Hotels
  document.getElementById('hotelsGrid').innerHTML = (city.hotels || []).map(item => `
    <div class="info-card">
      <div class="info-card-icon">${item.icon}</div>
      <h4>${item.name}</h4>
      <p>${item.desc}</p>
      ${item.tag ? `<span class="tag">${item.tag}</span>` : ''}
    </div>
  `).join('') || '<p style="color:var(--muted)">Coming soon.</p>';

  // Tips
  document.getElementById('tipsList').innerHTML = (city.tips || []).map(tip => `
    <li>
      <span class="tip-icon">${tip.icon}</span>
      <div><strong>${tip.title}</strong>${tip.text}</div>
    </li>
  `).join('') || '<li style="color:var(--muted)">Coming soon.</li>';

  // Reset tabs
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.querySelector('[data-tab="attractions"]').classList.add('active');
  document.getElementById('tab-attractions').classList.add('active');

  document.getElementById('cityModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('cityModal').classList.remove('active');
  document.body.style.overflow = '';
}

function handleModalClick(e) {
  if (e.target === document.getElementById('cityModal')) closeModal();
}

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// ESC key to close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ──────────────────────────────────────────────────────────────
// INTEREST BUTTONS
// ──────────────────────────────────────────────────────────────
document.getElementById('interestsGrid').addEventListener('click', e => {
  const btn = e.target.closest('.interest-btn');
  if (btn) btn.classList.toggle('selected');
});

// ──────────────────────────────────────────────────────────────
// ITINERARY GENERATOR
// ──────────────────────────────────────────────────────────────

// Full itinerary data per city
const itineraryTemplates = {
  tokyo: {
    morning:   ['Senso-ji Temple & Nakamise Shopping Street','Tsukiji Outer Market Breakfast','Meiji Shrine Walk','teamLab Borderless (Digital Art Museum)','Harajuku Takeshita Street','Shibuya Sky Observatory'],
    afternoon: ['Shibuya Crossing & Shopping','Akihabara Anime District','Shinjuku Golden Gai','Odaiba Futuristic Waterfront','Ueno Park & Museums','Yanaka Old Town Stroll'],
    evening:   ['Ramen at Ichiran (Shinjuku)','Izakaya Hopping in Kabukicho','Tokyo Skytree Night View','Night Market at Ameyoko','Sushi at Tsukiji','Karaoke in Shibuya'],
    culture:   ['Edo-Tokyo Museum','Nezu Shrine (Hidden Gem)','Tokyo National Museum','Hamarikyu Gardens Tea Ceremony'],
    food:      ['Depachika Food Hall (Isetan)','Convini Breakfast (7-Eleven)','Standing Sushi Bar','Wagyu Beef Restaurant']
  },
  kyoto: {
    morning:   ['Fushimi Inari Shrine (before 7am)','Arashiyama Bamboo Grove at Dawn','Philosopher\'s Path Walk','Kinkaku-ji Golden Pavilion'],
    afternoon: ['Nijo Castle','Gion District Geisha Walk','Nishiki Market Food Tour','Kiyomizudera Temple'],
    evening:   ['Kaiseki Dinner in Gion','Pontocho Alley at Night','Traditional Tea Ceremony','Night Illumination at Eikan-do'],
    culture:   ['Daitoku-ji Zen Temple Complex','Ryoan-ji Rock Garden','Traditional Textile Workshop'],
    food:      ['Matcha Everything in Uji','Obanzai Ryori (home-style Kyoto)','Tofu Kaiseki','Yudofu Hot Pot']
  },
  osaka: {
    morning:   ['Osaka Castle & Gardens','Dotonbori Canal Walk','Kuromon Ichiba Market','Sumiyoshi Taisha Shrine'],
    afternoon: ['Shinsekai Retro District','Den Den Town (Electronics)','Osaka Aquarium Kaiyukan','Tempozan Harbour Village'],
    evening:   ['Takoyaki in Dotonbori','Osaka Food Street (Hozenji Yokocho)','Rooftop Bar at Hilton','Namba Parks Night Walk'],
    culture:   ['Osaka Museum of History','Living Culture Museum','Open-Air Architecture Museum'],
    food:      ['Standing Sushi at Kuromon','Kushikatsu at Daruma','Okonomiyaki Class','Local Ramen Tour']
  },
  paris: {
    morning:   ['Eiffel Tower (first entry 9am)','Morning Croissant at Du Pain et des Idées','Louvre Museum (open before 10)','Montmartre & Sacré-Cœur Climb'],
    afternoon: ['Luxembourg Gardens Picnic','Seine River Walk','Musée d\'Orsay','Le Marais District Wander'],
    evening:   ['Dinner in Saint-Germain','Wine Bar at Cave à Michel','Seine Dinner Cruise','Jazz Club in the Latin Quarter'],
    culture:   ['Centre Pompidou Modern Art','Palais Royal Gardens','Sainte-Chapelle Stained Glass','Père Lachaise Cemetery Walk'],
    food:      ['Cheese Tasting at Barthélemy','French Cooking Class','Covered Passage Food Tour','Boulangerie Crawl in the 9th']
  },
  nice: {
    morning:   ['Cours Saleya Flower & Food Market','Old Town (Vieux-Nice) Morning Walk','Promenade des Anglais Sunrise Stroll'],
    afternoon: ['Matisse Museum','Castle Hill Panorama View','Day Trip to Monaco by Train'],
    evening:   ['Socca & Rose Wine at Chez Pipo','Sunset at Castle Hill','Seafood on the Promenade'],
    culture:   ['Marc Chagall National Museum','Nice Jazz Festival (if in season)'],
    food:      ['Socca from René Socca (1927)','Pissaladière Onion Tart','Pan Bagnat Sandwich','Rosé Wine Tasting']
  },
  lyon: {
    morning:   ['Vieux-Lyon UNESCO District','Fourvière Hill & Basilica','Les Halles de Lyon Paul Bocuse Market'],
    afternoon: ['Musée des Confluences','Croix-Rousse Silk Weavers Quarter','Traboules (Secret Passageway) Tour'],
    evening:   ['Bouchon Lyonnais Dinner','Presqu\'île Night Walk','Rooftop Bar at Fourvière'],
    culture:   ['Musée Gadagne (City History)','Roman Theatre at Fourvière'],
    food:      ['Quenelles de Brochet','Andouillette Sausage (brave choice)','Tarte Praline for Dessert','Beaujolais Wine at a Cave']
  },
  marrakech: {
    morning:   ['Majorelle Garden (opens 8am)','Jemaa el-Fna Square at Dawn','Bahia Palace','Koutoubia Mosque Gardens'],
    afternoon: ['Souk Shopping (Copper, Leather, Spices)','Ben Youssef Madrasa','Mellah (Jewish Quarter) Walk','Tannery Viewing Terrace'],
    evening:   ['Jemaa el-Fna Night Food Stalls','Rooftop Dinner at Nomad','Hammam & Spa Evening','Djemaa el-Fna Storytellers After Dark'],
    culture:   ['Museum of Marrakech','Contemporary Art at MACAAL','Berber Museum in Majorelle Garden'],
    food:      ['Lamb Tagine at Cafe Clock','Mechoui Alley Slow-Roast Lamb','Pastilla at Riad Restaurant','Argan Oil Cooperative Visit']
  },
  fes: {
    morning:   ['Chouara Tannery (Morning Light is Best)','Al-Attarine Madrasa','Blue Gate (Bab Bou Jeloud)'],
    afternoon: ['Bou Inania Madrasa','Souk el-Henna','Mellah (Jewish Quarter)','Nejjarine Wood Museum'],
    evening:   ['Dinner in a Fès Riad','Rooftop Sunset over the Medina','Gnaoua Music at a Cultural Café'],
    culture:   ['Al-Qarawiyyin (World\'s Oldest University)','Borj Nord Weapons Museum','Dar Batha Museum'],
    food:      ['Bastilla (Pigeon Pie)','Harira Soup & Chebakia','Fresh Orange Juice in the Souk','Msemen Flatbread at Dawn']
  },
  chefchaouen: {
    morning:   ['Blue Streets at Sunrise (6am)','Ras El Maa Waterfall Walk','Spanish Mosque Hill Panorama'],
    afternoon: ['Medina Street Photography Walk','Local Craft Workshops (Weaving)','Day Hike in Rif Mountains'],
    evening:   ['Sunset from the Spanish Mosque','Rooftop Dinner with Medina Views','Live Gnaoua Music at Plaza Uta el-Hammam'],
    culture:   ['Kasbah Museum (History of the Blue City)','Traditional Berber Carpet Making Demo'],
    food:      ['Kefta Tagine at Tissemlal','Goat Cheese (Local Specialty)','Mint Tea Ceremony','Fresh Amlou (Almond Butter) Spread']
  },
  rome: {
    morning:   ['Colosseum & Roman Forum (book ahead!)','Vatican Museums & Sistine Chapel','Borghese Gallery (max 2 hrs, book months ahead)','Campo de\' Fiori Morning Market'],
    afternoon: ['Pantheon','Trevi Fountain','Piazza Navona','Trastevere Neighbourhood Wander'],
    evening:   ['Aperitivo Hour in Pigneto','Cacio e Pepe Dinner in Trastevere','Gelato at Giolitti','Nighttime Colosseum Walk'],
    culture:   ['Capitoline Museums','Baths of Caracalla','Appian Way Cycling Trip','Palazzo Doria Pamphilj (Hidden Gem)'],
    food:      ['Supplì at Supplì Roma','Artichoke alla Giudia in the Jewish Quarter','Carbonara Masterclass','Pizza al Taglio at Roscioli']
  },
  florence: {
    morning:   ['Uffizi Gallery (book weeks ahead)','Galleria dell\'Accademia & The David','Brunelleschi\'s Dome Climb (book ahead)','Oltrarno Morning Markets'],
    afternoon: ['Ponte Vecchio','Piazzale Michelangelo Views','Bargello Sculpture Museum','Boboli Gardens'],
    evening:   ['Aperitivo on the Arno','Bistecca Fiorentina at Buca Mario','Craft Beer & Lampredotto Sandwich','Nighttime Piazza della Repubblica'],
    culture:   ['Medici Chapels','Palazzo Pitti','San Miniato al Monte Church (Hidden Gem)'],
    food:      ['Schiacciata Bread at Pugi','Gelato at Carapina','Ribollita Tuscan Soup','Chianti Wine Tasting in Oltrarno']
  },
  venice: {
    morning:   ['St. Mark\'s Basilica (early, before crowds)','Rialto Market at 7am','Grand Canal Vaporetto Ride','Dorsoduro Quiet Walk'],
    afternoon: ['Peggy Guggenheim Collection','Accademia Gallery','Island of Murano (Glass Blowing)','Island of Burano (Coloured Houses)'],
    evening:   ['Cicchetti & Spritz Bacaro Hopping','Sunset from Punta della Dogana','Dinner in Cannaregio (locals\' Venice)','Gondola at Dusk (worth the splurge once)'],
    culture:   ['Doge\'s Palace','Scuola Grande di San Rocco (Tintoretto)','La Fenice Opera House Tour'],
    food:      ['Baccalà Mantecato on Toast','Sarde in Saor (Sweet & Sour Sardines)','Fritto Misto at a Bacaro','Tiramisu from its Birthplace (Le Beccherie)']
  },
  bangkok: {
    morning:   ['Grand Palace & Wat Phra Kaew (opens 8:30am)','Wat Pho Reclining Buddha','Morning Boat on Chao Phraya River','Or Tor Kor Market Breakfast'],
    afternoon: ['Chatuchak Weekend Market (Sat/Sun)','Jim Thompson House Museum','Lumpini Park Afternoon Walk','MBK Centre for Shopping'],
    evening:   ['Khao San Road at Night','Rooftop Bar at Vertigo (Banyan Tree)','Pad Thai at Thip Samai','Night Food Tour of Chinatown (Yaowarat)'],
    culture:   ['MOCA Museum of Contemporary Art','Dusit Palace & Throne Hall','Erawan Shrine & Spirit Houses','Golden Mount (Wat Saket)'],
    food:      ['Jay Fai Street Food (queue from 3pm)','Boat Noodles at Victory Monument','Mango Sticky Rice at Hom Doi','Bangkok Street Food Tour']
  },
  chiangmai: {
    morning:   ['Doi Suthep Temple (go at 7am for quiet)','Elephant Nature Park (full day)','Morning Alms-Giving Ceremony in Old City','Sunday Farmer\'s Market (Sundays)'],
    afternoon: ['Old City Temples Walk (Chedi Luang, Phra Singh)','Thai Cooking Class (includes market)','Nimman Road Café & Art Scene','Night Safari (Tuesdays & weekends)'],
    evening:   ['Sunday Night Market on Wualai Road','Khao Soi Dinner at Islam Restaurant','Muay Thai Boxing Show','Rooftop at 137 Pillars Sundowner'],
    culture:   ['Chiang Mai Arts & Cultural Centre','Hill Tribe Museum','Wat Umong Forest Temple','Ban Tawai Craft Village'],
    food:      ['Khao Soi (Northern Curry Noodles)','Sai Oua (Northern Sausage)','Mango Sticky Rice in Season','Street Roti with Banana & Nutella']
  },
  phuket: {
    morning:   ['Phang Nga Bay Boat Tour (all day)','Similan Islands Snorkelling (day trip Oct–May)','Kata Noi Beach Morning Swim','Phuket Town Old Town Heritage Walk'],
    afternoon: ['Big Buddha Viewpoint','Wat Chalong (Largest Temple)','Afternoon at Surin Beach','Karon Viewpoint Panorama'],
    evening:   ['Seafood Dinner at Kan Eang Pier','Bangla Road Night Entertainment','Patong Beach Sunset Walk','Phuket Town Night Market (Thursday)'],
    culture:   ['Thalang National Museum','Thai Hua Museum','Jui Tui Shrine (Chinese)','Chinpracha House Heritage Mansion'],
    food:      ['Roti at Kata Market','Miang Kham (Leaf Wraps) at Local Restaurant','Whole Crab in Yellow Curry','Fresh Coconut Everywhere']
  },
  rio: {
    morning:   ['Christ the Redeemer (go before 10am)','Sugarloaf Mountain Cable Car','Lapa Neighbourhood & Arches Walk','Santa Teresa Tram Ride'],
    afternoon: ['Copacabana Beach Afternoon','Ipanema Beach Sunset Spot','Tijuca National Park Waterfall Hike','Botanical Gardens'],
    evening:   ['Feijoada at Bar do Mineiro (Thursdays)','Samba Show at Lapa','Rooftop Caipirinha at Espírito Santa','Night Walk Along Copacabana'],
    culture:   ['MAR (Museum of Art Rio)','Carmen Miranda Museum','Escadaria Selarón (Tiled Steps)','Villa-Lobos Park'],
    food:      ['Pão de Queijo (Cheese Bread)','Açaí Bowl at the Beach','Churrasco at Fogo de Chão','Caipirinha Tasting']
  },
  saopaulo: {
    morning:   ['MASP Art Museum on Paulista (free Tuesdays)','Pinacoteca Art Museum','Mercadão Municipal (Central Market)','Ibirapuera Park Morning Run/Walk'],
    afternoon: ['Liberdade Japanese Quarter (Sundays for market)','Vila Madalena Street Art (Batman Alley)','Instituto Moreira Salles Photography Museum','Paulista Avenue Walk'],
    evening:   ['Sushi Dinner in Liberdade','Cocktail Bar in Vila Olímpia','Live Music at Jazz B','D.O.M. Restaurant (book months ahead)'],
    culture:   ['Museum of Portuguese Language','Museu Afro Brasil in Ibirapuera','Memorial da América Latina'],
    food:      ['Coxinha Street Snack','X-Tudo Brazilian Burger','Suco de Caju (Cashew Juice)','SP Coffee Culture (Cream Coffee)']
  },
  salvador: {
    morning:   ['Pelourinho UNESCO District Morning Walk','Nosso Senhor do Bonfim Church','Capoeira Practice at Forte Santo António'],
    afternoon: ['Mercado Modelo Craft Market','Solar do Unhão Museum of Modern Art','Barra Beach & Lighthouse Walk'],
    evening:   ['Acarajé from a Baiana Vendor','Terreiro de Jesus Square at Night','Live Forró or Samba Music','Sunset at the Farol da Barra'],
    culture:   ['Museu Afro-Brasileiro','Museu de Arte da Bahia','Candomblé Ceremony (ask at tourist office)'],
    food:      ['Moqueca de Peixe (Fish Stew)','Vatapá (Shrimp Paste Bread)','Quindim (Coconut Egg Custard)','Local Cachaça Tasting']
  }
};

// Time slots by budget
const budgetHotels = {
  budget:  { icon: '🛏', label: 'Budget Hotel / Hostel' },
  mid:     { icon: '🏨', label: 'Mid-Range Hotel' },
  luxury:  { icon: '✨', label: 'Luxury Hotel' }
};

document.getElementById('generateBtn').addEventListener('click', generateItinerary);

function generateItinerary() {
  const dest     = document.getElementById('destSelect').value;
  const days     = parseInt(document.getElementById('daysInput').value) || 5;
  const budget   = document.getElementById('budgetSelect').value;
  const style    = document.getElementById('styleSelect').value;
  const selected = [...document.querySelectorAll('.interest-btn.selected')]
                     .map(b => b.dataset.interest);

  if (!dest) {
    alert('Please choose a destination first!');
    return;
  }

  const tpl  = itineraryTemplates[dest];
  const city = citiesData[dest];
  if (!tpl || !city) return;

  // Build pool based on style
  let morningPool   = [...tpl.morning];
  let afternoonPool = [...tpl.afternoon];
  let eveningPool   = [...tpl.evening];
  if (style === 'culture' || selected.includes('art')) {
    morningPool = [...tpl.morning, ...(tpl.culture || [])];
  }
  if (style === 'food' || selected.includes('food')) {
    afternoonPool = [...tpl.afternoon, ...(tpl.food || [])];
    eveningPool   = [...tpl.evening, ...(tpl.food || [])];
  }

  const shuffle = arr => arr.sort(() => Math.random() - .5);
  shuffle(morningPool); shuffle(afternoonPool); shuffle(eveningPool);

  let html = '';
  for (let i = 0; i < Math.min(days, 14); i++) {
    const m = morningPool[i % morningPool.length];
    const a = afternoonPool[i % afternoonPool.length];
    const e = eveningPool[i % eveningPool.length];
    const hotel = budgetHotels[budget];
    const dayTitles = [
      'Arrival & First Impressions','Deep Dive into the Culture','Hidden Gems Day',
      'Food & Markets Exploration','History & Heritage','Off the Beaten Path',
      'Relaxed Morning, Lively Evening','Nature & Outdoor Day','Local Like a Local',
      'Photography & Art Day','Adventure Day','Slow Travel Day','Grand Finale Favourites','Farewell Morning'
    ];

    html += `
      <div class="day-card">
        <div class="day-header">
          <div class="day-number">${i + 1}</div>
          <div>
            <div class="day-title">Day ${i + 1}: ${dayTitles[i] || 'Explore'}</div>
          </div>
        </div>
        <div class="day-activities">
          <div class="activity">
            <span class="activity-time">Morning</span>
            <div class="activity-info">
              <h5>${m}</h5>
              <p>Start your day fresh and beat the crowds.</p>
            </div>
          </div>
          <div class="activity">
            <span class="activity-time">Afternoon</span>
            <div class="activity-info">
              <h5>${a}</h5>
              <p>The heart of your day — explore and enjoy.</p>
            </div>
          </div>
          <div class="activity">
            <span class="activity-time">Evening</span>
            <div class="activity-info">
              <h5>${e}</h5>
              <p>Wind down with great food and atmosphere.</p>
            </div>
          </div>
          <div class="activity">
            <span class="activity-time">Stay</span>
            <div class="activity-info">
              <h5>${hotel.icon} ${hotel.label}</h5>
              <p>Check ${city.name}'s hotels tab for recommendations.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Summary chips
  document.getElementById('itineraryTitle').textContent = `Your ${city.name} Itinerary`;
  document.getElementById('itinerarySummary').innerHTML = `
    <span class="summary-chip">📅 ${days} Day${days > 1 ? 's' : ''}</span>
    <span class="summary-chip">💰 ${budget.charAt(0).toUpperCase() + budget.slice(1)}</span>
    <span class="summary-chip">🌍 ${city.name}, ${city.country}</span>
  `;

  document.getElementById('itineraryDays').innerHTML = html;

  // City guide button
  document.getElementById('openCityBtnText').textContent = `Open ${city.name} City Guide`;
  document.getElementById('openCityBtn').onclick = () => openCityModal(dest);

  const output = document.getElementById('itineraryOutput');
  output.classList.add('show');
  setTimeout(() => output.scrollIntoView({ behavior:'smooth', block:'start' }), 100);
}

// ──────────────────────────────────────────────────────────────
// NEWSLETTER
// ──────────────────────────────────────────────────────────────
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email || !email.includes('@')) {
    alert('Please enter a valid email address.');
    return;
  }
  alert(`✈ Thanks! "${email}" has been subscribed.\nLook out for your first travel inspiration email soon!`);
  document.getElementById('newsletterEmail').value = '';
}

// ──────────────────────────────────────────────────────────────
// FILTER BUTTON STYLES (inject once)
// ──────────────────────────────────────────────────────────────
const filterStyle = document.createElement('style');
filterStyle.textContent = `
  .filter-bar {
    display: flex; gap: 10px; justify-content: center;
    flex-wrap: wrap; margin-bottom: 40px;
  }
  .filter-btn {
    padding: 8px 20px;
    border: 2px solid var(--light-muted);
    border-radius: 99px;
    font-size: 13px; font-weight: 600;
    cursor: pointer; background: white; color: var(--deep);
    font-family: 'DM Sans', sans-serif;
    transition: all var(--transition);
  }
  .filter-btn:hover { border-color: var(--clay); color: var(--clay); }
  .filter-btn.active { background: var(--clay); border-color: var(--clay); color: white; }
`;
document.head.appendChild(filterStyle);