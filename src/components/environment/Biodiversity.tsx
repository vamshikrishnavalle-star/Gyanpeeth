import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Mammals', value: 400 },
  { name: 'Birds', value: 300 },
  { name: 'Reptiles', value: 300 },
  { name: 'Amphibians', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Biodiversity() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Biodiversity</h2>
      <p className="text-gray-600">The variety of life in the world or in a particular habitat or ecosystem.</p>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value">
              {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
