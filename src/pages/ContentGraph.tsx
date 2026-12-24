import { useState } from 'react';
import { BookOpen, BrainCircuit, Scale, FileText, ArrowLeft, AlertTriangle, Map as MapIcon, ChevronDown, TrendingUp, Landmark, Leaf, Atom, History as HistoryIcon, Menu, X, Search, Globe, ShieldAlert, HeartHandshake, GitBranch, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import ConstitutionalTree from '../components/polity/ConstitutionalTree';
import BillLifecycle from '../components/polity/BillLifecycle';
import FederalStructure from '../components/polity/FederalStructure';
import AmendmentProcess from '../components/polity/AmendmentProcess';
import EmergencyProvisions from '../components/polity/EmergencyProvisions';
import ConstitutionalMap from '../components/polity/ConstitutionalMap';
import HistoryTimeline from '../components/history/HistoryTimeline';
import AncientIndia from '../components/history/AncientIndia';
import MedievalIndia from '../components/history/MedievalIndia';
import ModernIndia from '../components/history/ModernIndia';
import GeographyMap from '../components/geography/GeographyMap';
import EconomicFlow from '../components/economy/EconomicFlow';
import TradeAnalysis from '../components/economy/TradeAnalysis';
import TradeOverview from '../components/economy/TradeOverview';
import BankingSystem from '../components/economy/BankingSystem';
import FiscalPolicy from '../components/economy/FiscalPolicy';
import Industry from '../components/economy/Industry';
import Ecosystems from '../components/environment/Ecosystems';
import Biodiversity from '../components/environment/Biodiversity';
import ClimateChange from '../components/environment/ClimateChange';
import Pollution from '../components/environment/Pollution';
import Physics from '../components/science/Physics';
import Chemistry from '../components/science/Chemistry';
import Biology from '../components/science/Biology';
import AIAndRobotics from '../components/science/AIAndRobotics';
import CommunicationTech from '../components/science/CommunicationTech';
import Cybersecurity from '../components/science/Cybersecurity';
import PracticeEngine from '../components/polity/PracticeEngine';
import SubjectPage from '../components/common/SubjectPage';
import { RICH_CONTENT_MODULES } from '../data/contentGraphData';
import { EXTENDED_CONTENT_MODULES } from '../data/contentGraphExtra';
import MindMapView from '../components/content-graph/MindMapView';

type Subject =
  | 'polity'
  | 'history'
  | 'geography'
  | 'economy'
  | 'environment'
  | 'science'
  | 'society'
  | 'governance'
  | 'ir'
  | 'security'
  | 'ethics';

const subjectColors: Record<Subject, string> = {
  polity: '#C45D30',
  history: '#2D8F6F',
  geography: '#1E3A6D',
  economy: '#C68B1E',
  environment: '#1B7A4E',
  science: '#5A5A40',
  society: '#D9534F',
  governance: '#0D6EFD',
  ir: '#2B6CB0',
  security: '#4A5568',
  ethics: '#7C3AED',
};

type SubTopic = { id: string; name: string; component: React.ReactNode };
type Topic = { id: string; name: string; icon: React.ReactNode; subTopics?: SubTopic[]; component?: React.ReactNode };
type SubjectConfig = Record<Subject, Topic[]>;

const subjectConfig: SubjectConfig = {
  polity: [
    { 
      id: 'constitution', name: 'Constitution', icon: <BookOpen size={18} />, 
      subTopics: [
        { id: 'tree', name: 'Constitutional Tree', component: <ConstitutionalTree /> },
        { id: 'preamble', name: 'Preamble', component: <SubjectPage {...RICH_CONTENT_MODULES.preamble} /> },
        { id: 'map', name: 'Constitutional Map', component: <ConstitutionalMap /> },
      ] 
    },
    { 
      id: 'rights', name: 'Rights & Duties', icon: <Scale size={18} />,
      subTopics: [
        { id: 'fr', name: 'Fundamental Rights', component: <SubjectPage {...RICH_CONTENT_MODULES.fr} /> },
        { id: 'dpsp', name: 'DPSP', component: <SubjectPage {...RICH_CONTENT_MODULES.dpsp} /> },
      ]
    },
    { 
      id: 'governance', name: 'Governance', icon: <FileText size={18} />,
      subTopics: [
        { id: 'bill', name: 'Bill Lifecycle', component: <BillLifecycle /> },
        { id: 'federal', name: 'Federal Structure', component: <FederalStructure /> },
        { id: 'amendment', name: 'Amendment Process', component: <AmendmentProcess /> },
        { id: 'emergency', name: 'Emergency Provisions', component: <EmergencyProvisions /> },
      ]
    },
  ],
  history: [
    { 
      id: 'timeline', name: 'Timeline', icon: <HistoryIcon size={18} />, component: <HistoryTimeline onViewDetails={(name) => {}} /> 
    },
    { 
      id: 'periods', name: 'Periods', icon: <BookOpen size={18} />,
      subTopics: [
        { id: 'ancient', name: 'Ancient India', component: <AncientIndia /> },
        { id: 'medieval', name: 'Medieval India', component: <MedievalIndia /> },
        { id: 'modern', name: 'Modern India', component: <ModernIndia /> },
      ]
    },
  ],
  geography: [
    { 
      id: 'physical', name: 'Physical Geography', icon: <MapIcon size={18} />,
      subTopics: [
        { id: 'physiographic', name: 'Physiographic Divisions', component: <GeographyMap initialView="physiographic" /> },
        { id: 'rivers', name: 'River Systems', component: <GeographyMap initialView="rivers" /> },
        { id: 'climate', name: 'Climate Zones', component: <GeographyMap initialView="climate" /> },
      ]
    },
    { 
      id: 'resources', name: 'Resources', icon: <Leaf size={18} />,
      subTopics: [
        { id: 'soil', name: 'Soil Types', component: <SubjectPage {...RICH_CONTENT_MODULES.soil} /> },
        { id: 'vegetation', name: 'Vegetation', component: <SubjectPage {...RICH_CONTENT_MODULES.vegetation} /> },
      ]
    },
  ],
  economy: [
    { 
      id: 'macro', name: 'Macroeconomics', icon: <TrendingUp size={18} />,
      subTopics: [
        { id: 'growth', name: 'Economic Growth', component: <SubjectPage {...RICH_CONTENT_MODULES.growth} /> },
        { id: 'flow', name: 'Economic Flow', component: <EconomicFlow /> },
        { id: 'fiscal', name: 'Fiscal Policy', component: <FiscalPolicy /> },
      ]
    },
    { 
      id: 'sectors', name: 'Sectors', icon: <Landmark size={18} />,
      subTopics: [
        { id: 'banking', name: 'Banking System', component: <BankingSystem /> },
        { id: 'industry', name: 'Industry', component: <Industry /> },
        { id: 'trade-analysis', name: 'Trade Analysis', component: <TradeAnalysis /> },
        { id: 'trade-overview', name: 'Trade Overview', component: <TradeOverview /> },
      ]
    },
  ],
  environment: [
    { 
      id: 'ecology', name: 'Ecology', icon: <Leaf size={18} />,
      subTopics: [
        { id: 'ecosystems', name: 'Ecosystems', component: <Ecosystems /> },
        { id: 'biodiversity', name: 'Biodiversity', component: <Biodiversity /> },
      ]
    },
    { 
      id: 'issues', name: 'Environmental Issues', icon: <AlertTriangle size={18} />,
      subTopics: [
        { id: 'climate', name: 'Climate Change', component: <ClimateChange /> },
        { id: 'pollution', name: 'Pollution', component: <Pollution /> },
        { id: 'laws', name: 'Environmental Laws', component: <SubjectPage {...RICH_CONTENT_MODULES.laws} /> },
      ]
    },
  ],
  science: [
    { 
      id: 'tech', name: 'Technology', icon: <BrainCircuit size={18} />,
      subTopics: [
        { id: 'ai', name: 'AI & Robotics', component: <AIAndRobotics /> },
        { id: 'comm', name: 'Communication Tech', component: <CommunicationTech /> },
        { id: 'cyber', name: 'Cybersecurity', component: <Cybersecurity /> },
      ]
    },
    { 
      id: 'basics', name: 'Basic Sciences', icon: <Atom size={18} />,
      subTopics: [
        { id: 'physics', name: 'Physics', component: <Physics /> },
        { id: 'chemistry', name: 'Chemistry', component: <Chemistry /> },
        { id: 'biology', name: 'Biology', component: <Biology /> },
      ]
    },
  ],
  society: [
    {
      id: 'soc-main', name: 'Society & Diversity', icon: <Users size={18} />,
      subTopics: [
        { id: 'secularism', name: 'Secularism & Diversity', component: <SubjectPage {...EXTENDED_CONTENT_MODULES.secularism} /> },
      ],
    },
  ],
  governance: [
    {
      id: 'gov-main', name: 'Governance & Social Justice', icon: <Landmark size={18} />,
      subTopics: [
        { id: 'egov', name: 'e-Gov, RTI & Sevottam', component: <SubjectPage {...EXTENDED_CONTENT_MODULES.governanceMod} /> },
      ],
    },
  ],
  ir: [
    {
      id: 'ir-main', name: 'Foreign Policy & Groupings', icon: <Globe size={18} />,
      subTopics: [
        { id: 'foreign-policy', name: 'Neighborhood & Plurilaterals', component: <SubjectPage {...EXTENDED_CONTENT_MODULES.irMod} /> },
      ],
    },
  ],
  security: [
    {
      id: 'sec-main', name: 'Security & Cyber Defence', icon: <ShieldAlert size={18} />,
      subTopics: [
        { id: 'cyber-sec', name: 'LWE, Borders & Cyber', component: <SubjectPage {...EXTENDED_CONTENT_MODULES.securityMod} /> },
      ],
    },
  ],
  ethics: [
    {
      id: 'ethics-main', name: 'Ethics & Case Studies', icon: <HeartHandshake size={18} />,
      subTopics: [
        { id: 'nolan-ethics', name: 'Values, Thinkers & Cases', component: <SubjectPage {...EXTENDED_CONTENT_MODULES.ethicsMod} /> },
      ],
    },
  ],
};

export default function ContentGraph() {
  const [activeSubject, setActiveSubject] = useState<Subject>('polity');
  const [activeTopicId, setActiveTopicId] = useState<string>(subjectConfig[activeSubject][0]?.id || '');
  const [activeSubTopicId, setActiveSubTopicId] = useState<string>(
    subjectConfig[activeSubject][0]?.subTopics?.[0]?.id || subjectConfig[activeSubject][0]?.id || ''
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'modules' | 'mindmap'>('modules');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({ [activeTopicId]: true });

  const subjects: { id: Subject; name: string }[] = [
    { id: 'polity', name: 'Polity (GS-II)' },
    { id: 'history', name: 'History (GS-I)' },
    { id: 'geography', name: 'Geography (GS-I)' },
    { id: 'society', name: 'Indian Society (GS-I)' },
    { id: 'governance', name: 'Governance (GS-II)' },
    { id: 'ir', name: 'Intl. Relations (GS-II)' },
    { id: 'economy', name: 'Economy (GS-III)' },
    { id: 'environment', name: 'Environment (GS-III)' },
    { id: 'science', name: 'Science & Tech (GS-III)' },
    { id: 'security', name: 'Internal Security (GS-III)' },
    { id: 'ethics', name: 'Ethics & Cases (GS-IV)' },
  ];

  const currentTopics = subjectConfig[activeSubject];
  
  let activeComponent;
  const activeTopic = currentTopics.find(t => t.id === activeTopicId);
  
  if (activeTopic?.subTopics) {
    const activeSubTopic = activeTopic.subTopics.find(st => st.id === activeSubTopicId);
    activeComponent = activeSubTopic?.component;
  } else {
    activeComponent = activeTopic?.component;
  }

  if (!activeComponent) {
    activeComponent = (
      <div className="p-8 text-center text-gray-500 flex flex-col items-center justify-center h-full">
        <AlertTriangle size={48} className="mb-4 text-yellow-500" />
        <h2 className="text-xl font-bold mb-2">Content Unavailable</h2>
        <p>The requested content is not available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col">
      <header className="bg-white border-b border-gray-200 px-3 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sticky top-0 z-20">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded-full shrink-0" aria-label="Toggle content sidebar">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900 shrink-0">
            <ArrowLeft size={20} />
          </Link>
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl font-bold text-[#1A1A1F] flex items-center gap-2 truncate">
              <Scale className="text-[#C45D30] shrink-0" size={20} />
              <span className="truncate">Interactive Content Graph</span>
            </h1>
            <p className="text-xs text-gray-500 hidden sm:block">Deep Dive • Active Recall Flashcards • Quick Quizzes • AI Practice</p>
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0">
          <button
            onClick={() => setViewMode((v) => (v === 'modules' ? 'mindmap' : 'modules'))}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'mindmap'
                ? 'bg-[#C45D30] text-white'
                : 'bg-[#FCEADE] text-[#C45D30] hover:bg-[#f8d7be]'
            }`}
          >
            <GitBranch size={14} />
            {viewMode === 'mindmap' ? 'Back to Modules' : 'Concept Map'}
          </button>
          <Link to="/syllabus" className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs font-bold whitespace-nowrap shrink-0 hover:bg-gray-200 transition-colors">
            Full Syllabus
          </Link>
          <Link to="/visual-engine" className="px-3 py-1.5 rounded-lg bg-[#1A1A1F] text-white text-xs font-bold whitespace-nowrap shrink-0 hover:bg-black transition-colors">
            Visual Map
          </Link>
          <Link to="/mock-tests" className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold whitespace-nowrap shrink-0 hover:bg-blue-100 transition-colors">
            PYQ Bank
          </Link>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Mobile Sidebar Backdrop */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        {/* Sidebar */}
        <div className={`${isSidebarOpen ? 'fixed inset-y-0 left-0 z-30 flex w-72 max-w-[85vw] shadow-2xl' : 'hidden'} md:static md:flex md:w-72 lg:w-80 md:shadow-none bg-white border-r border-gray-200 flex-col overflow-y-auto shrink-0`}>
          <div className="p-3 border-b border-gray-100 flex items-center gap-2">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search concepts & modules..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C45D30]"
              />
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 shrink-0" aria-label="Close sidebar">
              <X size={18} />
            </button>
          </div>
          {subjects.map(subject => (
            <div key={subject.id} className="border-b border-gray-100">
              <button
                onClick={() => {
                  setViewMode('modules');
                  setActiveSubject(subject.id as Subject);
                  const firstTopic = subjectConfig[subject.id as Subject][0];
                  setActiveTopicId(firstTopic.id);
                  setActiveSubTopicId(firstTopic.subTopics?.[0]?.id || firstTopic.id);
                  setExpandedTopics({ [firstTopic.id]: true });
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm font-bold uppercase tracking-wider ${
                  activeSubject === subject.id ? 'text-[#C45D30] bg-[#C45D30]/5' : 'text-gray-500 hover:bg-gray-50'
                }`}
                style={activeSubject === subject.id ? { color: subjectColors[subject.id], backgroundColor: `${subjectColors[subject.id]}10` } : {}}
              >
                {subject.name}
                <ChevronDown size={16} className={`transition-transform ${activeSubject === subject.id ? 'rotate-180' : ''}`} />
              </button>
              {(activeSubject === subject.id || searchQuery.trim().length > 0) && (
                <nav className="px-2 pb-2 space-y-1">
                  {subjectConfig[subject.id as Subject]
                    .filter((topic) => {
                      const q = searchQuery.trim().toLowerCase();
                      if (!q) return true;
                      return (
                        topic.name.toLowerCase().includes(q) ||
                        (topic.subTopics || []).some((st) => st.name.toLowerCase().includes(q))
                      );
                    })
                    .map(topic => (
                    <div key={topic.id}>
                      <button
                        onClick={() => {
                          setActiveSubject(subject.id as Subject);
                          setExpandedTopics(prev => ({ ...prev, [topic.id]: !prev[topic.id] }));
                          if (!topic.subTopics) {
                            setActiveTopicId(topic.id);
                            setActiveSubTopicId(topic.id);
                            if (window.innerWidth < 768) setIsSidebarOpen(false);
                          }
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeTopicId === topic.id ? 'bg-gray-100' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {topic.icon}
                          {topic.name}
                        </div>
                        {topic.subTopics && <ChevronDown size={14} className={`transition-transform ${expandedTopics[topic.id] ? 'rotate-180' : ''}`} />}
                      </button>
                      {topic.subTopics && (expandedTopics[topic.id] || searchQuery.trim().length > 0) && (
                        <div className="pl-9 pr-2 py-1 space-y-1">
                          {topic.subTopics
                            .filter((st) => {
                              const q = searchQuery.trim().toLowerCase();
                              if (!q) return true;
                              return st.name.toLowerCase().includes(q) || topic.name.toLowerCase().includes(q);
                            })
                            .map(subTopic => (
                            <button
                              key={subTopic.id}
                              onClick={() => {
                                setViewMode('modules');
                                setActiveSubject(subject.id as Subject);
                                setActiveTopicId(topic.id);
                                setActiveSubTopicId(subTopic.id);
                                if (window.innerWidth < 768) setIsSidebarOpen(false);
                              }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                activeSubTopicId === subTopic.id ? 'bg-gray-100 text-gray-900 font-bold' : 'text-gray-600 hover:text-gray-900'
                              }`}
                            >
                              {subTopic.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              )}
            </div>
          ))}

          <div className="p-4 border-t border-gray-100 mt-auto">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Assessment</h2>
            <nav className="space-y-1">
              <button
                onClick={() => {
                  setActiveSubTopicId('practice');
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSubTopicId === 'practice' ? 'bg-[#2D8F6F]/10 text-[#2D8F6F]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <BrainCircuit size={18} />
                AI Practice Engine
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto bg-[#FAFAF7] p-3 sm:p-6" onClick={() => isSidebarOpen && setIsSidebarOpen(false)}>
          <div key={viewMode === 'mindmap' ? 'mindmap' : `${activeSubject}-${activeTopicId}-${activeSubTopicId}`} className="max-w-6xl mx-auto h-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {viewMode === 'mindmap' ? (
              <MindMapView
                onSelectNode={(sub, topId, subTopId) => {
                  setActiveSubject(sub as Subject);
                  setActiveTopicId(topId);
                  setActiveSubTopicId(subTopId);
                  setExpandedTopics({ [topId]: true });
                  setViewMode('modules');
                }}
              />
            ) : activeSubTopicId === 'practice' ? (
              <PracticeEngine />
            ) : (
              activeComponent
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
