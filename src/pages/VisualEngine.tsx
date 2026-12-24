import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Layers, Map as MapIcon, Clock, ChevronLeft, Search, ArrowRight, Play, Pause, GitCompare, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import IndiaMap from '../components/map/IndiaMap';
import HistoryTimeline from '../components/timeline/HistoryTimeline';
import { useVisualStore, MapLayer } from '../stores/visualStore';
import { LAYER_COLORS } from '../components/map/indiaGeoData';
import { HISTORICAL_EMPIRES, HISTORICAL_EMPIRES_BY_ID } from '../components/map/historicalEmpiresData';

type LayerCategory = 'Geography' | 'History' | 'Economy' | 'Science';

const LAYERS: { id: MapLayer; label: string; icon: string; color: string; category: LayerCategory }[] = [
  { id: 'rivers', label: 'River Systems & Tributaries', icon: '🌊', color: LAYER_COLORS.rivers, category: 'Geography' },
  { id: 'mountains', label: 'Himalayas & Mountain Ranges', icon: '🏔️', color: LAYER_COLORS.mountains, category: 'Geography' },
  { id: 'passes', label: 'Major Peaks & Passes', icon: '⛰️', color: LAYER_COLORS.passes, category: 'Geography' },
  { id: 'soil', label: 'Soil Types (ICAR)', icon: '🟤', color: LAYER_COLORS.soil, category: 'Geography' },
  { id: 'climate', label: 'Climate Zones', icon: '☀️', color: LAYER_COLORS.climate, category: 'Geography' },
  { id: 'minerals', label: 'Mineral & Critical Belts', icon: '⛏️', color: LAYER_COLORS.minerals, category: 'Geography' },
  { id: 'biosphere', label: 'Biospheres & Ramsar Sites', icon: '🌿', color: LAYER_COLORS.biosphere, category: 'Geography' },
  { id: 'seismic', label: 'Seismic Zones (IV–V)', icon: '⚠️', color: LAYER_COLORS.seismic, category: 'Geography' },
  { id: 'historical', label: 'Historical Boundaries', icon: '🏛️', color: LAYER_COLORS.historical, category: 'History' },
  { id: 'tribes', label: 'Tribal Groups & PVTGs', icon: '👥', color: LAYER_COLORS.tribes, category: 'History' },
  { id: 'economic', label: 'Industrial Corridors', icon: '🏭', color: LAYER_COLORS.economic, category: 'Economy' },
  { id: 'gdp', label: 'GDP & Tech Hubs', icon: '📈', color: LAYER_COLORS.gdp, category: 'Economy' },
  { id: 'trade', label: 'Major Maritime Ports', icon: '🚢', color: LAYER_COLORS.trade, category: 'Economy' },
  { id: 'isro', label: 'ISRO Space Centres', icon: '🚀', color: LAYER_COLORS.isro, category: 'Science' },
  { id: 'defence', label: 'Defence Commands & Ranges', icon: '🛡️', color: LAYER_COLORS.defence, category: 'Science' },
];

const LAYER_DETAILS: Record<
  MapLayer,
  { title: string; description: string; keyFacts: string[]; syllabusPath: string; syllabusLabel: string }
