import { motion } from 'motion/react';
import { Zap, Lightbulb, Radio, Atom } from 'lucide-react';

export default function Physics() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Physics (UPSC Syllabus)</h2>
      <p className="text-gray-600">Core concepts in Physics relevant for UPSC, focusing on applications and fundamental principles.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-purple-50 rounded-xl border border-purple-100">
          <Zap className="text-purple-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Mechanics & Energy</h3>
          <p className="text-sm text-gray-600">Laws of motion, work, energy, and power. Applications in daily life and industrial machinery.</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-yellow-50 rounded-xl border border-yellow-100">
          <Lightbulb className="text-yellow-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Optics</h3>
          <p className="text-sm text-gray-600">Reflection, refraction, lenses, and optical instruments like microscopes and telescopes.</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-blue-50 rounded-xl border border-blue-100">
          <Radio className="text-blue-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Electromagnetism</h3>
          <p className="text-sm text-gray-600">Electric circuits, magnetism, and electromagnetic waves, crucial for modern communication.</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-red-50 rounded-xl border border-red-100">
          <Atom className="text-red-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Modern Physics</h3>
          <p className="text-sm text-gray-600">Atomic structure, radioactivity, and nuclear energy basics.</p>
        </motion.div>
      </div>
    </div>
  );
}
