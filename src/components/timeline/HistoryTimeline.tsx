import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { useVisualStore } from '../../stores/visualStore';

// Mock data for Indian History Dynasties
interface Dynasty {
  id: string;
  name: string;
  start: number;
  end: number;
  region: string;
  pyqCount: number;
  era: 'Ancient' | 'Medieval' | 'Modern';
}

const DYNASTIES: Dynasty[] = [
  { id: 'ivc', name: 'Indus Valley', start: -3300, end: -1300, region: 'North-West', pyqCount: 12, era: 'Ancient' },
  { id: 'vedic', name: 'Vedic Period', start: -1500, end: -500, region: 'North', pyqCount: 8, era: 'Ancient' },
  { id: 'maurya', name: 'Mauryan Empire', start: -322, end: -185, region: 'Pan-India', pyqCount: 15, era: 'Ancient' },
  { id: 'gupta', name: 'Gupta Empire', start: 319, end: 543, region: 'North', pyqCount: 18, era: 'Ancient' },
  { id: 'chola', name: 'Chola Empire', start: 300, end: 1279, region: 'South', pyqCount: 14, era: 'Medieval' },
  { id: 'delhi', name: 'Delhi Sultanate', start: 1206, end: 1526, region: 'North', pyqCount: 10, era: 'Medieval' },
  { id: 'mughal', name: 'Mughal Empire', start: 1526, end: 1857, region: 'Pan-India', pyqCount: 22, era: 'Medieval' },
  { id: 'maratha', name: 'Maratha Empire', start: 1674, end: 1818, region: 'Deccan', pyqCount: 9, era: 'Modern' },
  { id: 'british', name: 'British Raj', start: 1858, end: 1947, region: 'Pan-India', pyqCount: 35, era: 'Modern' },
];

const REGIONS = ['North-West', 'North', 'Pan-India', 'Deccan', 'South'];
const ERAS = ['All', 'Ancient', 'Medieval', 'Modern'] as const;

