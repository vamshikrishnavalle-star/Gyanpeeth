import { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { doc, getDoc } from 'firebase/firestore';
import { LanguageProvider } from './contexts/LanguageContext';
import ConsentBanner from './components/ConsentBanner';

const Login = lazy(() => import('./pages/Login'));
const Onboarding = lazy(() => import('./pages/Onboarding'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const VisualEngine = lazy(() => import('./pages/VisualEngine'));
const ContentGraph = lazy(() => import('./pages/ContentGraph'));
const DiagnosticQuiz = lazy(() => import('./pages/DiagnosticQuiz'));
const Progress = lazy(() => import('./pages/Progress'));
const MainsLab = lazy(() => import('./pages/MainsLab'));
const CurrentAffairs = lazy(() => import('./pages/CurrentAffairs'));
const MockTests = lazy(() => import('./pages/MockTests'));
const Community = lazy(() => import('./pages/Community'));
const InterviewPrep = lazy(() => import('./pages/InterviewPrep'));
const UserSettings = lazy(() => import('./pages/UserSettings'));
const SubjectSyllabus = lazy(() => import('./pages/SubjectSyllabus'));
const TopicDetail = lazy(() => import('./pages/TopicDetail'));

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
          // Check if user exists in Firestore
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (!userDoc.exists()) {
            setNeedsOnboarding(true);
          } else {
            setNeedsOnboarding(false);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`);
        }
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
            <Route path="/syllabus/:subject" element={user && !needsOnboarding ? <SubjectSyllabus /> : <Navigate to="/" />} />
            <Route path="/syllabus/:subject/:topicName" element={user && !needsOnboarding ? <TopicDetail /> : <Navigate to="/" />} />
          </Routes>
        </Suspense>
        <ConsentBanner />
      </BrowserRouter>
    </LanguageProvider>
  );
}
