import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, CheckCircle2, ChevronRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QUESTIONS = [
  { id: 1, subject: 'Polity', topic: 'Fundamental Rights', text: 'Which article guarantees equality before the law?', options: ['Article 14', 'Article 19', 'Article 21', 'Article 32'], correct: 0 },
  { id: 2, subject: 'History', topic: 'Modern India', text: 'Who founded the Indian National Congress?', options: ['A.O. Hume', 'W.C. Bonnerjee', 'Mahatma Gandhi', 'Annie Besant'], correct: 0 },
  { id: 3, subject: 'Geography', topic: 'Physical Geography', text: 'Which is the highest peak in the Western Ghats?', options: ['Anaimudi', 'Doda Betta', 'Guru Shikhar', 'Mahendragiri'], correct: 0 },
  { id: 4, subject: 'Economy', topic: 'Macroeconomics', text: 'What does CRR stand for?', options: ['Cash Reserve Ratio', 'Current Rate of Return', 'Credit Reserve Ratio', 'Capital Return Rate'], correct: 0 },
  { id: 5, subject: 'Environment', topic: 'Biodiversity', text: 'Which national park is famous for the one-horned rhinoceros?', options: ['Kaziranga', 'Jim Corbett', 'Kanha', 'Gir'], correct: 0 },
  // Adding a few more to simulate the 20 questions
  { id: 6, subject: 'Polity', topic: 'Parliament', text: 'What is the maximum strength of the Lok Sabha?', options: ['552', '545', '500', '250'], correct: 0 },
  { id: 7, subject: 'History', topic: 'Ancient India', text: 'The Indus Valley Civilization was known for?', options: ['Town Planning', 'Iron Implements', 'Horse Chariots', 'Coinage'], correct: 0 },
  { id: 8, subject: 'Science', topic: 'Space', text: 'What is the name of India\'s first solar mission?', options: ['Aditya-L1', 'Chandrayaan-3', 'Mangalyaan', 'Gaganyaan'], correct: 0 },
];

export default function DiagnosticQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex });
    
    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestion(prev => prev + 1), 300);
    } else {
      setTimeout(() => setIsComplete(true), 300);
    }
  };

  const finishQuiz = () => {
    // Here we would normally save the results to Firestore and initialize the Knowledge Graph
    navigate('/progress');
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-sm border border-gray-100"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Diagnostic Complete!</h2>
          <p className="text-gray-500 mb-8">
            We've analyzed your responses and initialized your personalized Knowledge Graph. Your study plan has been calibrated.
          </p>
          <button 
            onClick={finishQuiz}
            className="w-full py-4 bg-[#1A1A1F] text-white rounded-xl font-bold hover:bg-black transition-colors flex items-center justify-center gap-2"
          >
            View My Progress <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    );
  }

  const question = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col">
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrainCircuit className="text-[#C45D30]" size={24} />
          <h1 className="text-xl font-serif font-bold text-[#1A1A1F]">Diagnostic Quiz</h1>
        </div>
        <div className="text-sm font-bold text-gray-400">
          Question {currentQuestion + 1} of {QUESTIONS.length}
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full mb-12 overflow-hidden">
            <motion.div 
              className="h-full bg-[#C45D30]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {question.subject}
              </span>
              <span className="text-sm font-medium text-gray-400">{question.topic}</span>
            </div>
            
            <h2 className="text-2xl font-medium text-gray-900 mb-8 leading-relaxed">
              {question.text}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${
                    answers[currentQuestion] === idx 
                      ? 'border-[#C45D30] bg-[#C45D30]/5 text-[#C45D30]' 
                      : 'border-gray-100 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion] === idx ? 'border-[#C45D30]' : 'border-gray-300 group-hover:border-gray-400'
                  }`}>
                    {answers[currentQuestion] === idx && <div className="w-3 h-3 bg-[#C45D30] rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
