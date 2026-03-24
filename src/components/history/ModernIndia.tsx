import { useState } from 'react';
import { motion } from 'motion/react';
import { Ship, AlertTriangle, Users, Landmark, ChevronRight } from 'lucide-react';

const subTopics = {
  colonial: {
    title: 'Colonial Era',
    details: 'Focus on British economic policies (drain of wealth), land revenue systems (Ryotwari/Mahalwari), and administrative changes. Key UPSC themes: Impact on Indian economy.',
  },
  revolt: {
    title: 'Revolt of 1857',
    details: 'Causes, nature of the revolt, and its aftermath (Government of India Act 1858). Key UPSC themes: Why it failed, socio-religious causes.',
  },
  socialReform: {
    title: 'Social Reform Movements',
    details: 'Brahmo Samaj, Arya Samaj, Prarthana Samaj, and role of reformers like Raja Ram Mohan Roy. Key UPSC themes: Women’s rights, caste reform.',
  },
  inc: {
    title: 'Indian National Congress',
    details: 'Formation, early phase, and rise of extremism. Key UPSC themes: Moderates vs. Extremists, Partition of Bengal.',
  },
  freedom: {
    title: 'Freedom Struggle',
    details: 'Phases: Moderate, Extremist, Gandhian. Key UPSC themes: Non-Cooperation, Civil Disobedience, Quit India, role of revolutionaries, and constitutional developments.',
  },
  post: {
    title: 'Post-Independence',
    details: 'Nation-building: Reorganization of states, Five-Year Plans, and foreign policy (Non-Alignment). Key UPSC themes: Challenges of integration, democratic consolidation.',
  }
};

export default function ModernIndia() {
  const [activeSub, setActiveSub] = useState<keyof typeof subTopics>('colonial');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Modern India (UPSC 2026)</h2>
      <div className="flex gap-8">
        <div className="w-1/3 space-y-2">
          {Object.entries(subTopics).map(([key, topic]) => (
            <button
              key={key}
              onClick={() => setActiveSub(key as keyof typeof subTopics)}
              className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${activeSub === key ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'hover:bg-gray-50'}`}
            >
              <span className="font-semibold">{topic.title}</span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
        <motion.div 
          key={activeSub}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-2/3 p-6 bg-white rounded-xl border border-gray-200 shadow-sm"
        >
          <h3 className="text-2xl font-bold mb-4">{subTopics[activeSub].title}</h3>
          <p className="text-gray-700">{subTopics[activeSub].details}</p>
        </motion.div>
      </div>
    </div>
  );
}
