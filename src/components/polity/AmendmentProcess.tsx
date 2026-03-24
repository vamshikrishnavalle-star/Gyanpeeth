import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileEdit, Users, Building2, CheckCircle2 } from 'lucide-react';

const AMENDMENT_TYPES = [
  {
    id: 'simple',
    title: 'Simple Majority',
    subtitle: 'Outside Article 368',
    icon: Users,
    color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    iconColor: 'text-emerald-600',
    description: 'Passed by a simple majority of the members present and voting in each House.',
    examples: [
      'Admission or establishment of new states',
      'Formation of new states and alteration of areas/boundaries',
      'Abolition or creation of legislative councils in states',
      'Second Schedule (emoluments, allowances, privileges)',
      'Fifth and Sixth Schedules (administration of scheduled/tribal areas)'
    ]
  },
  {
    id: 'special',
    title: 'Special Majority',
    subtitle: 'Under Article 368',
    icon: FileEdit,
    color: 'bg-blue-50 border-blue-200 text-blue-800',
    iconColor: 'text-blue-600',
    description: 'Majority of total membership of each House AND a majority of 2/3rds of the members present and voting.',
    examples: [
      'Fundamental Rights (Part III)',
      'Directive Principles of State Policy (Part IV)',
      'All other provisions not covered by the first and third categories'
    ]
  },
  {
    id: 'ratification',
    title: 'Special Majority + Ratification',
    subtitle: 'Under Article 368',
    icon: Building2,
    color: 'bg-purple-50 border-purple-200 text-purple-800',
    iconColor: 'text-purple-600',
    description: 'Special majority of Parliament PLUS ratification by legislatures of half of the states by a simple majority.',
    examples: [
      'Election of the President and its manner',
      'Extent of the executive power of the Union and the states',
      'Supreme Court and High Courts',
      'Distribution of legislative powers (Seventh Schedule)',
      'Power of Parliament to amend the Constitution (Article 368 itself)'
    ]
  }
];

export default function AmendmentProcess() {
  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-2xl font-serif font-bold text-gray-900">Amendment Process</h2>
        <p className="text-gray-500 mt-1">Article 368: Power of Parliament to amend the Constitution and procedure therefor.</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 bg-[#FAFAF7]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {AMENDMENT_TYPES.map((type, index) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl border-2 p-6 flex flex-col ${type.color} bg-white shadow-sm hover:shadow-md transition-shadow`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${type.color.split(' ')[0]}`}>
                  <Icon size={24} className={type.iconColor} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900">{type.title}</h3>
                <span className={`text-xs font-bold uppercase tracking-wider mb-4 ${type.iconColor}`}>
                  {type.subtitle}
                </span>
                
                <p className="text-sm text-gray-600 mb-6 pb-6 border-b border-gray-100">
                  {type.description}
                </p>
                
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 mb-3">Applies to:</h4>
                  <ul className="space-y-3">
                    {type.examples.map((example, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (i * 0.05) + 0.2 }}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${type.iconColor}`} />
                        <span>{example}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
