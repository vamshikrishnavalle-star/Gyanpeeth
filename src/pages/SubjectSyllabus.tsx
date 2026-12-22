import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  RefreshCw,
  Search,
  Database,
  X,
  Maximize2,
  Minimize2,
  Map as MapIcon,
  BrainCircuit,
  ExternalLink,
  Lightbulb,
  Target,
  BarChart3,
  Image as ImageIcon,
  Menu,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import {
  FULL_UPSC_SYLLABUS,
  slugifySubject,
  type FullSubject,
  type FullTopic,
} from '../data/upscFullSyllabus';
import TopicDiagram from '../components/syllabus/TopicDiagram';
import { apiFetch } from '../lib/apiClient';

function normalizeApiSubject(raw: any): FullSubject {
  const slug = raw.slug || slugifySubject(raw.name || '');
  const topics: FullTopic[] = (raw.topics || []).map((t: any) => ({
    title: t.title || t.name,
    overview: t.overview || t.details?.overview || '',
    detailedNotes: t.detailedNotes || t.detailed_notes || '',
    mastery: typeof t.mastery === 'number' ? t.mastery : 50,
    upscRelevance: t.upscRelevance || t.upsc_relevance || 'High',
    upscTrend: t.upscTrend || t.upsc_trend || '',
    subtopics: t.subtopics || t.details?.subTopics || [],
    keyFacts: t.keyFacts || t.key_facts || t.details?.keyConcepts || [],
    resources: t.resources || t.details?.resources || [],
    visuals: t.visuals || t.details?.visuals || '',
    images:
      Array.isArray(t.images) && t.images.length > 0
        ? t.images
        : t.visuals
        ? [{ url: t.visuals, caption: t.title || t.name }]
        : [],
    diagrams: Array.isArray(t.diagrams) ? t.diagrams : [],
    pyqFocus: Array.isArray(t.pyqFocus || t.pyq_focus) ? (t.pyqFocus || t.pyq_focus) : [],
    sourceUrl: t.sourceUrl || t.source_url || 'https://upsc.gov.in/',
  }));

  return {
    slug,
    name: raw.name || slug,
    paper: raw.paper || 'GS',
    examStage: raw.examStage || raw.exam_stage || 'Prelims & Mains',
    totalMarks: raw.totalMarks || raw.total_marks || '250 Marks',
    description: raw.description || '',
    weightage: raw.weightage || 'Core',
    color: raw.color || '#C45D30',
    topics,
  };
}