> = {
  rivers: {
    title: 'River Systems & Tributaries',
    description: 'Complete Himalayan (Indus, Ganga, Brahmaputra) and Peninsular (Godavari, Krishna, Cauvery, Mahanadi, Narmada, Tapi, Luni) drainage networks.',
    keyFacts: [
      'Ganga (2,525 km) forms at Devprayag (Bhagirathi + Alaknanda).',
      'Narmada & Tapi flow west through structural rift valleys.',
      'Indus Waters Treaty (1960) divides eastern & western tributaries.',
    ],
    syllabusPath: '/syllabus/geography',
    syllabusLabel: 'Geography — River Systems',
  },
  mountains: {
    title: 'Himalayas & Mountain Ranges',
    description: 'Trans-Himalayas (Karakoram, Ladakh, Zanskar), Greater/Lesser/Shiwalik Himalayas, Purvanchal Hills, Aravalli, Vindhya, Satpura, Western & Eastern Ghats.',
    keyFacts: [
      'Young fold Himalayas formed by Indo-Eurasian plate collision.',
      'Aravalli is one of the oldest fold mountain systems in the world.',
      'Western Ghats are higher & continuous; Eastern Ghats are dissected.',
    ],
    syllabusPath: '/syllabus/geography',
    syllabusLabel: 'Geography — Physiography',
  },
  passes: {
    title: 'Major Peaks & Strategic Passes',
    description: 'Key high-altitude Himalayan passes (Zoji La, Khardung La, Shipki La, Nathu La, Bomdi La) and highest regional peaks (K2, Kangchenjunga, Nanda Devi, Anamudi).',
    keyFacts: [
      'K2 (8,611 m) lies in the Karakoram Range in Ladakh.',
      'Anamudi (2,695 m) is the highest peak in Peninsular India.',
      'Shipki La marks the entry of the Sutlej river into India.',
    ],
    syllabusPath: '/syllabus/geography',
    syllabusLabel: 'Geography — Mountain Passes',
  },
  soil: {
    title: 'Soil Types (ICAR)',
    description: 'Alluvial (~43%), Red & Yellow (~18%), Black/Regur (~15%), Arid (~10%), and Laterite soil regions across India.',
    keyFacts: [
      'Alluvial soil dominates the Indo-Gangetic-Brahmaputra plains.',
      'Black soil retains moisture and is ideal for cotton.',
    ],
    syllabusPath: '/syllabus/geography',
    syllabusLabel: 'Geography — Soils & Vegetation',
  },
  climate: {
    title: 'Climate Zones',
    description: 'Tropical Wet monsoon coasts, Hot Arid Thar desert, and High-Altitude Alpine/Tundra zones shaping Indian agriculture.',
    keyFacts: [
      'Southwest monsoon delivers over 75% of annual rainfall.',
      'Positive IOD enhances Indian monsoon rainfall.',
    ],
    syllabusPath: '/syllabus/geography',
    syllabusLabel: 'Geography — Climatology',
  },
  minerals: {
    title: 'Mineral & Critical Belts',
    description: 'Chhota Nagpur plateau, Bailadila iron ore, Khetri copper, Kolar gold, Mumbai High petroleum, and Reasi lithium reserves.',
    keyFacts: [
      'Chhota Nagpur Plateau is India’s mineral heartland.',
      'Lithium in Reasi (J&K) is vital for EV battery indigenization.',
    ],
    syllabusPath: '/syllabus/geography',
    syllabusLabel: 'Geography — Mineral Resources',
  },
  biosphere: {
    title: 'Biosphere Reserves & Ramsar Sites',
    description: 'UNESCO MAB Biosphere Reserves (Nilgiri, Nanda Devi, Sundarbans, Gulf of Mannar), Kaziranga, Kuno NP, and Chilika Lake.',
    keyFacts: [
      'Nilgiri (1986) was India’s first Biosphere Reserve.',
      'Chilika Lake (Odisha) was India’s first Ramsar Wetland (1981).',
    ],
    syllabusPath: '/syllabus/environment',
    syllabusLabel: 'Environment — Protected Areas',
  },
  seismic: {
    title: 'Seismic Zones (IV–V)',
    description: 'BIS earthquake zonation across the Himalayan Arc, Northeast India, Kutch (Zone V) and Delhi/Indo-Gangetic Plains (Zone IV).',
    keyFacts: [
      'Zone V carries the highest seismic risk (MSK IX+).',
      'Driven by ongoing Indo-Eurasian tectonic convergence.',
    ],
    syllabusPath: '/syllabus/environment',
    syllabusLabel: 'Environment — Disaster Mgmt',
  },
  historical: {
    title: 'Historical Boundaries',
    description: 'Shift of territories from the Indus Valley Civilization and Vedic era through Mauryas, Guptas, Cholas, Delhi Sultanate, Mughals, Marathas, and British Raj.',
    keyFacts: [
      'Click any dynasty on the timeline below to highlight its territory.',
      'Mauryan Empire (322–185 BCE) was the first pan-Indian empire.',
    ],
    syllabusPath: '/syllabus/history',
    syllabusLabel: 'History — Full Syllabus',
  },
  tribes: {
    title: 'Tribal Groups & PVTGs',
    description: 'Distribution of Bhils, Gonds, Santhals, Northeast matrilineal tribes (Khasi/Garo), and Andaman PVTGs.',
    keyFacts: [
      'Protected under Fifth & Sixth Schedules of the Constitution.',
      'Bhils and Gonds are India’s largest Scheduled Tribe groups.',
    ],
    syllabusPath: '/syllabus/indian-society',
    syllabusLabel: 'Indian Society — Diversity',
  },
  economic: {
    title: 'Industrial Corridors',
    description: 'Delhi–Mumbai (DMIC), Chennai–Bengaluru (CBIC), and East Coast Economic Corridors under PM GatiShakti.',
    keyFacts: [
      'Corridors connect manufacturing hubs directly to major ports.',
    ],
    syllabusPath: '/syllabus/economy',
    syllabusLabel: 'Economy — Infrastructure',
  },
  economy: {
    title: 'Economy Overview',
    description: 'Major industrial corridors, financial hubs, and trade ports.',
    keyFacts: ['Services contribute ~55% of India’s GVA.'],
    syllabusPath: '/syllabus/economy',
    syllabusLabel: 'Economy — Full Syllabus',
  },
  gdp: {
    title: 'GDP & Tech Hubs',
    description: 'Major urban economic engines: Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, and Ahmedabad–GIFT City.',
    keyFacts: ['India’s top metros drive services, IT, biotech, and manufacturing exports.'],
    syllabusPath: '/syllabus/economy',
    syllabusLabel: 'Economy — Growth & Services',
  },
  trade: {
    title: 'Major Maritime Ports',
    description: 'Strategic container & mineral ports: JNPT, Mundra, Visakhapatnam, Kochi, and Paradip.',
    keyFacts: ['~95% of India’s trade by volume moves via maritime routes.'],
    syllabusPath: '/syllabus/economy',
    syllabusLabel: 'Economy — External Sector',
  },
  isro: {
    title: 'ISRO Space Centres',
    description: 'Launchpads and R&D hubs: Sriharikota (SHAR), Thumba (VSSC), Bengaluru HQ, Ahmedabad (SAC), and Kulasekarapattinam.',
    keyFacts: ['Sriharikota’s east-coast proximity aids equatorial launch velocity.'],
    syllabusPath: '/syllabus/science-tech',
    syllabusLabel: 'Science & Tech — Space/ISRO',
  },
  defence: {
    title: 'Defence Commands & Ranges',
    description: 'Andaman & Nicobar Tri-Service Command, INS Kadamba (Karwar), Eastern Naval Command, and Dr. APJ Abdul Kalam Island missile range.',
    keyFacts: ['Andaman & Nicobar is India’s only joint Tri-Service theatre command.'],
    syllabusPath: '/syllabus/internal-security',
    syllabusLabel: 'Internal Security & Defence',
  },
};

