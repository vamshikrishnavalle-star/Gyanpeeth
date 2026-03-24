import { useState } from 'react';
import { motion } from 'motion/react';
import { Landmark, Users, BookOpen, Crown, ChevronRight } from 'lucide-react';

const subTopics = {
  indus: {
    title: 'Indus Valley Civilization',
    details: 'Urban planning, drainage, Harappan script, and trade links with Mesopotamia. Key UPSC themes: Decline theories, socio-economic life.',
  },
  vedic: {
    title: 'Vedic Period',
    details: 'Early vs. Later Vedic periods. Evolution of caste system, political structure (Sabha/Samiti), and philosophical developments (Upanishads).',
  },
  postMauryan: {
    title: 'Post-Mauryan Period',
    details: 'Indo-Greeks, Shakas, Kushanas, and Satavahanas. Key UPSC themes: Silk Route trade, Gandhara and Mathura art schools.',
  },
  sangam: {
    title: 'Sangam Age',
    details: 'Early Tamil kingdoms (Cheras, Cholas, Pandyas). Key UPSC themes: Sangam literature, socio-economic life, and trade with Rome.',
  },
  mauryan: {
    title: 'Mauryan Empire',
    details: 'Ashoka’s Dhamma, administrative centralization, and Arthashastra. Key UPSC themes: Mauryan economy, art, and architecture.',
  },
  gupta: {
    title: 'Gupta Empire',
    details: 'Land grants, temple architecture, and scientific achievements (Aryabhata, Varahamihira). Key UPSC themes: Decentralized administration, trade decline.',
  }
};

export default function AncientIndia() {
  const [activeSub, setActiveSub] = useState<keyof typeof subTopics>('indus');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Ancient India (UPSC 2026)</h2>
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
