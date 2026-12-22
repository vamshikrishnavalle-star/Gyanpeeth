import { useState } from 'react';
import { BookOpen, BrainCircuit, Scale, FileText, ArrowLeft, Edit3, AlertTriangle, Map as MapIcon, ChevronDown, TrendingUp, Landmark, Leaf, Atom, History as HistoryIcon, Globe, Wifi, ShieldCheck, Menu, X } from 'lucide-react';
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

type Subject = 'polity' | 'history' | 'geography' | 'economy' | 'environment' | 'science';

const subjectColors: Record<Subject, string> = {
  polity: '#C45D30',
  history: '#2D8F6F',
  geography: '#1E3A6D',
  economy: '#C68B1E',
  environment: '#1B7A4E',
  science: '#5A5A40',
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
        { id: 'preamble', name: 'Preamble', component: <SubjectPage title="Preamble" subTopics={{ intro: { title: 'Philosophy', details: 'Objectives and significance.' } }} /> },
        { id: 'map', name: 'Constitutional Map', component: <ConstitutionalMap /> },
      ] 
    },
    { 
      id: 'rights', name: 'Rights & Duties', icon: <Scale size={18} />,
      subTopics: [
        { id: 'fr', name: 'Fundamental Rights', component: <SubjectPage title="Fundamental Rights" subTopics={{ rights: { title: 'Articles 12-35', details: 'Rights and restrictions.' } }} /> },
        { id: 'dpsp', name: 'DPSP', component: <SubjectPage title="DPSP" subTopics={{ dpsp: { title: 'Articles 36-51', details: 'Socio-economic goals.' } }} /> },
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
        { id: 'soil', name: 'Soil Types', component: <SubjectPage title="Soil Types" subTopics={{ types: { title: 'Soil Types', details: 'Alluvial, Black, Red, Laterite, etc.' } }} /> },
        { id: 'vegetation', name: 'Vegetation', component: <SubjectPage title="Vegetation" subTopics={{ veg: { title: 'Vegetation', details: 'Tropical evergreen, deciduous, etc.' } }} /> },
      ]
    },
  ],
  economy: [
    { 
      id: 'macro', name: 'Macroeconomics', icon: <TrendingUp size={18} />,
      subTopics: [
        { id: 'growth', name: 'Economic Growth', component: <SubjectPage title="Economic Growth" subTopics={{ growth: { title: 'Growth', details: 'GDP, inflation, and development.' } }} /> },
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
        { id: 'laws', name: 'Environmental Laws', component: <SubjectPage title="Environmental Laws" subTopics={{ laws: { title: 'Laws', details: 'Wildlife Protection Act, Environment Protection Act, etc.' } }} /> },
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
};

export default function ContentGraph() {
  const [activeSubject, setActiveSubject] = useState<Subject>('polity');
  const [activeTopicId, setActiveTopicId] = useState<string>(subjectConfig[activeSubject][0]?.id || '');
  const [activeSubTopicId, setActiveSubTopicId] = useState<string>(
    subjectConfig[activeSubject][0]?.subTopics?.[0]?.id || subjectConfig[activeSubject][0]?.id || ''
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({ [activeTopicId]: true });

  const subjects: { id: Subject; name: string }[] = [
    { id: 'polity', name: 'Polity' },
    { id: 'history', name: 'History' },
    { id: 'geography', name: 'Geography' },
    { id: 'economy', name: 'Economy' },
    { id: 'environment', name: 'Environment' },
    { id: 'science', name: 'Science' },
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
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded-full">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-[#1A1A1F] flex items-center gap-2">
              <Scale className="text-[#C45D30]" size={24} />
              Content Graph
            </h1>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar */}
        <div className={`${isSidebarOpen ? 'fixed inset-0 z-10 bg-white' : 'hidden'} md:static md:flex w-72 bg-white border-r border-gray-200 flex-col overflow-y-auto`}>
          {subjects.map(subject => (
            <div key={subject.id} className="border-b border-gray-100">
              <button
                onClick={() => {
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
              {activeSubject === subject.id && (
                <nav className="px-2 pb-2 space-y-1">
                  {subjectConfig[subject.id as Subject].map(topic => (
                    <div key={topic.id}>
                      <button
                        onClick={() => {
                          setExpandedTopics(prev => ({ ...prev, [topic.id]: !prev[topic.id] }));
                          if (!topic.subTopics) {
                            setActiveTopicId(topic.id);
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
                      {topic.subTopics && expandedTopics[topic.id] && (
                        <div className="pl-9 pr-2 py-1 space-y-1">
                          {topic.subTopics.map(subTopic => (
                            <button
                              key={subTopic.id}
                              onClick={() => {
                                setActiveTopicId(topic.id);
                                setActiveSubTopicId(subTopic.id);
                                if (window.innerWidth < 768) setIsSidebarOpen(false);
                              }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                activeSubTopicId === subTopic.id ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'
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
        <div className="flex-1 overflow-auto bg-[#FAFAF7] p-6" onClick={() => isSidebarOpen && setIsSidebarOpen(false)}>
          <div key={`${activeSubject}-${activeTopicId}-${activeSubTopicId}`} className="max-w-6xl mx-auto h-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {activeSubTopicId === 'practice' ? <PracticeEngine /> : activeComponent}
          </div>
        </div>
      </div>
    </div>
  );
}
