import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface UpscFact {
  tag: string;
  color: string;
  fact: string;
  source: string;
}

const UPSC_FACTS: UpscFact[] = [
  {
    tag: 'Polity • GS-II',
    color: '#1E3A6D',
    fact: 'Articles 20 and 21 can never be suspended even during a National Emergency (44th Amendment Act, 1978).',
    source: 'Constitution of India',
  },
  {
    tag: 'History • GS-I',
    color: '#C45D30',
    fact: 'Dholavira (Gujarat) is the only Indus Valley site with a unique three-part town division and stone water reservoirs.',
    source: 'UNESCO World Heritage',
  },
  {
    tag: 'Geography • GS-I',
    color: '#1B7A4E',
    fact: 'Alaknanda and Bhagirathi meet at Devprayag to form the Ganga; the river travels 2,525 km to the Bay of Bengal.',
    source: 'Indian Drainage System',
  },
  {
    tag: 'Economy • GS-III',
    color: '#C68B1E',
    fact: 'The Monetary Policy Committee (6 members) targets CPI Combined inflation at 4% ± 2%, with the RBI Governor holding a casting vote.',
    source: 'RBI Act, 1934',
  },
  {
    tag: 'Environment • GS-III',
    color: '#2D8F6F',
    fact: 'India’s Panchamrit pledge targets 500 GW non-fossil capacity by 2030 and Net Zero emissions by 2070.',
    source: 'UNFCCC COP26',
  },
  {
    tag: 'Science & Tech • GS-III',
    color: '#6B4FA0',
    fact: 'Aditya-L1 observes the Sun from Lagrange Point L1 (~1.5 million km from Earth), offering an uninterrupted solar view.',
    source: 'ISRO Missions',
  },
  {
    tag: 'Ethics • GS-IV',
    color: '#7C3AED',
    fact: 'The 7 Nolan Principles of Public Life: Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, and Leadership.',
    source: '2nd ARC Report',
  },
];

const STATUS_LINES = [
  'Opening the constitutional atlas…',
  'Charting Himalayan & Peninsular river basins…',
  'Indexing GS-I to GS-IV knowledge nodes…',
  'Syncing your UPSC study workspace…',
];

const SPOKES = Array.from({ length: 24 }, (_, i) => i * 15);

export default function UpscLoader({ label }: { label?: string }) {
  const [factIndex, setFactIndex] = useState(() => Math.floor(Math.random() * UPSC_FACTS.length));
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const factTimer = window.setInterval(() => {
      setFactIndex((prev) => (prev + 1) % UPSC_FACTS.length);
    }, 4500);
    const statusTimer = window.setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_LINES.length);
    }, 2200);
    return () => {
      window.clearInterval(factTimer);
      window.clearInterval(statusTimer);
    };
  }, []);

  const currentFact = UPSC_FACTS[factIndex];

  return (
    <div className="min-h-screen w-full bg-[#FAFAF7] flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden select-none">
      {/* Subtle heritage radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(196,93,48,0.12), transparent 42%), radial-gradient(circle at 80% 80%, rgba(27,122,78,0.10), transparent 45%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-lg w-full text-center">
        {/* Animated 24-Spoke Chakra Emblem */}
        <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="w-24 h-24"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#1E3A6D" strokeWidth="2" strokeOpacity="0.2" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="#1E3A6D" strokeWidth="2.8" />
              <circle cx="50" cy="50" r="7" fill="#1E3A6D" />
              {SPOKES.map((angle) => (
                <line
                  key={angle}
                  x1="50"
                  y1="50"
                  x2="50"
                  y2="13"
                  stroke="#1E3A6D"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  transform={`rotate(${angle} 50 50)`}
                  opacity="0.85"
                />
              ))}
            </svg>
          </motion.div>
          <motion.span
            animate={{ scale: [1, 1.18, 1], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full border-2 border-[#C45D30]/25 pointer-events-none"
          />
        </div>

        {/* Brand Wordmark */}
        <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#1A1A1F]">
          Gyanpeeth
        </h1>
        <p className="text-sm font-medium text-[#5A5A65] mt-1 tracking-wide">
          See India. Understand India. Serve India.
        </p>

        {/* Tricolour Shimmer Progress Bar */}
        <div className="w-60 h-1.5 rounded-full bg-gray-200/80 overflow-hidden mt-6 mb-3">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #C45D30 0%, #FFFFFF 50%, #1B7A4E 100%)',
            }}
          />
        </div>

        {/* Rotating Status Line */}
        <div className="h-5 mb-7 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={label || statusIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              className="text-xs font-semibold uppercase tracking-wider text-gray-500"
            >
              {label || STATUS_LINES[statusIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Interactive Prelims Fact Flash Card */}
        <button
          type="button"
          onClick={() => setFactIndex((prev) => (prev + 1) % UPSC_FACTS.length)}
          className="w-full text-left bg-white/95 backdrop-blur-sm border border-gray-200/90 rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_36px_rgba(0,0,0,0.08)] hover:border-gray-300 transition-all cursor-pointer group"
          title="Click for next UPSC high-yield fact"
        >
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full text-white"
              style={{ backgroundColor: currentFact.color }}
            >
              <Sparkles size={12} />
              {currentFact.tag}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 group-hover:text-[#C45D30] transition-colors">
              Next Fact <ArrowRight size={13} />
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={factIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-sm sm:text-base font-medium text-[#1A1A1F] leading-relaxed">
                {currentFact.fact}
              </p>
              <p className="text-xs text-gray-400 mt-2 font-medium">
                Source: {currentFact.source} • Tap card to cycle
              </p>
            </motion.div>
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
