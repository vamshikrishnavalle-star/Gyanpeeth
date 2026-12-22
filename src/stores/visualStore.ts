import { create } from 'zustand';

export type MapLayer =
  | 'rivers'
  | 'mountains'
  | 'passes'
  | 'soil'
  | 'climate'
  | 'minerals'
  | 'tribes'
  | 'biosphere'
  | 'seismic'
  | 'economic'
  | 'economy'
  | 'historical'
  | 'gdp'
  | 'trade'
  | 'isro'
  | 'defence';

interface VisualState {
  activeLayers: Set<MapLayer>;
  toggleLayer: (layer: MapLayer) => void;
  setLayerActive: (layer: MapLayer, active: boolean) => void;
  selectedEra: [number, number] | null;
  setSelectedEra: (era: [number, number] | null) => void;
  selectedEntity: string | null;
  setSelectedEntity: (entity: string | null) => void;
  selectedMapLayer: MapLayer | null;
  setSelectedMapLayer: (layer: MapLayer | null) => void;
  compareAllHistorical: boolean;
  setCompareAllHistorical: (val: boolean) => void;
}

export const useVisualStore = create<VisualState>((set) => ({
  activeLayers: new Set(['rivers', 'mountains']),
  toggleLayer: (layer) =>
    set((state) => {
      const newLayers = new Set(state.activeLayers);
      if (newLayers.has(layer)) {
        newLayers.delete(layer);
      } else {
        newLayers.add(layer);
      }
      return { activeLayers: newLayers };
    }),
  setLayerActive: (layer, active) =>
    set((state) => {
      const newLayers = new Set(state.activeLayers);
      if (active) {
        newLayers.add(layer);
      } else {
        newLayers.delete(layer);
      }
      return { activeLayers: newLayers };
    }),
  selectedEra: null,
  setSelectedEra: (era) => set({ selectedEra: era }),
  selectedEntity: null,
  setSelectedEntity: (entity) => set({ selectedEntity: entity }),
  selectedMapLayer: 'rivers',
  setSelectedMapLayer: (layer) => set({ selectedMapLayer: layer }),
  compareAllHistorical: false,
  setCompareAllHistorical: (val) => set({ compareAllHistorical: val }),
}));
