import type { MapCameraPose } from '../state/experienceStore';

export interface VerifiedMetric {
  value: string;
  label: string;
  source: string;
}

export interface CinematicChapter {
  id: string;
  number: string;
  shortTitle: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  coordinates: string;
  altitudeLabel: string;
  accentHex: string;
  lead: string;
  paragraphs: string[];
  quote: {
    text: string;
    attribution: string;
  };
  metrics: VerifiedMetric[];
  /** Strictly unique authentic photo IDs from MEDIA_ARCHIVE — zero duplication across chapters */
  photoIds: string[];
  /** Target MapLibre 3D WebGL camera pose for scroll choreography */
  cameraPose: MapCameraPose;
  /** Highlight layer mode activated during this chapter */
  layerFocus: 'meridian' | 'heritage' | 'harbour' | 'industry' | 'communities' | 'people' | 'coast' | 'culture' | 'education' | 'future';
  layout: 'hero-split' | 'archival-editorial' | 'maritime-widescreen' | 'industrial-blueprint' | 'communities-showcase' | 'people-diptych' | 'coastal-drone' | 'heritage-panorama' | 'civic-grid' | 'future-corridor';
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

export const CHAPTERS_10: CinematicChapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    shortTitle: 'Introduction',
    eyebrow: 'CHAPTER 01 · 05°38′N · 00°00′E',
    title: 'THE GRAND INTRODUCTION',
    subtitle: 'Where Longitude Zero meets the Gulf of Guinea.',
    coordinates: "05°38'34\"N · 00°00'03\"E",
    altitudeLabel: 'ALT 2,800 M · ORBITAL DESCENT',
    accentHex: '#54D6E8',
    lead: 'Twenty-five kilometres east of Accra stands West Africa’s boldest planned maritime metropolis — a city carved from coastal savannah directly across the Greenwich Prime Meridian.',
    paragraphs: [
      'Seen from altitude, Tema refuses to blur into urban sprawl. Engineered deep-water breakwaters arc cleanly into the Gulf of Guinea; the invisible line of 0°00′ Longitude cuts straight from the ocean through Community 1; and an orderly matrix of twenty-six numbered communities fans westward across the Sakumono wetland and northward past the N1 Motorway.',
      'Today, the core Tema Metropolitan Assembly (177,924 residents in the 2021 Ghana Statistical Service census) sits at the heart of a wider urban constellation alongside Tema West Municipal Assembly (196,224 residents, constituted in 2018 under L.I. 2317), Kpone-Katamanso, and Ashaiman — united by geography, history, and coastal ambition.',
    ],
    quote: {
      text: 'Ghana is big. Yet where the ships dock, the turbines hum, and the Prime Meridian meets the Atlantic surf, Tema stands even bigger.',
      attribution: 'Spatial Introduction · Greater Accra Littoral',
    },
    metrics: [
      { value: "0°00′E", label: 'Greenwich Prime Meridian', source: 'Passes directly through Community 1' },
      { value: '26', label: 'Planned Numbered Communities', source: 'TDC Ghana Ltd Acquisition Area' },
      { value: '177,924', label: 'Core TMA Population', source: 'Ghana Statistical Service (2021 Census)' },
    ],
    photoIds: ['portHorizon', 'shipEntering'],
    cameraPose: { lng: 0.001, lat: 5.643, zoom: 13.4, pitch: 56, bearing: -18 },
    layerFocus: 'meridian',
    layout: 'hero-split',
  },
  {
    id: 'chapter-02',
    number: '02',
    shortTitle: 'The Origin',
    eyebrow: 'CHAPTER 02 · TORMAN TO MANHEAN',
    title: 'THE ORIGIN',
    subtitle: 'Long before concrete quays stood Torman — Town of the Calabash.',
    coordinates: "05°39'43\"N · 00°01'38\"E",
    altitudeLabel: 'ALT 1,100 M · MANHEAN SHORE',
    accentHex: '#E5A94C',
    lead: 'Before breakwaters altered the coastline, indigenous Ga-Dangme fisherfolk and farmers cultivated calabash gourds along this shore and called their settlement Torman ("Tor" — gourd, "Man" — town).',
    paragraphs: [
      'When mid-century planners selected Torman as the ideal deep-water harbour site linked to Ghana’s Volta River Project, the original inhabitants negotiated an extraordinary civic compact. In the late 1950s, they relocated northeast of the harbour basin to a purpose-built settlement named Tema Manhean — "New Town" in Ga — where the Tema Paramount Stool and traditional clans endure unbroken.',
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
    photoIds: ['historicArchive', 'portCrane'],
    cameraPose: { lng: 0.025, lat: 5.657, zoom: 14.9, pitch: 63, bearing: 28 },
    layerFocus: 'heritage',
    layout: 'archival-editorial',
  },
  {
    id: 'chapter-03',
    number: '03',
    shortTitle: 'The Harbour',
    eyebrow: 'CHAPTER 03 · DEEP-WATER MARITIME ENGINE',
    title: 'THE HARBOUR',
    subtitle: 'Ghana’s gateway to global trade and landlocked West Africa.',
    coordinates: "05°37'52\"N · 00°00'07\"E",
    altitudeLabel: 'ALT 820 M · TERMINAL 3 APPROACH',
    accentHex: '#54D6E8',
    lead: 'Started in 1954 by Sir William Halcrow & Partners, welcoming its first cargo vessel Oti River in 1958, and officially commissioned in 1962, the Port of Tema anchors Ghana’s seaborne economy.',
    paragraphs: [
      'Administered by the Ghana Ports and Harbours Authority (GPHA), the Port of Tema processes over 95% of Ghana’s containerised maritime trade while functioning as a crucial Atlantic lifeline for landlocked Sahel neighbours Burkina Faso, Mali, and Niger.',
      'Through Meridian Port Services (MPS) — uniting GPHA, APM Terminals, and Africa Global Logistics — Terminal 3 transformed the harbour with ~127 hectares of reclaimed oceanfront, a 1.4-kilometre quay wall, four berths dredged to a 16-metre draft, and ship-to-shore gantry cranes built for 14,000-TEU mega-vessels, scaling total annual capacity up to 3.0 million TEUs.',
    ],
    quote: {
      text: 'Under sodium floodlights and salt spray, towering steel gantries lift West Africa’s commerce around the clock.',
      attribution: 'Maritime Dossier · GPHA & MPS Terminal 3',
    },
    metrics: [
      { value: '1962', label: 'Official Commissioning', source: 'First vessel Oti River berthed 1958' },
      { value: '16 m', label: 'Terminal 3 Berth Draft', source: '1.4 km quay · ~127 ha reclaimed land' },
      { value: '3.0M TEU', label: 'Expanded Capacity', source: 'Handling >95% of Ghana’s container trade' },
    ],
    photoIds: ['containerTerminal', 'portArrivalWide', 'portBerthModern'],
    cameraPose: { lng: 0.005, lat: 5.629, zoom: 15.2, pitch: 66, bearing: -32 },
    layerFocus: 'harbour',
    layout: 'maritime-widescreen',
  },
  {
    id: 'chapter-04',
    number: '04',
    shortTitle: 'Industrial City',
    eyebrow: 'CHAPTER 04 · ENERGY, STEEL & MANUFACTURING',
    title: 'THE INDUSTRIAL CITY',
    subtitle: 'Refineries, aluminium smelters, power turbines, and export zones.',
    coordinates: "05°40'53\"N · 00°01'57\"E",
    altitudeLabel: 'ALT 1,450 M · HEAVY INDUSTRIAL BELT',
    accentHex: '#7CC6FE',
    lead: 'Designed deliberately northeast and downwind of the residential communities, Tema’s Heavy and Light Industrial Areas became the manufacturing workshop of post-independence Ghana.',
    paragraphs: [
      'Hydroelectric energy from the Akosombo Dam powered the Volta Aluminium Company (VALCO) smelter, while the Tema Oil Refinery (TOR) received its first crude oil discharge in 1963. Around these national anchors grew steel mills, cement silos, cocoa processing plants, food cold-chains, thermal power stations, and the Ghana Free Zones enclave.',
      'Complementing the eastern Heavy Industrial Area, Tema’s Light Industrial Area beside Community 9 sustains hundreds of engineering workshops, logistics hauliers, and fabrication enterprises — giving Tema a blue-collar precision and economic gravity unmatched in Ghana.',
    ],
    quote: {
      text: 'VALCO Roundabout still states the city’s manifesto in bold steel letters: Tema — The Industrial City of Ghana.',
      attribution: 'Industrial Survey · Eastern Manufacturing Belt',
    },
    metrics: [
      { value: '1963', label: 'TOR Crude Discharge Era', source: 'Tema Oil Refinery & energy cluster' },
      { value: '2 Zones', label: 'Heavy & Light Industrial', source: 'Downwind master-planned separation' },
      { value: 'Free Zone', label: 'Export Processing Enclave', source: 'Manufacturing & AfCFTA logistics' },
    ],
    photoIds: ['petroleumPower', 'valcoRoundabout', 'gphaHq', 'industrialHub'],
    cameraPose: { lng: 0.018, lat: 5.676, zoom: 14.3, pitch: 60, bearing: 22 },
    layerFocus: 'industry',
    layout: 'industrial-blueprint',
  },
  {
    id: 'chapter-05',
    number: '05',
    shortTitle: '26 Communities',
    eyebrow: 'CHAPTER 05 · EKISTICS MASTER PLAN (1 → 26)',
    title: 'THE 26 COMMUNITIES',
    subtitle: 'From Community 1 on the Meridian to Community 26 in Kpone.',
    coordinates: "05°39'25\"N · 00°01'30\"W",
    altitudeLabel: 'ALT 3,200 M · METROPOLITAN GRID',
    accentHex: '#54D6E8',
    lead: 'Nowhere else in West Africa do residents locate home simply by number. Tema’s twenty-six communities represent seven decades of evolving African urbanism.',
    paragraphs: [
      'Constantinos Doxiadis’s 1960 Ekistics blueprint structured the original core around nested neighbourhood units, eight hierarchical road classes (from quiet Class I pedestrian footpaths to Class VIII regional highways), and a diagonal street alignment capturing Gulf of Guinea sea breezes.',
      'As the metropolis expanded beyond the original core communities (1–12), western growth across Sakumono and Lashibi formed Communities 13–20 (now administered under Tema West Municipal Assembly, established in March 2018 via L.I. 2317), while northern and eastern expansions created Communities 21–26 reaching into Kpone-Katamanso. Explore every single community in full detail in the interactive directory directly below.',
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
    photoIds: ['community12', 'community17Amadia', 'community19View', 'community24Grid'],
    cameraPose: { lng: -0.022, lat: 5.656, zoom: 12.5, pitch: 54, bearing: -8 },
    layerFocus: 'communities',
    layout: 'communities-showcase',
  },
  {
    id: 'chapter-06',
    number: '06',
    shortTitle: 'The People',
    eyebrow: 'CHAPTER 06 · EVERYDAY ENTERPRISE & IDENTITY',
    title: 'THE PEOPLE',
    subtitle: 'Disciplined by design, animated by Ghanaian warmth and hustle.',
    coordinates: "05°38'41\"N · 00°00'01\"E",
    altitudeLabel: 'ALT 620 M · COMMUNITY 1 CORE',
    accentHex: '#F09D65',
    lead: 'A master plan only becomes a city when its people claim the pavements. Across markets, workshops, docks, and evening junctions, Tema pulses with proud, tight-knit energy.',
    paragraphs: [
      'In Community 1’s central market alleys and along the Fishing Harbour aprons, traders, cart pushers, fishmongers, tailors, and mechanics sustain a bustling commercial ecosystem from sunrise to nightfall. Because Tema brought together Ga indigenes, Volta builders, port engineers, and families from every region of Ghana, its neighbourhoods forged a uniquely cosmopolitan yet deeply loyal identity.',
      'Walk through any community at dusk and you feel that solidarity: neighbours greeting across breeze-block walls, charcoal grills smoking with fresh tilapia and spiced kelewele, and a proud civic banter that has birthed an entire generation of Ghanaian musicians, athletes, and entrepreneurs.',
    ],
    quote: {
      text: 'Built from blueprints drawn in Athens and London, yet given its unmistakable soul by the people of Tema.',
      attribution: 'Human Portrait · Markets, Streets & Workshops',
    },
    metrics: [
      { value: '374K+', label: 'TMA + Tema West Combined', source: '177,924 TMA + 196,224 TWMA (2021)' },
      { value: 'Daily', label: 'Community 1 & Harbour Markets', source: 'Regional produce & seafood exchange' },
      { value: 'Cosmopolitan', label: 'Pan-Ghanaian Identity', source: 'Ga heritage united with national workforce' },
    ],
    photoIds: ['marketTradersWide', 'herringsMarket', 'craftRepair', 'motorwayTollbooth'],
    cameraPose: { lng: -0.001, lat: 5.644, zoom: 15.6, pitch: 64, bearing: 14 },
    layerFocus: 'people',
    layout: 'people-diptych',
  },
  {
    id: 'chapter-07',
    number: '07',
    shortTitle: 'The Coastline',
    eyebrow: 'CHAPTER 07 · GULF OF GUINEA LITTORAL',
    title: 'THE COASTLINE',
    subtitle: 'Atlantic surf, Ramsar wetlands, and wooden fleets at dawn.',
    coordinates: "05°37'30\"N · 00°02'50\"W",
    altitudeLabel: 'ALT 1,250 M · SAKUMONO TO MANHEAN',
    accentHex: '#54D6E8',
    lead: 'Tema’s southern horizon is an ever-changing threshold where ocean swells meet rock sea defences, protected coastal lagoons, and working beaches.',
    paragraphs: [
      'Running eastward from Sakumono along Tema Beach Road, a narrow ribbon of sand, rail tracks, and asphalt separates the rolling Atlantic Ocean from the emerald pools of the Sakumono Lagoon Ramsar Site — an internationally protected coastal wetland sustaining migratory waterbirds and traditional lagoon fishers.',
      'Further east past the deep-water container breakwaters, Chemu Lagoon meets the sea beside Tema Fishing Harbour. Here, vibrant painted wooden canoes ride the morning swell beside deep-sea tuna vessels — keeping Tema’s centuries-old dialogue with the ocean vividly alive.',
    ],
    quote: {
      text: 'One narrow coastal strip holds an entire continent’s contrast: migratory birds on the left, Atlantic rollers on the right, gantry cranes ahead.',
      attribution: 'Littoral Field Notes · Sakumono & Fishing Harbour',
    },
    metrics: [
      { value: 'Ramsar', label: 'Sakumono Protected Wetland', source: 'Internationally designated waterbird habitat' },
      { value: '2 Lagoons', label: 'Sakumono & Chemu Basins', source: 'Framing Tema’s western & eastern edges' },
      { value: 'Canoe Basin', label: 'Artisanal Atlantic Fleet', source: 'Hundreds of traditional wooden canoes' },
    ],
    photoIds: ['sakumonoOcean', 'sakumonoWide', 'fishermenBoats', 'beachRoad'],
    cameraPose: { lng: -0.038, lat: 5.624, zoom: 14.3, pitch: 64, bearing: -44 },
    layerFocus: 'coast',
    layout: 'coastal-drone',
  },
  {
    id: 'chapter-08',
    number: '08',
    shortTitle: 'Culture & Heritage',
    eyebrow: 'CHAPTER 08 · KPLEJOO, HOMOWO & SOUND',
    title: 'CULTURE AND HERITAGE',
    subtitle: 'Ancestral festivals, coastal gastronomy, and the Harbour City sound.',
    coordinates: "05°39'00\"N · 00°01'20\"E",
    altitudeLabel: 'ALT 980 M · CULTURAL CORRIDOR',
    accentHex: '#E5A94C',
    lead: 'Every spring and harvest season, the drums of Kplejoo and Homowo echo from Tema Manhean across the modern city — reminding Tema of the sacred roots beneath its boulevards.',
    paragraphs: [
      'Observed by the indigenous Temamei under the Tema Traditional Council, the annual Kplejoo festival opens the agricultural and fishing cycle with song, libation, and communal reflection, followed later in the year by Homowo — "hooting at hunger" — with traditional kpokpoi and palm-nut soup shared across clan houses. Memory of sacred groves such as the Shajo Tso baobab near the old Meridian endures in local oral history.',
      'On the table, Tema’s maritime bounty defines Ghanaian coastal cuisine: freshly landed red snapper, herring, and grilled tilapia served hot with fermented Ga kenkey, banku, and smoky pepper shito. And in contemporary culture, Tema’s distinctive soundscape has shaped two decades of Ghanaian hiplife, hip-hop, and Afrobeats — turning the Harbour City into a cultural export powerhouse.',
    ],
    quote: {
      text: 'From ancient Kplejoo chants in Manhean to Afrobeats anthems echoing across West Africa, Tema speaks with its own unmistakable cadence.',
      attribution: 'Cultural Chronicle · Heritage & Contemporary Arts',
    },
    metrics: [
      { value: 'Kplejoo', label: 'Signature Ga Festival', source: 'Celebrated annually in Tema Manhean' },
      { value: 'Homowo', label: 'Harvest & Clan Homecoming', source: 'Kpokpoi feast & traditional stool rites' },
      { value: 'Seafood', label: 'Harbour-to-Table Gastronomy', source: 'Snapper, herring, kenkey & banku heritage' },
    ],
    photoIds: ['harbourPanorama', 'canoeCloseup', 'fishingPort', 'harbourMarket'],
    cameraPose: { lng: 0.017, lat: 5.647, zoom: 15.0, pitch: 61, bearing: -16 },
    layerFocus: 'culture',
    layout: 'heritage-panorama',
  },
  {
    id: 'chapter-09',
    number: '09',
    shortTitle: 'Education & Dev',
    eyebrow: 'CHAPTER 09 · SCHOOLS, HEALTH & CIVIC FOUNDATIONS',
    title: 'EDUCATION AND DEVELOPMENT',
    subtitle: 'Investing in generations of engineers, scholars, and civic leaders.',
    coordinates: "05°39'25\"N · 00°01'05\"W",
    altitudeLabel: 'ALT 1,350 M · INSTITUTIONAL BELT',
    accentHex: '#7CC6FE',
    lead: 'A planned industrial city could not endure without world-class schools, technical institutes, and hospitals woven directly into its community fabric.',
    paragraphs: [
      'Founded in 1961 under Dr. Kwame Nkrumah in Community 5, Tema Senior High School (TEMASCO) set the academic standard for the new metropolis. Soon followed Tema Technical Institute (1964, initially supported with Japanese technical aid) training generations of industrial artisans, Chemu Senior High School (1982, Community 4), and Tema Methodist Day SHS (1983, Community 11).',
      'International education took root through SOS-Hermann Gmeiner International College (founded 1990 in Community 6) and Tema International School (founded 2003), while Tema General Hospital (established 1954 in Community 9 to serve early port builders) remains the vital secondary healthcare anchor serving Greater Tema.',
    ],
    quote: {
      text: 'Every planned community placed classrooms within walking distance of home — turning industrial ambition into human capital.',
      attribution: 'Civic Institutions · Schools & Healthcare (1954–Present)',
    },
    metrics: [
      { value: '1961', label: 'TEMASCO Founded (Comm. 5)', source: 'Flagship Category A public SHS' },
      { value: '1964', label: 'Tema Technical Institute', source: 'Premier engineering & vocational training' },
      { value: '1954', label: 'Tema General Hospital (C9)', source: 'Regional public medical referral centre' },
    ],
    photoIds: ['schoolDance', 'fishingPortWide', 'centralMall'],
    cameraPose: { lng: -0.015, lat: 5.656, zoom: 14.5, pitch: 58, bearing: 10 },
    layerFocus: 'education',
    layout: 'civic-grid',
  },
  {
    id: 'chapter-10',
    number: '10',
    shortTitle: 'The Future',
    eyebrow: 'CHAPTER 10 · RAIL, EXPRESSWAYS & CONTINENTAL TRADE',
    title: 'THE FUTURE',
    subtitle: 'Intermodal steel, expanded motorways, and an AfCFTA horizon.',
    coordinates: "05°42'15\"N · 00°01'10\"E",
    altitudeLabel: 'ALT 2,200 M · EASTERN GROWTH CORRIDOR',
    accentHex: '#54D6E8',
    lead: 'Seven decades after ground broke on the harbour, Tema is scaling again — connecting deep-water shipping berths directly to standard-gauge rail, expanded expressways, and eastern planned housing.',
    paragraphs: [
      'The multi-tier Tema Motorway Interchange (completed 2020) and the 27.7-kilometre Accra–Tema Motorway reconstruction programme are re-engineering the historic 1965 concrete corridor for 21st-century freight and commuter volume.',
      'Simultaneously, the 96.7-kilometre Tema–Mpakadan Standard-Gauge Railway opens an inland intermodal corridor linking Tema Port toward Volta Lake and the Ghana–Burkina Faso trade axis — while TDC’s expanding eastern frontier in Communities 24, 25, and 26 (including the Kpone Affordable Housing Project) prepares Greater Tema to serve as a logistics and manufacturing capital under the African Continental Free Trade Area (AfCFTA).',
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
    photoIds: ['motorway', 'motorwayNight', 'community11Presec'],
    cameraPose: { lng: 0.014, lat: 5.698, zoom: 13.0, pitch: 62, bearing: 32 },
    layerFocus: 'future',
    layout: 'future-corridor',
  },
];
