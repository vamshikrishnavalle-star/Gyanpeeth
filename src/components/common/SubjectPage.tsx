import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  CheckCircle2,
  XCircle,
  BookOpen,
  Lightbulb,
  Scale,
  RotateCw,
  HelpCircle,
  Bookmark,
  ArrowRight,
  Layers,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export interface MiniQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface RichSubTopic {
  title: string;
  badge?: string;
  details: string;
  keyPoints?: string[];
  landmarkCasesOrExamples?: string[];
  examTip?: string;
}

export interface SubjectPageProps {
  title: string;
  subtitle?: string;
  paper?: string;
  accent?: string;
  syllabusPath?: string;
  subTopics: Record<string, RichSubTopic>;
  flashcards?: Flashcard[];
  quiz?: MiniQuiz[];
}

export default function SubjectPage({
  title,
  subtitle,
  paper = 'GS',
  accent = '#C45D30',
  syllabusPath = '/syllabus',
  subTopics,
  flashcards = [],
  quiz = [],
}: SubjectPageProps) {
  const keys = Object.keys(subTopics);
  const [activeSub, setActiveSub] = useState<string>(keys[0] ?? '');
  const [activeMode, setActiveMode] = useState<'learn' | 'flashcards' | 'quiz'>('learn');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [speaking, setSpeaking] = useState(false);
  const [bookmarked, setBookmarked] = useState<boolean>(() => {
    try {
      const list = JSON.parse(localStorage.getItem('gyanpeeth_cg_bookmarks') || '[]');
      return Array.isArray(list) && list.includes(title);
    } catch {
      return false;
    }
  });

  const currentKey = subTopics[activeSub] ? activeSub : keys[0];
  const currentTopic = currentKey ? subTopics[currentKey] : undefined;

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentKey]);

  const toggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !currentTopic) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = `${currentTopic.title}. ${currentTopic.details}. ${(currentTopic.keyPoints || []).join('. ')}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.98;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  const toggleBookmark = () => {
    setBookmarked((prev) => {
      const next = !prev;
      try {
        const list: string[] = JSON.parse(localStorage.getItem('gyanpeeth_cg_bookmarks') || '[]');
        const updated = next ? Array.from(new Set([...list, title])) : list.filter((x) => x !== title);
        localStorage.setItem('gyanpeeth_cg_bookmarks', JSON.stringify(updated));
      } catch {}
      return next;
    });
  };

  const score = quiz.reduce(
    (acc, q, idx) => (selectedAnswers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Rich Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-gray-100">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
              style={{ backgroundColor: accent }}
            >
              {paper}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {keys.length} Sub-Topics
            </span>
            {quiz.length > 0 && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                {quiz.length} Quick Quiz Qs
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1F]">{title}</h2>
          {subtitle && <p className="text-sm sm:text-base text-gray-600 mt-1.5 max-w-2xl leading-relaxed">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {typeof window !== 'undefined' && 'speechSynthesis' in window && (
            <button
              onClick={toggleSpeak}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                speaking
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
              title="Listen to active topic summary"
            >
              {speaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {speaking ? 'Stop Audio' : 'Listen'}
            </button>
          )}
          <button
            onClick={toggleBookmark}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              bookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Bookmark size={14} className={bookmarked ? 'fill-current' : ''} />
            {bookmarked ? 'Saved' : 'Bookmark'}
          </button>
          <Link
            to={syllabusPath}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            Full Syllabus <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Mode Switcher Tabs: Learn / Flashcards / Quick Quiz */}
      <div className="flex flex-wrap gap-2 bg-gray-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveMode('learn')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            activeMode === 'learn' ? 'bg-white text-[#1A1A1F] shadow-xs' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <BookOpen size={15} /> Deep Dive
        </button>
        {flashcards.length > 0 && (
          <button
            onClick={() => {
              setActiveMode('flashcards');
              setFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeMode === 'flashcards' ? 'bg-white text-[#1A1A1F] shadow-xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Layers size={15} /> Active Recall ({flashcards.length})
          </button>
        )}
        {quiz.length > 0 && (
          <button
            onClick={() => setActiveMode('quiz')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeMode === 'quiz' ? 'bg-white text-[#1A1A1F] shadow-xs' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <HelpCircle size={15} /> Quick Check ({quiz.length})
          </button>
        )}
      </div>

      {/* LEARN MODE */}
      {activeMode === 'learn' && (
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-[34%] space-y-2">
            {Object.entries(subTopics).map(([key, topic]) => {
              const isActive = currentKey === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveSub(key)}
                  className={`w-full flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'bg-[#FAFAF7] shadow-xs'
                      : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                  style={isActive ? { borderColor: accent, color: accent } : {}}
                >
                  <div className="min-w-0">
                    <div className={`font-bold text-sm sm:text-base truncate ${isActive ? '' : 'text-[#1A1A1F]'}`}>
                      {topic.title}
                    </div>
                    {topic.badge && (
                      <div className="text-xs text-gray-500 mt-0.5 truncate">{topic.badge}</div>
                    )}
                  </div>
                  <ChevronRight size={18} className="shrink-0" />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentKey}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.18 }}
              className="flex-1 p-6 bg-white rounded-2xl border border-gray-200 shadow-xs space-y-5"
            >
              <div>
                {currentTopic?.badge && (
                  <span
                    className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-md mb-2"
                    style={{ backgroundColor: `${accent}18`, color: accent }}
                  >
                    {currentTopic.badge}
                  </span>
                )}
                <h3 className="text-2xl font-serif font-bold text-[#1A1A1F]">{currentTopic?.title}</h3>
                <p className="text-base text-gray-700 leading-relaxed mt-2.5">{currentTopic?.details}</p>
              </div>

              {currentTopic?.keyPoints && currentTopic.keyPoints.length > 0 && (
                <div className="bg-[#FAFAF7] rounded-xl p-4 border border-gray-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                    Key Provisions & Concepts
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-800 leading-relaxed">
                    {currentTopic.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-bold mt-0.5" style={{ color: accent }}>•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentTopic?.landmarkCasesOrExamples && currentTopic.landmarkCasesOrExamples.length > 0 && (
                <div className="bg-blue-50/70 rounded-xl p-4 border border-blue-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 mb-2">
                    <Scale size={14} /> Landmark Cases / Key Examples
                  </h4>
                  <ul className="space-y-1.5 text-sm text-blue-950">
                    {currentTopic.landmarkCasesOrExamples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-bold">→</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentTopic?.examTip && (
                <div className="bg-amber-50/80 rounded-xl p-4 border border-amber-200/70">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5 mb-1">
                    <Lightbulb size={14} /> UPSC Prelims & Mains Tip
                  </h4>
                  <p className="text-sm text-amber-950 leading-relaxed">{currentTopic.examTip}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* FLASHCARDS / ACTIVE RECALL MODE */}
      {activeMode === 'flashcards' && flashcards.length > 0 && (
        <div className="max-w-2xl mx-auto space-y-5 py-2">
          <div className="flex items-center justify-between text-sm text-gray-500 font-medium">
            <span>
              Card {cardIndex + 1} of {flashcards.length}
            </span>
            <span>Click card to flip</span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[240px] rounded-2xl p-8 border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all shadow-sm select-none"
            style={{
              backgroundColor: flipped ? '#FAFAF7' : '#FFFFFF',
              borderColor: flipped ? accent : '#E5E7EB',
            }}
          >
            <span
              className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-4"
              style={{ backgroundColor: `${accent}18`, color: accent }}
            >
              {flipped ? 'Answer' : 'Question'}
            </span>
            <p className="text-lg sm:text-xl font-serif font-semibold text-[#1A1A1F] leading-relaxed">
              {flipped ? flashcards[cardIndex].back : flashcards[cardIndex].front}
            </p>
            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400">
              <RotateCw size={13} /> Tap to {flipped ? 'see question' : 'reveal answer'}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + flashcards.length) % flashcards.length);
              }}
              className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              ← Previous
            </button>
            <button
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % flashcards.length);
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90"
              style={{ backgroundColor: accent }}
            >
              Next Card →
            </button>
          </div>
        </div>
      )}

      {/* QUICK CHECK QUIZ MODE */}
      {activeMode === 'quiz' && quiz.length > 0 && (
        <div className="space-y-5">
          {Object.keys(selectedAnswers).length === quiz.length && (
            <div className="p-4 rounded-xl bg-[#E0F5EC] border border-[#1B7A4E]/20 flex items-center justify-between">
              <span className="text-sm font-bold text-[#1B7A4E]">
                Quiz Complete! Score: {score} / {quiz.length}
              </span>
              <button
                onClick={() => setSelectedAnswers({})}
                className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white text-[#1B7A4E] border border-[#1B7A4E]/25"
              >
                Retry Quiz
              </button>
            </div>
          )}

          {quiz.map((q, qIdx) => {
            const chosen = selectedAnswers[qIdx];
            const answered = chosen !== undefined;
            return (
              <div key={qIdx} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
                <p className="text-base font-semibold text-[#1A1A1F] mb-3.5">
                  Q{qIdx + 1}. {q.question}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = optIdx === q.correctIndex;
                    const isChosen = chosen === optIdx;
                    let cls = 'bg-[#FAFAF7] border-gray-200 hover:border-gray-400 text-gray-800';
                    if (answered) {
                      if (isCorrect) cls = 'bg-green-50 border-green-500 text-green-900 font-semibold';
                      else if (isChosen) cls = 'bg-red-50 border-red-400 text-red-900';
                    }
                    return (
                      <button
                        key={optIdx}
                        disabled={answered}
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                        className={`p-3 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && isCorrect && <CheckCircle2 size={16} className="text-green-600 shrink-0" />}
                        {answered && isChosen && !isCorrect && <XCircle size={16} className="text-red-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className="mt-3.5 p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-sm text-blue-950 leading-relaxed">
                    <span className="font-bold">Explanation: </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
