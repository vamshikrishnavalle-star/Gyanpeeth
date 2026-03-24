import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, updateUserProfile, UserProfile } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { ArrowLeft, Save, Loader2, Globe, Clock, Target, Bell, Moon, CheckCircle, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function UserSettings() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      if (auth.currentUser) {
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userDoc.exists()) {
          setProfile(userDoc.data() as UserProfile);
        }
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !profile) return;

    setSaving(true);
    await updateUserProfile(auth.currentUser.uid, {
      language: profile.language,
      dailyGoalHours: profile.dailyGoalHours,
      examStage: profile.examStage,
      notificationsEnabled: profile.notificationsEnabled,
      darkMode: profile.darkMode,
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#C45D30]" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-12">
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <h1 className="text-xl font-serif font-bold text-[#1A1A1F] flex items-center gap-2">
              <User size={20} className="text-[#C45D30]" />
              Account Settings
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <form onSubmit={handleSubmit}>
            <div className="p-8 space-y-8">
              
              {/* Study Preferences Section */}
              <section>
                <h2 className="text-lg font-bold text-[#1A1A1F] mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
                  <Target size={18} className="text-[#C45D30]" />
                  Study Preferences
                </h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <Globe size={16} className="text-gray-400" />
                        Preferred Language
                      </label>
                      <div className="relative">
                        <select 
                          value={profile?.language || 'english'} 
                          onChange={(e) => setProfile(p => p ? {...p, language: e.target.value} : null)}
                          className="block w-full rounded-xl border-gray-200 bg-gray-50 py-3 px-4 text-sm focus:border-[#C45D30] focus:ring-[#C45D30] focus:bg-white transition-colors appearance-none"
                        >
                          <option value="english">English</option>
                          <option value="hindi">Hindi (हिंदी)</option>
                          <option value="bilingual">Bilingual (English + Hindi)</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <Clock size={16} className="text-gray-400" />
                        Daily Study Goal (Hours)
                      </label>
                      <input 
                        type="number" 
                        min="1"
                        max="16"
                        value={profile?.dailyGoalHours ?? ''}
                        onChange={(e) => setProfile(p => p ? {...p, dailyGoalHours: Number(e.target.value)} : null)}
                        className="block w-full rounded-xl border-gray-200 bg-gray-50 py-3 px-4 text-sm focus:border-[#C45D30] focus:ring-[#C45D30] focus:bg-white transition-colors"
                        placeholder="e.g. 6"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <Target size={16} className="text-gray-400" />
                      Current Preparation Stage
                    </label>
                    <div className="relative">
                      <select 
                        value={profile?.examStage || 'beginner'} 
                        onChange={(e) => setProfile(p => p ? {...p, examStage: e.target.value} : null)}
                        className="block w-full rounded-xl border-gray-200 bg-gray-50 py-3 px-4 text-sm focus:border-[#C45D30] focus:ring-[#C45D30] focus:bg-white transition-colors appearance-none"
                      >
                        <option value="beginner">Beginner (Just starting)</option>
                        <option value="6-12months">6-12 Months of Prep</option>
                        <option value="prelims-cleared">Prelims Cleared</option>
                        <option value="mains-appeared">Mains Appeared</option>
                        <option value="re-attempter">Re-attempter</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* App Settings Section */}
              <section>
                <h2 className="text-lg font-bold text-[#1A1A1F] mb-4 flex items-center gap-2 border-b border-gray-100 pb-2 mt-8">
                  <Bell size={18} className="text-[#C45D30]" />
                  App Preferences
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-[#C45D30]">
                        <Bell size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Daily Reminders</p>
                        <p className="text-xs text-gray-500">Get notified to complete your daily goals</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={profile?.notificationsEnabled || false}
                        onChange={(e) => setProfile(p => p ? {...p, notificationsEnabled: e.target.checked} : null)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C45D30]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C45D30]"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-700">
                        <Moon size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Dark Mode</p>
                        <p className="text-xs text-gray-500">Switch to a darker theme for night studying</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={profile?.darkMode || false}
                        onChange={(e) => setProfile(p => p ? {...p, darkMode: e.target.checked} : null)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C45D30]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1A1A1F]"></div>
                    </label>
                  </div>
                </div>
              </section>

            </div>
            
            <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <p className="text-xs text-gray-500">
                Your settings are synced across all devices.
              </p>
              <button 
                type="submit" 
                disabled={saving || saved}
                className={`flex items-center gap-2 py-2.5 px-6 rounded-xl font-medium transition-all ${
                  saved 
                    ? 'bg-[#E0F5EC] text-[#1B7A4E]' 
                    : 'bg-[#1A1A1F] text-white hover:bg-black disabled:opacity-50'
                }`}
              >
                {saving ? (
                  <><Loader2 className="animate-spin" size={18} /> Saving...</>
                ) : saved ? (
                  <><CheckCircle size={18} /> Saved Successfully</>
                ) : (
                  <><Save size={18} /> Save Changes</>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </main>
    </div>
  );
}
