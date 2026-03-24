import { Wind, Droplets, Trash2 } from 'lucide-react';

export default function Pollution() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Pollution</h2>
      <p className="text-gray-600">The introduction of harmful materials into the environment.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
          <Wind className="text-gray-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Air Pollution</h3>
          <p className="text-sm text-gray-600">Particulate matter, greenhouse gases, and toxic chemicals in the atmosphere.</p>
        </div>
        <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
          <Droplets className="text-blue-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Water Pollution</h3>
          <p className="text-sm text-gray-600">Contamination of water bodies by industrial waste, sewage, and agricultural runoff.</p>
        </div>
        <div className="p-6 bg-yellow-50 rounded-xl border border-yellow-100">
          <Trash2 className="text-yellow-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Soil Pollution</h3>
          <p className="text-sm text-gray-600">Degradation of land due to improper waste disposal and excessive use of chemicals.</p>
        </div>
      </div>
    </div>
  );
}
