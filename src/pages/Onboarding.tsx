import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useUserStore } from '../stores/userStore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

const STAGES = [
  { id: 'beginner', label: 'Absolute Beginner', desc: 'Starting from scratch' },
  { id: '6-12months', label: 'Studying 6-12 months', desc: 'Building foundation' },
  { id: 'prelims-cleared', label: 'Prelims Cleared', desc: 'Focusing on Mains' },
  { id: 'mains-appeared', label: 'Mains Appeared', desc: 'Refining answers' },
  { id: 're-attempter', label: 'Re-attempter', desc: 'Improving score' }
];

const LANGUAGES = [
  { id: 'english', label: 'English', desc: 'Primary medium' },
  { id: 'hindi', label: 'Hindi (हिंदी)', desc: 'Primary medium' },
  { id: 'bilingual', label: 'Bilingual', desc: 'Both languages' }
];

const GOALS = [2, 4, 6];

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const { examStage, language, dailyGoalHours, setExamStage, setLanguage, setDailyGoalHours } = useUserStore();

  const handleComplete = async () => {
    if (!auth.currentUser) return;
    
    try {
      // Save to Firestore
      await setDoc(doc(db, 'users', auth.currentUser.uid), {
        email: auth.currentUser.email,
        name: auth.currentUser.displayName || 'User',
        examStage,
        language,
        dailyGoalHours,
        createdAt: new Date().toISOString(),
        streakCount: 0,
        subscriptionTier: 'free'
      });

      onComplete();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${auth.currentUser.uid}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold text-[#1A1A1F]">Welcome to Gyanpeeth</h2>
            <div className="text-sm font-medium text-[#8A8A95]">Step {step} of 3</div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-medium mb-4">What is your current preparation stage?</h3>
                <div className="grid gap-3">
                  {STAGES.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setExamStage(s.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        examStage === s.id 
                          ? 'border-[#C45D30] bg-[#FCEADE]' 
                          : 'border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="font-medium text-[#1A1A1F]">{s.label}</div>
                      <div className="text-sm text-[#5A5A65]">{s.desc}</div>
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full mt-6 py-3 bg-[#1A1A1F] text-white rounded-xl font-medium hover:bg-black transition-colors"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-medium mb-4">Preferred Language</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {LANGUAGES.map(l => (
                      <button
                        key={l.id}
                        onClick={() => setLanguage(l.id as any)}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          language === l.id 
                            ? 'border-[#1B7A4E] bg-[#E0F5EC]' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="font-medium text-[#1A1A1F]">{l.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Daily Study Goal</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {GOALS.map(g => (
                      <button
                        key={g}
                        onClick={() => setDailyGoalHours(g)}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          dailyGoalHours === g 
                            ? 'border-[#1E3A6D] bg-[#E0E8F5]' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="font-medium text-[#1A1A1F]">{g}+ Hours</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 bg-gray-100 text-[#1A1A1F] rounded-xl font-medium hover:bg-gray-200 transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 bg-[#1A1A1F] text-white rounded-xl font-medium hover:bg-black transition-colors"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 bg-[#FCEADE] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-[#C45D30]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2">You're all set!</h3>
                <p className="text-[#5A5A65] mb-8">We've personalized your knowledge graph and study plan.</p>
                
                <button 
                  onClick={handleComplete}
                  className="w-full py-3 bg-[#C45D30] text-white rounded-xl font-medium hover:bg-[#A34B25] transition-colors"
                >
                  Enter Gyanpeeth
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
