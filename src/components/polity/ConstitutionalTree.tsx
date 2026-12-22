import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface TreeNode {
  name: string;
  children?: TreeNode[];
  value?: number;
}

const data: TreeNode = {
  name: 'Constitution of India',
  children: [
    {
      name: 'Preamble',
      value: 1,
    },
    {
      name: 'Parts (25)',
      children: [
        { name: 'Part I: Union & Territory', value: 4 },
        { name: 'Part II: Citizenship', value: 7 },
        { name: 'Part III: Fundamental Rights', value: 24 },
        { name: 'Part IV: DPSP', value: 16 },
        { name: 'Part IVA: Fundamental Duties', value: 1 },
        { name: 'Part V: The Union', value: 100 },
        { name: 'Part VI: The States', value: 85 },
        { name: '...', value: 10 },
      ],
    },
    {
      name: 'Schedules (12)',
      children: [
        { name: '1st: States & Territories', value: 1 },
        { name: '2nd: Emoluments', value: 1 },
        { name: '3rd: Oaths', value: 1 },
        { name: '4th: Rajya Sabha Seats', value: 1 },
        { name: '5th: Scheduled Areas', value: 1 },
        { name: '6th: Tribal Areas', value: 1 },
        { name: '7th: Three Lists', value: 1 },
        { name: '8th: Languages', value: 1 },
        { name: '9th: Land Reforms', value: 1 },
        { name: '10th: Anti-Defection', value: 1 },
        { name: '11th: Panchayats', value: 1 },
        { name: '12th: Municipalities', value: 1 },
      ],
    },
  ],
};

export default function ConstitutionalTree() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const margin = { top: 40, right: 120, bottom: 40, left: 120 };

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const root = d3.hierarchy(data);
    const treeLayout = d3.tree<TreeNode>().size([height - margin.top - margin.bottom, width - margin.left - margin.right]);
    
    treeLayout(root);

    // Links
    svg.selectAll('.link')
      .data(root.links())
      .join('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', '#E5E7EB')
      .attr('stroke-width', 2)
      .attr('d', d3.linkHorizontal<d3.HierarchyPointLink<TreeNode>, d3.HierarchyPointNode<TreeNode>>()
        .x(d => d.y)
        .y(d => d.x)
      );

    // Nodes
    const node = svg.selectAll('.node')
      .data(root.descendants())
      .join('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.y},${d.x})`);

    node.append('circle')
      .attr('r', 6)
      .attr('fill', d => d.children ? '#C45D30' : '#2D8F6F')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .on('mouseover', function(event, d) {
        d3.select(this).attr('r', 10).attr('fill', '#1A1A1F');
        // Add a simple tooltip or highlight logic here
      })
      .on('mouseout', function(_event, d: d3.HierarchyPointNode<TreeNode>) {
        d3.select(this).attr('r', 6).attr('fill', d.children ? '#C45D30' : '#2D8F6F');
      });

    node.append('text')
      .attr('dy', '0.31em')
      .attr('x', d => d.children ? -10 : 10)
      .attr('text-anchor', d => d.children ? 'end' : 'start')
      .text(d => d.data.name)
      .attr('font-size', '12px')
      .attr('font-family', 'Inter, sans-serif')
      .attr('fill', '#4B5563')
      .clone(true).lower()
      .attr('stroke', 'white')
      .attr('stroke-width', 3);

    // Zoom
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        svg.attr('transform', event.transform);
      });

    const svgElement = d3.select(svgRef.current);
    svgElement.call(zoom);
    
    // Initial centering
    svgElement.call(zoom.transform, d3.zoomIdentity.translate(margin.left, margin.top));

    // Zoom controls
    const zoomIn = () => svgElement.transition().call(zoom.scaleBy, 1.2);
    const zoomOut = () => svgElement.transition().call(zoom.scaleBy, 0.8);
    const resetZoom = () => svgElement.transition().call(zoom.transform, d3.zoomIdentity.translate(margin.left, margin.top));

    // Expose controls to the component
    (svgRef.current as any).zoomIn = zoomIn;
    (svgRef.current as any).zoomOut = zoomOut;
    (svgRef.current as any).resetZoom = resetZoom;

  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">Constitutional Tree</h2>
          <p className="text-gray-500 mt-1">Interactive map of the Indian Constitution's structure.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => (svgRef.current as any)?.zoomIn()} className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">+</button>
          <button onClick={() => (svgRef.current as any)?.zoomOut()} className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">-</button>
          <button onClick={() => (svgRef.current as any)?.resetZoom()} className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Reset</button>
        </div>
      </div>
      <div ref={containerRef} className="flex-1 overflow-hidden bg-[#FAFAF7] cursor-grab active:cursor-grabbing">
        <svg ref={svgRef} className="w-full h-full" />
      </div>
    </div>
  );
}
