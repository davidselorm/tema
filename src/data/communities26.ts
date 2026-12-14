export type MunicipalityType =
  | 'Tema Metropolitan Assembly'
  | 'Tema West Municipal Assembly'
  | 'Kpone-Katamanso Municipal Assembly'
  | 'Ashaiman Municipal Assembly';

export type CommunitySector =
  | 'Core Metropolis (1–12)'
  | 'Tema West Corridor (13–20)'
  | 'Northern & Eastern Expansion (21–26)';

export interface CommunityRecord {
  number: number;
  id: string;
  name: string;
  shortName: string;
  municipality: MunicipalityType;
  municipalityNote: string;
  sector: CommunitySector;
  lat: number;
  lng: number;
  dms: string;
  geographicalPosition: string;
  geographicalDescription: string;
  roadsAndJunctions: string[];
  residentialAndCommercial: string;
  landmarks: string[];
  schoolsAndInstitutions: string[];
  marketsAndShopping: string[];
  recreationalSpaces: string[];
  historicalBackground: string;
  interestingFacts: string[];
  /** Unique authentic photo IDs from mediaArchive.ts assigned exclusively to this community */
  photoIds: string[];
  /** Honest field photography archive note where open licensed imagery is still sparse */
  photographyNote: string;
}

export const COMMUNITIES_26: CommunityRecord[] = [
  {
    number: 1,
    id: 'community-1',
    name: 'Community 1',
    shortName: 'C1',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Historic core of Tema Metropolitan Assembly (Tema Central / Tema East axis).',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6448,
    lng: 0.0003,
    dms: "05°38'41\"N · 00°00'01\"E",
    geographicalPosition: 'South-central Tema, directly north of Tema Harbour on Longitude 0°00′E.',
    geographicalDescription:
      'Community 1 forms the historic civic and commercial anchor of modern Tema, positioned immediately inland from the deep-water harbour and bisected directly by the Greenwich Prime Meridian.',
    roadsAndJunctions: [
      'Harbour Road (connecting Port Gate to Central Tema)',
      'Meridian Road & Meridian Roundabout',
      'Community 1 Commercial Spine & Site access streets',
    ],
    residentialAndCommercial:
      'Dense mixed-use downtown combining early modernist low-rise courtyard flats ("Sites") with Tema’s busiest retail arcades, banking halls, shipping agencies, and municipal transit stations.',
    landmarks: [
      'Greenwich Meridian Monument (Presbyterian Church precinct, 0°00′E)',
      'Tema Community Centre & Civic Square',
      'Tema Central Post Office & Banking District',
      'Tema Sports Stadium (adjacent western edge)',
    ],
    schoolsAndInstitutions: [
      'Community 1 Site basic & junior high public schools',
      'Tema Metropolitan Assembly (TMA) administrative offices',
      'Ghana Commercial & maritime clearing institutions',
    ],
    marketsAndShopping: [
      'Tema Community 1 Market (largest daily fresh produce & goods market in TMA)',
      'Tema Central Mall (adjacent commercial corridor)',
      'Site retail arcades & bookshops',
    ],
    recreationalSpaces: [
      'Tema Sports Stadium (community football & athletics)',
      'Community 1 Centre courtyard & coastal breeze avenues',
    ],
    historicalBackground:
      'Built in the late 1950s under the Tema Development Corporation (TDC) with modernist layouts influenced by Maxwell Fry, Jane Drew, Theodore S. Clerk, and Constantinos Doxiadis to house port workers and establish the new city’s civic heart.',
    interestingFacts: [
      'Longitude 0°00′ (the Prime Meridian) passes directly through Community 1.',
      'Subdivided internally into numbered "Sites" preserving original mid-century pedestrian-first neighbourhood blocks.',
    ],
    photoIds: ['aerialC01', 'cityscapeGphaTower', 'aerialGreenwichMeridian', 'aerialTemaSportsStadium', 'calabashAsana', 'cityView'],
    photographyNote:
      '6 verified plates: sub-meter aerials of Community 1, Greenwich Meridian 0°00E & Tema Sports Stadium, plus elevated GPHA Tower cityscape, cultural calabash showcase, and street documentary photography.',
  },
  {
    number: 2,
    id: 'community-2',
    name: 'Community 2',
    shortName: 'C2',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote:
      'Municipal capital of Tema West Municipal Assembly (carved from TMA in March 2018 under L.I. 2317).',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6323,
    lng: -0.0174,
    dms: "05°37'56\"N · 00°01'03\"W",
    geographicalPosition: 'Southwest coastal core, immediately west of Community 1 and north of the Gulf of Guinea.',
    geographicalDescription:
      'Bordered by the Atlantic coastal corridor to the south and Community 5 to the north, Community 2 features structured residential flats, broad avenues, and major civic and commercial nodes serving western Tema.',
    roadsAndJunctions: [
      'Tema Beach Road (southern coastal arterial)',
      'BBC Junction / Community 2 Traffic Light',
      'Aggrey Road & Halcrow corridor',
    ],
    residentialAndCommercial:
      'Established residential neighbourhood anchored by iconic mid-century apartment blocks ("Italian Flats") alongside a lively commercial belt of eateries, banks, pharmacies, and municipal offices.',
    landmarks: [
      'Tema West Municipal Assembly (TWMA) Headquarters',
      'Historic "Italian Flats" residential blocks',
      'Halcrow neighbourhood precinct',
      'BBC commercial junction',
    ],
    schoolsAndInstitutions: [
      'Community 2 public primary & junior high schools',
      'Tema West Municipal administrative offices',
    ],
    marketsAndShopping: [
      'Community 2 Market & BBC commercial strip',
      'Neighbourhood supermarkets and evening food spots',
    ],
    recreationalSpaces: [
      'Community parks & coastal promenade access along Beach Road',
      'Neighbourhood football pitches & social clubs',
    ],
    historicalBackground:
      'Planned early in Tema’s construction to accommodate port engineers, contractors, and technical personnel — including the Italian construction teams associated with the Italian Flats.',
    interestingFacts: [
      'Designated capital of Tema West Municipal Assembly upon its creation in 2018.',
      'Named precincts such as Halcrow recall Sir William Halcrow & Partners, engineers of the Port of Tema.',
    ],
    photoIds: ['aerialC02'],
    photographyNote:
      '1 verified sub-meter Esri/Maxar aerial plate. High-priority local commissioning recommended for Italian Flats architecture, TWMA HQ, and BBC Junction street photography.',
  },
  {
    number: 3,
    id: 'community-3',
    name: 'Community 3',
    shortName: 'C3',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote:
      'Part of Tema West Municipal Assembly (since March 2018 under L.I. 2317), bordering the Atlantic coast.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6259,
    lng: -0.0306,
    dms: "05°37'33\"N · 00°01'50\"W",
    geographicalPosition: 'Coastal southwest Tema, lying between Community 2 and the Sakumono Lagoon eastern outlet.',
    geographicalDescription:
      'A breezy coastal residential community hugging the Gulf of Guinea shoreline and Beach Road, bridging central Tema’s urban blocks with the eastern margin of the Sakumono Ramsar wetland.',
    roadsAndJunctions: [
      'Tema Beach Road (coastal east–west link toward Nungua & Accra)',
      'Community 3 access avenues linking inland toward Community 6',
    ],
    residentialAndCommercial:
      'Predominantly residential coastal quarters including Dzata-Bu, complemented by hospitality guesthouses, seaside food spots, and small convenience commerce.',
    landmarks: [
      'Dzata-Bu coastal precinct',
      'Eastern coastal approach to Sakumono Lagoon',
    ],
    schoolsAndInstitutions: [
      'Community 3 basic & junior high cluster schools',
    ],
    marketsAndShopping: [
      'Local neighbourhood convenience shops & roadside produce stalls',
    ],
    recreationalSpaces: [
      'Atlantic coastal shoreline & sea-breeze views along Beach Road',
    ],
    historicalBackground:
      'Engineered during Tema’s early southern residential rollout to house maritime, administrative, and technical households along the breezy coastal terrace.',
    interestingFacts: [
      'Experiences some of the strongest continuous onshore Gulf of Guinea breezes in the Greater Tema area.',
      'Directly links the historic harbour coast with the Sakumono coastal wetland corridor.',
    ],
    photoIds: ['aerialC03', 'beachHorseriders', 'coastSeawall', 'portHorizon'],
    photographyNote:
      '4 verified plates: sub-meter coastal aerial plus authentic Tema Atlantic beachfront horse-riders, granite sea defence, and canoe-to-Terminal 3 shoreline photography.',
  },
  {
    number: 4,
    id: 'community-4',
    name: 'Community 4',
    shortName: 'C4',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Central residential & commercial precinct inside Tema Metropolitan Assembly.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6565,
    lng: -0.0079,
    dms: "05°39'24\"N · 00°00'29\"W",
    geographicalPosition: 'Central TMA, north of Community 1 and immediately west of the Heavy Industrial / Harbour Road axis.',
    geographicalDescription:
      'A bustling, tightly integrated Doxiadis-era community combining walkable residential lanes, major educational campuses, and one of central Tema’s most active commercial squares.',
    roadsAndJunctions: [
      'Harbour Road / Hospital Road arterial border',
      'Community 4 Shopping Centre & Night Market junction',
    ],
    residentialAndCommercial:
      'High-energy residential blocks interwoven with retail plazas, electronics & telecom shops, pharmacies, cafés, and evening food markets.',
    landmarks: [
      'Chemu Senior High / Technical School (est. 1982)',
      'Community 4 Commercial Square & Night Market',
    ],
    schoolsAndInstitutions: [
      'Chemu Senior High School (public mixed SHS, established 1982)',
      'Community 4 public basic & preparatory schools',
    ],
    marketsAndShopping: [
      'Community 4 Night Market & daytime commercial square',
      'Supermarkets, banking branches & retail plazas',
    ],
    recreationalSpaces: [
      'Community 4 neighbourhood open greens & school sports fields',
    ],
    historicalBackground:
      'Developed during Tema’s industrial surge in the 1960s, housing staff of industrial anchors including VALCO and port enterprises inside Constantinos Doxiadis’s nested neighbourhood unit blueprint.',
    interestingFacts: [
      'Home to Chemu Senior High School, one of Tema’s flagship public second-cycle institutions.',
      'Its diagonal street orientation reflects Doxiadis’s Ekistics micro-climate wind strategy.',
    ],
    photoIds: ['aerialC04'],
    photographyNote:
      '1 verified sub-meter aerial plate illustrating Doxiadis wind-aligned blocks and Chemu SHS. High-priority local commissioning recommended for campus and Community 4 Night Market photography.',
  },
  {
    number: 5,
    id: 'community-5',
    name: 'Community 5',
    shortName: 'C5',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote:
      'Spans the administrative seam between Tema West Municipal Assembly and Tema Metropolitan Assembly (parts placed under TWMA under L.I. 2317).',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6434,
    lng: -0.0151,
    dms: "05°38'36\"N · 00°00'54\"W",
    geographicalPosition: 'West-central Tema, directly north of Community 2 and west of Community 1.',
    geographicalDescription:
      'An established institutional and residential quarter famed for its broad tree-lined avenues, historic corporate staff bungalows, and Ghana’s premier public secondary school in Tema.',
    roadsAndJunctions: [
      'Community 5 main avenue & Kaiser junction',
      'Connections linking Community 2, Community 6, and Community 1',
    ],
    residentialAndCommercial:
      'Serene residential enclave containing historic corporate estates (Kaiser / VALCO housing and railway quarters) alongside local commercial strips and offices.',
    landmarks: [
      'Tema Senior High School — TEMASCO (founded 1961)',
      'Kaiser Bungalows & Railway Quarters heritage precincts',
      'WAEC Tema examination hall proximity',
    ],
    schoolsAndInstitutions: [
      'Tema Senior High School (TEMASCO — Category A public school founded 1961 under Kwame Nkrumah)',
      'Community 5 basic & preparatory schools',
    ],
    marketsAndShopping: [
      'Neighbourhood retail clusters & convenience stores along main avenues',
    ],
    recreationalSpaces: [
      'Historic social club grounds (including legacy Vera Club area) & TEMASCO sports grounds',
    ],
    historicalBackground:
      'Built to house senior industrial and rail personnel alongside Tema’s flagship post-independence secondary school, TEMASCO, commissioned in 1961.',
    interestingFacts: [
      'TEMASCO (Tema Secondary School) was established in 1961 by President Kwame Nkrumah as part of the new city’s civic foundation.',
      'The Kaiser area reflects the historic American Kaiser Aluminum partnership that built the VALCO smelter.',
    ],
    photoIds: ['aerialC05', 'aerialTemascoCampus'],
    photographyNote:
      '2 verified ultra-detail aerial plates capturing Community 5 and TEMASCO (est. 1961). High-priority local commissioning recommended for TEMASCO facades and Kaiser Bungalows.',
  },
  {
    number: 6,
    id: 'community-6',
    name: 'Community 6',
    shortName: 'C6',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Prestigious central-west residential community inside Tema Metropolitan Assembly.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6508,
    lng: -0.0199,
    dms: "05°39'03\"N · 00°01'12\"W",
    geographicalPosition: 'West-central TMA, bordered by Community 5, Community 10, and Community 11.',
    geographicalDescription:
      'Known for low-density standalone homes, mature shade trees, and calm paved crescents, Community 6 is one of Tema’s most distinguished residential and international education enclaves.',
    roadsAndJunctions: [
      'Community 6 main boulevard linking to Community 11 & Community 5',
      'Access corridors toward Harbour Road & Hospital Road',
    ],
    residentialAndCommercial:
      'Primarily serene upper-tier residential homes and institutional campuses, with discreet neighbourhood shops, clinics, and churches.',
    landmarks: [
      'SOS-Hermann Gmeiner International College (SOS-HGIC, est. 1990)',
      'SOS Children’s Village Tema',
    ],
    schoolsAndInstitutions: [
      'SOS-Hermann Gmeiner International College (prestigious Pan-African IB boarding college founded 1990)',
      'Community 6 basic & international preparatory schools',
    ],
    marketsAndShopping: [
      'Local community mini-markets & boutique retail services',
    ],
    recreationalSpaces: [
      'Tree-lined walking crescents, green buffers & campus athletic fields',
    ],
    historicalBackground:
      'Laid out within Doxiadis’s low-density family housing sector and elevated internationally in 1990 with the opening of SOS-Hermann Gmeiner International College.',
    interestingFacts: [
      'SOS-HGIC draws high-achieving scholarship and international students from across Africa to Tema.',
      'Widely regarded for preserving the tranquil, garden-city greenery envisioned in Tema’s early planning.',
    ],
    photoIds: ['aerialC06'],
    photographyNote:
      '1 verified sub-meter aerial plate revealing the circular SOS-HGIC campus, athletics track, and garden crescents. High-priority local commissioning recommended for architectural ground photography.',
  },
  {
    number: 7,
    id: 'community-7',
    name: 'Community 7',
    shortName: 'C7',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Core residential & technical-education community within Tema Metropolitan Assembly.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6647,
    lng: -0.0112,
    dms: "05°39'53\"N · 00°00'40\"W",
    geographicalPosition: 'Central-north TMA, situated between Community 4 to the south, Community 8 to the north, and the Industrial Area to the east.',
    geographicalDescription:
      'A vibrant, well-connected mid-century residential quarter directly bordering Tema’s technical training institutions and industrial access avenues.',
    roadsAndJunctions: [
      'Community 7 – Community 8 boundary avenue',
      'Industrial Area / Hospital Road connector',
    ],
    residentialAndCommercial:
      'Dense, lively neighbourhood housing combined with local markets, tailors, barbershops, dining spots, and service enterprises.',
    landmarks: [
      'Tema Technical Institute (adjacent Community 7 / Heavy Industrial boundary, est. 1964)',
      'Community 7 commercial node & utility stations',
    ],
    schoolsAndInstitutions: [
      'Tema Technical Institute (TTI — founded 1964, premier engineering & vocational institute)',
      'Community 7 public primary & JHS cluster schools',
    ],
    marketsAndShopping: [
      'Community 7 daily neighbourhood market & local commercial strip',
    ],
    recreationalSpaces: [
      'Community 7 neighbourhood parks & informal youth football pitches',
    ],
    historicalBackground:
      'Built during the 1960s expansion wave to accommodate Tema’s growing technical, manufacturing, and civil service workforce within walking distance of industrial employers.',
    interestingFacts: [
      'Borders Tema Technical Institute, originally initiated with Japanese partnership in 1964 as a textile and technical training centre.',
    ],
    photoIds: ['aerialC07', 'community7Freight'],
    photographyNote:
      '2 verified plates: sub-meter aerial plate plus high-resolution ground freight logistics photography along Community 7 industrial arterial. Medium-priority commissioning recommended for Tema Technical Institute.',
  },
  {
    number: 8,
    id: 'community-8',
    name: 'Community 8',
    shortName: 'C8',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Established central-north residential community in Tema Metropolitan Assembly.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6706,
    lng: -0.013,
    dms: "05°40'14\"N · 00°00'47\"W",
    geographicalPosition: 'North-central TMA, between Community 7 to the south and Community 9 / Motorway Interchange to the north.',
    geographicalDescription:
      'A classic Doxiadis residential community combining orderly family housing blocks, neighbourhood markets, and quick arterial connections toward both the Motorway and Tema Harbour.',
    roadsAndJunctions: [
      'Community 8 – Community 9 dividing arterial',
      'Direct feeder routes into Harbour Road & Motorway Interchange',
    ],
    residentialAndCommercial:
      'Predominantly residential family compounds and TDC-planned duplexes with active corner commerce, clinics, and Community 8 Market.',
    landmarks: [
      'Community 8 Police Station & civic hub',
      'Community 8 Market precinct',
    ],
    schoolsAndInstitutions: [
      'Community 8 public basic schools & neighbourhood early-childhood centres',
    ],
    marketsAndShopping: [
      'Community 8 Market & local retail lanes',
    ],
    recreationalSpaces: [
      'Neighbourhood green courts & community sports grounds',
    ],
    historicalBackground:
      'Constructed as part of the original inner-ring northern expansion of Tema’s master plan, maintaining green pedestrian buffers inside superblocks.',
    interestingFacts: [
      'Acts as a central residential bridge between Tema’s original harbour communities and the northern Motorway gateway.',
    ],
    photoIds: ['aerialC08'],
    photographyNote:
      '1 verified sub-meter aerial plate mapping Community 8 nested inner-ring residential courtyards. High-priority local commissioning recommended for streetscapes and Community 8 Market.',
  },
  {
    number: 9,
    id: 'community-9',
    name: 'Community 9',
    shortName: 'C9',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Northern gateway community of Tema Metropolitan Assembly, directly south of the N1 Motorway.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6792,
    lng: -0.0166,
    dms: "05°40'45\"N · 00°01'00\"W",
    geographicalPosition: 'Northern TMA, hugging the south side of the Accra–Tema Motorway and adjacent to Tema General Hospital.',
    geographicalDescription:
      'Strategically anchored at Tema’s northern highway threshold, Community 9 blends residential neighbourhoods with major regional healthcare, Light Industrial Area enterprises, and highway transport logistics.',
    roadsAndJunctions: [
      'Tema Motorway Interchange (N1 Accra–Tema Motorway terminus)',
      'Hospital Road (linking Tema General Hospital southward)',
      'Community 9 Light Industrial access roads',
    ],
    residentialAndCommercial:
      'Dynamic mix of planned family housing, auto & engineering workshops in the adjacent Light Industrial Area, commercial depots, and healthcare services.',
    landmarks: [
      'Tema General Hospital (established 1954 — major regional referral hospital)',
      'Tema Motorway Stack Interchange (northern edge, completed 2020)',
      'Tema Light Industrial Area (adjacent western-northern belt)',
    ],
    schoolsAndInstitutions: [
      'Tema General Hospital medical & nursing referral services',
      'Community 9 public basic & private schools',
    ],
    marketsAndShopping: [
      'Community 9 Market & Light Industrial trade supplies',
    ],
    recreationalSpaces: [
      'Tree-lined residential avenues & community grounds',
    ],
    historicalBackground:
      'Tema General Hospital was originally founded in 1954 to treat workers constructing the Port of Tema and has grown alongside Community 9 into the primary public medical referral centre for the metropolis.',
    interestingFacts: [
      'Tema General Hospital predates Ghana’s 1957 independence, opening in 1954 during early port works.',
      'Directly meets the multi-tier Tema Motorway Interchange connecting Accra, Ashaiman, and the eastern ECOWAS highway.',
    ],
    photoIds: ['aerialC09', 'aerialTemaGeneralHospital', 'aerialMotorwayInterchange', 'community9RoastMural'],
    photographyNote:
      '4 verified plates: ultra-detail aerials of Community 9, Tema General Hospital (1954), and the N1 Motorway Stack Interchange, plus authentic underpass street-mural photography.',
  },
  {
    number: 10,
    id: 'community-10',
    name: 'Community 10',
    shortName: 'C10',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Western low-density residential community within Tema Metropolitan Assembly.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6568,
    lng: -0.0239,
    dms: "05°39'25\"N · 00°01'26\"W",
    geographicalPosition: 'West-central TMA, sitting between Community 6, Community 11, and the Sakumono wetland valley.',
    geographicalDescription:
      'An upscale, calm residential precinct distinguished by spacious walled family residences, quiet avenues, and elevated western margins looking out toward the Sakumono Lagoon drainage basin.',
    roadsAndJunctions: [
      'Community 10 – Community 11 connecting avenue',
      'Feeders east toward Community 4 & Harbour Road',
    ],
    residentialAndCommercial:
      'Low-density, serene residential neighbourhood with discreet boutique retail, private clinics, and professional offices.',
    landmarks: [
      'Western residential ridge overlooking Sakumono Ramsar wetland valley',
    ],
    schoolsAndInstitutions: [
      'Private preparatory schools & educational tutoring centres',
    ],
    marketsAndShopping: [
      'Neighbourhood mini-marts and nearby Community 11 retail corridors',
    ],
    recreationalSpaces: [
      'Quiet residential walking loops & natural wetland vistas along the western slope',
    ],
    historicalBackground:
      'Planned by TDC within the western residential tier to provide spacious standalone plots separated from heavy industrial activity to the east.',
    interestingFacts: [
      'Visible directly across the Sakumono wetland channel from Community 11’s 7th Lane vantage points.',
    ],
    photoIds: ['aerialC10'],
    photographyNote:
      '1 verified sub-meter aerial plate showing Community 10 low-density avenues sloping toward the Sakumono wetland basin. High-priority local commissioning recommended for residential street photography.',
  },
  {
    number: 11,
    id: 'community-11',
    name: 'Community 11',
    shortName: 'C11',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Vibrant residential, educational, and retail community in Tema Metropolitan Assembly.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.664,
    lng: -0.0272,
    dms: "05°39'50\"N · 00°01'38\"W",
    geographicalPosition: 'West-central TMA, north of Community 10 and south of Community 12, bordering the Sakumono Ramsar wetland valley.',
    geographicalDescription:
      'A lively, sought-after planned community pairing tree-shaded numbered residential lanes with active modern retail strips, flagship mission education, and sweeping views over the Sakumono wetland.',
    roadsAndJunctions: [
      'Hospital Road / Community 11 Main Spine',
      '7th Lane & numbered residential cross-streets',
      'Link northward to Community 12 Roundabout',
    ],
    residentialAndCommercial:
      'Thriving blend of established middle-to-upper-income residences, restaurants, supermarkets, banks, and the Community 11 commercial centre.',
    landmarks: [
      'Tema Methodist Day Senior High School (est. October 1983)',
      'Community 11 Mall & commercial strip',
      '7th Lane / PRESEC wetland lookout over Sakumono Ramsar Site',
    ],
    schoolsAndInstitutions: [
      'Tema Methodist Day Senior High School (first second-cycle mission SHS in Tema, est. 1983)',
      'Community 11 public & private preparatory institutions',
    ],
    marketsAndShopping: [
      'Community 11 Shopping Mall & dining strip',
      'Neighbourhood fresh produce vendors & pharmacies',
    ],
    recreationalSpaces: [
      'Wetland edge vistas along 7th Lane & local fitness/sports clubs',
    ],
    historicalBackground:
      'Developed as part of Tema’s second-wave western communities and anchored civically by Tema Methodist Day SHS in 1983.',
    interestingFacts: [
      'Tema Methodist Day Senior High School was established in October 1983 as the metropolis’s first mission second-cycle school.',
      'Its western edge affords direct panoramas into the protected Sakumono Ramsar bird sanctuary.',
    ],
    photoIds: ['aerialC11', 'artisanColor', 'sakumonoRamsarPano', 'aerialSakumonoCity'],
    photographyNote:
      '4 verified plates: sub-meter aerial, William Amo residential craft portrait, 6.3K Ramsar reflection panorama, and 4K drone overview spanning the Sakumono edge.',
  },
  {
    number: 12,
    id: 'community-12',
    name: 'Community 12',
    shortName: 'C12',
    municipality: 'Tema Metropolitan Assembly',
    municipalityNote: 'Northwestern core community within Tema Metropolitan Assembly, near the N1 Motorway.',
    sector: 'Core Metropolis (1–12)',
    lat: 5.6704,
    lng: -0.0321,
    dms: "05°40'13\"N · 00°01'56\"W",
    geographicalPosition: 'Northwestern TMA, immediately north of Community 11 and south of the Accra–Tema Motorway corridor.',
    geographicalDescription:
      'Marked by its celebrated central roundabout, Community 12 anchors the northwestern edge of Tema’s classic inner 12-community plan, bridging tranquil residential crescents with regional highway arteries.',
    roadsAndJunctions: [
      'Community 12 Roundabout (major northwestern landmark junction)',
      'Hospital Road extension toward Tema General Hospital & Motorway',
    ],
    residentialAndCommercial:
      'Well-ordered TDC residential plots paired with thriving commercial corners, hospitality venues, offices, and transit hubs around the roundabout.',
    landmarks: [
      'Tema Community 12 Roundabout',
      'Gateway access toward Tema General Hospital & Community 11',
    ],
    schoolsAndInstitutions: [
      'Community 12 basic & private preparatory schools',
    ],
    marketsAndShopping: [
      'Commercial shops, eateries & convenience hubs encircling Community 12 Roundabout',
    ],
    recreationalSpaces: [
      'Quiet inner-block green lanes & neighbourhood social venues',
    ],
    historicalBackground:
      'Formed the outer northwestern boundary of Tema’s original 12-community core blueprint before metropolitan growth expanded further west across the Sakumono basin and north of the Motorway.',
    interestingFacts: [
      'Community 12 Roundabout is one of the most recognizable navigational reference points in western TMA.',
    ],
    photoIds: ['aerialC12'],
    photographyNote:
      '1 verified sub-meter aerial plate centred on Community 12 and its northwestern roundabout. High-priority local commissioning recommended for clean architectural twilight photography.',
  },
  {
    number: 13,
    id: 'community-13',
    name: 'Community 13 (Sakumono Estate)',
    shortName: 'C13',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote:
      'Part of Tema West Municipal Assembly (carved from TMA in 2018); widely synonymous with Sakumono Estate.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6205,
    lng: -0.0579,
    dms: "05°37'14\"N · 00°03'29\"W",
    geographicalPosition: 'Southwestern Tema West, bordering Sakumono Lagoon Ramsar Site to the east and the Atlantic coast to the south.',
    geographicalDescription:
      'Known widely as Sakumono Estate, Community 13 is one of Greater Tema’s best-known coastal residential estates — positioned right beside the Sakumono Ramsar wetland and minutes from Sakumono Beach.',
    roadsAndJunctions: [
      'Sakumono Estate Broadway & Beach Road corridor',
      'Link northward toward Lashibi & Spintex Road',
    ],
    residentialAndCommercial:
      'Large planned estate housing (SHC / TDC residential layouts), guesthouses, coastal restaurants, supermarkets, and banking branches.',
    landmarks: [
      'Sakumono Lagoon Ramsar Wetland (eastern boundary)',
      'Sakumono Beach littoral',
      'Proximity to Regional Maritime University (just west across the Nungua boundary)',
    ],
    schoolsAndInstitutions: [
      'Sakumono Estate basic & international schools',
      'Close corridor access to Regional Maritime University (Nungua border)',
    ],
    marketsAndShopping: [
      'Sakumono Estate commercial strip, supermarkets & community market',
    ],
    recreationalSpaces: [
      'Sakumono Beach shoreline & Ramsar wetland birdwatching trails',
    ],
    historicalBackground:
      'Planned as the southwestern coastal residential expansion of the Tema Acquisition Area, evolving into a bustling seaside town anchored by Sakumono Estate.',
    interestingFacts: [
      'Directly adjoins the internationally protected Sakumono Lagoon Ramsar Site — a critical migratory waterbird sanctuary.',
    ],
    photoIds: ['aerialC13', 'sakumonoOcean', 'sakumonoSavannah', 'sakumonoRamsarWater', 'aerialSakumonoLagoon', 'historicArchive'],
    photographyNote:
      '6 verified plates: sub-meter aerials, two 4K coastal drone panoramas, serene Ramsar wetland waters, and the 1911 UK National Archives plate of Sacoom (Sakumono).',
  },
  {
    number: 14,
    id: 'community-14',
    name: 'Community 14',
    shortName: 'C14',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Western residential sector inside Tema West Municipal Assembly, north of Sakumono Estate.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6323,
    lng: -0.0583,
    dms: "05°37'56\"N · 00°03'30\"W",
    geographicalPosition: 'Southwestern Tema West, immediately north of Community 13 (Sakumono) and adjacent to Klagon & Lashibi.',
    geographicalDescription:
      'A growing residential precinct linking coastal Sakumono northward toward the Klagon and Lashibi urban corridor inside Tema West.',
    roadsAndJunctions: [
      'Sakumono – Klagon connecting road',
      'Feeders east toward Sakumono Lagoon & west toward Lashibi',
    ],
    residentialAndCommercial:
      'Primarily detached residential homes, gated estates, and local convenience retail along arterial edges.',
    landmarks: [
      'Klagon – Sakumono transitional corridor',
    ],
    schoolsAndInstitutions: [
      'Local private basic schools & faith-based learning centres',
    ],
    marketsAndShopping: [
      'Neighbourhood retail shops & nearby Sakumono/Lashibi commercial nodes',
    ],
    recreationalSpaces: [
      'Proximity to Sakumono coastal strip & wetland ecology',
    ],
    historicalBackground:
      'Demarcated within TDC’s western expansion zone as residential demand grew westward from central Tema toward Accra.',
    interestingFacts: [
      'Strategically bridges coastal Tema West with the inland Spintex–Lashibi residential belt.',
    ],
    photoIds: ['aerialC14', 'aerialTemaGolfClub'],
    photographyNote:
      '2 verified sub-meter aerial plates covering Community 14 and the adjacent Tema Country Golf Club fairways. High-priority local commissioning recommended for streetscapes.',
  },
  {
    number: 15,
    id: 'community-15',
    name: 'Community 15',
    shortName: 'C15',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Southwestern suburban community inside Tema West Municipal Assembly (Lashibi / Greda corridor).',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6266,
    lng: -0.0703,
    dms: "05°37'36\"N · 00°04'13\"W",
    geographicalPosition: 'Far southwestern Tema West, west of Sakumono Estate near Greda Estates and the Nungua boundary.',
    geographicalDescription:
      'A dense suburban residential zone sitting at the southwestern doorstep of Tema West where Greater Tema meets the Ledzokuku / Teshie-Nungua metropolitan edge.',
    roadsAndJunctions: [
      'Nungua Barrier – Sakumono / Lashibi access corridors',
      'Connections toward Junction Mall & Beach Road',
    ],
    residentialAndCommercial:
      'Established residential estates, family houses, and vibrant roadside convenience shops and clinics.',
    landmarks: [
      'Proximity to Greda Estates & Nungua–Sakumono gateway',
    ],
    schoolsAndInstitutions: [
      'Neighbourhood primary & private preparatory schools',
    ],
    marketsAndShopping: [
      'Local shops & close access to Sakumono and Junction Mall retail centres',
    ],
    recreationalSpaces: [
      'Easy access to the Atlantic beaches of Sakumono & Nungua',
    ],
    historicalBackground:
      'Part of the southwestern suburban build-out across the Tema Acquisition frontier during the late 20th-century residential boom.',
    interestingFacts: [
      'Forms the southwestern hinge connecting Greater Tema’s numbered communities to eastern Accra.',
    ],
    photoIds: ['aerialC15'],
    photographyNote:
      '1 verified sub-meter aerial plate of southwestern Community 15 near Greda Estates. High-priority local commissioning recommended for street-level residential photography.',
  },
  {
    number: 16,
    id: 'community-16',
    name: 'Community 16',
    shortName: 'C16',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Key Lashibi residential community administered by Tema West Municipal Assembly.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6391,
    lng: -0.0696,
    dms: "05°38'21\"N · 00°04'11\"W",
    geographicalPosition: 'Western Tema West, anchored inside the Lashibi residential enclave north of Community 15.',
    geographicalDescription:
      'A prominent contemporary suburban community in Lashibi featuring modern detached homes, gated developments, and busy retail arteries serving commuters between Tema and Accra.',
    roadsAndJunctions: [
      'Lashibi Road (major commuter link between Beach Road & Spintex)',
      'Community 16 – Community 17 connecting avenues',
    ],
    residentialAndCommercial:
      'Well-developed middle-to-upper-income residential estates backed by growing retail strips, supermarkets, pharmacies, and service hubs.',
    landmarks: [
      'Lashibi residential & commercial corridor',
    ],
    schoolsAndInstitutions: [
      'Established private basic & international preparatory schools in Lashibi',
    ],
    marketsAndShopping: [
      'Lashibi roadside shopping plazas & convenience supermarkets',
    ],
    recreationalSpaces: [
      'Neighbourhood fitness centres, hospitality lounges & nearby coastal beaches',
    ],
    historicalBackground:
      'Grew rapidly from the 1990s onward as planned Tema expanded into the Lashibi corridor, later incorporated into Tema West Municipal Assembly in 2018.',
    interestingFacts: [
      'Together with Communities 17 and 18, forms one of Greater Accra’s fastest-growing commuter corridors.',
    ],
    photoIds: ['aerialC16', 'aerialLashibi'],
    photographyNote:
      '2 verified sub-meter aerial plates covering Community 16 and the surrounding Lashibi commuter belt. High-priority local commissioning recommended for Lashibi street photography.',
  },
  {
    number: 17,
    id: 'community-17',
    name: 'Community 17',
    shortName: 'C17',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Suburban commercial & residential precinct inside Tema West Municipal Assembly.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6378,
    lng: -0.0706,
    dms: "05°38'16\"N · 00°04'14\"W",
    geographicalPosition: 'Western Tema West, bordering Community 16, Lashibi, and Community 18 along the Spintex-bound corridor.',
    geographicalDescription:
      'A lively suburban hub blending modern planned residential estates with active neighbourhood retail plazas like Amadia Shopping Centre.',
    roadsAndJunctions: [
      'Community 17 – Lashibi commercial road',
      'Feeder routes linking northward to Community 18 & Spintex Road',
    ],
    residentialAndCommercial:
      'Mix of private residences, gated townhouses, retail centres, dining venues, and everyday commercial services.',
    landmarks: [
      'Amadia Shopping Centre (Community 17)',
    ],
    schoolsAndInstitutions: [
      'Private basic & preparatory schools serving Tema West families',
    ],
    marketsAndShopping: [
      'Amadia Shopping Centre & surrounding Community 17 retail strip',
    ],
    recreationalSpaces: [
      'Community hospitality & dining spots across the Lashibi–C17 strip',
    ],
    historicalBackground:
      'Developed as part of the western suburban extensions of Tema under TDC frameworks and formally placed under Tema West Municipal Assembly in 2018 (L.I. 2317).',
    interestingFacts: [
      'Features growing retail infrastructure such as Amadia Shopping Centre serving western Tema residents.',
    ],
    photoIds: ['aerialC17', 'community17AmadiaClean'],
    photographyNote:
      '2 verified plates: sub-meter aerial plate paired with sunlit 4K architectural facade photography of Amadia Shopping Centre in Community 17.',
  },
  {
    number: 18,
    id: 'community-18',
    name: 'Community 18',
    shortName: 'C18',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Major western commuter and residential hub inside Tema West Municipal Assembly.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6471,
    lng: -0.0708,
    dms: "05°38'50\"N · 00°04'15\"W",
    geographicalPosition: 'Western Tema West, bordering Spintex Road to the northwest and Community 17 / 19 to the south and east.',
    geographicalDescription:
      'One of the most recognizable western Tema suburbs, anchored by the busy Community 18 Roundabout and connecting directly into Spintex Road and the Accra–Tema Motorway corridor.',
    roadsAndJunctions: [
      'Community 18 Roundabout & Spintex Road junction',
      'Direct commuter spine linking toward Accra–Tema Motorway & Lashibi',
    ],
    residentialAndCommercial:
      'Vibrant blend of modern residential estates, retail plazas, restaurants, banks, automotive showrooms, and corporate offices.',
    landmarks: [
      'Community 18 Roundabout & Spintex gateway',
      'Proximity to Baatsona & Spintex commercial strip',
    ],
    schoolsAndInstitutions: [
      'Established private international & basic schools across the C18–Spintex belt',
    ],
    marketsAndShopping: [
      'Community 18 commercial plazas, supermarkets & Spintex retail corridor',
    ],
    recreationalSpaces: [
      'Contemporary cafés, restaurants & leisure venues along the C18 corridor',
    ],
    historicalBackground:
      'Grew rapidly alongside the expansion of Spintex Road into an economic spine bridging Accra and Tema, transitioning from TDC residential plots into a thriving mixed-use suburb.',
    interestingFacts: [
      'Community 18 Roundabout serves as a major eastern gateway between Spintex Road and Tema West.',
    ],
    photoIds: ['aerialC18'],
    photographyNote:
      '1 verified sub-meter aerial plate displaying Community 18 geometric terracotta estates bordering Spintex Road. High-priority local commissioning recommended for Community 18 Roundabout and modern estates.',
  },
  {
    number: 19,
    id: 'community-19',
    name: 'Community 19',
    shortName: 'C19',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Established residential community in Tema West Municipal Assembly, south of the Motorway.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6535,
    lng: -0.0608,
    dms: "05°39'13\"N · 00°03'39\"W",
    geographicalPosition: 'Western Tema West, nestled between Community 18, Community 20, and Klagon.',
    geographicalDescription:
      'A calm, well-planned suburban neighbourhood of modern family houses and serviced residential streets lying just south of the Accra–Tema Motorway belt.',
    roadsAndJunctions: [
      'Community 19 – Community 20 access avenues',
      'Connectors west to Community 18 Roundabout & north to the N1 corridor',
    ],
    residentialAndCommercial:
      'Largely residential detached homes and small gated enclaves supported by neighbourhood shops and local service outlets.',
    landmarks: [
      'Community 19 planned residential grid',
    ],
    schoolsAndInstitutions: [
      'Local private early-childhood & basic schools',
    ],
    marketsAndShopping: [
      'Neighbourhood convenience stores & access to Community 18 / 20 commercial hubs',
    ],
    recreationalSpaces: [
      'Quiet residential streets & local community gathering spaces',
    ],
    historicalBackground:
      'Part of the TDC western suburban rollout allocated in the late 20th century and administered under Tema West Municipal Assembly since 2018.',
    interestingFacts: [
      'Sits along the transitional belt connecting Tema’s western lagoon suburbs with the Motorway commuter corridor.',
    ],
    photoIds: ['aerialC19'],
    photographyNote:
      '1 verified sub-meter aerial plate of Community 19 suburban streets south of the N1 corridor. High-priority local commissioning recommended for contemporary architectural streetscapes.',
  },
  {
    number: 20,
    id: 'community-20',
    name: 'Community 20',
    shortName: 'C20',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote: 'Modern upscale residential community in Tema West Municipal Assembly, south of the N1 Motorway.',
    sector: 'Tema West Corridor (13–20)',
    lat: 5.6548,
    lng: -0.0701,
    dms: "05°39'17\"N · 00°04'12\"W",
    geographicalPosition: 'Northwestern Tema West, bordering Community 18, Community 19, and the Accra–Tema Motorway edge.',
    geographicalDescription:
      'A polished, sought-after residential community celebrated for neat streetscapes, contemporary Ghanaian residential architecture, and rapid highway access to both Accra and Tema Harbour.',
    roadsAndJunctions: [
      'Community 20 Main Boulevard (linking Spintex / C18 toward Motorway)',
      'Proximity to Lashibi & Adjei Kojo connectors',
    ],
    residentialAndCommercial:
      'Contemporary detached homes, executive townhouses, boutique supermarkets, restaurants, gyms, and neighbourhood offices.',
    landmarks: [
      'Community 20 commercial & hospitality strip',
      'Proximity to Regimanuel Gray Estate & Motorway corridor',
    ],
    schoolsAndInstitutions: [
      'Private international preschools & basic academies',
    ],
    marketsAndShopping: [
      'Community 20 retail plazas, specialty grocers & dining outlets',
    ],
    recreationalSpaces: [
      'Modern lifestyle cafés, fitness spaces & calm residential avenues',
    ],
    historicalBackground:
      'Developed as a flagship modern residential enclave in the western Tema Acquisition Area and incorporated into Tema West Municipal Assembly in March 2018.',
    interestingFacts: [
      'Widely noted for its contemporary residential architecture and direct connectivity between Tema and eastern Accra.',
    ],
    photoIds: ['aerialC20'],
    photographyNote:
      '1 verified sub-meter aerial plate capturing Community 20 contemporary executive residential grid. High-priority local commissioning recommended for modern architecture and avenues.',
  },
  {
    number: 21,
    id: 'community-21',
    name: 'Community 21',
    shortName: 'C21',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote:
      'Northern transitional expansion zone bordering Ashaiman Municipal Assembly and Tema West / TMA corridors.',
    sector: 'Northern & Eastern Expansion (21–26)',
    lat: 5.708,
    lng: -0.02,
    dms: "05°42'29\"N · 00°01'12\"W",
    geographicalPosition: 'North of the Accra–Tema Motorway, bordering the Ashaiman–Afariwa corridor.',
    geographicalDescription:
      'Representing Tema’s leap northward across the N1 Motorway, Community 21 links residential expansion areas along the Afariwa Road corridor with northern Ashaiman and Tema’s industrial spine.',
    roadsAndJunctions: [
      'Afariwa Road & northern Tema–Ashaiman feeder arteries',
      'Access southward to Tema Motorway Interchange',
    ],
    residentialAndCommercial:
      'Expanding residential subdivisions combined with roadside retail, logistics depots, and community services.',
    landmarks: [
      'Afariwa corridor junction & northern Tema expansion belt',
    ],
    schoolsAndInstitutions: [
      'Local basic & private schools serving northern Tema families',
    ],
    marketsAndShopping: [
      'Roadside commercial strips & close proximity to Ashaiman regional markets',
    ],
    recreationalSpaces: [
      'Emerging neighbourhood open spaces along the northern savannah plain',
    ],
    historicalBackground:
      'Demarcated within TDC’s northern acquisition blocks as central Tema south of the Motorway reached full urban build-out.',
    interestingFacts: [
      'Marks the beginning of the northern numbered communities (21–26) spanning beyond the 1965 Accra–Tema Motorway.',
    ],
    photoIds: ['aerialC21'],
    photographyNote:
      '1 verified sub-meter aerial plate of Community 21 north of the Accra-Tema Motorway. High-priority local commissioning recommended for Afariwa corridor street documentation.',
  },
  {
    number: 22,
    id: 'community-22',
    name: 'Community 22',
    shortName: 'C22',
    municipality: 'Tema West Municipal Assembly',
    municipalityNote:
      'Northern planned TDC community bordering Ashaiman Municipal and Kpone-Katamanso corridors.',
    sector: 'Northern & Eastern Expansion (21–26)',
    lat: 5.7125,
    lng: -0.0294,
    dms: "05°42'45\"N · 00°01'46\"W",
    geographicalPosition: 'North of the Accra–Tema Motorway along the Ashaiman–Tema northern residential frontier.',
    geographicalDescription:
      'A prominent TDC-planned northern residential community featuring organised housing estates, serviced residential plots, and active community commerce.',
    roadsAndJunctions: [
      'Community 22 Main Road & Ashaiman–Michel Camp connectors',
      'Southern route toward Tema Motorway Interchange',
    ],
    residentialAndCommercial:
      'Structured TDC estate housing, private residential compounds, pharmacies, eateries, and local retail centres.',
    landmarks: [
      'TDC Community 22 residential estates & housing developments',
      'Proximity to Tema International School corridor (northern Tema)',
    ],
    schoolsAndInstitutions: [
      'Local basic schools & proximity to Tema International School (founded 2003)',
    ],
    marketsAndShopping: [
      'Community 22 commercial strips & neighbourhood mini-markets',
    ],
    recreationalSpaces: [
      'Planned neighbourhood courts & northern open plains',
    ],
    historicalBackground:
      'Developed under TDC Ghana Ltd to extend planned, serviced residential living north of the Motorway, including public-private homeownership initiatives.',
    interestingFacts: [
      'Part of TDC’s modern housing portfolio alongside the National Homeownership Fund initiatives in northern Tema.',
    ],
    photoIds: ['aerialC22'],
    photographyNote:
      '1 verified sub-meter aerial plate over TDC-planned residential blocks in Community 22. High-priority local commissioning recommended for estate architecture and Tema International School corridor.',
  },
  {
    number: 23,
    id: 'community-23',
    name: 'Community 23',
    shortName: 'C23',
    municipality: 'Kpone-Katamanso Municipal Assembly',
    municipalityNote:
      'Northern TDC planned layout sector along the Ashaiman / Kpone-Katamanso metropolitan transition.',
    sector: 'Northern & Eastern Expansion (21–26)',
    lat: 5.72,
    lng: -0.015,
    dms: "05°43'12\"N · 00°00'54\"W",
    geographicalPosition: 'Northern Greater Tema plains, adjoining Community 22 and heading northeast toward Community 24 and 25.',
    geographicalDescription:
      'An evolving residential zone on the Accra Plains north of the Motorway, illustrating the outward wave of modern residential planning across Greater Tema.',
    roadsAndJunctions: [
      'Northern Tema–Afienya feeder network',
      'Connectors linking Community 22 and Community 24',
    ],
    residentialAndCommercial:
      'Developing low-to-medium-density residential homes, building-supply merchants, and neighbourhood shops.',
    landmarks: [
      'Northern Greater Tema residential growth belt',
    ],
    schoolsAndInstitutions: [
      'Emerging neighbourhood basic schools',
    ],
    marketsAndShopping: [
      'Local roadside retail & easy access to Community 22 and 25 commercial hubs',
    ],
    recreationalSpaces: [
      'Open coastal savannah breezes & neighbourhood sports grounds',
    ],
    historicalBackground:
      'Plotted within TDC’s 63-square-mile acquisition master plan to accommodate long-term 21st-century population growth.',
    interestingFacts: [
      'Part of the continuous numbered planning grid extending from the 1960 Ekistics vision into modern Greater Tema.',
    ],
    photoIds: ['aerialC23'],
    photographyNote:
      '1 verified sub-meter aerial plate capturing northern residential expansion across Community 23. High-priority local commissioning recommended for emerging Accra Plains streetscapes.',
  },
  {
    number: 24,
    id: 'community-24',
    name: 'Community 24',
    shortName: 'C24',
    municipality: 'Kpone-Katamanso Municipal Assembly',
    municipalityNote:
      'Northern TDC serviced residential & commercial expansion enclave straddling the Motorway / Kpone-Katamanso corridor.',
    sector: 'Northern & Eastern Expansion (21–26)',
    lat: 5.6841,
    lng: -0.049,
    dms: "05°41'03\"N · 00°02'56\"W",
    geographicalPosition: 'Northern flank of the Accra–Tema Motorway corridor heading westward/northward within TDC’s serviced land zone.',
    geographicalDescription:
      'A structured TDC-serviced residential and commercial expansion area connected directly to regional power infrastructure and the Motorway transport spine.',
    roadsAndJunctions: [
      'Accra–Tema Motorway northern corridor access',
      'Serviced internal TDC access roads',
    ],
    residentialAndCommercial:
      'Planned serviced residential plots, modern private homes, and growing commercial & logistics facilities.',
    landmarks: [
      'TDC Community 24 serviced residential layout & high-voltage transmission corridor',
    ],
    schoolsAndInstitutions: [
      'Local private schools serving northern Motorway communities',
    ],
    marketsAndShopping: [
      'Neighbourhood retail strips along primary feeder roads',
    ],
    recreationalSpaces: [
      'Open residential surroundings on the coastal plain',
    ],
    historicalBackground:
      'Allocated and serviced by TDC Ghana Ltd as part of its modern northern expansion strategy.',
    interestingFacts: [
      'Features dedicated TDC serviced residential and commercial plot allocations right off the Accra–Tema Motorway axis.',
    ],
    photoIds: ['aerialC24'],
    photographyNote:
      '1 verified sub-meter aerial plate showing TDC-serviced plots in Community 24 along the northern Motorway corridor. High-priority local commissioning recommended for modern residential photography.',
  },
  {
    number: 25,
    id: 'community-25',
    name: 'Community 25',
    shortName: 'C25',
    municipality: 'Kpone-Katamanso Municipal Assembly',
    municipalityNote:
      'Major master-planned residential suburb under Kpone-Katamanso Municipal Assembly (developed within the TDC Tema Acquisition Area).',
    sector: 'Northern & Eastern Expansion (21–26)',
    lat: 5.7367,
    lng: 0.0366,
    dms: "05°44'12\"N · 00°02'12\"E",
    geographicalPosition: 'Northeastern Greater Tema along the Tema–Aflao / Dawhenya–Akosombo highway corridor near Kpone and Michel Camp.',
    geographicalDescription:
      'The crown jewel of Tema’s modern northeastern suburban expansion — a sprawling, master-planned community of gated residential estates, wide avenues, retail malls, and direct proximity to the eastern highway and rail corridor.',
    roadsAndJunctions: [
      'Tema–Aflao Highway (N1 Eastern Corridor) & Community 25 Junction',
      'Tema–Akosombo Highway / Afienya access routes',
      'Broad paved internal estate boulevards',
    ],
    residentialAndCommercial:
      'Large-scale contemporary gated residential estates (including TDC & private real estate developments), Community 25 Mall, supermarkets, banks, cafés, and medical clinics.',
    landmarks: [
      'Community 25 Mall & Commercial Hub',
      'Proximity to Michel Camp (Ghana Armed Forces township) & Tema–Mpakadan Rail corridor',
    ],
    schoolsAndInstitutions: [
      'Modern international & private schools serving the C25 estate population',
    ],
    marketsAndShopping: [
      'Community 25 Mall & expanding retail boulevards',
    ],
    recreationalSpaces: [
      'Estate clubhouses, sports courts & landscaped suburban green belts',
    ],
    historicalBackground:
      'Represented the 25th community of Doxiadis & TDC’s grand 25-community acquisition blueprint, transforming in the 21st century into one of Ghana’s premier modern planned suburbs.',
    interestingFacts: [
      'Marks the northeastern anchor of the original 25-community TDC vision along the Dawhenya–Prampram growth corridor.',
    ],
    photoIds: ['aerialC25', 'aerialCommunity25Estates'],
    photographyNote:
      '2 verified sub-meter aerial plates revealing Community 25 sweeping crescent terracotta gated estates and broad eastern boulevards. High-priority local commissioning recommended for Community 25 Mall and twilight drone footage.',
  },
  {
    number: 26,
    id: 'community-26',
    name: 'Community 26 (Kpone)',
    shortName: 'C26',
    municipality: 'Kpone-Katamanso Municipal Assembly',
    municipalityNote:
      'Eastern flagship TDC affordable housing extension located within Kpone-Katamanso Municipal Assembly.',
    sector: 'Northern & Eastern Expansion (21–26)',
    lat: 5.748,
    lng: 0.052,
    dms: "05°44'53\"N · 00°03'07\"E",
    geographicalPosition: 'Far northeastern perimeter of the Greater Tema / Kpone development belt, extending eastward beyond Community 25.',
    geographicalDescription:
      'Tema’s newest numbered community — purpose-built on eastern Kpone acquisition lands as a multi-phase public and middle-income affordable housing frontier driving Greater Tema’s 21st-century expansion.',
    roadsAndJunctions: [
      'Kpone – Community 26 arterial approach off the Tema–Aflao Highway (N1)',
      'Connections linking west to Community 25 & south to Kpone industrial belt',
    ],
    residentialAndCommercial:
      'Multi-storey affordable apartment blocks, modern residential plots, and emerging community commercial facilities developed under TDC Ghana Ltd.',
    landmarks: [
      'TDC Kpone Affordable Housing Project (Community 26 multi-phase development)',
    ],
    schoolsAndInstitutions: [
      'Planned community civic & educational plots within the TDC layout',
    ],
    marketsAndShopping: [
      'Emerging neighbourhood shops supported by nearby Kpone & Community 25 retail',
    ],
    recreationalSpaces: [
      'Open eastern plains & proximity to the Kpone Atlantic coastline',
    ],
    historicalBackground:
      'Created by TDC Ghana Ltd beyond the original 25-community count to tackle Ghana’s urban housing deficit through structured multi-phase apartment developments in Kpone.',
    interestingFacts: [
      'Home to TDC Ghana Ltd’s flagship multi-phase Kpone Affordable Housing Project.',
      'Symbolises how Tema’s numbered community model continues evolving more than 70 years after TDC’s 1952 founding.',
    ],
    photoIds: ['aerialC26', 'kponePalms', 'kponeCoastDune', 'aerialKpone'],
    photographyNote:
      '4 verified plates: sub-meter aerials of TDC Community 26 Kpone Affordable Housing frontier plus sunlit 8K-source CC0 coastal palm and dune photography along Kpone Beach.',
  },
];
