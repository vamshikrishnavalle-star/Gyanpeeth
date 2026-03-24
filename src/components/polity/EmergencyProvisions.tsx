import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, ShieldAlert, BadgeIndianRupee } from 'lucide-react';

const EMERGENCIES = [
  {
    id: 'national',
    title: 'National Emergency',
    article: 'Article 352',
    icon: ShieldAlert,
    color: 'bg-red-50 border-red-200 text-red-800',
    iconColor: 'text-red-600',
    grounds: ['War', 'External Aggression', 'Armed Rebellion (44th Amendment)'],
    approval: 'Within 1 month (Special Majority)',
    duration: 'Indefinite (requires renewal every 6 months)',
    effects: [
      'Union can give directions to states on any matter',
      'Parliament can make laws on State List subjects',
      'President can modify revenue distribution',
      'Article 19 rights suspended automatically (if war/aggression)',
      'Other Fundamental Rights (except 20 & 21) can be suspended'
    ]
  },
  {
    id: 'state',
    title: "President's Rule",
    article: 'Article 356',
    icon: AlertTriangle,
    color: 'bg-orange-50 border-orange-200 text-orange-800',
    iconColor: 'text-orange-600',
    grounds: ['Failure of constitutional machinery in state', 'Failure to comply with Union directions (Art 365)'],
    approval: 'Within 2 months (Simple Majority)',
    duration: 'Maximum 3 years (requires renewal every 6 months)',
    effects: [
      'President assumes functions of state government',
      'Governor administers state on behalf of President',
      'State legislative assembly suspended or dissolved',
      'Parliament exercises powers of state legislature',
      'No effect on Fundamental Rights'
    ]
  },
  {
    id: 'financial',
    title: 'Financial Emergency',
    article: 'Article 360',
    icon: BadgeIndianRupee,
    color: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    iconColor: 'text-yellow-600',
    grounds: ['Threat to financial stability or credit of India'],
    approval: 'Within 2 months (Simple Majority)',
    duration: 'Indefinite (until revoked by President)',
    effects: [
      'Union can direct states to observe financial propriety',
      'Reduction of salaries of all or any class of persons serving the State',
      'Reservation of all money bills for President\'s consideration',
      'Reduction of salaries of Union employees (including SC/HC judges)',
      'Never declared in India so far'
    ]
  }
];

export default function EmergencyProvisions() {
  const [activeTab, setActiveTab] = useState('national');

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-2xl font-serif font-bold text-gray-900">Emergency Provisions</h2>
        <p className="text-gray-500 mt-1">Part XVIII of the Constitution: Safeguarding sovereignty, security, and stability.</p>
      </div>
      
      <div className="flex-1 flex flex-col md:flex-row p-6 gap-6 bg-[#FAFAF7]">
        {/* Selector */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          {EMERGENCIES.map(emergency => {
            const Icon = emergency.icon;
            return (
              <button
                key={emergency.id}
                onClick={() => setActiveTab(emergency.id)}
                className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 flex items-center gap-4 ${
                  activeTab === emergency.id 
                    ? `${emergency.color} shadow-md scale-[1.02]` 
                    : 'bg-white border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${activeTab === emergency.id ? 'bg-white/50' : 'bg-gray-50'}`}>
                  <Icon size={24} className={activeTab === emergency.id ? emergency.iconColor : 'text-gray-400'} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold mb-1 ${activeTab === emergency.id ? '' : 'text-gray-800'}`}>
                    {emergency.title}
                  </h3>
                  <div className={`text-xs font-bold uppercase tracking-wider ${activeTab === emergency.id ? 'opacity-70' : 'text-gray-400'}`}>
                    {emergency.article}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Display */}
        <div className="w-full md:w-2/3 bg-white rounded-2xl border border-gray-200 shadow-sm p-8 overflow-y-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col"
          >
            {EMERGENCIES.map(emergency => emergency.id === activeTab && (
              <div key={emergency.id} className="h-full flex flex-col">
                <div className="mb-8 pb-6 border-b border-gray-100 flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{emergency.title}</h3>
                    <p className={`text-sm font-bold uppercase tracking-wider ${emergency.iconColor}`}>
                      {emergency.article}
                    </p>
                  </div>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${emergency.color.split(' ')[0]}`}>
                    <emergency.icon size={32} className={emergency.iconColor} />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                    <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <AlertTriangle size={16} className="text-gray-500" />
                      Grounds of Declaration
                    </h4>
                    <ul className="space-y-2">
                      {emergency.grounds.map((ground, i) => (
                        <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 shrink-0" />
                          <span>{ground}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                    <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Clock size={16} className="text-gray-500" />
                      Approval & Duration
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Parliamentary Approval</div>
                        <div className="text-sm font-medium text-gray-900">{emergency.approval}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Maximum Duration</div>
                        <div className="text-sm font-medium text-gray-900">{emergency.duration}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Effects & Consequences</h4>
                  <div className="space-y-3">
                    {emergency.effects.map((effect, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${emergency.color.split(' ')[0]}`}>
                          <div className={`w-2 h-2 rounded-full ${emergency.color.split(' ')[2].replace('text-', 'bg-')}`} />
                        </div>
                        <span className="text-sm text-gray-800">{effect}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
