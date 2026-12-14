import type { MapCameraPose } from '../state/experienceStore';

export interface VerifiedMetric {
  value: string;
  label: string;
  source: string;
}

export type ChapterMechanic =
  | 'shutter-curtain'    // Pinned full-bleed multi-frame clip-path shutter wipe
  | 'three-corridor'     // Real Three.js WebGL 3D Z-depth photographic perspective corridor
  | 'split-parallax'     // Sticky editorial left column + counter-velocity multi-plate right reel
  | 'depth-stack'        // Full-viewport sticky cards scaling & receding in 3D Z-depth
  | 'horizontal-reel'    // Pinned scroll-to-horizontal cinema gallery with velocity skew
  | 'widescreen-triptych'; // Dramatic asymmetric editorial architectural essay

export type ChapterThemeMode = 'obsidian' | 'ivory' | 'slate';

export interface CinematicChapter {
  id: string;
  number: string;
  shortTitle: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  coordinates: string;
  altitudeLabel: string;
  themeMode: ChapterThemeMode;
  mechanic: ChapterMechanic;
  lead: string;
  paragraphs: string[];
  quote: {
    text: string;
    attribution: string;
  };
  metrics: VerifiedMetric[];
  /** Strictly unique cinema-grade authentic photo IDs from MEDIA_ARCHIVE */
  photoIds: string[];
  /** Frame captions synchronized to each photograph during scrubbed cinema acts */
  frameHeadlines: string[];
  cameraPose: MapCameraPose;
  layerFocus:
    | 'meridian'
    | 'heritage'
    | 'harbour'
    | 'industry'
    | 'communities'
    | 'people'
    | 'coast'
    | 'culture'
    | 'education'
    | 'future';
}

export const HERO_CAMERA_POSE: MapCameraPose = {
  lng: -0.004,
  lat: 5.635,
  zoom: 11.4,
  pitch: 32,
  bearing: -14,
};

export const FINALE_CAMERA_POSE: MapCameraPose = {
  lng: 0.002,
  lat: 5.652,
  zoom: 11.6,
  pitch: 44,
  bearing: 16,
};

/** 5 real-world 3D satellite camera stops driven smoothly by scroll during Act I's Pinned Aerial Descent */
export const AERIAL_DESCENT_STOPS: Array<{
  id: string;
  step: string;
  title: string;
  subtitle: string;
  coords: string;
  pose: MapCameraPose;
}> = [
  {
    id: 'orbit',
    step: '01 / 05',
    title: 'Zero Degrees Longitude',
    subtitle: 'Descending toward the Gulf of Guinea where the Greenwich Prime Meridian meets West Africa’s planned metropolis.',
    coords: "05°38'N · 00°00'E · ALT 6.4 KM",
    pose: { lng: -0.004, lat: 5.642, zoom: 11.6, pitch: 24, bearing: -12 },
  },
  {
    id: 'port',
    step: '02 / 05',
    title: 'Port of Tema & Terminal 3',
    subtitle: '127 hectares of reclaimed oceanfront, 16-metre deep-water berths, and granite breakwaters handling >95% of Ghana’s containers.',
    coords: "05°37'52\"N · 00°00'07\"E · ALT 950 M",
    pose: { lng: 0.004, lat: 5.629, zoom: 15.1, pitch: 62, bearing: -28 },
  },
  {
    id: 'manhean',
    step: '03 / 05',
    title: 'Fishing Harbour & Tema Manhean',
    subtitle: 'Swinging northeast across the artisanal Canoe Basin and the ancestral coastal home of the indigenous Temamei.',
    coords: "05°39'10\"N · 00°01'30\"E · ALT 880 M",
    pose: { lng: 0.023, lat: 5.653, zoom: 15.3, pitch: 64, bearing: 18 },
  },
  {
    id: 'communities',
    step: '04 / 05',
    title: 'The Doxiadis Numbered Grid',
    subtitle: 'Rising across Communities 1 through 12 — Ekistics avenues aligned to capture continuous Atlantic breezes.',
    coords: "05°39'25\"N · 00°00'55\"W · ALT 1.6 KM",
    pose: { lng: -0.015, lat: 5.656, zoom: 13.9, pitch: 58, bearing: -16 },
  },
  {
    id: 'motorway',
    step: '05 / 05',
    title: 'Motorway Stack & Northern Horizon',
    subtitle: 'Tracking north over the multi-tier Tema Motorway Interchange toward Communities 21–26 and the AfCFTA corridor.',
    coords: "05°41'05\"N · 00°00'50\"W · ALT 1.1 KM",
    pose: { lng: -0.0138, lat: 5.6849, zoom: 15.0, pitch: 60, bearing: 26 },
  },
];

