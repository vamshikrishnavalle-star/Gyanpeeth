import { useState } from 'react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, BookOpen, Clock, LogOut, Map as MapIcon, BrainCircuit, Languages, PenTool, Newspaper, ShieldAlert, Users, Calendar, History, Target, ChevronRight, TrendingUp, Award, LayoutDashboard, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { SubjectTimeBreakdown, PerformanceInsights, StudyActivityHeatmap } from '../components/Analytics';

export default function Dashboard() {
  const { t, toggleLanguage, language } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut(auth);
  };

  const navLinks = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/syllabus", icon: BookOpen, label: "Full Syllabus" },
    { to: "/visual-engine", icon: MapIcon, label: "Visual Engine" },
    { to: "/content-graph", icon: BrainCircuit, label: "Content Graph" },
    { to: "/mains-lab", icon: PenTool, label: "Mains Lab" },
    { to: "/current-affairs", icon: Newspaper, label: "Daily Brief" },
    { to: "/mock-tests", icon: ShieldAlert, label: "Mock Tests" },
    { to: "/community", icon: Users, label: "Community" },
    { to: "/interview-prep", icon: Target, label: "Interview Prep" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="px-6 py-5 flex items-center gap-3 border-b border-gray-200">
          <div className="w-10 h-10 bg-gradient-to-br from-[#C45D30] to-[#E27A4D] rounded-xl flex items-center justify-center text-white shadow-md">
            <BookOpen size={22} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">Gyanpeeth</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.to;
            return (
              <Link 
                key={i} 
                to={link.to} 
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive ? 'bg-[#1E3A6D] text-white shadow-md' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
              >
                <link.icon size={20} className={isActive ? 'text-white' : 'text-gray-400'} />
                {link.label}
              </Link>
            )
          })}
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="fixed inset-y-0 left-0 w-72 max-w-[82vw] bg-white z-50 flex flex-col shadow-2xl lg:hidden"
            >
              <div className="px-5 py-4 flex items-center justify-between border-b border-gray-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#C45D30] to-[#E27A4D] rounded-xl flex items-center justify-center text-white shadow-md">
                    <BookOpen size={20} />
                  </div>
                  <h2 className="text-xl font-serif font-bold text-gray-900">Gyanpeeth</h2>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                  aria-label="Close navigation menu"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.to;
                  return (
                    <Link
                      key={i}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                        isActive ? 'bg-[#1E3A6D] text-white shadow-md' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <link.icon size={20} className={isActive ? 'text-white' : 'text-gray-400'} />
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-sm lg:justify-end">
          {/* Mobile Menu + Logo */}
          <div className="flex items-center gap-2 sm:gap-3 lg:hidden min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#C45D30] to-[#E27A4D] rounded-xl flex items-center justify-center text-white shadow-md shrink-0">
              <BookOpen size={18} />
            </div>
            <h1 className="text-lg sm:text-2xl font-serif font-bold text-gray-900 tracking-tight truncate">Gyanpeeth</h1>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs sm:text-sm font-medium transition-all"
              aria-label="Toggle language"
            >
              <Languages size={17} className="text-gray-500" />
              <span className="hidden sm:inline">{language === 'en' ? 'English' : language === 'hi' ? 'हिंदी' : language === 'te' ? 'తెలుగు' : language === 'ta' ? 'தமிழ்' : 'Bilingual'}</span>
            </button>
            <Link to="/progress" className="flex items-center gap-1 sm:gap-2 bg-orange-50 border border-orange-100 text-orange-600 px-2.5 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm hover:bg-orange-100 transition-colors shadow-sm whitespace-nowrap">
              <Flame size={16} className="fill-current" />
              <span>12<span className="hidden sm:inline"> {t('streak')}</span></span>
            </Link>
            <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
            <Link to="/settings" className="flex items-center gap-2 px-1 sm:px-2 py-1 rounded-full hover:bg-gray-50 transition-colors group">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-r from-gray-700 to-gray-900 flex items-center justify-center text-xs sm:text-sm font-bold text-white shadow-sm group-hover:shadow transition-all">
                {auth.currentUser?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="hidden sm:inline font-medium text-gray-700 group-hover:text-gray-900">Profile</span>
            </Link>
            <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors" aria-label="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto pb-12">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Beta Launch Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-4 sm:p-5 mb-8 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-gray-900/10 border border-gray-700"
        >
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-sm">
              <Award size={24} className="text-orange-400" />
            </div>
            <div>
              <h4 className="font-bold text-base">Welcome to Gyanpeeth Beta!</h4>
              <p className="text-sm text-gray-300 mt-0.5">You are one of our first 500 aspirants. Help us improve by sharing your feedback.</p>
            </div>
          </div>
          <button className="px-5 py-2.5 bg-white text-gray-900 text-sm font-bold rounded-xl hover:bg-gray-50 transition-colors whitespace-nowrap shadow-sm">
            Share Feedback
          </button>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-8 space-y-8">
            
            {/* Greeting & Quick Stats */}
            <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-end">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back! 👋</h2>
                <p className="text-gray-500 mt-2 text-base">Here's your study progress for today.</p>
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <div className="bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 flex-1 md:flex-none">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Study Time</p>
                    <p className="text-xl font-black text-gray-900 leading-none">4h 20m</p>
                  </div>
                </div>
                <div className="bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 flex-1 md:flex-none">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <Target size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Quizzes</p>
                    <p className="text-xl font-black text-gray-900 leading-none">12</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Study Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#1E3A6D] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-xl shadow-blue-900/10"
            >
              <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -right-10 -top-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
                <div className="absolute right-20 bottom-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 mb-6">
                  <Target size={16} className="text-orange-300" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{t('todaysFocus')}</span>
                </div>
                
                <h3 className="text-3xl sm:text-4xl font-serif font-bold mb-4 leading-tight">{t('polity')}: Directive Principles</h3>
                <p className="text-blue-100 mb-8 max-w-lg text-lg leading-relaxed">Your accuracy in Part IV of the Constitution dropped slightly. Let's review the socialist principles today to strengthen your core concepts.</p>
                
                <div className="flex flex-wrap gap-4">
                  <Link to="/content-graph" className="bg-white text-[#1E3A6D] px-6 py-3.5 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-sm">
                    <BookOpen size={20} />
                    {t('polityPractice')}
                  </Link>
                  <Link to="/visual-engine" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-white/20 transition-colors flex items-center gap-2">
                    <MapIcon size={20} />
                    {t('visualEngine')}
                  </Link>
                </div>
              </div>
              {/* Decorative background element */}
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 pointer-events-none">
                <BookOpen size={300} />
              </div>
            </motion.div>

            {/* Subject Progress */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="text-orange-600" size={22} />
                  {t('syllabusProgress')}
                </h3>
                <Link to="/diagnostic" className="text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 bg-orange-50 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                  <BrainCircuit size={15} />
                  {t('retakeDiagnostic')}
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {[
                  { name: t('history'), color: '#C45D30', bg: '#FCEADE', progress: 45 },
                  { name: t('geography'), color: '#1B7A4E', bg: '#E0F5EC', progress: 62 },
                  { name: t('polity'), color: '#1E3A6D', bg: '#E0E8F5', progress: 78 },
                  { name: t('economy'), color: '#C68B1E', bg: '#FFF5DC', progress: 30, highYield: true },
                  { name: t('environment'), color: '#2D8F6F', bg: '#E0F7EF', progress: 15 },
                  { name: t('scienceTech'), color: '#6B4FA0', bg: '#F0E8FF', progress: 5 },
                ].map((subject, i) => (
                  <motion.div 
                    key={subject.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link 
                      to={subject.name.toLowerCase() === 'economy' ? '/syllabus/economy' : `/syllabus/${subject.name.toLowerCase().replace(' & ', '-')}`}
                      className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer relative group"
                    >
                      {subject.highYield && (
                        <span className="absolute top-3 right-3 bg-orange-100 text-orange-700 text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-md">High Yield</span>
                      )}
                      <div className="flex items-center gap-4">
                        <div className="relative w-14 h-14 flex-shrink-0">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke={subject.bg}
                              strokeWidth="3"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke={subject.color}
                              strokeWidth="3"
                              strokeDasharray={`${subject.progress}, 100`}
                              strokeLinecap="round"
                              className="transition-all duration-1000 ease-out"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold" style={{ color: subject.color }}>
                            {subject.progress}%
                          </div>
                        </div>
                        <div className="font-bold text-gray-900 text-base group-hover:text-orange-600 transition-colors">{subject.name}</div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Growth Tools */}
            <section>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-5">Growth Tools</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {[
                  { to: "/mains-lab", icon: PenTool, title: "Mains Lab", desc: "AI Answer Evaluation", color: "text-orange-600", bg: "bg-orange-50", hoverBg: "group-hover:bg-orange-600" },
                  { to: "/current-affairs", icon: Newspaper, title: "Daily Brief", desc: "Current Affairs & PDF", color: "text-blue-700", bg: "bg-blue-50", hoverBg: "group-hover:bg-blue-700" },
                  { to: "/mock-tests", icon: ShieldAlert, title: "Mock Tests", desc: "Prelims & Mains Series", color: "text-emerald-600", bg: "bg-emerald-50", hoverBg: "group-hover:bg-emerald-600" },
                  { to: "/community", icon: Users, title: "Community", desc: "Doubts & Study Groups", color: "text-purple-600", bg: "bg-purple-50", hoverBg: "group-hover:bg-purple-600" },
                  { to: "/interview-prep", icon: BrainCircuit, title: "Interview Prep", desc: "AI DAF Analysis", color: "text-teal-600", bg: "bg-teal-50", hoverBg: "group-hover:bg-teal-600" },
                ].map((tool, i) => (
                  <Link key={i} to={tool.to} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md hover:-translate-y-1 transition-all group">
                    <div className={`w-12 h-12 ${tool.bg} ${tool.color} rounded-xl flex items-center justify-center ${tool.hoverBg} group-hover:text-white transition-colors`}>
                      <tool.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1 group-hover:text-gray-700">{tool.title}</h4>
                      <p className="text-xs text-gray-500 font-medium">{tool.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Analytics */}
            <section>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Analytics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SubjectTimeBreakdown />
                <PerformanceInsights />
                <div className="md:col-span-2">
                  <StudyActivityHeatmap />
                </div>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Daily Goal */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-10"></div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Daily Goal</h3>
                <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg transition-colors">Edit</button>
              </div>
              <div className="flex items-center gap-5">
                <div className="relative w-16 h-16 flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#E0F5EC" strokeWidth="4" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#1B7A4E" strokeWidth="4" strokeDasharray="75, 100" strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-black text-emerald-700">
                    75%
                  </div>
                </div>
                <div>
                  <p className="text-base font-bold text-gray-900 mb-1">Study 4 hours</p>
                  <p className="text-sm text-gray-500 font-medium">3 hours completed</p>
                </div>
              </div>
            </motion.div>

            {/* Current Affairs Brief */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Newspaper size={20} className="text-blue-600" />
                  {t('dailyBrief')}
                </h3>
                <span className="text-xs font-black bg-red-50 text-red-600 px-2.5 py-1 rounded-md uppercase tracking-wider">{t('today')}</span>
              </div>
              <div className="space-y-5">
                {[
                  { title: 'RBI maintains status quo on repo rate at 6.5%', tag: t('economy'), color: 'text-orange-600', bg: 'bg-orange-50' },
                  { title: 'New Ramsar sites added in Tamil Nadu', tag: t('environment'), color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { title: 'Supreme Court ruling on Article 370', tag: t('polity'), color: 'text-blue-600', bg: 'bg-blue-50' }
                ].map((news, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className={`inline-block text-[10px] font-black uppercase tracking-wider ${news.color} ${news.bg} px-2 py-0.5 rounded mb-2`}>{news.tag}</div>
                    <h4 className="text-sm font-bold text-gray-800 group-hover:text-blue-600 leading-snug transition-colors">{news.title}</h4>
                    {i < 2 && <div className="h-px bg-gray-100 mt-5"></div>}
                  </div>
                ))}
              </div>
              <Link to="/current-affairs" className="w-full mt-6 py-3 text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors flex items-center justify-center gap-2">
                {t('readFullBrief')}
                <ChevronRight size={16} />
              </Link>
            </motion.div>

            {/* Revision Queue */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-orange-500" />
                  <h3 className="text-lg font-bold text-gray-900">{t('upForRevision')}</h3>
                </div>
                <Link to="/progress" className="text-xs font-bold text-orange-600 hover:text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md transition-colors">{t('viewAll')}</Link>
              </div>
              <div className="space-y-3">
                {[
                  { topic: 'Fundamental Rights', due: t('dueToday'), urgent: true },
                  { topic: 'Ocean Currents', due: t('dueToday'), urgent: true },
                  { topic: 'Bhakti Movement', due: t('tomorrow'), urgent: false }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100/50">
                    <span className="font-bold text-sm text-gray-800">{item.topic}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${item.urgent ? 'bg-red-50 text-red-600' : 'bg-gray-200 text-gray-600'}`}>{item.due}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Milestones */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-2 mb-5">
                <Calendar size={20} className="text-purple-500" />
                <h3 className="text-lg font-bold text-gray-900">Upcoming Milestones</h3>
              </div>
              <div className="space-y-3">
                {[
                  { event: 'Prelims 2026', date: 'May 24', days: '60 days left' },
                  { event: 'Mains 2026', date: 'Sept 18', days: '178 days left' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-purple-50/50 rounded-xl border border-purple-100/50">
                    <div>
                      <span className="block font-bold text-sm text-gray-900 mb-0.5">{item.event}</span>
                      <span className="block text-xs font-medium text-gray-500">{item.date}</span>
                    </div>
                    <span className="text-xs font-black text-purple-700 bg-purple-100 px-2.5 py-1 rounded-lg">{item.days}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Optional Subjects */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-2 mb-5">
                <BookOpen size={20} className="text-teal-500" />
                <h3 className="text-lg font-bold text-gray-900">Optional Subjects</h3>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'Geography', icon: MapIcon, topics: 'Physical, Human, Indian', color: 'text-teal-600', bg: 'bg-teal-50' },
                  { name: 'Public Admin', icon: BookOpen, topics: 'Theories, Indian Admin', color: 'text-indigo-600', bg: 'bg-indigo-50' },
                ].map((subject, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer">
                    <div className={`w-10 h-10 ${subject.bg} ${subject.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <subject.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">{subject.name}</h4>
                      <p className="text-xs text-gray-500 font-medium leading-relaxed">{subject.topics}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
          </div>
        </main>
      </div>
    </div>
  );
}
