import { motion } from 'motion/react';
import { Sun, Leaf, Users, Zap } from 'lucide-react';

export default function Ecosystems() {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold">Ecosystems</h2>
      <p className="text-gray-600">An ecosystem is a community of living organisms in conjunction with the nonliving components of their environment.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-6 bg-green-50 rounded-xl border border-green-100"
        >
          <Sun className="text-green-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Energy Flow</h3>
          <p className="text-sm text-gray-600">Energy enters the ecosystem from the sun and flows through trophic levels.</p>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-6 bg-blue-50 rounded-xl border border-blue-100"
        >
          <Leaf className="text-blue-600 mb-4" size={32} />
          <h3 className="font-bold text-lg">Nutrient Cycling</h3>
          <p className="text-sm text-gray-600">Essential nutrients like carbon, nitrogen, and water are recycled through the ecosystem.</p>
        </motion.div>
      </div>
    </div>
  );
}
