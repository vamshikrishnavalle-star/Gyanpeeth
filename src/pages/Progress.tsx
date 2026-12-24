import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, BrainCircuit, Flame, Trophy, Target, 
  TrendingUp, AlertCircle, Calendar, BookOpen, Activity 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, ComposedChart
} from 'recharts';

// Mock Data
const TREND_DATA = [
  { date: 'Mon', score: 65, target: 70 },
  { date: 'Tue', score: 68, target: 70 },
  { date: 'Wed', score: 72, target: 75 },
  { date: 'Thu', score: 70, target: 75 },
  { date: 'Fri', score: 78, target: 80 },
  { date: 'Sat', score: 82, target: 80 },
  { date: 'Sun', score: 85, target: 85 },
];

const WEAK_AREAS = [
  { topic: 'Directive Principles', subject: 'Polity', mastery: 35 },
  { topic: 'Ocean Currents', subject: 'Geography', mastery: 42 },
  { topic: 'Monetary Policy', subject: 'Economy', mastery: 45 },
  { topic: 'Vedic Period', subject: 'History', mastery: 48 },
  { topic: 'Climate Change', subject: 'Environment', mastery: 50 },
];

const REVISION_QUEUE = [
  { id: 1, topic: 'Fundamental Rights', subject: 'Polity', due: 'Today', priority: 'High', type: 'SM-2 Review' },
  { id: 2, topic: 'Indus Valley', subject: 'History', due: 'Today', priority: 'Medium', type: 'Spaced Repetition' },
  { id: 3, topic: 'Inflation', subject: 'Economy', due: 'Tomorrow', priority: 'Low', type: 'Concept Check' },
];

import { SYLLABUS_DATA } from '../lib/syllabus';
import { apiFetch } from '../lib/apiClient';

