import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const budgetData = [
  { name: 'Tax Revenue', value: 60 },
  { name: 'Non-Tax Revenue', value: 10 },
  { name: 'Borrowings', value: 30 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

export default function FiscalPolicy() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Fiscal Policy</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Union Budget</h3>
          <p className="text-sm text-gray-600">Annual financial statement showing estimated receipts and expenditure of the government for a financial year.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Taxation</h3>
          <p className="text-sm text-gray-600">Direct taxes (Income tax, Corporate tax) and Indirect taxes (GST). Crucial for government revenue and redistribution.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Fiscal Deficit</h3>
          <p className="text-sm text-gray-600">The difference between total revenue and total expenditure of the government. Indicates borrowing requirements.</p>
          <div className="h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={budgetData} innerRadius={40} outerRadius={80} paddingAngle={5} dataKey="value">
                  {budgetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Public Debt</h3>
          <p className="text-sm text-gray-600">Total amount borrowed by the government to meet its development and expenditure needs.</p>
        </div>
      </div>
    </div>
  );
}
