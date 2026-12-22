import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useVisualStore } from '../../stores/visualStore';
import { Map as MapIcon, RotateCcw } from 'lucide-react';
import { ALL_MAP_LAYERS, LAYER_COLORS, getIndiaLayerData } from './indiaGeoData';
import {
  HISTORICAL_EMPIRES_BY_ID,
  getHistoricalGeoJson,
  getHistoricalSitesGeoJson,
} from './historicalEmpiresData';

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

const EMPTY_FC: GeoJSON.FeatureCollection = { type: 'FeatureCollection', features: [] };

const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [67.2, 6.2],
  [98.2, 37.8],
];

const MAX_BOUNDS: [[number, number], [number, number]] = [
  [56.0, 2.0],
  [108.0, 42.5],
];

function applyIndiaWorldview(mapInstance: mapboxgl.Map) {
  const style = mapInstance.getStyle();
  if (!style?.layers) return;

  style.layers.forEach((layer: any) => {
    const id = String(layer.id || '');
    if (
      id.includes('admin-0-boundary') ||
      id.includes('admin-1-boundary') ||
      id.includes('country-label') ||
      id.includes('state-label')
    ) {
      // Hide Mapbox disputed lines that conflict with the official Indian boundary overlay
      if (id.includes('disputed')) {
        try {
          mapInstance.setLayoutProperty(id, 'visibility', 'none');
        } catch {}
        return;
      }
      if (layer.filter && JSON.stringify(layer.filter).includes('worldview')) {
        try {
          mapInstance.setFilter(id, [
            'all',
            ['any', ['==', ['get', 'worldview'], 'all'], ['in', 'IN', ['get', 'worldview']]],
          ] as any);
        } catch {
          try {
            mapInstance.setFilter(id, [
              'any',
              ['==', ['get', 'worldview'], 'all'],
              ['==', ['get', 'worldview'], 'IN'],
            ] as any);
          } catch {}
        }
      }
    }
  });
}