export default function VisualEngine() {
  const {
    activeLayers,
    toggleLayer,
    selectedEra,
    selectedEntity,
    setSelectedEntity,
    selectedMapLayer,
    setSelectedMapLayer,
    compareAllHistorical,
    setCompareAllHistorical,
  } = useVisualStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [playingHistory, setPlayingHistory] = useState(false);
  const [mobileLayersOpen, setMobileLayersOpen] = useState(false);
  const [mobileLegendOpen, setMobileLegendOpen] = useState(false);

  const activeEmpire = HISTORICAL_EMPIRES_BY_ID[selectedEntity || 'maurya'] || HISTORICAL_EMPIRES_BY_ID.maurya;
  const historicalOn = activeLayers.has('historical');

  useEffect(() => {
    if (!playingHistory || !historicalOn) return;
    const timer = window.setInterval(() => {
      const idx = HISTORICAL_EMPIRES.findIndex((e) => e.id === (selectedEntity || 'maurya'));
      const next = HISTORICAL_EMPIRES[(idx + 1) % HISTORICAL_EMPIRES.length];
      setCompareAllHistorical(false);
      setSelectedEntity(next.id);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playingHistory, historicalOn, selectedEntity, setSelectedEntity, setCompareAllHistorical]);

  const handleLayerClick = (layerId: MapLayer) => {
    if (!activeLayers.has(layerId)) {
      toggleLayer(layerId);
    }
    setSelectedMapLayer(layerId);
  };

  return (
    <div className="min-h-screen lg:h-screen bg-[#FAFAF7] flex flex-col lg:overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-3 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 z-20 shrink-0">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 shrink-0">
              <ChevronLeft size={20} />
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 bg-[#1A1A1F] rounded-lg flex items-center justify-center text-white shrink-0">
                <MapIcon size={17} />
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1F] leading-tight truncate">
                  <span className="sm:hidden">Visual Engine</span>
                  <span className="hidden sm:inline">Visual Engine — Official India Map</span>
                </h1>
                <p className="text-[11px] sm:text-xs text-gray-500 truncate hidden sm:block">
                  Composite India Boundaries • Connected to Full UPSC Syllabus
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setMobileLayersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A1A1F] text-white text-xs font-bold shrink-0"
          >
            <Layers size={14} />
            Layers ({activeLayers.size})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter rivers, Himalayas, passes..."
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C45D30]"
          />
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden relative">
        {/* Mobile Backdrop */}
        {mobileLayersOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setMobileLayersOpen(false)}
          />
        )}

        {/* Left Sidebar - Layers (Slide-over drawer on mobile) */}
        <aside
          className={`${
            mobileLayersOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-80 max-w-[85vw] bg-white border-r border-gray-200 flex flex-col shrink-0 transition-transform duration-200 shadow-2xl lg:shadow-none`}
        >
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers size={18} className="text-[#5A5A65]" />
              <h2 className="font-bold text-sm text-[#1A1A1F]">Map Layers</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-500">{activeLayers.size} active</span>
              <button
                onClick={() => setMobileLayersOpen(false)}
                className="lg:hidden p-1 rounded-lg text-gray-500 hover:bg-gray-100"
                aria-label="Close layers"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-5">
            {(['Geography', 'History', 'Economy', 'Science'] as LayerCategory[]).map((category) => {
              const filteredLayers = LAYERS.filter(
                (layer) =>
                  layer.category === category &&
                  (!searchQuery.trim() || layer.label.toLowerCase().includes(searchQuery.toLowerCase()))
              );
              if (filteredLayers.length === 0) return null;
              return (
                <div key={category} className="space-y-1.5">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">{category}</h3>
                  <div className="space-y-1">
                    {filteredLayers.map((layer) => {
                      const isActive = activeLayers.has(layer.id);
                      return (
                        <div
                          key={layer.id}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                            selectedMapLayer === layer.id
                              ? 'border-gray-300 bg-gray-50 shadow-xs'
                              : 'border-transparent hover:bg-gray-50'
                          }`}
                        >
                          <button
                            className="flex items-center gap-2.5 flex-1 text-left min-w-0"
                            onClick={() => handleLayerClick(layer.id)}
                          >
                            <span className="text-base shrink-0">{layer.icon}</span>
                            <span
                              className={`font-medium text-sm truncate ${
                                selectedMapLayer === layer.id || isActive ? 'text-[#1A1A1F]' : 'text-[#5A5A65]'
                              }`}
                            >
                              {layer.label}
                            </span>
                          </button>
                          <button
                            onClick={() => toggleLayer(layer.id)}
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ml-2 ${
                              isActive ? 'border-transparent' : 'border-gray-300'
                            }`}
                            style={{ backgroundColor: isActive ? layer.color : 'transparent' }}
                            title={isActive ? 'Hide layer' : 'Show layer'}
                          >
                            {isActive && (
                              <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3 text-white">
                                <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

          {/* Connected Layer Details & Syllabus Link */}
          {selectedMapLayer && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-[#F5F7FA] border-t border-gray-200 shrink-0"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: LAYER_COLORS[selectedMapLayer] }}>
                  Layer Details
                </div>
                <button onClick={() => setSelectedMapLayer(null)} className="text-gray-400 hover:text-gray-700 text-lg leading-none">
                  &times;
                </button>
              </div>
              <h3 className="font-serif font-bold text-[#1A1A1F] text-base">{LAYER_DETAILS[selectedMapLayer].title}</h3>
              <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{LAYER_DETAILS[selectedMapLayer].description}</p>
              <ul className="list-disc list-inside text-xs text-[#4B5563] space-y-1 mt-2">
                {LAYER_DETAILS[selectedMapLayer].keyFacts.map((fact, idx) => (
                  <li key={idx}>{fact}</li>
                ))}
              </ul>
              <Link
                to={LAYER_DETAILS[selectedMapLayer].syllabusPath}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#C45D30] hover:underline"
              >
                Open {LAYER_DETAILS[selectedMapLayer].syllabusLabel} <ArrowRight size={13} />
              </Link>
            </motion.div>
          )}

          {/* Selected Historical Empire Rich Card */}
          {historicalOn && (
            <motion.div
              key={activeEmpire.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 border-t shrink-0"
              style={{ backgroundColor: `${activeEmpire.color}12`, borderColor: `${activeEmpire.color}30` }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: activeEmpire.color }}>
                  {activeEmpire.era}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: activeEmpire.color }}>
                  {activeEmpire.sites.length} Key Sites
                </span>
              </div>
              <h3 className="font-serif font-bold text-[#1A1A1F] text-base">{activeEmpire.name}</h3>
              <div className="text-xs text-gray-700 mt-1.5 space-y-0.5">
                <div><span className="font-bold">Capital:</span> {activeEmpire.capital}</div>
                <div><span className="font-bold">Peak Ruler:</span> {activeEmpire.peakRuler}</div>
              </div>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{activeEmpire.highlights}</p>
              <Link to="/syllabus/history" className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold hover:underline" style={{ color: activeEmpire.color }}>
                Open Full History Syllabus <ArrowRight size={13} />
              </Link>
            </motion.div>
          )}
        </aside>

        {/* Main Area: Official India Map + Timeline */}
        <div className="flex-1 flex flex-col relative bg-[#F2F0EB] min-w-0">
          <div className="flex-1 p-2.5 sm:p-4 relative z-0 min-h-[420px] lg:min-h-0 flex flex-col">
            <div className="flex-1 relative min-h-[400px]">
              <IndiaMap />
            </div>

            {/* Interactive Historical Dynasty Selector Bar (only when Historical Boundaries is ON) */}
            {historicalOn && (
              <div className="absolute bottom-5 left-4 right-4 sm:bottom-7 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-20 sm:max-w-[92%] bg-white/95 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg px-2.5 py-2 flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => {
                    setCompareAllHistorical(false);
                    setPlayingHistory((p) => !p);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#1A1A1F] text-white text-xs font-bold shrink-0 hover:bg-black"
                  title="Animate chronological rise of Indian empires"
                >
                  {playingHistory ? <Pause size={12} /> : <Play size={12} />}
                  {playingHistory ? 'Pause' : 'Play'}
                </button>
                <div className="w-px h-5 bg-gray-200 mx-0.5 shrink-0" />
                {HISTORICAL_EMPIRES.map((emp) => {
                  const isActive = !compareAllHistorical && (selectedEntity || 'maurya') === emp.id;
                  return (
                    <button
                      key={emp.id}
                      onClick={() => {
                        setPlayingHistory(false);
                        setCompareAllHistorical(false);
                        setSelectedEntity(emp.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                        isActive ? 'text-white shadow-sm' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      style={isActive ? { backgroundColor: emp.color } : {}}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: isActive ? '#FFFFFF' : emp.color }}
                      />
                      {emp.shortLabel}
                    </button>
                  );
                })}
                <div className="w-px h-5 bg-gray-200 mx-0.5 shrink-0" />
                <button
                  onClick={() => {
                    setPlayingHistory(false);
                    setCompareAllHistorical(!compareAllHistorical);
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    compareAllHistorical
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <GitCompare size={12} />
                  Compare
                </button>
              </div>
            )}

            {/* Mobile Legend Toggle Button */}
            <button
              onClick={() => setMobileLegendOpen((o) => !o)}
              className="sm:hidden absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-xl border border-gray-200 shadow-md text-xs font-bold text-[#1A1A1F]"
            >
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Legend ({activeLayers.size})
            </button>

            {/* Floating Active Legend */}
            <div
              className={`${
                mobileLegendOpen ? 'block' : 'hidden'
              } sm:block absolute top-14 right-5 sm:top-7 sm:right-7 w-56 sm:w-64 bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 shadow-lg p-4 z-20`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-[#1A1A1F] uppercase tracking-wider">Active Legend</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <button
                    onClick={() => setMobileLegendOpen(false)}
                    className="sm:hidden text-gray-400 hover:text-gray-700"
                    aria-label="Close legend"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {LAYERS.filter((layer) => activeLayers.has(layer.id)).length > 0 ? (
                  LAYERS.filter((layer) => activeLayers.has(layer.id)).map((layer) => (
                    <div
                      key={layer.id}
                      className="flex items-center justify-between cursor-pointer hover:bg-gray-50 rounded-lg px-1.5 py-1"
                      onClick={() => toggleLayer(layer.id)}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: layer.color }} />
                        <span className="text-xs font-medium text-[#1A1A1F] truncate">{layer.label}</span>
                      </div>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#C45D30]/10 text-[#C45D30] shrink-0">
                        ON
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-gray-500 italic text-center py-3">
                    No layers active. Select layers on the left.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="h-60 sm:h-64 bg-white border-t border-gray-200 p-3 sm:p-4 shrink-0 z-10 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 shrink-0">
              <div className="flex items-center gap-2">
                <Clock size={17} className="text-[#5A5A65]" />
                <h2 className="font-bold text-xs sm:text-sm text-[#1A1A1F]">Historical Timeline (Synced to India Map)</h2>
              </div>
              {selectedEra && (
                <div className="text-xs font-semibold bg-[#FAFAF7] px-3 py-1 rounded-lg border border-gray-200 text-[#1A1A1F]">
                  {selectedEra[0] < 0 ? `${Math.abs(selectedEra[0])} BCE` : `${selectedEra[0]} CE`}
                  {' – '}
                  {selectedEra[1] < 0 ? `${Math.abs(selectedEra[1])} BCE` : `${selectedEra[1]} CE`}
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
