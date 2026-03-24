import { useState } from 'react';
import { motion } from 'framer-motion';

const LISTS = [
  {
    id: 'union',
    name: 'Union List',
    desc: 'Subjects of national importance',
    color: 'bg-blue-50 border-blue-200 text-blue-800',
    items: ['Defense', 'Foreign Affairs', 'Banking', 'Communications', 'Currency', 'Atomic Energy', 'War & Peace', 'Citizenship', 'Railways', 'Post & Telegraph', 'Census', 'Foreign Loans', 'Inter-state Trade', 'Insurance', 'Stock Exchanges']
  },
  {
    id: 'state',
    name: 'State List',
    desc: 'Subjects of local/state importance',
    color: 'bg-green-50 border-green-200 text-green-800',
    items: ['Police', 'Trade & Commerce', 'Agriculture', 'Irrigation', 'Public Health', 'Local Government', 'Prisons', 'Liquor', 'Libraries', 'Markets & Fairs', 'Sanitation', 'Fisheries', 'Land Revenue', 'Tolls', 'Entertainment Tax']
  },
  {
    id: 'concurrent',
    name: 'Concurrent List',
    desc: 'Subjects of common interest',
    color: 'bg-purple-50 border-purple-200 text-purple-800',
    items: ['Education', 'Forests', 'Trade Unions', 'Marriage', 'Adoption', 'Succession', 'Criminal Law', 'Bankruptcy', 'Drugs', 'Electricity', 'Criminal Procedure', 'Preventive Detention', 'Newspapers', 'Books', 'Printing Presses']
  }
];

export default function FederalStructure() {
  const [activeList, setActiveList] = useState('union');

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="p-8 border-b border-gray-100">
        <h2 className="text-3xl font-serif font-bold text-gray-900">Federal Structure</h2>
        <p className="text-gray-500 mt-2 text-lg">Distribution of legislative powers between Union and States (Schedule VII).</p>
      </div>
      
      <div className="flex-1 flex flex-col md:flex-row p-8 gap-8 bg-[#FAFAF7]">
        {/* List Selector */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          {LISTS.map(list => (
            <button
              key={list.id}
              onClick={() => setActiveList(list.id)}
              className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 ${
                activeList === list.id 
                  ? `${list.color} shadow-lg scale-[1.02] border-opacity-50` 
                  : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-md text-gray-600'
              }`}
            >
              <h3 className={`text-2xl font-bold mb-2 ${activeList === list.id ? '' : 'text-gray-800'}`}>
                {list.name}
              </h3>
              <p className={`text-sm ${activeList === list.id ? 'opacity-90' : 'text-gray-500'}`}>
                {list.desc}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-70">
                <span className="bg-white/50 px-2 py-1 rounded-md">{list.items.length} Subjects</span>
              </div>
            </button>
          ))}
        </div>

        {/* List Items Display */}
        <div className="w-full md:w-2/3 bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <motion.div
            key={activeList}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col"
          >
            {LISTS.map(list => list.id === activeList && (
              <div key={list.id} className="h-full flex flex-col">
                <div className="mb-8 pb-6 border-b border-gray-100 flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">{list.name}</h3>
                    <p className="text-gray-500 mt-2">Key subjects under this jurisdiction</p>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-bold ${list.color}`}>
                    Article 246
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-2">
                  {list.items.map((item, idx) => (
                    <motion.div 
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md hover:border-gray-200 transition-all"
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${list.color}`}>
                        {idx + 1}
                      </div>
                      <span className="font-medium text-gray-800 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
