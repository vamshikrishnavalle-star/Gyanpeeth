import { motion } from 'motion/react';

export default function IndusValley() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-[#C45D30]">Indus Valley Civilization</h2>
      <div className="space-y-4 text-gray-700">
        <p>The Indus Valley Civilization (IVC) was a Bronze Age civilization in the northwestern regions of South Asia.</p>
        <h3 className="text-xl font-bold">Key UPSC Themes:</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Urban Planning:</strong> Grid system, drainage, citadel vs. lower town.</li>
          <li><strong>Economy:</strong> Agriculture, trade links with Mesopotamia, seals and weights.</li>
          <li><strong>Society:</strong> Social stratification, religious practices (Mother Goddess, Pashupati seal).</li>
          <li><strong>Decline Theories:</strong> Climate change, tectonic shifts, Aryan invasion theory (debunked).</li>
        </ul>
      </div>
    </motion.div>
  );
}
