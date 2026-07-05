import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UploadCloud, User, Mail, Phone, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export default function UploadCV() {
  const { jobId } = useParams(); // جلب معرف الوظيفة من الرابط
  const navigate = useNavigate();

  // متغيرات الفورم والملف
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [file, setFile] = useState(null);

  // حالات المعالجة والـ UI
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setStatus({ type: '', message: '' });
    } else {
      setFile(null);
      setStatus({ type: 'error', message: 'Please select a valid PDF file.' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus({ type: 'error', message: 'Please upload the candidate\'s resume (PDF).' });
      return;
    }

    setLoading(true);
    setStatus({ type: 'info', message: 'AI is reading and parsing the resume... Please wait.' });

    // بناء الـ FormData لإرسال الملف والنصوص معاً في طلب واحد
    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('jobId', jobId);

    try {
      await axios.post('http://localhost:8080/api/candidates/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setStatus({ type: 'success', message: 'Candidate application processed and ranked by AI successfully!' });
      
      // تفريغ الحقول بعد النجاح لرفع ملف آخر إن أراد
      setName('');
      setEmail('');
      setPhone('');
      setFile(null);
      
    } catch (err) {
      setStatus({ 
        type: 'error', 
        message: err.response?.data?.message || 'Failed to analyze candidate profile. Check file format or API keys.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl relative">
        
        {/* زر العودة للـ Dashboard */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="absolute top-6 left-6 text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Dashboard
        </button>

        <div className="text-center mt-6 mb-8">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Add New Candidate</h2>
          <p className="text-slate-400 text-xs mt-1.5">
            Submit metadata and let the AI scan the PDF alignment score.
          </p>
        </div>

        {/* عرض الإشعارات وحالة المعالجة الذكية */}
        {status.message && (
          <div className={`mb-6 p-4 rounded-xl text-sm border flex items-start gap-3 ${
            status.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' :
            status.type === 'error' ? 'bg-rose-500/10 border-rose-500/20 text-rose-300' :
            'bg-indigo-500/10 border-indigo-500/20 text-indigo-300 animate-pulse'
          }`}>
            {status.type === 'success' ? <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" /> : <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />}
            <span>{status.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* حقل اسم المترشح */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Candidate Name</label>
            <div className="relative">
              <User className="absolute top-3 left-3 h-5 w-5 text-slate-600" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder="Full Name"
              />
            </div>
          </div>

          {/* حقل البريد الإلكتروني */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute top-3 left-3 h-5 w-5 text-slate-600" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder="candidate@example.com"
              />
            </div>
          </div>

          {/* حقل رقم الهاتف */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute top-3 left-3 h-5 w-5 text-slate-600" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder="+213 XXXXXXXXX"
              />
            </div>
          </div>

          {/* حقل رفع سحب وإفلات الـ PDF */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Resume Document (PDF)</label>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-800 hover:border-slate-700 bg-slate-950 rounded-xl p-6 cursor-pointer group transition-colors">
              <UploadCloud className="h-10 w-10 text-slate-600 group-hover:text-indigo-400 transition-colors mb-2" />
              <span className="text-sm font-medium text-slate-300">
                {file ? file.name : 'Click to locate or drop your PDF profile'}
              </span>
              <span className="text-xs text-slate-600 mt-1">Only PDF formats are supported</span>
              <input 
                type="file" 
                accept=".pdf" 
                onChange={handleFileChange} 
                className="hidden" 
              />
            </label>
          </div>

          {/* زر الرفع والمعالجة */}
          <div className="pt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate(`/job/${jobId}/rankings`)}
              className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Go to Rank Tracks
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-indigo-500/10 transition-colors disabled:bg-indigo-500/50"
            >
              {loading ? 'Analyzing Profile...' : 'Process Application'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}