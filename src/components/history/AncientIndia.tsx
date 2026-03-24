import { motion } from 'motion/react';
import { Landmark, Users, BookOpen, Crown } from 'lucide-react';

export default function AncientIndia() {
  const topics = [
    {
      title: 'Indus Valley Civilization',
      icon: Landmark,
      details: 'Focus on urban planning, drainage, Harappan script, and trade links with Mesopotamia. Key UPSC themes: Decline theories, socio-economic life.'
    },
    {
      title: 'Vedic Period',
      icon: BookOpen,
      details: 'Early vs. Later Vedic periods. Evolution of caste system, political structure (Sabha/Samiti), and philosophical developments (Upanishads).'
    },
    {
      title: 'Mauryan Empire',
      icon: Crown,
      details: 'Ashoka’s Dhamma, administrative centralization, and Arthashastra. Key UPSC themes: Mauryan economy, art, and architecture.'
    },
    {
      title: 'Gupta Empire',
      icon: Users,
      details: 'Land grants, temple architecture, and scientific achievements (Aryabhata, Varahamihira). Key UPSC themes: Decentralized administration, trade decline.'
    }
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Ancient India (UPSC 2026)</h2>
      <div className="space-y-6 text-gray-700">
        <p>Ancient Indian history spans from the Indus Valley Civilization to the decline of the Gupta Empire, highlighting the evolution of socio-political and cultural structures.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02, backgroundColor: "#FFF5F0" }}
              className="border border-gray-200 p-6 rounded-xl cursor-pointer"
            >
              <topic.icon className="text-[#C45D30] mb-4" size={32} />
              <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
              <p className="text-sm">{topic.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
