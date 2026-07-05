import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Award, User, Mail, Phone } from 'lucide-react';

export default function Rankings() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRankedCandidates = async () => {
      try {
        // استدعاء الـ API لجلب المترشحين المرتبين بناءً على الـ jobId
        const response = await axios.get(`http://localhost:8080/api/candidates/job/${jobId}/ranked`);
        console.log("Data fetched successfully:", response.data); // لمراقبة البيانات القادمة في الكونسول
        
        if (Array.isArray(response.data)) {
          setCandidates(response.data);
        } else {
          setCandidates([]);
        }
      } catch (err) {
        console.error("Failed to fetch ranked candidates:", err);
        setCandidates([]);
      } finally {
        setLoading(false);
      }
    };

    if (jobId) {
      fetchRankedCandidates();
    }
  }, [jobId]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 sm:p-10">
      <div className="max-w-6xl mx-auto">
        
        {/* زر العودة إلى الـ Dashboard */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-6 transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-0.5 transition-transform" /> 
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Ranked Candidates</h1>
          <p className="text-sm text-slate-400 mt-1">
            Candidates are automatically structured and sorted by their AI compatibility match score.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-400 animate-pulse font-medium">
            Fetching and sorting evaluation results...
          </div>
        ) : candidates.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/40 border border-slate-800 border-dashed rounded-2xl">
            <User className="h-12 w-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">No candidates processed for this job profile yet.</p>
            <p className="text-slate-600 text-xs mt-1">Go back and upload CVs to generate AI alignment scores.</p>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4">Candidate Information</th>
                    <th className="px-6 py-4">Contact Details</th>
                    <th className="px-4 py-4 text-center">AI Match Score</th>
                    <th className="px-6 py-4">AI Feedback Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {candidates.map((candidate) => {
                    // استخراج السكور بأمان والافتراض 0 لو لم يكن موجوداً
                    const score = candidate.aiEvaluation ? candidate.aiEvaluation.compatibilityScore : 0;
                    
                    return (
                      <tr key={candidate.id} className="hover:bg-slate-800/20 transition-colors group">
                        
                        {/* اسم المترشح */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-bold text-white flex items-center gap-2">
                            <div className="bg-indigo-500/10 p-1.5 rounded-lg text-indigo-400 border border-indigo-500/10">
                              <User className="h-4 w-4" />
                            </div>
                            {candidate.candidateName}
                          </div>
                        </td>
                        
                        {/* معلومات الاتصال */}
                        <td className="px-6 py-4 text-sm space-y-1 text-slate-300">
                          <div className="flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-slate-500" /> 
                            <span className="hover:text-white transition-colors">{candidate.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5 text-slate-500" /> 
                            <span>{candidate.phone}</span>
                          </div>
                        </td>
                        
                        {/* النسبة المئوية والتلوين الديناميكي الآمن حسب النتيجة */}
                        <td className="px-4 py-4 text-center whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-bold shadow-sm border ${
                            score >= 75 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' 
                              : score >= 50 
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/25' 
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                          }`}>
                            <Award className="h-4 w-4" /> 
                            {score}%
                          </span>
                        </td>
                        
                        {/* خلاصة رأي الذكاء الاصطناعي الآمنة */}
                        <td className="px-6 py-4 text-sm text-slate-400 max-w-md">
                          <p className="line-clamp-3 leading-relaxed group-hover:text-slate-300 transition-colors">
                            {candidate.aiEvaluation?.aiFeedbackSummary || 'No summary report available.'}
                          </p>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}