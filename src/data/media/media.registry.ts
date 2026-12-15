import type { MediaAsset, MediaManifest, PhotographyCategory, PlannedCommunityNumber } from '@/types';

/**
 * Verified authentic documentary photography registry for GHANA BIG. TEMA BIGGER.
 * Every registered asset is genuine, visually inspected, geographically verified Tema, Ghana
 * photography with recorded creator, source platform, dimensions, and open license.
 */
export const HERO_OPENING_MEDIA_ID = 'tema-opening-aerial-01' as const;

export const MEDIA_MANIFEST: MediaManifest = {
  version: '0.5.0',
  updatedAt: '2026-12-15',
  assets: [
    {
      id: HERO_OPENING_MEDIA_ID,
      category: 'aerial-drone',
      path: '/media/photography/aerial-drone/tema-aerial-opening-hero.jpg',
      title: 'Greater Tema & Sakumono Basin From Altitude',
      alt: 'High-altitude aerial drone photograph looking across the Sakumono Lagoon Ramsar basin and the urban expanse of Greater Tema, Ghana.',
      caption:
        'Elevated drone panorama spanning the Sakumono Lagoon wetland basin and the planned urban corridor of Greater Tema, Greater Accra Region, Ghana.',
      locationLabel: 'Sakumono Basin & Greater Tema, Ghana',
      classification: 'wider_tema_development',
      capturedDate: '2023-04-21',
      photographer: 'Agyemang Duah',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: {
        width: 1920,
        height: 1080,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Agyemang Duah, "Sakumo Ramser site.jpg", Wikimedia Commons, CC BY-SA 4.0 (4000×2250 original optimized to 1920×1080).',
        commercialUsePermitted: true,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sakumo_Ramser_site.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-cityscape-gpha-01',
      category: 'aerial-drone',
      path: '/media/photography/aerial-drone/tema-cityscape-gpha-tower-aerial.jpg',
      title: 'Aerial View of Tema Cityscape & GPHA Tower',
      alt: 'Elevated aerial cityscape of downtown Tema, Ghana featuring the Ghana Ports and Harbours Authority Headquarters Tower surrounded by lush green avenues, arterial roads, commercial districts, and port container yards.',
      caption:
        'Elevated view over central Tema looking across the Ghana Ports and Harbours Authority Tower, tree-lined avenues, and adjacent maritime logistics corridors.',
      locationLabel: 'Central Tema & GPHA Tower (TMA)',
      classification: 'wider_tema_development',
      photographer: 'Kweku Pozybhle Directs (#KPDSHOTIT)',
      sourcePlatform: 'Pexels',
      dimensions: {
        width: 1920,
        height: 1280,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'Pexels License',
        attributionRequired: false,
        attributionText:
          'Kweku Pozybhle Directs (#KPDSHOTIT), "Aerial View of Tema Cityscape in Greater Accra" (Pexels ID 32803403), Pexels License.',
        commercialUsePermitted: true,
        sourceUrl:
          'https://www.pexels.com/photo/aerial-view-of-tema-cityscape-in-greater-accra-32803403/',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-coast-corridor-01',
      category: 'aerial-drone',
      path: '/media/photography/aerial-drone/tema-sakumono-coast-corridor-aerial.jpg',
      title: 'Sakumono Wetland, Coastal Corridor & Gulf of Guinea',
      alt: 'Top-down aerial drone photograph showing the Sakumono Lagoon Ramsar wetland, coastal railway track, Tema Beach Road dual carriageway, seawall, and crashing surf of the Gulf of Guinea in Tema West, Ghana.',
      caption:
        'Directly overhead along Tema West’s southern flank: the protected Sakumono Ramsar wetland, rail line, Tema Beach Road, and the Gulf of Guinea shoreline (EXIF 5.61°N, 0.03°W).',
      locationLabel: 'Sakumono Ramsar Site & Beach Road, Tema West',
      classification: 'wider_tema_development',
      capturedDate: '2023-04-21',
      photographer: 'Agyemang Duah',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: {
        width: 1920,
        height: 1080,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Agyemang Duah, "Sakumo Ramser site and the sea.jpg", Wikimedia Commons, CC BY-SA 4.0 (4000×2250 original optimized to 1920×1080).',
        commercialUsePermitted: true,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sakumo_Ramser_site_and_the_sea.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-harbour-vessels-01',
      category: 'harbour-port',
      path: '/media/photography/harbour-port/tema-port-vessels-containers-wide.jpg',
      title: 'Port of Tema — Bulk Vessels, Containers & Anchorage',
      alt: 'Wide elevated documentary photograph of the Port of Tema, Ghana showing bulk cargo vessels moored along deep-water quays, Maersk and Hapag-Lloyd shipping container stacks, steel-coil haulage trucks, breakwaters, and vessels anchored in the Gulf of Guinea.',
      caption:
        'Panoramic elevated view across the Port of Tema container yards, bulk cargo vessels, port haulage lanes, and vessels waiting at anchorage in the Gulf of Guinea.',
      locationLabel: 'Port of Tema · Main Berths & Anchorage (TMA)',
      classification: 'wider_tema_development',
      photographer: 'Kweku Pozybhle Directs (#KPDSHOTIT)',
      sourcePlatform: 'Pexels',
      dimensions: {
        width: 1920,
        height: 1280,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'Pexels License',
        attributionRequired: false,
        attributionText:
          'Kweku Pozybhle Directs (#KPDSHOTIT), Port of Tema container yard and vessels (Pexels ID 32803404), Pexels License.',
        commercialUsePermitted: true,
        sourceUrl: 'https://www.pexels.com/photo/32803404/',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-harbour-cranes-01',
      category: 'harbour-port',
      path: '/media/photography/harbour-port/tema-port-berths-cranes-wide.jpg',
      title: 'Port of Tema — Western Quays, Cranes & Container Yards',
      alt: 'Wide elevated photograph of Port of Tema western quays with rows of dockside cranes, Maersk and Hamburg Süd container stacks, cargo trucks, and Atlantic horizon under dramatic coastal clouds.',
      caption:
        'Companion elevated vista sweeping across Port of Tema’s western berths, maritime cranes, and active intermodal container stacks.',
      locationLabel: 'Port of Tema · Western Quays & Cranes (TMA)',
      classification: 'wider_tema_development',
      photographer: 'Kweku Pozybhle Directs (#KPDSHOTIT)',
      sourcePlatform: 'Pexels',
      dimensions: {
        width: 1920,
        height: 1280,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'Pexels License',
        attributionRequired: false,
        attributionText:
          'Kweku Pozybhle Directs (#KPDSHOTIT), Port of Tema cranes and western berths (Pexels ID 32803405), Pexels License.',
        commercialUsePermitted: true,
        sourceUrl: 'https://www.pexels.com/photo/32803405/',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-industrial-ghacem-01',
      category: 'industrial-areas',
      path: '/media/photography/industrial-areas/tema-industrial-ghacem-corridor.jpg',
      title: 'Tema Heavy Industrial Area — GHACEM & Rail Corridor',
      alt: 'Elevated cinematic photograph across Tema Heavy Industrial Area showing the GHACEM cement plant towers, freight railway tracks, articulated haulage trucks, distant cocoa silos, and industrial stacks stretching to the horizon.',
      caption:
        'Looking inland over Tema’s heavy industrial zone: freight railway spurs, haulage arteries, the GHACEM cement works, and Ghana’s broader manufacturing skyline.',
      locationLabel: 'Tema Heavy Industrial Area · GHACEM Corridor (TMA)',
      classification: 'wider_tema_development',
      photographer: 'Kweku Pozybhle Directs (#KPDSHOTIT)',
      sourcePlatform: 'Pexels',
      dimensions: {
        width: 1920,
        height: 1280,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'Pexels License',
        attributionRequired: false,
        attributionText:
          'Kweku Pozybhle Directs (#KPDSHOTIT), Tema Heavy Industrial Area and GHACEM plant (Pexels ID 32803406), Pexels License.',
        commercialUsePermitted: true,
        sourceUrl: 'https://www.pexels.com/photo/32803406/',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-fishing-boats-aerial-01',
      category: 'coastal-waterfront',
      path: '/media/photography/coastal-waterfront/tema-fishing-harbour-boats-aerial.jpg',
      title: 'Tema Fishing Harbour Canoes From Above',
      alt: 'Top-down aerial drone photograph of hundreds of colourful hand-carved wooden Ghanaian fishing canoes arranged across deep midnight-teal water along the quay of Tema Fishing Harbour.',
      caption:
        'Directly overhead at Tema Fishing Harbour: hundreds of traditional wooden canoes moored across deep coastal water where Ga fishing heritage thrives beside modern industry.',
      locationLabel: 'Tema Fishing Harbour (Overhead Aerial)',
      classification: 'wider_tema_development',
      capturedDate: '2021-07-06',
      photographer: 'Pexels Contributor (ID 8613981)',
      sourcePlatform: 'Pexels',
      dimensions: {
        width: 1920,
        height: 1440,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'Pexels License',
        attributionRequired: false,
        attributionText:
          'Pexels Contributor, "Aerial Photography of Boats on Body of Water" at Tema Fishing Harbour (Pexels ID 8613981), Pexels License.',
        commercialUsePermitted: true,
        sourceUrl:
          'https://www.pexels.com/photo/a-crowded-harbor-scene-with-traditional-wooden-fishing-boats-docked-at-a-busy-port-8613981/',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-descent-fishing-port-usaid-01',
      category: 'people-everyday-life',
      path: '/media/photography/people-everyday-life/tema-fishing-port-catch-usaid.jpg',
      title: 'Living Waterfront — Tema Fishing Port, Tema New Town',
      alt: 'Crisp documentary photograph of a Ghanaian fisherman sorting wooden crates brimming with fresh silver fish along the active waterfront quay at Tema Fishing Port in Tema New Town.',
      caption:
        'At eye level on the quay of Tema Fishing Port in Tema New Town — human labour and everyday commerce sustaining the city beyond steel and concrete.',
      locationLabel: 'Tema Fishing Port, Tema New Town (TMA)',
      classification: 'wider_tema_development',
      capturedDate: '2011-10-19',
      photographer: 'USAID in Africa / A. Kauffeld',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: {
        width: 1920,
        height: 1272,
      },
      orientation: 'landscape',
      license: {
        licenseName: 'Public Domain',
        attributionRequired: false,
        attributionText:
          'USAID in Africa (A. Kauffeld), "Fishing port of Tema in Ghana (8202282935).jpg", Wikimedia Commons, Public Domain (4928×3264 original optimized to 1920×1272).',
        commercialUsePermitted: true,
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Fishing_port_of_Tema_in_Ghana_(8202282935).jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-herring-market-harbour-01',
      category: 'people-everyday-life',
      path: '/media/photography/people-everyday-life/tema-herring-market-harbour.jpg',
      title: 'Hauling the Catch — Tema Harbour Market',
      alt: 'A young man hauls a wooden handcart stacked with fish crates through a busy open-air market beside warehouses at Tema harbour, Ghana.',
      caption:
        'Crates of herring leave the quay by handcart at the harbour market — everyday labour that connects Tema’s fishing fleet to Ghana’s markets.',
      locationLabel: 'Tema Harbour Market',
      classification: 'wider_tema_development',
      photographer: 'Angela L. Rak',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: { width: 1920, height: 1440 },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Angela L. Rak, "Bringing herrings to market at Tema harbour.jpg", Wikimedia Commons, CC BY-SA 4.0 (resized to 1920 px wide).',
        commercialUsePermitted: true,
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Bringing_herrings_to_market_at_Tema_harbour.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-harbour-market-sellers-01',
      category: 'markets-businesses',
      path: '/media/photography/markets-businesses/tema-harbour-market-sellers.jpg',
      title: 'Fresh Fish on the Market Floor',
      alt: 'Metal basins of fresh fish, shrimp and crabs arranged on a wet market floor as vendors in patterned cloth and a customer stand around them at Tema harbour.',
      caption: 'Basins of the morning’s catch laid out for sale at the Tema harbour fish market.',
      locationLabel: 'Tema Harbour Fish Market',
      classification: 'wider_tema_development',
      photographer: 'Angela L. Rak',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: { width: 1920, height: 1440 },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Angela L. Rak, "Market sellers at Tema harbour.jpg", Wikimedia Commons, CC BY-SA 4.0 (resized to 1920 px wide).',
        commercialUsePermitted: true,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Market_sellers_at_Tema_harbour.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-fishermen-canoes-panorama-01',
      category: 'coastal-waterfront',
      path: '/media/photography/coastal-waterfront/tema-fishermen-canoes-panorama.jpg',
      title: 'A Fleet of Canoes — Tema Harbour Panorama',
      alt: 'Wide panorama of hundreds of colourful wooden fishing canoes crowding the water and shoreline at Tema harbour, with port structures on the horizon.',
      caption:
        'A panoramic sweep of traditional fishing canoes arriving at Tema harbour, with the port and industrial skyline behind.',
      locationLabel: 'Tema Fishing Harbour',
      classification: 'wider_tema_development',
      photographer: 'Angela L. Rak',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: { width: 1920, height: 541 },
      orientation: 'panoramic',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Angela L. Rak, "Traditional fishermen coming in to Tema harbour 03.jpg", Wikimedia Commons, CC BY-SA 4.0 (resized to 1920 px wide).',
        commercialUsePermitted: true,
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Traditional_fishermen_coming_in_to_Tema_harbour_03.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-fishermen-canoes-arrival-01',
      category: 'coastal-waterfront',
      path: '/media/photography/coastal-waterfront/tema-fishermen-canoes-arrival.jpg',
      title: 'Canoes Coming In',
      alt: 'Painted wooden fishing canoes with Ghanaian flags moored in calm water at Tema harbour, fishermen standing aboard and the port skyline behind.',
      caption:
        'Hand-painted canoes and flags fill Tema harbour as fishermen come in with the day’s work.',
      locationLabel: 'Tema Fishing Harbour',
      classification: 'wider_tema_development',
      photographer: 'Angela L. Rak',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: { width: 1920, height: 1440 },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Angela L. Rak, "Traditional fishermen coming in to Tema harbour 01.jpg", Wikimedia Commons, CC BY-SA 4.0 (resized to 1920 px wide).',
        commercialUsePermitted: true,
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Traditional_fishermen_coming_in_to_Tema_harbour_01.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-container-terminal-night-01',
      category: 'night-photography',
      path: '/media/photography/night-photography/tema-container-terminal-night.jpg',
      title: 'Container Terminal After Dark',
      alt: 'Stacks of shipping containers lit by tall floodlights at night with gantry cranes and a docked vessel in the background at the Port of Tema.',
      caption: 'Floodlights over stacked containers and gantry cranes: the Port of Tema works through the night.',
      locationLabel: 'Port of Tema Container Terminal',
      classification: 'wider_tema_development',
      photographer: 'SteKrueBe',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: { width: 1920, height: 1440 },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 3.0',
        attributionRequired: true,
        attributionText:
          'SteKrueBe, "Containerterminal in Tema, Ghana.jpg", Wikimedia Commons, CC BY-SA 3.0 (resized to 1920 px wide).',
        commercialUsePermitted: true,
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Containerterminal_in_Tema,_Ghana.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
    {
      id: 'tema-sakumo-ramsar-coast-road-01',
      category: 'aerial-drone',
      path: '/media/photography/aerial-drone/tema-sakumo-ramsar-and-sea.jpg',
      title: 'Wetland, Road and Sea',
      alt: 'Top-down drone photograph of green wetland vegetation beside a railway line, a two-lane coastal road and a rock seawall with waves breaking on the right.',
      caption:
        'From directly above: the Sakumo Ramsar wetland, a rail line, the coastal road and the Atlantic breaking against a rock seawall.',
      locationLabel: 'Sakumo Ramsar Site & Coast',
      classification: 'wider_tema_development',
      photographer: 'Agyemang Duah',
      sourcePlatform: 'Wikimedia Commons',
      dimensions: { width: 1920, height: 1080 },
      orientation: 'landscape',
      license: {
        licenseName: 'CC BY-SA 4.0',
        attributionRequired: true,
        attributionText:
          'Agyemang Duah, "Sakumo Ramser site and the sea.jpg", Wikimedia Commons, CC BY-SA 4.0 (resized to 1920 px wide).',
        commercialUsePermitted: true,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sakumo_Ramser_site_and_the_sea.jpg',
      },
      isAuthenticTemaPhotography: true,
      verificationStatus: 'verified',
    },
  ],
};

export function getHeroOpeningMedia(): MediaAsset | undefined {
  return MEDIA_MANIFEST.assets.find((asset) => asset.id === HERO_OPENING_MEDIA_ID);
}

export function getMediaById(id: string): MediaAsset | undefined {
  return MEDIA_MANIFEST.assets.find((asset) => asset.id === id);
}

export function getMediaByCategory(category: PhotographyCategory): readonly MediaAsset[] {
  return MEDIA_MANIFEST.assets.filter((asset) => asset.category === category);
}

export function getMediaByCommunity(
  communityNumber: PlannedCommunityNumber,
): readonly MediaAsset[] {
  return MEDIA_MANIFEST.assets.filter((asset) => asset.communityNumber === communityNumber);
}
