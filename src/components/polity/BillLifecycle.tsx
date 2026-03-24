import { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import { motion } from 'framer-motion';
import { FileText, Users, Gavel, CheckCircle, XCircle } from 'lucide-react';

const STAGES = [
  { id: 'draft', title: 'Drafting', desc: 'Ministry drafts the bill', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'first_reading', title: 'First Reading', desc: 'Introduction in the House', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 'second_reading', title: 'Second Reading', desc: 'Detailed discussion & committee stage', icon: Users, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 'third_reading', title: 'Third Reading', desc: 'Final debate and voting', icon: Gavel, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 'other_house', title: 'Second House', desc: 'Passed to the other house', icon: Users, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { id: 'president', title: 'President Assent', desc: 'President signs the bill', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
];

export default function BillLifecycle() {
  const [activeStage, setActiveStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStage((prev) => (prev + 1) % STAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">Bill Lifecycle</h2>
          <p className="text-gray-500 mt-1">How a bill becomes an act in the Indian Parliament.</p>
        </div>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
            isPlaying ? 'bg-red-100 text-red-700' : 'bg-[#2D8F6F] text-white'
          }`}
        >
          {isPlaying ? 'Pause Animation' : 'Play Animation'}
        </button>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-8 bg-[#FAFAF7] overflow-hidden relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-12 right-12 h-1 bg-gray-200 -translate-y-1/2 z-0 hidden md:block" />
        
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl z-10 gap-4 md:gap-0">
          {STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const isActive = index === activeStage;
            const isPast = index < activeStage;
            
            return (
              <div 
                key={stage.id} 
                className="flex flex-col items-center relative cursor-pointer"
                onClick={() => {
                  setActiveStage(index);
                  setIsPlaying(false);
                }}
              >
                <motion.div 
                  initial={false}
                  animate={{ 
                    scale: isActive ? 1.2 : 1,
                    backgroundColor: isActive || isPast ? '#fff' : '#f3f4f6',
                    borderColor: isActive ? '#2D8F6F' : isPast ? '#9CA3AF' : '#E5E7EB'
                  }}
                  className={`w-16 h-16 rounded-full border-4 flex items-center justify-center shadow-sm transition-colors duration-300 ${isActive ? 'ring-4 ring-[#2D8F6F]/20' : ''}`}
                >
                  <Icon size={24} className={isActive ? 'text-[#2D8F6F]' : isPast ? 'text-gray-400' : 'text-gray-300'} />
                </motion.div>
                
                <div className={`mt-4 text-center transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-50'}`}>
                  <h3 className={`font-bold text-sm ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>{stage.title}</h3>
                  {isActive && (
                    <motion.p 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-gray-500 mt-1 max-w-[120px]"
                    >
                      {stage.desc}
                    </motion.p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
