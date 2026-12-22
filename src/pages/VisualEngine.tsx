import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Map as MapIcon, Clock, ChevronLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import IndiaMap from '../components/map/IndiaMap';
import HistoryTimeline from '../components/timeline/HistoryTimeline';
import { useVisualStore, MapLayer } from '../stores/visualStore';

type LayerCategory = 'Geography' | 'History' | 'Economy' | 'Science';

const LAYERS: { id: MapLayer; label: string; icon: string; color: string; category: LayerCategory }[] = [
  { id: 'rivers', label: 'River Systems', icon: '🌊', color: '#3b82f6', category: 'Geography' },
  { id: 'soil', label: 'Soil Types', icon: '🟤', color: '#8B5E3C', category: 'Geography' },
  { id: 'climate', label: 'Climate Zones', icon: '☀️', color: '#f59e0b', category: 'Geography' },
  { id: 'minerals', label: 'Mineral Belts', icon: '⛏️', color: '#64748b', category: 'Geography' },
  { id: 'biosphere', label: 'Biospheres', icon: '🌿', color: '#2D8F6F', category: 'Geography' },
  { id: 'seismic', label: 'Seismic Zones', icon: '⚠️', color: '#ef4444', category: 'Geography' },
  { id: 'historical', label: 'Historical Boundaries', icon: '🏛️', color: '#C45D30', category: 'History' },
  { id: 'tribes', label: 'Tribal Groups', icon: '👥', color: '#ec4899', category: 'History' },
  { id: 'economic', label: 'Economic Corridors', icon: '🏭', color: '#C68B1E', category: 'History' },
  { id: 'gdp', label: 'GDP Circuit', icon: '📈', color: '#1B7A4E', category: 'Economy' },
  { id: 'trade', label: 'Trade Map', icon: '🚢', color: '#6B4FA0', category: 'Economy' },
  { id: 'isro', label: 'ISRO Timeline', icon: '🚀', color: '#1E3A6D', category: 'Science' },
  { id: 'defence', label: 'Defence Charts', icon: '🛡️', color: '#D63E3E', category: 'Science' },
];

