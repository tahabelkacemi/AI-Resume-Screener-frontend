import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Briefcase, Plus, LogOut, FileText, Users, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]); 
  const [user, setUser] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (!loggedInUser) {
      navigate('/auth');
      return;
    }
    const parsedUser = JSON.parse(loggedInUser);
    setUser(parsedUser);
    fetchJobs(parsedUser.id); 
  }, [navigate]);

  // جلب الوظائف المرتبطة بالحساب الحالي
  const fetchJobs = async (userId) => {
    if (!userId) return;
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8080/api/jobs/user/${userId}`);
      // التأكد من أن البيانات الراجعة مصفوفة فعلاً قبل تخزينها
      if (Array.isArray(response.data)) {
        setJobs(response.data);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      setJobs([]); // العودة لمصفوفة فارغة في حال الفشل لحماية الواجهة
    } finally {
      setLoading(false); 
    }
  };

  // إنشاء وظيفة جديدة
  const handleCreateJob = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      await axios.post('http://localhost:8080/api/jobs', {
        jobTitle,
        jobDescription,
        user: { id: user.id } 
      });
      
      setJobTitle('');
      setJobDescription('');
      setIsModalOpen(false);
      fetchJobs(user.id); // تحديث القائمة فوراً
    } catch (err) {
      alert("Failed to create job post. Please try again.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/auth');
  };

  // 🧮 التعديل الجوهري: حساب إجمالي المترشحين بشكل آمن ومحمي بنسبة 100% ضد الـ null أو الـ undefined
  const totalCandidates = Array.isArray(jobs) 
    ? jobs.reduce((sum, job) => {
        const count = job && Array.isArray(job.candidates) ? job.candidates.length : 0;
        return sum + count;
      }, 0)
    : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* شريط الملاحة العلوي */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Briefcase className="h-5 w-5" />
          </div>
          <span className="font-bold text-xl tracking-wide bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">
            AI Resume Screener
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400 font-medium">
            {user?.username || user?.email}
          </span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-rose-400 hover:text-rose-300 transition-colors bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg border border-rose-500/20"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </nav>

      {/* المحتوى الرئيسي */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-white">HR Recruitment Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Create job postings and look into AI-powered rank tracks.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5"
          >
            <Plus className="h-5 w-5" /> Add New Job Post
          </button>
        </div>

        {/* بطاقات الإحصائيات التحليلية */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-5">
            <div className="p-4 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/10">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium uppercase tracking-wider">Active Jobs</span>
              <span className="text-3xl font-bold text-white mt-1 block">{Array.isArray(jobs) ? jobs.length : 0}</span>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center gap-5">
            <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/10">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block font-medium uppercase tracking-wider">Screened Candidates</span>
              <span className="text-3xl font-bold text-white mt-1 block">{totalCandidates}</span>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-indigo-400" /> Current Openings
        </h2>

        {loading ? (
          <div className="text-center py-20 text-slate-400 animate-pulse">Loading active job tracks...</div>
        ) : !Array.isArray(jobs) || jobs.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
            <Briefcase className="h-10 w-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">No job listings found.</p>
            <p className="text-slate-600 text-xs mt-1">Click the button above to release your first job description profile.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div 
                key={job.id} 
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 rounded-2xl shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {job.jobTitle}
                  </h3>
                  <p className="text-slate-400 text-sm mt-3 line-clamp-4 leading-relaxed">
                    {job.jobDescription}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-2">
                  <button
                    onClick={() => navigate(`/job/${job.id}/upload`)}
                    className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-lg transition-colors"
                  >
                    Upload CVs
                  </button>
                  <button
                    onClick={() => navigate(`/job/${job.id}/rankings`)}
                    className="text-xs font-semibold bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all group-hover:gap-2"
                  >
                    View Rankings <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* نافذة إضافة وظيفة جديدة المنبثقة (Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl p-6 relative">
            <h3 className="text-xl font-bold text-white mb-2">Create New Job Position</h3>
            <p className="text-xs text-slate-400 mb-6">Enter the structural metadata and the precise requirements text for the AI module.</p>
            
            <form onSubmit={handleCreateJob} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Job Title</label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  placeholder="e.g. Senior Java Full Stack Developer"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Job Description & Requirements</label>
                <textarea
                  required
                  rows={6}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none leading-relaxed"
                  placeholder="Paste requirements text..."
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/60">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg disabled:bg-indigo-500/50"
                >
                  {submitLoading ? 'Saving...' : 'Publish Position'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}