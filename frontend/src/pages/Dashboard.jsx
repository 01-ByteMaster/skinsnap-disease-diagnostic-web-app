import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  LayoutDashboard,
  Plus,
  Clock,
  Settings,
  LogOut,
  Camera,
  Upload,
  BookOpen,
  ChevronRight,
  CheckCircle2,
  Calendar,
  Eye,
  Activity,
  AlertTriangle
} from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/authStore';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('dashboard');

  const [scans, setScans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchScans = async () => {
      try {
        const response = await api.get('/api/scans/me');
        console.log(response.data);
        setScans(response.data || []);
      } catch (error) {
        toast.error("Failed to load your scan history.");
        console.log("Failed to load your scan history.")
      } finally {
        setIsLoading(false);
      }
    };

    fetchScans();
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate('/');
  };

  // Derive some basic stats if scans exist
  const sortedScans = [...scans].sort((a, b) => new Date(b.timestamp + 'Z') - new Date(a.timestamp + 'Z'));
  const latestScan = sortedScans[0];
  console.log(latestScan);

  // Return no of high or medum risk lesions
  const activeMonitors = scans.filter(s => s.ai_result?.risk_level === 'High' || s.ai_result?.risk_level === 'Medium').length;

  return (
    <div className="min-h-screen flex bg-brand-secondary/40 text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
        {/* Branding */}
        <div className="p-6 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="text-xl font-bold tracking-tight text-brand-primary">SkinSnap</span>
          </div>
          <span className="text-[10px] font-bold tracking-widest text-slate-400 ml-11 uppercase leading-none block">MEDICAL CDSS</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-brand-primary text-white font-medium text-sm transition-colors">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link to="/patient/scan" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Plus size={18} /> New Scan
          </Link>
          <button onClick={() => setActiveTab('history')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors text-left">
            <Clock size={18} /> Scan History
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors text-left">
            <Settings size={18} /> Settings
          </button>
        </nav>

        {/* Bottom Profile Area */}
        <div className="p-4 mt-auto border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 shrink-0 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold uppercase">
                {user?.id ? user.id.slice(0, 2) : 'PT'}
              </div>
              <div className="truncate">
                <div className="text-sm font-bold text-slate-900 truncate">Patient Name </div>
                <div className="text-[10px] font-medium text-slate-500">Patient Id</div>
              </div>
            </div>
            <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors p-1" title="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto max-h-screen">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header Row */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">Patient Dashboard</h1>
              <p className="text-sm text-slate-500">Welcome back! Here is your latest skin health summary.</p>
            </div>
            {/* Outline Toggle */}
            <div className="flex bg-white rounded-lg border border-slate-200 p-1">
              <button
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeTab === 'dashboard' ? 'bg-slate-50 text-slate-900 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </button>
              <button
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeTab === 'history' ? 'bg-slate-50 text-slate-900 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                onClick={() => setActiveTab('history')}
              >
                History
              </button>
            </div>
          </header>

          {activeTab === 'dashboard' && (
            <>
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="dash-card p-6 flex flex-col justify-between h-40">
                  <div className="text-sm font-semibold text-slate-500 mb-1">Overall Risk Stage</div>
                  <div className="flex items-center justify-between">
                    {latestScan ? (
                      <>
                        <div className={`text-4xl font-extrabold tracking-tight ${latestScan.ai_result?.risk_level === 'High' ? 'text-red-600' : 'text-green-600'}`}>
                          {latestScan.ai_result?.risk_level || 'Unknown'}
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${latestScan.ai_result?.risk_level === 'High' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                          {latestScan.ai_result?.risk_level === 'High' ? <AlertTriangle size={24} /> : <CheckCircle2 size={24} />}
                        </div>
                      </>
                    ) : (
                      <div className="text-2xl font-bold text-slate-300">No Data</div>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 font-medium italic mt-auto">Based on your latest scan data</div>
                </div>

                <div className="dash-card p-6 flex flex-col justify-between h-40">
                  <div className="text-sm font-semibold text-slate-500 mb-1">Last Scan Date</div>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      {latestScan ? new Date(latestScan.timestamp + 'Z').toLocaleDateString() : 'N/A'}
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Calendar size={20} />
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 font-medium italic mt-auto">
                    {latestScan ? new Date(latestScan.timestamp + 'Z').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' Assessment' : 'Upload a scan to begin'}
                  </div>
                </div>

                <div className="dash-card p-6 flex flex-col justify-between h-40 bg-blue-50/50 border-blue-100">
                  <div className="text-sm font-semibold text-brand-primary mb-1">Active Monitoring</div>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-extrabold text-brand-primary tracking-tight">{activeMonitors} Lesions</div>
                    <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-lg shadow-brand-primary/20">
                      <Eye size={20} />
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 font-medium italic mt-auto">High or Medium risk lesions</div>
                </div>
              </div>

              {/* New Assessment & Daily Tip Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="dash-card p-8 lg:col-span-2">
                  <h2 className="text-lg font-bold text-slate-900 mb-2">NEW Assessment</h2>
                  <p className="text-sm text-slate-500 mb-8 max-w-sm">Ready for a check-up? Scan a lesion to get an AI-powered risk assessment.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button onClick={() => navigate('/patient/scan')} className="flex flex-col items-center justify-center gap-4 py-12 px-6 border-[2px] border-dashed border-slate-200 rounded-xl hover:border-brand-primary hover:bg-brand-primary/5 transition-all text-slate-600 hover:text-brand-primary group">
                      <Camera size={32} className="group-hover:scale-110 transition-transform" />
                      <span className="font-bold tracking-wide uppercase text-sm group-hover:text-brand-primary">USE CAMERA</span>
                    </button>
                    <button onClick={() => navigate('/patient/scan')} className="flex flex-col items-center justify-center gap-4 py-12 px-6 border-[2px] border-dashed border-slate-200 rounded-xl hover:border-brand-primary hover:bg-brand-primary/5 transition-all text-slate-600 hover:text-brand-primary group">
                      <Upload size={32} className="group-hover:scale-110 transition-transform" />
                      <span className="font-bold tracking-wide uppercase text-sm group-hover:text-brand-primary">UPLOAD PHOTO</span>
                    </button>
                  </div>
                </div>

                <div className="dash-card p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-yellow-100/50 text-yellow-600 border border-yellow-200 flex items-center justify-center">
                        <BookOpen size={20} />
                      </div>
                      <h3 className="font-bold text-slate-900">Daily Tip</h3>
                    </div>
                    <div className="bg-slate-50 p-5 rounded-xl text-sm text-slate-600 leading-relaxed border border-slate-100">
                      Always apply broad-spectrum sunscreen with an SPF of at least 30, even on cloudy days. UV rays can penetrate through clouds and cause skin damage over time.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-8 text-xs text-slate-400 font-medium">
                    <div className="flex -space-x-1">
                      <div className="w-4 h-4 rounded-full bg-slate-200 border border-white"></div>
                      <div className="w-4 h-4 rounded-full bg-slate-300 border border-white"></div>
                    </div>
                    5 mins read
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Recent Scans / History View */}
          <div className={activeTab === 'dashboard' ? 'mt-8' : ''}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">{activeTab === 'dashboard' ? 'Recent Scans' : 'Scan History'}</h2>
              {activeTab === 'dashboard' && scans.length > 0 && (
                <button onClick={() => setActiveTab('history')} className="font-bold text-brand-primary text-sm hover:underline">View All</button>
              )}
            </div>

            <div className="space-y-3">
              {isLoading ? (
                // Loading Skeletons
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="dash-card p-4 flex items-center gap-4 animate-pulse">
                    <div className="w-16 h-16 rounded-xl bg-slate-200"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                      <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                    </div>
                  </div>
                ))
              ) : scans.length === 0 ? (
                // Empty State
                <div className="dash-card p-12 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                    <Activity size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">No Scans Found</h3>
                  <p className="text-sm text-slate-500 max-w-sm mb-6">You haven't uploaded any lesions yet. Use the assessment tool above to start your journey.</p>
                  <button onClick={() => navigate('/patient/scan')} className="btn-primary py-2 px-6 text-sm">Create First Scan</button>
                </div>
              ) : (
                // Loaded Data
                (activeTab === 'dashboard' ? sortedScans.slice(0, 3) : sortedScans).map(scan => (
                  <div key={scan.id} className="dash-card p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => navigate('/patient/analysis', { state: { scan } })}>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden shadow-inner border border-slate-200/50 bg-slate-100 flex items-center justify-center">
                        {scan.image_url && !scan.image_url.includes('failed-cloud') && !scan.image_url.includes('mock-cloudinary') ? (
                          <img src={scan.image_url} alt="Lesion" className="w-full h-full object-cover" />
                        ) : (
                          <Camera className="text-slate-300" size={24} />
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 capitalize">
                          {scan.ai_result?.diagnosis ? scan.ai_result.diagnosis.replace('_', ' ') : 'Pending Analysis'}
                        </h4>
                        <p className="text-xs font-medium text-slate-500 mt-1">
                          Date: {new Date(scan.timestamp + 'Z').toLocaleDateString()} • {new Date(scan.timestamp + 'Z').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {scan.ai_result?.risk_level && (
                        <div className={`hidden sm:block px-3 py-1 rounded-full border text-xs font-bold leading-none ${scan.ai_result.risk_level === 'High' ? 'border-red-200 text-red-600 bg-red-50' :
                          scan.ai_result.risk_level === 'Medium' ? 'border-yellow-200 text-yellow-600 bg-yellow-50' :
                            'border-green-200 text-green-600 bg-green-50'
                          }`}>
                          {scan.ai_result.risk_level} Risk
                        </div>
                      )}
                      <button className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-slate-300 group-hover:bg-white transition-colors">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
        <div className="text-center mt-12 mb-4 text-xs font-medium text-slate-400 tracking-wide">
          © {new Date().getFullYear()} SkinSnap Medical CDSS. This application provides preliminary screening and does not replace a professional clinical diagnosis.
        </div>
      </main>
    </div>
  );
}
