export interface TemaTown {
  id: string;
  name: string;
  municipality: string;
  summary: string;
  coordinates: {
    latitude: number;
    longitude: number;
    verificationStatus: 'verified';
    accuracyNote: string;
  };
  sources: Array<{
    id: string;
    title: string;
    publisher: string;
    url: string;
    accessedDate: string;
  }>;
}

type RawTownTuple = readonly [
  id: string,
  name: string,
  municipality: string,
  summary: string,
  latitude: number,
  longitude: number,
  osmType: 'n' | 'w',
  osmId: number,
];

const ACCESSED = '2026-12-18';
const OSM_BASE = 'https://www.openstreetmap.org';

/**
 * 26 verified OpenStreetMap towns, suburbs, military enclaves, and industrial belts
 * across Greater Tema (beyond the 26 numbered planned communities).
 */
const RAW_TEMA_TOWNS: readonly RawTownTuple[] = [
  ['tema-newtown', 'Tema Newtown', 'Tema Metropolitan', 'Coastal Fishing Town & Traditional Settlement', 5.653696, 0.027528, 'n', 12862616083],
  ['michel-camp', 'Michel Camp', 'Kpone-Katamanso', 'Military Garrison & Residential Enclave (1st Infantry Battalion)', 5.724726, -0.024419, 'w', 377264765],
  ['ashaiman', 'Ashaiman', 'Ashaiman Municipal', 'Major Urban Municipality North of the Motorway', 5.694385, -0.029529, 'n', 1546904137],
  ['sakumono', 'Sakumono', 'Tema West', 'Coastal Town & Lagoon-Side Residential Hub', 5.625298, -0.057016, 'n', 7723538830],
  ['kpone', 'Kpone', 'Kpone-Katamanso', 'Historic Coastal Town & Municipal Capital East of Tema', 5.68969, 0.057024, 'n', 738980962],
  ['lashibi', 'Lashibi', 'Tema West', 'Western Residential Suburb along the Spintex-Tema Corridor', 5.638189, -0.06284, 'n', 7723506103],
  ['adjei-kojo', 'Adjei Kojo', 'Tema West', 'North-Western Residential Suburb near the Motorway', 5.681951, -0.057509, 'n', 3983775777],
  ['afienya', 'Afienya', 'Ningo-Prampram', 'Northern Gateway Town at the Accra-Akosombo Junction', 5.798093, 0.005182, 'n', 2154259209],
  ['appolonia', 'Appolonia', 'Kpone-Katamanso', 'Northern Planned Settlement & Peri-Urban Village', 5.794775, -0.070215, 'n', 1596816121],
  ['baatsona', 'Baatsona', 'Tema West', 'Western Commercial & Residential Suburb (Spintex Corridor)', 5.63334, -0.090149, 'n', 12862487642],
  ['bankuman', 'Bankuman', 'Tema Metropolitan', 'Coastal Neighbourhood in Tema Newtown', 5.654933, 0.031081, 'n', 5670015342],
  ['bethlehem', 'Bethlehem', 'Kpone-Katamanso', 'Residential Suburb East of Ashaiman', 5.710287, -0.009811, 'n', 6114961102],
  ['dawhenya', 'Dawhenya', 'Ningo-Prampram', 'Eastern Growth Town along the Tema-Aflao Highway', 5.764781, 0.056316, 'n', 1612280094],
  ['gbetsile', 'Gbetsile', 'Kpone-Katamanso', 'Northern Residential Suburb along the Afienya Corridor', 5.747182, -0.02984, 'n', 12844790371],
  ['heavy-industrial-area', 'Heavy Industrial Area', 'Tema Metropolitan', 'Power Plants, Refinery & Heavy Manufacturing Belt', 5.674246, 0.01229, 'w', 256779004],
  ['jericho-ashaiman', 'Jericho (Ashaiman)', 'Ashaiman Municipal', 'Residential Quarter in Western Ashaiman', 5.693638, -0.039778, 'n', 1603898062],
  ['katamanso', 'Katamanso', 'Kpone-Katamanso', 'Historic Inland Suburb of Kpone-Katamanso', 5.749072, -0.082106, 'n', 12844790369],
  ['klagon', 'Klagon', 'Tema West', 'Residential Suburb between Sakumono & Ashaiman', 5.663747, -0.053324, 'n', 12862616080],
  ['lebanon-ashaiman', 'Lebanon (Ashaiman)', 'Ashaiman Municipal', 'Residential Quarter in Northern Ashaiman', 5.711502, -0.04451, 'n', 1603898064],
  ['light-industrial-area', 'Light Industrial Area', 'Tema Metropolitan', 'Warehousing, Logistics & Light Manufacturing Zone', 5.681778, -0.018841, 'w', 561294647],
  ['mataheko', 'Mataheko', 'Ningo-Prampram', 'Northern Suburb along the Afienya-Dawhenya Belt', 5.762487, 0.003302, 'n', 6093211192],
  ['nungua', 'Nungua', 'Krowor / Greater Tema Border', 'Coastal Town immediately West of Sakumono', 5.601139, -0.070385, 'n', 2629102452],
  ['prampram', 'Prampram', 'Ningo-Prampram', 'Historic Coastal Town East of Kpone', 5.71491, 0.106142, 'n', 3600874461],
  ['santeo', 'Santeo', 'Kpone-Katamanso', 'North-Western Suburb along the Kpone-Katamanso Belt', 5.70497, -0.078961, 'n', 4453017111],
  ['sebrepor', 'Sebrepor', 'Kpone-Katamanso', 'Northern Residential Suburb near Michel Camp', 5.746934, -0.00626, 'n', 6093213273],
  ['zenu', 'Zenu', 'Kpone-Katamanso', 'Residential Suburb North-West of Ashaiman', 5.721852, -0.055915, 'n', 1603898065],
];

export const TEMA_TOWNS_REGISTRY: readonly TemaTown[] = RAW_TEMA_TOWNS.map(
  ([id, name, municipality, summary, latitude, longitude, osmType, osmId]) => {
    const fullType = osmType === 'n' ? 'node' : 'way';
    return {
      id,
      name,
      municipality,
      summary,
      coordinates: {
        latitude,
        longitude,
        verificationStatus: 'verified',
        accuracyNote: `OpenStreetMap ${fullType} ${osmId} — ${municipality}, Greater Tema.`,
      },
      sources: [
        {
          id: `osm-${fullType}-${osmId}`,
          title: `OpenStreetMap ${fullType} ${osmId} — ${name}`,
          publisher: 'OpenStreetMap contributors (ODbL)',
          url: `${OSM_BASE}/${fullType}/${osmId}`,
          accessedDate: ACCESSED,
        },
      ],
    };
  },
);
