import { useState } from 'react';
import { motion } from 'motion/react';
import { Radio, Wifi, Router, Smartphone, ChevronRight } from 'lucide-react';

const commTopics = {
  fiveG: {
    title: '5G Technology',
    details: 'Low latency, high bandwidth, network slicing. Key UPSC themes: Digital divide, infrastructure security, and smart cities.',
  },
  iot: {
    title: 'Internet of Things (IoT)',
    details: 'Smart devices, industrial automation, and connectivity challenges. Key UPSC themes: Data privacy, security, and infrastructure.',
  }
};

export default function CommunicationTech() {
  const [activeSub, setActiveSub] = useState<keyof typeof commTopics>('fiveG');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Communication Tech (UPSC 2026)</h2>
      <div className="flex gap-8">
        <div className="w-1/3 space-y-2">
          {Object.entries(commTopics).map(([key, topic]) => (
            <button
              key={key}
              onClick={() => setActiveSub(key as keyof typeof commTopics)}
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
          <h3 className="text-2xl font-bold mb-4">{commTopics[activeSub].title}</h3>
          <p className="text-gray-700">{commTopics[activeSub].details}</p>
        </motion.div>
      </div>
    </div>
  );
}
