import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useVisualStore, MapLayer } from '../../stores/visualStore';
import { Map as MapIcon } from 'lucide-react';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

// Improved validation: Check if token exists, isn't a placeholder, and follows Mapbox format (starts with pk. or sk.)
const isValidTokenFormat = (token: string) => {
  if (!token) return false;
  if (token.includes('placeholder')) return false;
  return token.startsWith('pk.') || token.startsWith('sk.');
};

const isTokenValid = isValidTokenFormat(MAPBOX_TOKEN);

if (isTokenValid) {
  mapboxgl.accessToken = MAPBOX_TOKEN;
}

const LAYER_COLORS: Record<MapLayer, string> = {
  rivers: '#3b82f6',
  soil: '#8B5E3C',
  climate: '#f59e0b',
  minerals: '#64748b',
  tribes: '#ec4899',
  biosphere: '#2D8F6F',
  seismic: '#ef4444',
  economic: '#C68B1E',
  economy: '#8B4513',
  historical: '#C45D30',
  gdp: '#8b5cf6',
  trade: '#10b981',
  isro: '#f43f5e',
  defence: '#3b82f6'
};

// Mock GeoJSON Data Generator
const getMockData = (layer: MapLayer): GeoJSON.FeatureCollection => {
  const features: GeoJSON.Feature[] = [];
  
  if (layer === 'rivers') {
    features.push({
      type: 'Feature',
      properties: { name: 'Ganga River', length: '2525 km', significance: 'Lifeline of North India' },
      geometry: { type: 'LineString', coordinates: [[78.96, 30.1], [80.3, 27.5], [83.1, 25.6], [85.1, 25.6], [88.3, 22.5]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Indus River', length: '3180 km', significance: 'Cradle of IVC' },
      geometry: { type: 'LineString', coordinates: [[81.2, 31.2], [77.5, 34.1], [74.3, 35.5], [71.6, 33.1], [68.1, 24.5]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Godavari River', length: '1465 km', significance: 'Dakshin Ganga' },
      geometry: { type: 'LineString', coordinates: [[73.5, 19.9], [77.3, 18.8], [80.8, 17.5], [82.3, 16.9]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Brahmaputra River', length: '2900 km', significance: 'Lifeline of Assam & NE India' },
      geometry: { type: 'LineString', coordinates: [[82.0, 30.8], [91.5, 29.2], [95.3, 28.1], [91.7, 26.2], [89.8, 24.0]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Narmada River', length: '1312 km', significance: 'West-flowing Rift Valley River' },
      geometry: { type: 'LineString', coordinates: [[81.7, 22.7], [78.8, 22.8], [75.8, 22.1], [72.6, 21.7]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Krishna River', length: '1400 km', significance: 'Major Peninsular East-Flowing River' },
      geometry: { type: 'LineString', coordinates: [[73.7, 17.9], [76.5, 16.3], [79.5, 16.5], [81.0, 15.8]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Cauvery River', length: '805 km', significance: 'Sacred River of South India' },
      geometry: { type: 'LineString', coordinates: [[75.5, 12.4], [77.2, 12.2], [78.7, 10.8], [79.8, 11.1]] }
    });
  } else if (layer === 'soil') {
    features.push({
      type: 'Feature',
      properties: { name: 'Alluvial Soil', region: 'Indo-Gangetic Plains', fertility: 'High' },
      geometry: { type: 'Polygon', coordinates: [[[74, 31], [88, 26], [89, 24], [85, 24], [77, 28], [74, 31]]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Black Soil', region: 'Deccan Trap', fertility: 'Good for Cotton' },
      geometry: { type: 'Polygon', coordinates: [[[73, 22], [79, 21], [78, 16], [74, 16], [73, 22]]] }
    });
  } else if (layer === 'historical') {
    features.push({
      type: 'Feature',
      id: 'ivc',
      properties: { name: 'Indus Valley Civilization', era: '3300-1300 BCE', id: 'ivc' },
      geometry: { type: 'Polygon', coordinates: [[[66, 25], [66, 32], [74, 32], [74, 28], [70, 25], [66, 25]]] }
    });
    features.push({
      type: 'Feature',
      id: 'vedic',
      properties: { name: 'Vedic Period', era: '1500-500 BCE', id: 'vedic' },
      geometry: { type: 'Polygon', coordinates: [[[70, 28], [70, 32], [78, 30], [78, 26], [70, 28]]] }
    });
    features.push({
      type: 'Feature',
      id: 'maurya',
      properties: { name: 'Mauryan Empire', era: '322-185 BCE', id: 'maurya' },
      geometry: { type: 'Polygon', coordinates: [[[68, 34], [88, 27], [86, 20], [78, 12], [74, 15], [70, 24], [68, 34]]] }
    });
    features.push({
      type: 'Feature',
      id: 'gupta',
      properties: { name: 'Gupta Empire', era: '319-543 CE', id: 'gupta' },
      geometry: { type: 'Polygon', coordinates: [[[72, 24], [72, 30], [88, 26], [88, 22], [78, 20], [72, 24]]] }
    });
    features.push({
      type: 'Feature',
      id: 'chola',
      properties: { name: 'Chola Empire', era: '300-1279 CE', id: 'chola' },
      geometry: { type: 'Polygon', coordinates: [[[76, 14], [80, 14], [80, 10], [77, 8], [76, 14]]] }
    });
    features.push({
      type: 'Feature',
      id: 'delhi',
      properties: { name: 'Delhi Sultanate', era: '1206-1526 CE', id: 'delhi' },
      geometry: { type: 'Polygon', coordinates: [[[70, 24], [70, 32], [86, 26], [86, 22], [78, 18], [70, 24]]] }
    });
    features.push({
      type: 'Feature',
      id: 'mughal',
      properties: { name: 'Mughal Empire', era: '1526-1857 CE', id: 'mughal' },
      geometry: { type: 'Polygon', coordinates: [[[69, 35], [89, 26], [85, 18], [75, 18], [71, 24], [69, 35]]] }
    });
    features.push({
      type: 'Feature',
      id: 'maratha',
      properties: { name: 'Maratha Empire', era: '1674-1818 CE', id: 'maratha' },
      geometry: { type: 'Polygon', coordinates: [[[72, 16], [72, 24], [80, 22], [80, 14], [76, 14], [72, 16]]] }
    });
    features.push({
      type: 'Feature',
      id: 'british',
      properties: { name: 'British Raj', era: '1858-1947 CE', id: 'british' },
      geometry: { type: 'Polygon', coordinates: [[[66, 35], [96, 28], [90, 20], [80, 8], [72, 15], [66, 24], [66, 35]]] }
    });
  } else if (layer === 'minerals') {
    features.push({
      type: 'Feature',
      properties: { name: 'Chhota Nagpur Plateau', mineral: 'Iron & Coal', status: 'Major Hub' },
      geometry: { type: 'Point', coordinates: [85.3, 23.3] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Kolar Gold Fields', mineral: 'Gold', status: 'Historical' },
      geometry: { type: 'Point', coordinates: [78.2, 12.9] }
    });
  } else if (layer === 'climate') {
    features.push({
      type: 'Feature',
      properties: { name: 'Tropical Monsoon', region: 'Western Ghats & North East', rainfall: 'Heavy' },
      geometry: { type: 'Polygon', coordinates: [[[73, 19], [74, 19], [77, 8], [76, 8], [73, 19]]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Arid / Desert', region: 'Thar Desert', rainfall: 'Very Low' },
      geometry: { type: 'Polygon', coordinates: [[[69, 28], [74, 29], [73, 25], [69, 24], [69, 28]]] }
    });
  } else if (layer === 'biosphere') {
    features.push({
      type: 'Feature',
      properties: { name: 'Nilgiri Biosphere', state: 'TN, Kerala, Karnataka', established: 1986 },
      geometry: { type: 'Polygon', coordinates: [[[76, 12], [77, 12], [77, 11], [76, 11], [76, 12]]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Sundarbans', state: 'West Bengal', established: 1989 },
      geometry: { type: 'Polygon', coordinates: [[[88, 22], [89, 22], [89, 21.5], [88, 21.5], [88, 22]]] }
    });
  } else if (layer === 'tribes') {
    features.push({
      type: 'Feature',
      properties: { name: 'Bhils', region: 'Central & Western India', population: 'Largest tribal group' },
      geometry: { type: 'Polygon', coordinates: [[[73, 24], [76, 24], [76, 21], [73, 21], [73, 24]]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Gonds', region: 'Central India', population: 'Second largest tribal group' },
      geometry: { type: 'Polygon', coordinates: [[[78, 23], [82, 23], [82, 18], [78, 18], [78, 23]]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Santhals', region: 'Eastern India', population: 'Major group in Jharkhand/WB' },
      geometry: { type: 'Polygon', coordinates: [[[85, 25], [88, 25], [88, 22], [85, 22], [85, 25]]] }
    });
  } else if (layer === 'seismic') {
    features.push({
      type: 'Feature',
      properties: { name: 'Zone V', risk: 'Very High Risk', regions: 'Himalayas, North-East, Kutch' },
      geometry: { type: 'Polygon', coordinates: [[[90, 28], [97, 28], [97, 22], [90, 22], [90, 28]]] } // NE India
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Zone IV', risk: 'High Risk', regions: 'Delhi, Indo-Gangetic Plains' },
      geometry: { type: 'Polygon', coordinates: [[[76, 30], [80, 30], [80, 27], [76, 27], [76, 30]]] } // Delhi/NCR
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Zone V (Kutch)', risk: 'Very High Risk', regions: 'Gujarat' },
      geometry: { type: 'Polygon', coordinates: [[[68, 24], [71, 24], [71, 22], [68, 22], [68, 24]]] } // Kutch
    });
  } else if (layer === 'economic') {
    features.push({
      type: 'Feature',
      properties: { name: 'Delhi-Mumbai Industrial Corridor', type: 'Industrial Corridor', status: 'Under Development' },
      geometry: { type: 'LineString', coordinates: [[77.2, 28.6], [75.8, 26.9], [72.5, 23.0], [72.8, 19.0]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Chennai-Bengaluru Industrial Corridor', type: 'Industrial Corridor', status: 'Under Development' },
      geometry: { type: 'LineString', coordinates: [[80.2, 13.0], [79.0, 12.5], [77.5, 12.9]] }
    });
  } else if (layer === 'economy') {
    features.push({
      type: 'Feature',
      properties: { name: 'Industrial Corridor', type: 'Delhi-Mumbai', status: 'Operational' },
      geometry: { type: 'LineString', coordinates: [[77.2, 28.6], [72.8, 19.0]] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'GDP Hub', region: 'Mumbai', contribution: 'High' },
      geometry: { type: 'Point', coordinates: [72.87, 19.07] }
    });
    features.push({
      type: 'Feature',
      properties: { name: 'Trade Route', type: 'Maritime', volume: 'High' },
      geometry: { type: 'LineString', coordinates: [[72.8, 19.0], [80.2, 13.0]] }
    });
  } else if (layer === 'gdp') {
    features.push({
      type: 'Feature',
      properties: { name: 'Major GDP Hub', region: 'Mumbai', contribution: 'High' },
      geometry: { type: 'Point', coordinates: [72.87, 19.07] }
    });
  } else if (layer === 'trade') {
    features.push({
      type: 'Feature',
      properties: { name: 'Major Port', region: 'Chennai', tradeVolume: 'High' },
      geometry: { type: 'Point', coordinates: [80.27, 13.08] }
    });
  } else if (layer === 'isro') {
    features.push({
      type: 'Feature',
      properties: { name: 'Satish Dhawan Space Centre', region: 'Sriharikota', type: 'Launch Site' },
      geometry: { type: 'Point', coordinates: [80.23, 13.72] }
    });
  } else if (layer === 'defence') {
    features.push({
      type: 'Feature',
      properties: { name: 'Strategic Base', region: 'Andaman & Nicobar', type: 'Naval Base' },
      geometry: { type: 'Point', coordinates: [92.75, 11.62] }
    });
  }
  
  return { type: 'FeatureCollection', features };
};

export default function IndiaMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const popup = useRef<mapboxgl.Popup | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const { activeLayers, selectedEntity } = useVisualStore();

  useEffect(() => {
    if (!isTokenValid) {
      console.warn('Mapbox: Token is invalid or missing.');
      return;
    }
    if (map.current || !mapContainer.current) return;

    try {
      // Set token right before initialization to ensure it's picked up
      mapboxgl.accessToken = MAPBOX_TOKEN;
      
      console.log('Mapbox: Initializing map...');
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [78.9629, 22.5937], // Center of India
        zoom: 4,
        minZoom: 3,
        maxZoom: 10,
        attributionControl: true,
        failIfMajorPerformanceCaveat: false
      });

      popup.current = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false,
        className: 'custom-map-popup'
      });

      map.current.on('error', (e) => {
        console.error('Mapbox error event:', e);
        const error = e.error as any;
        if (error?.status === 401) {
          setMapError('Invalid Mapbox Token: Access Denied (401). Please check your token in the Secrets panel.');
        } else if (error?.status === 403) {
          setMapError('Mapbox Access Forbidden (403). Your token might be restricted by URL or expired.');
        } else {
          setMapError(`Map Error: ${error?.message || e.error?.toString() || 'Failed to load map style'}`);
        }
      });

      map.current.on('load', () => {
        console.log('Mapbox: Map loaded successfully.');
        setMapError(null);
        if (!map.current) return;
        
        // Force a resize to ensure it fills the container
        map.current.resize();

        // Add dummy sources for layers
        const layers: MapLayer[] = ['rivers', 'soil', 'climate', 'minerals', 'tribes', 'biosphere', 'seismic', 'economic', 'economy', 'historical', 'gdp', 'trade', 'isro', 'defence'];
        
        layers.forEach(layer => {
          if (!map.current) return;
          map.current.addSource(`${layer}-source`, {
            type: 'geojson',
            data: activeLayers.has(layer) ? getMockData(layer) : { type: 'FeatureCollection', features: [] }
          });

          const layerType = (layer === 'rivers' || layer === 'economic') ? 'line' : layer === 'minerals' ? 'circle' : 'fill';
          
          const paint: any = layerType === 'fill' ? {
            'fill-color': LAYER_COLORS[layer],
            'fill-opacity': 0.4,
            'fill-outline-color': LAYER_COLORS[layer]
          } : layerType === 'line' ? {
            'line-color': LAYER_COLORS[layer],
            'line-width': 3
          } : {
            'circle-radius': 6,
            'circle-color': LAYER_COLORS[layer],
            'circle-stroke-width': 2,
            'circle-stroke-color': '#fff'
          };

          map.current.addLayer({
            id: `${layer}-layer`,
            type: layerType as any,
            source: `${layer}-source`,
            paint,
            layout: {
              visibility: activeLayers.has(layer) ? 'visible' : 'none'
            }
          });

          // Tooltip logic
          map.current.on('mousemove', `${layer}-layer`, (e) => {
            if (!map.current || !popup.current || !e.features?.[0]) return;
            map.current.getCanvas().style.cursor = 'pointer';
            
            const props = e.features[0].properties;
            let content = `<div class="p-2 font-sans min-w-[150px]">
              <div class="font-bold text-[#1A1A1F] mb-1.5 border-b border-gray-100 pb-1">${props?.name || 'Region'}</div>
              <div class="space-y-1.5">`;
            
            Object.entries(props || {}).forEach(([key, val]) => {
              if (key !== 'name' && key !== 'id') {
                content += `<div class="text-[11px] text-[#5A5A65] flex justify-between gap-3">
                  <span class="font-bold uppercase text-gray-400">${key}:</span> 
                  <span class="text-right font-medium">${val}</span>
                </div>`;
              }
            });
            
            content += `</div></div>`;

            popup.current
              .setLngLat(e.lngLat)
              .setHTML(content)
              .addTo(map.current);
          });

          map.current.on('mouseleave', `${layer}-layer`, () => {
            if (!map.current || !popup.current) return;
            map.current.getCanvas().style.cursor = '';
            popup.current.remove();
          });
        });
      });

      // Handle container resize
      const resizeObserver = new ResizeObserver(() => {
        if (map.current) {
          map.current.resize();
        }
      });
      resizeObserver.observe(mapContainer.current);

    } catch (err) {
      console.error('Map initialization failed:', err);
      setMapError('Failed to initialize Mapbox. This might be due to an invalid token or browser compatibility issues.');
    }

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  if (!isTokenValid || mapError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <MapIcon size={40} className="text-red-400" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
          {!isTokenValid ? 'Mapbox Token Required' : 'Map Loading Error'}
        </h3>
        <p className="text-gray-600 max-w-md mb-8 leading-relaxed">
          {mapError || 'To visualize India\'s geography and history, you need a valid Mapbox access token.'}
        </p>
        
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-left w-full max-w-lg">
          <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">How to fix this:</h4>
          <ol className="space-y-3 text-sm text-gray-600">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold">1</span>
              <span>Get a free token at <a href="https://account.mapbox.com/" target="_blank" rel="noreferrer" className="text-[#C45D30] font-bold hover:underline">account.mapbox.com</a></span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold">2</span>
              <span>Open the <b>Settings</b> (gear icon) &gt; <b>Secrets</b> panel in AI Studio.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold">3</span>
              <span>Add a secret named <code className="bg-gray-200 px-1.5 py-0.5 rounded font-mono text-xs">VITE_MAPBOX_TOKEN</code> with your token value.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold">4</span>
              <span>Check <a href="https://docs.mapbox.com/help/troubleshooting/access-token-troubleshooting/" target="_blank" rel="noreferrer" className="text-[#C45D30] font-bold hover:underline">Mapbox Troubleshooting</a> if the issue persists.</span>
            </li>
          </ol>
        </div>
        
        <button 
          onClick={() => window.location.reload()}
          className="mt-8 px-6 py-2.5 bg-[#1A1A1F] text-white rounded-xl font-bold text-sm hover:bg-black transition-colors"
        >
          Refresh Application
        </button>
      </div>
    );
  }

  // Update layer visibility and data when activeLayers changes
  useEffect(() => {
    if (!map.current || !map.current.isStyleLoaded()) return;

    const layers: MapLayer[] = ['rivers', 'soil', 'climate', 'minerals', 'tribes', 'biosphere', 'seismic', 'economic', 'economy', 'historical', 'gdp', 'trade', 'isro', 'defence'];
    layers.forEach(layer => {
      const visibility = activeLayers.has(layer) ? 'visible' : 'none';
      if (map.current?.getLayer(`${layer}-layer`)) {
        map.current.setLayoutProperty(`${layer}-layer`, 'visibility', visibility);
        
        // Update data only if visible
        const source = map.current.getSource(`${layer}-source`) as mapboxgl.GeoJSONSource;
        if (source) {
          source.setData(activeLayers.has(layer) ? getMockData(layer) : { type: 'FeatureCollection', features: [] });
        }
      }
    });
  }, [activeLayers]);

  // Highlight selected entity
  useEffect(() => {
    if (!map.current || !map.current.isStyleLoaded()) return;

    if (map.current.getLayer('historical-layer')) {
      map.current.setPaintProperty('historical-layer', 'fill-opacity', [
        'case',
        ['==', ['get', 'id'], selectedEntity || ''], 0.8,
        selectedEntity ? 0.1 : 0.4
      ]);
      
      map.current.setPaintProperty('historical-layer', 'fill-outline-color', [
        'case',
        ['==', ['get', 'id'], selectedEntity || ''], '#1A1A1F',
        LAYER_COLORS.historical
      ]);
    }
  }, [selectedEntity]);

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />
      {activeLayers.size > 0 && (
        <div className="absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl px-3.5 py-2.5 shadow-sm max-w-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Active Map Layers</div>
          <div className="flex flex-wrap gap-2">
            {Array.from(activeLayers).map((layer) => (
              <div key={layer} className="flex items-center gap-1.5 text-xs font-medium text-gray-700 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: LAYER_COLORS[layer] }} />
                <span className="capitalize">{layer}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
