import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { motion } from 'motion/react';

const msmeData = [
  { year: '2021', growth: 5 },
  { year: '2022', growth: 8 },
  { year: '2023', growth: 12 },
  { year: '2024', growth: 15 },
];

const policyData = [
  { name: 'Make in India', impact: 85 },
  { name: 'PLI Schemes', impact: 90 },
  { name: 'Ease of Doing Biz', impact: 75 },
];

export default function Industry() {
  return (
    <div className="p-8 space-y-8">
      <h2 className="text-3xl font-bold text-[#C45D30]">Industry & Industrial Policy (UPSC 2026)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold mb-4">MSME Growth (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={msmeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="growth" stroke="#C45D30" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Industrial Policy Impact Index</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={policyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="impact" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm md:col-span-2">
          <h3 className="text-xl font-bold mb-4">Key Initiatives</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-[#C45D30]">Make in India</h4>
              <p className="text-sm text-gray-700">Aiming to transform India into a global design and manufacturing hub.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-[#C45D30]">PLI Schemes</h4>
              <p className="text-sm text-gray-700">Production Linked Incentive schemes to boost domestic manufacturing and exports.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-[#C45D30]">Ease of Doing Biz</h4>
              <p className="text-sm text-gray-700">Reforms to simplify regulatory processes and improve the business environment.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
