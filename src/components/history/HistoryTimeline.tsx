import { useState } from 'react';
import { motion } from 'motion/react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { X } from 'lucide-react';

const events = [
  { name: 'Indus Valley Civilization', period: '2500–1750 BCE', description: 'Urban planning, trade, and Harappan script.', rulers: 'N/A (Theocratic/Merchant rule)', upsc: 'Focus on urban planning, drainage, and trade links with Mesopotamia.' },
  { name: 'Vedic Period', period: '1500–600 BCE', description: 'Vedas, social structure, and early political systems.', rulers: 'Tribal Chiefs (Rajan)', upsc: 'Evolution of caste system, political structure (Sabha/Samiti), and philosophical developments (Upanishads).' },
  { name: 'Mauryan Empire', period: '322–185 BCE', description: 'First empire to unify most of India; Ashoka’s Dhamma.', rulers: 'Chandragupta Maurya, Ashoka', upsc: 'Ashoka’s Dhamma, administrative centralization, and Arthashastra.' },
  { name: 'Gupta Empire', period: '320–550 CE', description: 'Golden Age of India; advancements in science and art.', rulers: 'Chandragupta I, Samudragupta', upsc: 'Land grants, temple architecture, and scientific achievements (Aryabhata, Varahamihira).' },
  { name: 'Delhi Sultanate', period: '1206–1526 CE', description: 'Introduction of Islamic administration and Indo-Islamic architecture.', rulers: 'Iltutmish, Alauddin Khalji', upsc: 'Administrative reforms (Iqta system), military innovations, and architectural styles.' },
  { name: 'Mughal Empire', period: '1526–1857 CE', description: 'Centralized administration, cultural synthesis, and architectural wonders.', rulers: 'Akbar, Aurangzeb', upsc: 'Akbar’s administration (Mansabdari/Jagirdari), art, and cultural synthesis.' },
  { name: 'Revolt of 1857', period: '1857 CE', description: 'First major uprising against British rule; end of East India Company.', rulers: 'Bahadur Shah Zafar (Symbolic)', upsc: 'Causes, nature of the revolt, and its aftermath (Government of India Act 1858).' },
  { name: 'Independence', period: '1947 CE', description: 'End of British rule and birth of a sovereign nation.', rulers: 'N/A (Democratic)', upsc: 'Challenges of integration, democratic consolidation, and nation-building.' },
];

export default function HistoryTimeline({ onViewDetails }: { onViewDetails?: (name: string) => void }) {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);

  return (
    <div className="p-8 h-full flex flex-col">
      <h2 className="text-3xl font-bold mb-8 text-[#C45D30]">History Timeline (UPSC 2026)</h2>
      <div className="flex-1 flex gap-8 overflow-hidden">
        <div className="flex-1 border border-gray-200 rounded-xl overflow-hidden bg-white">
          <TransformWrapper>
            <TransformComponent wrapperClass="w-full h-full" contentClass="w-full h-full p-8">
              <div className="space-y-6">
                {events.map((event, index) => (
                  <motion.div 
                    key={index}
                    onClick={() => setSelectedEvent(event)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`border-l-4 pl-6 py-4 shadow-sm rounded-r-lg cursor-pointer transition-colors ${selectedEvent === event ? 'border-[#C45D30] bg-[#FFF5F0]' : 'border-gray-300 bg-white hover:bg-[#FFF5F0]'}`}
                  >
                    <h3 className="text-lg font-semibold text-[#1A1A1F]">{event.name}</h3>
                    <p className="text-sm text-[#C45D30] font-medium">{event.period}</p>
                  </motion.div>
                ))}
              </div>
            </TransformComponent>
          </TransformWrapper>
        </div>

        {selectedEvent && (
          <div className="w-96 p-6 bg-white border border-gray-200 rounded-xl shadow-lg overflow-y-auto">
            <button onClick={() => setSelectedEvent(null)} className="float-right p-1 hover:bg-gray-100 rounded-full"><X size={20} /></button>
            <h3 className="text-2xl font-bold text-[#C45D30] mb-2">{selectedEvent.name}</h3>
            <p className="text-sm text-gray-500 font-medium mb-4">{selectedEvent.period}</p>
            <p className="text-gray-700 mb-6">{selectedEvent.description}</p>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-gray-900">Key Rulers</h4>
                <p className="text-sm text-gray-600">{selectedEvent.rulers}</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">UPSC Relevance</h4>
                <p className="text-sm text-gray-600">{selectedEvent.upsc}</p>
              </div>
              {onViewDetails && (
                <button 
                  onClick={() => onViewDetails(selectedEvent.name)}
                  className="w-full py-2 bg-[#C45D30] text-white rounded-lg font-semibold hover:bg-[#A34B26] transition-colors"
                >
                  View Detailed Topic
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
