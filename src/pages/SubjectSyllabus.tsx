import { useParams, Link } from 'react-router-dom';
import { SYLLABUS_DATA } from '../lib/syllabus';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function SubjectSyllabus() {
  const { subject } = useParams<{ subject: string }>();
  const data = SYLLABUS_DATA.find(s => 
    s.subject.toLowerCase().replace(' & ', '-') === subject?.toLowerCase()
  );

  if (!data) {
    return <div className="p-6">Subject not found</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7] p-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <BookOpen className="text-[#C45D30]" size={32} />
          {data.subject} - Visual Syllabus
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.topics.map((topic, i) => (
            <Link 
              key={i} 
              to={`/syllabus/${subject}/${topic.name.toLowerCase().replace(/ /g, '-')}`}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-gray-900">{topic.name}</h3>
                <span className="text-sm font-bold text-[#C45D30]">{topic.mastery}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                <div className="bg-[#C45D30] h-2 rounded-full" style={{ width: `${topic.mastery}%` }}></div>
              </div>
              {topic.upscRelevance && (
                <div className="text-xs text-gray-600 space-y-1">
                  <p><span className="font-bold">UPSC Relevance:</span> {topic.upscRelevance}</p>
                  <p><span className="font-bold">Trend:</span> {topic.upscTrend}</p>
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
