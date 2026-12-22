export interface HistoricalSite {
  name: string;
  role: string;
  coords: [number, number];
}

export interface HistoricalEmpire {
  id: string;
  shortLabel: string;
  name: string;
  era: string;
  color: string;
  capital: string;
  peakRuler: string;
  highlights: string;
  bounds: [[number, number], [number, number]];
  coordinates: [number, number][]; // Smooth multi-vertex polygon tracing real coasts/rivers
  sites: HistoricalSite[];
}

export const HISTORICAL_EMPIRES: HistoricalEmpire[] = [
  {
    id: 'ivc',
    shortLabel: 'Indus Valley',
    name: 'Indus Valley Civilization',
    era: '3300–1300 BCE',
    color: '#B45309',
    capital: 'Harappa & Mohenjo-daro',
    peakRuler: 'Civic / Merchant Guilds',
    highlights: 'Grid town planning, underground drainage, Lothal dockyard, Dholavira reservoirs, Mesopotamia trade.',
    bounds: [[66.2, 20.5], [78.5, 33.8]],
    coordinates: [
      [66.8, 25.1], [66.6, 26.8], [67.8, 29.2], [69.5, 30.8], [71.2, 32.0],
      [73.2, 32.7], [74.9, 32.9], [76.2, 31.6], [77.6, 29.8], [77.8, 28.6],
      [76.8, 27.6], [75.2, 26.8], [73.6, 25.2], [72.5, 22.8], [71.8, 21.3],
      [70.4, 21.8], [69.0, 22.6], [68.4, 23.6], [67.8, 24.4], [66.8, 25.1],
    ],
    sites: [
      { name: 'Harappa', role: 'Major Urban Center', coords: [72.87, 30.63] },
      { name: 'Mohenjo-daro', role: 'Great Bath & Citadel', coords: [68.14, 27.32] },
      { name: 'Dholavira', role: 'UNESCO Water Reservoirs', coords: [70.21, 23.89] },
      { name: 'Lothal', role: 'Ancient Dockyard Port', coords: [72.25, 22.52] },
      { name: 'Rakhigarhi', role: 'Largest Indian Site', coords: [76.11, 29.29] },
      { name: 'Kalibangan', role: 'Ploughed Fields & Fire Altars', coords: [74.13, 29.47] },
    ],
  },
  {
    id: 'vedic',
    shortLabel: 'Vedic Period',
    name: 'Vedic Civilization (Kuru–Panchala)',
    era: '1500–500 BCE',
    color: '#D97706',
    capital: 'Hastinapura / Indraprastha',
    peakRuler: 'Tribal Assemblies (Sabha & Samiti)',
    highlights: 'Composition of Rigveda to Upanishads, shift from Sapta Sindhu pastoralism to iron-age Gangetic farming.',
    bounds: [[70.5, 24.0], [86.0, 34.0]],
    coordinates: [
      [71.0, 32.0], [72.8, 33.4], [74.8, 33.6], [76.8, 32.4], [78.4, 30.8],
      [80.2, 29.2], [82.6, 27.8], [84.8, 26.8], [85.4, 25.4], [83.6, 24.8],
      [81.2, 24.9], [78.8, 25.5], [76.4, 26.6], [74.4, 27.6], [72.6, 29.2],
      [71.4, 30.6], [71.0, 32.0],
    ],
    sites: [
      { name: 'Hastinapura', role: 'Kuru Capital', coords: [78.0, 29.17] },
      { name: 'Kurukshetra', role: 'Vedic Heartland', coords: [76.88, 29.97] },
      { name: 'Kaushambi', role: 'Later Vedic Center', coords: [81.4, 25.34] },
      { name: 'Vaishali', role: 'Early Republic (Gana-Sangha)', coords: [85.13, 25.99] },
    ],
  },
  {
    id: 'maurya',
    shortLabel: 'Maurya',
    name: 'Mauryan Empire',
    era: '322–185 BCE',
    color: '#991B1B',
    capital: 'Pataliputra (Patna)',
    peakRuler: 'Ashoka the Great',
    highlights: 'First pan-Indian empire, Kautilya’s Arthashastra, Ashokan Rock & Pillar Edicts, spread of Dhamma.',
    bounds: [[64.5, 11.5], [91.0, 36.0]],
    coordinates: [
      [66.4, 25.2], [65.8, 28.5], [66.8, 32.0], [69.0, 34.4], [71.5, 34.8],
      [74.5, 34.2], [76.8, 32.6], [78.8, 30.5], [81.5, 28.8], [84.8, 27.5],
      [88.2, 26.8], [90.2, 25.6], [89.4, 22.8], [87.6, 21.4], [85.6, 19.6],
      [83.2, 17.6], [80.8, 15.8], [79.4, 13.8], [77.6, 12.6], [75.8, 13.0],
      [74.4, 14.6], [73.4, 17.2], [72.8, 19.5], [72.2, 21.6], [70.2, 21.4],
      [68.8, 22.8], [67.8, 24.4], [66.4, 25.2],
    ],
    sites: [
      { name: 'Pataliputra', role: 'Imperial Capital', coords: [85.14, 25.61] },
      { name: 'Taxila', role: 'NW Provincial Capital', coords: [72.83, 33.75] },
      { name: 'Ujjain', role: 'Avanti Viceroyalty', coords: [75.78, 23.18] },
      { name: 'Sanchi', role: 'Great Stupa (Ashoka)', coords: [77.74, 23.48] },
      { name: 'Kalinga (Dhauli)', role: 'Rock Edict XIII Site', coords: [85.84, 20.19] },
      { name: 'Suvarnagiri', role: 'Southern Capital', coords: [76.59, 15.44] },
    ],
  },
  {
    id: 'gupta',
    shortLabel: 'Gupta',
    name: 'Gupta Empire',
    era: '320–550 CE',
    color: '#B45309',
    capital: 'Pataliputra & Ujjain',
    peakRuler: 'Chandragupta II (Vikramaditya)',
    highlights: 'Golden Age of Sanskrit (Kalidasa), astronomy (Aryabhata), Nalanda University, classical temple beginnings.',
    bounds: [[68.5, 18.5], [91.5, 32.8]],
    coordinates: [
      [69.2, 22.8], [70.8, 24.8], [72.4, 27.2], [73.8, 29.8], [75.2, 31.6],
      [77.2, 30.8], [79.8, 29.2], [82.8, 27.6], [86.2, 26.8], [89.4, 26.2],
      [90.2, 24.4], [89.2, 22.6], [87.4, 21.8], [85.2, 20.8], [82.6, 20.6],
      [79.6, 20.8], [76.8, 21.0], [74.4, 20.8], [72.6, 21.2], [70.6, 21.2],
      [69.2, 22.8],
    ],
    sites: [
      { name: 'Pataliputra', role: 'Primary Capital', coords: [85.14, 25.61] },
      { name: 'Ujjain', role: 'Second Capital (Navaratnas)', coords: [75.78, 23.18] },
      { name: 'Nalanda', role: 'Mahavihara University', coords: [85.44, 25.14] },
      { name: 'Prayagraj', role: 'Allahabad Pillar (Samudragupta)', coords: [81.84, 25.43] },
      { name: 'Deogarh', role: 'Dashavatara Temple', coords: [78.24, 24.53] },
    ],
  },
  {
    id: 'chola',
    shortLabel: 'Chola',
    name: 'Imperial Chola Empire',
    era: '850–1279 CE',
    color: '#0F766E',
    capital: 'Thanjavur & Gangaikonda Cholapuram',
    peakRuler: 'Rajaraja I & Rajendra I',
    highlights: 'Maritime power in Indian Ocean, Brihadisvara Temple, Chola bronzes, Uttaramerur village self-government.',
    bounds: [[74.0, 7.5], [84.5, 19.0]],
    coordinates: [
      [76.1, 8.2], [75.6, 10.2], [75.8, 12.2], [76.6, 13.8], [78.2, 15.6],
      [80.2, 16.4], [81.8, 16.8], [80.8, 14.8], [80.3, 13.1], [79.9, 11.4],
      [79.8, 10.2], [79.2, 9.2], [77.8, 8.2], [76.1, 8.2],
    ],
    sites: [
      { name: 'Thanjavur', role: 'Brihadisvara Temple Capital', coords: [79.13, 10.78] },
      { name: 'Gangaikonda Cholapuram', role: 'Rajendra I Capital', coords: [79.45, 11.21] },
      { name: 'Kanchipuram', role: 'Cultural & Temple Hub', coords: [79.7, 12.83] },
      { name: 'Nagapattinam', role: 'Major Maritime Port', coords: [79.84, 10.77] },
      { name: 'Uttaramerur', role: 'Local Self-Gov Inscription', coords: [79.76, 12.61] },
    ],
  },
  {
    id: 'delhi',
    shortLabel: 'Delhi Sultanate',
    name: 'Delhi Sultanate (Peak Tughlaq Extent)',
    era: '1206–1526 CE',
    color: '#4338CA',
    capital: 'Delhi (Mehrauli / Tughlaqabad)',
    peakRuler: 'Alauddin Khalji & Muhammad bin Tughlaq',
    highlights: 'Iqta system, market reforms, Indo-Islamic arch & dome architecture (Qutb Minar, Alai Darwaza).',
    bounds: [[67.5, 12.5], [90.5, 34.5]],
    coordinates: [
      [68.4, 24.4], [69.6, 28.0], [71.2, 31.4], [73.4, 33.4], [75.8, 32.8],
      [78.2, 30.8], [81.2, 28.8], [84.6, 27.2], [88.4, 26.2], [89.8, 24.2],
      [88.6, 22.0], [86.2, 20.6], [83.2, 18.8], [80.4, 16.8], [78.4, 14.8],
      [76.2, 15.2], [74.4, 17.6], [73.0, 20.2], [71.8, 21.8], [69.8, 22.6],
      [68.4, 24.4],
    ],
    sites: [
      { name: 'Delhi', role: 'Sultanate Capital (Qutb Minar)', coords: [77.19, 28.52] },
      { name: 'Daulatabad', role: 'Deccan Capital (Tughlaq)', coords: [75.21, 19.94] },
      { name: 'Warangal', role: 'Southern Campaign Center', coords: [79.59, 17.97] },
      { name: 'Gaur', role: 'Bengal Sultanate Hub', coords: [88.14, 24.86] },
    ],
  },
  {
    id: 'mughal',
    shortLabel: 'Mughal',
    name: 'Mughal Empire',
    era: '1526–1707 CE',
    color: '#047857',
    capital: 'Agra, Fatehpur Sikri & Shahjahanabad',
    peakRuler: 'Akbar & Aurangzeb (Peak Extent)',
    highlights: 'Mansabdari & Zabti land revenue, Sulh-i-kul tolerance, Taj Mahal, miniature painting & global textile trade.',
    bounds: [[65.5, 11.5], [93.0, 36.2]],
    coordinates: [
      [67.2, 24.8], [66.6, 28.6], [67.8, 32.2], [69.6, 34.8], [73.8, 35.2],
      [76.8, 33.4], [79.2, 30.8], [82.5, 28.4], [86.2, 27.0], [89.8, 26.2],
      [91.8, 24.8], [90.2, 22.4], [87.8, 21.2], [85.2, 19.6], [82.0, 17.4],
      [79.8, 14.8], [77.8, 12.8], [75.6, 13.4], [74.0, 16.0], [72.8, 19.2],
      [72.2, 21.4], [70.0, 21.6], [68.6, 23.0], [67.2, 24.8],
    ],
    sites: [
      { name: 'Agra', role: 'Taj Mahal & Fort Capital', coords: [78.04, 27.17] },
      { name: 'Fatehpur Sikri', role: 'Akbar’s Planned Capital', coords: [77.67, 27.09] },
      { name: 'Delhi (Red Fort)', role: 'Shahjahanabad', coords: [77.24, 28.66] },
      { name: 'Lahore', role: 'Imperial North Capital', coords: [74.34, 31.59] },
      { name: 'Aurangabad', role: 'Deccan Headquarters', coords: [75.34, 19.88] },
    ],
  },
  {
    id: 'maratha',
    shortLabel: 'Maratha',
    name: 'Maratha Confederacy',
    era: '1674–1818 CE',
    color: '#EA580C',
    capital: 'Raigad & Pune',
    peakRuler: 'Chhatrapati Shivaji Maharaj & Peshwa Baji Rao I',
    highlights: 'Ashtapradhan council, Guerrilla warfare (Ganimi Kava), Chauth & Sardeshmukhi, navy guarding Konkan coast.',
    bounds: [[70.0, 12.5], [87.5, 31.5]],
    coordinates: [
      [72.9, 15.8], [72.7, 19.2], [72.4, 21.8], [70.8, 22.8], [72.4, 24.2],
      [74.4, 25.8], [76.2, 27.8], [77.4, 29.2], [79.0, 27.6], [81.2, 25.2],
      [83.8, 23.0], [86.0, 21.2], [85.2, 19.6], [82.0, 18.8], [79.2, 17.8],
      [77.0, 16.0], [75.0, 14.8], [72.9, 15.8],
    ],
    sites: [
      { name: 'Raigad', role: 'Shivaji’s Coronation Capital', coords: [73.44, 18.23] },
      { name: 'Pune (Shaniwar Wada)', role: 'Peshwa Seat', coords: [73.85, 18.52] },
      { name: 'Gwalior', role: 'Scindia Confederacy Hub', coords: [78.18, 26.22] },
      { name: 'Indore', role: 'Holkar Capital', coords: [75.86, 22.72] },
      { name: 'Nagpur', role: 'Bhonsle Seat', coords: [79.09, 21.15] },
    ],
  },
  {
    id: 'british',
    shortLabel: 'British Raj',
    name: 'British India (Presidencies & Crown Rule)',
    era: '1858–1947 CE',
    color: '#475569',
    capital: 'Calcutta (to 1911) → New Delhi',
    peakRuler: 'Crown Rule & Freedom Movement',
    highlights: 'Constitutional Acts (1909, 1919, 1935), railway expansion, Drain of Wealth, Gandhian mass struggle to Independence.',
    bounds: [[67.5, 6.5], [97.8, 37.2]],
    coordinates: [
      [68.4, 23.6], [70.2, 27.6], [72.2, 31.8], [74.4, 35.6], [77.8, 36.2],
      [79.6, 33.4], [81.0, 30.2], [84.4, 27.6], [88.4, 27.6], [92.0, 27.8],
      [96.6, 28.0], [95.6, 24.4], [92.6, 22.0], [89.0, 21.8], [86.8, 20.4],
      [83.4, 17.6], [80.4, 13.0], [79.8, 10.2], [77.6, 8.2], [76.2, 9.8],
      [74.6, 13.8], [73.0, 17.8], [72.6, 21.4], [70.0, 21.2], [68.4, 23.6],
    ],
    sites: [
      { name: 'Calcutta', role: 'Imperial Capital (to 1911)', coords: [88.36, 22.57] },
      { name: 'New Delhi', role: 'Capital (post-1911)', coords: [77.21, 28.61] },
      { name: 'Dandi', role: 'Salt Satyagraha (1930)', coords: [72.81, 20.89] },
      { name: 'Sabarmati Ashram', role: 'Gandhian HQ', coords: [72.58, 23.06] },
      { name: 'Bombay', role: 'Quit India (1942)', coords: [72.83, 18.96] },
    ],
  },
];

