import { useState } from 'react';
import { BookOpen, BrainCircuit, Scale, FileText, ArrowLeft, Edit3, AlertTriangle, Map as MapIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import ConstitutionalTree from '../components/polity/ConstitutionalTree';
import BillLifecycle from '../components/polity/BillLifecycle';
import FederalStructure from '../components/polity/FederalStructure';
import AmendmentProcess from '../components/polity/AmendmentProcess';
import EmergencyProvisions from '../components/polity/EmergencyProvisions';
import PracticeEngine from '../components/polity/PracticeEngine';
import ConstitutionalMap from '../components/polity/ConstitutionalMap';

type Tab = 'tree' | 'bill' | 'federal' | 'amendment' | 'emergency' | 'practice' | 'map';

export default function ContentGraph() {
  const [activeTab, setActiveTab] = useState<Tab>('tree');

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
              Polity Content Graph
            </h1>
            <p className="text-sm text-gray-500">Interactive visualizations & AI Practice</p>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
          <div className="p-4">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Visualizations</h2>
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('tree')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'tree' ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <BookOpen size={18} />
                Constitutional Tree
              </button>
              <button
                onClick={() => setActiveTab('bill')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'bill' ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <FileText size={18} />
                Bill Lifecycle
              </button>
              <button
                onClick={() => setActiveTab('federal')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'federal' ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Scale size={18} />
                Federal Structure
              </button>
              <button
                onClick={() => setActiveTab('amendment')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'amendment' ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Edit3 size={18} />
                Amendment Process
              </button>
              <button
                onClick={() => setActiveTab('emergency')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'emergency' ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <AlertTriangle size={18} />
                Emergency Provisions
              </button>
              <button
                onClick={() => setActiveTab('map')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'map' ? 'bg-[#C45D30]/10 text-[#C45D30]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MapIcon size={18} />
                Constitutional Map
              </button>
            </nav>
          </div>

          <div className="p-4 border-t border-gray-100">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Assessment</h2>
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('practice')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'practice' ? 'bg-[#2D8F6F]/10 text-[#2D8F6F]' : 'text-gray-600 hover:bg-gray-50'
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
            {activeTab === 'tree' && <ConstitutionalTree />}
            {activeTab === 'bill' && <BillLifecycle />}
            {activeTab === 'federal' && <FederalStructure />}
            {activeTab === 'amendment' && <AmendmentProcess />}
            {activeTab === 'emergency' && <EmergencyProvisions />}
            {activeTab === 'map' && <ConstitutionalMap />}
            {activeTab === 'practice' && <PracticeEngine />}
          </div>
        </div>
      </div>
    </div>
  );
}
