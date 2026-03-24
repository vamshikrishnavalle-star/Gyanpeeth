import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { motion } from 'motion/react';
import { PieChart as PieChartIcon, Lightbulb, Activity, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const timeData = [
  { name: 'History', value: 400 },
  { name: 'Geography', value: 300 },
  { name: 'Polity', value: 300 },
  { name: 'Economy', value: 200 },
];

const COLORS = ['#C45D30', '#1B7A4E', '#1E3A6D', '#C68B1E'];

export function SubjectTimeBreakdown() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full"
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
          <PieChartIcon size={18} />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Time Distribution</h3>
      </div>
      <div className="h-64 flex-1 min-h-[256px] overflow-hidden">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <PieChart>
            <Pie 
              data={timeData} 
              cx="50%" 
              cy="50%" 
              innerRadius={60} 
              outerRadius={80} 
              paddingAngle={5} 
              dataKey="value"
              stroke="none"
            >
              {timeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#111827', fontWeight: 'bold' }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', fontWeight: '500', color: '#4B5563' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function PerformanceInsights() {
  const insights = [
    { 
      title: 'Polity', 
      insight: 'Strong in Fundamental Rights, need improvement in Executive.',
      type: 'warning',
      icon: AlertCircle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100'
    },
    { 
      title: 'Geography', 
      insight: 'Excellent performance in Physical Geography.',
      type: 'success',
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100'
    },
    { 
      title: 'History', 
      insight: 'Consistent progress in Modern Indian History.',
      type: 'success',
      icon: TrendingUp,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-100'
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full"
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
          <Lightbulb size={18} />
        </div>
        <h3 className="text-lg font-bold text-gray-900">AI Insights</h3>
      </div>
      <div className="space-y-4 flex-1">
        {insights.map((item, i) => (
          <div key={i} className={`p-4 rounded-2xl border ${item.border} ${item.bg} flex gap-4 items-start`}>
            <div className={`mt-0.5 ${item.color}`}>
              <item.icon size={18} />
            </div>
            <div>
              <h4 className={`font-bold text-sm mb-1 ${item.color}`}>{item.title}</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{item.insight}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function StudyActivityHeatmap() {
  // Generate a more realistic looking heatmap data
  const weeks = 12;
  const daysPerWeek = 7;
  const heatmapData = Array.from({ length: weeks * daysPerWeek }, (_, i) => {
    // Randomize activity levels (0-4)
    const rand = Math.random();
    let level = 0;
    if (rand > 0.8) level = 4;
    else if (rand > 0.6) level = 3;
    else if (rand > 0.4) level = 2;
    else if (rand > 0.2) level = 1;
    
    return {
      day: i,
      level,
    };
  });

  const getLevelColor = (level: number) => {
    switch (level) {
      case 4: return 'bg-[#C45D30]'; // Darkest orange
      case 3: return 'bg-[#D67A52]';
      case 2: return 'bg-[#E89875]';
      case 1: return 'bg-[#FADBD0]'; // Lightest orange
      default: return 'bg-gray-100'; // Empty
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
            <Activity size={18} />
          </div>
          <h3 className="text-lg font-bold text-gray-900">Study Activity</h3>
        </div>
        <div className="text-sm font-bold text-gray-500">Last 12 Weeks</div>
      </div>
      
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[600px]">
          <div className="flex gap-2 mb-2">
            {/* Day labels */}
            <div className="flex flex-col gap-2 text-xs font-medium text-gray-400 pr-2 pt-6">
              <div className="h-3">Mon</div>
              <div className="h-3">Wed</div>
              <div className="h-3">Fri</div>
            </div>
            
            {/* Heatmap grid */}
            <div className="flex-1 flex flex-col gap-2">
              {/* Month labels (approximate) */}
              <div className="flex justify-between text-xs font-medium text-gray-400 mb-1 px-1">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
              </div>
              
              <div className="flex gap-2">
                {Array.from({ length: weeks }).map((_, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-2">
                    {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
                      const dataIndex = weekIndex * daysPerWeek + dayIndex;
                      const data = heatmapData[dataIndex];
                      return (
                        <div
                          key={dayIndex}
                          className={`w-3.5 h-3.5 rounded-sm ${getLevelColor(data.level)} hover:ring-2 hover:ring-offset-1 hover:ring-orange-300 transition-all cursor-pointer`}
                          title={`Activity level: ${data.level}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="flex items-center justify-end gap-2 mt-4 text-xs font-medium text-gray-500">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-gray-100"></div>
              <div className="w-3 h-3 rounded-sm bg-[#FADBD0]"></div>
              <div className="w-3 h-3 rounded-sm bg-[#E89875]"></div>
              <div className="w-3 h-3 rounded-sm bg-[#D67A52]"></div>
              <div className="w-3 h-3 rounded-sm bg-[#C45D30]"></div>
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