export const HISTORICAL_EMPIRES_BY_ID: Record<string, HistoricalEmpire> = Object.fromEntries(
  HISTORICAL_EMPIRES.map((e) => [e.id, e])
);

export const getHistoricalGeoJson = (selectedId: string | null, compareAll = false): GeoJSON.FeatureCollection => {
  const active = compareAll
    ? HISTORICAL_EMPIRES
    : [HISTORICAL_EMPIRES_BY_ID[selectedId || 'maurya'] || HISTORICAL_EMPIRES_BY_ID.maurya];

  return {
    type: 'FeatureCollection',
    features: active.map((emp) => ({
      type: 'Feature',
      id: emp.id,
      properties: {
        id: emp.id,
        name: emp.name,
        era: emp.era,
        capital: emp.capital,
        ruler: emp.peakRuler,
        color: emp.color,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [emp.coordinates],
      },
    })),
  };
};

export const getHistoricalSitesGeoJson = (selectedId: string | null, compareAll = false): GeoJSON.FeatureCollection => {
  if (compareAll) return { type: 'FeatureCollection', features: [] };
  const emp = HISTORICAL_EMPIRES_BY_ID[selectedId || 'maurya'] || HISTORICAL_EMPIRES_BY_ID.maurya;
  return {
    type: 'FeatureCollection',
    features: emp.sites.map((site) => ({
      type: 'Feature',
      properties: {
        name: site.name,
        role: site.role,
        empire: emp.shortLabel,
        color: emp.color,
      },
      geometry: {
        type: 'Point',
        coordinates: site.coords,
      },
    })),
  };
};
