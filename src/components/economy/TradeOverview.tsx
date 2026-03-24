import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Exports', value: 400 },
  { name: 'Imports', value: 600 },
];

const COLORS = ['#0088FE', '#FF8042'];

export default function TradeOverview() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Trade Overview</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Balance of Payments</h3>
          <p className="text-sm text-gray-600">Record of all economic transactions between residents of a country and the rest of the world. Includes Current Account and Capital Account.</p>
          <div className="h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" outerRadius={60} fill="#8884d8" dataKey="value">
                  {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">FDI</h3>
          <p className="text-sm text-gray-600">Foreign Direct Investment: Investment from a party in one country into business or corporation in another country. Key driver of economic growth.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Trade Agreements</h3>
          <p className="text-sm text-gray-600">Treaties between two or more countries to reduce trade barriers (e.g., FTA, CEPA).</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Exchange Rates</h3>
          <p className="text-sm text-gray-600">The value of one currency for the purpose of conversion to another. Influenced by demand, supply, and interest rates.</p>
        </div>
      </div>
    </div>
  );
}
