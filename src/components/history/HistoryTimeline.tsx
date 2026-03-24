import { motion } from 'motion/react';

export default function HistoryTimeline() {
  const events = [
    { name: 'Indus Valley Civilization', period: '2500–1750 BCE', description: 'Urban planning, trade, and Harappan script.' },
    { name: 'Vedic Period', period: '1500–600 BCE', description: 'Vedas, social structure, and early political systems.' },
    { name: 'Mauryan Empire', period: '322–185 BCE', description: 'First empire to unify most of India; Ashoka’s Dhamma.' },
    { name: 'Gupta Empire', period: '320–550 CE', description: 'Golden Age of India; advancements in science and art.' },
    { name: 'Delhi Sultanate', period: '1206–1526 CE', description: 'Introduction of Islamic administration and Indo-Islamic architecture.' },
    { name: 'Mughal Empire', period: '1526–1857 CE', description: 'Centralized administration, cultural synthesis, and architectural wonders.' },
    { name: 'Revolt of 1857', period: '1857 CE', description: 'First major uprising against British rule; end of East India Company.' },
    { name: 'Independence', period: '1947 CE', description: 'End of British rule and birth of a sovereign nation.' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-8 text-[#C45D30]">History Timeline (UPSC 2026)</h2>
      <div className="space-y-6">
        {events.map((event, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border-l-4 border-[#C45D30] pl-6 py-4 bg-white shadow-sm rounded-r-lg hover:bg-[#FFF5F0] transition-colors"
          >
            <h3 className="text-lg font-semibold text-[#1A1A1F]">{event.name}</h3>
            <p className="text-sm text-[#C45D30] font-medium mb-1">{event.period}</p>
            <p className="text-gray-600">{event.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
