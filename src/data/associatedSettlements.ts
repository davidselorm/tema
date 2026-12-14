import type { MunicipalityType } from './communities26';

export interface AssociatedSettlement {
  id: string;
  name: string;
  shortName: string;
  category: 'Heritage' | 'Maritime' | 'Industry' | 'Coastal Suburb' | 'Neighbouring Municipality';
  municipality: MunicipalityType;
  distinctionNote: string;
  lat: number;
  lng: number;
  dms: string;
  summary: string;
  description: string;
  highlights: string[];
  photoIds: string[];
}

export const ASSOCIATED_SETTLEMENTS: AssociatedSettlement[] = [
  {
    id: 'tema-manhean',
    name: 'Tema Manhean (Tema New Town)',
    shortName: 'Manhean',
    category: 'Heritage',
    municipality: 'Tema Metropolitan Assembly',
    distinctionNote:
      'Indigenous Ga resettlement township within Tema Metropolitan Assembly — distinct from the numbered TDC communities 1–26.',
    lat: 5.6619,
    lng: 0.0272,
    dms: "05°39'43\"N · 00°01'38\"E",
    summary: 'Living ancestral home of the indigenous Temamei resettled from ancient Torman.',
    description:
      'Built in the late 1950s northeast of the new deep-water harbour to resettle the indigenous Ga fishing community of Torman, Tema Manhean ("New Town" in Ga) anchors the Tema Traditional Council, Paramount Stool, artisanal fishing culture, and annual Kplejoo and Homowo festivals.',
    highlights: [
      'Seat of the Tema Traditional Council & Paramount Stool',
      'Home to St. Nicholas Greek Orthodox Church & school and Manhean Health Centre',
      'Direct coastal link to Tema Fishing Harbour & Canoe Basin',
    ],
    photoIds: ['aerialManhean', 'traditionalFishermen', 'canoeProverb'],
  },
  {
    id: 'tema-harbour',
    name: 'Port of Tema & MPS Terminal 3',
    shortName: 'Port of Tema',
    category: 'Maritime',
    municipality: 'Tema Metropolitan Assembly',
    distinctionNote: 'Dedicated GPHA maritime port estate south of Community 1.',
    lat: 5.6311,
    lng: 0.0019,
    dms: "05°37'52\"N · 00°00'07\"E",
    summary: 'West Africa’s deep-water container powerhouse handling >95% of Ghana’s containerised sea trade.',
    description:
      'Begun in 1954 and formally commissioned in 1962 under President Kwame Nkrumah, the Port of Tema is managed by the Ghana Ports and Harbours Authority (GPHA). Meridian Port Services (MPS) Terminal 3 added ~127 ha of reclaimed land, a 1.4 km quay with 16 m draft, and ship-to-shore cranes scaling annual capacity toward 3.0 million TEUs.',
    highlights: [
      'Commissioned 1962 · First cargo ship Oti River berthed 1958',
      'MPS Terminal 3: 16 m deep-water draft · 4 ultra-large vessel berths',
      'Primary maritime transit corridor for Burkina Faso, Mali & Niger',
    ],
    photoIds: ['portContainersCranes', 'aerialMpsTerminal3Closeup', 'aerialPortTerminal3', 'containerTerminal', 'portHorizon', 'portCrane'],
  },
  {
    id: 'tema-fishing-harbour',
    name: 'Tema Fishing Harbour & Canoe Basin',
    shortName: 'Fishing Harbour',
    category: 'Maritime',
    municipality: 'Tema Metropolitan Assembly',
    distinctionNote: 'Purpose-built maritime fishing complex immediately east of the main commercial port.',
    lat: 5.6489,
    lng: 0.0218,
    dms: "05°38'56\"N · 00°01'18\"E",
    summary: 'Inner & outer fishing basins plus the historic artisanal Canoe Basin.',
    description:
      'Comprising an Inner Fishing Harbour, Outer Fishing Harbour for deep-sea trawlers and tuna fleets, and a dense artisanal Canoe Basin for hundreds of painted wooden canoes, this waterfront sustains thousands of Tema fisherfolk, fishmongers, cold stores, and smokers.',
    highlights: [
      'Hundreds of painted wooden canoes operating beside industrial tuna vessels',
      'Daily wholesale market for Atlantic snapper, herring, and mackerel',
      'Direct economic lifeline for Tema Manhean and Greater Tema',
    ],
    photoIds: ['fishingBoatsDrone', 'aerialFishingHarbour', 'canoeCloseup', 'fishingPort', 'fishingPortWide', 'harbourMarket'],
  },
  {
    id: 'heavy-industrial-area',
    name: 'Tema Heavy Industrial Area (TOR & VALCO)',
    shortName: 'Heavy Industrial',
    category: 'Industry',
    municipality: 'Tema Metropolitan Assembly',
    distinctionNote: 'Purpose-zoned eastern industrial estate downwind of residential communities.',
    lat: 5.6814,
    lng: 0.0324,
    dms: "05°40'53\"N · 00°01'57\"E",
    summary: 'Ghana’s historic petroleum refining, aluminium smelting, power, and steel belt.',
    description:
      'Strategically sited east-northeast of Tema’s numbered communities to keep prevailing coastal winds carrying emissions away from homes, the Heavy Industrial Area anchors the Tema Oil Refinery (TOR), Volta Aluminium Company (VALCO), thermal power plants, cement, steel, and cocoa processing factories.',
    highlights: [
      'Tema Oil Refinery (crude discharge since 1963) & natural gas power stations',
      'VALCO Aluminium Smelter & iconic VALCO Roundabout landmark',
      'Adjacent to Ghana Free Zones Enclave & 96.7 km Tema–Mpakadan Railway',
    ],
    photoIds: ['powershipAerial', 'aerialHeavyIndustrial', 'aerialChemuLagoon', 'community7Freight', 'petroleumPower'],
  },
  {
    id: 'light-industrial-area',
    name: 'Tema Light Industrial Area',
    shortName: 'Light Industrial',
    category: 'Industry',
    municipality: 'Tema Metropolitan Assembly',
    distinctionNote: 'Dedicated northern light-manufacturing and engineering service belt beside Community 9.',
    lat: 5.6818,
    lng: -0.0188,
    dms: "05°40'54\"N · 00°01'08\"W",
    summary: 'Workshops, logistics yards, fabrication plants, and automotive service hub near the N1 Motorway.',
    description:
      'Positioned along Tema’s northern highway fringe next to Community 9, the Light Industrial Area clusters small-to-medium manufacturing plants, mechanical engineering yards, haulage depots, and trade warehouses powering Tema’s everyday economy.',
    highlights: [
      'Direct access to Tema Motorway Interchange & Hospital Road',
      'Hub for skilled artisans, fabrication workshops & logistics fleets',
    ],
    photoIds: ['aerialLightIndustrial', 'aerialMotorwayInterchange'],
  },
  {
    id: 'sakumono',
    name: 'Sakumono & Sakumono Ramsar Lagoon',
    shortName: 'Sakumono',
    category: 'Coastal Suburb',
    municipality: 'Tema West Municipal Assembly',
    distinctionNote:
      'Located in Tema West Municipal Assembly (separate municipality from TMA since 2018); closely associated with Community 13.',
    lat: 5.6253,
    lng: -0.057,
    dms: "05°37'31\"N · 00°03'25\"W",
    summary: 'Coastal residential town, Atlantic beach strip, and internationally protected Ramsar wetland.',
    description:
      'Encompassing historic Sakumono Village, Sakumono Estate (Community 13), Sakumono Beach, and the protected Sakumo II Ramsar Wetland, this coastal belt is renowned for migratory bird habitats, weekend Atlantic beach gatherings, and scenic sunsets.',
    highlights: [
      'Protected Ramsar Wetland of International Importance',
      'Popular Atlantic coastal beach strip along Tema Beach Road',
      'Documented in UK National Archives historical Gold Coast coastal photographs',
    ],
    photoIds: ['aerialSakumonoCity', 'sakumonoOcean', 'sakumonoSavannah', 'sakumonoRamsarWater', 'sakumonoRamsarPano', 'beachHorseriders', 'aerialSakumonoLagoon', 'aerialTemaGolfClub', 'historicArchive'],
  },
  {
    id: 'lashibi',
    name: 'Lashibi',
    shortName: 'Lashibi',
    category: 'Coastal Suburb',
    municipality: 'Tema West Municipal Assembly',
    distinctionNote:
      'Fast-growing residential suburb within Tema West Municipal Assembly, interwoven with Communities 16, 17, and 18.',
    lat: 5.6382,
    lng: -0.0628,
    dms: "05°38'17\"N · 00°03'46\"W",
    summary: 'Thriving suburban residential & commuter belt linking Sakumono to Spintex Road.',
    description:
      'Surrounding Communities 16 and 17 in western Tema West, Lashibi has grown into one of Greater Accra’s most vibrant middle-income residential localities, featuring private schools, supermarkets, and seamless Spintex–Tema commuter links.',
    highlights: [
      'Major residential hub within Tema West Municipal Assembly',
      'Connects coastal Sakumono directly northward to Spintex Road & N1 Motorway',
    ],
    photoIds: ['aerialLashibi', 'aerialC16', 'aerialC18'],
  },
  {
    id: 'kpone',
    name: 'Kpone & Eastern Industrial Corridor',
    shortName: 'Kpone',
    category: 'Neighbouring Municipality',
    municipality: 'Kpone-Katamanso Municipal Assembly',
    distinctionNote:
      'Independent coastal Ga-Dangme municipality immediately east of TMA; hosts the Tema Free Zones eastern extension and Communities 25–26.',
    lat: 5.6897,
    lng: 0.057,
    dms: "05°41'23\"N · 00°03'25\"E",
    summary: 'Historic eastern coastal town, thermal power hub, and site of Community 26 growth.',
    description:
      'Lying immediately east of Tema Metropolitan Assembly along the Gulf of Guinea and Aflao Highway, Kpone blends historic Ga-Dangme coastal heritage with major independent power plants, industrial enclaves, and TDC’s eastern Community 26 affordable housing developments.',
    highlights: [
      'Distinct municipal assembly (Kpone-Katamanso Municipal Assembly)',
      'Major power generation & eastern industrial logistics corridor',
      'Coastal beaches & TDC Community 26 housing frontier',
    ],
    photoIds: ['kponePalms', 'kponeCoastDune', 'aerialKpone', 'aerialCommunity25Estates', 'aerialC26'],
  },
  {
    id: 'ashaiman',
    name: 'Ashaiman',
    shortName: 'Ashaiman',
    category: 'Neighbouring Municipality',
    municipality: 'Ashaiman Municipal Assembly',
    distinctionNote:
      'Autonomous municipality immediately north of the N1 Motorway — NOT part of TMA, yet historically inseparable from Tema’s construction story.',
    lat: 5.6944,
    lng: -0.0295,
    dms: "05°41'40\"N · 00°01'46\"W",
    summary: 'Energetic commercial city that grew alongside Tema’s 1950s–1960s port construction.',
    description:
      'Originating as a settlement housing thousands of labourers and artisans who built Tema Harbour and the planned communities, Ashaiman evolved into one of Greater Accra’s most vibrant, self-governing commercial municipalities immediately north of the Accra–Tema Motorway.',
    highlights: [
      'Autonomous Ashaiman Municipal Assembly (distinct from TMA)',
      'Historically rooted in the workforce that built Tema Harbour and early communities',
      'Major regional wholesale market & transport interchange north of the N1 Motorway',
    ],
    photoIds: ['aerialAshaiman', 'aerialMotorwayInterchange'],
  },
];