const LAYER_DETAILS: Record<MapLayer, { title: string; description: string; keyFacts: string[] }> = {
  rivers: {
    title: 'River Systems',
    description: 'The river systems of India play a crucial role in its agriculture, economy, and culture. Major systems include the Himalayan rivers (Ganga, Brahmaputra, Indus) and Peninsular rivers (Godavari, Krishna, Cauvery).',
    keyFacts: ['Ganga is the longest river in India.', 'Peninsular rivers are mostly seasonal.', 'Crucial for hydroelectric power generation.']
  },
  soil: {
    title: 'Soil Types',
    description: 'India has diverse soil types due to varied climate and topography. Major types include Alluvial (most fertile, northern plains), Black (cotton cultivation, Deccan plateau), Red, and Laterite soils.',
    keyFacts: ['Alluvial soil covers about 40% of land area.', 'Black soil is rich in calcium, potassium, and magnesium.', 'Laterite soil is found in areas with high temperature and heavy rainfall.']
  },
  climate: {
    title: 'Climate Zones',
    description: 'India experiences a variety of climates ranging from tropical in the south to temperate and alpine in the Himalayan north. The monsoon system dominates the climate pattern.',
    keyFacts: ['Southwest monsoon brings the most rainfall.', 'Thar desert experiences arid climate.', 'Coastal areas have an equitable climate.']
  },
  minerals: {
    title: 'Mineral Belts',
    description: 'India is richly endowed with minerals. The Chota Nagpur Plateau is known as the mineral heartland of India, rich in coal, iron ore, and mica.',
    keyFacts: ['Major coal reserves in Gondwana rocks.', 'Iron ore mainly found in Odisha, Jharkhand, Chhattisgarh.', 'India is a leading producer of mica.']
  },
  tribes: {
    title: 'Tribal Groups',
    description: 'India has a large and diverse tribal population (Scheduled Tribes). They are primarily concentrated in central India, the northeast, and the islands.',
    keyFacts: ['Bhils and Gonds are among the largest tribal groups.', 'Northeast India has high tribal density.', 'Protected under various constitutional provisions.']
  },
  biosphere: {
    title: 'Biosphere Reserves',
    description: 'Biosphere reserves are areas of terrestrial and coastal ecosystems promoting solutions to reconcile the conservation of biodiversity with its sustainable use.',
    keyFacts: ['Nilgiri was the first biosphere reserve in India.', 'Gulf of Mannar is a marine biosphere reserve.', 'Many are part of UNESCO World Network.']
  },
  seismic: {
    title: 'Seismic Zones',
    description: 'India is divided into four seismic zones (II, III, IV, and V) based on vulnerability to earthquakes. Zone V is the most seismically active region.',
    keyFacts: ['Himalayan region falls in Zone IV and V.', 'Zone V includes parts of Northeast, J&K, Uttarakhand, Gujarat.', 'Peninsular India is relatively stable (Zone II & III).']
  },
  economic: {
    title: 'Economic Corridors',
    description: 'Economic corridors are integrated networks of infrastructure within a geographical area designed to stimulate economic development.',
    keyFacts: ['Delhi-Mumbai Industrial Corridor (DMIC) is a major project.', 'Aims to boost manufacturing and urbanization.', 'Improves connectivity between major economic hubs.']
  },
  historical: {
    title: 'Historical Boundaries',
    description: 'The historical boundaries of India have shifted significantly across different eras, shaped by various empires like the Mauryas, Guptas, Mughals, and British.',
    keyFacts: ['Mauryan Empire was one of the largest.', 'Gupta period is often called the Golden Age.', 'British India included present-day Pakistan and Bangladesh.']
  },
  gdp: {
    title: 'GDP Circuit',
    description: 'Visualizing the flow of GDP across sectors and states.',
    keyFacts: ['Services sector is the largest contributor.', 'Agriculture employs the most.', 'Manufacturing is growing.']
  },
  trade: {
    title: 'Trade Map',
    description: 'India\'s major trade routes and partners.',
    keyFacts: ['USA is a major partner.', 'Oil imports are significant.', 'Exports include IT services and textiles.']
  },
  isro: {
    title: 'ISRO Timeline',
    description: 'Key milestones in India\'s space program.',
    keyFacts: ['Chandrayaan-3 success.', 'Mangalyaan mission.', 'Launch of PSLV/GSLV.']
  },
  defence: {
    title: 'Defence Charts',
    description: 'India\'s defence capabilities and strategic assets.',
    keyFacts: ['Indigenous missile development.', 'Naval modernization.', 'Strategic partnerships.']
  },
  economy: {
    title: 'Economy Overview',
    description: 'Overview of India\'s economic structure and key sectors.',
    keyFacts: ['Services sector is the largest contributor.', 'Agriculture employs the most.', 'Manufacturing is growing.']
  }
};

