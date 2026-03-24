import { motion } from 'motion/react';
import { BrainCircuit, Wifi, ShieldCheck, Cpu } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const aiGrowthData = [
  { year: '2022', value: 10 },
  { year: '2023', value: 25 },
  { year: '2024', value: 45 },
  { year: '2025', value: 70 },
  { year: '2026', value: 95 },
];

export default function Technology() {
  const techTopics = [
    {
      title: 'AI & Robotics',
      icon: BrainCircuit,
      color: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      details: 'Focus on Generative AI, LLMs, and India’s AI Mission. Key UPSC themes: Ethical AI, job displacement, AI in governance, and robotics in healthcare/agriculture.',
      chart: (
        <div className="h-32 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={aiGrowthData}>
              <XAxis dataKey="year" hide />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="value" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )
    },
    {
      title: 'Communication (5G, IoT)',
      icon: Wifi,
      color: 'bg-teal-50',
      textColor: 'text-teal-600',
      details: '5G: Low latency, high bandwidth, network slicing. IoT: Smart cities, industrial automation, and connectivity challenges. Key UPSC themes: Digital divide, infrastructure security.'
    },
    {
      title: 'Cybersecurity',
      icon: ShieldCheck,
      color: 'bg-red-50',
      textColor: 'text-red-600',
      details: 'Focus on the Digital Personal Data Protection (DPDP) Act, critical infrastructure protection, encryption, and cyber-warfare. Key UPSC themes: Data sovereignty, privacy rights.'
    },
    {
      title: 'Advanced Computing',
      icon: Cpu,
      color: 'bg-yellow-50',
      textColor: 'text-yellow-600',
      details: 'Quantum computing, edge computing, and cloud infrastructure. Key UPSC themes: National Quantum Mission, technological self-reliance.'
    }
  ];

  return (
    <div className="p-8 space-y-8">
      <h2 className="text-3xl font-bold">Technology (UPSC 2026)</h2>
      <p className="text-gray-600">Emerging technologies and their strategic impact on society, economy, and governance.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techTopics.map((topic, index) => (
          <motion.div 
            key={index}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            className={`p-6 ${topic.color} rounded-xl border border-gray-100 cursor-pointer`}
          >
            <topic.icon className={`${topic.textColor} mb-4`} size={32} />
            <h3 className="font-bold text-xl mb-2">{topic.title}</h3>
            <p className="text-sm text-gray-700">{topic.details}</p>
            {topic.chart}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
