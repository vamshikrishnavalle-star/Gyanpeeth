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

const subjectConfig: Record<Subject, { id: string; name: string; icon: React.ReactNode; component: React.ReactNode }[]> = {
  polity: [
    { id: 'tree', name: 'Constitutional Tree', icon: <BookOpen size={18} />, component: <ConstitutionalTree /> },
    { id: 'preamble', name: 'Preamble', icon: <FileText size={18} />, component: <SubjectPage title="Preamble" subTopics={{ intro: { title: 'Philosophy', details: 'Objectives and significance.' } }} /> },
    { id: 'fr', name: 'Fundamental Rights', icon: <Scale size={18} />, component: <SubjectPage title="Fundamental Rights" subTopics={{ rights: { title: 'Articles 12-35', details: 'Rights and restrictions.' } }} /> },
    { id: 'dpsp', name: 'DPSP', icon: <Scale size={18} />, component: <SubjectPage title="DPSP" subTopics={{ dpsp: { title: 'Articles 36-51', details: 'Socio-economic goals.' } }} /> },
    { id: 'bill', name: 'Bill Lifecycle', icon: <FileText size={18} />, component: <BillLifecycle /> },
    { id: 'federal', name: 'Federal Structure', icon: <Scale size={18} />, component: <FederalStructure /> },
    { id: 'amendment', name: 'Amendment Process', icon: <Edit3 size={18} />, component: <AmendmentProcess /> },
    { id: 'emergency', name: 'Emergency Provisions', icon: <AlertTriangle size={18} />, component: <EmergencyProvisions /> },
    { id: 'map', name: 'Constitutional Map', icon: <MapIcon size={18} />, component: <ConstitutionalMap /> },
  ],
  history: [
    { id: 'timeline', name: 'History Timeline', icon: <HistoryIcon size={18} />, component: <HistoryTimeline onViewDetails={(name) => {}} /> },
    { id: 'ancient', name: 'Ancient India', icon: <BookOpen size={18} />, component: <AncientIndia /> },
    { id: 'medieval', name: 'Medieval India', icon: <BookOpen size={18} />, component: <MedievalIndia /> },
    { id: 'modern', name: 'Modern India', icon: <BookOpen size={18} />, component: <ModernIndia /> },
  ],
  geography: [
    { id: 'physiographic', name: 'Physiographic Divisions', icon: <MapIcon size={18} />, component: <GeographyMap initialView="physiographic" /> },
    { id: 'rivers', name: 'River Systems', icon: <MapIcon size={18} />, component: <GeographyMap initialView="rivers" /> },
    { id: 'climate', name: 'Climate Zones', icon: <MapIcon size={18} />, component: <GeographyMap initialView="climate" /> },
    { id: 'soil', name: 'Soil Types', icon: <Leaf size={18} />, component: <SubjectPage title="Soil Types" subTopics={{ types: { title: 'Soil Types', details: 'Alluvial, Black, Red, Laterite, etc.' } }} /> },
    { id: 'vegetation', name: 'Vegetation', icon: <Leaf size={18} />, component: <SubjectPage title="Vegetation" subTopics={{ veg: { title: 'Vegetation', details: 'Tropical evergreen, deciduous, etc.' } }} /> },
  ],
  economy: [
    { id: 'growth', name: 'Economic Growth', icon: <TrendingUp size={18} />, component: <SubjectPage title="Economic Growth" subTopics={{ growth: { title: 'Growth', details: 'GDP, inflation, and development.' } }} /> },
    { id: 'flow', name: 'Economic Flow', icon: <TrendingUp size={18} />, component: <EconomicFlow /> },
    { id: 'trade-analysis', name: 'Trade Analysis', icon: <Landmark size={18} />, component: <TradeAnalysis /> },
    { id: 'trade-overview', name: 'Trade Overview', icon: <Globe size={18} />, component: <TradeOverview /> },
    { id: 'banking', name: 'Banking System', icon: <Landmark size={18} />, component: <BankingSystem /> },
    { id: 'fiscal', name: 'Fiscal Policy', icon: <FileText size={18} />, component: <FiscalPolicy /> },
    { id: 'industry', name: 'Industry', icon: <Landmark size={18} />, component: <Industry /> },
  ],
  environment: [
    { id: 'ecosystems', name: 'Ecosystems', icon: <Leaf size={18} />, component: <Ecosystems /> },
    { id: 'biodiversity', name: 'Biodiversity', icon: <Leaf size={18} />, component: <Biodiversity /> },
    { id: 'climate', name: 'Climate Change', icon: <AlertTriangle size={18} />, component: <ClimateChange /> },
    { id: 'pollution', name: 'Pollution', icon: <AlertTriangle size={18} />, component: <Pollution /> },
    { id: 'laws', name: 'Environmental Laws', icon: <AlertTriangle size={18} />, component: <SubjectPage title="Environmental Laws" subTopics={{ laws: { title: 'Laws', details: 'Wildlife Protection Act, Environment Protection Act, etc.' } }} /> },
  ],
  science: [
    { id: 'ai', name: 'AI & Robotics', icon: <BrainCircuit size={18} />, component: <AIAndRobotics /> },
    { id: 'comm', name: 'Communication Tech', icon: <Wifi size={18} />, component: <CommunicationTech /> },
    { id: 'cyber', name: 'Cybersecurity', icon: <ShieldCheck size={18} />, component: <Cybersecurity /> },
    { id: 'physics', name: 'Physics', icon: <Atom size={18} />, component: <Physics /> },
    { id: 'chemistry', name: 'Chemistry', icon: <Atom size={18} />, component: <Chemistry /> },
    { id: 'biology', name: 'Biology', icon: <Atom size={18} />, component: <Biology /> },
  ],
};

