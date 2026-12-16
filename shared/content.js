// Single source of website content. The React app reads this file directly:
// edit text, projects, blogs or testimonials here and rebuild. (MongoDB stores only enquiries.)
//
// Anything marked PLACEHOLDER is draft content for the client to approve or replace.
// Images are Unsplash stock photos until Meda's own photography is available.

const img = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const I = {
  towerBlue: 'photo-1545324418-cc1a3fa10c00',
  villaTree: 'photo-1600585154340-be6161a56a0c',
  livingBright: 'photo-1600607687939-ce8a6c25118c',
  villaPool: 'photo-1512917774080-9991f1c4c750',
  villaDusk: 'photo-1600596542815-ffad4c1539a9',
  livingWarm: 'photo-1502672260266-1c1ef2d93688',
  blueprint: 'photo-1503387762-592deb58ef4e',
  glassTower: 'photo-1486406146926-c627a92ad1ab',
  balconies: 'photo-1460317442991-0ec209397118',
  kitchen: 'photo-1600566753190-17f0baa2a6c3',
  livingPlants: 'photo-1600210492486-724fe5c67fb0',
  brickBlock: 'photo-1574362848149-11496d93a7c7',
  bridge: 'photo-1513828583688-c52646db42da',
  cityNight: 'photo-1596176530529-78163a4f7af2',
  pool: 'photo-1576013551627-0cc20b96c2a7',
  gym: 'photo-1534438327276-14e5300c3a48',
  site: 'photo-1541888946425-d81bb19240f5',
  crane: 'photo-1504307651254-35680f356dfd',
  meeting: 'photo-1551836022-d5d88e9218df',
  bedroom: 'photo-1616594039964-ae9021a400a0',
  lounge: 'photo-1618221195710-dd6b41faaea6',
  garden: 'photo-1585320806297-9794b3e4eeae',
  kids: 'photo-1575783970733-1aaedde1db74',
  jogging: 'photo-1571019613454-1cb2f99b2d8b',
  clubhouse: 'photo-1566073771259-6a8506099945',
  facade: 'photo-1487958449943-2429e8be8625',
};

export const site = {
  name: 'Meda Constructions',
  brandLine: 'We Build Your Dreams',
  footerAbout:
    'Meda Constructions is a trusted real estate developer in Bangalore, specializing in luxury residential properties that offer unmatched quality and modern designs. Offering a range of apartments in Bangalore, we ensure each project is built to the highest standards, with well-connected social infrastructure and connectivity.',
  tagline: 'Delivering excellence in every home we build.',
  // PLACEHOLDER contact details
  address: 'Corporate Office, Bengaluru, Karnataka, India',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM',
  phones: { office: '+91 00000 00000', sales: '+91 00000 00000' },
  emails: { sales: 'sales@yourdomain.com', info: 'info@yourdomain.com', careers: 'careers@yourdomain.com' },
  social: { facebook: '#', instagram: '#', linkedin: '#', youtube: '#' },
  mapQuery: 'Bengaluru, Karnataka',
};

