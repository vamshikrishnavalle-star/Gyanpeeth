import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface AIStudyPlannerProps {
  weakAreas: { topic: string; subject: string; mastery: number }[];
  streak: number;
  examStage: string;
}

export default function AIStudyPlanner({ weakAreas, streak, examStage }: AIStudyPlannerProps) {
  const [plan, setPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const generatePlan = async () => {
      setLoading(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        const prompt = `
          You are an AI study planner for a UPSC aspirant.
          User context:
          - Weak areas: ${JSON.stringify(weakAreas)}
          - Current streak: ${streak} days
          - Exam stage: ${examStage}

          Generate a concise, actionable daily study goal and topic priorities for today.
          Format the output as a JSON object with 'dailyGoal' (string) and 'priorities' (array of strings).
        `;

        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        setPlan(response.text);
      } catch (error) {
        console.error('Failed to generate study plan:', error);
      } finally {
        setLoading(false);
      }
    };

    generatePlan();
  }, [weakAreas, streak, examStage]);

  if (loading) {
    return (
      <div className="bg-[#1E3A6D] rounded-2xl p-8 text-white flex items-center justify-center h-64">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  if (!plan) return null;

  const { dailyGoal, priorities } = JSON.parse(plan);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1E3A6D] rounded-2xl p-8 text-white relative overflow-hidden"
    >
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="text-[#FFD700]" size={24} />
          <h2 className="text-sm font-medium text-[#E0E8F5] uppercase tracking-wider">AI Study Planner</h2>
        </div>
        <h3 className="text-2xl font-serif font-bold mb-4">{dailyGoal}</h3>
        <div className="mb-6">
          <p className="text-[#E0E8F5] mb-2 font-bold">Top Priorities:</p>
          <ul className="list-disc list-inside text-[#E0E8F5]">
            {priorities.map((priority: string, i: number) => (
              <li key={i}>{priority}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
        <BrainCircuit size={240} />
      </div>
    </motion.div>
  );
}
