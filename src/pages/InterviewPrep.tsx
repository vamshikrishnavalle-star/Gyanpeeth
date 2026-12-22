import { useState } from 'react';
import { ArrowLeft, BrainCircuit, FileText, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';

export default function InterviewPrep() {
  const [daf, setDaf] = useState('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const analyzeDaf = async () => {
    setLoading(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
      if (!apiKey) {
        setQuestions(['GEMINI_API_KEY is not configured. Please add it to your environment variables.']);
        return;
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this DAF and generate 5 mock interview questions: ${daf}`,
      });
      setQuestions(response.text?.split('\n') || []);
    } catch (error) {
      console.error('Error generating questions:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] p-6">
      <header className="flex items-center gap-4 mb-8">
        <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-serif font-bold text-[#1A1A1F]">AI Interview Preparation</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <FileText className="text-[#C45D30]" />
            DAF Analysis
          </h2>
          <textarea
            value={daf}
            onChange={(e) => setDaf(e.target.value)}
            className="w-full h-64 p-4 border border-gray-200 rounded-xl mb-4 focus:ring-2 focus:ring-[#C45D30] outline-none"
            placeholder="Paste your DAF details here..."
          />
          <button
            onClick={analyzeDaf}
            disabled={loading}
            className="w-full bg-[#1E3A6D] text-white py-3 rounded-xl font-bold hover:bg-[#152a4e] transition-colors flex items-center justify-center gap-2"
          >
            {loading ? 'Analyzing...' : <><Send size={18} /> Generate Questions</>}
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <BrainCircuit className="text-[#2D8F6F]" />
            Mock Interview Questions
          </h2>
          <div className="space-y-4">
            {questions.length === 0 && <p className="text-gray-500">Questions will appear here after analysis.</p>}
            {questions.map((q, i) => (
              <div key={i} className="p-4 bg-[#FAFAF7] rounded-xl border border-gray-100 text-sm text-[#1A1A1F]">
                {q}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
