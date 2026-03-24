import { motion } from 'motion/react';
import { Ship, AlertTriangle, Users, Landmark } from 'lucide-react';

export default function ModernIndia() {
  const topics = [
    {
      title: 'Colonial Era',
      icon: Ship,
      details: 'Focus on British economic policies (drain of wealth), land revenue systems (Ryotwari/Mahalwari), and administrative changes. Key UPSC themes: Impact on Indian economy.'
    },
    {
      title: 'Revolt of 1857',
      icon: AlertTriangle,
      details: 'Causes, nature of the revolt, and its aftermath (Government of India Act 1858). Key UPSC themes: Why it failed, socio-religious causes.'
    },
    {
      title: 'Freedom Struggle',
      icon: Users,
      details: 'Phases: Moderate, Extremist, Gandhian. Key UPSC themes: Non-Cooperation, Civil Disobedience, Quit India, role of revolutionaries, and constitutional developments.'
    },
    {
      title: 'Post-Independence',
      icon: Landmark,
      details: 'Nation-building: Reorganization of states, Five-Year Plans, and foreign policy (Non-Alignment). Key UPSC themes: Challenges of integration, democratic consolidation.'
    }
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Modern India (UPSC 2026)</h2>
      <div className="space-y-6 text-gray-700">
        <p>Modern India covers the period from the arrival of European powers to the independence of India in 1947 and its subsequent development as a sovereign nation.</p>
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