export default function VisualEngine() {
  const { activeLayers, toggleLayer, selectedEra, selectedEntity, selectedMapLayer, setSelectedMapLayer } = useVisualStore();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLayerClick = (layerId: MapLayer) => {
    if (selectedMapLayer === layerId) {
      setSelectedMapLayer(null);
    } else {
      setSelectedMapLayer(layerId);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-gray-50 rounded-lg transition-colors text-gray-500">
            <ChevronLeft size={20} />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1A1A1F] rounded-lg flex items-center justify-center text-white">
              <MapIcon size={18} />
            </div>
            <h1 className="text-xl font-serif font-bold text-[#1A1A1F]">Visual Engine</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter layers (rivers, historical, biosphere)..." 
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C45D30] w-72"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Layers */}
        <aside className="w-72 bg-white border-r border-gray-100 flex flex-col shrink-0 z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
          <div className="p-4 border-b border-gray-100 flex items-center gap-2">
            <Layers size={18} className="text-[#5A5A65]" />
            <h2 className="font-bold text-[#1A1A1F]">Map Layers</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {(['Geography', 'History', 'Economy', 'Science'] as LayerCategory[]).map(category => {
              const filteredLayers = LAYERS.filter(
                layer =>
                  layer.category === category &&
                  (!searchQuery.trim() || layer.label.toLowerCase().includes(searchQuery.toLowerCase()))
              );
              if (filteredLayers.length === 0) return null;
              return (
              <div key={category} className="space-y-2">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">{category}</h3>
                <div className="space-y-1">
                  {filteredLayers.map(layer => {
                    const isActive = activeLayers.has(layer.id);
                    return (
                      <div
                        key={layer.id}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                          selectedMapLayer === layer.id
                            ? 'border-gray-200 bg-gray-50 shadow-sm' 
                            : 'border-transparent hover:bg-gray-50'
                        }`}
                      >
                        <button 
                          className="flex items-center gap-3 flex-1 text-left"
                          onClick={() => handleLayerClick(layer.id)}
                        >
                          <span className="text-lg">{layer.icon}</span>
                          <span className={`font-medium text-sm ${selectedMapLayer === layer.id ? 'text-[#1A1A1F]' : 'text-[#5A5A65]'}`}>
                            {layer.label}
                          </span>
                        </button>
                        <button 
                          onClick={() => toggleLayer(layer.id)}
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
                            isActive ? 'border-transparent' : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: isActive ? layer.color : 'transparent' }}
                        >
                          {isActive && (
                            <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3 text-white">
                              <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              );
            })}
          </div>
          
          {/* Layer Details Panel (Shows when a map layer is selected) */}
          {selectedMapLayer && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-[#F0F4F8] border-t border-[#3b82f6]/20 shrink-0"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-[#3b82f6] uppercase tracking-wider">Layer Details</div>
                <button 
                  onClick={() => setSelectedMapLayer(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  &times;
                </button>
              </div>
              <h3 className="font-serif font-bold text-[#1A1A1F] text-lg">{LAYER_DETAILS[selectedMapLayer].title}</h3>
              <p className="text-sm text-[#5A5A65] mt-2">
                {LAYER_DETAILS[selectedMapLayer].description}
              </p>
              <div className="mt-3">
                <h4 className="text-xs font-bold text-[#1A1A1F] uppercase tracking-wider mb-1">Key Facts</h4>
                <ul className="list-disc list-inside text-xs text-[#5A5A65] space-y-1">
                  {LAYER_DETAILS[selectedMapLayer].keyFacts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* Context Panel (Shows when entity selected) */}
          {selectedEntity && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-[#FCEADE] border-t border-[#C45D30]/20 shrink-0"
            >
              <div className="text-xs font-bold text-[#C45D30] uppercase tracking-wider mb-1">Selected Entity</div>
              <h3 className="font-serif font-bold text-[#1A1A1F] text-lg capitalize">{selectedEntity.replace('-', ' ')}</h3>
              <p className="text-sm text-[#5A5A65] mt-2 line-clamp-3">
                This period saw significant developments in art, architecture, and administration. 
                Often tested in UPSC Prelims regarding administrative terms and temple architecture.
              </p>
              <button className="mt-3 text-sm font-bold text-[#C45D30] hover:underline">
                View Detailed Notes →
              </button>
            </motion.div>
          )}
        </aside>

        {/* Main Content Area (Map + Timeline) */}
        <div className="flex-1 flex flex-col relative bg-[#F2F0EB]">
          {/* Map Container */}
          <div className="flex-1 p-4 relative z-0">
            <IndiaMap />
            
            {/* Floating Legend / Control Panel */}
            <div className="absolute top-8 right-8 w-64 bg-white/80 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl p-5 z-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-[#1A1A1F] uppercase tracking-wider">Active Legend</h3>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              
              <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                {LAYERS.filter(layer => activeLayers.has(layer.id)).length > 0 ? (
                  LAYERS.filter(layer => activeLayers.has(layer.id)).map(layer => (
                    <div 
                      key={layer.id} 
                      className="flex items-center justify-between group cursor-pointer"
                      onClick={() => toggleLayer(layer.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full shadow-sm" 
                          style={{ backgroundColor: layer.color }} 
                        />
                        <span className="text-xs font-medium text-[#1A1A1F]">{layer.label}</span>
                      </div>
                      <div className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#C45D30]/10 text-[#C45D30]">
                        ON
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-gray-500 italic text-center py-4">No layers currently active. Select layers from the left panel.</div>
                )}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-[10px] text-gray-400 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  <span>Click layer to toggle visibility</span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="h-64 bg-white border-t border-gray-200 p-4 shrink-0 shadow-[0_-4px_24px_rgba(0,0,0,0.05)] z-10 flex flex-col">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#5A5A65]" />
                <h2 className="font-bold text-[#1A1A1F]">Historical Timeline</h2>
              </div>
              {selectedEra && (
                <div className="text-sm font-medium bg-[#FAFAF7] px-3 py-1 rounded-lg border border-gray-100 text-[#1A1A1F]">
                  {selectedEra[0] < 0 ? Math.abs(selectedEra[0]) + ' BCE' : selectedEra[0] + ' CE'} 
                  {' - '} 
                  {selectedEra[1] < 0 ? Math.abs(selectedEra[1]) + ' BCE' : selectedEra[1] + ' CE'}
                </div>
              )}
            </div>
            <div className="flex-1 min-h-0">
              <HistoryTimeline />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
