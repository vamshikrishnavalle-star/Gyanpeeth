import { useEffect } from 'react';
import { useVisualStore } from '../../stores/visualStore';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const riverData = [
  { name: 'Ganga', length: 2525 },
  { name: 'Godavari', length: 1465 },
  { name: 'Krishna', length: 1400 },
  { name: 'Yamuna', length: 1376 },
];

interface GeographyMapProps {
  initialView?: 'physiographic' | 'rivers' | 'climate';
}

export default function GeographyMap({ initialView = 'physiographic' }: GeographyMapProps) {
  const { activeLayers, setLayerActive, selectedMapLayer, setSelectedMapLayer } = useVisualStore();

  const views = [
    { id: 'physiographic', name: 'Physiographic Divisions', layer: 'soil' as const },
    { id: 'rivers', name: 'River Systems', layer: 'rivers' as const },
    { id: 'climate', name: 'Climate Zones', layer: 'climate' as const },
  ];

  useEffect(() => {
    const view = views.find(v => v.id === initialView);
    if (view) {
      setSelectedMapLayer(view.layer);
      setLayerActive(view.layer, true);
    }
  }, [initialView, setSelectedMapLayer, setLayerActive]);

  const handleViewChange = (id: string, layer: any) => {
    setSelectedMapLayer(layer);
    views.forEach(v => {
      if (v.layer !== layer) setLayerActive(v.layer, false);
    });
    setLayerActive(layer, true);
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Geography (UPSC 2026)</h2>
      
      <div className="flex gap-4 mb-6">
        {views.map(v => (
          <button
            key={v.id}
            onClick={() => handleViewChange(v.id, v.layer)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${selectedMapLayer === v.layer ? 'bg-[#C45D30] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            {v.name}
          </button>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        key={selectedMapLayer}
        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
      >
        {selectedMapLayer === 'soil' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Physiographic Divisions</h3>
            <p className="text-gray-700">India's diverse terrain is classified into six major physiographic divisions, crucial for understanding resource distribution and climate patterns:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li><strong>The Himalayas:</strong> Young fold mountains, critical for monsoon regulation and biodiversity.</li>
              <li><strong>The Indo-Gangetic Plains:</strong> Alluvial deposits, the backbone of Indian agriculture.</li>
              <li><strong>The Peninsular Plateau:</strong> Ancient shield, rich in mineral resources (iron, coal, bauxite).</li>
              <li><strong>The Indian Desert (Thar):</strong> Arid region, unique ecosystem.</li>
              <li><strong>The Coastal Plains:</strong> Western and Eastern Ghats transition zones.</li>
              <li><strong>The Islands:</strong> Lakshadweep (coral) and Andaman & Nicobar (volcanic).</li>
            </ul>
          </div>
        )}
        {selectedMapLayer === 'rivers' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold">River Systems</h3>
            <p className="text-gray-700">India's river systems are vital for agriculture, industry, and culture. Key UPSC themes: Interlinking of rivers, water disputes, and management.</p>
            <div className="h-48 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riverData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="length" fill="#C45D30" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {selectedMapLayer === 'climate' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Climate Zones</h3>
            <p className="text-gray-700">India exhibits a wide range of climatic conditions, primarily influenced by the monsoon mechanism and the Himalayas.</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li><strong>Tropical Monsoon:</strong> Dominant climate, characterized by seasonal reversal of winds.</li>
              <li><strong>Arid/Semi-Arid:</strong> Regions like Western Rajasthan and parts of the Deccan Plateau.</li>
              <li><strong>Alpine/Tundra:</strong> High-altitude regions of the Himalayas.</li>
            </ul>
          </div>
        )}
        {!selectedMapLayer && <p className="text-gray-500">Select a geography view to see details and map visualization.</p>}
      </motion.div>
    </div>
  );
}
