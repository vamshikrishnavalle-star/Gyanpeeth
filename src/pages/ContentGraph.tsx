import { useState } from 'react';
import { BookOpen, BrainCircuit, Scale, FileText, ArrowLeft, Edit3, AlertTriangle, Map as MapIcon, ChevronDown, TrendingUp, Landmark, Leaf, Atom, History as HistoryIcon, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import ConstitutionalTree from '../components/polity/ConstitutionalTree';
import BillLifecycle from '../components/polity/BillLifecycle';
import FederalStructure from '../components/polity/FederalStructure';
import AmendmentProcess from '../components/polity/AmendmentProcess';
import EmergencyProvisions from '../components/polity/EmergencyProvisions';
import PracticeEngine from '../components/polity/PracticeEngine';
import ConstitutionalMap from '../components/polity/ConstitutionalMap';
import HistoryTimeline from '../components/history/HistoryTimeline';
import GeographyMap from '../components/geography/GeographyMap';
import EconomicFlow from '../components/economy/EconomicFlow';
import TradeAnalysis from '../components/economy/TradeAnalysis';
import TradeOverview from '../components/economy/TradeOverview';
import BankingSystem from '../components/economy/BankingSystem';
import FiscalPolicy from '../components/economy/FiscalPolicy';
import Ecosystems from '../components/environment/Ecosystems';
import Biodiversity from '../components/environment/Biodiversity';
import ClimateChange from '../components/environment/ClimateChange';
import Pollution from '../components/environment/Pollution';
import Physics from '../components/science/Physics';
import Chemistry from '../components/science/Chemistry';
import Biology from '../components/science/Biology';
import Technology from '../components/science/Technology';

type Subject = 'polity' | 'history' | 'geography' | 'economy' | 'environment' | 'science';

import AncientIndia from '../components/history/AncientIndia';
import MedievalIndia from '../components/history/MedievalIndia';
import ModernIndia from '../components/history/ModernIndia';

const Placeholder = ({ name }: { name: string }) => <div className="p-8"><h2 className="text-2xl font-bold">{name}</h2><p>Visualization coming soon.</p></div>;

const subjectConfig: Record<Subject, { id: string; name: string; icon: React.ReactNode; component: React.ReactNode }[]> = {
  polity: [
    { id: 'tree', name: 'Constitutional Tree', icon: <BookOpen size={18} />, component: <ConstitutionalTree /> },
    { id: 'bill', name: 'Bill Lifecycle', icon: <FileText size={18} />, component: <BillLifecycle /> },
    { id: 'federal', name: 'Federal Structure', icon: <Scale size={18} />, component: <FederalStructure /> },
    { id: 'amendment', name: 'Amendment Process', icon: <Edit3 size={18} />, component: <AmendmentProcess /> },
    { id: 'emergency', name: 'Emergency Provisions', icon: <AlertTriangle size={18} />, component: <EmergencyProvisions /> },
    { id: 'map', name: 'Constitutional Map', icon: <MapIcon size={18} />, component: <ConstitutionalMap /> },
  ],
  history: [
    { id: 'timeline', name: 'History Timeline', icon: <HistoryIcon size={18} />, component: <HistoryTimeline /> },
    { id: 'ancient', name: 'Ancient India', icon: <BookOpen size={18} />, component: <AncientIndia /> },
    { id: 'medieval', name: 'Medieval India', icon: <BookOpen size={18} />, component: <MedievalIndia /> },
    { id: 'modern', name: 'Modern India', icon: <BookOpen size={18} />, component: <ModernIndia /> },
  ],
  geography: [
    { id: 'map', name: 'Geography Map', icon: <MapIcon size={18} />, component: <GeographyMap /> },
  ],
  economy: [
    { id: 'flow', name: 'Economic Flow', icon: <TrendingUp size={18} />, component: <EconomicFlow /> },
    { id: 'trade-analysis', name: 'Trade Analysis', icon: <Landmark size={18} />, component: <TradeAnalysis /> },
    { id: 'trade-overview', name: 'Trade Overview', icon: <Globe size={18} />, component: <TradeOverview /> },
    { id: 'banking', name: 'Banking System', icon: <Landmark size={18} />, component: <BankingSystem /> },
    { id: 'fiscal', name: 'Fiscal Policy', icon: <FileText size={18} />, component: <FiscalPolicy /> },
  ],
  environment: [
    { id: 'ecosystems', name: 'Ecosystems', icon: <Leaf size={18} />, component: <Ecosystems /> },
    { id: 'biodiversity', name: 'Biodiversity', icon: <Leaf size={18} />, component: <Biodiversity /> },
    { id: 'climate', name: 'Climate Change', icon: <AlertTriangle size={18} />, component: <ClimateChange /> },
    { id: 'pollution', name: 'Pollution', icon: <AlertTriangle size={18} />, component: <Pollution /> },
  ],
  science: [
    { id: 'physics', name: 'Physics', icon: <Atom size={18} />, component: <Physics /> },
    { id: 'chemistry', name: 'Chemistry', icon: <Atom size={18} />, component: <Chemistry /> },
    { id: 'biology', name: 'Biology', icon: <Atom size={18} />, component: <Biology /> },
    { id: 'tech', name: 'Technology', icon: <BrainCircuit size={18} />, component: <Technology /> },
  ],
};

export default function ContentGraph() {
  const [activeSubject, setActiveSubject] = useState<Subject>('polity');
  const [activeTabId, setActiveTabId] = useState<string>(subjectConfig[activeSubject][0]?.id || '');

  const subjects: { id: Subject; name: string }[] = [
    { id: 'polity', name: 'Polity' },
    { id: 'history', name: 'History' },
    { id: 'geography', name: 'Geography' },
    { id: 'economy', name: 'Economy' },
    { id: 'environment', name: 'Environment' },
    { id: 'science', name: 'Science' },
  ];

  const currentTabs = subjectConfig[activeSubject];
  const activeComponent = currentTabs.find(t => t.id === activeTabId)?.component || <div>Select a visualization</div>;

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-[#1A1A1F] flex items-center gap-2">
              <Scale className="text-[#C45D30]" size={24} />
              {subjects.find(s => s.id === activeSubject)?.name} Content Graph
            </h1>
            <p className="text-sm text-gray-500">Interactive visualizations & AI Practice</p>
          </div>
        </div>
        <div className="relative">
          <select
            value={activeSubject}
            onChange={(e) => {
              const newSubject = e.target.value as Subject;
              setActiveSubject(newSubject);
              setActiveTabId(subjectConfig[newSubject][0]?.id || '');
            }}
            className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C45D30]"
          >
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <ChevronDown className="absolute right-2 top-2.5 text-gray-500" size={16} />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
          <div className="p-4">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Visualizations</h2>
            <nav className="space-y-1">
              {currentTabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTabId === tab.id ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-4 border-t border-gray-100">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Assessment</h2>
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTabId('practice')}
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
        <div className="flex-1 overflow-auto bg-[#FAFAF7] p-6">
          <div className="max-w-6xl mx-auto h-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {activeTabId === 'practice' ? <PracticeEngine /> : activeComponent}
          </div>
        </div>
      </div>
    </div>
  );
}
