import { COMMUNITIES_26 } from '../data/communities26';
import { ASSOCIATED_SETTLEMENTS } from '../data/associatedSettlements';

// Verified GeoJSON layers shared between the scroll-driven 3D satellite stage
// and the full interactive 3D MapLibre explorer.

export const PRIME_MERIDIAN_GEOJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Greenwich Prime Meridian (0°00′00″E)' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [0.0, 5.54],
          [0.0, 5.79],
        ],
      },
    },
  ],
};

export const MAJOR_CORRIDORS_GEOJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { id: 'n1-motorway', kind: 'motorway', name: 'N1 Accra–Tema Motorway & Aflao Highway' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-0.12, 5.665],
          [-0.075, 5.675],
          [-0.042, 5.681],
          [-0.0146, 5.6856], // Tema Motorway Stack Interchange
          [0.012, 5.691],
          [0.038, 5.702],
          [0.068, 5.724],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { id: 'mpakadan-rail', kind: 'rail', name: 'Tema–Mpakadan Standard-Gauge Railway (96.7 km)' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [0.009, 5.633],
          [0.013, 5.653],
          [0.017, 5.671],
          [0.025, 5.691],
          [0.036, 5.718],
          [0.048, 5.755],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { id: 'harbour-road', kind: 'arterial', name: 'Harbour Road & Hospital Road Spine' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-0.0146, 5.6856],
          [-0.008, 5.664],
          [-0.001, 5.645],
          [0.003, 5.631],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { id: 'beach-road', kind: 'coastal', name: 'Tema Beach Road' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-0.088, 5.605],
          [-0.058, 5.616],
          [-0.032, 5.623],
          [-0.015, 5.629],
          [-0.001, 5.635],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { id: 'valco-road', kind: 'industrial', name: 'VALCO & Heavy Industrial Corridor' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [0.001, 5.643],
          [0.010, 5.662],
          [0.016, 5.676],
          [0.032, 5.688],
        ],
      },
    },
  ],
};

// Approximate cartographic distinction curves clarifying TMA vs Tema West vs Kpone-Katamanso vs Ashaiman
export const MUNICIPAL_BOUNDARIES_GEOJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'TMA / Tema West Distinction (L.I. 2317, 2018)' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-0.007, 5.626],
          [-0.011, 5.641],
          [-0.029, 5.648],
          [-0.038, 5.662],
          [-0.038, 5.684],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'TMA / Kpone-Katamanso Distinction' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [0.034, 5.648],
          [0.033, 5.670],
          [0.031, 5.695],
        ],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'TMA / Ashaiman Northern Distinction (N1 Axis)' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-0.038, 5.684],
          [-0.0146, 5.686],
          [0.031, 5.695],
        ],
      },
    },
  ],
};

export const COMMUNITIES_26_GEOJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: COMMUNITIES_26.map((c) => ({
    type: 'Feature',
    properties: {
      id: c.id,
      number: c.number,
      shortName: c.shortName,
      name: c.name,
      municipality: c.municipality,
      sector: c.sector,
      color:
        c.municipality === 'Tema Metropolitan Assembly'
          ? '#54D6E8'
          : c.municipality === 'Tema West Municipal Assembly'
            ? '#7CC6FE'
            : '#E5A94C',
    },
    geometry: {
      type: 'Point',
      coordinates: [c.lng, c.lat],
    },
  })),
};

export const SETTLEMENTS_GEOJSON: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: ASSOCIATED_SETTLEMENTS.map((s) => ({
    type: 'Feature',
    properties: {
      id: s.id,
      shortName: s.shortName,
      name: s.name,
      category: s.category,
      municipality: s.municipality,
    },
    geometry: {
      type: 'Point',
      coordinates: [s.lng, s.lat],
    },
  })),
};
