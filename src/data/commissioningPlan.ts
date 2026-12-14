/**
 * Structured 9-Source Acquisition Research Summary, Commercial/Institutional Licensing Registry,
 * Verified Ghanaian Photography Studios & Licensed Drone Operators, and
 * 26-Community Field Commissioning Briefs.
 *
 * Legal Policy: Zero copyrighted, watermarked, or All-Rights-Reserved photographs are downloaded or embedded.
 * Verified commercial/institutional collections are catalogued strictly as permission & licensing leads.
 */

export interface SourceAuditRecord {
  source: string;
  category: string;
  candidatesEvaluated: string;
  verifiedUsableAdopted: number;
  licensingNotes: string;
  referenceUrl: string;
}

export interface StudioCommissionContact {
  name: string;
  specialty: string;
  temaRelevance: string;
  website: string;
}

export interface CommercialLicensingLead {
  collection: string;
  rightsHolder: string;
  subjectsCovered: string;
  licenseType: string;
  url: string;
}

export interface CommunityCommissionBrief {
  communityNumber: number;
  communityName: string;
  groundPhotosVerified: number;
  aerialPlatesVerified: number;
  commissionPriority: 'High' | 'Medium' | 'Supplemental';
  recommendedShots: string;
}

export const NINE_SOURCE_RESEARCH_AUDIT: SourceAuditRecord[] = [
  {
    source: 'Wikimedia Commons (Keyword, Category & 26-Community Geosearch)',
    category: 'Open Repository',
    candidatesEvaluated: '600+ raw API hits · 228 unique HD files across 102 queries + 26 GPS radii',
    verifiedUsableAdopted: 26,
    licensingNotes: 'CC BY-SA 4.0, CC BY-SA 3.0, CC BY 2.0, CC0 1.0 Public Domain. 27 low-craft/cluttered snapshots rejected during visual QA.',
    referenceUrl: 'https://commons.wikimedia.org/wiki/Category:Tema',
  },
  {
    source: 'Pexels (Verified Tema Creators)',
    category: 'Open Stock Photography',
    candidatesEvaluated: '18 Tema/Ghana harbour & cityscape leads visually audited',
    verifiedUsableAdopted: 3,
    licensingNotes: 'Pexels License (Kweku Pozybhle Directs #32803403 & #32458792; Tema Fishing Harbour Drone #8613981). Non-Tema IDs rejected.',
    referenceUrl: 'https://www.pexels.com/@kweku-pozybhle-directs-2150395952/',
  },
  {
    source: 'Esri / Maxar World Imagery (Sub-Meter Ortho-Aerial Plates)',
    category: 'Licensed Aerial Imagery',
    candidatesEvaluated: '1,600+ z=16–z=18 sub-meter satellite tiles stitched across 100% of Greater Tema',
    verifiedUsableAdopted: 44,
    licensingNotes: 'Esri World Imagery attribution. Provides razor-sharp true-colour overhead coverage of ALL 26 communities + 18 iconic landmarks/zones.',
    referenceUrl: 'https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9',
  },
  {
    source: 'Flickr (Public Feed & CC License Audit)',
    category: 'Photography Community',
    candidatesEvaluated: '78 tagged items audited individually for Creative Commons vs All Rights Reserved',
    verifiedUsableAdopted: 0,
    licensingNotes: 'All 12 high-value Tema leads (including APM Terminals MPS Terminal 3 & Nana Kofi Acquah) carried All Rights Reserved — catalogued strictly for formal licensing.',
    referenceUrl: 'https://www.flickr.com/photos/apmterminals/',
  },
  {
    source: 'Unsplash',
    category: 'Open Stock Photography',
    candidatesEvaluated: '8 Tema / Sakumono / Harbour / Kpone search sweeps audited',
    verifiedUsableAdopted: 0,
    licensingNotes: 'Unsplash indexes broader Ghana/Accra location tags rather than Tema-specific architecture/communities; zero non-Tema Accra photos substituted.',
    referenceUrl: 'https://unsplash.com/s/photos/tema-ghana',
  },
  {
    source: 'iStock / Getty Images (Commercial Stock)',
    category: 'Commercial Stock Library',
    candidatesEvaluated: '110+ commercial royalty-free Tema Ghana photos & 4K drone clips surveyed',
    verifiedUsableAdopted: 0,
    licensingNotes: 'Commercial license required (zero watermarked downloads). Recommended for immediate licensing of Tema Motorway night aerials & industrial drone clips.',
    referenceUrl: 'https://www.istockphoto.com/photos/tema-ghana',
  },
  {
    source: 'Official Public Domain Government & Space Archives',
    category: 'Official Publications',
    candidatesEvaluated: 'USAID Africa, NASA ISS Expedition 57/65, UK National Archives (1911 Gold Coast)',
    verifiedUsableAdopted: 4,
    licensingNotes: 'Public Domain & OGL v1.0. U.S. Navy camouflage/military exercise photos deliberately excluded to keep Tema civilian and editorial.',
    referenceUrl: 'https://commons.wikimedia.org/wiki/File:The_National_Archives_UK_-_CO_1069-53-34.jpg',
  },
  {
    source: 'Official Tema Landmarks & Institutional Portals',
    category: 'Institutional Archives',
    candidatesEvaluated: 'GPHA, MPS Terminal 3, Tema Shipyard, Ghana Tourism Authority, GTDC, TDC Ghana Ltd',
    verifiedUsableAdopted: 0,
    licensingNotes: 'Copyrighted institutional media galleries; catalogued below for direct editorial press-release permission requests.',
    referenceUrl: 'https://www.ghanaports.gov.gh',
  },
  {
    source: 'Ghanaian Photography Studios & Licensed Drone Operators',
    category: 'Local Commissioning',
    candidatesEvaluated: '8 verified Accra/Tema architectural, documentary & 4K drone teams vetted',
    verifiedUsableAdopted: 0,
    licensingNotes: 'Primary recommendation to close street-level & golden-hour photography gaps across Communities 2–26.',
    referenceUrl: 'https://creatinghana.com',
  },
];

