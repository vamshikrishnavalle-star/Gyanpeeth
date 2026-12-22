import { useEffect, useState, lazy, Suspense, type ComponentType } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';
import { LanguageProvider } from './contexts/LanguageContext';
import ConsentBanner from './components/ConsentBanner';

function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (err) {
      const hasReloaded = sessionStorage.getItem('gyanpeeth_chunk_reload');
      if (!hasReloaded) {
        sessionStorage.setItem('gyanpeeth_chunk_reload', '1');
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      sessionStorage.removeItem('gyanpeeth_chunk_reload');
      throw err;
    }
  });
}

const Login = lazyWithRetry(() => import('./pages/Login'));
const Onboarding = lazyWithRetry(() => import('./pages/Onboarding'));
const Dashboard = lazyWithRetry(() => import('./pages/Dashboard'));
const VisualEngine = lazyWithRetry(() => import('./pages/VisualEngine'));
const ContentGraph = lazyWithRetry(() => import('./pages/ContentGraph'));
const DiagnosticQuiz = lazyWithRetry(() => import('./pages/DiagnosticQuiz'));
const Progress = lazyWithRetry(() => import('./pages/Progress'));
const MainsLab = lazyWithRetry(() => import('./pages/MainsLab'));
const CurrentAffairs = lazyWithRetry(() => import('./pages/CurrentAffairs'));
const MockTests = lazyWithRetry(() => import('./pages/MockTests'));
const Community = lazyWithRetry(() => import('./pages/Community'));
const InterviewPrep = lazyWithRetry(() => import('./pages/InterviewPrep'));
const UserSettings = lazyWithRetry(() => import('./pages/UserSettings'));
const SubjectSyllabus = lazyWithRetry(() => import('./pages/SubjectSyllabus'));
const TopicDetail = lazyWithRetry(() => import('./pages/TopicDetail'));

export default function App() {
  console.log('App component rendering');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          setNeedsOnboarding(!userDoc.exists());
        } catch (error) {
          console.error('Failed to check user profile:', error);
          setNeedsOnboarding(false);
        }
      } else {
        setNeedsOnboarding(false);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#FAFAF7]">Loading...</div>;
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#FAFAF7]">Loading...</div>}>
          <Routes>
            <Route path="/" element={
              user ? (needsOnboarding ? <Navigate to="/onboarding" /> : <Navigate to="/dashboard" />) : <Navigate to="/login" />
            } />
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/onboarding" element={user && needsOnboarding ? <Onboarding onComplete={() => setNeedsOnboarding(false)} /> : <Navigate to="/" />} />
            <Route path="/dashboard" element={user && !needsOnboarding ? <Dashboard /> : <Navigate to="/" />} />
            <Route path="/visual-engine" element={user && !needsOnboarding ? <VisualEngine /> : <Navigate to="/" />} />
            <Route path="/content-graph" element={user && !needsOnboarding ? <ContentGraph /> : <Navigate to="/" />} />
            <Route path="/diagnostic" element={user && !needsOnboarding ? <DiagnosticQuiz /> : <Navigate to="/" />} />
            <Route path="/progress" element={user && !needsOnboarding ? <Progress /> : <Navigate to="/" />} />
            <Route path="/mains-lab" element={user && !needsOnboarding ? <MainsLab /> : <Navigate to="/" />} />
            <Route path="/current-affairs" element={user && !needsOnboarding ? <CurrentAffairs /> : <Navigate to="/" />} />
            <Route path="/mock-tests" element={user && !needsOnboarding ? <MockTests /> : <Navigate to="/" />} />
            <Route path="/community" element={user && !needsOnboarding ? <Community /> : <Navigate to="/" />} />
            <Route path="/interview-prep" element={user && !needsOnboarding ? <InterviewPrep /> : <Navigate to="/" />} />
            <Route path="/settings" element={user && !needsOnboarding ? <UserSettings /> : <Navigate to="/" />} />
            <Route path="/syllabus" element={user && !needsOnboarding ? <SubjectSyllabus /> : <Navigate to="/" />} />
            <Route path="/syllabus/:subject" element={user && !needsOnboarding ? <SubjectSyllabus /> : <Navigate to="/" />} />
            <Route path="/syllabus/:subject/:topicName" element={user && !needsOnboarding ? <TopicDetail /> : <Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
        <ConsentBanner />
      </BrowserRouter>
    </LanguageProvider>
  );
}