const BADGES = [
  { id: 'streak-7', name: '7-Day Streak', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50', earned: true },
  { id: 'streak-30', name: '30-Day Streak', icon: Flame, color: 'text-gray-400', bg: 'bg-gray-100', earned: false },
  { id: 'streak-100', name: '100-Day Streak', icon: Flame, color: 'text-gray-400', bg: 'bg-gray-100', earned: false },
  { id: 'master-polity', name: 'Polity Master', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50', earned: true },
  { id: 'quiz-whiz', name: 'Quiz Whiz', icon: BrainCircuit, color: 'text-purple-500', bg: 'bg-purple-50', earned: true },
];

export default function Progress() {
  const [trendData, setTrendData] = useState(TREND_DATA);
  const [weakAreas, setWeakAreas] = useState(WEAK_AREAS);
  const [revisionQueue, setRevisionQueue] = useState(REVISION_QUEUE);
  const [analyticsSource, setAnalyticsSource] = useState<'loading' | 'postgres' | 'fallback'>('loading');
  const [cacheHit, setCacheHit] = useState(false);
  const [loggingSession, setLoggingSession] = useState(false);

  const loadAnalytics = async () => {
    try {
      const res = await apiFetch('/api/analytics');
      if (!res.ok) {
        setAnalyticsSource('fallback');
        return;
      }
      const data = await res.json();
      setAnalyticsSource(data.source === 'postgres' ? 'postgres' : 'fallback');
      setCacheHit(Boolean(data.cacheHit));
      if (Array.isArray(data.trend) && data.trend.length > 0) setTrendData(data.trend);
      if (Array.isArray(data.weakAreas) && data.weakAreas.length > 0) setWeakAreas(data.weakAreas);
      if (Array.isArray(data.revisionQueue) && data.revisionQueue.length > 0) setRevisionQueue(data.revisionQueue);
    } catch (err) {
      console.error('Analytics fetch failed:', err);
      setAnalyticsSource('fallback');
    }
  };

  useEffect(() => {
    loadAnalytics();
    fetch('/api/knowledge-graph/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weakAreas: WEAK_AREAS })
    }).catch(() => {});
  }, []);

  const handleQuickLogSession = async () => {
    setLoggingSession(true);
    try {
      await apiFetch('/api/analytics', {
        method: 'POST',
        body: JSON.stringify({
          subject: 'Polity',
          topic: 'Fundamental Rights',
          durationMinutes: 15,
          score: 82,
          totalQuestions: 10,
        }),
      });
      await loadAnalytics();
    } finally {
      setLoggingSession(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900 shrink-0">
            <ArrowLeft size={20} />
          </Link>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-[#1A1A1F] flex items-center gap-2 truncate">
              <Activity className="text-[#2D8F6F] shrink-0" size={22} />
              <span className="truncate">Knowledge Graph & Progress</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 truncate">Track your mastery and optimize your revision</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 whitespace-nowrap">
            {cacheHit ? 'Upstash Redis Hit' : analyticsSource === 'postgres' ? 'Postgres Live' : 'Demo Baseline'}
          </span>
          <button
            onClick={handleQuickLogSession}
            disabled={loggingSession}
            className="px-3.5 py-2 bg-[#1A1A1F] text-white rounded-full text-xs font-bold hover:bg-black transition-colors disabled:opacity-50 whitespace-nowrap"
          >
            {loggingSession ? 'Logging...' : '+ Log 15m Session'}
          </button>
          <div className="flex items-center gap-1.5 bg-orange-50 text-orange-600 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-xs sm:text-sm border border-orange-100 whitespace-nowrap">
            <Flame size={16} className="fill-current" />
            <span>12 Day Streak</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Top Row: Stats & Badges */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Overall Mastery */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Overall Mastery</h2>
                  <div className="text-4xl font-serif font-bold text-gray-900 mt-1">68%</div>
                </div>
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                  <Target size={24} />
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2">
                <div className="bg-[#2D8F6F] h-2.5 rounded-full" style={{ width: '68%' }}></div>
              </div>
              <p className="text-sm text-gray-500">+5% from last week. You're on track for Prelims!</p>
            </motion.div>

            {/* Milestone Badges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 lg:col-span-2"
            >
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Milestone Badges</h2>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {BADGES.map(badge => (
                  <div key={badge.id} className={`flex flex-col items-center gap-2 min-w-[100px] p-3 rounded-xl border ${badge.earned ? 'border-gray-100 bg-white' : 'border-dashed border-gray-200 bg-gray-50 opacity-60'}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${badge.bg}`}>
                      <badge.icon size={24} className={badge.color} />
                    </div>
                    <span className="text-xs font-bold text-center text-gray-700">{badge.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Middle Row: Trend & Weak Areas */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Performance Trend */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 lg:col-span-2"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="text-blue-500" size={20} />
                  Performance Trend
                </h2>
                <select className="text-sm border-gray-200 rounded-lg text-gray-600 bg-gray-50 px-3 py-1.5 outline-none">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="h-64 w-full min-h-[256px] overflow-hidden">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <ComposedChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2D8F6F" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2D8F6F" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{ stroke: '#9CA3AF', strokeWidth: 1, strokeDasharray: '3 3' }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#2D8F6F" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                    <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Weak Areas Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col"
            >
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-6">
                <AlertCircle className="text-red-500" size={20} />
                Weak Areas (Bottom 5)
              </h2>
              <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                {weakAreas.map((area, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-800">{area.topic}</span>
                      <span className="text-xs font-bold text-red-600">{area.mastery}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{area.subject}</span>
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: `${area.mastery}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2.5 bg-red-50 text-red-700 rounded-xl font-bold text-sm hover:bg-red-100 transition-colors">
                Generate Remedial Quiz
              </button>
            </motion.div>

          </div>

          {/* Bottom Row: Heatmap & Revision Queue */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Syllabus Heatmap */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 lg:col-span-2"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <BookOpen className="text-indigo-500" size={20} />
                    Syllabus Heatmap
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">Topic-wise mastery visualization across subjects</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                  <span>Low</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-red-100"></div>
                    <div className="w-3 h-3 rounded-sm bg-yellow-100"></div>
                    <div className="w-3 h-3 rounded-sm bg-green-200"></div>
                    <div className="w-3 h-3 rounded-sm bg-green-500"></div>
                  </div>
                  <span>High</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {SYLLABUS_DATA.map((row, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium text-gray-700">{row.subject}</div>
                    <div className="flex-1 flex gap-1.5">
                      {row.topics.map((topic, i) => {
                        let bgColor = 'bg-gray-100';
                        if (topic.mastery >= 80) bgColor = 'bg-green-500';
                        else if (topic.mastery >= 60) bgColor = 'bg-green-300';
                        else if (topic.mastery >= 40) bgColor = 'bg-yellow-300';
                        else bgColor = 'bg-red-300';
                        
                        return (
                          <div 
                            key={i} 
                            className={`flex-1 h-8 rounded-md ${bgColor} transition-all hover:scale-110 hover:shadow-md cursor-pointer`}
                            title={`${row.subject} - ${topic.name}: ${topic.mastery}% Mastery`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SM-2 Revision Queue */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="text-orange-500" size={20} />
                  Revision Queue
                </h2>
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-md">SM-2 Algorithm</span>
              </div>
              
              <div className="flex-1 space-y-3 overflow-y-auto pr-2">
                {revisionQueue.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-orange-200 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{item.topic}</span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        item.due === 'Today' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {item.due}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{item.subject}</span>
                      <span className="flex items-center gap-1">
                        <BrainCircuit size={12} />
                        {item.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2.5 bg-[#1A1A1F] text-white rounded-xl font-bold text-sm hover:bg-black transition-colors">
                Start Revision Session
              </button>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  );
}
