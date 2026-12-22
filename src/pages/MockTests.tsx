import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle, Clock, FileText, Play, ShieldAlert, Trophy, Sparkles, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SYLLABUS_DATA } from '../lib/syllabus';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { apiFetch } from '../lib/apiClient';

interface PyqQuestion {
  id?: number;
  subject: string;
  topic: string;
  paper: string;
  examYear?: number;
  questionText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: string;
}

export default function MockTests() {
  const [activeTab, setActiveTab] = useState<'prelims' | 'pyqs' | 'csat' | 'mains'>('prelims');
  const [recommendations, setRecommendations] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [pyqs, setPyqs] = useState<PyqQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    generateRecommendations();
    fetch('/api/questions?pyqOnly=true')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.questions)) setPyqs(data.questions);
      })
      .catch((err) => console.warn('Failed to fetch PYQs:', err));
  }, []);

  const handleSelectPyqOption = async (qIdx: number, optIdx: number, q: PyqQuestion) => {
    if (selectedAnswers[qIdx] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    const isCorrect = optIdx === q.correctIndex;
    try {
      await apiFetch('/api/questions', {
        method: 'POST',
        body: JSON.stringify({
          subject: q.subject,
          topic: q.topic,
          isCorrect,
          durationMinutes: 3,
        }),
      });
    } catch (err) {
      console.warn('Could not record PYQ attempt:', err);
    }
  };

  const generateRecommendations = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '' });
      
      // Extract weak areas (mastery < 50)
      const weakAreas: string[] = [];
      SYLLABUS_DATA.forEach(subject => {
        subject.topics.forEach(topic => {
          if (topic.mastery < 50) {
            weakAreas.push(`${topic.name} (${subject.subject})`);
          }
        });
      });

      const prompt = `Based on the user's weak areas in UPSC preparation: ${weakAreas.join(', ')}. 
      Recommend 2-3 specific types of mock tests or sectional tests they should focus on. 
      Keep the response concise, encouraging, and format it as a short paragraph or bullet points.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setRecommendations(response.text || 'Focus on your weak areas by taking sectional tests.');
    } catch (error) {
      console.error('Error generating recommendations:', error);
      setRecommendations('Unable to generate recommendations at this time. Please try again later.');
    } finally {
      setIsGenerating(false);
    }
  };

  const tests = {
    prelims: [
      { id: 1, title: 'Full Length Test 1 - GS Paper I', duration: '120 mins', questions: 100, difficulty: 'Hard', status: 'completed', score: '112/200' },
      { id: 2, title: 'Sectional: Modern History & Art/Culture', duration: '60 mins', questions: 50, difficulty: 'Medium', status: 'available' },
      { id: 3, title: 'Sectional: Indian Polity & Governance', duration: '60 mins', questions: 50, difficulty: 'Hard', status: 'available' },
    ],
    history: [
      { id: 8, title: 'Ancient India: Comprehensive Test', duration: '60 mins', questions: 40, difficulty: 'Medium', status: 'available' },
      { id: 9, title: 'Medieval India: Comprehensive Test', duration: '60 mins', questions: 40, difficulty: 'Medium', status: 'available' },
      { id: 10, title: 'Modern India: Comprehensive Test', duration: '90 mins', questions: 60, difficulty: 'Hard', status: 'available' },
    ],
    csat: [
      { id: 4, title: 'Full Length Test 1 - CSAT Paper II', duration: '120 mins', questions: 80, difficulty: 'Medium', status: 'available' },
      { id: 5, title: 'Sectional: Reading Comprehension', duration: '45 mins', questions: 30, difficulty: 'Hard', status: 'available' },
    ],
    mains: [
      { id: 6, title: 'GS Paper I - Full Length', duration: '180 mins', questions: 20, difficulty: 'Hard', status: 'available' },
      { id: 7, title: 'GS Paper II - Sectional (Polity)', duration: '90 mins', questions: 10, difficulty: 'Medium', status: 'available' },
    ]
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-12">
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft size={20} className="text-gray-600" />
            </Link>
            <h1 className="text-xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2">
              <ShieldAlert size={20} className="text-[#C45D30]" />
              Mock Test Engine
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#E0E8F5] text-[#1E3A6D] rounded-xl flex items-center justify-center">
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Average Score</p>
              <h3 className="text-2xl font-bold text-[#1A1A1F]">108<span className="text-sm text-gray-400 font-normal">/200</span></h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FCEADE] text-[#C45D30] rounded-xl flex items-center justify-center">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Tests Attempted</p>
              <h3 className="text-2xl font-bold text-[#1A1A1F]">14</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#E0F5EC] text-[#1B7A4E] rounded-xl flex items-center justify-center">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Time Spent</p>
              <h3 className="text-2xl font-bold text-[#1A1A1F]">28<span className="text-sm text-gray-400 font-normal">hrs</span></h3>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-gradient-to-br from-[#1A1A1F] to-[#2D2D35] p-6 rounded-2xl shadow-lg mb-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[#E0E8F5]">
                <Sparkles size={20} className="text-[#C45D30]" />
                <h3 className="font-serif font-bold text-lg">AI Test Recommendations</h3>
              </div>
              <button 
                onClick={generateRecommendations}
                disabled={isGenerating}
                className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
                title="Refresh Recommendations"
              >
                <RefreshCw size={16} className={isGenerating ? 'animate-spin' : ''} />
              </button>
            </div>
            
            {isGenerating ? (
              <div className="flex items-center gap-3 text-gray-300 py-4">
                <div className="w-4 h-4 border-2 border-[#C45D30] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm">Analyzing your weak areas and generating recommendations...</p>
              </div>
            ) : (
              <div className="text-gray-200 text-sm leading-relaxed prose prose-invert max-w-none">
                {recommendations ? (
                  <div className="markdown-body">
                    <Markdown>{recommendations}</Markdown>
                  </div>
                ) : (
                  <p>Complete more topics to get personalized test recommendations.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-8 overflow-x-auto">
          {['prelims', 'pyqs', 'csat', 'mains'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-white text-[#1A1A1F] shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab === 'prelims' ? 'GS Paper I (Prelims)' : tab === 'pyqs' ? 'UPSC PYQ Bank (Live)' : tab === 'csat' ? 'CSAT Paper II' : 'GS Mains'}
            </button>
          ))}
        </div>

        {/* Test List or Live PYQ Bank */}
        {activeTab === 'pyqs' ? (
          <div className="space-y-6">
            {pyqs.map((q, qIdx) => {
              const chosen = selectedAnswers[qIdx];
              const answered = chosen !== undefined;
              return (
                <div key={q.id ?? qIdx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex flex-wrap items-center gap-2 mb-3 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded bg-[#FCEADE] text-[#C45D30]">{q.subject}</span>
                    {q.examYear && <span className="px-2.5 py-1 rounded bg-gray-100 text-gray-700">UPSC {q.examYear}</span>}
                    <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700">{q.paper}</span>
                  </div>
                  <p className="text-base font-semibold text-[#1A1A1F] mb-4">{q.questionText}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isChosen = chosen === optIdx;
                      let cls = 'bg-gray-50 border-gray-200 hover:border-gray-400 text-gray-800';
                      if (answered) {
                        if (isCorrect) cls = 'bg-green-50 border-green-500 text-green-800 font-semibold';
                        else if (isChosen) cls = 'bg-red-50 border-red-500 text-red-800';
                      }
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectPyqOption(qIdx, optIdx, q)}
                          disabled={answered}
                          className={`p-3 rounded-xl border text-left text-sm transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="mt-4 p-4 rounded-xl bg-[#FAFAF7] border border-gray-200 text-xs text-gray-700 leading-relaxed">
                      <span className="font-bold text-[#1A1A1F]">Explanation: </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
        <div className="space-y-4">
          {tests[activeTab].map((test, index) => (
            <motion.div 
              key={test.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  test.status === 'completed' ? 'bg-[#E0F5EC] text-[#1B7A4E]' : 'bg-[#FAFAF7] text-gray-400 border border-gray-200'
                }`}>
                  {test.status === 'completed' ? <CheckCircle size={24} /> : <FileText size={24} />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A1F] mb-1">{test.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-gray-500">
                    <span className="flex items-center gap-1"><Clock size={14} /> {test.duration}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{test.questions} Questions</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      test.difficulty === 'Hard' ? 'bg-[#FDE8E8] text-[#D63E3E]' : 'bg-[#FFF5DC] text-[#C68B1E]'
                    }`}>
                      {test.difficulty}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full sm:w-auto flex items-center justify-end gap-4 mt-4 sm:mt-0">
                {test.status === 'completed' ? (
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Score</p>
                      <p className="text-lg font-bold text-[#1B7A4E]">{test.score}</p>
                    </div>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                      Review
                    </button>
                  </div>
                ) : (
                  <button className="w-full sm:w-auto px-6 py-2 bg-[#1A1A1F] text-white text-sm font-medium rounded-lg hover:bg-black transition-colors flex items-center justify-center gap-2">
                    <Play size={16} className="fill-current" />
                    Start Test
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        )}

      </main>
    </div>
  );
}
