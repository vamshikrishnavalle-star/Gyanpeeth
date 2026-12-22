import type { MapLayer } from '../../stores/visualStore';

export const LAYER_COLORS: Record<MapLayer, string> = {
  rivers: '#2563EB',
  mountains: '#78350F',
  passes: '#B45309',
  soil: '#8B5E3C',
  climate: '#F59E0B',
  minerals: '#475569',
  tribes: '#EC4899',
  biosphere: '#16A34A',
  seismic: '#DC2626',
  economic: '#C68B1E',
  economy: '#92400E',
  historical: '#C45D30',
  gdp: '#7C3AED',
  trade: '#0D9488',
  isro: '#E11D48',
  defence: '#1E3A8A',
};

export const ALL_MAP_LAYERS: MapLayer[] = [
  'rivers',
  'mountains',
  'passes',
  'soil',
  'climate',
  'minerals',
  'biosphere',
  'seismic',
  'historical',
  'tribes',
  'economic',
  'gdp',
  'trade',
  'isro',
  'defence',
];

export const getIndiaLayerData = (layer: MapLayer): GeoJSON.FeatureCollection => {
  const features: GeoJSON.Feature[] = [];

  if (layer === 'rivers') {
    features.push(
      // Himalayan Rivers
      {
        type: 'Feature',
        properties: { name: 'Indus River', basin: 'Himalayan', length: '3,180 km', origin: 'Bokhar Chu (Tibet)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[81.25, 31.18], [79.1, 32.8], [77.58, 34.15], [75.8, 34.85], [74.35, 35.42], [72.6, 33.9], [71.1, 31.8], [70.3, 29.0], [68.4, 25.4], [67.45, 24.0]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Jhelum River', basin: 'Indus Tributary', length: '725 km', origin: 'Verinag Spring (J&K)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[75.25, 33.53], [74.8, 34.08], [74.55, 34.36], [73.47, 34.37], [73.7, 33.15], [72.15, 31.17]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Chenab River', basin: 'Indus Tributary', length: '960 km', origin: 'Bara Lacha La (HP)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[77.4, 32.75], [76.3, 32.9], [75.7, 33.1], [74.6, 32.9], [73.5, 32.1], [71.05, 29.35]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Sutlej River', basin: 'Indus Tributary', length: '1,450 km', origin: 'Rakshastal (Tibet)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[81.2, 30.6], [78.65, 31.8], [77.15, 31.3], [76.4, 31.0], [74.98, 31.16], [71.05, 29.35]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Ganga River', basin: 'Himalayan', length: '2,525 km', origin: 'Gangotri (Uttarakhand)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[78.93, 30.92], [78.6, 30.15], [78.16, 29.94], [79.4, 28.0], [80.35, 26.47], [81.84, 25.43], [83.01, 25.31], [85.14, 25.62], [87.2, 25.25], [88.0, 24.7], [88.35, 22.57], [88.15, 21.7]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Yamuna River', basin: 'Ganga Tributary', length: '1,376 km', origin: 'Yamunotri (Uttarakhand)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[78.46, 31.01], [77.6, 30.4], [77.23, 28.65], [77.68, 27.5], [78.02, 27.18], [79.6, 26.4], [81.84, 25.43]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Chambal River', basin: 'Yamuna Tributary', length: '1,024 km', origin: 'Janapav (MP)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[75.56, 22.45], [75.85, 25.18], [76.9, 25.8], [78.0, 26.75], [79.22, 26.48]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Ghaghara River', basin: 'Ganga Tributary', length: '1,080 km', origin: 'Mapchachungo (Tibet)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[81.2, 29.8], [81.1, 28.2], [82.19, 26.8], [83.6, 26.25], [84.65, 25.75]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Kosi River', basin: 'Ganga Tributary', length: '729 km', origin: 'Saptakoshi (Nepal)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[87.15, 26.85], [86.9, 26.3], [86.85, 25.7], [87.22, 25.42]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Son River', basin: 'Ganga Tributary', length: '784 km', origin: 'Amarkantak (MP)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[81.75, 22.68], [81.0, 24.0], [82.6, 24.5], [84.1, 24.9], [84.87, 25.67]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Brahmaputra River', basin: 'Himalayan', length: '2,900 km', origin: 'Angsi Glacier (Tibet)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[82.1, 30.2], [86.0, 29.2], [90.8, 29.3], [94.8, 29.6], [95.33, 28.07], [94.9, 27.47], [94.2, 26.95], [91.74, 26.19], [89.82, 25.9], [89.7, 24.0], [90.4, 22.8]] },
      },
      // Peninsular East-Flowing
      {
        type: 'Feature',
        properties: { name: 'Mahanadi River', basin: 'Peninsular (East)', length: '851 km', origin: 'Sihawa (Chhattisgarh)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[81.98, 20.3], [82.6, 21.7], [83.95, 21.5], [84.9, 20.8], [85.85, 20.48], [86.65, 20.28]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Godavari River', basin: 'Peninsular (Dakshin Ganga)', length: '1,465 km', origin: 'Trimbakeshwar (MH)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[73.53, 19.93], [75.3, 19.5], [77.32, 19.15], [79.4, 18.85], [80.82, 17.68], [81.77, 17.0], [82.32, 16.75]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Krishna River', basin: 'Peninsular (East)', length: '1,400 km', origin: 'Mahabaleshwar (MH)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[73.66, 17.92], [74.6, 16.8], [76.5, 16.25], [78.1, 16.05], [79.3, 16.57], [80.62, 16.51], [81.05, 15.75]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Tungabhadra River', basin: 'Krishna Tributary', length: '531 km', origin: 'Western Ghats (KA)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[75.55, 13.95], [76.46, 15.33], [77.4, 15.75], [78.25, 15.96]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Cauvery River', basin: 'Peninsular (East)', length: '805 km', origin: 'Talakaveri (KA)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[75.49, 12.38], [76.6, 12.4], [77.72, 11.9], [78.7, 10.83], [79.85, 11.14]] },
      },
      // Peninsular West-Flowing & Inland
      {
        type: 'Feature',
        properties: { name: 'Narmada River', basin: 'Rift Valley (West)', length: '1,312 km', origin: 'Amarkantak (MP)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[81.75, 22.67], [79.9, 23.13], [77.7, 22.75], [75.58, 22.17], [73.75, 21.83], [72.65, 21.65]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Tapi River', basin: 'Rift Valley (West)', length: '724 km', origin: 'Multai (MP)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[78.25, 21.77], [76.23, 21.31], [74.6, 21.25], [73.5, 21.26], [72.68, 21.1]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Luni River', basin: 'Inland Drainage (RJ)', length: '495 km', origin: 'Aravalli (Ajmer)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[74.6, 26.45], [73.1, 26.0], [72.2, 25.8], [71.15, 24.6]] },
      }
    );
  } else if (layer === 'mountains') {
    features.push(
      // Trans-Himalayas
      {
        type: 'Feature',
        properties: { name: 'Karakoram Range', type: 'Trans-Himalaya', highestPeak: 'K2 (8,611 m)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[74.3, 36.85], [75.8, 36.15], [76.51, 35.88], [77.9, 35.2]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Ladakh & Zanskar Ranges', type: 'Trans-Himalaya', significance: 'Cold desert & Indus gorge', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[75.5, 34.4], [77.2, 33.9], [78.8, 33.2], [79.5, 32.3]] },
      },
      // Himalayas (3 Parallel Belts)
      {
        type: 'Feature',
        properties: { name: 'Greater Himalayas (Himadri)', type: 'Young Fold Mountain', avgHeight: '6,000+ m', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[74.58, 35.24], [76.8, 33.8], [78.5, 31.8], [80.0, 30.3], [83.5, 28.8], [86.92, 27.98], [88.15, 27.7], [91.5, 27.85], [95.06, 29.63]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Lesser Himalayas (Pir Panjal–Dhauladhar)', type: 'Fold Mountain', significance: 'Kashmir Valley, Kullu, Kangra', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[74.1, 34.0], [75.7, 33.1], [76.6, 32.25], [77.8, 31.1], [79.5, 29.9], [82.0, 28.4], [85.5, 27.6], [88.2, 27.1], [92.5, 27.3]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Shiwalik Range (Outer Himalayas)', type: 'Foothills', significance: 'Duns (Dehradun) & Chos', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[74.8, 32.7], [76.5, 31.3], [78.0, 30.2], [79.8, 29.2], [83.0, 27.7], [87.2, 26.8], [91.0, 26.95], [94.8, 27.6]] },
      },
      // Purvanchal & NE
      {
        type: 'Feature',
        properties: { name: 'Purvanchal Hills (Patkai–Naga–Mizo)', type: 'Eastern Hills', significance: 'Indo-Myanmar arc', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[96.2, 27.4], [95.3, 26.6], [94.5, 25.6], [93.9, 24.5], [92.9, 23.2], [92.7, 22.1]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Garo–Khasi–Jaintia Hills', type: 'Meghalaya Plateau', significance: 'Mawsynram & Cherrapunji rainfall', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[90.15, 25.55], [91.3, 25.4], [92.4, 25.45]] },
      },
      // Peninsular Ranges
      {
        type: 'Feature',
        properties: { name: 'Aravalli Range', type: 'Old Fold Mountain', highestPeak: 'Guru Shikhar (1,722 m)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[72.6, 24.5], [73.6, 25.3], [74.6, 26.4], [75.8, 27.1], [77.15, 28.58]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Vindhya Range', type: 'Block / Escarpment', significance: 'North-South divide', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[73.8, 22.5], [75.5, 22.5], [77.8, 22.9], [80.0, 23.5], [82.8, 24.7]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Satpura Range', type: 'Block Mountain', highestPeak: 'Dhupgarh (1,350 m)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[73.9, 21.7], [75.8, 21.8], [78.4, 22.4], [81.7, 22.7]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Western Ghats (Sahyadri)', type: 'UNESCO Hotspot / Escarpment', highestPeak: 'Anamudi (2,695 m)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[73.7, 21.0], [73.5, 19.0], [73.65, 17.6], [74.2, 15.6], [75.2, 13.5], [76.5, 11.4], [77.1, 10.17], [77.35, 8.6]] },
      },
      {
        type: 'Feature',
        properties: { name: 'Eastern Ghats', type: 'Dissected Hills', highestPeak: 'Jindhagada (1,690 m)', syllabus: '/syllabus/geography' },
        geometry: { type: 'LineString', coordinates: [[84.9, 20.4], [83.2, 18.8], [82.0, 17.6], [80.2, 15.9], [79.3, 14.0], [78.6, 12.1], [77.5, 11.5]] },
      }
    );
  } else if (layer === 'passes') {
    features.push(
      { type: 'Feature', properties: { name: 'K2 (Godwin-Austen)', type: 'Peak', elevation: '8,611 m', region: 'Karakoram (Ladakh)', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [76.51, 35.88] } },
      { type: 'Feature', properties: { name: 'Kangchenjunga', type: 'Peak', elevation: '8,586 m', region: 'Sikkim–Nepal', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [88.14, 27.7] } },
      { type: 'Feature', properties: { name: 'Nanda Devi', type: 'Peak', elevation: '7,816 m', region: 'Uttarakhand', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [79.97, 30.37] } },
      { type: 'Feature', properties: { name: 'Anamudi', type: 'Peak', elevation: '2,695 m', region: 'Anaimalai (Kerala)', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [77.06, 10.17] } },
      { type: 'Feature', properties: { name: 'Guru Shikhar', type: 'Peak', elevation: '1,722 m', region: 'Mt. Abu (Rajasthan)', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [72.77, 24.65] } },
      { type: 'Feature', properties: { name: 'Zoji La Pass', type: 'Pass', connects: 'Srinagar–Leh (NH-1)', region: 'Ladakh/J&K', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [75.47, 34.28] } },
      { type: 'Feature', properties: { name: 'Khardung La', type: 'Pass', connects: 'Leh–Nubra/Shyok', region: 'Ladakh', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [77.6, 34.28] } },
      { type: 'Feature', properties: { name: 'Shipki La', type: 'Pass', connects: 'HP–Tibet (Sutlej entry)', region: 'Himachal Pradesh', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [78.76, 31.82] } },
      { type: 'Feature', properties: { name: 'Nathu La', type: 'Pass', connects: 'Sikkim–Chumbi Valley', region: 'Sikkim', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [88.83, 27.38] } },
      { type: 'Feature', properties: { name: 'Bomdi La / Sela Pass', type: 'Pass', connects: 'Tawang–Assam', region: 'Arunachal Pradesh', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [92.11, 27.51] } },
      { type: 'Feature', properties: { name: 'Palghat Gap', type: 'Gap', connects: 'Kerala–Tamil Nadu', region: 'Western Ghats', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [76.65, 10.78] } }
    );
  } else if (layer === 'soil') {
    features.push(
      { type: 'Feature', properties: { name: 'Alluvial Soil (~43%)', region: 'Indo-Gangetic-Brahmaputra Plains', crops: 'Wheat, Rice, Sugarcane', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[73.8, 31.5], [76.8, 31.0], [80.0, 29.0], [84.5, 27.2], [89.0, 26.5], [95.0, 27.6], [94.0, 26.4], [89.0, 25.0], [88.2, 22.0], [85.0, 24.5], [80.5, 25.0], [77.5, 26.8], [74.2, 29.0], [73.8, 31.5]]] } },
      { type: 'Feature', properties: { name: 'Black / Regur Soil (~15%)', region: 'Deccan Trap (MH, MP, GJ)', crops: 'Cotton, Soybean, Sugarcane', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[71.2, 22.4], [75.0, 23.0], [79.0, 22.2], [79.4, 19.2], [77.6, 16.5], [74.6, 15.6], [73.2, 18.2], [71.2, 22.4]]] } },
      { type: 'Feature', properties: { name: 'Red & Yellow Soil (~18%)', region: 'Eastern & Southern Peninsula', crops: 'Millets, Groundnut, Pulses', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[78.5, 21.0], [84.5, 22.5], [85.5, 19.8], [81.0, 16.5], [79.5, 10.5], [77.2, 8.8], [75.6, 12.5], [76.5, 16.0], [78.5, 21.0]]] } },
      { type: 'Feature', properties: { name: 'Arid / Desert Soil (~10%)', region: 'Thar Desert (Rajasthan)', crops: 'Bajra, Guar (with canal)', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[69.5, 27.0], [73.8, 29.0], [74.2, 26.2], [71.5, 24.6], [69.5, 27.0]]] } }
    );
  } else if (layer === 'climate') {
    features.push(
      { type: 'Feature', properties: { name: 'Tropical Wet (Amw)', region: 'Western Ghats & NE India', rainfall: '>250 cm/yr', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[72.9, 19.5], [74.2, 19.5], [77.1, 8.5], [75.8, 8.5], [72.9, 19.5]]] } },
      { type: 'Feature', properties: { name: 'Hot Arid (BWhw)', region: 'Western Rajasthan', rainfall: '<25 cm/yr', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[69.5, 27.0], [73.5, 29.5], [73.8, 25.6], [70.8, 24.6], [69.5, 27.0]]] } },
      { type: 'Feature', properties: { name: 'Alpine / Tundra (ET)', region: 'High Himalayas & Ladakh', rainfall: 'Snowfall / Cold Desert', syllabus: '/syllabus/geography' }, geometry: { type: 'Polygon', coordinates: [[[73.2, 36.2], [79.2, 35.8], [79.8, 32.0], [75.0, 33.8], [73.2, 36.2]]] } }
    );
  } else if (layer === 'minerals') {
    features.push(
      { type: 'Feature', properties: { name: 'Chhota Nagpur Plateau', mineral: 'Coal, Iron, Mica, Bauxite', region: 'Jharkhand–Odisha–WB', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [85.3, 23.35] } },
      { type: 'Feature', properties: { name: 'Bailadila Range', mineral: 'High-grade Hematite Iron', region: 'Chhattisgarh', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [81.23, 18.7] } },
      { type: 'Feature', properties: { name: 'Khetri Belt', mineral: 'Copper', region: 'Rajasthan', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [75.79, 28.0] } },
      { type: 'Feature', properties: { name: 'Reasi Lithium Reserve', mineral: 'Lithium (Critical Mineral)', region: 'Jammu & Kashmir', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [74.83, 33.08] } },
      { type: 'Feature', properties: { name: 'Kolar Gold Fields', mineral: 'Gold', region: 'Karnataka', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [78.27, 12.95] } },
      { type: 'Feature', properties: { name: 'Mumbai High', mineral: 'Offshore Petroleum & Gas', region: 'Arabian Sea', syllabus: '/syllabus/geography' }, geometry: { type: 'Point', coordinates: [71.35, 19.42] } }
    );
  } else if (layer === 'biosphere') {
    features.push(
      { type: 'Feature', properties: { name: 'Nilgiri Biosphere', status: 'UNESCO MAB (1986)', region: 'TN–KL–KA', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [76.55, 11.55] } },
      { type: 'Feature', properties: { name: 'Sundarbans', status: 'UNESCO Site & Ramsar', region: 'West Bengal', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [88.9, 21.95] } },
      { type: 'Feature', properties: { name: 'Kaziranga NP', status: 'One-Horned Rhino', region: 'Assam', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [93.36, 26.65] } },
      { type: 'Feature', properties: { name: 'Nanda Devi BR', status: 'UNESCO MAB', region: 'Uttarakhand', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [79.9, 30.4] } },
      { type: 'Feature', properties: { name: 'Gulf of Mannar', status: 'Marine Biosphere', region: 'Tamil Nadu', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [78.9, 9.15] } },
      { type: 'Feature', properties: { name: 'Kuno National Park', status: 'Project Cheetah', region: 'Madhya Pradesh', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [77.08, 25.82] } },
      { type: 'Feature', properties: { name: 'Chilika Lake', status: 'First Ramsar Site (1981)', region: 'Odisha', syllabus: '/syllabus/environment' }, geometry: { type: 'Point', coordinates: [85.32, 19.72] } }
    );
  } else if (layer === 'seismic') {
    features.push(
      { type: 'Feature', properties: { name: 'Zone V — Northeast India', risk: 'Very High (MSK IX+)', syllabus: '/syllabus/environment' }, geometry: { type: 'Polygon', coordinates: [[[89.8, 28.0], [97.1, 28.5], [96.0, 24.0], [92.2, 22.2], [89.8, 25.6], [89.8, 28.0]]] } },
      { type: 'Feature', properties: { name: 'Zone V — Kutch (Gujarat)', risk: 'Very High (MSK IX+)', syllabus: '/syllabus/environment' }, geometry: { type: 'Polygon', coordinates: [[[68.4, 24.5], [71.2, 24.2], [70.8, 22.6], [68.8, 22.8], [68.4, 24.5]]] } },
      { type: 'Feature', properties: { name: 'Zone V — Himalayan Arc', risk: 'Very High (MSK IX+)', syllabus: '/syllabus/environment' }, geometry: { type: 'Polygon', coordinates: [[[74.2, 34.4], [79.8, 31.4], [81.0, 29.5], [78.2, 30.1], [73.8, 33.4], [74.2, 34.4]]] } },
      { type: 'Feature', properties: { name: 'Zone IV — Indo-Gangetic / Delhi', risk: 'High (MSK VIII)', syllabus: '/syllabus/environment' }, geometry: { type: 'Polygon', coordinates: [[[74.8, 31.2], [81.5, 28.8], [86.0, 27.0], [85.0, 25.5], [77.0, 27.5], [74.8, 31.2]]] } }
    );
  } else if (layer === 'historical') {
    features.push(
      { type: 'Feature', id: 'ivc', properties: { id: 'ivc', name: 'Indus Valley Civilization', era: '3300–1300 BCE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[66.5, 25.2], [68.5, 32.0], [74.5, 32.8], [77.0, 29.8], [74.0, 26.8], [71.2, 21.8], [68.5, 23.0], [66.5, 25.2]]] } },
      { type: 'Feature', id: 'vedic', properties: { id: 'vedic', name: 'Vedic Period', era: '1500–500 BCE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[71.5, 32.0], [78.5, 30.2], [83.5, 26.5], [80.0, 25.0], [74.5, 27.2], [71.5, 32.0]]] } },
      { type: 'Feature', id: 'maurya', properties: { id: 'maurya', name: 'Mauryan Empire', era: '322–185 BCE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[66.5, 34.5], [76.0, 34.0], [88.5, 27.0], [86.5, 20.5], [79.5, 13.5], [74.5, 14.5], [69.0, 23.5], [66.5, 34.5]]] } },
      { type: 'Feature', id: 'gupta', properties: { id: 'gupta', name: 'Gupta Empire', era: '320–550 CE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[69.5, 24.5], [74.0, 31.2], [88.0, 26.8], [88.5, 22.2], [81.0, 20.5], [74.5, 20.5], [69.5, 24.5]]] } },
      { type: 'Feature', id: 'chola', properties: { id: 'chola', name: 'Chola Empire', era: '850–1279 CE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[76.2, 13.5], [80.5, 14.8], [82.0, 17.0], [80.2, 9.8], [77.5, 8.2], [76.2, 13.5]]] } },
      { type: 'Feature', id: 'delhi', properties: { id: 'delhi', name: 'Delhi Sultanate', era: '1206–1526 CE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[70.5, 24.5], [72.0, 32.5], [87.5, 26.2], [86.0, 21.8], [78.5, 18.0], [72.5, 20.0], [70.5, 24.5]]] } },
      { type: 'Feature', id: 'mughal', properties: { id: 'mughal', name: 'Mughal Empire', era: '1526–1707 CE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[68.0, 34.8], [77.5, 34.5], [90.0, 26.5], [87.5, 20.5], [80.0, 14.5], [74.0, 15.5], [69.0, 23.0], [68.0, 34.8]]] } },
      { type: 'Feature', id: 'maratha', properties: { id: 'maratha', name: 'Maratha Empire', era: '1674–1818 CE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[72.5, 16.5], [72.8, 23.5], [77.5, 25.5], [83.0, 22.0], [79.5, 16.0], [75.0, 14.5], [72.5, 16.5]]] } },
      { type: 'Feature', id: 'british', properties: { id: 'british', name: 'British Raj', era: '1858–1947 CE', syllabus: '/syllabus/history' }, geometry: { type: 'Polygon', coordinates: [[[68.2, 23.5], [73.8, 35.5], [78.8, 34.8], [88.5, 27.6], [96.5, 28.0], [92.5, 21.5], [86.5, 20.0], [79.5, 8.2], [73.0, 15.0], [68.2, 23.5]]] } }
    );
  } else if (layer === 'tribes') {
    features.push(
      { type: 'Feature', properties: { name: 'Bhils', region: 'MP, GJ, RJ, MH', note: 'Largest ST group in India', syllabus: '/syllabus/indian-society' }, geometry: { type: 'Point', coordinates: [74.5, 22.8] } },
      { type: 'Feature', properties: { name: 'Gonds', region: 'MP, CG, MH, OD', note: 'Major Central Indian tribe', syllabus: '/syllabus/indian-society' }, geometry: { type: 'Point', coordinates: [80.2, 21.6] } },
      { type: 'Feature', properties: { name: 'Santhals', region: 'JH, WB, OD, BR', note: 'Santhal Hul (1855)', syllabus: '/syllabus/indian-society' }, geometry: { type: 'Point', coordinates: [87.2, 24.2] } },
      { type: 'Feature', properties: { name: 'Khasi / Garo / Naga', region: 'Meghalaya & Nagaland', note: 'Matrilineal traditions (Khasi/Garo)', syllabus: '/syllabus/indian-society' }, geometry: { type: 'Point', coordinates: [91.9, 25.5] } },
      { type: 'Feature', properties: { name: 'Sentinelese / Jarawa', region: 'Andaman Islands', note: 'PVTG groups', syllabus: '/syllabus/indian-society' }, geometry: { type: 'Point', coordinates: [92.25, 11.55] } }
    );
  } else if (layer === 'economic') {
    features.push(
      { type: 'Feature', properties: { name: 'Delhi–Mumbai Industrial Corridor (DMIC)', type: 'Flagship Corridor', length: '1,504 km', syllabus: '/syllabus/economy' }, geometry: { type: 'LineString', coordinates: [[77.21, 28.61], [75.79, 26.91], [72.57, 23.02], [72.83, 21.17], [72.87, 19.07]] } },
      { type: 'Feature', properties: { name: 'Chennai–Bengaluru Corridor (CBIC)', type: 'Industrial Corridor', length: '560 km', syllabus: '/syllabus/economy' }, geometry: { type: 'LineString', coordinates: [[80.27, 13.08], [79.13, 12.92], [77.59, 12.97]] } },
      { type: 'Feature', properties: { name: 'East Coast Economic Corridor (ECEC)', type: 'Industrial Corridor', length: '2,500 km', syllabus: '/syllabus/economy' }, geometry: { type: 'LineString', coordinates: [[88.36, 22.57], [85.82, 20.29], [83.22, 17.68], [80.27, 13.08]] } }
    );
  } else if (layer === 'gdp') {
    features.push(
      { type: 'Feature', properties: { name: 'Mumbai MMR', role: 'Financial Capital', sector: 'Finance & Services', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [72.87, 19.07] } },
      { type: 'Feature', properties: { name: 'Delhi NCR', role: 'Services & Policy Hub', sector: 'IT, Retail, Admin', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [77.21, 28.61] } },
      { type: 'Feature', properties: { name: 'Bengaluru', role: 'Tech & Startup Capital', sector: 'IT & R&D', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [77.59, 12.97] } },
      { type: 'Feature', properties: { name: 'Hyderabad', role: 'Pharma & Tech Hub', sector: 'Biotech & IT', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [78.48, 17.38] } },
      { type: 'Feature', properties: { name: 'Chennai', role: 'Detroit of India', sector: 'Auto & Mfg', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [80.27, 13.08] } },
      { type: 'Feature', properties: { name: 'Ahmedabad–GIFT City', role: 'IFSC & Mfg Hub', sector: 'Textiles, Finance', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [72.57, 23.02] } }
    );
  } else if (layer === 'trade') {
    features.push(
      { type: 'Feature', properties: { name: 'JNPT (Nhava Sheva)', type: 'Major Container Port', state: 'Maharashtra', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [72.95, 18.95] } },
      { type: 'Feature', properties: { name: 'Mundra Port', type: 'Largest Commercial Port', state: 'Gujarat', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [69.7, 22.84] } },
      { type: 'Feature', properties: { name: 'Visakhapatnam Port', type: 'Deep-Water East Port', state: 'Andhra Pradesh', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [83.29, 17.68] } },
      { type: 'Feature', properties: { name: 'Kochi (Vallarpadam)', type: 'Transshipment Hub', state: 'Kerala', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [76.26, 9.96] } },
      { type: 'Feature', properties: { name: 'Paradip Port', type: 'Mineral Export Port', state: 'Odisha', syllabus: '/syllabus/economy' }, geometry: { type: 'Point', coordinates: [86.67, 20.26] } }
    );
  } else if (layer === 'isro') {
    features.push(
      { type: 'Feature', properties: { name: 'SDSC SHAR (Sriharikota)', role: 'Primary Launch Site', state: 'Andhra Pradesh', syllabus: '/syllabus/science-tech' }, geometry: { type: 'Point', coordinates: [80.23, 13.72] } },
      { type: 'Feature', properties: { name: 'VSSC (Thumba)', role: 'Rocket & Propulsion R&D', state: 'Kerala', syllabus: '/syllabus/science-tech' }, geometry: { type: 'Point', coordinates: [76.86, 8.53] } },
      { type: 'Feature', properties: { name: 'ISRO HQ / ISTRAC', role: 'Mission Control', state: 'Bengaluru, KA', syllabus: '/syllabus/science-tech' }, geometry: { type: 'Point', coordinates: [77.57, 13.03] } },
      { type: 'Feature', properties: { name: 'SAC (Ahmedabad)', role: 'Satellite Payloads', state: 'Gujarat', syllabus: '/syllabus/science-tech' }, geometry: { type: 'Point', coordinates: [72.52, 23.02] } },
      { type: 'Feature', properties: { name: 'Kulasekarapattinam', role: 'Upcoming SSLV Launchpad', state: 'Tamil Nadu', syllabus: '/syllabus/science-tech' }, geometry: { type: 'Point', coordinates: [78.05, 8.4] } }
    );
  } else if (layer === 'defence') {
    features.push(
      { type: 'Feature', properties: { name: 'Andaman & Nicobar Command', role: 'Only Tri-Service Command', region: 'Port Blair', syllabus: '/syllabus/internal-security' }, geometry: { type: 'Point', coordinates: [92.73, 11.62] } },
      { type: 'Feature', properties: { name: 'INS Kadamba (Karwar)', role: 'Western Naval Base', state: 'Karnataka', syllabus: '/syllabus/internal-security' }, geometry: { type: 'Point', coordinates: [74.12, 14.8] } },
      { type: 'Feature', properties: { name: 'Dr. APJ Abdul Kalam Island', role: 'Agni Missile Test Range', state: 'Odisha', syllabus: '/syllabus/science-tech' }, geometry: { type: 'Point', coordinates: [87.09, 20.76] } },
      { type: 'Feature', properties: { name: 'Eastern Naval Command', role: 'INS Arihant Home Base', state: 'Visakhapatnam, AP', syllabus: '/syllabus/internal-security' }, geometry: { type: 'Point', coordinates: [83.31, 17.7] } }
    );
  }

  return { type: 'FeatureCollection', features };
};