export const CHAPTERS_10: CinematicChapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    shortTitle: 'Introduction',
    eyebrow: 'CHAPTER 01 · 05°38′N · 00°00′E',
    title: 'THE GRAND INTRODUCTION',
    subtitle: 'Where Longitude Zero meets the Gulf of Guinea.',
    coordinates: "05°38'34\"N · 00°00'03\"E",
    altitudeLabel: 'ORBITAL TO SKYLINE DESCENT',
    themeMode: 'obsidian',
    mechanic: 'shutter-curtain',
    lead: 'Twenty-five kilometres east of Accra stands West Africa’s boldest planned maritime metropolis — a city carved from coastal savannah directly across the Greenwich Prime Meridian.',
    paragraphs: [
      'Seen from altitude, Tema refuses to blur into urban sprawl. Engineered deep-water breakwaters arc cleanly into the Gulf of Guinea; the invisible line of 0°00′ Longitude cuts straight from the ocean through Community 1; and an orderly matrix of twenty-six numbered communities fans westward across the Sakumono wetland and northward past the N1 Motorway.',
      'Today, the core Tema Metropolitan Assembly (177,924 residents in the 2021 Ghana Statistical Service census) anchors a wider metropolitan constellation alongside Tema West Municipal Assembly (196,224 residents, established in 2018 under L.I. 2317), Kpone-Katamanso, and Ashaiman.',
    ],
    quote: {
      text: 'Ghana is big. Yet where the ships dock, the turbines hum, and the Prime Meridian meets the Atlantic surf, Tema stands even bigger.',
      attribution: 'Spatial Prologue · Greater Accra Littoral',
    },
    metrics: [
      { value: '0°00′E', label: 'Greenwich Prime Meridian', source: 'Passes directly through Community 1' },
      { value: '26', label: 'Planned Numbered Communities', source: 'TDC Ghana Ltd Acquisition Area' },
      { value: '177,924', label: 'Core TMA Population', source: 'Ghana Statistical Service (2021 Census)' },
    ],
    photoIds: ['orbitalNight', 'aerialSakumonoCity', 'cityscapeGphaTower', 'aerialTemaSportsStadium'],
    frameHeadlines: [
      'Orbital Light Over the Gulf of Guinea',
      'Four Hundred Metres Above Greater Tema',
      'GPHA Tower & The Modernist Civic Spine',
      'Tema Sports Stadium & Meridian Roundabout',
    ],
    cameraPose: { lng: 0.001, lat: 5.643, zoom: 13.4, pitch: 56, bearing: -18 },
    layerFocus: 'meridian',
  },
  {
    id: 'chapter-02',
    number: '02',
    shortTitle: 'The Origin',
    eyebrow: 'CHAPTER 02 · TORMAN TO MANHEAN',
    title: 'THE ORIGIN',
    subtitle: 'Long before concrete quays stood Torman — Town of the Calabash.',
    coordinates: "05°39'43\"N · 00°01'38\"E",
    altitudeLabel: 'ARCHIVAL CHRONICLE · 1911 — 1962',
    themeMode: 'ivory',
    mechanic: 'split-parallax',
    lead: 'Before breakwaters altered the coastline, indigenous Ga-Dangme fisherfolk and farmers cultivated calabash gourds along this shore and called their settlement Torman ("Tor" — gourd, "Man" — town).',
    paragraphs: [
      'When mid-century planners selected Torman as the deep-water harbour site linked to Ghana’s Volta River Project, the indigenous inhabitants forged an extraordinary civic compact. In the late 1950s they resettled northeast of the harbour basin to a purpose-built coastal township named Tema Manhean — "New Town" in Ga — where the Tema Paramount Stool and traditional clans endure unbroken.',
      'In 1952 the Tema Development Corporation (TDC) acquired roughly 166 km² north of the harbour. Architects Maxwell Fry, Jane Drew, Theodore S. Clerk (Ghana’s first qualified architect), and Greek urbanist Constantinos Apostolou Doxiadis (appointed in 1960 under President Kwame Nkrumah) shaped the modern city through the science of Ekistics.',
    ],
    quote: {
      text: 'Modern concrete rose over the shoreline, yet the ancestral stool, Ga language, and seafaring soul of Torman never left the coast.',
      attribution: 'Historical Archive · 1911–1962 Transformation',
    },
    metrics: [
      { value: 'Torman', label: 'Indigenous Ga Settlement', source: 'Derived from "Tor" (calabash gourd)' },
      { value: '1952', label: 'TDC Established', source: '166 km² (63 sq. mi.) acquisition area' },
      { value: '1960', label: 'Doxiadis Master Plan', source: 'Ekistics diagonal breeze-aligned grid' },
    ],
    photoIds: ['historicArchive', 'portCrane', 'aerialManhean'],
    frameHeadlines: [
      'Sacoom Coast, July 1911 — UK National Archives',
      'Early Post-Independence Dockside Portal Cranes',
      'Tema Manhean Resettlement Peninsula From Above',
    ],
    cameraPose: { lng: 0.025, lat: 5.657, zoom: 14.9, pitch: 63, bearing: 28 },
    layerFocus: 'heritage',
  },
  {
    id: 'chapter-03',
    number: '03',
    shortTitle: 'The Harbour',
    eyebrow: 'CHAPTER 03 · DEEP-WATER MARITIME ENGINE',
    title: 'THE HARBOUR',
    subtitle: 'Ghana’s gateway to global trade and landlocked West Africa.',
    coordinates: "05°37'52\"N · 00°00'07\"E",
    altitudeLabel: 'GPHA & MPS TERMINAL 3',
    themeMode: 'slate',
    mechanic: 'three-corridor',
    lead: 'Started in 1954 by Sir William Halcrow & Partners, welcoming its first cargo vessel Oti River in 1958, and officially commissioned in 1962, the Port of Tema anchors Ghana’s seaborne economy.',
    paragraphs: [
      'Administered by the Ghana Ports and Harbours Authority (GPHA), the Port of Tema handles over 95% of Ghana’s containerised maritime trade while functioning as a vital Atlantic corridor for landlocked Sahel nations Burkina Faso, Mali, and Niger.',
      'Through Meridian Port Services (MPS) — uniting GPHA, APM Terminals, and Africa Global Logistics — Terminal 3 transformed the harbour with ~127 hectares of reclaimed oceanfront, a 1.4-kilometre quay dredged to a 16-metre draft, and ship-to-shore gantries engineered for 14,000-TEU mega-vessels scaling capacity to 3.0 million TEUs.',
    ],
    quote: {
      text: 'Under amber floodlights and salt spray, towering steel gantries lift West Africa’s commerce around the clock.',
      attribution: 'Maritime Dossier · GPHA & MPS Terminal 3',
    },
    metrics: [
      { value: '1962', label: 'Official Commissioning', source: 'First vessel Oti River berthed 1958' },
      { value: '16 m', label: 'Terminal 3 Berth Draft', source: '1.4 km quay · ~127 ha reclaimed land' },
      { value: '3.0M TEU', label: 'Expanded Capacity', source: 'Handling >95% of Ghana’s container trade' },
    ],
    photoIds: ['portContainersCranes', 'aerialMpsTerminal3Closeup', 'containerTerminal', 'portHorizon'],
    frameHeadlines: [
      'Intermodal Steel Facing the Gulf of Guinea',
      'MPS Terminal 3 Mega-Vessel & Gantry Berth Close-Up',
      'Twenty-Four-Hour Sodium Floodlight Turnaround',
      'Ancient Canoe Meets Terminal 3 Gantry Skyline',
    ],
    cameraPose: { lng: 0.005, lat: 5.629, zoom: 15.2, pitch: 66, bearing: -32 },
    layerFocus: 'harbour',
  },
  {
    id: 'chapter-04',
    number: '04',
    shortTitle: 'Industrial City',
    eyebrow: 'CHAPTER 04 · ENERGY, STEEL & MANUFACTURING',
    title: 'THE INDUSTRIAL CITY',
    subtitle: 'Refineries, aluminium smelters, power turbines, and export zones.',
    coordinates: "05°40'53\"N · 00°01'57\"E",
    altitudeLabel: 'HEAVY & LIGHT INDUSTRIAL BELTS',
    themeMode: 'slate',
    mechanic: 'depth-stack',
    lead: 'Designed deliberately northeast and downwind of the residential communities, Tema’s Heavy and Light Industrial Areas became the manufacturing workshop of post-independence Ghana.',
    paragraphs: [
      'Hydroelectric power from Akosombo Dam drove the Volta Aluminium Company (VALCO) smelter, while the Tema Oil Refinery (TOR) received its first crude oil discharge in 1963. Around these national anchors rose steel mills, cement silos, cocoa processing factories, floating marine power stations, and the Ghana Free Zones enclave.',
      'Complementing the eastern Heavy Industrial Area, Tema’s Light Industrial Area beside Community 9 sustains hundreds of engineering workshops, logistics hauliers, and fabrication yards — giving Tema an industrial precision unmatched in Ghana.',
    ],
    quote: {
      text: 'VALCO Roundabout states the city’s manifesto in steel: Tema — The Industrial City of Ghana.',
      attribution: 'Industrial Survey · Eastern Manufacturing Belt',
    },
    metrics: [
      { value: '1963', label: 'TOR Crude Discharge Era', source: 'Tema Oil Refinery & energy cluster' },
      { value: '2 Zones', label: 'Heavy & Light Industrial', source: 'Downwind master-planned separation' },
      { value: 'Free Zone', label: 'Export Processing Enclave', source: 'Manufacturing & AfCFTA logistics' },
    ],
    photoIds: ['powershipAerial', 'aerialHeavyIndustrial', 'aerialChemuLagoon', 'community7Freight'],
    frameHeadlines: [
      'Marine Power Generation Off the Industrial Shore',
      'TOR Petroleum Tank Farms & VALCO Smelter Halls',
      'Chemu Lagoon Seam Between Industry & Manhean',
      'Heavy Freight Logistics Along the Community 7 Corridor',
    ],
    cameraPose: { lng: 0.018, lat: 5.676, zoom: 14.3, pitch: 60, bearing: 22 },
    layerFocus: 'industry',
  },
  {
    id: 'chapter-05',
    number: '05',
    shortTitle: '26 Communities',
    eyebrow: 'CHAPTER 05 · EKISTICS MASTER PLAN (01 → 26)',
    title: 'THE 26 COMMUNITIES',
    subtitle: 'From Community 1 on the Meridian to Community 26 in Kpone.',
    coordinates: "05°39'25\"N · 00°01'30\"W",
    altitudeLabel: 'HORIZONTAL CINEMA REEL · 26 PRECINCTS',
    themeMode: 'ivory',
    mechanic: 'horizontal-reel',
    lead: 'Nowhere else in West Africa do residents locate home simply by number. Tema’s twenty-six communities trace seven decades of planned African urbanism — from inner modernist blocks to eastern gated estates.',
    paragraphs: [
      'Constantinos Doxiadis’s 1960 Ekistics blueprint structured the original core (Communities 1–12) around nested neighbourhood units, eight hierarchical road classes, and diagonal streets channelling sea breezes.',
      'Western expansion across Sakumono and Lashibi formed Communities 13–20 (administered under Tema West Municipal Assembly since March 2018 via L.I. 2317), while northern and eastern growth established Communities 21–26 reaching into Kpone-Katamanso. Scroll through the aerial reel below, then open any of the 26 communities in the full Atlas.',
    ],
    quote: {
      text: 'Twenty-six numbered precincts, three municipal assemblies, one unmistakable urban geometry.',
      attribution: 'Urban Morphology · Communities 1 through 26',
    },
    metrics: [
      { value: '1 – 12', label: 'Original Core Communities', source: 'TMA core + C2/C3/C5 in Tema West' },
      { value: '13 – 20', label: 'Western Expansion Belt', source: 'Sakumono, Lashibi & Spintex (TWMA)' },
      { value: '21 – 26', label: 'Northern & Eastern Growth', source: 'TDC expansion toward Kpone (KKMA)' },
    ],
    photoIds: ['aerialC01', 'aerialC02', 'aerialC04', 'aerialC11', 'aerialC13', 'aerialC18', 'aerialC24', 'aerialC25'],
    frameHeadlines: [
      'Community 1 · Greenwich Prime Meridian Core',
      'Community 2 · Historic Italian Flats & Tema West Civic Hub',
      'Community 4 · Doxiadis Wind-Aligned Grid',
      'Community 11 · Numbered Lanes & Ramsar Edge',
      'Community 13 · Sakumono Coastal Estate',
      'Community 18 · Spintex Gateway & Estates',
      'Community 24 · Northern TDC Expansion Corridor',
      'Community 25 · Master-Planned Eastern Crown',
    ],
    cameraPose: { lng: -0.022, lat: 5.656, zoom: 12.5, pitch: 54, bearing: -8 },
    layerFocus: 'communities',
  },
  {
    id: 'chapter-06',
    number: '06',
    shortTitle: 'The People',
    eyebrow: 'CHAPTER 06 · EVERYDAY ENTERPRISE & SOUL',
    title: 'THE PEOPLE',
    subtitle: 'Disciplined by design, animated by Ghanaian warmth and craft.',
    coordinates: "05°38'41\"N · 00°00'01\"E",
    altitudeLabel: 'HUMAN PORTRAITS OF THE HARBOUR CITY',
    themeMode: 'obsidian',
    mechanic: 'split-parallax',
    lead: 'A master plan only becomes a city when its people claim the streets. Across sunlit markets, painted facades, landing quays, and quiet doorways, Tema pulses with unmistakable poise and enterprise.',
    paragraphs: [
      'Because Tema united indigenous Ga families, Volta engineers, dockworkers, and households from every region of Ghana, its twenty-six communities forged a cosmopolitan yet fiercely loyal neighbourhood bond.',
      'From craftsmen renewing modernist walls in bold coastal tones to harbour crews sorting silver Atlantic herring at dawn, and children smiling from shaded timber windows — the people of Tema give concrete architecture its human warmth.',
    ],
    quote: {
      text: 'Drawn on drafting tables in Athens and London, yet given its enduring heartbeat by the people of Tema.',
      attribution: 'Human Portrait · Craft, Commerce & Generations',
    },
    metrics: [
      { value: '374K+', label: 'TMA + Tema West Combined', source: '177,924 TMA + 196,224 TWMA (2021)' },
      { value: 'Daily', label: 'Community 1 & Harbour Markets', source: 'Regional produce & seafood exchange' },
      { value: 'Cosmopolitan', label: 'Pan-Ghanaian Identity', source: 'Ga heritage united with national workforce' },
    ],
    photoIds: ['childrenSmile', 'artisanColor', 'community9RoastMural', 'fishingPortWide'],
    frameHeadlines: [
      'Warm Window Light — Tema’s Next Generation',
      'Prussian Teal & Timber Ladder — Everyday Craft',
      'Underpass Murals & Roasted Plantain Near Community 9',
      'Silver Herring Harvest at the Harbour Quay',
    ],
    cameraPose: { lng: -0.001, lat: 5.644, zoom: 15.6, pitch: 64, bearing: 14 },
    layerFocus: 'people',
  },
  {
    id: 'chapter-07',
    number: '07',
    shortTitle: 'The Coastline',
    eyebrow: 'CHAPTER 07 · GULF OF GUINEA LITTORAL',
    title: 'THE COASTLINE',
    subtitle: 'Atlantic surf, Ramsar wetlands, and wooden fleets from above.',
    coordinates: "05°37'30\"N · 00°02'50\"W",
    altitudeLabel: '4K DRONE & AERIAL LITTORAL STUDY',
    themeMode: 'obsidian',
    mechanic: 'shutter-curtain',
    lead: 'Tema’s southern boundary is an extraordinary ribbon of contrasts — where foaming Atlantic swells meet engineered rock sea defences, protected coastal lagoons, and hundreds of painted wooden canoes.',
    paragraphs: [
      'Stretching eastward from Sakumono along Tema Beach Road, a narrow strip of asphalt and rail divides the rolling Gulf of Guinea from the emerald expanse of the Sakumono Lagoon Ramsar Site — an internationally protected coastal wetland hosting migratory waterbirds.',
      'East of the container breakwaters, Chemu Lagoon reaches the ocean beside Tema Fishing Harbour, where floral constellations of carved wooden canoes float beside deep-sea tuna fleets.',
    ],
    quote: {
      text: 'Migratory waterbirds to the north, Atlantic rollers to the south, and three hundred wooden canoes anchored like petals on dark water.',
      attribution: 'Littoral Drone Chronicle · Sakumono to Manhean',
    },
    metrics: [
      { value: 'Ramsar', label: 'Sakumono Protected Wetland', source: 'Internationally designated waterbird habitat' },
      { value: '2 Lagoons', label: 'Sakumono & Chemu Basins', source: 'Framing Tema’s western & eastern shores' },
      { value: 'Canoe Basin', label: 'Artisanal Atlantic Fleet', source: 'Hundreds of traditional carved wooden canoes' },
    ],
    photoIds: ['sakumonoOcean', 'fishingBoatsDrone', 'beachHorseriders', 'kponePalms'],
    frameHeadlines: [
      'Four Parallel Worlds — Wetland, Rail, Road & Surf',
      'Three Hundred Canoes Arranged Like Petals',
      'Coastal Horse-Riders Beneath Anchored Ships',
      'Sunlit Coconut Palm Grove Along the Kpone Shore',
    ],
    cameraPose: { lng: -0.038, lat: 5.624, zoom: 14.3, pitch: 64, bearing: -44 },
    layerFocus: 'coast',
  },
  {
    id: 'chapter-08',
    number: '08',
    shortTitle: 'Culture & Heritage',
    eyebrow: 'CHAPTER 08 · KPLEJOO, HOMOWO & SOUND',
    title: 'CULTURE AND HERITAGE',
    subtitle: 'Ancestral festivals, painted proverbs, coastal cuisine, and Tema sound.',
    coordinates: "05°39'00\"N · 00°01'20\"E",
    altitudeLabel: 'LIVING GA HERITAGE & MODERN SOUND',
    themeMode: 'ivory',
    mechanic: 'widescreen-triptych',
    lead: 'Every spring and harvest season, the drums of Kplejoo and Homowo resonate from Tema Manhean across the planned avenues — anchoring modern Tema in centuries of Ga coastal ritual.',
    paragraphs: [
      'Observed under the Tema Traditional Council, Kplejoo opens the fishing and planting season with communal chants and libation, followed later in the year by Homowo — "hooting at hunger" — with traditional kpokpoi and palm-nut soup shared across ancestral clan houses.',
      'On the coast, painted wooden prows bearing bold creeds land red snapper, herring, and prawns that fuel Tema’s famed kenkey, banku, and grilled tilapia culture — while Tema’s contemporary music pioneers have exported the Harbour City cadence across global Afrobeats and hip-hop.',
    ],
    quote: {
      text: 'From ancient Kplejoo chants in Manhean to painted proverbs at the Canoe Basin and Afrobeats anthems worldwide, Tema speaks with its own voice.',
      attribution: 'Cultural Chronicle · Heritage & Contemporary Arts',
    },
    metrics: [
      { value: 'Kplejoo', label: 'Signature Ga Festival', source: 'Celebrated annually in Tema Manhean' },
      { value: 'Homowo', label: 'Harvest & Clan Homecoming', source: 'Kpokpoi feast & traditional stool rites' },
      { value: 'Seafood', label: 'Harbour-to-Table Gastronomy', source: 'Snapper, herring, kenkey & banku heritage' },
    ],
    photoIds: ['canoeCloseup', 'canoeProverb', 'calabashAsana', 'harbourMarket'],
    frameHeadlines: [
      'Carved Timber & Fluttering National Tricolour',
      'Inscribed Creed — "God Never Slep" & Cobalt Nets',
      'Calabash Gourds ("Tor") & Traditional Asana Hospitality',
      'Red Snapper, Prawns & Atlantic Harvest',
    ],
    cameraPose: { lng: 0.017, lat: 5.647, zoom: 15.0, pitch: 61, bearing: -16 },
    layerFocus: 'culture',
  },
  {
    id: 'chapter-09',
    number: '09',
    shortTitle: 'Education & Dev',
    eyebrow: 'CHAPTER 09 · SCHOOLS, HEALTH & CIVIC FOUNDATIONS',
    title: 'EDUCATION AND DEVELOPMENT',
    subtitle: 'Campuses, technical institutes, and regional healthcare woven into every community.',
    coordinates: "05°39'25\"N · 00°01'05\"W",
    altitudeLabel: 'CIVIC ARCHITECTURE FROM ABOVE',
    themeMode: 'slate',
    mechanic: 'split-parallax',
    lead: 'A planned industrial metropolis could only endure by embedding great schools, vocational institutes, and public healthcare directly inside walkable community layouts.',
    paragraphs: [
      'Founded in 1961 under President Kwame Nkrumah in Community 5, Tema Senior High School (TEMASCO) set the academic benchmark for the young city. Soon followed Tema Technical Institute (1964, initiated with Japanese technical partnership), Chemu Senior High School (1982, Community 4), and Tema Methodist Day SHS (1983, Community 11).',
      'International boarding education flourished through SOS-Hermann Gmeiner International College (1990, Community 6 — instantly recognizable from above by its radial campus and athletics oval) and Tema International School (2003), while Tema General Hospital (founded 1954 in Community 9) remains Greater Tema’s vital medical referral pillar.',
    ],
    quote: {
      text: 'Every planned community placed classrooms within walking distance of home — turning industrial ambition into generations of human capital.',
      attribution: 'Civic Institutions · Schools & Healthcare (1954–Present)',
    },
    metrics: [
      { value: '1961', label: 'TEMASCO Founded (Comm. 5)', source: 'Flagship Category A public SHS' },
      { value: '1964', label: 'Tema Technical Institute', source: 'Premier engineering & vocational training' },
      { value: '1954', label: 'Tema General Hospital (C9)', source: 'Regional public medical referral centre' },
    ],
    photoIds: ['aerialTemascoCampus', 'aerialC06', 'aerialTemaGeneralHospital', 'community17AmadiaClean'],
    frameHeadlines: [
      'TEMASCO (Est. 1961) Campus Pavilions · Community 5',
      'SOS-HGIC Radial Campus & Athletics Oval · Community 6',
      'Tema General Hospital (Est. 1954) · Community 9',
      'Amadia Shopping Centre Suburban Growth · Community 17',
    ],
    cameraPose: { lng: -0.015, lat: 5.656, zoom: 14.5, pitch: 58, bearing: 10 },
    layerFocus: 'education',
  },
  {
    id: 'chapter-10',
    number: '10',
    shortTitle: 'The Future',
    eyebrow: 'CHAPTER 10 · RAIL, EXPRESSWAYS & CONTINENTAL TRADE',
    title: 'THE FUTURE',
    subtitle: 'Multi-tier interchanges, standard-gauge steel, and an AfCFTA horizon.',
    coordinates: "05°42'15\"N · 00°01'10\"E",
    altitudeLabel: 'INTERMODAL CORRIDOR & EASTERN FRONTIER',
    themeMode: 'obsidian',
    mechanic: 'depth-stack',
    lead: 'Seven decades after ground broke on the harbour, Tema is scaling again — connecting deep-water shipping berths directly to multi-tier expressways, standard-gauge rail, and planned eastern housing.',
    paragraphs: [
      'The multi-tier Tema Motorway Interchange (completed 2020) and the 27.7-kilometre Accra–Tema Motorway reconstruction programme are transforming the historic 1965 concrete expressway into a high-capacity freight and commuter spine.',
      'Simultaneously, the 96.7-kilometre Tema–Mpakadan Standard-Gauge Railway links Port of Tema inland toward Volta Lake and the Ghana–Burkina Faso corridor — while TDC’s expanding eastern frontier in Communities 25 and 26 prepares Greater Tema to serve as a premier maritime and manufacturing hub under the African Continental Free Trade Area (AfCFTA).',
    ],
    quote: {
      text: 'What began as a newly independent nation’s boldest blueprint now connects the Atlantic Ocean to the economic future of West Africa.',
      attribution: 'Horizon Report · Intermodal Rail, Expressway & Growth',
    },
    metrics: [
      { value: '96.7 km', label: 'Tema–Mpakadan Rail Line', source: 'Standard-gauge freight & passenger spine' },
      { value: '27.7 km', label: 'N1 Motorway Expansion', source: 'Modernising the 1965 concrete expressway' },
      { value: 'C25–C26', label: 'Eastern Housing Frontier', source: 'TDC master-planned Kpone expansion' },
    ],
    photoIds: ['aerialMotorwayInterchange', 'aerialCommunity25Estates', 'aerialC26', 'kponeCoastDune'],
    frameHeadlines: [
      'Tema Motorway Multi-Tier Stack Interchange',
      'Community 25 — Concentric Crescent Gated Estates',
      'Community 26 — TDC Kpone Affordable Housing Frontier',
      'Eastern Kpone Headland Facing the Atlantic Horizon',
    ],
    cameraPose: { lng: 0.014, lat: 5.698, zoom: 13.0, pitch: 62, bearing: 32 },
    layerFocus: 'future',
  },
];