export default function IndiaMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const popup = useRef<mapboxgl.Popup | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const { activeLayers, selectedEntity, compareAllHistorical } = useVisualStore();

  const handleResetView = () => {
    map.current?.fitBounds(INDIA_BOUNDS, { padding: 28, duration: 600 });
  };

  useEffect(() => {
    if (!isTokenValid) return;
    if (map.current || !mapContainer.current) return;

    try {
      mapboxgl.accessToken = MAPBOX_TOKEN;

      const instance = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        bounds: INDIA_BOUNDS,
        fitBoundsOptions: { padding: 28 },
        maxBounds: MAX_BOUNDS,
        minZoom: 3.2,
        maxZoom: 10,
        attributionControl: true,
        failIfMajorPerformanceCaveat: false,
      });

      map.current = instance;
      instance.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right');

      popup.current = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false,
        className: 'custom-map-popup',
        maxWidth: '280px',
      });

      instance.on('error', (e) => {
        const error = e.error as any;
        if (error?.status === 401) {
          setMapError('Invalid Mapbox Token: Access Denied (401).');
        } else if (error?.status === 403) {
          setMapError('Mapbox Access Forbidden (403). Check token URL restrictions.');
        }
      });

      instance.on('load', () => {
        setMapError(null);
        instance.resize();
        instance.fitBounds(INDIA_BOUNDS, { padding: 28, duration: 0 });

        // Switch Mapbox base style to India worldview and hide conflicting disputed lines
        applyIndiaWorldview(instance);

        // Add Official Composite India Boundary overlay (DataMeet India GeoJSON: J&K, Ladakh, Aksai Chin, Arunachal Pradesh)
        instance.addSource('india-official-boundary', {
          type: 'geojson',
          data: '/india-composite.geojson',
        });

        instance.addLayer({
          id: 'india-official-fill',
          type: 'fill',
          source: 'india-official-boundary',
          paint: {
            'fill-color': '#F5EFE6',
            'fill-opacity': 0.35,
          },
        });

        instance.addLayer({
          id: 'india-official-outline',
          type: 'line',
          source: 'india-official-boundary',
          paint: {
            'line-color': '#1F2937',
            'line-width': 1.8,
            'line-opacity': 0.9,
          },
        });

        // Add multi-geometry sub-layers (fill + line + circle + label) for every syllabus layer
        ALL_MAP_LAYERS.forEach((layer) => {
          const color = LAYER_COLORS[layer];
          const vis = activeLayers.has(layer) ? 'visible' : 'none';

          const data: GeoJSON.FeatureCollection =
            layer === 'historical'
              ? activeLayers.has(layer)
                ? getHistoricalGeoJson(selectedEntity, compareAllHistorical)
                : EMPTY_FC
              : activeLayers.has(layer)
              ? getIndiaLayerData(layer)
              : EMPTY_FC;

          instance.addSource(`${layer}-source`, {
            type: 'geojson',
            data,
          });

          // Polygon Fill (per-empire distinct colors for historical!)
          instance.addLayer({
            id: `${layer}-fill`,
            type: 'fill',
            source: `${layer}-source`,
            filter: ['==', ['geometry-type'], 'Polygon'],
            paint: {
              'fill-color': layer === 'historical' ? ['coalesce', ['get', 'color'], color] : color,
              'fill-opacity': layer === 'historical' ? (compareAllHistorical ? 0.14 : 0.28) : 0.28,
            },
            layout: { visibility: vis },
          });

          // Polygon Outline
          instance.addLayer({
            id: `${layer}-outline`,
            type: 'line',
            source: `${layer}-source`,
            filter: ['==', ['geometry-type'], 'Polygon'],
            paint: {
              'line-color': layer === 'historical' ? ['coalesce', ['get', 'color'], color] : color,
              'line-width': layer === 'historical' ? 2.4 : 1.6,
              'line-opacity': 0.92,
              ...(layer === 'historical' ? { 'line-dasharray': [3, 1.5] } : {}),
            },
            layout: {
              visibility: vis,
              'line-join': 'round',
              'line-cap': 'round',
            },
          });

          // LineString (Rivers, Mountain Ranges, Industrial Corridors)
          instance.addLayer({
            id: `${layer}-line`,
            type: 'line',
            source: `${layer}-source`,
            filter: ['==', ['geometry-type'], 'LineString'],
            paint: {
              'line-color': color,
              'line-width': layer === 'rivers' ? 2.6 : layer === 'mountains' ? 3.8 : 3.2,
              'line-opacity': 0.92,
              ...(layer === 'mountains' ? { 'line-dasharray': [2, 1] } : {}),
            },
            layout: {
              visibility: vis,
              'line-cap': 'round',
              'line-join': 'round',
            },
          });

          // Point Markers (Passes, Peaks, Minerals, Biospheres, GDP, Ports, ISRO, Defence, Tribes)
          instance.addLayer({
            id: `${layer}-circle`,
            type: 'circle',
            source: `${layer}-source`,
            filter: ['==', ['geometry-type'], 'Point'],
            paint: {
              'circle-radius': 6.5,
              'circle-color': color,
              'circle-stroke-width': 2,
              'circle-stroke-color': '#FFFFFF',
            },
            layout: { visibility: vis },
          });

          // Labels for Points & Lines
          instance.addLayer({
            id: `${layer}-label`,
            type: 'symbol',
            source: `${layer}-source`,
            layout: {
              visibility: vis,
              'text-field': ['get', 'name'],
              'text-size': 11,
              'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
              'text-offset': [0, 1.15],
              'text-anchor': 'top',
              'text-optional': true,
              ...(layer === 'rivers' || layer === 'mountains' || layer === 'economic'
                ? { 'symbol-placement': 'line', 'text-offset': [0, 0] }
                : {}),
            },
            paint: {
              'text-color': '#1F2937',
              'text-halo-color': '#FFFFFF',
              'text-halo-width': 1.5,
            },
          });

          // Safe DOM-based hover tooltips (prevents HTML/XSS injection)
          [`${layer}-fill`, `${layer}-line`, `${layer}-circle`].forEach((subId) => {
            instance.on('mousemove', subId, (e) => {
              if (!popup.current || !e.features?.[0]) return;
              instance.getCanvas().style.cursor = 'pointer';
              const props = e.features[0].properties || {};
              const wrap = document.createElement('div');
              wrap.style.cssText = 'padding:8px;font-family:system-ui,sans-serif;min-width:170px;';

              const heading = document.createElement('div');
              heading.style.cssText =
                'font-weight:700;color:#1A1A1F;font-size:13px;border-bottom:1px solid #F3F4F6;padding-bottom:4px;margin-bottom:6px;';
              heading.textContent = String(props.name ?? 'Region');
              wrap.appendChild(heading);

              const rows = document.createElement('div');
              rows.style.cssText = 'display:flex;flex-direction:column;gap:4px;';
              Object.entries(props).forEach(([k, v]) => {
                if (k !== 'name' && k !== 'id' && k !== 'syllabus' && k !== 'color') {
                  const row = document.createElement('div');
                  row.style.cssText = 'font-size:11px;display:flex;justify-content:space-between;gap:10px;color:#4B5563;';
                  const keyEl = document.createElement('span');
                  keyEl.style.cssText = 'font-weight:700;text-transform:uppercase;color:#9CA3AF;';
                  keyEl.textContent = k;
                  const valEl = document.createElement('span');
                  valEl.style.cssText = 'text-align:right;font-weight:600;color:#1F2937;';
                  valEl.textContent = String(v ?? '');
                  row.append(keyEl, valEl);
                  rows.appendChild(row);
                }
              });
              wrap.appendChild(rows);
              popup.current.setLngLat(e.lngLat).setDOMContent(wrap).addTo(instance);
            });

            instance.on('mouseleave', subId, () => {
              instance.getCanvas().style.cursor = '';
              popup.current?.remove();
            });
          });
        });

        // Dedicated Historical Capitals & Key Archaeological Sites layer
        instance.addSource('historical-sites-source', {
          type: 'geojson',
          data: activeLayers.has('historical')
            ? getHistoricalSitesGeoJson(selectedEntity, compareAllHistorical)
            : { type: 'FeatureCollection', features: [] },
        });
        instance.addLayer({
          id: 'historical-sites-circle',
          type: 'circle',
          source: 'historical-sites-source',
          paint: {
            'circle-radius': 6,
            'circle-color': ['coalesce', ['get', 'color'], '#991B1B'],
            'circle-stroke-width': 2.2,
            'circle-stroke-color': '#FFFFFF',
          },
          layout: { visibility: activeLayers.has('historical') ? 'visible' : 'none' },
        });
        instance.addLayer({
          id: 'historical-sites-label',
          type: 'symbol',
          source: 'historical-sites-source',
          layout: {
            visibility: activeLayers.has('historical') ? 'visible' : 'none',
            'text-field': ['get', 'name'],
            'text-size': 12,
            'text-font': ['Open Sans Semibold', 'Arial Unicode MS Bold'],
            'text-offset': [0, 1.15],
            'text-anchor': 'top',
            'text-optional': true,
          },
          paint: {
            'text-color': '#111827',
            'text-halo-color': '#FFFFFF',
            'text-halo-width': 1.8,
          },
        });
        instance.on('mousemove', 'historical-sites-circle', (e) => {
          if (!popup.current || !e.features?.[0]) return;
          instance.getCanvas().style.cursor = 'pointer';
          const props = e.features[0].properties || {};
          const safeColor = /^#[0-9a-fA-F]{3,8}$/.test(String(props.color ?? ''))
            ? String(props.color)
            : '#991B1B';
          const wrap = document.createElement('div');
          wrap.style.cssText = 'padding:8px;font-family:system-ui,sans-serif;min-width:170px;';
          const title = document.createElement('div');
          title.style.cssText = 'font-weight:700;color:#111827;font-size:13px;';
          title.textContent = String(props.name ?? '');
          const role = document.createElement('div');
          role.style.cssText = 'font-size:11px;color:#4B5563;margin-top:2px;';
          role.textContent = String(props.role ?? '');
          const emp = document.createElement('div');
          emp.style.cssText = `font-size:10px;font-weight:700;color:${safeColor};margin-top:4px;text-transform:uppercase;`;
          emp.textContent = String(props.empire ?? '');
          wrap.append(title, role, emp);
          popup.current.setLngLat(e.lngLat).setDOMContent(wrap).addTo(instance);
        });
        instance.on('mouseleave', 'historical-sites-circle', () => {
          instance.getCanvas().style.cursor = '';
          popup.current?.remove();
        });
      });

      const resizeObserver = new ResizeObserver(() => {
        instance.resize();
      });
      resizeObserver.observe(mapContainer.current);

      return () => {
        resizeObserver.disconnect();
        instance.remove();
        map.current = null;
      };
    } catch (err) {
      console.error('Map initialization failed:', err);
      setMapError('Failed to initialize Mapbox.');
    }
  }, []);

  // Toggle visibility & update GeoJSON when activeLayers changes
  useEffect(() => {
    const instance = map.current;
    if (!instance || !instance.isStyleLoaded()) return;

    ALL_MAP_LAYERS.forEach((layer) => {
      const active = activeLayers.has(layer);
      const vis = active ? 'visible' : 'none';
      const source = instance.getSource(`${layer}-source`) as mapboxgl.GeoJSONSource | undefined;
      if (source) {
        if (layer === 'historical') {
          source.setData(
            active
              ? getHistoricalGeoJson(selectedEntity, compareAllHistorical)
              : { type: 'FeatureCollection', features: [] }
          );
        } else {
          source.setData(active ? getIndiaLayerData(layer) : { type: 'FeatureCollection', features: [] });
        }
      }
      ['fill', 'outline', 'line', 'circle', 'label'].forEach((suffix) => {
        const layerId = `${layer}-${suffix}`;
        if (instance.getLayer(layerId)) {
          instance.setLayoutProperty(layerId, 'visibility', vis);
        }
      });
    });

    // Update Historical Capital & Site Markers
    const histActive = activeLayers.has('historical');
    const sitesSrc = instance.getSource('historical-sites-source') as mapboxgl.GeoJSONSource | undefined;
    if (sitesSrc) {
      sitesSrc.setData(
        histActive
          ? getHistoricalSitesGeoJson(selectedEntity, compareAllHistorical)
          : { type: 'FeatureCollection', features: [] }
      );
    }
    ['historical-sites-circle', 'historical-sites-label'].forEach((id) => {
      if (instance.getLayer(id)) {
        instance.setLayoutProperty(id, 'visibility', histActive ? 'visible' : 'none');
      }
    });
  }, [activeLayers, selectedEntity, compareAllHistorical]);

  // Smoothly fit map bounds to the active historical empire when changed
  useEffect(() => {
    const instance = map.current;
    if (!instance || !instance.isStyleLoaded() || !activeLayers.has('historical')) return;
    if (compareAllHistorical) {
      instance.fitBounds(INDIA_BOUNDS, { padding: 28, duration: 600 });
      return;
    }
    const emp = HISTORICAL_EMPIRES_BY_ID[selectedEntity || 'maurya'];
    if (emp) {
      instance.fitBounds(emp.bounds, { padding: 55, duration: 750, maxZoom: 6.2 });
    }
  }, [selectedEntity, compareAllHistorical, activeLayers]);

  if (!isTokenValid || mapError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
          <MapIcon size={32} className="text-red-400" />
        </div>
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
          {!isTokenValid ? 'Mapbox Token Required' : 'Map Loading Error'}
        </h3>
        <p className="text-sm text-gray-600 max-w-md mb-4">
          {mapError || 'Add VITE_MAPBOX_TOKEN to your environment variables to render the interactive India map.'}
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />
      <button
        onClick={handleResetView}
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl text-xs font-bold text-gray-800 shadow-sm hover:bg-gray-50 transition-colors"
        title="Fit map to official India boundaries"
      >
        <RotateCcw size={13} /> Reset India View
      </button>
    </div>
  );
}