export default function ContentGraph() {
  const [activeSubject, setActiveSubject] = useState<Subject>('polity');
  const [activeTabId, setActiveTabId] = useState<string>(subjectConfig[activeSubject][0]?.id || '');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const subjects: { id: Subject; name: string }[] = [
    { id: 'polity', name: 'Polity' },
    { id: 'history', name: 'History' },
    { id: 'geography', name: 'Geography' },
    { id: 'economy', name: 'Economy' },
    { id: 'environment', name: 'Environment' },
    { id: 'science', name: 'Science' },
  ];

  const currentTabs = subjectConfig[activeSubject];
  
  let activeComponent;
  if (!currentTabs || currentTabs.length === 0) {
    activeComponent = (
      <div className="p-8 text-center text-gray-500 flex flex-col items-center justify-center h-full">
        <AlertTriangle size={48} className="mb-4 text-yellow-500" />
        <h2 className="text-xl font-bold mb-2">No Content Available</h2>
        <p>We are currently updating the content for this subject. Please check back later.</p>
      </div>
    );
  } else {
    const activeTab = currentTabs.find(t => t.id === activeTabId);
    if (!activeTab || !activeTab.component) {
      activeComponent = (
        <div className="p-8 text-center text-gray-500 flex flex-col items-center justify-center h-full">
          <AlertTriangle size={48} className="mb-4 text-yellow-500" />
          <h2 className="text-xl font-bold mb-2">Visualization Missing</h2>
          <p>The requested visualization is not available at the moment.</p>
        </div>
      );
    } else {
      activeComponent = activeTab.component;
    }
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
                  setActiveTabId(subjectConfig[subject.id as Subject][0]?.id || '');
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
                  {subjectConfig[subject.id as Subject].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTabId(tab.id);
                        if (window.innerWidth < 768) setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTabId === tab.id ? 'bg-gray-100' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                      style={activeTabId === tab.id ? { color: subjectColors[subject.id], backgroundColor: `${subjectColors[subject.id]}10` } : {}}
                    >
                      {tab.icon}
                      {tab.name}
                    </button>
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
                  setActiveTabId('practice');
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTabId === 'practice' ? 'bg-[#2D8F6F]/10 text-[#2D8F6F]' : 'text-gray-600 hover:bg-gray-50'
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
          <div className="max-w-6xl mx-auto h-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {activeTabId === 'practice' ? <PracticeEngine /> : activeComponent}
          </div>
        </div>
      </div>
    </div>
  );
}
