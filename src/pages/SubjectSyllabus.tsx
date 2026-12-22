import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SYLLABUS_DATA } from '../lib/syllabus';
import { ArrowLeft, BookOpen, ChevronDown, ChevronUp, CheckCircle2, Circle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { apiFetch } from '../lib/apiClient';

export default function SubjectSyllabus() {
  const { subject } = useParams<{ subject: string }>();
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [masteredTopics, setMasteredTopics] = useState<Set<string>>(new Set());
  const [remoteTopics, setRemoteTopics] = useState<any[] | null>(null);
  const [syncing, setSyncing] = useState(false);

  const loadSyllabus = async () => {
    if (!subject) return;
    try {
      const res = await fetch(`/api/syllabus?subject=${encodeURIComponent(subject.toLowerCase())}`);
      const json = await res.json();
      const first = Array.isArray(json.subjects) ? json.subjects[0] : null;
      if (first && Array.isArray(first.topics) && first.topics.length > 0) {
        setRemoteTopics(
          first.topics.map((t: any) => ({
            name: t.title,
            mastery: t.mastery ?? 50,
            upscRelevance: t.upscRelevance || 'High',
            upscTrend: t.upscTrend || '',
            details: {
              overview: t.overview,
              subTopics: t.subtopics || [],
              keyConcepts: t.keyFacts || [],
              resources: (t.resources && t.resources.length > 0)
                ? t.resources
                : t.sourceUrl ? [t.sourceUrl] : ['NCERT & Standard UPSC Reference'],
              visuals: t.visuals || `https://picsum.photos/seed/${encodeURIComponent(t.title.toLowerCase().replace(/\s+/g, '-'))}/800/400`,
            },
          }))
        );
      }
    } catch (err) {
      console.warn('Using local syllabus fallback:', err);
    }
  };

  useEffect(() => {
    loadSyllabus();
  }, [subject]);

  const handleSyncSyllabus = async () => {
    setSyncing(true);
    try {
      await apiFetch('/api/cron/daily-sync', { method: 'POST' });
      await loadSyllabus();
    } finally {
      setSyncing(false);
    }
  };

  const localData = SYLLABUS_DATA.find(s => 
    s.subject.toLowerCase().replace(' & ', '-') === subject?.toLowerCase()
  );
  const mergedTopics = (() => {
    if (!localData) return remoteTopics || [];
    if (!remoteTopics || remoteTopics.length === 0) return localData.topics;
    const byName = new Map(localData.topics.map((t) => [t.name.toLowerCase(), t]));
    remoteTopics.forEach((rt) => {
      byName.set(rt.name.toLowerCase(), rt);
    });
    return Array.from(byName.values());
  })();
  const data = localData ? { ...localData, topics: mergedTopics } : null;

  if (!data) {
    return <div className="p-6">Subject not found</div>;
  }

  const toggleTopic = (topicName: string) => {
    setExpandedTopic(prev => prev === topicName ? null : topicName);
  };

  const toggleMastery = (e: React.MouseEvent, topicName: string) => {
    e.stopPropagation();
    setMasteredTopics(prev => {
      const newSet = new Set(prev);
      if (newSet.has(topicName)) {
        newSet.delete(topicName);
      } else {
        newSet.add(topicName);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] p-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 w-fit">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BookOpen className="text-[#C45D30]" size={32} />
            {data.subject} - Visual Syllabus
          </h1>
          <button
            onClick={handleSyncSyllabus}
            disabled={syncing}
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1F] text-white rounded-xl text-sm font-medium hover:bg-black transition-colors disabled:opacity-50"
          >
            <RefreshCw size={15} className={syncing ? 'animate-spin' : ''} />
            {syncing ? 'Syncing...' : 'Sync Syllabus'}
          </button>
        </div>
        <div className="space-y-4">
          {data.topics.map((topic, i) => {
            const isExpanded = expandedTopic === topic.name;
            const isMastered = masteredTopics.has(topic.name);
            
            return (
              <div 
                key={i} 
                className={`bg-white rounded-xl shadow-sm border transition-all ${isExpanded ? 'border-[#C45D30]' : 'border-gray-100 hover:border-gray-200'}`}
              >
                <div 
                  className="p-6 flex justify-between items-center cursor-pointer"
                  onClick={() => toggleTopic(topic.name)}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={(e) => toggleMastery(e, topic.name)}
                      className={`p-1 rounded-full transition-colors ${isMastered ? 'text-green-500 hover:text-green-600' : 'text-gray-300 hover:text-gray-400'}`}
                      title={isMastered ? "Mark as unmastered" : "Mark as mastered"}
                    >
                      {isMastered ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                    </button>
                    <div>
                      <h3 className={`font-bold text-lg transition-colors ${isMastered ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{topic.name}</h3>
                      <div className="flex items-center gap-4 mt-1">
                        <span className={`text-sm font-bold ${isMastered ? 'text-gray-400' : 'text-[#C45D30]'}`}>{topic.mastery}% Mastery</span>
                        {topic.upscRelevance && (
                          <span className={`text-xs font-medium px-2 py-0.5 rounded ${isMastered ? 'bg-gray-100 text-gray-500' : 'bg-orange-50 text-orange-700'}`}>
                            {topic.upscRelevance} Relevance
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </div>
                </div>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 border-t border-gray-100">
                        {topic.details ? (
                          <div className="mt-4 space-y-6">
                            {topic.details.visuals && (
                              <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                                <img
                                  src={topic.details.visuals}
                                  alt={topic.name}
                                  className="w-full h-52 object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            )}

                            <div>
                              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Overview</h4>
                              <p className="text-gray-700 leading-relaxed">{topic.details.overview}</p>
                            </div>

                            {/* Visual Concept Diagram */}
                            <div className="bg-[#FAFAF7] rounded-xl p-4 border border-gray-200">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-xs font-bold text-[#C45D30] uppercase tracking-wider">Visual Concept Diagram</h4>
                                <Link to="/content-graph" className="text-xs font-semibold text-[#1E3A6D] hover:underline">
                                  Open Interactive Graph →
                                </Link>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="px-4 py-2 rounded-lg bg-[#1A1A1F] text-white text-xs font-bold shadow-sm">
                                  {topic.name}
                                </div>
                                <div className="w-0.5 h-4 bg-gray-300" />
                                <div className="flex flex-wrap justify-center gap-2 pt-1 border-t-2 border-gray-200 w-full">
                                  {(topic.details.subTopics && topic.details.subTopics.length > 0
                                    ? topic.details.subTopics.map((s: any) => s.name)
                                    : (topic.details.keyConcepts || []).slice(0, 4)
                                  ).map((nodeLabel: string, nIdx: number) => (
                                    <div key={nIdx} className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-medium text-gray-700 shadow-xs">
                                      {nodeLabel}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                            
                            {topic.details.subTopics && topic.details.subTopics.length > 0 && (
                              <div>
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Sub-Topics</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {topic.details.subTopics.map((sub, idx) => (
                                    <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                      <div className="flex justify-between items-start mb-1">
                                        <span className="font-bold text-gray-800 text-sm">{sub.name}</span>
                                        <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded">{sub.articles}</span>
                                      </div>
                                      <p className="text-xs text-gray-600">{sub.description}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Key Concepts</h4>
                                <ul className="list-disc list-inside space-y-1">
                                  {(topic.details.keyConcepts || []).map((concept, idx) => (
                                    <li key={idx} className="text-sm text-gray-700">{concept}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Resources</h4>
                                <ul className="list-disc list-inside space-y-1">
                                  {(topic.details.resources || []).map((resource, idx) => (
                                    <li key={idx} className="text-sm text-gray-700">{resource}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            
                            {topic.upscTrend && (
                              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <h4 className="text-sm font-bold text-blue-800 mb-1">UPSC Trend</h4>
                                <p className="text-sm text-blue-600">{topic.upscTrend}</p>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="mt-4 text-gray-500 italic">Detailed syllabus information coming soon.</div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
