import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MessageSquare, Users, ThumbsUp, MessageCircle, Share2, Search, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Community() {
  const [activeTab, setActiveTab] = useState<'forum' | 'groups'>('forum');

  const posts = [
    {
      id: 1,
      author: 'Anjali Sharma',
      avatar: 'AS',
      time: '2 hours ago',
      title: 'Doubt regarding Article 368 vs Article 13',
      content: 'Can someone explain the exact difference in scope between the amending power under Article 368 and the definition of "law" under Article 13(2)? I am confused about the Kesavananda Bharati judgement implications here.',
      tags: ['Polity', 'Constitution', 'Mains'],
      likes: 24,
      comments: 8
    },
    {
      id: 2,
      author: 'Rahul Verma',
      avatar: 'RV',
      time: '5 hours ago',
      title: 'Best strategy for Environment & Ecology?',
      content: 'I have covered Shankar IAS but still finding the recent prelims questions very dynamic. Should I focus more on current affairs or stick to the static portion?',
      tags: ['Environment', 'Prelims Strategy'],
      likes: 45,
      comments: 15
    }
  ];

  const groups = [
    {
      id: 1,
      name: '2025 Prelims Target Group',
      members: 1240,
      description: 'Daily targets, MCQs, and accountability for UPSC CSE 2025 Prelims.',
      active: true
    },
    {
      id: 2,
      name: 'PSIR Optional Answer Writing',
      members: 450,
      description: 'Peer review and daily answer writing practice for Political Science and International Relations.',
      active: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-12">
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft size={20} className="text-gray-600" />
            </Link>
            <h1 className="text-xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2">
              <Users size={20} className="text-[#C45D30]" />
              Aspirant Community
            </h1>
          </div>
          <button className="flex items-center gap-2 bg-[#1A1A1F] text-white px-4 py-2 rounded-lg font-medium hover:bg-black transition-colors text-sm">
            <PlusCircle size={16} />
            <span className="hidden sm:inline">New Post</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        
        {/* Tabs & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('forum')}
              className={`flex-1 sm:flex-none py-2 px-6 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'forum' 
                  ? 'bg-white text-[#1A1A1F] shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <MessageSquare size={16} />
                Doubt Forum
              </div>
            </button>
            <button
              onClick={() => setActiveTab('groups')}
              className={`flex-1 sm:flex-none py-2 px-6 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'groups' 
                  ? 'bg-white text-[#1A1A1F] shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Users size={16} />
                Study Groups
              </div>
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search discussions..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-[#C45D30] focus:ring-1 focus:ring-[#C45D30] outline-none transition-all bg-white text-sm"
            />
          </div>
        </div>

        {/* Content */}
        {activeTab === 'forum' ? (
          <div className="space-y-6">
            {posts.map((post, index) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#E0E8F5] text-[#1E3A6D] rounded-full flex items-center justify-center font-bold text-sm">
                    {post.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1F] text-sm">{post.author}</h4>
                    <p className="text-xs text-gray-500">{post.time}</p>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-[#1A1A1F] mb-2">{post.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.content}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-4 border-t border-gray-50">
                  <button className="flex items-center gap-2 text-gray-500 hover:text-[#C45D30] transition-colors text-sm font-medium">
                    <ThumbsUp size={18} />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-[#1E3A6D] transition-colors text-sm font-medium">
                    <MessageCircle size={18} />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm font-medium ml-auto">
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {groups.map((group, index) => (
              <motion.div 
                key={group.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-[#FCEADE] text-[#C45D30] rounded-xl flex items-center justify-center shrink-0">
                    <Users size={24} />
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Users size={12} />
                    {group.members.toLocaleString()}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-[#1A1A1F] mb-2">{group.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{group.description}</p>
                
                <button className={`w-full py-2.5 rounded-xl font-medium text-sm transition-colors ${
                  group.active 
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                    : 'bg-[#1A1A1F] text-white hover:bg-black'
                }`}>
                  {group.active ? 'Joined' : 'Join Group'}
                </button>
              </motion.div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
