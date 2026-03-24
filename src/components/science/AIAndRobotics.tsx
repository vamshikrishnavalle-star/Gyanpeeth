import { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Brain, Cpu, ShieldAlert, ChevronRight } from 'lucide-react';

const aiTopics = {
  genAI: {
    title: 'Generative AI',
    details: 'Focus on LLMs, diffusion models, and their applications in content creation and coding. Key UPSC themes: Ethical AI, deepfakes, and job displacement.',
  },
  robotics: {
    title: 'Robotics',
    details: 'Advancements in industrial, healthcare, and agricultural robotics. Key UPSC themes: Automation impact, human-robot collaboration, and India’s AI Mission.',
  },
  governance: {
    title: 'AI in Governance',
    details: 'Predictive policing, citizen service delivery, and data-driven policy making. Key UPSC themes: Transparency, accountability, and digital divide.',
  }
};

export default function AIAndRobotics() {
  const [activeSub, setActiveSub] = useState<keyof typeof aiTopics>('genAI');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">AI & Robotics (UPSC 2026)</h2>
      <div className="flex gap-8">
        <div className="w-1/3 space-y-2">
          {Object.entries(aiTopics).map(([key, topic]) => (
            <button
              key={key}
              onClick={() => setActiveSub(key as keyof typeof aiTopics)}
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
          <h3 className="text-2xl font-bold mb-4">{aiTopics[activeSub].title}</h3>
          <p className="text-gray-700">{aiTopics[activeSub].details}</p>
        </motion.div>
      </div>
    </div>
  );
}
