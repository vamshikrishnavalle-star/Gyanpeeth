import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: '1990', temp: 0.2 },
  { year: '2000', temp: 0.4 },
  { year: '2010', temp: 0.6 },
  { year: '2020', temp: 0.9 },
];

export default function ClimateChange() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Climate Change</h2>
      <p className="text-gray-600">Long-term shifts in temperatures and weather patterns.</p>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="temp" stroke="#8884d8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