export default function HistoryTimeline() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [filterEra, setFilterEra] = useState<typeof ERAS[number]>('All');
  const { setSelectedEra, setSelectedEntity, selectedEntity, setLayerActive } = useVisualStore();

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const filteredDynasties = filterEra === 'All' 
      ? DYNASTIES 
      : DYNASTIES.filter(d => d.era === filterEra);

    const renderTimeline = () => {
      const width = containerRef.current?.clientWidth || 800;
      const height = containerRef.current?.clientHeight || 200;
      const margin = { top: 20, right: 30, bottom: 30, left: 100 };

      // Clear previous render
      d3.select(svgRef.current).selectAll('*').remove();

      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height)
        .style('background', 'transparent');

      // Scales
      const xScale = d3.scaleLinear()
        .domain([-3500, 2000])
        .range([margin.left, width - margin.right]);

      const yScale = d3.scaleBand()
        .domain(REGIONS)
        .range([margin.top, height - margin.bottom])
        .padding(0.3); // Increased padding for sleeker bars

      // Axes
      const xAxis = d3.axisBottom(xScale)
        .tickFormat(d => {
          const val = Number(d);
          return val < 0 ? `${Math.abs(val)} BCE` : `${val} CE`;
        })
        .ticks(10)
        .tickSizeOuter(0);

      const xAxisGroup = svg.append('g')
        .attr('transform', `translate(0,${height - margin.bottom})`)
        .call(xAxis)
        .attr('class', 'text-gray-400 font-mono text-xs')
        .call(g => g.select('.domain').attr('stroke', '#E5E7EB'))
        .call(g => g.selectAll('.tick line').attr('stroke', '#E5E7EB'));

      // Custom Y Axis (Regions) for perfect alignment
      const yAxisGroup = svg.append('g');
      
      REGIONS.forEach(region => {
        const yPos = (yScale(region) || 0) + yScale.bandwidth() / 2;
        yAxisGroup.append('text')
          .attr('x', margin.left - 15)
          .attr('y', yPos)
          .attr('text-anchor', 'end')
          .attr('dominant-baseline', 'middle')
          .attr('class', 'text-xs font-medium text-gray-600 font-sans')
          .text(region);
      });

      // Tooltip
      d3.select(containerRef.current).selectAll('.timeline-tooltip').remove();
      const tooltip = d3.select(containerRef.current)
        .append('div')
        .attr('class', 'timeline-tooltip absolute hidden bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-xl border border-gray-100 text-sm z-50 pointer-events-none transition-opacity duration-200')
        .style('transform', 'translate(-50%, -100%)')
        .style('margin-top', '-12px');

      // Draw Swimlanes (Background tracks)
      svg.append('g')
        .selectAll('rect')
        .data(REGIONS)
        .join('rect')
        .attr('x', margin.left)
        .attr('y', d => yScale(d) || 0)
        .attr('width', width - margin.left - margin.right)
        .attr('height', yScale.bandwidth())
        .attr('fill', '#F3F4F6')
        .attr('opacity', 0.6)
        .attr('rx', yScale.bandwidth() / 2);

      // Clip Path for bars
      svg.append('defs').append('clipPath')
        .attr('id', 'timeline-clip')
        .append('rect')
        .attr('x', margin.left)
        .attr('y', 0)
        .attr('width', width - margin.left - margin.right)
        .attr('height', height);

      const barsContainer = svg.append('g')
        .attr('clip-path', 'url(#timeline-clip)');

      // Draw Dynasty Bars
      const bars = barsContainer
        .selectAll('g')
        .data(filteredDynasties)
        .join('g')
        .attr('id', d => `dynasty-${d.id}`)
        .attr('transform', d => `translate(${xScale(d.start)}, ${yScale(d.region) || 0})`);

      bars.append('rect')
        .attr('width', (d) => Math.max(8, xScale((d as Dynasty).end) - xScale((d as Dynasty).start)))
        .attr('height', yScale.bandwidth())
        .attr('fill', (d) => (d as Dynasty).id === selectedEntity ? '#C45D30' : '#E28B61')
        .attr('stroke', (d) => (d as Dynasty).id === selectedEntity ? '#8A3B18' : 'none')
        .attr('stroke-width', 2)
        .attr('rx', yScale.bandwidth() / 2)
        .attr('class', 'cursor-pointer transition-all duration-300 hover:fill-[#C45D30]')
        .on('mouseover', function(event, d) {
          const dynasty = d as Dynasty;
          if (dynasty.id !== selectedEntity) d3.select(this).attr('fill', '#C45D30');
          tooltip.style('display', 'block').style('opacity', 1)
            .html(`
              <div class="font-bold text-gray-900">${dynasty.name}</div>
              <div class="text-gray-500 text-xs mb-2 font-mono">${dynasty.start < 0 ? Math.abs(dynasty.start) + ' BCE' : dynasty.start + ' CE'} - ${dynasty.end < 0 ? Math.abs(dynasty.end) + ' BCE' : dynasty.end + ' CE'}</div>
              <div class="flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md w-fit border border-amber-100">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                ${dynasty.pyqCount} PYQs
              </div>
            `);
        })
        .on('mousemove', function(event) {
          const [x, y] = d3.pointer(event, containerRef.current);
          tooltip.style('left', `${x}px`).style('top', `${y}px`);
        })
        .on('mouseout', function(event, d) {
          const dynasty = d as Dynasty;
          if (dynasty.id !== selectedEntity) d3.select(this).attr('fill', '#E28B61');
          tooltip.style('opacity', 0);
          setTimeout(() => tooltip.style('display', 'none'), 200);
        })
        .on('click', (event, d) => {
          const dynasty = d as Dynasty;
          if (selectedEntity === dynasty.id) {
            setSelectedEra(null);
            setSelectedEntity(null);
          } else {
            setSelectedEra([dynasty.start, dynasty.end]);
            setSelectedEntity(dynasty.id);
            setLayerActive('historical', true);
          }
        });

      // Add labels inside bars if wide enough
      bars.append('text')
        .attr('x', 10)
        .attr('y', yScale.bandwidth() / 2)
        .attr('dy', '0.35em')
        .attr('fill', 'white')
        .attr('font-size', '11px')
        .attr('font-weight', '600')
        .attr('class', 'pointer-events-none drop-shadow-sm')
        .text(d => {
          const dynasty = d as Dynasty;
          const barWidth = xScale(dynasty.end) - xScale(dynasty.start);
          return barWidth > 80 ? dynasty.name : '';
        });

      // Add PYQ indicators (little dots above the bars)
      bars.append('circle')
        .attr('cx', d => (xScale((d as Dynasty).end) - xScale((d as Dynasty).start)) / 2)
        .attr('cy', -6)
        .attr('r', 3.5)
        .attr('fill', '#F59E0B')
        .attr('stroke', '#FFF')
        .attr('stroke-width', 1.5)
        .attr('class', 'pointer-events-none shadow-sm')
        .attr('display', d => (d as Dynasty).pyqCount > 15 ? 'block' : 'none');

      // Zoom and Pan behavior
      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([1, 10])
        .translateExtent([[margin.left, 0], [width - margin.right, height]])
        .extent([[margin.left, 0], [width - margin.right, height]])
        .on('zoom', (event) => {
          const newXScale = event.transform.rescaleX(xScale);
          
          // Update X Axis
          xAxisGroup.call(xAxis.scale(newXScale))
            .call(g => g.select('.domain').attr('stroke', '#E5E7EB'))
            .call(g => g.selectAll('.tick line').attr('stroke', '#E5E7EB'));
            
          // Update Bars
          bars.attr('transform', d => `translate(${newXScale((d as Dynasty).start)}, ${yScale((d as Dynasty).region) || 0})`);
          
          bars.selectAll('rect')
            .attr('width', d => Math.max(8, newXScale((d as Dynasty).end) - newXScale((d as Dynasty).start)));
            
          bars.selectAll('text')
            .text(d => {
              const dynasty = d as Dynasty;
              const barWidth = newXScale(dynasty.end) - newXScale(dynasty.start);
              return barWidth > 80 ? dynasty.name : '';
            });
            
          bars.selectAll('circle')
            .attr('cx', d => (newXScale((d as Dynasty).end) - newXScale((d as Dynasty).start)) / 2);
        });

      svg.call(zoom);

      // Handle background click to clear selection
      svg.on('click', (event) => {
        if (event.target.tagName === 'svg' || (event.target.tagName === 'rect' && d3.select(event.target).attr('fill') === '#F3F4F6')) {
          setSelectedEra(null);
          setSelectedEntity(null);
        }
      });
    };

    renderTimeline();

    const resizeObserver = new ResizeObserver(() => {
      renderTimeline();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [selectedEntity, filterEra]);

  return (
    <div ref={containerRef} className="w-full relative h-full flex flex-col">
      <div className="flex gap-2 p-2">
        {ERAS.map(era => (
          <button 
            key={era} 
            onClick={() => setFilterEra(era)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${filterEra === era ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            {era}
          </button>
        ))}
      </div>
      <svg ref={svgRef} className="w-full flex-1" />
    </div>
  );
}