export const VERIFIED_GHANAIAN_STUDIOS: StudioCommissionContact[] = [
  {
    name: 'Creat.ing (Accra / Tema)',
    specialty: 'Industrial, architectural & aerial documentary photography',
    temaRelevance: 'Direct commercial & aerial documentary portfolio with Meridian Port Services (MPS) at Tema Port.',
    website: 'https://creatinghana.com',
  },
  {
    name: 'Polen Studios (Accra)',
    specialty: 'Commercial architecture, residential real estate, twilight HDR & drone',
    temaRelevance: 'Ideal for golden-hour architectural surveys across Communities 1–12, Community 18–20, and Community 25–26.',
    website: 'https://polenstudios.com',
  },
  {
    name: 'Malaika Media (Accra / Tema)',
    specialty: 'Large-scale documentary photography, infrastructure & aerial film',
    temaRelevance: 'Equipped for multi-week municipal documentary shoots spanning TMA, Tema West, and Kpone-Katamanso.',
    website: 'https://malaikamedia.com',
  },
  {
    name: 'BrakoVerse Media & CW: Aerials (Cyrus Wiredu)',
    specialty: 'Licensed 4K drone cinematography & architectural urban aerials',
    temaRelevance: 'Ideal for low-altitude golden-hour 4K drone sweeps of Tema Motorway Interchange, TEMASCO, and Sakumono.',
    website: 'https://cyruswiredu.com',
  },
  {
    name: 'Aerovision Ghana',
    specialty: 'Licensed commercial drone photography & master-plan estates',
    temaRelevance: 'Well suited for TDC Community 25 & Community 26 Kpone affordable housing developments.',
    website: 'https://aerovisiongh.com',
  },
  {
    name: 'Kweku Pozybhle Directs & Agyemang Duah',
    specialty: 'Independent Tema cityscape & 4K Sakumono drone creators',
    temaRelevance: 'Both already produced our highest-rated verified Tema photography (GPHA Tower skyline & Sakumono 4K aerials).',
    website: 'https://www.pexels.com/@kweku-pozybhle-directs-2150395952/',
  },
];

