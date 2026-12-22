import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface SubTopic {
  title: string;
  details: string;
}

interface SubjectPageProps {
  title: string;
  subTopics: Record<string, SubTopic>;
}

export default function SubjectPage({ title, subTopics }: SubjectPageProps) {
  const keys = Object.keys(subTopics);
  const [activeSub, setActiveSub] = useState<string>(keys[0] ?? '');
  const currentKey = subTopics[activeSub] ? activeSub : keys[0];
  const currentTopic = currentKey ? subTopics[currentKey] : undefined;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">{title} (UPSC 2026)</h2>
      <div className="flex gap-8">
        <div className="w-1/3 space-y-2">
          {Object.entries(subTopics).map(([key, topic]) => (
            <button
              key={key}
              onClick={() => setActiveSub(key)}
              className={`w-full flex items-center justify-between p-4 rounded-lg transition-colors ${currentKey === key ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'hover:bg-gray-50'}`}
            >
              <span className="font-semibold">{topic.title}</span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
        <motion.div 
          key={currentKey}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-2/3 p-6 bg-white rounded-xl border border-gray-200 shadow-sm"
        >
          <h3 className="text-2xl font-bold mb-4">{currentTopic?.title}</h3>
          <p className="text-gray-700 leading-relaxed">{currentTopic?.details}</p>
        </motion.div>
      </div>
    </div>
  );
}
