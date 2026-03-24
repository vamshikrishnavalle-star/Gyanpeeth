import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Repo Rate', value: 6.5 },
  { name: 'CRR', value: 4.5 },
  { name: 'SLR', value: 18.0 },
];

export default function BankingSystem() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Banking System</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">RBI Functions</h3>
          <p className="text-sm text-gray-600">Central bank of India, responsible for monetary policy, regulation of the banking system, currency issuance, and managing foreign exchange reserves.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Monetary Policy Tools</h3>
          <p className="text-sm text-gray-600">Tools like Repo Rate, Reverse Repo Rate, CRR, SLR used to manage money supply and control inflation.</p>
          <div className="h-40 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">NPAs</h3>
          <p className="text-sm text-gray-600">Non-Performing Assets: Loans that are in default or are in arrears on scheduled payments of principal or interest. Impact bank profitability and credit growth.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-bold">Digital Banking</h3>
          <p className="text-sm text-gray-600">Use of digital platforms for banking services, including UPI, NEFT, RTGS, and mobile banking apps, enhancing financial inclusion.</p>
        </div>
      </div>
    </div>
  );
}