export const COMMERCIAL_AND_PRESS_LEADS: CommercialLicensingLead[] = [
  {
    collection: 'APM Terminals / MPS Terminal 3 Official Flickr Portfolio',
    rightsHolder: 'APM Terminals / Meridian Port Services',
    subjectsCovered: 'Modern MPS Terminal 3 container berths, ultra-large vessels & gantry cranes (6 verified Tema photos)',
    licenseType: 'All Rights Reserved — Press / Editorial Permission Required',
    url: 'https://www.flickr.com/photos/apmterminals/',
  },
  {
    collection: 'iStock — 110+ Tema Ghana Stock Photography & 4K Drone Clips',
    rightsHolder: 'iStock / Getty Images Contributors',
    subjectsCovered: 'Tema Motorway night aerials, industrial area 4K drone views, harbour cranes, urban avenues',
    licenseType: 'Royalty-Free Commercial License Purchase',
    url: 'https://www.istockphoto.com/photos/tema-ghana',
  },
  {
    collection: 'Ghana Ports and Harbours Authority & Tema Shipyard Media Centres',
    rightsHolder: 'GPHA / PSC Tema Shipyard',
    subjectsCovered: 'Historical 1962 commissioning archives, dry-dock vessels, port operations',
    licenseType: 'Official Government Institutional Permission Required',
    url: 'https://www.ghanaports.gov.gh',
  },
  {
    collection: 'Ghana Tourism Authority & GTDC Meridian Archives',
    rightsHolder: 'GTA / GTDC',
    subjectsCovered: 'Greenwich Meridian Presbyterian Church monument, Tema Country Golf Club Hole 7, Sakumono Beach',
    licenseType: 'Official Tourism Publication Permission Required',
    url: 'https://visitghana.com',
  },
  {
    collection: 'Nana Kofi Acquah — Tema Motorway Editorial Photography',
    rightsHolder: 'Nana Kofi Acquah (Flickr / Independent)',
    subjectsCovered: 'High-craft documentary photography of the Accra–Tema Motorway',
    licenseType: 'All Rights Reserved — Direct Artist Licensing',
    url: 'https://www.flickr.com/photos/blackwize/3055202876/',
  },
];

