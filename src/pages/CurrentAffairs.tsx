import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Newspaper,
  Search,
  Loader2,
  Calendar,
  Download,
  BookOpen,
  Link as LinkIcon,
  RefreshCw,
  Sparkles,
  ExternalLink,
  Database,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import { apiFetch } from '../lib/apiClient';

interface VocabItem {
  word: string;
  meaning: string;
  usage: string;
}

interface NewsArticle {
  id?: number;
  publishedDate: string;
  category: string;
  title: string;
  summary: string;
  upscRelevance: string;
  source: string;
  sourceUrl?: string;
  keyEntities: string[];
  syllabusLink: string;
  englishVocab?: VocabItem[];
  precisNote?: string;
}

const SOURCES = ['All', 'The Hindu', 'Times of India', 'PIB', 'PRS India'];

export default function CurrentAffairs() {
  const [briefs, setBriefs] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cacheInfo, setCacheInfo] = useState<{ source: string; cacheHit: boolean; lastSyncedAt: string | null }>({
    source: 'postgres',
    cacheHit: false,
    lastSyncedAt: null,
  });
  const [generatingPDF, setGeneratingPDF] = useState(false);

  const loadBriefs = async (sourceFilter = selectedSource) => {
    setLoading(true);
    try {
      const query = sourceFilter === 'All' ? '' : `?source=${encodeURIComponent(sourceFilter)}`;
      const res = await fetch(`/api/current-affairs${query}`);
      const data = await res.json();
      setBriefs(Array.isArray(data.articles) ? data.articles : []);
      setCacheInfo({
        source: data.source || 'postgres',
        cacheHit: Boolean(data.cacheHit),
        lastSyncedAt: data.lastSyncedAt || null,
      });
    } catch (error) {
      console.error('Failed to load current affairs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBriefs(selectedSource);
  }, [selectedSource]);

  const handleSyncNow = async () => {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const res = await apiFetch('/api/cron/daily-sync', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setSyncMessage(data.error || 'Sync requires DATABASE_URL & sign-in');
      } else {
        setSyncMessage(`Synced ${data.newsCount} news, ${data.syllabusCount} syllabus topics, ${data.pyqCount} PYQs`);
        await loadBriefs(selectedSource);
      }
    } catch (err) {
      setSyncMessage('Sync failed — check network or server configuration.');
    } finally {
      setSyncing(false);
    }
  };

  const handleDownloadPDF = () => {
    setGeneratingPDF(true);
    try {
      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.text('Gyanpeeth — Daily UPSC News & English Brief', 14, 22);
      doc.setFontSize(10);
      doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, 14, 30);

      let yPos = 42;
      briefs.forEach((brief, index) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        const titleLines = doc.splitTextToSize(`${index + 1}. [${brief.source}] ${brief.title}`, 180);
        doc.text(titleLines, 14, yPos);
        yPos += titleLines.length * 6;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const summaryLines = doc.splitTextToSize(brief.summary, 180);
        doc.text(summaryLines, 14, yPos);
        yPos += summaryLines.length * 5 + 3;

        doc.setFont('helvetica', 'italic');
        const relLines = doc.splitTextToSize(`UPSC Relevance: ${brief.upscRelevance}`, 180);
        doc.text(relLines, 14, yPos);
        yPos += relLines.length * 5 + 8;
      });

      doc.save(`Gyanpeeth-CurrentAffairs-${new Date().toISOString().split('T')[0]}.pdf`);
    } finally {
      setGeneratingPDF(false);
    }
  };

  const filteredBriefs = briefs.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-12">
      <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3.5 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0">
              <ArrowLeft size={20} className="text-gray-600" />
            </Link>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2 truncate">
                <Newspaper size={20} className="text-[#C45D30] shrink-0" />
                <span className="truncate">Current Affairs & English Brief</span>
              </h1>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-gray-500 mt-0.5">
                <span className="inline-flex items-center gap-1 font-medium text-[#1B7A4E]">
                  <Database size={12} />
                  {cacheInfo.cacheHit ? 'Upstash Redis Hit' : cacheInfo.source === 'postgres' ? 'Postgres Live' : 'Fallback Feed'}
                </span>
                {cacheInfo.lastSyncedAt && (
                  <span className="hidden sm:inline">• Last synced: {new Date(cacheInfo.lastSyncedAt).toLocaleString('en-IN')}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={handleSyncNow}
              disabled={syncing}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-[#1A1A1F] text-white rounded-xl text-xs sm:text-sm font-medium hover:bg-black transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
              {syncing ? 'Syncing...' : 'Sync Now'}
            </button>
            <button
              onClick={handleDownloadPDF}
              disabled={loading || generatingPDF || briefs.length === 0}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-[#C45D30] text-white rounded-xl text-xs sm:text-sm font-medium hover:bg-[#b05027] transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              {generatingPDF ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
              Export PDF
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {syncMessage && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm text-gray-700 shadow-sm">
            {syncMessage}
          </div>
        )}

        {/* Source Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1 sm:pb-0">
            {SOURCES.map((src) => (
              <button
                key={src}
                onClick={() => setSelectedSource(src)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  selectedSource === src
                    ? 'bg-[#C45D30] text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {src}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search headlines, vocab, GS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C45D30]"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Loader2 size={32} className="animate-spin text-[#C45D30] mb-4" />
            <p className="font-medium">Loading Redis-cached UPSC news & English briefs...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBriefs.map((brief, idx) => (
              <motion.div
                key={brief.id ?? idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-gray-200 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#FCEADE] text-[#C45D30] text-xs font-bold rounded-lg uppercase tracking-wider">
                      {brief.category}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg">
                      {brief.source}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} />
                      {brief.publishedDate}
                    </span>
                    {brief.sourceUrl && (
                      <a
                        href={brief.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#C45D30] font-medium hover:underline"
                      >
                        Read Source <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>

                <h2 className="text-xl font-serif font-bold text-[#1A1A1F] mb-3">{brief.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{brief.summary}</p>

                <div className="bg-[#FAFAF7] rounded-xl p-4 border border-gray-100 mb-4">
                  <div className="flex items-start gap-2">
                    <BookOpen size={16} className="text-[#C45D30] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-0.5">UPSC GS Relevance</span>
                      <p className="text-xs text-gray-600">{brief.upscRelevance}</p>
                    </div>
                  </div>
                </div>

                {/* English Proficiency & Editorial Vocabulary */}
                {(brief.precisNote || (brief.englishVocab && brief.englishVocab.length > 0)) && (
                  <div className="bg-[#F0F7F4] rounded-xl p-4 border border-[#2D8F6F]/20 mb-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B7A4E] uppercase tracking-wider mb-2">
                      <Sparkles size={14} />
                      English Proficiency & Editorial Vocabulary
                    </div>
                    {brief.precisNote && (
                      <p className="text-xs text-gray-700 italic mb-2.5">Précis: {brief.precisNote}</p>
                    )}
                    {brief.englishVocab && brief.englishVocab.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {brief.englishVocab.map((v, vIdx) => (
                          <div key={vIdx} className="bg-white/80 rounded-lg p-2.5 border border-[#2D8F6F]/15">
                            <div className="text-xs font-bold text-[#1A1A1F]">{v.word}</div>
                            <div className="text-[11px] text-gray-600 mt-0.5">{v.meaning}</div>
                            <div className="text-[11px] text-gray-500 italic mt-1">“{v.usage}”</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-50">
                  <div className="flex flex-wrap gap-2">
                    {brief.keyEntities?.map((entity, i) => (
                      <span key={i} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">
                        {entity}
                      </span>
                    ))}
                  </div>
                  {brief.syllabusLink && (
                    <Link
                      to="/syllabus/polity"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#C45D30] hover:underline"
                    >
                      <LinkIcon size={14} />
                      Syllabus: {brief.syllabusLink}
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
