import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { ArrowRight, GitBranch, BarChart3, Clock, Layers } from 'lucide-react';
import type { TopicDiagram as TopicDiagramSpec } from '../../data/upscTypes';

const PALETTE = ['#C45D30', '#1E3A6D', '#1B7A4E', '#C68B1E', '#6B4FA0', '#2D8F6F', '#D9534F'];

export default function TopicDiagram({ diagram, accent = '#C45D30' }: { diagram: TopicDiagramSpec; accent?: string }) {
  const Icon =
    diagram.type === 'bar' || diagram.type === 'pie'
      ? BarChart3
      : diagram.type === 'timeline'
      ? Clock
      : diagram.type === 'hierarchy'
      ? Layers
      : GitBranch;

  return (
    <div className="bg-[#FAFAF7] rounded-2xl p-5 border border-gray-200/80">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h5 className="text-base font-bold text-[#1A1A1F] flex items-center gap-2">
            <Icon size={18} style={{ color: accent }} />
            {diagram.title}
          </h5>
          <p className="text-sm text-gray-600 mt-0.5">{diagram.description}</p>
        </div>
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-gray-600 shrink-0">
          {diagram.type}
        </span>
      </div>

      {diagram.type === 'bar' && (
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={diagram.data} margin={{ top: 8, right: 12, left: -12, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis
                dataKey="name"
                tick={{ fill: '#374151', fontSize: 12 }}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={48}
              />
              <YAxis tick={{ fill: '#4B5563', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '10px', border: '1px solid #E5E7EB', fontSize: '14px' }}
                formatter={(val: any) => [`${val}${diagram.unit ? ` ${diagram.unit}` : ''}`, 'Value']}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} fill={accent}>
                {diagram.data.map((_, idx) => (
                  <Cell key={idx} fill={PALETTE[idx % PALETTE.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {diagram.type === 'pie' && (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={diagram.data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="48%"
                innerRadius={52}
                outerRadius={82}
                paddingAngle={3}
              >
                {diagram.data.map((_, idx) => (
                  <Cell key={idx} fill={PALETTE[idx % PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: '10px', border: '1px solid #E5E7EB', fontSize: '14px' }}
                formatter={(val: any) => [`${val}${diagram.unit ? ` ${diagram.unit}` : ''}`, 'Share']}
              />
              <Legend wrapperStyle={{ fontSize: '13px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {diagram.type === 'timeline' && (
        <div className="relative pl-4 border-l-2 border-gray-200 space-y-3 py-1">
          {diagram.data.map((item, idx) => (
            <div key={idx} className="relative bg-white rounded-xl p-3 border border-gray-100 shadow-xs">
              <span
                className="absolute -left-[23px] top-4 w-3 h-3 rounded-full border-2 border-white shadow-xs"
                style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
              />
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className="text-xs font-bold px-2.5 py-0.5 rounded-md text-white"
                  style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
                >
                  {String(item.period ?? '')}
                </span>
                <span className="text-base font-bold text-[#1A1A1F]">{String(item.label ?? '')}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{String(item.detail ?? '')}</p>
            </div>
          ))}
        </div>
      )}

      {diagram.type === 'hierarchy' && (
        <div className="flex flex-col items-center space-y-2">
          {diagram.data.map((item, idx) => (
            <div key={idx} className="w-full flex flex-col items-center">
              <div
                className="w-full rounded-xl p-3.5 bg-white border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                style={{ borderLeftWidth: '4px', borderLeftColor: PALETTE[idx % PALETTE.length] }}
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    {String(item.level ?? '')}
                  </span>
                  <div className="text-base font-bold text-[#1A1A1F]">{String(item.label ?? '')}</div>
                </div>
                <p className="text-sm text-gray-700 sm:text-right max-w-md">{String(item.detail ?? '')}</p>
              </div>
              {idx < diagram.data.length - 1 && (
                <div className="w-0.5 h-3 bg-gray-300" />
              )}
            </div>
          ))}
        </div>
      )}

      {diagram.type === 'flow' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {diagram.data.map((item, idx) => (
            <div key={idx} className="relative bg-white rounded-xl p-3 border border-gray-200 shadow-xs flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className="text-sm font-bold"
                  style={{ color: PALETTE[idx % PALETTE.length] }}
                >
                  {String(item.step ?? '')}
                </span>
                {idx < diagram.data.length - 1 && (
                  <ArrowRight size={15} className="text-gray-300 hidden sm:block shrink-0" />
                )}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{String(item.detail ?? '')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