export const COMMUNITY_COMMISSION_BRIEFS: CommunityCommissionBrief[] = [
  { communityNumber: 1, communityName: 'Community 1', groundPhotosVerified: 3, aerialPlatesVerified: 3, commissionPriority: 'Supplemental', recommendedShots: 'Greenwich Meridian Presbyterian Church plaque, 1960s modernist Site courtyards, golden-hour Meridian Roundabout.' },
  { communityNumber: 2, communityName: 'Community 2', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Historic Italian Flats facades, TWMA Headquarters, BBC Junction twilight street life, Halcrow avenues.' },
  { communityNumber: 3, communityName: 'Community 3', groundPhotosVerified: 3, aerialPlatesVerified: 1, commissionPriority: 'Supplemental', recommendedShots: 'Dzata-Bu coastal residential architecture & sunset views along Tema Beach Road.' },
  { communityNumber: 4, communityName: 'Community 4', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Chemu Senior High School campus, Doxiadis diagonal residential blocks, Community 4 Night Market.' },
  { communityNumber: 5, communityName: 'Community 5', groundPhotosVerified: 0, aerialPlatesVerified: 2, commissionPriority: 'High', recommendedShots: 'TEMASCO (est. 1961) main gate & mid-century academic wings, Kaiser Bungalows tree-lined avenues.' },
  { communityNumber: 6, communityName: 'Community 6', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'SOS-Hermann Gmeiner International College radial architecture, leafy residential crescents.' },
  { communityNumber: 7, communityName: 'Community 7', groundPhotosVerified: 1, aerialPlatesVerified: 1, commissionPriority: 'Medium', recommendedShots: 'Tema Technical Institute (est. 1964) workshops, Community 7 Market & residential courtyards.' },
  { communityNumber: 8, communityName: 'Community 8', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'TDC inner-ring duplexes, green pedestrian buffers, Community 8 Market street life.' },
  { communityNumber: 9, communityName: 'Community 9', groundPhotosVerified: 1, aerialPlatesVerified: 3, commissionPriority: 'Medium', recommendedShots: 'Tema General Hospital (est. 1954) architectural entrance, Hospital Road avenues, golden-hour Interchange.' },
  { communityNumber: 10, communityName: 'Community 10', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Quiet standalone residential architecture & western ridge vistas overlooking Sakumono Ramsar basin.' },
  { communityNumber: 11, communityName: 'Community 11', groundPhotosVerified: 3, aerialPlatesVerified: 1, commissionPriority: 'Supplemental', recommendedShots: 'Tema Methodist Day SHS (est. 1983), Community 11 commercial strip & shaded numbered lanes.' },
  { communityNumber: 12, communityName: 'Community 12', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Clean architectural golden-hour capture of Community 12 Roundabout & residential boulevards.' },
  { communityNumber: 13, communityName: 'Community 13 (Sakumono)', groundPhotosVerified: 4, aerialPlatesVerified: 2, commissionPriority: 'Supplemental', recommendedShots: 'Sakumono Estate Broadway evening dining & Sakumono Beach sunrise portraits.' },
  { communityNumber: 14, communityName: 'Community 14', groundPhotosVerified: 0, aerialPlatesVerified: 2, commissionPriority: 'High', recommendedShots: 'Klagon–Sakumono contemporary residential streets & Tema Country Golf Club clubhouse edge.' },
  { communityNumber: 15, communityName: 'Community 15', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Southwestern suburban streets, Greda Estates proximity & coastal breeze terraces.' },
  { communityNumber: 16, communityName: 'Community 16', groundPhotosVerified: 0, aerialPlatesVerified: 2, commissionPriority: 'High', recommendedShots: 'Lashibi contemporary detached residences, retail boulevards & community parks.' },
  { communityNumber: 17, communityName: 'Community 17', groundPhotosVerified: 1, aerialPlatesVerified: 1, commissionPriority: 'Medium', recommendedShots: 'Lashibi–C17 residential avenues & evening commercial plaza architecture.' },
  { communityNumber: 18, communityName: 'Community 18', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Community 18 Roundabout, Spintex gateway retail architecture & terracotta gated estates.' },
  { communityNumber: 19, communityName: 'Community 19', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Paved modern suburban streets & residential compounds south of the N1 Motorway.' },
  { communityNumber: 20, communityName: 'Community 20', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Executive residential architecture, boutique cafés & clean tree-lined boulevards.' },
  { communityNumber: 21, communityName: 'Community 21', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Afariwa corridor expansion streets & northern Tema savannah horizon.' },
  { communityNumber: 22, communityName: 'Community 22', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'TDC planned estate housing blocks & Tema International School northern corridor.' },
  { communityNumber: 23, communityName: 'Community 23', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'Accra Plains northern planned residential developments & new civic streets.' },
  { communityNumber: 24, communityName: 'Community 24', groundPhotosVerified: 0, aerialPlatesVerified: 1, commissionPriority: 'High', recommendedShots: 'TDC serviced plots & modern architectural residences along the northern Motorway.' },
  { communityNumber: 25, communityName: 'Community 25', groundPhotosVerified: 0, aerialPlatesVerified: 2, commissionPriority: 'High', recommendedShots: 'Community 25 Mall, Devtraco/TDC crescent gated estates, wide eastern boulevards & low-altitude drone sweep.' },
  { communityNumber: 26, communityName: 'Community 26 (Kpone)', groundPhotosVerified: 2, aerialPlatesVerified: 2, commissionPriority: 'Medium', recommendedShots: 'TDC Kpone Affordable Housing multi-storey apartment blocks & eastern Kpone highway gateway.' },
];
