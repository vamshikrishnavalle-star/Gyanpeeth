import { useState } from 'react';
import { GitBranch, ArrowRight } from 'lucide-react';

interface GraphNode {
  id: string;
  label: string;
  paper: string;
  color: string;
  x: number;
  y: number;
  subject: string;
  topicId: string;
  subTopicId: string;
  summary: string;
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
}

const NODES: GraphNode[] = [
  { id: 'fr', label: 'Art 21 / Privacy', paper: 'Polity GS-II', color: '#C45D30', x: 18, y: 24, subject: 'polity', topicId: 'rights', subTopicId: 'fr', summary: 'Puttaswamy judgment anchors fundamental privacy rights.' },
  { id: 'cyber', label: 'Cyber & DPDP Act', paper: 'Security GS-III', color: '#4A5568', x: 50, y: 18, subject: 'security', topicId: 'sec-main', subTopicId: 'cyber-sec', summary: 'Data protection, CERT-In & Critical Info Infrastructure.' },
  { id: 'gov', label: 'e-Gov & RTI', paper: 'Governance GS-II', color: '#0D6EFD', x: 82, y: 24, subject: 'governance', topicId: 'gov-main', subTopicId: 'egov', summary: 'Digital transparency balanced with citizen privacy.' },

  { id: 'dpsp', label: 'Art 48A DPSP', paper: 'Polity GS-II', color: '#C45D30', x: 18, y: 54, subject: 'polity', topicId: 'rights', subTopicId: 'dpsp', summary: 'State directive to protect forests & wildlife.' },
  { id: 'envlaws', label: 'WPA & EPA 1986', paper: 'Environment GS-III', color: '#1B7A4E', x: 50, y: 50, subject: 'environment', topicId: 'issues', subTopicId: 'laws', summary: 'Statutory backbone enforcing Art 48A.' },
  { id: 'climate', label: 'Net Zero & COP', paper: 'Environment GS-III', color: '#1B7A4E', x: 82, y: 54, subject: 'environment', topicId: 'issues', subTopicId: 'climate', summary: 'Global climate treaties & Panchamrit targets.' },

  { id: 'growth', label: 'GDP & Inflation', paper: 'Economy GS-III', color: '#C68B1E', x: 18, y: 82, subject: 'economy', topicId: 'macro', subTopicId: 'growth', summary: 'CPI targeting, inclusive growth & GVA.' },
  { id: 'ir', label: 'G20, QUAD & IMEC', paper: 'IR GS-II', color: '#2B6CB0', x: 50, y: 82, subject: 'ir', topicId: 'ir-main', subTopicId: 'foreign-policy', summary: 'Trade corridors, climate finance & diplomacy.' },
  { id: 'ethics', label: 'Ethics & Probity', paper: 'Ethics GS-IV', color: '#7C3AED', x: 82, y: 82, subject: 'ethics', topicId: 'ethics-main', subTopicId: 'nolan-ethics', summary: 'Nolan Principles guiding public policy decisions.' },
];

const EDGES: GraphEdge[] = [
  { from: 'fr', to: 'cyber', label: 'Data Privacy' },
  { from: 'cyber', to: 'gov', label: 'Digital State' },
  { from: 'dpsp', to: 'envlaws', label: 'Constitutional Mandate' },
  { from: 'envlaws', to: 'climate', label: 'Global Treaties' },
  { from: 'fr', to: 'dpsp', label: 'Minerva Mills Balance' },
  { from: 'growth', to: 'ir', label: 'Trade & Supply Chains' },
  { from: 'climate', to: 'ir', label: 'Climate Diplomacy' },
  { from: 'gov', to: 'ethics', label: 'Public Accountability' },
  { from: 'growth', to: 'dpsp', label: 'Welfare State' },
];

export default function MindMapView({
  onSelectNode,
}: {
  onSelectNode: (subject: string, topicId: string, subTopicId: string) => void;
}) {
  const [hovered, setHovered] = useState<GraphNode | null>(NODES[0]);

  return (
    <div className="p-6 sm:p-8 flex flex-col gap-5 h-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2">
            <GitBranch size={22} className="text-[#C45D30]" />
            Cross-Subject UPSC Concept Map
          </h2>
          <p className="text-sm text-gray-600 mt-0.5">
            Click any node to jump directly to its Deep Dive, Flashcards & Quiz module — great for Mains interlinking!
          </p>
        </div>
      </div>

      {/* Desktop Interactive Node-Edge Canvas */}
      <div className="hidden md:block relative flex-1 min-h-[420px] rounded-2xl bg-[#FAFAF7] border border-gray-200 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {EDGES.map((edge, idx) => {
            const a = NODES.find((n) => n.id === edge.from)!;
            const b = NODES.find((n) => n.id === edge.to)!;
            const isHi = hovered && (hovered.id === a.id || hovered.id === b.id);
            return (
              <line
                key={idx}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={isHi ? hovered.color : '#CBD5E1'}
                strokeWidth={isHi ? 0.6 : 0.35}
                strokeDasharray={isHi ? undefined : '1 1'}
              />
            );
          })}
        </svg>

        {NODES.map((node) => {
          const isSelected = hovered?.id === node.id;
          return (
            <button
              key={node.id}
              onMouseEnter={() => setHovered(node)}
              onClick={() => onSelectNode(node.subject, node.topicId, node.subTopicId)}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                borderColor: isSelected ? node.color : '#E5E7EB',
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-3.5 py-2.5 rounded-xl bg-white border-2 shadow-sm hover:shadow-md transition-all text-left w-40 lg:w-44 ${
                isSelected ? 'scale-105 z-10' : 'z-0'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: node.color }} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 truncate">
                  {node.paper}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#1A1A1F] leading-tight">{node.label}</div>
            </button>
          );
        })}
      </div>

      {/* Mobile Touch-Friendly Card Grid */}
      <div className="md:hidden grid grid-cols-1 gap-3">
        {NODES.map((node) => {
          const links = EDGES.filter((e) => e.from === node.id || e.to === node.id).map((e) => e.label);
          return (
            <button
              key={node.id}
              onClick={() => onSelectNode(node.subject, node.topicId, node.subTopicId)}
              className="w-full text-left bg-[#FAFAF7] border border-gray-200 rounded-2xl p-4 hover:border-gray-300 transition-colors"
              style={{ borderLeftWidth: '4px', borderLeftColor: node.color }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: node.color }}>
                  {node.paper}
                </span>
                <ArrowRight size={14} className="text-gray-400 shrink-0" />
              </div>
              <div className="text-base font-bold text-[#1A1A1F]">{node.label}</div>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">{node.summary}</p>
              {links.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {links.map((lbl, i) => (
                    <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-600">
                      ↔ {lbl}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {hovered && (
        <div className="p-4 rounded-2xl bg-white border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md text-white" style={{ backgroundColor: hovered.color }}>
                {hovered.paper}
              </span>
              <span className="text-sm font-bold text-[#1A1A1F]">{hovered.label}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">{hovered.summary}</p>
          </div>
          <button
            onClick={() => onSelectNode(hovered.subject, hovered.topicId, hovered.subTopicId)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white shrink-0 hover:opacity-90"
            style={{ backgroundColor: hovered.color }}
          >
            Open Module <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
