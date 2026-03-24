import { useState } from 'react';
import { motion } from 'motion/react';
import { Castle, BookOpen, Users, Music, ChevronRight } from 'lucide-react';

const subTopics = {
  sultanate: {
    title: 'Delhi Sultanate',
    details: 'Focus on administrative reforms (Iqta system), military innovations, and architectural styles (Indo-Islamic). Key UPSC themes: Socio-economic changes.',
  },
  regional: {
    title: 'Regional Kingdoms',
    details: 'Cholas, Rashtrakutas, Palas, and Pratiharas. Key UPSC themes: Tripartite struggle, temple architecture, and administrative decentralization.',
  },
  vijayanagara: {
    title: 'Vijayanagara Empire',
    details: 'Administration, trade, and temple architecture (Hampi). Key UPSC themes: Nayaka system, relations with Bahmani Sultanate.',
  },
  mughal: {
    title: 'Mughal Empire',
    details: 'Akbar’s administration (Mansabdari/Jagirdari), art, and cultural synthesis. Key UPSC themes: Agrarian crisis, decline of Mughals.',
  },
  maratha: {
    title: 'Maratha Empire',
    details: 'Rise of Shivaji, Peshwa administration, and expansion. Key UPSC themes: Chauth and Sardeshmukhi, Third Battle of Panipat.',
  },
  bhakti: {
    title: 'Bhakti & Sufi Movements',
    details: 'Focus on social reform, spiritual equality, and their impact on regional languages and literature. Key UPSC themes: Synthesis of cultures.',
  }
};

export default function MedievalIndia() {
  const [activeSub, setActiveSub] = useState<keyof typeof subTopics>('sultanate');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Medieval India (UPSC 2026)</h2>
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
