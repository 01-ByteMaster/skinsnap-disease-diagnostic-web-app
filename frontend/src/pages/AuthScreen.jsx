import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Loader2, User } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function AuthScreen() {

  // Default parameters 
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('patient'); // 'patient' or 'doctor'
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); // Just for UX, won't strictly enforce in DB right now

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();

  // Where to send the user after successful login - navigation 
  const from = location.state?.from?.pathname || (role === 'patient' ? '/patient' : '/doctor');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // Login Request
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);

        const response = await api.post('/api/auth/login', formData, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        });

        // Save to Zustand store
        login(response.data.access_token, {
          id: response.data.user_id,
          role: response.data.role
        });

        toast.success(`Welcome back!`);
        navigate(from, { replace: true });

      } else {
        // Register Request
        e.preventDefault();
        await api.post('/api/auth/register', {
          email,
          password,
          role
        });

        toast.success("Account created successfully! Please sign in.");
        setIsLogin(true); // Switch to login mode
        setPassword('');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.detail || err.message || 'An error occurred';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {/* Auth Container */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl flex overflow-hidden min-h-[600px]">
        {/* Left Side: Branding (Hidden on mobile) */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 bg-brand-primary text-white p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 p-32 bg-indigo-500/20 rounded-full blur-3xl -ml-16 -mb-16"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-16">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-brand-primary font-bold text-xl">
                S
              </div>
              <span className="text-2xl font-bold tracking-tight">SkinSnap</span>
            </div>

            <h1 className="text-4xl xl:text-5xl tracking-tight font-bold mb-6 leading-tight max-w-sm">
              Precision Dermatology at Your Fingertips.
            </h1>
            <p className="text-blue-100 text-lg max-w-sm leading-relaxed">
              Connect with top specialists and track your skin health with AI-powered insights.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-slate-500 mb-8">
              {isLogin ? 'Please enter your details to sign in' : 'Join SkinSnap today to start tracking.'}
            </p>

            {/* Role Segmented Control */}
            <div className="flex p-1 bg-slate-100 rounded-lg mb-8">
              <button
                type="button"
                onClick={() => setRole('patient')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${role === 'patient' ? 'bg-brand-primary text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => setRole('doctor')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${role === 'doctor' ? 'bg-brand-primary text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Doctor / Provider
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="name">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User size={18} />
                    </div>
                    <input
                      id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required
                      className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="email">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail size={18} />
                  </div>
                  <input
                    id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
                  {isLogin && (
                    <a href="#" className="text-xs font-bold text-brand-primary hover:underline">Forgot Password?</a>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock size={18} />
                  </div>
                  <input
                    id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary py-3 text-base shadow-sm flex items-center justify-center gap-2">
                {loading ? <Loader2 size={20} className="animate-spin" /> : (isLogin ? 'Sign In' : 'Create Account')}
              </button>
            </form>

            <div className="mt-8 text-center text-sm">
              <span className="text-slate-500">{isLogin ? "Don't have an account? " : "Already have an account? "}</span>
              <button type="button" onClick={() => setIsLogin(!isLogin)} className="font-bold text-brand-primary hover:underline">
                {isLogin ? "Create an account" : "Sign in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
