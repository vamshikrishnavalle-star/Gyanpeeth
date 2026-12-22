import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, PenTool, Send, CheckCircle, Loader2, Upload, Image as ImageIcon, AlertCircle, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';

export default function MainsLab() {
  const [question, setQuestion] = useState('Discuss the role of the Election Commission of India in ensuring free and fair elections. What are the recent challenges it faces? (250 words)');
  const [answer, setAnswer] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImageError(null);
    
    if (file) {
      if (!file.type.startsWith('image/')) {
        setImageError('Please upload a valid image file (JPEG, PNG, etc.).');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEvaluate = async () => {
    if (!answer.trim() && !image) return;
    if (!question.trim()) {
      alert('Please enter a question to evaluate against.');
      return;
    }
    
    setIsEvaluating(true);
    try {
      const contents: any[] = [{ text: `
        You are an expert UPSC Mains evaluator. Evaluate the following answer to the given question.
        Provide a JSON response with the following structure:
        {
          "score": number (out of 15),
          "dimensions": {
            "content": {"score": number (out of 3), "feedback": "string"},
            "structure": {"score": number (out of 3), "feedback": "string"},
            "presentation": {"score": number (out of 3), "feedback": "string"},
            "language": {"score": number (out of 3), "feedback": "string"},
            "innovation": {"score": number (out of 3), "feedback": "string"}
          },
          "overallFeedback": "string",
          "modelAnswer": "string"
        }
        
        Question: ${question}
        Answer: ${answer}
      ` }];

      if (image) {
        contents.push({
          inlineData: {
            mimeType: "image/jpeg",
            data: image.split(',')[1],
          },
        });
      }

      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
      if (!apiKey) {
        alert('GEMINI_API_KEY is not configured.');
        return;
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const result = JSON.parse(response.text || '{}');
      setEvaluation(result);
    } catch (error) {
      console.error('Evaluation failed:', error);
      alert('Failed to evaluate answer. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const sampleQuestions = [
    "Discuss the role of the Election Commission of India in ensuring free and fair elections. What are the recent challenges it faces? (250 words)",
    "Analyze the significance of the Directive Principles of State Policy in the Indian Constitution. (150 words)",
    "Examine the challenges faced by the Indian economy in achieving sustainable growth. (250 words)",
    "Discuss the impact of climate change on India's agricultural sector and suggest mitigation strategies. (250 words)",
    "Evaluate the effectiveness of the Panchayati Raj Institutions in promoting decentralized governance in India. (150 words)"
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-12">
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft size={20} className="text-gray-600" />
            </Link>
            <h1 className="text-xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2">
              <PenTool size={20} className="text-[#C45D30]" />
              Mains Answer Writing Lab
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Writing Area */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Question</h2>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Enter the UPSC Mains question here..."
                className="w-full resize-none outline-none text-lg font-medium text-[#1A1A1F] leading-relaxed bg-transparent"
                rows={3}
              />
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[500px]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Your Answer</h2>
                <span className="text-xs font-medium text-gray-400">{answer.split(/\s+/).filter(w => w.length > 0).length} words</span>
              </div>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here..."
                className="flex-1 w-full resize-none outline-none text-gray-700 leading-relaxed mb-4"
              />
              
              <div className="flex flex-col gap-2 mb-4">
                <div className="flex items-center gap-4">
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#C45D30]"
                  >
                    <Upload size={18} /> Upload Photo
                  </button>
                  {image && <span className="text-xs text-green-600 flex items-center gap-1"><ImageIcon size={14} /> Photo uploaded</span>}
                </div>
                {imageError && (
                  <div className="flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle size={14} />
                    <span>{imageError}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={handleEvaluate}
                  disabled={isEvaluating || (!answer.trim() && !image)}
                  className="flex items-center gap-2 bg-[#1A1A1F] text-white px-6 py-3 rounded-xl font-medium hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEvaluating ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  {isEvaluating ? 'Evaluating...' : 'Submit for Evaluation'}
                </button>
              </div>
            </div>
          </div>

          {/* Evaluation Area */}
          <div>
            {evaluation ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Overall Score</h2>
                  <div className="text-5xl font-serif font-bold text-[#C45D30]">
                    {evaluation.score}<span className="text-2xl text-gray-400">/15</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">5-Dimension Analysis</h2>
                  <div className="space-y-4">
                    {Object.entries(evaluation.dimensions).map(([key, data]: [string, any]) => (
                      <div key={key} className="border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium capitalize text-[#1A1A1F]">{key}</span>
                          <span className="text-sm font-bold text-[#C45D30]">{data.score}/3</span>
                        </div>
                        <p className="text-sm text-gray-600">{data.feedback}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FCEADE] p-6 rounded-2xl shadow-sm border border-[#FCEADE]">
                  <h2 className="text-sm font-bold text-[#C45D30] uppercase tracking-wider mb-2 flex items-center gap-2">
                    <CheckCircle size={16} />
                    Overall Feedback
                  </h2>
                  <p className="text-sm text-[#8A3A18] leading-relaxed">
                    {evaluation.overallFeedback}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 border-dashed">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <PenTool size={24} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Awaiting Submission</h3>
                <p className="text-sm text-gray-500 max-w-xs">
                  Write your answer or upload a photo, and submit it to receive a detailed 5-dimension evaluation powered by AI.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section: Sample Questions & Tips */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sample Questions Section */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-[#1A1A1F] mb-6">Sample Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sampleQuestions.map((q, i) => (
                <button 
                  key={i} 
                  onClick={() => {
                    setQuestion(q);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left p-5 rounded-xl border border-gray-100 hover:border-[#C45D30] hover:bg-[#FAFAF7] hover:shadow-sm transition-all group"
                >
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900 leading-relaxed">{q}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Answer Writing Tips */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-[#1A1A1F] mb-6 flex items-center gap-2">
              <Lightbulb size={22} className="text-[#C45D30]" />
              Writing Tips
            </h2>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C45D30] mt-2 flex-shrink-0" />
                <p className="text-sm text-gray-700 leading-relaxed"><strong className="font-semibold text-gray-900">Structure is Key:</strong> Always follow the Introduction, Body, and Conclusion (IBC) format.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C45D30] mt-2 flex-shrink-0" />
                <p className="text-sm text-gray-700 leading-relaxed"><strong className="font-semibold text-gray-900">Address All Parts:</strong> Break down the question and ensure every sub-part is answered proportionally.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C45D30] mt-2 flex-shrink-0" />
                <p className="text-sm text-gray-700 leading-relaxed"><strong className="font-semibold text-gray-900">Substantiate:</strong> Back your arguments with recent facts, reports, or Supreme Court judgments.</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C45D30] mt-2 flex-shrink-0" />
                <p className="text-sm text-gray-700 leading-relaxed"><strong className="font-semibold text-gray-900">Clarity & Presentation:</strong> Write in simple language. Use headings, bullet points, and diagrams where relevant.</p>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
