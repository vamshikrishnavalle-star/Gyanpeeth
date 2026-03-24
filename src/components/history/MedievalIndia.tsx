import { motion } from 'motion/react';
import { Castle, BookOpen, Users, Music } from 'lucide-react';

export default function MedievalIndia() {
  const topics = [
    {
      title: 'Delhi Sultanate',
      icon: Castle,
      details: 'Focus on administrative reforms (Iqta system), military innovations, and architectural styles (Indo-Islamic). Key UPSC themes: Socio-economic changes.'
    },
    {
      title: 'Vijayanagara Empire',
      icon: Users,
      details: 'Administration, trade, and temple architecture (Hampi). Key UPSC themes: Nayaka system, relations with Bahmani Sultanate.'
    },
    {
      title: 'Mughal Empire',
      icon: Crown,
      details: 'Akbar’s administration (Mansabdari/Jagirdari), art, and cultural synthesis. Key UPSC themes: Agrarian crisis, decline of Mughals.'
    },
    {
      title: 'Bhakti & Sufi Movements',
      icon: Music,
      details: 'Focus on social reform, spiritual equality, and their impact on regional languages and literature. Key UPSC themes: Synthesis of cultures.'
    }
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Medieval India (UPSC 2026)</h2>
      <div className="space-y-6 text-gray-700">
        <p>Medieval India covers the period from the 8th to the 18th century, characterized by the rise of various dynasties and the profound influence of Islamic culture on Indian society.</p>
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
