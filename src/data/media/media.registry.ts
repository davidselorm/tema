import type { MediaAsset, MediaManifest, PhotographyCategory, PlannedCommunityNumber } from '@/types';

/**
 * Verified authentic documentary photography registry for GHANA BIG. TEMA BIGGER.
 * Every registered asset is genuine, visually inspected, geographically verified Tema, Ghana
 * photography with recorded creator, source platform, dimensions, and open license.
 */
export const HERO_OPENING_MEDIA_ID = 'tema-opening-aerial-01' as const;

export const MEDIA_MANIFEST: MediaManifest = {
  version: '0.4.2',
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
