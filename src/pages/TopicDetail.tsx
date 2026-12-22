import { useParams, Link } from 'react-router-dom';
import { SYLLABUS_DATA } from '../lib/syllabus';
import { ArrowLeft, BookOpen, ExternalLink, Calendar } from 'lucide-react';
import TopicImageFrame from '../components/common/TopicImageFrame';

export default function TopicDetail() {
  const { subject, topicName } = useParams<{ subject: string; topicName: string }>();
  
  const subjectData = SYLLABUS_DATA.find(s => 
    s.subject.toLowerCase().replace(' & ', '-') === subject?.toLowerCase()
  );
  
  const topic = subjectData?.topics.find(t => 
    t.name.toLowerCase().replace(/ /g, '-') === topicName?.toLowerCase()
  );

  if (!topic || !topic.details) {
    return <div className="p-6">Topic details not found</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7] p-6">
      <div className="max-w-4xl mx-auto">
        <Link to={`/syllabus/${subject}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6">
          <ArrowLeft size={20} /> Back to {subjectData?.subject} Syllabus
        </Link>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 pb-0">
            <TopicImageFrame
              url={topic.details.visuals}
              caption={topic.name}
              heightClass="h-96 sm:h-[30rem] lg:h-[34rem]"
              showCaption={false}
              interactive={true}
            />
          </div>
          <div className="p-8">
            <h1 className="text-4xl font-bold mb-4">{topic.name}</h1>
            <p className="text-lg text-gray-700 mb-6">{topic.details.overview}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <BookOpen className="text-[#C45D30]" size={24} /> Key Concepts
                </h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  {(topic.details.keyConcepts || []).map((concept, i) => <li key={i}>{concept}</li>)}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <ExternalLink className="text-[#C45D30]" size={24} /> Resources
                </h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  {(topic.details.resources || []).map((resource, i) => <li key={i}>{resource}</li>)}
                </ul>
              </div>
            </div>

            {topic.details.subTopics && (
              <div className="mt-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Calendar className="text-[#C45D30]" size={24} /> Timeline
                </h2>
                <div className="space-y-4">
                  {topic.details.subTopics.map((sub, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="font-bold text-[#C45D30] min-w-[150px]">{sub.articles}</div>
                      <div>
                        <h3 className="font-bold">{sub.name}</h3>
                        <p className="text-gray-600">{sub.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
