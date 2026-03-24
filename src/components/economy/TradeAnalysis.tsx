export default function TradeAnalysis() {
  const tradeConcepts = [
    { name: 'Balance of Payments', description: 'Record of all economic transactions between residents of a country and the rest of the world.', source: 'https://www.rbi.org.in' },
    { name: 'FDI', description: 'Foreign Direct Investment: Investment from a party in one country into business or corporation in another country.', source: 'https://dpiit.gov.in' },
    { name: 'Trade Agreements', description: 'Treaties between two or more countries to reduce or eliminate trade barriers.', source: 'https://commerce.gov.in' },
    { name: 'Exchange Rates', description: 'The value of one currency for the purpose of conversion to another.', source: 'https://www.rbi.org.in' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Trade Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tradeConcepts.map((concept, index) => (
          <div key={index} className="border border-gray-200 p-4 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">{concept.name}</h3>
            <p className="text-gray-600 mb-4 text-sm">{concept.description}</p>
            <a href={concept.source} target="_blank" rel="noopener noreferrer" className="text-[#C45D30] text-sm font-medium hover:underline">
              View Data Source →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