export const images = {
  heroSlides: [
    { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=80', caption: 'Expansive living, thoughtfully designed' },
    { src: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=2400&q=80', caption: 'Landmark addresses in Bengaluru' },
    { src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=2400&q=80', caption: 'Homes designed for life' },
  ],
  // Homepage hero panels. PLACEHOLDER: high-res Unsplash stock until Meda supplies
  // high-resolution photography (the renders in /images are only 512px wide, too small here).
  heroPanels: [
    { src: img(I.towerBlue, 1400), label: 'Residences', caption: 'Homes designed for life' },
    { src: img(I.balconies, 1400), label: 'Living', caption: 'Light-filled, open living' },
    { src: img(I.clubhouse, 1400), label: 'Amenities', caption: 'Spaces to gather and unwind' },
  ],
  about: img(I.villaTree),
  aboutAlt: img(I.livingBright, 900),
  signature: '/images/east-winds-wide.jpg',
  legacyMain: img(I.villaPool),
  quality: img(I.kitchen, 1000),
  modern: img(I.livingWarm, 1000),
  careers: img(I.blueprint, 2000),
  contact: img(I.glassTower, 2000),
  process: img(I.site, 1400),
  founderBg: img(I.facade, 2000),
};

export const marquee = ['Residential', 'Commercial', 'Infrastructure', '39+ Years of Legacy', '50+ Lakh Sq Ft Delivered', 'Bengaluru'];

export const stats = [
  { value: 3, suffix: '+', label: 'Ongoing Projects' },
  { value: 10, suffix: '', label: 'Completed Projects' },
  { value: 39, suffix: '+', label: 'Years of Legacy' },
  { value: 50, suffix: '+', label: 'Lakh Sq Ft Delivered' },
];

export const about = {
  title: 'Delivering excellence in every home we build.',
  statement:
    'At Meda Constructions, we are dedicated to building exceptional residential spaces in Bangalore. Our projects are strategically located, offering residents both convenience and a superior lifestyle.',
  body:
    'At Meda Constructions, we are dedicated to building exceptional residential spaces in Bangalore. Our projects are strategically located, offering residents both convenience and a superior lifestyle. With a focus on quality and timely delivery, we have earned the trust of homeowners seeking modern urban living.',
  pillars: [
    { icon: 'MapPin', title: 'Prime Locations', text: 'Strategically located projects that bring convenience to everyday life.' },
    { icon: 'ShieldCheck', title: 'Uncompromising Quality', text: 'Exceptional residential spaces, built with care at every stage.' },
    { icon: 'Clock', title: 'Timely Delivery', text: 'A track record that has earned the trust of Bengaluru homeowners.' },
  ],
  // PLACEHOLDER mission / vision
  mission:
    'To create homes of lasting quality that blend thoughtful design, honest construction and timely delivery, so every family that chooses Meda feels proud to call it home.',
  vision:
    'To be Bengaluru’s most trusted developer, known for communities that stand the test of time and for relationships built on transparency.',
};

// About page (from the client's About Us design)
export const aboutPage = {
  overview: {
    title: 'MEDA Constructions',
    image: img(I.lounge, 1400),
  },
  philosophy: {
    eyebrow: 'Our Philosophy',
    title: 'Continuous Contribution of Excellent Establishment',
    text: 'Our dynamic is unconstrained service, backed by a highly technical team with the fullest experience in advanced technology and implementation.',
  },
  sustainability: {
    eyebrow: 'Sustainability',
    title: 'Committed to Sustainability, Building a Greener Tomorrow',
    text: 'At Meda Constructions, we believe in creating homes that not only provide comfort and luxury but also respect the environment. We integrate sustainable practices into every aspect of our projects, from energy-efficient designs to using eco-friendly materials. Our goal is to reduce our carbon footprint and build a greener future for the communities we serve.',
    image: img(I.bedroom, 1400),
    // PLACEHOLDER practices
    points: [
      { icon: 'Sun', title: 'Energy-efficient design', text: 'Orientation, daylighting and LED common areas that cut energy use.' },
      { icon: 'Droplets', title: 'Water conservation', text: 'Rainwater harvesting, STP-treated water reuse and low-flow fixtures.' },
      { icon: 'Recycle', title: 'Eco-friendly materials', text: 'Responsibly sourced materials and reduced construction waste.' },
      { icon: 'Trees', title: 'Green open spaces', text: 'Landscaped gardens and native planting across every community.' },
    ],
  },
};

export const legacy = {
  body:
    'At Meda Constructions, our legacy is built on a foundation of trust, excellence, and a commitment to creating quality living spaces. Over the years, we have consistently delivered residential projects that combine modern design with practicality. We pride ourselves on understanding the evolving needs of urban living, and our homes are a seamless blend of style and function, designed for comfort and convenience. Our dedication to timely delivery and customer satisfaction has made us one of Bangalore’s most trusted construction developers.',
  pillars: [
    { title: 'Built on Trust', kicker: 'Legacy of Trust', text: 'A strong foundation of trust, transparency and commitment built over the years.' },
    { title: 'Quality Living', kicker: 'Designed for Life', text: 'Thoughtfully designed homes that blend modern aesthetics with everyday practicality.' },
    { title: 'Modern & Practical', kicker: 'Smart Living', text: 'Spaces created to meet the evolving needs of contemporary urban living.' },
  ],
};

export const founder = {
  name: 'Meda Raghunatha Reddy',
  role: 'Founder',
  title: 'Building a Future of Strength and Innovation',
  message:
    'At Meda, we don’t just build structures, we shape the future. Over the years, we have been at the forefront of the construction and infrastructure industry, creating projects that connect communities and drive progress. From resilient bridges to expansive highways, our work is driven by a commitment to innovation, quality and sustainability. Every project we undertake reflects our dedication to safety, efficiency and environmental responsibility. With a skilled team of professionals, we navigate complex challenges, earning the trust of clients and communities. At Meda, our vision goes beyond construction: we are dedicated to creating lasting legacies and building a stronger and better tomorrow.',
};

// PLACEHOLDER values copy
export const values = [
  { icon: 'ShieldCheck', title: 'Uncompromising Quality', text: 'Premium materials, tested structural systems and multi-stage quality audits on every floor we build.' },
  { icon: 'Clock', title: 'Timely Delivery', text: 'Realistic schedules, disciplined execution and a track record of handing over homes on time.' },
  { icon: 'Handshake', title: 'Complete Transparency', text: 'Clear titles, approved plans and honest pricing, with no hidden charges and no surprises.' },
  { icon: 'MapPin', title: 'Prime Locations', text: 'Well-connected neighbourhoods close to work, schools, healthcare and everyday conveniences.' },
  { icon: 'Leaf', title: 'Sustainable Thinking', text: 'Rainwater harvesting, efficient lighting and generous open spaces designed into every community.' },
  { icon: 'HeartHandshake', title: 'Customer First', text: 'A dedicated relationship team that stays with you from the first site visit to long after handover.' },
];

// PLACEHOLDER milestones: confirm years and facts with the client
export const milestones = [
  { year: '1987', title: 'The Foundation', text: 'Meda begins its journey in construction, built on engineering discipline and integrity.' },
  { year: '1990s', title: 'Building Infrastructure', text: 'Roads, bridges and civic works that connect communities across Karnataka.' },
  { year: '2000s', title: 'Homes for Bengaluru', text: 'The first residential communities, setting a benchmark for quality and delivery.' },
  { year: '2010s', title: 'A Growing Footprint', text: 'Ten completed projects and over 50 lakh sq ft delivered to thousands of families.' },
  { year: 'Today', title: 'Meda East Winds', text: 'Our newest address: expansive 2 & 3 BHK homes, thoughtfully designed for modern living.' },
];

// PLACEHOLDER process copy
export const process = [
  { icon: 'Map', title: 'Land & Location', text: 'We select land for connectivity, clear titles and long-term value, the foundation of every great address.' },
  { icon: 'PenTool', title: 'Design & Planning', text: 'Architects plan efficient, Vastu-aware layouts with natural light, ventilation and privacy.' },
  { icon: 'FileCheck', title: 'Approvals', text: 'Every project is fully approved and RERA registered before a single home is sold.' },
  { icon: 'HardHat', title: 'Construction', text: 'Experienced engineers and trusted partners build with tested materials and modern methods.' },
  { icon: 'ClipboardCheck', title: 'Quality Audits', text: 'Multi-stage inspections on structure, finishes and services before anything is signed off.' },
  { icon: 'KeyRound', title: 'Handover & Beyond', text: 'A smooth handover with documentation support, and a team that stays with you after move-in.' },
];

export const lifestyle = [
  { title: 'Resort-style Pool', text: 'A temperature-friendly pool with a sun deck and kids’ splash zone.', image: img(I.pool, 1400) },
  { title: 'Fitness Studio', text: 'A fully equipped gym with cardio, strength and yoga areas.', image: img(I.gym, 1400) },
  { title: 'The Clubhouse', text: 'Lounge, party hall, indoor games and a space to host friends.', image: img(I.clubhouse, 1400) },
  { title: 'Landscaped Gardens', text: 'Podium gardens, seating courts and shaded walking paths.', image: img(I.garden, 1400) },
  { title: 'Children’s Play', text: 'Safe, soft-surfaced play zones designed for every age.', image: img(I.kids, 1400) },
  { title: 'Jogging Track', text: 'A dedicated track looping through green open spaces.', image: img(I.jogging, 1400) },
];

export const amenities = [
  { icon: 'Building2', label: 'Clubhouse' },
  { icon: 'Waves', label: 'Swimming Pool' },
  { icon: 'Dumbbell', label: 'Gymnasium' },
  { icon: 'Trees', label: 'Landscaped Gardens' },
  { icon: 'Baby', label: 'Kids’ Play Area' },
  { icon: 'Footprints', label: 'Jogging Track' },
  { icon: 'Gamepad2', label: 'Indoor Games' },
  { icon: 'Users', label: 'Multipurpose Hall' },
  { icon: 'Shield', label: '24/7 Security' },
  { icon: 'Zap', label: 'Power Backup' },
  { icon: 'PlugZap', label: 'EV Charging' },
  { icon: 'Droplets', label: 'Rainwater Harvesting' },
];

export const projects = [
  {
    slug: 'meda-east-winds',
    name: 'Meda East Winds',
    tagline: 'Designed with families in mind.',
    category: 'Residential',
    status: 'Ongoing',
    location: 'Kadubeesanahalli, Bengaluru',
    address: 'Panathur Main Road, Kadubeesanahalli, Bengaluru',
    visitHours: 'Open Daily: 9:30 AM – 6:30 PM',
    visitNote: 'Complimentary Valet & EV Charging Available',
    typology: '2, 3, 3.5 & 4.5 BHK Apartments',
    area: '1380 – 2463 sq ft',
    builtUp: '3,61,548 sq ft',
    startingPrice: '₹1.50 Cr*',
    offer: 'Pay 50% Now | Balance Closer to Handover',
    featured: true,
    image: '/images/east-winds-tower.jpg',
    hero: '/images/east-winds-wide.jpg',
    offerBanner: '/images/east-winds-offer.jpg',
    locationMap: '/images/east-winds-location-map.jpg',
    masterPlan: '/images/east-winds-master-plan.jpg',
    planNote: 'Approved BBMP & BDA Master Blueprint • East & West Wing Configurations',
    gallery: [
      '/images/ew-arrival.jpg',
      '/images/ew-clubhouse.jpg',
      '/images/ew-sports-court.jpg',
      '/images/ew-towers-lake.jpg',
      '/images/ew-tower-facade.jpg',
      '/images/ew-three-towers.jpg',
    ],
    summary:
      'Meda East Winds is the perfect place to build your family’s future. With secure surroundings, vibrant green spaces, and activities for all ages, our homes at Kadubeesanahalli provide everything you need to create lasting memories.',
    intro: {
      eyebrow: 'Architectural Intent',
      title: 'Designed with Families in Mind',
    },
    keyStats: [
      { value: 75, suffix: '%', label: 'Open Spaces', text: 'Expansive greenery for a refreshing lifestyle.' },
      { value: 65, suffix: '%', label: 'Green-Facing Units', text: 'Wake up to serene, natural views every morning.' },
      { value: 40, suffix: '+', label: 'Amenities', text: 'Luxury and convenience at your fingertips.' },
      { value: 22000, suffix: '', label: 'Sq. Ft. Clubhouse', text: 'A hub of premium leisure, wellness, and recreation.' },
    ],
    lifestyleText:
      'Experience the perfect balance of style and functionality at Meda East Winds. With thoughtfully designed 2 & 3 Bed luxury residences, enjoy breezy, well lit spaces that invite natural harmony. Crafted to elevate your lifestyle, these homes offer premium interiors, seamless layouts, and tranquil environments perfect for those who value both aesthetics and practicality. Every moment here is designed to feel extraordinary.',
    configurations: [
      { type: '2 BHK', note: 'Optimal Urban Sanctuary', size: '1380 Sq.Ft. onwards', price: '₹1.50 Cr*' },
      { type: '3 BHK', note: 'Generous Family Living', size: '1770 Sq.Ft. onwards', price: '₹1.90 Cr*' },
      { type: '3.5 BHK', note: 'With Private Study / Staff Suite', size: '1883 Sq.Ft. onwards', price: 'On Request' },
      { type: '4.5 BHK', note: 'Signature Grand Penthouse', size: '2463 Sq.Ft.', price: 'On Request' },
    ],
    // Recreational zone is from the client's design; the other zones are PLACEHOLDER lists.
    amenityZones: [
      { zone: 'Recreational Zone', items: [
        { icon: 'Trophy', label: 'Cricket Pitch' }, { icon: 'Volleyball', label: 'Half Basketball Court' },
        { icon: 'Disc', label: 'Table Tennis' }, { icon: 'Target', label: 'Pickleball Court' },
        { icon: 'Footprints', label: 'Skating Rink' }, { icon: 'Baby', label: 'Children’s Play Area' },
        { icon: 'Gamepad2', label: 'Gaming Zone' }, { icon: 'Feather', label: 'Badminton Court' },
      ] },
      { zone: 'Green Zone', items: [
        { icon: 'Trees', label: 'Landscaped Gardens' }, { icon: 'Flower2', label: 'Flower Garden' },
        { icon: 'Footprints', label: 'Jogging Track' }, { icon: 'Sprout', label: 'Herb Garden' },
        { icon: 'Armchair', label: 'Seating Alcoves' }, { icon: 'Sun', label: 'Sun Deck' },
        { icon: 'Leaf', label: 'Reflexology Path' }, { icon: 'Droplets', label: 'Water Features' },
      ] },
      { zone: 'Leisure Zone', items: [
        { icon: 'Waves', label: 'Swimming Pool' }, { icon: 'Bath', label: 'Kids’ Pool' },
        { icon: 'Sparkles', label: 'Spa & Sauna' }, { icon: 'BookOpen', label: 'Library' },
        { icon: 'Film', label: 'Mini Theatre' }, { icon: 'Coffee', label: 'Café Lounge' },
        { icon: 'Sofa', label: 'Residents’ Lounge' }, { icon: 'Music', label: 'Music Room' },
      ] },
      { zone: 'Active Zone', items: [
        { icon: 'Dumbbell', label: 'Gymnasium' }, { icon: 'HeartPulse', label: 'Yoga & Aerobics' },
        { icon: 'Bike', label: 'Cycling Track' }, { icon: 'Activity', label: 'Outdoor Fitness' },
        { icon: 'Trophy', label: 'Squash Court' }, { icon: 'Target', label: 'Tennis Court' },
        { icon: 'Footprints', label: 'Running Track' }, { icon: 'Medal', label: 'Multi-sport Turf' },
      ] },
      { zone: 'Social Zone', items: [
        { icon: 'Users', label: 'Banquet Hall' }, { icon: 'PartyPopper', label: 'Party Lawn' },
        { icon: 'Flame', label: 'BBQ Deck' }, { icon: 'Laptop', label: 'Co-working Space' },
        { icon: 'Building2', label: '22,000 Sq. Ft. Clubhouse' }, { icon: 'Sofa', label: 'Senior Citizens’ Court' },
        { icon: 'Store', label: 'Convenience Store' }, { icon: 'PlugZap', label: 'EV Charging' },
      ] },
    ],
    facts: [
      { label: 'Typology', value: '2, 3, 3.5 & 4.5 BHK' },
      { label: 'Sizes', value: '1380 – 2463 sq ft' },
      { label: 'Built-up Area', value: '3,61,548 sq ft' },
      { label: 'Location', value: 'Kadubeesanahalli, Bengaluru' },
      { label: 'Approvals', value: 'BBMP & BDA' },
      { label: 'RERA No.', value: 'PRM/KA/RERA/XXXX' }, // PLACEHOLDER
    ],
    highlights: [
      'Prime Bangalore East corridor on Panathur Main Road',
      '75% open spaces and 65% green-facing units',
      '22,000 sq ft clubhouse with 40+ amenities',
      'Approved BBMP & BDA master plan, East & West wings',
    ],
    // PLACEHOLDER specifications
    specifications: [
      { title: 'Structure', items: ['RCC framed structure designed for seismic zone II', 'Solid concrete block masonry'] },
      { title: 'Flooring', items: ['Vitrified tiles in living, dining and bedrooms', 'Anti-skid tiles in balconies and bathrooms'] },
      { title: 'Kitchen', items: ['Granite counter with stainless steel sink', 'Provision for water purifier and exhaust'] },
      { title: 'Doors & Windows', items: ['Teak-frame main door with designer shutter', 'UPVC windows with mosquito mesh'] },
      { title: 'Electrical', items: ['Concealed copper wiring with modular switches', 'Provision for AC in all bedrooms'] },
      { title: 'Bathrooms', items: ['Premium CP fittings and sanitaryware', 'Hot and cold water mixer in showers'] },
    ],
    // PLACEHOLDER distances: confirm with the client
    connectivity: [
      { icon: 'Briefcase', place: 'Outer Ring Road Tech Parks', time: '10 mins' },
      { icon: 'Briefcase', place: 'Whitefield / ITPL', time: '20 mins' },
      { icon: 'GraduationCap', place: 'International Schools', time: '5 mins' },
      { icon: 'Hospital', place: 'Multi-speciality Hospitals', time: '10 mins' },
      { icon: 'ShoppingBag', place: 'Malls & Retail', time: '12 mins' },
      { icon: 'Plane', place: 'Kempegowda Airport', time: '60 mins' },
    ],
    metro: [
      { icon: 'TrainFront', place: 'Kadubeesanahalli Metro (Blue Line)', time: '5 mins' },
      { icon: 'TrainFront', place: 'Marathahalli Metro', time: '12 mins' },
      { icon: 'TrainFront', place: 'Whitefield Metro (Purple Line)', time: '25 mins' },
    ],
  },
  // From the client's Projects page.
  {
    slug: 'meda-heights',
    name: 'Meda Heights',
    tagline: 'Rising above the ordinary.',
    category: 'Residential',
    status: 'Ongoing',
    location: 'Kadapa, Andhra Pradesh',
    typology: 'Apartments',
    area: '4,32,293 sq ft',
    builtUp: '4,32,293 sq ft',
    startingPrice: 'On Request',
    featured: true,
    image: '/images/meda-heights.jpg',
    gallery: ['/images/meda-heights.jpg', img(I.livingWarm), img(I.bedroom)],
    summary: 'A landmark residential tower in Kadapa, bringing Meda’s quality and design to Andhra Pradesh.',
    configurations: [],
    highlights: ['High-rise living with open views', 'Clubhouse and landscaped podium', 'Gated community with 24/7 security'],
  },
  {
    slug: 'mrkr-mera-homes-phase-1',
    name: 'MRKR Mera Homes Phase 1',
    tagline: 'A community, delivered.',
    category: 'Residential',
    status: 'Completed',
    location: 'Whitefield, Bangalore',
    typology: 'Apartments',
    area: '4,88,774 sq ft',
    builtUp: '4,88,774 sq ft',
    startingPrice: 'Sold Out',
    featured: true,
    image: '/images/mrkr-mera-homes.jpg',
    gallery: ['/images/mrkr-mera-homes.jpg', img(I.livingPlants), img(I.kitchen)],
    summary: 'A completed residential community in Whitefield, one of Bengaluru’s most sought-after neighbourhoods.',
    configurations: [],
    highlights: ['Delivered and occupied', 'Close to Whitefield’s IT parks', 'Clubhouse and children’s play area'],
  },
  // PLACEHOLDER: no commercial or infrastructure projects were supplied yet
  {
    slug: 'meda-business-park',
    name: 'Meda Business Park',
    tagline: 'Workspaces built for growth.',
    category: 'Commercial',
    status: 'Ongoing',
    location: 'Bengaluru',
    typology: 'Grade A Office Spaces',
    area: 'Flexible floor plates',
    startingPrice: 'On Request',
    featured: false,
    image: img(I.glassTower),
    gallery: [img(I.glassTower), img(I.meeting)],
    summary: 'Contemporary commercial spaces designed for modern businesses, with efficient floor plates and ample parking.',
    configurations: [{ type: 'Office', size: 'Flexible', price: 'On Request' }],
    highlights: ['Ample parking', 'High-speed elevators', '100% power backup'],
  },
  {
    slug: 'urban-road-corridor',
    name: 'Urban Road Corridor',
    tagline: 'Connecting communities.',
    category: 'Infrastructure',
    status: 'Completed',
    location: 'Karnataka',
    typology: 'Roads & Bridges',
    area: '—',
    startingPrice: '—',
    featured: false,
    image: img(I.bridge),
    gallery: [img(I.bridge), img(I.crane)],
    summary: 'Infrastructure work connecting communities and driving regional growth.',
    configurations: [],
    highlights: ['Delivered to government specifications', 'Focus on safety and durability'],
  },
];

export const testimonials = [
  {
    name: 'Arun Kumar',
    role: 'Homeowner, Bengaluru',
    quote:
      'Buying our first home with Meda Constructions was a very positive experience. The team explained every stage clearly and was always available whenever we needed assistance. We are especially happy with the spacious layout, excellent ventilation and overall finishing of our apartment.',
  },
  // PLACEHOLDER testimonials
  { name: 'Priya Ramesh', role: 'Homeowner, Bengaluru', quote: 'From the site visit to the handover, everything was transparent and on schedule. The quality of construction speaks for itself, and our family felt at home from day one.' },
  { name: 'Sandeep Rao', role: 'Homeowner, Bengaluru', quote: 'What stood out was the attention to detail. Well-planned spaces, good light and a team that genuinely cares about its customers even after the sale.' },
  { name: 'Lakshmi Narayan', role: 'Homeowner, Bengaluru', quote: 'We compared many builders before choosing Meda. Their reputation for timely delivery was the deciding factor, and they kept every promise.' },
  { name: 'Rahul & Meera', role: 'Homeowners, Bengaluru', quote: 'The clubhouse, the gardens, the neighbours: it is a real community. Our children love it and so do we.' },
];

// PLACEHOLDER FAQs
export const faqs = [
  { q: 'Are Meda projects RERA registered?', a: 'Yes. Every Meda project is registered with Karnataka RERA before sales begin. The registration number is shared on each project page and in all brochures.' },
  { q: 'Which banks offer home loans for Meda projects?', a: 'Our projects are approved by leading banks and housing finance companies. Our team will help you with documentation and connect you with the right lender.' },
  { q: 'Can I visit the site and the show apartment?', a: 'Absolutely. Site visits are available all days of the week. Book a slot through the enquiry form and our team will arrange a guided visit.' },
  { q: 'What is the payment schedule?', a: 'Payments are linked to construction milestones. A detailed schedule is shared with the cost sheet for each apartment.' },
  { q: 'What does the price include?', a: 'The quoted price includes the apartment and car park. Registration, stamp duty, GST and maintenance deposits are additional and shown clearly in the cost sheet.' },
  { q: 'What support do I get after handover?', a: 'Our customer care team assists with registration, utility connections and any service requests during the defect-liability period and beyond.' },
];

// PLACEHOLDER openings
export const careers = {
  intro:
    'Join our dynamic team and contribute to groundbreaking projects that shape communities and create lasting impacts. At Meda, you will work alongside experienced professionals on projects that matter.',
  perks: [
    { icon: 'TrendingUp', title: 'Growth', text: 'Clear career paths and the chance to take on responsibility early.' },
    { icon: 'GraduationCap', title: 'Learning', text: 'On-site training, certifications and mentoring from industry veterans.' },
    { icon: 'HeartPulse', title: 'Wellbeing', text: 'Health cover for you and your family, and a supportive culture.' },
    { icon: 'Award', title: 'Recognition', text: 'Performance rewards that celebrate quality work and ownership.' },
  ],
  openings: [
    { role: 'Site Engineer (Civil)', dept: 'Projects', location: 'Bengaluru', type: 'Full-time', exp: '2 – 5 years', text: 'Supervise day-to-day site execution, quality and safety, and coordinate with contractors to keep work on schedule.' },
    { role: 'Project Manager', dept: 'Projects', location: 'Bengaluru', type: 'Full-time', exp: '10+ years', text: 'Lead residential projects end-to-end: planning, budgets, vendor management and delivery.' },
    { role: 'Architect', dept: 'Design', location: 'Bengaluru', type: 'Full-time', exp: '3 – 6 years', text: 'Develop layouts, working drawings and design details for residential communities.' },
    { role: 'Quantity Surveyor', dept: 'Contracts', location: 'Bengaluru', type: 'Full-time', exp: '4 – 8 years', text: 'Prepare estimates, BOQs and bills, and track costs across project stages.' },
    { role: 'Sales Manager', dept: 'Sales', location: 'Bengaluru', type: 'Full-time', exp: '5+ years', text: 'Guide home buyers through their journey and build lasting customer relationships.' },
    { role: 'CRM Executive', dept: 'Customer Relations', location: 'Bengaluru', type: 'Full-time', exp: '1 – 3 years', text: 'Be the point of contact for customers from booking to handover.' },
  ],
};

export const blogs = [
  {
    slug: 'choosing-the-perfect-apartment-complex',
    title: 'Choosing the Perfect Apartment Complex to Match Your Lifestyle',
    category: 'Buying Guide',
    date: '2025-01-23',
    readTime: '6 min read',
    image: img(I.balconies, 1200),
    excerpt: 'Location, amenities, layouts and the builder’s track record: a practical guide to choosing the community that fits the way you live.',
    body: [
      'An apartment is more than four walls. The right complex shapes your daily routine, your commute and the community your family grows up in.',
      { h: 'Start with location' },
      'Proximity to work, schools and healthcare saves hours every week. Look at upcoming infrastructure too: metro lines and road projects can transform a neighbourhood within a few years.',
      { h: 'Study the layout' },
      'Efficient floor plans with minimal wasted corridor space, good cross-ventilation and natural light make a home feel larger than its carpet area.',
      { h: 'Look at the developer' },
      'A builder’s history of timely delivery and quality finishing is the best predictor of what you will receive. Visit completed projects and talk to residents.',
    ],
  },
  {
    slug: 'why-bengaluru-remains-a-home-buyers-favourite',
    title: 'Why Bengaluru Remains a Home Buyer’s Favourite',
    category: 'Market',
    date: '2026-09-25',
    readTime: '5 min read',
    image: img(I.cityNight, 1200),
    excerpt: 'Strong employment, pleasant weather and expanding infrastructure continue to make Bengaluru one of India’s most resilient housing markets.',
    body: [
      'Bengaluru’s growth story is anchored by its technology economy, which continues to attract talent from across the country.',
      { h: 'Infrastructure is opening new corridors' },
      'Expanding metro connectivity and peripheral ring roads are opening up new residential corridors, offering buyers more choice at different price points.',
      { h: 'A market for end users' },
      'For end users and investors alike, well-located projects from trusted developers remain a sound long-term decision.',
    ],
  },
  {
    slug: 'designing-homes-for-modern-urban-living',
    title: 'Designing Homes for Modern Urban Living',
    category: 'Design',
    date: '2026-09-25',
    readTime: '4 min read',
    image: img(I.livingPlants, 1200),
    excerpt: 'Flexible rooms, work-from-home corners and wellness-led amenities: how residential design is evolving with the way we live.',
    body: [
      'The way families use their homes has changed. A spare room is now often a study, a gym or a guest room, sometimes all three.',
      { h: 'Rooms that adapt' },
      'We design layouts that adapt: flexible rooms, generous balconies and storage that keeps everyday clutter out of sight.',
      { h: 'Amenities that build community' },
      'Landscaped open spaces, walking tracks and clubhouses encourage a healthier, more connected community.',
    ],
  },
  // PLACEHOLDER extra articles
  {
    slug: 'home-loan-checklist-for-first-time-buyers',
    title: 'The Home Loan Checklist Every First-time Buyer Needs',
    category: 'Finance',
    date: '2026-08-12',
    readTime: '7 min read',
    image: img(I.meeting, 1200),
    excerpt: 'Documents, eligibility, interest types and hidden costs: everything to sort out before you apply for a home loan.',
    body: [
      'A home loan is likely the largest financial commitment you will make. Preparing well can save you lakhs over its tenure.',
      { h: 'Check your eligibility' },
      'Lenders look at income, existing EMIs, credit score and age. Aim to keep total EMIs under 40–50% of your monthly income.',
      { h: 'Keep documents ready' },
      'Identity and address proofs, salary slips or ITRs, bank statements and property documents from the developer speed up approval.',
      { h: 'Budget for the extras' },
      'Stamp duty, registration, processing fees and interiors add up. Plan for them alongside your down payment.',
    ],
  },
  {
    slug: 'what-rera-means-for-home-buyers',
    title: 'What RERA Means for You as a Home Buyer',
    category: 'Buying Guide',
    date: '2026-07-02',
    readTime: '5 min read',
    image: img(I.blueprint, 1200),
    excerpt: 'How the Real Estate Regulation Act protects buyers, and what to check on the RERA website before you book.',
    body: [
      'RERA brought transparency and accountability to Indian real estate. For buyers, it is a powerful safeguard.',
      { h: 'Registration is mandatory' },
      'Projects above a threshold size must be registered before they are advertised or sold. Always ask for the RERA number.',
      { h: 'What you can verify' },
      'The RERA portal lists approvals, timelines, carpet areas and the developer’s past projects, so you can check before you commit.',
    ],
  },
  {
    slug: 'vastu-and-natural-light-in-apartment-design',
    title: 'Vastu, Light and Air: Planning Homes That Feel Right',
    category: 'Design',
    date: '2026-05-18',
    readTime: '4 min read',
    image: img(I.lounge, 1200),
    excerpt: 'How orientation, cross-ventilation and Vastu principles come together in a well-designed apartment.',
    body: [
      'Some homes simply feel better to live in. Often the reason is orientation, light and air.',
      { h: 'Orientation matters' },
      'East-facing living spaces enjoy morning light, while thoughtful window placement keeps afternoons cool.',
      { h: 'Cross-ventilation' },
      'Openings on opposite walls let air move naturally, reducing reliance on air conditioning.',
    ],
  },
];

export const footerLinks = {
  quick: [
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Blogs', to: '/blogs' },
  ],
  explore: [
    { label: 'All Projects', to: '/projects' },
    { label: 'Meda East Winds', to: '/projects/meda-east-winds' },
    { label: 'Contact Us', to: '/contact' },
  ],
  investors: [
    { label: 'About Us', to: '/about' },
    { label: 'Board of Directors', to: '/about#founder' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact Us', to: '/contact' },
  ],
  projects: [
    { label: 'Residential', to: '/projects?category=Residential' },
    { label: 'Commercial', to: '/projects?category=Commercial' },
    { label: 'Infrastructure', to: '/projects?category=Infrastructure' },
  ],
};

export const projectCategories = ['Residential', 'Commercial', 'Infrastructure'];
