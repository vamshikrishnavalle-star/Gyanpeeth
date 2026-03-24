import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { motion } from 'motion/react';

const budgetData = [
  { name: 'Tax Revenue', value: 60 },
  { name: 'Non-Tax Revenue', value: 10 },
  { name: 'Borrowings', value: 30 },
];

const taxData = [
  { name: 'Direct Taxes', value: 45 },
  { name: 'Indirect Taxes', value: 55 },
];

const deficitData = [
  { year: '2022-23', deficit: 6.4 },
  { year: '2023-24', deficit: 5.9 },
  { year: '2024-25', deficit: 5.1 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

export default function FiscalPolicy() {
  return (
    <div className="p-8 space-y-8">
      <h2 className="text-3xl font-bold text-[#C45D30]">Fiscal Policy (UPSC 2026)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Union Budget Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={budgetData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {budgetData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Taxation Types</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={taxData} outerRadius={80} dataKey="value" label>
                  {taxData.map((entry, index) => <Cell key={`cell-${index}`} fill={index === 0 ? '#8884d8' : '#82ca9d'} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm md:col-span-2">
          <h3 className="text-xl font-bold mb-4">Fiscal Deficit Trends (% of GDP)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deficitData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="deficit" fill="#C45D30" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
