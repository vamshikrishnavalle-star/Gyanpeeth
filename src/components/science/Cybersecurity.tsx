import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ShieldCheck, EyeOff, Terminal, ChevronRight } from 'lucide-react';

const cyberTopics = {
  dpdp: {
    title: 'DPDP Act',
    details: 'Digital Personal Data Protection Act: Data fiduciary, data principal, and penalties. Key UPSC themes: Data sovereignty, privacy rights.',
  },
  threats: {
    title: 'Threat Landscape',
    details: 'Phishing, ransomware, and cyber-warfare. Key UPSC themes: Critical infrastructure protection, national security.',
  }
};

export default function Cybersecurity() {
  const [activeSub, setActiveSub] = useState<keyof typeof cyberTopics>('dpdp');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Cybersecurity (UPSC 2026)</h2>
      <div className="flex gap-8">
        <div className="w-1/3 space-y-2">
          {Object.entries(cyberTopics).map(([key, topic]) => (
            <button
              key={key}
              onClick={() => setActiveSub(key as keyof typeof cyberTopics)}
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
          <h3 className="text-2xl font-bold mb-4">{cyberTopics[activeSub].title}</h3>
          <p className="text-gray-700">{cyberTopics[activeSub].details}</p>
        </motion.div>
      </div>
    </div>
  );
}
