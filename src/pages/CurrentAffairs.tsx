import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Newspaper, Search, Loader2, Calendar, FileText, Download, BookOpen, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';
import jsPDF from 'jspdf';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export default function CurrentAffairs() {
  const [briefs, setBriefs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [generatingPDF, setGeneratingPDF] = useState(false);

  useEffect(() => {
    generateDailyBrief();
  }, []);

  const generateDailyBrief = async () => {
    setLoading(true);
    try {
      const prompt = `
        Generate a daily current affairs brief for UPSC aspirants.
        Focus on The Hindu and Indian Express editorials from the last 24 hours.
        Return a JSON array of objects, where each object represents a news item:
        [
          {
            "title": "string",
            "category": "Polity" | "Economy" | "Environment" | "IR" | "Science",
            "summary": "string (100 words)",
            "upscRelevance": "string (GS Paper 1/2/3/4 and topic)",
            "source": "string",
            "keyEntities": ["string"],
            "syllabusLink": "string"
          }
        ]
        Provide 5 items.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          tools: [{ googleSearch: {} }]
        }
      });

      const result = JSON.parse(response.text || '[]');
      setBriefs(result);
    } catch (error) {
      console.error('Failed to generate brief:', error);
      // Fallback data
      setBriefs([
        {
          title: "RBI maintains status quo on repo rate at 6.5%",
          category: "Economy",
          summary: "The Monetary Policy Committee (MPC) of the Reserve Bank of India (RBI) has decided to keep the repo rate unchanged at 6.5% for the sixth consecutive time. The decision was taken with a 5:1 majority. The RBI has also maintained its 'withdrawal of accommodation' stance.",
          upscRelevance: "GS Paper 3: Indian Economy and issues relating to planning, mobilization, of resources, growth, development and employment.",
          source: "The Hindu",
          keyEntities: ["RBI", "MPC", "Repo Rate"],
          syllabusLink: "Banking"
        },
        {
          title: "New Ramsar sites added in Tamil Nadu",
          category: "Environment",
          summary: "India has added five more wetlands to the list of Ramsar sites, bringing the total number of such sites in the country to 80. Three of the new sites are in Tamil Nadu and two in Karnataka. This highlights India's commitment to wetland conservation.",
          upscRelevance: "GS Paper 3: Conservation, environmental pollution and degradation, environmental impact assessment.",
          source: "Indian Express",
          keyEntities: ["Ramsar Sites", "Tamil Nadu", "Karnataka"],
          syllabusLink: "Conservation"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    setGeneratingPDF(true);
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Daily Current Affairs Brief", 10, 15);
    doc.setFontSize(12);
    
    briefs.forEach((brief, index) => {
      const y = 30 + (index * 60);
      doc.setFont('helvetica', 'bold');
      doc.text(`${index + 1}. ${brief.title}`, 10, y);
      doc.setFont('helvetica', 'normal');
      doc.text(`Category: ${brief.category} | Source: ${brief.source}`, 10, y + 7);
      doc.text(`Summary: ${brief.summary.substring(0, 150)}...`, 10, y + 14, { maxWidth: 180 });
      doc.text(`Entities: ${brief.keyEntities?.join(', ')}`, 10, y + 35);
    });
    
    doc.save('current-affairs.pdf');
    setGeneratingPDF(false);
  };

  const handleDownloadSinglePDF = (brief: any) => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    const titleLines = doc.splitTextToSize(brief.title, 180);
    doc.text(titleLines, 14, 20);
    
    let currentY = 20 + (titleLines.length * 7) + 5;
    
    // Meta info
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text(`Category: ${brief.category}   |   Source: ${brief.source}   |   Date: ${new Date().toLocaleDateString()}`, 14, currentY);
    
    currentY += 15;
    
    // Summary
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('AI Summary', 14, currentY);
    
    currentY += 7;
    doc.setFont('helvetica', 'normal');
    const summaryLines = doc.splitTextToSize(brief.summary, 180);
    doc.text(summaryLines, 14, currentY);
    
    currentY += (summaryLines.length * 6) + 10;
    
    // Key Entities
    if (brief.keyEntities && brief.keyEntities.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.text('Key Entities', 14, currentY);
      currentY += 7;
      doc.setFont('helvetica', 'normal');
      const entitiesText = brief.keyEntities.join(', ');
      const entitiesLines = doc.splitTextToSize(entitiesText, 180);
      doc.text(entitiesLines, 14, currentY);
      currentY += (entitiesLines.length * 6) + 10;
    }
    
    // UPSC Relevance
    if (brief.upscRelevance) {
      doc.setFont('helvetica', 'bold');
      doc.text('UPSC Relevance', 14, currentY);
      currentY += 7;
      doc.setFont('helvetica', 'normal');
      const relevanceLines = doc.splitTextToSize(brief.upscRelevance, 180);
      doc.text(relevanceLines, 14, currentY);
    }
    
    // Save
    const filename = `${brief.title.substring(0, 30).replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    doc.save(filename);
  };

  const filteredBriefs = briefs.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-12">
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft size={20} className="text-gray-600" />
            </Link>
            <h1 className="text-xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2">
              <Newspaper size={20} className="text-[#C45D30]" />
              Daily Current Affairs
            </h1>
          </div>
          <button 
            onClick={handleDownloadPDF}
            disabled={generatingPDF || loading}
            className="flex items-center gap-2 bg-[#FCEADE] text-[#C45D30] px-4 py-2 rounded-lg font-medium hover:bg-[#FAD8C3] transition-colors text-sm disabled:opacity-50"
          >
            {generatingPDF ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            Download PDF
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        
        {/* Search & Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search topics, keywords, or GS papers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#C45D30] focus:ring-1 focus:ring-[#C45D30] outline-none transition-all bg-white"
            />
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl border border-gray-200">
            <Calendar size={20} className="text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Today, {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={40} className="text-[#C45D30] animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Curating today's brief from The Hindu & Indian Express...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBriefs.map((brief, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 bg-[#F0E8FF] text-[#6B4FA0] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                      {brief.category}
                    </span>
                    <h2 className="text-xl font-bold text-[#1A1A1F] leading-tight mb-2">{brief.title}</h2>
                    <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                      <span className="flex items-center gap-1"><FileText size={14} /> {brief.source}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownloadSinglePDF(brief)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-medium transition-colors border border-gray-200 shrink-0"
                    title="Download Article as PDF"
                  >
                    <Download size={14} />
                    <span className="hidden sm:inline">Save PDF</span>
                  </button>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-6">
                  {brief.summary}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {brief.keyEntities?.map((entity: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                      {entity}
                    </span>
                  ))}
                </div>

                <div className="bg-[#FAFAF7] p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                  <div className="bg-[#E0E8F5] p-2 rounded-lg text-[#1E3A6D] shrink-0">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">UPSC Relevance</h4>
                    <p className="text-sm font-medium text-[#1A1A1F] mb-2">{brief.upscRelevance}</p>
                    <Link to={`/syllabus/${brief.syllabusLink}`} className="text-xs font-bold text-[#C45D30] flex items-center gap-1 hover:underline">
                      <LinkIcon size={12} /> Link to {brief.syllabusLink} Syllabus
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredBriefs.length === 0 && (
              <div className="text-center py-20 text-gray-500">
                No current affairs found matching your search.
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}
