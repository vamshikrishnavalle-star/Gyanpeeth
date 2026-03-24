import { FlaskConical, Droplets, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Acids', value: 40 },
  { name: 'Bases', value: 30 },
  { name: 'Salts', value: 30 },
];

export default function Chemistry() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Chemistry (UPSC Syllabus)</h2>
      <p className="text-gray-600">Focus on everyday chemistry, material science, and chemical processes.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
          <h3 className="font-bold text-lg mb-4">Chemical Composition</h3>
          <p className="text-sm text-gray-600">Understanding elements, compounds, and mixtures. Key for materials science.</p>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-orange-50 rounded-lg flex items-center gap-4">
            <FlaskConical className="text-orange-600" />
            <div>
              <h4 className="font-bold">Everyday Chemicals</h4>
              <p className="text-xs text-gray-600">Soaps, detergents, medicines, and food preservatives.</p>
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg flex items-center gap-4">
            <Droplets className="text-blue-600" />
            <div>
              <h4 className="font-bold">Polymers & Materials</h4>
              <p className="text-xs text-gray-600">Plastics, fibers, and advanced materials like graphene.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