function ImageWithFallback({ url, caption, color }: { url: string; caption: string; color: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !url) {
    return (
      <div
        className="w-full h-44 rounded-xl flex flex-col items-center justify-center text-white p-6 text-center"
        style={{ background: `linear-gradient(135deg, ${color}, #1A1A1F)` }}
      >
        <ImageIcon size={28} className="opacity-80 mb-2" />
        <p className="text-xs font-medium opacity-90 max-w-md">{caption}</p>
      </div>
    );
  }

  return (
    <figure className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
      <img
        src={url}
        alt={caption}
        className="w-full h-52 object-cover"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
      <figcaption className="px-4 py-2.5 text-sm text-gray-700 bg-white border-t border-gray-100">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function SubjectSyllabus() {
  const { subject: subjectParam } = useParams<{ subject?: string }>();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState<FullSubject[]>(FULL_UPSC_SYLLABUS);
  const [dataSource, setDataSource] = useState<'local' | 'postgres'>('local');
  const [cacheHit, setCacheHit] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicTitle, setSelectedTopicTitle] = useState<string | null>(null);
  const [isHalfTabExpanded, setIsHalfTabExpanded] = useState(false);
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [masteredTopics, setMasteredTopics] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('gyanpeeth_mastered_topics');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const loadAllSyllabus = async () => {
    try {
      const res = await fetch('/api/syllabus?subject=all');
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json.subjects) && json.subjects.length > 0) {
        const normalized = json.subjects.map(normalizeApiSubject);
        // Merge with FULL_UPSC_SYLLABUS so every official subject stays visible
        const bySlug = new Map(FULL_UPSC_SYLLABUS.map((s) => [s.slug, s]));
        normalized.forEach((remoteSub: FullSubject) => {
          const existing = bySlug.get(remoteSub.slug);
          if (existing) {
            const topicMap = new Map(existing.topics.map((t) => [t.title.toLowerCase(), t]));
            remoteSub.topics.forEach((rt) => {
              if (rt.detailedNotes || rt.diagrams.length > 0 || !topicMap.has(rt.title.toLowerCase())) {
                topicMap.set(rt.title.toLowerCase(), rt);
              }
            });
            bySlug.set(remoteSub.slug, {
              ...existing,
              ...remoteSub,
              topics: Array.from(topicMap.values()),
            });
          } else {
            bySlug.set(remoteSub.slug, remoteSub);
          }
        });
        setSubjects(Array.from(bySlug.values()));
        setDataSource(json.source === 'postgres' ? 'postgres' : 'local');
        setCacheHit(Boolean(json.cacheHit));
      }
    } catch (err) {
      console.warn('Using local full syllabus dataset:', err);
    }
  };

  useEffect(() => {
    loadAllSyllabus();
  }, []);

  const activeSlug = useMemo(() => {
    if (!subjectParam) return subjects[0]?.slug || 'history';
    const normalizedParam = slugifySubject(decodeURIComponent(subjectParam));
    const match = subjects.find(
      (s) => s.slug === normalizedParam || slugifySubject(s.name) === normalizedParam
    );
    return match?.slug || subjects[0]?.slug || 'history';
  }, [subjectParam, subjects]);

  const activeSubject = useMemo(
    () => subjects.find((s) => s.slug === activeSlug) || subjects[0],
    [subjects, activeSlug]
  );

  // Reset selected topic when switching subjects
  useEffect(() => {
    setSelectedTopicTitle(null);
    setIsHalfTabExpanded(false);
  }, [activeSlug]);

  const activeTopic = useMemo(() => {
    if (!selectedTopicTitle || !activeSubject) return null;
    return activeSubject.topics.find((t) => t.title === selectedTopicTitle) || null;
  }, [selectedTopicTitle, activeSubject]);

  const filteredTopics = useMemo(() => {
    if (!activeSubject) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeSubject.topics;
    return activeSubject.topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.overview.toLowerCase().includes(q) ||
        t.detailedNotes.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.name.toLowerCase().includes(q)) ||
        t.keyFacts.some((f) => f.toLowerCase().includes(q))
    );
  }, [activeSubject, searchQuery]);

  const handleSelectSubject = (slug: string) => {
    setMobileRailOpen(false);
    navigate(`/syllabus/${slug}`);
  };

  const handleToggleMastered = (e: React.MouseEvent, key: string) => {
    e.stopPropagation();
    setMasteredTopics((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      try {
        localStorage.setItem('gyanpeeth_mastered_topics', JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const handleSyncToDatabase = async () => {
    setSyncing(true);
    setSyncStatus(null);
    try {
      const res = await apiFetch('/api/cron/daily-sync', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setSyncStatus(`Synced ${data.syllabusCount} full topics to PostgreSQL & refreshed Redis.`);
        await loadAllSyllabus();
      } else {
        setSyncStatus(data.error || 'Sign in or configure CRON_SECRET to trigger sync.');
      }
    } catch {
      setSyncStatus('Could not reach sync API — displaying complete syllabus data.');
    } finally {
      setSyncing(false);
    }
  };

  const stageGroups = useMemo(() => {
    const groups: Record<string, FullSubject[]> = {
      'Prelims & Mains': [],
      Mains: [],
      'Mains Optional': [],
    };
    subjects.forEach((s) => {
      const bucket = groups[s.examStage] ? s.examStage : 'Prelims & Mains';
      groups[bucket].push(s);
    });
    return groups;
  }, [subjects]);

  return (
    <div className="h-screen bg-[#FAFAF7] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setMobileRailOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            aria-label="Toggle subjects sidebar"
          >
            <Menu size={20} />
          </button>
          <Link
            to="/dashboard"
            className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 shrink-0"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <div className="h-5 w-px bg-gray-200 hidden sm:block" />
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen size={20} style={{ color: activeSubject.color }} className="shrink-0" />
            <h1 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1F] truncate">
              {activeSubject.name}
            </h1>
            <span
              className="hidden md:inline-block text-[11px] font-bold px-2 py-0.5 rounded-full text-white shrink-0"
              style={{ backgroundColor: activeSubject.color }}
            >
              {activeSubject.paper}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
            <Database size={12} className={dataSource === 'postgres' ? 'text-[#1B7A4E]' : 'text-gray-500'} />
            {cacheHit ? 'Redis Hit' : dataSource === 'postgres' ? 'PostgreSQL Live' : 'Complete Syllabus'}
          </span>
          <button
            onClick={handleSyncToDatabase}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1A1A1F] text-white rounded-xl text-xs font-bold hover:bg-black transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={syncing ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">{syncing ? 'Syncing DB...' : 'Sync Syllabus'}</span>
          </button>
        </div>
      </header>

      {syncStatus && (
        <div className="bg-[#E0F5EC] border-b border-[#1B7A4E]/20 px-6 py-2.5 text-sm font-medium text-[#1B7A4E] flex items-center justify-between shrink-0">
          <span>{syncStatus}</span>
          <button onClick={() => setSyncStatus(null)} className="text-[#1B7A4E]/70 hover:text-[#1B7A4E]">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Main 3-Pane Workspace: Left Subject Headlink Rail | Topic List | Right Half-Tab Preview */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Subject Headlink Sidebar */}
        <aside
          className={`${
            mobileRailOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-200 shrink-0 shadow-lg lg:shadow-none`}
        >
          <div className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between">
            <span className="text-sm font-bold uppercase tracking-wider text-gray-500">
              All UPSC Subjects ({subjects.length})
            </span>
            <button onClick={() => setMobileRailOpen(false)} className="lg:hidden text-gray-400">
              <X size={16} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-3 space-y-5">
            {Object.entries(stageGroups).map(([stage, list]) => {
              if (list.length === 0) return null;
              return (
                <div key={stage}>
                  <div className="px-2 mb-2 text-xs font-black uppercase tracking-wider text-gray-500">
                    {stage}
                  </div>
                  <div className="space-y-1">
                    {list.map((sub) => {
                      const isActive = sub.slug === activeSubject.slug;
                      return (
                        <button
                          key={sub.slug}
                          onClick={() => handleSelectSubject(sub.slug)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all ${
                            isActive
                              ? 'bg-gray-900 text-white shadow-sm'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: sub.color }}
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-bold truncate">{sub.name}</div>
                              <div className={`text-xs ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                                {sub.paper} • {sub.topics.length} topic{sub.topics.length === 1 ? '' : 's'}
                              </div>
                            </div>
                          </div>
                          {isActive && <ChevronRight size={14} className="shrink-0 opacity-80" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Backdrop for mobile sidebar */}
        {mobileRailOpen && (
          <div
            className="fixed inset-0 bg-black/25 z-20 lg:hidden"
            onClick={() => setMobileRailOpen(false)}
          />
        )}

        {/* Middle Column: Subject Header & Topic List (collapses left when half-tab opens) */}
        <section
          className={`${
            activeTopic && isHalfTabExpanded
              ? 'hidden'
              : activeTopic
              ? 'hidden md:flex md:w-[38%] xl:w-[36%]'
              : 'flex flex-1'
          } flex-col overflow-y-auto border-r border-gray-200 bg-[#FAFAF7] shrink-0`}
        >
          <div className={activeTopic ? 'p-4 space-y-4' : 'max-w-5xl mx-auto w-full p-6 space-y-6'}>
            {/* Subject Overview Card */}
            <div
              className="rounded-2xl p-5 text-white shadow-sm"
              style={{ background: `linear-gradient(135deg, ${activeSubject.color}, #1A1A1F)` }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20">
                  {activeSubject.paper}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15">
                  {activeSubject.totalMarks}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15">
                  {activeSubject.weightage}
                </span>
              </div>
              <h2 className={`${activeTopic ? 'text-xl' : 'text-2xl sm:text-3xl'} font-serif font-bold`}>
                {activeSubject.name}
              </h2>
              <p className="text-sm sm:text-base text-white/90 mt-2 leading-relaxed">
                {activeSubject.description}
              </p>
            </div>

            {/* Search bar */}
            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeSubject.name} topics, notes, articles...`}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C45D30]"
              />
            </div>

            {/* Topic Cards */}
            <div className={activeTopic ? 'space-y-2.5' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
              {filteredTopics.map((topic) => {
                const topicKey = `${activeSubject.slug}::${topic.title}`;
                const isMastered = masteredTopics.has(topicKey);
                const isSelected = activeTopic?.title === topic.title;
                return (
                  <div
                    key={topic.title}
                    onClick={() => setSelectedTopicTitle(topic.title)}
                    className={`bg-white rounded-2xl border overflow-hidden cursor-pointer transition-all hover:shadow-md ${
                      isSelected
                        ? 'border-gray-900 ring-2 ring-gray-900/10 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {!activeTopic && topic.visuals && (
                      <div className="h-32 w-full bg-gray-100 overflow-hidden">
                        <img
                          src={topic.visuals}
                          alt={topic.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <button
                            onClick={(e) => handleToggleMastered(e, topicKey)}
                            className={`mt-0.5 shrink-0 ${
                              isMastered ? 'text-[#1B7A4E]' : 'text-gray-300 hover:text-gray-500'
                            }`}
                            title={isMastered ? 'Mark incomplete' : 'Mark mastered'}
                          >
                            {isMastered ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                          </button>
                          <div className="min-w-0">
                            <h3
                              className={`text-base font-bold leading-snug ${
                                isMastered ? 'line-through text-gray-400' : 'text-[#1A1A1F]'
                              }`}
                            >
                              {topic.title}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2 leading-relaxed">{topic.overview}</p>
                          </div>
                        </div>
                        <ChevronRight size={16} className="text-gray-300 shrink-0 mt-1" />
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-3 pt-2.5 border-t border-gray-50">
                        <span
                          className="text-xs font-bold px-2.5 py-0.5 rounded-md text-white"
                          style={{ backgroundColor: activeSubject.color }}
                        >
                          {topic.upscRelevance}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-700">
                          {topic.subtopics.length} Sub-topics
                        </span>
                        {topic.diagrams.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700">
                            <BarChart3 size={12} />
                            {topic.diagrams.length} Diagram{topic.diagrams.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {!activeTopic && (
              <div className="text-center text-sm text-gray-500 pt-2">
                Click any topic above to open its complete notes, images, graphs & diagrams in a side-by-side reading tab.
              </div>
            )}
          </div>
        </section>

        {/* Right Half-Tab Preview Panel */}
        <AnimatePresence>
          {activeTopic && (
            <motion.aside
              key={`${activeSubject.slug}-${activeTopic.title}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.2 }}
              className="flex-1 bg-white flex flex-col overflow-hidden"
            >
              {/* Sticky Half-Tab Header */}
              <div className="px-5 py-3.5 border-b border-gray-200 flex items-center justify-between gap-3 bg-white shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <span style={{ color: activeSubject.color }}>{activeSubject.name}</span>
                    <span>•</span>
                    <span>{activeSubject.paper}</span>
                    <span>•</span>
                    <span>{activeTopic.upscRelevance} Relevance</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1F] truncate">
                    {activeTopic.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => setIsHalfTabExpanded((e) => !e)}
                    className="hidden md:inline-flex p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                    title={isHalfTabExpanded ? 'Show side-by-side' : 'Expand full width'}
                  >
                    {isHalfTabExpanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTopicTitle(null);
                      setIsHalfTabExpanded(false);
                    }}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                    title="Close half-tab"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Scrollable Complete Topic Content */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">
                {/* Quick Cross-Navigation */}
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    to="/visual-engine"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1A1A1F] text-white text-sm font-semibold hover:bg-black"
                  >
                    <MapIcon size={15} /> Open in Visual Map
                  </Link>
                  <Link
                    to="/content-graph"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FCEADE] text-[#C45D30] text-sm font-semibold hover:bg-[#f9dac4]"
                  >
                    <BrainCircuit size={15} /> Open in Content Graph
                  </Link>
                  {activeTopic.sourceUrl && (
                    <a
                      href={activeTopic.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200"
                    >
                      <ExternalLink size={15} /> Official Reference
                    </a>
                  )}
                </div>

                {/* Images Gallery */}
                {activeTopic.images.length > 0 && (
                  <div className={activeTopic.images.length > 1 ? 'grid grid-cols-1 lg:grid-cols-2 gap-4' : ''}>
                    {activeTopic.images.map((img, i) => (
                      <ImageWithFallback
                        key={i}
                        url={img.url}
                        caption={img.caption}
                        color={activeSubject.color}
                      />
                    ))}
                  </div>
                )}

                {/* Overview */}
                <div className="bg-[#FAFAF7] rounded-2xl p-5 border border-gray-100">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Syllabus Overview
                  </h3>
                  <p className="text-base text-gray-800 leading-relaxed">{activeTopic.overview}</p>
                </div>

                {/* Interactive Graphs & Diagrams (stored in PostgreSQL) */}
                {activeTopic.diagrams.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#1E3A6D] flex items-center gap-2">
                      <BarChart3 size={16} />
                      Diagrams, Timelines & Data Visualizations
                    </h3>
                    {activeTopic.diagrams.map((diag, idx) => (
                      <TopicDiagram key={idx} diagram={diag} accent={activeSubject.color} />
                    ))}
                  </div>
                )}

                {/* Full Detailed Notes */}
                {activeTopic.detailedNotes && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                      Complete Study Notes
                    </h3>
                    <div className="prose prose-base max-w-none text-gray-800 leading-relaxed prose-headings:font-serif prose-headings:text-[#1A1A1F] prose-strong:text-[#1A1A1F] prose-li:my-1 bg-white border border-gray-200 rounded-2xl p-6">
                      <Markdown>{activeTopic.detailedNotes}</Markdown>
                    </div>
                  </div>
                )}

                {/* All Sub-Topics */}
                {activeTopic.subtopics.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                      Detailed Sub-Topics ({activeTopic.subtopics.length})
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {activeTopic.subtopics.map((sub, idx) => (
                        <div key={idx} className="bg-[#FAFAF7] rounded-xl p-4 border border-gray-200">
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <span className="text-base font-bold text-[#1A1A1F]">{sub.name}</span>
                            {sub.articles && (
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-white border border-gray-200 text-gray-700 shrink-0">
                                {sub.articles}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{sub.description}</p>
                          {sub.keyPoints && sub.keyPoints.length > 0 && (
                            <ul className="mt-2.5 pt-2.5 border-t border-gray-200/70 space-y-1.5">
                              {sub.keyPoints.map((kp, kpIdx) => (
                                <li key={kpIdx} className="text-sm text-gray-700 flex items-start gap-2">
                                  <span style={{ color: activeSubject.color }}>•</span>
                                  <span>{kp}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Facts & UPSC Trend / PYQ Focus */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="bg-amber-50/60 border border-amber-200/60 rounded-2xl p-5">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5 mb-3">
                      <Lightbulb size={16} /> High-Yield Key Facts
                    </h3>
                    <ul className="space-y-2.5 text-sm text-amber-950/95 leading-relaxed">
                      {activeTopic.keyFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-bold">•</span>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50/70 border border-blue-200/60 rounded-2xl p-5">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1.5 mb-2.5">
                      <Target size={16} /> UPSC Trend & PYQ Themes
                    </h3>
                    {activeTopic.upscTrend && (
                      <p className="text-sm text-blue-900/95 mb-3 leading-relaxed">{activeTopic.upscTrend}</p>
                    )}
                    {activeTopic.pyqFocus.length > 0 && (
                      <ul className="space-y-2 text-sm text-blue-900 leading-relaxed">
                        {activeTopic.pyqFocus.map((p, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-bold">→</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Recommended Resources */}
                {activeTopic.resources.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-2xl p-5">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                      Recommended Books & Official Portals
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {activeTopic.resources.map((res, idx) => (
                        <span
                          key={idx}
                          className="text-sm font-medium px-3.5 py-1.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-800"
                        >
                          {res}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
