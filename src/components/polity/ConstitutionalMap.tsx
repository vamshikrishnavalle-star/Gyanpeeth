import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Scale } from 'lucide-react';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

const isValidTokenFormat = (token: string) => {
  if (!token) return false;
  if (token.includes('placeholder')) return false;
  return token.startsWith('pk.') || token.startsWith('sk.');
};

const isTokenValid = isValidTokenFormat(MAPBOX_TOKEN);

if (isTokenValid) {
  mapboxgl.accessToken = MAPBOX_TOKEN;
}

export default function ConstitutionalMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  useEffect(() => {
    if (!isTokenValid) {
      setMapError('Mapbox token is invalid or missing.');
      return;
    }
    if (map.current || !mapContainer.current) return;

    try {
      mapboxgl.accessToken = MAPBOX_TOKEN;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [78.9629, 22.5937],
        zoom: 4,
      });

      map.current.on('load', () => {
        map.current?.resize();
        // Add layers related to governance/constitution if possible
        // For now, just a placeholder map
      });

    } catch (err) {
      setMapError('Failed to initialize map.');
    }

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  if (!isTokenValid || mapError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-500">
        <Scale size={48} className="mr-4" />
        <p>{mapError || 'Map could not be loaded.'}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
