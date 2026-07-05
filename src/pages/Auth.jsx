import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Mail, Lock, UserPlus, LogIn } from 'lucide-react';
import { apiService } from '../services/api'; // تأكد أن المسار يطابق مكان ملف api.js لديك

export default function Auth() {
  // حالة لتحديد إن كان المستخدم يريد الدخول (true) أو التسجيل (false)
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  // متغيرات الفورم
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // تسجيل الدخول: نرسل الـ email ليتم معاملته كـ username في السيرفر
        const data = await apiService.login(email, password);
        localStorage.setItem('user', JSON.stringify(data));
        navigate('/dashboard'); 
      } else {
        // إنشاء حساب جديد: نمرر الـ email كـ username وأيضاً كـ email لتفادي حقول الـ Constraint في قاعدة البيانات
        await apiService.register(email, email, password);
        alert('Account created successfully! Please log in.');
        setIsLogin(true); 
      }
    } catch (err) {
      // عرض تفاصيل الخطأ القادم من السيرفر مباشرة سواء كان نصاً أو كائناً
      setError(typeof err === 'string' ? err : (err.message || 'Something went wrong. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/10">
        
        {/* رأس الصفحة والشعار */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
            <Building2 className="h-6 w-6" />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white">
            {isLogin ? 'Welcome Back' : 'Create HR Account'}
          </h2>
          <p className="mt-2 text-sm text-indigo-200">
            {isLogin ? 'Sign in to manage and rank your candidates' : 'Get started with AI-powered resume screening'}
          </p>
        </div>

        {/* عرض رسالة الخطأ إن وجدت */}
        {error && (
          <div className="bg-rose-500/20 border border-rose-500/30 text-rose-200 text-sm p-3 rounded-lg text-center font-medium">
            {error}
          </div>
        )}

        {/* نموذج الإدخال (Form) */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            
            {/* حقل اسم الشركة يظهر فقط عند إنشاء حساب جديد */}
            {!isLogin && (
              <div className="relative">
                <Building2 className="absolute top-3 left-3 h-5 w-5 text-indigo-300" />
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-11 pr-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  placeholder="Company Name"
                />
              </div>
            )}

            {/* حقل البريد الإلكتروني */}
            <div className="relative">
              <Mail className="absolute top-3 left-3 h-5 w-5 text-indigo-300" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-11 pr-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder="HR Email Address"
              />
            </div>

            {/* حقل كلمة المرور */}
            <div className="relative">
              <Lock className="absolute top-3 left-3 h-5 w-5 text-indigo-300" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-11 pr-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                placeholder="Password"
              />
            </div>
          </div>

          {/* زر الإرسال الديناميكي */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative flex w-full justify-center rounded-lg bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-500/50"
            >
              {loading ? (
                <span className="animate-pulse">Processing...</span>
              ) : isLogin ? (
                <span className="flex items-center gap-2"><LogIn className="h-4 w-4" /> Sign In</span>
              ) : (
                <span className="flex items-center gap-2"><UserPlus className="h-4 w-4" /> Register</span>
              )}
            </button>
          </div>
        </form>

        {/* التبديل السريع بين التسجيل والدخول */}
        <div className="text-center mt-4">
          <button
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
            className="text-sm font-medium text-indigo-300 hover:text-indigo-200 transition-colors"
          >
            {isLogin ? "Don't have an account? Register here" : "Already have an account? Sign In"}
          </button>
        </div>

      </div>
    </div>
  );
}