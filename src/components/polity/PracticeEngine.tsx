import { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { BrainCircuit, Loader2, CheckCircle, XCircle, ChevronRight, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';

import { apiFetch } from '../../lib/apiClient';

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export default function PracticeEngine() {
  const [topic, setTopic] = useState('Fundamental Rights');
  const [difficulty, setDifficulty] = useState('Medium');
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanationLoading, setExplanationLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);

  const generateQuestion = async () => {
    setLoading(true);
    setQuestion(null);
    setSelectedOption(null);
    setIsCorrect(null);
    setExplanation(null);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
      if (!apiKey) {
        const res = await fetch('/api/questions?pyqOnly=true');
        const json = await res.json();
        const pool = Array.isArray(json.questions) ? json.questions : [];
        if (pool.length > 0) {
          const picked = pool[Math.floor(Math.random() * pool.length)];
          setQuestion({
            id: String(picked.id ?? Date.now()),
            text: `[UPSC ${picked.examYear || 'PYQ'} • ${picked.subject}] ${picked.questionText}`,
            options: picked.options,
            correctAnswer: picked.correctIndex,
            explanation: picked.explanation,
          });
        }
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a multiple-choice question for UPSC Civil Services Examination on Indian Polity.
Topic: ${topic}
Difficulty: ${difficulty}

Return ONLY a JSON object with this exact structure:
{
  "id": "unique-string-id",
  "text": "The question text",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0 // index of the correct option (0-3)
}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER }
            },
            required: ['id', 'text', 'options', 'correctAnswer']
          }
        }
      });

      if (response.text) {
        const qData = JSON.parse(response.text);
        setQuestion(qData);
      }
    } catch (error) {
      console.error('Error generating question:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (index: number) => {
    if (selectedOption !== null || !question) return;
    
    setSelectedOption(index);
    const correct = index === question.correctAnswer;
    setIsCorrect(correct);

    // Record attempt & show explanation
    apiFetch('/api/questions', {
      method: 'POST',
      body: JSON.stringify({ subject: 'Polity', topic, isCorrect: correct, durationMinutes: 3 }),
    }).catch(() => {});

    if (question.explanation) {
      setExplanation(question.explanation);
      return;
    }

    setExplanationLoading(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
      if (!apiKey) {
        setExplanation(
          correct
            ? 'Correct! Add `GEMINI_API_KEY` to generate expanded AI explanations.'
            : `Incorrect. The correct option is **${question.options[question.correctAnswer]}**.`
        );
        return;
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a detailed explanation for the following UPSC Polity question.
Question: ${question.text}
Options:
0: ${question.options[0]}
1: ${question.options[1]}
2: ${question.options[2]}
3: ${question.options[3]}

Correct Answer Index: ${question.correctAnswer}
User Selected Index: ${index}
User was ${correct ? 'correct' : 'incorrect'}.

Explain why the correct answer is right and why the other options are wrong. Be concise but informative. Format using Markdown.`,
      });

      if (response.text) {
        setExplanation(response.text);
      }
    } catch (error) {
      console.error('Error generating explanation:', error);
      setExplanation("Failed to load explanation.");
    } finally {
      setExplanationLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[#FAFAF7]">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
            <BrainCircuit className="text-[#2D8F6F]" />
            AI Practice Engine
          </h2>
          <p className="text-gray-500 mt-1">Adaptive UPSC Polity questions powered by Gemini 2.0 Flash.</p>
        </div>
        <button
          onClick={generateQuestion}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1F] text-white rounded-lg font-bold text-sm hover:bg-black transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
          Generate Question
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
        {!question && !loading && (
          <div className="flex flex-col items-center justify-center h-full text-center max-w-md">
            <div className="w-16 h-16 bg-[#2D8F6F]/10 text-[#2D8F6F] rounded-full flex items-center justify-center mb-4">
              <BrainCircuit size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Practice?</h3>
            <p className="text-gray-500 mb-6">Test your knowledge on Indian Polity with AI-generated questions tailored to UPSC standards.</p>
            
            <div className="flex gap-4 w-full mb-6">
              <select 
                value={topic} 
                onChange={e => setTopic(e.target.value)}
                className="flex-1 p-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-[#2D8F6F]/20 focus:border-[#2D8F6F] outline-none"
              >
                <option value="Fundamental Rights">Fundamental Rights</option>
                <option value="Parliament">Parliament</option>
                <option value="Judiciary">Judiciary</option>
                <option value="Panchayati Raj">Panchayati Raj</option>
                <option value="Constitutional Bodies">Constitutional Bodies</option>
              </select>
              <Link 
                to={`/syllabus/polity/${topic.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center"
              >
                View Syllabus
              </Link>
              <select 
                value={difficulty} 
                onChange={e => setDifficulty(e.target.value)}
                className="w-1/3 p-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-[#2D8F6F]/20 focus:border-[#2D8F6F] outline-none"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            
            <button
              onClick={generateQuestion}
              className="w-full py-3 bg-[#2D8F6F] text-white rounded-xl font-bold hover:bg-[#237057] transition-colors shadow-sm"
            >
              Start Session
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full">
            <Loader2 size={40} className="animate-spin text-[#2D8F6F] mb-4" />
            <p className="text-gray-500 font-medium">Generating question...</p>
          </div>
        )}

        {question && !loading && (
          <div className="w-full max-w-3xl flex flex-col gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Question ID: {question.id.substring(0, 8)}</span>
                <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-bold">{topic} • {difficulty}</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 leading-relaxed mb-6">
                {question.text}
              </h3>
              
              <div className="space-y-3">
                {question.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectAnswer = question.correctAnswer === idx;
                  
                  let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between ";
                  
                  if (selectedOption === null) {
                    btnClass += "border-gray-100 hover:border-[#2D8F6F]/50 hover:bg-[#2D8F6F]/5 cursor-pointer bg-white";
                  } else {
                    btnClass += "cursor-default ";
                    if (isCorrectAnswer) {
                      btnClass += "border-green-500 bg-green-50 text-green-900";
                    } else if (isSelected && !isCorrectAnswer) {
                      btnClass += "border-red-500 bg-red-50 text-red-900";
                    } else {
                      btnClass += "border-gray-100 bg-gray-50 text-gray-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={selectedOption !== null}
                      className={btnClass}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          selectedOption === null ? 'bg-gray-100 text-gray-500' : 
                          isCorrectAnswer ? 'bg-green-200 text-green-800' : 
                          (isSelected ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-400')
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="font-medium">{opt}</span>
                      </span>
                      
                      {selectedOption !== null && isCorrectAnswer && <CheckCircle size={20} className="text-green-600" />}
                      {selectedOption !== null && isSelected && !isCorrectAnswer && <XCircle size={20} className="text-red-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedOption !== null && (
              <div className={`rounded-2xl border p-6 transition-all duration-500 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-center gap-3 mb-4">
                  {isCorrect ? (
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <CheckCircle size={24} />
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                      <XCircle size={24} />
                    </div>
                  )}
                  <div>
                    <h4 className={`text-lg font-bold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                      {isCorrect ? 'Correct!' : 'Incorrect'}
                    </h4>
                    <p className={`text-sm ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                      {isCorrect ? 'Great job. Keep it up!' : 'Review the explanation below.'}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-black/5">
                  <h5 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <BrainCircuit size={18} className="text-[#2D8F6F]" />
                    AI Explanation
                  </h5>
                  {explanationLoading ? (
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Loader2 size={14} className="animate-spin" /> Generating explanation...
                    </div>
                  ) : (
                    <div className="prose prose-sm max-w-none text-gray-700">
                      <ReactMarkdown>{explanation || ''}</ReactMarkdown>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={generateQuestion}
                    className="flex items-center gap-2 px-6 py-2.5 bg-[#1A1A1F] text-white rounded-xl font-bold text-sm hover:bg-black transition-colors"
                  >
                    Next Question <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
